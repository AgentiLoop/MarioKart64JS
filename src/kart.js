import * as THREE from 'three';
import { HALF_WIDTH } from './track.js';
import * as HD from './hd.js';

const MAX_SPEED = 44;
const BOOST_SPEED = 62;
// Engine classes: gTopSpeedTable (src/data/kart_attributes.c), per gCCSelection and characterId
// (Mario Luigi Yoshi Toad DK Wario Peach Bowser). MAX_SPEED is the 150cc Mario 320; Extra (mirror) races 100cc.
// CC_BATTLE (defines.h 4) is only a top speed row (gTopSpeedBattle, 245); the CPU tables stop at CC_EXTRA.
export const CC_INDEX = { 50: 0, 100: 1, 150: 2, extra: 3 }, CC_BATTLE = 4;
const TOP_SPEED = [
  [290, 290, 294, 294, 290, 290, 294, 290],
  [310, 310, 314, 314, 310, 310, 314, 310],
  [320, 320, 324, 324, 320, 320, 324, 320],
  [310, 310, 314, 314, 310, 310, 314, 310],
  [245, 245, 245, 245, 245, 245, 245, 245],
];
const CHARACTER_ID = { mario: 0, luigi: 1, yoshi: 2, toad: 3, donkeykong: 4, wario: 5, peach: 6, bowser: 7 };
// Top velocity is the drive force currentSpeed^2 / 25 over the drag 0.12 * kartFriction (5800), so it scales with
// the square of gTopSpeedTable: 320 -> 5.885 units/frame (= MAX_SPEED), 290 -> 4.83 (50cc is 82% of 150cc).
const V_TOP = 320 * 320 / 25 / (0.12 * 5800);
// collision surfaces (course.json TrackSections names) a kart leaving the route's limit is not let onto (Kart.roadAhead)
const OFF_ROAD = new Set(['GRASS', 'SAND', 'SAND_OFFROAD', 'DIRT_OFFROAD', 'SNOW_OFFROAD', 'OUT_OF_BOUNDS', 'CLIFF']);
export const ccSpeedScale = (cc, character) => (TOP_SPEED[cc][CHARACTER_ID[character] ?? 0] / 320) ** 2;
// CPU personalities, cpu_vehicles_camera_path/cpu_speed_control.inc.c regulate_cpu_speed: every frame a CPU
// accelerates normally, accelerates with CPU_FAST_EFFECT or decelerates 1 currentSpeed unit per frame.
// Path points per lap: yamls/courses/*_metadata.yml path_sizes[0] (gPathCountByPathIndex[0]).
export const PATH_POINTS = { luigi: 0x2DA, moomoo: 0x230, koopa: 0x2BC, kalimari: 0x2BC, toad: 0x3E8, frappe: 0x2EE, choco: 0x2BC,
  mario: 0x258, wario: 0x640, sherbet: 0x2BC, royal: 0x3E8, bowser: 0x30C, dk: 0x370, yoshi: 0x2B2, banshee: 0x2EE, rainbow: 0x76C };
// Pack bands in path points, [lap * 8 + slot] at lap start, [+ 8] at lap end (D_800DCBB4: Mario Raceway D_800DCB34, rest D_800DCAF4)
const PACK_BAND = [20, 5, 10, 15, 20, 25, 30, 35, 30, 25, 50, 75, 100, 125, 150, 175, 40, 30, 60, 90, 120, 150, 180, 210, 50, 40, 80, 120, 160, 200, 240, 280];
const PACK_BAND_MARIO = [20, 5, 10, 15, 20, 25, 30, 35, 30, 25, 45, 65, 90, 115, 140, 165, 40, 3, 6, 16, 46, 49, 59, 89, 50, 30, 60, 63, 73, 78, 108, 138];
const LAKITU_MARGIN = { frappe: 20 };   // scene units of flagged ground a kart may cross before Lakitu fishes it out (Kart.updateNative)
// D.K.'s Jungle Parkway's river under the big jump: a kart that falls short is fished out and put down on the far side
// (Kart.syncMesh; gameplay tweak, not MK64 behaviour). RIVER_F: scratch route frame for the far-side search
const RIVER_ACROSS = { dk: true }, RIVER_F = { pos: new THREE.Vector3(), T: new THREE.Vector3(), U: new THREE.Vector3(), R: new THREE.Vector3(), k: 0 };
const CPU_MIN_SPEED = [2.5, 10 / 3, 3.75, 10 / 3];   // regulate_cpu_speed var_f0 per gCCSelection, units/frame
// The route frame's step scale 1 - k d, kept 0.3 from 0 on its own side: past a bend's centre (far in on the inside,
// 1 - k d < 0) the frame runs backwards under the kart, and clamping to +0.3 moved it backwards and 3x its step
// (Mario Raceway's bend at (178, 113), a kart 36.5 in at (212, 127): 2-3 a frame at 0.8)
const frameDen = (k, d) => { const x = 1 - k * d; return Math.abs(x) >= 0.3 ? x : x < 0 ? -0.3 : 0.3; };
const MK_UNIT = MAX_SPEED / V_TOP;                    // one MK64 speed unit/frame (player->speed) in our speed
// Speedometer km/h, code_80057C60.c func_8005C360((player->speed / 18) * 216): 150cc Mario tops out at 70.6.
export const speedKmh = v => Math.abs(v) / MK_UNIT / 18 * 216;
// CPU target speeds per gCCSelection, units/frame (yamls/courses/*_metadata.yml): cpu_CurveTargetSpeed where
// are_in_curve (the straights leading into a curve, Track.cpuStraight), while drifting or airborne;
// cpu_NormalTargetSpeed in the curves; cpu_OffTrackTargetSpeed beyond 0.9 of the track half-width.
const CURVE_TARGET = [4.1666665, 5.5833334, 6.1666665, 6.75], NORMAL_TARGET = [3.75, 5.1666665, 5.75, 6.3333334];
const CPU_TARGET = {
  default: { curve: CURVE_TARGET, normal: NORMAL_TARGET, off: NORMAL_TARGET },
  toad: { curve: CURVE_TARGET, normal: CURVE_TARGET, off: NORMAL_TARGET },
  yoshi: { curve: CURVE_TARGET, normal: [3.75, 4.5833334, 4.5833334, 4.5833334], off: [2.9166667, 3.75, 3.75, 3.75] },
};
// player_decelerate_alternative(player, 1): currentSpeed (320 = 150cc top) drops 1 per frame; as a brake input
const CPU_SLOW_BRAKE = MAX_SPEED / 320 * (MAX_SPEED / 0.1 / 9) / 55;

// func_8000F124: Grand Prix picks two different random CPU drivers as rivals (D_80163348 / D_80163344).
export function pickRivals(karts) {
  const cpus = karts.filter(k => !k.isPlayer && !k.remote);
  for (let i = 0; i < 2 && cpus.length; i++) cpus.splice(Math.floor(Math.random() * cpus.length), 1)[0].rival = i;
}

// Two racing karts touching (main.js collide): a box 3.4 long and 2.1 across along a's route frame, measured in the
// world. Measured in (s, d) instead it grew with 1 - k d: far out on a bend's outside karts 10-16 apart bumped (Mario
// Raceway (185, 35), 38 out: thrown 3 in a frame), on its inside karts on top of each other passed through. They are
// pushed apart on the axis they overlap least (side by side: across only - both pushes shoved a kart beside another
// 1.7 along the road in a frame), the s push scaled back to the route by 1 - k d; not one in flight over the other.
export function bumpKarts(a, b) {
  const L = a.track.length;
  let ds = b.s - a.s; if (ds > L / 2) ds -= L; if (ds < -L / 2) ds += L;
  if (Math.abs(ds) > 20 || Math.abs(b.world.y - a.world.y) > 2.5) return;
  const { T, R } = a.frame, tl = Math.hypot(T.x, T.z), rl = Math.hypot(R.x, R.z);
  const dx = b.world.x - a.world.x, dz = b.world.z - a.world.z;
  const along = (dx * T.x + dz * T.z) / tl, across = (dx * R.x + dz * R.z) / rl;
  const oa = 3.4 - Math.abs(along), oc = 2.1 - Math.abs(across);
  if (oa <= 0 || oc <= 0) return;
  let pd = 0, ps = 0;
  if (oc * 1.6 < oa) pd = oc * 0.5 * (across >= 0 ? 1 : -1); else ps = oa * 0.25 * (along >= 0 ? 1 : -1);
  const avg = (a.v + b.v) / 2;
  if (!a.remote) { a.d -= pd; a.s -= ps / frameDen(a.frame.k, a.d); a.v = a.v * 0.7 + avg * 0.3; }   // online: a puppet's pose is its owner's truth
  if (!b.remote) { b.d += pd; b.s += ps / frameDen(b.frame.k, b.d); b.v = b.v * 0.7 + avg * 0.3; }
}

// order: karts by race position. Sets k.aiSpeed ('fast' | 'normal' | 'slow') on every CPU kart.
export function cpuSpeedControl(karts, order, track, cc) {
  const L = track.length, pts = PATH_POINTS[track.def.id];
  const humans = order.filter(k => k.isPlayer || (k.remote && !k.cpu));
  if (!pts || !humans.length) return;
  const band = track.def.id === 'mario' ? PACK_BAND_MARIO : PACK_BAND;
  const at = k => k.progress / L * pts;   // gNumPathPointsTraversed
  const rankOf = k => order.indexOf(k);
  const human = humans[0], humanRank = rankOf(human);   // gBestRankedHumanPlayer
  const rivals = karts.filter(k => k.rival != null).sort((a, b) => a.rival - b.rival);
  const anchor = rivals[0] || karts.find(k => k.isPlayer) || human;   // D_80163344[0]: rival 1, else player 1 (VS)
  for (const k of karts) {
    if (k.isPlayer || k.remote) continue;
    const rank = rankOf(k);
    let mode;
    if (k.rival != null) {
      // func_80007D04: a rival outside the top two, or behind the best human, runs fast; otherwise normal.
      // (Its lead margin, 50 + 0/8/18 path points (+20/24/36 for rival 1), only matters once D_801631E0 is set
      // by LOST_RACE_EFFECT, and above it the rival still accelerates normally.)
      mode = rank >= 2 || at(k) < at(human) ? 'fast' : 'normal';
    } else {
      // func_800088D8: the leading CPU waits when more than band * (cc + 1) ahead of the best human; the others
      // run fast when farther than their slot's band from rival 1 and ease off inside it, so the pack trails the rival.
      const lap = Math.min(3, k.crossings), frac = k.s / L;
      const bandAt = slot => Math.trunc(lap < 3 ? band[lap * 8 + slot + 8] * frac + band[lap * 8 + slot] * (1 - frac) : band[lap * 8 + slot]);
      if (lap < 0) mode = 'fast';
      else if (rank === 0) {
        let gap = at(k) - at(human);
        if (gap > pts * 2 / 3 && humanRank >= 6) gap = at(k) - at(order[humanRank - 1]);
        mode = bandAt(0) * (cc + 1) < Math.abs(gap) && k.v >= 20 / 216 * 18 * MK_UNIT ? 'slow' : 'fast';
      } else {
        const rivalsAhead = rivals.filter(r => rankOf(r) < rank).length, humansAhead = humans.filter(h => rankOf(h) < rank).length;
        const slot = rank - rivalsAhead - humansAhead + (rivalsAhead || humansAhead ? 1 : 0);
        mode = slot < 0 || slot >= 8 ? 'slow' : bandAt(slot) < Math.abs(at(anchor) - at(k)) ? 'fast' : 'slow';
      }
    }
    if (k.v < CPU_MIN_SPEED[cc] * MK_UNIT) mode = 'normal';   // below the class minimum: always accelerate
    k.aiSpeed = mode;
  }
}

// Airborne vertical physics, player_controller.c: vy += (gravityY - vy * 0.12 * kartFriction) / 6000 / unk_DAC
// per frame (gKartGravityTable 2600, gKartFrictionTable 5800). Assumption: MK64's top speed of 9 units/frame
// (gKartTopSpeedTable) maps to our MAX_SPEED at course scale 0.1, which fixes one MK64 frame in seconds.
const MK_FPS = MAX_SPEED / 0.1 / 9;
const KART_GRAVITY = 2600, GRAVITY_SCALE = 0.1 * MK_FPS * MK_FPS / 6000, AIR_DRAG = MK_FPS * 0.12 * 5800 / 6000;
// func_8002AB70: BOOST_RAMP_ASPHALT (Royal Raceway) / BOOST_RAMP_WOOD (DKJP) kartGravity and unk_DAC
const RAMP_AIR = { asphalt: { gravity: 3500, dac: 20 }, wood: { gravity: 1800, dac: 25 } };
// A grounded kart only leaves the ground once the arc it would fly from a crest clears the ground by this much
// (units, ~4 MK64 units): seams and gentle crests keep it on the road at any frame rate, ramp lips and bumps
// still launch. Assumption: tuned value, not from the ROM.
const LIFT = 0.4;
// Item hit tumbles, effects.c, stepped per 60 Hz player tick (gTickSpeed 2 at 30 fps). low: green shell
// (func_8008C528 / func_8008C62C, HIT_BY_GREEN_SHELL_EFFECT): hop D_800E3790 / jerk D_800E37B0, kartGravity 1100,
// currentSpeed -5 a tick, frame counter unk_0A8 +0xA0 for 2 laps of 0x2000. high: red / blue shell, star
// (trigger_high_tumble / apply_hit_by_star_effect, HIT_BY_STAR_EFFECT): hop D_800E3710 2.2 / jerk D_800E3730 0.002,
// gravity 800, drive force halved (velocity drags out), +0x90 for 4 laps or until 4 ticks on the ground. vertical:
// fake item box (trigger_vertical_tumble / func_8008E4A4, EXPLOSION_CRASH_EFFECT): same hop, gravity 550, the kart
// stops dead, +0x80, 3 ground ticks. The sprite is gKartTextureTumbles[unk_0A8 >> 8] (kart frames 289-320).
const TUMBLE = {
  low: { hop: c => (c === 0 ? 1.2 : 1.45), jerk: 0.01, gravity: 1100, step: 0xA0, laps: 2, ground: Infinity },
  high: { hop: () => 2.2, jerk: 0.002, gravity: 800, step: 0x90, laps: 4, ground: 4 },
  vertical: { hop: () => 2.2, jerk: 0.002, gravity: 550, step: 0x80, laps: 4, ground: 3 },
};
const TICK = 1 / 60, DRAG = 0.12 * 5800 / 6000;
// Kart height model, toggled in game with J (saved): Jumps steps the decomp's vertical speed and ground push-out
// per 60 Hz tick (Kart.tickHeight); Glue (default) keeps the kart on the road and only flies off a
// BOOST_RAMP_* lip or a drop of more than GLUE_DROP
export const PHYSICS = { glue: globalThis.localStorage?.getItem('kartPhysics') !== 'jumps' };
export function togglePhysics() {
  PHYSICS.glue = !PHYSICS.glue;
  globalThis.localStorage?.setItem('kartPhysics', PHYSICS.glue ? 'glue' : 'jumps');
  return physicsLabel();
}
export const physicsLabel = () => `Kart physics: ${PHYSICS.glue ? 'Glue' : 'Jumps'}`;
const GLUE_DROP = 1, UP = new THREE.Vector3(0, 1, 0);
// Battle balloons (Kart.makeBalloons). render_battle_balloon prim / env colours per characterId, prim alpha 0xD8;
// update_player_one_balloon_position sp80 heights; update_player_balloons_position (x, z) offsets.
const BALLOON_PRIM = [0xC80100, 0x007001, 0x107951, 0x005970, 0x705500, 0x7A7E00, 0x772C24, 0x301458];
const BALLOON_ENV = [0xDC0000, 0x008C06, 0x000051, 0, 0, 0, 0, 0];
const BALLOON_ALPHA = 0xD8 / 255, BALLOON_FAN = 0x1C70 * Math.PI / 32768, DEG1 = Math.PI / 180;
const BALLOON_Y = [9, 10, 9, 8, 10, 9.5, 9.5, 11];
const BALLOON_AT = [[0, -3.2], [1.8, 2.6 - 3.2], [-1.8, 2.6 - 3.2]];
const K_UNIT = 0.25;   // MK64 units at the kart sprites' size (items.js BOX_SCALE)
const KART_RADIUS = [5.5, 5.5, 5.5, 5.5, 5.5, 6.0, 5.5, 6.0].map(r => r * 0.1);   // gKartBoundingBoxSizeTable, NATIVE_SCALE
// Opaque width of each character's rear-view sprite frame (84) in the 64 px atlas cell, as scene units at the
// sprite's 4.5 scale, halved: Mario 38 px -> 1.34, Bowser 48 px -> 1.69 (CHARACTER_ID order)
const KART_HALF_WIDTH = [38, 38, 38, 40, 42, 38, 38, 48].map(px => px / 64 * 4.5 / 2);
const WALL_SLOW = 18 / 320 * MAX_SPEED;   // player_decelerate_alternative(18) on currentSpeed (top ~320)
const EASE_RATE = 30;      // a kart past a closing route limit is eased in this fast (/s; 0.5 a 60 Hz frame)
const WALL_CLEAR = 0.1;   // a kart pushed out of a wall is left this far off it, not touching (assumption: tuned value)
const _bRight = new THREE.Vector3(), _bCam = new THREE.Vector3(), _bX = new THREE.Vector3(), _bZ = new THREE.Vector3();
const _bUp = new THREE.Vector3(0, 1, 0), _bS = new THREE.Vector3(), _bM = new THREE.Matrix4(), _bR = new THREE.Matrix4();
// gBalloonVertexPlane1 (y 9..18, gTextureBalloon1) over gBalloonVertexPlane2 (y 0..9, the first 28 rows of
// gTextureBalloon2), x +-9, 6 units behind the knot; balloon.png stacks the two 64x32 textures.
let balloonGeo = null;
function balloonGeometry() {
  if (balloonGeo) return balloonGeo;
  const u = 63 / 64, p = [], uv = [];
  for (const [y0, y1, v0, v1] of [[9, 18, 0.5, 1], [0, 9, 1 - 60 / 64, 0.5]]) {
    p.push(-9, y1, -6, 9, y1, -6, 9, y0, -6, -9, y0, -6);
    uv.push(0, v1, u, v1, u, v0, 0, v0);
  }
  balloonGeo = new THREE.BufferGeometry();
  balloonGeo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  balloonGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  balloonGeo.setIndex([0, 2, 1, 0, 3, 2, 4, 6, 5, 4, 7, 6]);
  return balloonGeo;
}

// View tables: n64decomp/mk64 src/kart_dma.c (neutral slope group 4).
// Angle quantization: src/player_controller.c, func_8002934C.
export function kartSpriteFrame(angle, spinning = false) {
  const turn = Math.PI * 2;
  const units = Math.floor(((angle % turn + turn) % turn) / turn * 65536);
  const mirrored = Math.floor(units / 128) >= 257;
  const folded = units >= 0x7ff9 ? (65536 - units) & 0xffff : units;
  let frame;
  if (spinning) {
    frame = Math.floor(folded / 1638);
    if (units >= 0x7ff9 && frame === 0) frame = 1;
    if (frame >= 20) frame = 0;
    frame = frame === 0 ? 84 : 229 + frame;
  } else {
    const coarse = mirrored ? 513 - Math.floor(units / 128) : Math.floor(units / 128);
    const selector = Math.min(34, Math.floor(folded / (coarse < 81 ? 520 : 1638)) + (coarse < 81 ? 0 : 15));
    frame = selector <= 20 ? 84 + selector : 235 + selector - 21;
  }
  return { frame, mirrored };
}

// sprite view angle (buildKartMesh): eased at VIEW_RATE /s, the frame's angle a VIEW_BAND rope behind it (under the
// 2.8 degree steps of the rear frames), a jump over VIEW_SNAP is a camera cut
const VIEW_RATE = 10, VIEW_BAND = 1 * Math.PI / 180, VIEW_SNAP = 30 * Math.PI / 180;
const wrapAngle = a => Math.atan2(Math.sin(a), Math.cos(a));

// blob shadow under the kart (the original's ground shadow): a soft dark ellipse on the ground, smaller and fainter
// with height and gone past SHADOW_FADE units up. One gradient texture for every kart.
const SHADOW_FADE = 12, SHADOW_OPACITY = 0.5, SHADOW_PUSH = 1.1;
// the sprite's wheel row sits this far over the kart's ground point (in its own plane): the ground is sampled at the
// kart's centre and on an uneven road a bump under a wheel sat over the wheel row's pixels
const WHEEL_CLEARANCE = 0.1;
let shadowMap = null;
function blobShadowMap() {
  if (shadowMap) return shadowMap;
  const n = 64, data = new Uint8Array(n * n * 4);   // black, alpha 1 in the middle to 0.8 at half radius to 0 at the rim
  for (let i = 0; i < n * n; i++) {
    const r = Math.hypot((i % n) + 0.5 - n / 2, Math.floor(i / n) + 0.5 - n / 2) / (n / 2);
    data[i * 4 + 3] = 255 * (r < 0.5 ? 1 - 0.4 * r : Math.max(0, 1.6 * (1 - r)));
  }
  shadowMap = new THREE.DataTexture(data, n, n);
  shadowMap.magFilter = shadowMap.minFilter = THREE.LinearFilter;
  shadowMap.needsUpdate = true;
  return shadowMap;
}

// transparent rows under the wheels in each atlas frame (3-11 of 64 px, varying with the view and the character):
// the sprite's anchor (center.y) is raised by that much so the wheels, not the frame's bottom edge, sit on the kart's
// origin and its shadow. The steering lean rolls the sprite about that anchor and drops the outer wheel under it: per
// frame and side, the drop at LEAN_REF (over the full steering lean, Kart.syncMesh) over sin LEAN_REF is the wheel's reach,
// taken over the pixels of the lowest fh / 8 rows (the tyre's rounded shoulder reaches further out than its contact
// row, but higher up). Measured once per character from the first tier that loads (same fractions at every HD scale).
const ATLAS_W = 1344, ATLAS_H = 1024, FRAME_COLS = 21, FRAME_ROWS = 16, LEAN_REF = 0.2;
const wheelGaps = new Map();   // character -> { gap, left, right } per frame, fractions of the frame height / width
function measureWheelGaps(character, image) {
  if (wheelGaps.has(character)) return wheelGaps.get(character);
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = ATLAS_W; canvas.height = ATLAS_H;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(image, 0, 0, ATLAS_W, ATLAS_H);
  const px = ctx.getImageData(0, 0, ATLAS_W, ATLAS_H).data, fw = ATLAS_W / FRAME_COLS, fh = ATLAS_H / FRAME_ROWS;
  const n = FRAME_COLS * FRAME_ROWS, gap = new Float32Array(n), left = new Float32Array(n), right = new Float32Array(n);
  const rise = 1 / Math.tan(LEAN_REF);   // px of outer reach a pixel one row up needs before it is the low point
  for (let f = 0; f < n; f++) {
    const x0 = (f % FRAME_COLS) * fw, y0 = Math.floor(f / FRAME_COLS) * fh;
    let g = 0;
    rows: for (; g < fh; g++) {
      const y = y0 + fh - 1 - g;
      for (let x = x0; x < x0 + fw; x++) if (px[(y * ATLAS_W + x) * 4 + 3] >= 128) break rows;   // alphaTest 0.5
    }
    if (g >= fh) continue;   // empty frame
    gap[f] = g / fh;
    let l = 0, r = 0;
    for (let h = 0; h < fh / 8 && h <= fh - 1 - g; h++) {
      const y = y0 + fh - 1 - g - h;
      for (let x = x0; x < x0 + fw; x++) {
        if (px[(y * ATLAS_W + x) * 4 + 3] < 128) continue;
        l = Math.max(l, fw / 2 - (x - x0) - h * rise); r = Math.max(r, x - x0 + 1 - fw / 2 - h * rise);   // the pixel's outer bottom corner
      }
    }
    left[f] = l / fw; right[f] = r / fw;
  }
  const wheels = { gap, left, right };
  wheelGaps.set(character, wheels);
  return wheels;
}

export function buildKartMesh(character = 'mario') {
  const g = new THREE.Group();
  let wheels = wheelGaps.get(character) ?? null;
  // the sprite draws nothing until the atlas has loaded (alphaTest on an empty texture): the shadow waits for it too
  const map = HD.loadTexture(`karts/${character}.png`, { asleep: true, romFirst: true, onLoad: tex => { wheels ??= measureWheelGaps(character, tex.image); applyShadow(); } });   // 1x nearest, HD tiers mipmapped (atlas built up to 2x)
  map.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.SpriteMaterial({ map, alphaTest: 0.5, transparent: false, toneMapped: false });
  // func_8004B614's combiner (1 - ENV) * TEXEL0 + PRIM with ENV 0: the item effects' prim colour added to the
  // texel in the N64's gamma space (items.js fxStep sets it)
  const prim = { value: new THREE.Color(0, 0, 0) };
  material.userData.prim = prim;
  // Sherbet Land's frozen kart (lakitu.js, render_player.c func_800235AC FRIGID / THAWING): its own prim colour on
  // top and the ENV colour that takes its share out of the texel
  const coldPrim = { value: new THREE.Color(0, 0, 0) }, env = { value: new THREE.Color(0, 0, 0) };
  material.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, { uPrim: prim, uColdPrim: coldPrim, uEnv: env });
    shader.fragmentShader = 'uniform vec3 uPrim, uColdPrim, uEnv;\n' + shader.fragmentShader.replace('#include <map_fragment>',
      '#include <map_fragment>\n  diffuseColor.rgb = pow(min(pow(diffuseColor.rgb, vec3(1.0 / 2.2)) * (1.0 - uEnv) + uPrim + uColdPrim, 1.0), vec3(2.2));');
  };
  g.userData.setCold = (p, e) => { coldPrim.value.setRGB(p[0] / 255, p[1] / 255, p[2] / 255); env.value.setRGB(e[0] / 255, e[1] / 255, e[2] / 255); };
  const sprite = new THREE.Sprite(material);
  sprite.center.set(0.5, 0);
  sprite.scale.set(4.5, 4.5, 1);
  g.add(sprite);
  // The sheet is megabytes in HD: a kart whose sprite is hidden at once for a 3D model never fetches it (Kart.set3D wakes it)
  g.userData.wakeSprite = () => HD.wakeTexture(map);
  queueMicrotask(() => { if (sprite.visible) HD.wakeTexture(map); });
  const shadowMaterial = new THREE.MeshBasicMaterial({ map: blobShadowMap(), transparent: true, opacity: SHADOW_OPACITY, depthWrite: false,
    polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -4, toneMapped: false });
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 3.4), shadowMaterial);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.05;
  g.add(shadow);
  let shadowAlpha = 1, shadowHeight = 0, blob = true;
  const applyShadow = () => {
    const k = Math.max(0, 1 - shadowHeight / SHADOW_FADE);
    shadow.visible = blob && k > 0 && !!map.image;
    shadow.position.y = 0.05 - shadowHeight;
    shadow.scale.setScalar(0.5 + 0.5 * k);
    shadowMaterial.opacity = SHADOW_OPACITY * k * shadowAlpha;
  };
  applyShadow();
  // h: height of the kart's base over the ground under it (Infinity: no ground)
  g.userData.setShadow = h => { shadowHeight = h; applyShadow(); };
  g.userData.setBlob = on => { blob = on; applyShadow(); };   // off under a 3D model, which casts a shadow-map shadow instead
  // the sprite stands upright through the kart's origin, so its wheels read as touching the ground there: a shadow
  // centred on the origin spread toward the camera and made the kart look like it hovered. It is pushed away from
  // the camera so its near edge sits under the wheels.
  const shadowCam = new THREE.Vector3(), shadowInverse = new THREE.Quaternion();
  shadow.onBeforeRender = (_renderer, _scene, camera) => {
    camera.getWorldPosition(shadowCam);
    g.getWorldQuaternion(shadowInverse).invert();
    shadowCam.sub(g.position).applyQuaternion(shadowInverse);
    const d = Math.hypot(shadowCam.x, shadowCam.z), push = d > 1e-6 ? SHADOW_PUSH * shadow.scale.x / d : 0;
    shadow.position.x = -shadowCam.x * push;
    shadow.position.z = -shadowCam.z * push;
    shadow.updateMatrixWorld();
    shadow.modelViewMatrix.multiplyMatrices(camera.matrixWorldInverse, shadow.matrixWorld);
  };
  const cameraPosition = new THREE.Vector3(), local = new THREE.Vector3(), inverse = new THREE.Quaternion();
  const held = new WeakMap();   // per camera: the view angle the frame was last picked from
  sprite.onBeforeRender = (_renderer, _scene, camera) => {
    camera.getWorldPosition(cameraPosition);
    g.getWorldQuaternion(inverse).invert();
    local.copy(cameraPosition).sub(g.position).applyQuaternion(inverse);
    // unmirrored MK64 frames show the kart's left flank (nose to screen-left), i.e. camera on local -x.
    // EXTRA (camera.userData.mirror): the frame for the mirrored course's view, pre-flipped so the mirrored
    // projection draws it the way the ROM's sprite reads
    const flip = !!camera.userData.mirror;
    let angle = Math.atan2(flip ? local.x : -local.x, local.z);
    // the drawn heading wobbles 1-3 degrees a frame (the route's tangent noise under psi, Kart.syncMesh), and a
    // camera that does not sit on the heading (the finish cinematic, the other karts) saw the sprite flicker between
    // two views whenever a frame boundary fell under that wobble. The view angle is eased at VIEW_RATE and the
    // frame's angle only follows it past a deadband, so a bend or an orbiting camera still sweeps the frames while
    // a wobble keeps the frame it has. A cut (a jump over VIEW_SNAP) and a spin-out snap.
    const now = performance.now(), h = held.get(camera) ?? held.set(camera, { sm: angle, a: angle, t: now }).get(camera);
    const dS = wrapAngle(angle - h.sm);
    h.sm = Math.abs(dS) > VIEW_SNAP || g.userData.spinning ? angle : h.sm + dS * (1 - Math.exp(-Math.min(0.1, (now - h.t) / 1000) * VIEW_RATE));
    h.t = now;
    const dA = wrapAngle(h.sm - h.a);
    h.a = Math.abs(dA) > VIEW_SNAP || g.userData.spinning ? h.sm : Math.abs(dA) > VIEW_BAND ? h.sm - Math.sign(dA) * VIEW_BAND : h.a;
    const view = kartSpriteFrame(h.a, g.userData.spinning);
    if (g.userData.tumble != null) view.frame = 289 + g.userData.tumble;   // gKartTextureTumbles, still mirrored by view
    const column = view.frame % 21, row = Math.floor(view.frame / 21), back = view.mirrored !== flip;
    map.repeat.set((back ? -1 : 1) / 21, 1 / 16);
    map.offset.set((column + (back ? 1 : 0)) / 21, 1 - (row + 1) / 16);
    const lean = g.userData.lean || 0;
    material.rotation = lean;
    sprite.scale.y = 4.5 * (1 - (g.userData.squash || 0));   // landing bounce (Kart.stepBounce)
    // the frame's wheel row on the origin: an anchor in the sprite's own plane, not a drop of the sprite along the
    // group's up (the ground normal), which on a slope pushed the sprite sideways into the hill and under a steep
    // camera left the wheels below the ground. The lean rolls the sprite about that anchor (positive = counter-clockwise,
    // screen-left drops), dropping the outer wheel its reach * sin|lean| under the origin: the anchor is moved
    // (pre-rotation, so it comes out as a pure lift on screen) to keep the low wheel on the origin. The frame's full
    // half-width over-lifted (2-6 px over the shadow at drift lean): the wheels sit inboard of the frame's edge.
    const reach = wheels ? ((lean > 0) !== back ? wheels.left : wheels.right)[view.frame] * sprite.scale.x : 0;
    const lift = reach * Math.abs(Math.sin(lean));
    sprite.center.x = 0.5 - lift * Math.sin(lean) / sprite.scale.x;
    sprite.center.y = (wheels ? wheels.gap[view.frame] : 0) - (lift * Math.cos(lean) + WHEEL_CLEARANCE) / sprite.scale.y;
    sprite.userData.frame = view.frame;
    sprite.userData.mirrored = view.mirrored;
  };
  g.userData.character = character;
  // Lakitu fades a fished-out kart (player->alpha, LAKITU_FIZZLE)
  g.userData.setAlpha = a => {
    if (material.transparent !== a < 1) { material.transparent = a < 1; material.depthWrite = a >= 1; material.needsUpdate = true; }
    material.opacity = a;
    shadowAlpha = a; applyShadow();
  };
  g.userData.dispose = () => { map.dispose(); material.dispose(); shadow.geometry.dispose(); shadowMaterial.dispose(); };
  return g;
}

export class Kart {
  constructor(track, { color, s, d, isPlayer = false, skill = 1, name = 'Racer', character = 'mario', spawn = null, speedScale = 1, cc = 2 }) {
    this.track = track; this.isPlayer = isPlayer; this.skill = skill; this.name = name; this.character = character; this.speedScale = speedScale; this.cc = cc;
    this.s = s; this.psi = 0; this.phi = 0; this.v = 0;
    // inside the walls from the first ground lookup: a grid spot past the road's edge (Frappe Snowland's bridge)
    // would otherwise seed groundY from the ground beside the road and the kart would start on it, under the deck
    this.d = track.arena ? d : THREE.MathUtils.clamp(d, -(track.wallAt(s, -1) - 1.2), track.wallAt(s, 1) - 1.2);
    // arena (battle) kart: roams freely as (x, z, heading h) with facing (sin h, 0, cos h); spawn = { x, y, z, h }
    this.free = !!track.arena;
    if (this.free) {
      this.spawn = spawn; this.x = spawn.x; this.z = spawn.z; this.h = spawn.h; this.slip = 0; this.rescue = 0; this.balloons = 3;
      const g = track.groundAt(spawn.x, spawn.z, spawn.y) || track.groundBelow(spawn.x, spawn.z, spawn.y + 0.5);
      this.y = g ? g.y : spawn.y;
    }
    this.mesh = buildKartMesh(character);
    this.color = color;
    if (this.free) this.makeBalloons(character);
    this.crossings = 0; this.prevS = s;
    this.drift = 0;            // -1 left, +1 right, 0 none
    this.driftTime = 0; this.boost = 0;
    this.aiOffset = d; this.finished = false; this.finishTime = 0;
    this.frame = { pos: new THREE.Vector3(), T: new THREE.Vector3(), U: new THREE.Vector3(), R: new THREE.Vector3(), k: 0 };
    this.world = new THREE.Vector3(); this.fwd = new THREE.Vector3(); this.up = new THREE.Vector3();
    this.steerVis = 0; this.sparks = 0; this.offroad = false; this.hitWall = 0;
    this.item = null; this.itemTimer = 0; this.spin = 0; this.spinAngle = 0; this.invuln = 0;
    this.syncMesh();
  }

  get progress() { return this.crossings * this.track.length + this.s; }


  // half the width the sprite shows from behind (KART_HALF_WIDTH)
  get visualHalfWidth() { return KART_HALF_WIDTH[CHARACTER_ID[this.mesh.userData.character] ?? 0]; }

  // gKartBoundingBoxSizeTable, MK64 units (has_collided_horizontally_with_player)
  get boxSize() { return KART_RADIUS[CHARACTER_ID[this.mesh.userData.character] ?? 0] * 10; }

  // func_8008933C: a critter (Sherbet Land's penguins) at (ox, oz) moving (ovx, ovz) bonks the kart. The shove
  // D_8018CE10 unk_04 is -velocity * a2 on each axis, plus the critter's velocity * a3 where the kart is on the side
  // it moves towards; then 4 ticks before the next (unk_18[6]). MK64 units a frame; returns the shove squared.
  // func_8002C7E4 -> func_8002B9CC (CRITTER_TOUCH, not under a mushroom): a shove of 6.5 or more quarters currentSpeed
  // (velocity ~ currentSpeed^2) and spins the kart out (add_spinout_effect).
  bonk(ox, oz, ovx, ovz, a2, a3) {
    if (this.bonkWait > 0) return 0;
    this.bonkWait = 4;
    const f = this.frame, u = this.v / (0.1 * MK_FPS), c = Math.cos(this.phi), s = Math.sin(this.phi);
    const vx = (f.T.x * c + f.R.x * s) * u, vz = (f.T.z * c + f.R.z * s) * u;
    const kx = this.world.x * 10, kz = this.world.z * 10;
    this.push = [-vx * a2 + ((kx - ox) * ovx >= 0 ? ovx * a3 : 0), -vz * a2 + ((kz - oz) * ovz >= 0 ? ovz * a3 : 0)];
    const m2 = this.push[0] ** 2 + this.push[1] ** 2;
    if (!(this.boost > 0) && Math.sqrt(m2) >= 6.5) {
      this.v /= 16; this.drift = 0;
      if (!(this.spin > 0)) this.spin = 1.1;
    }
    return m2;
  }

  // func_800892E0: the shove moves the kart on top of its velocity (nextX = pos + velocity + unk_04) and steps
  // towards 0 at Sherbet Land's rates (func_80089020, faster while spinning out) every tick
  shoveStep(dt, denom) {
    const n = MK_FPS * dt;
    if (this.bonkWait > 0) this.bonkWait = Math.max(0, this.bonkWait - n);
    if (!this.push) return;
    const f = this.frame, px = this.push[0] * 0.1 * n, pz = this.push[1] * 0.1 * n, spun = this.spin > 0;
    this.s += (px * f.T.x + pz * f.T.z) / denom; this.d += px * f.R.x + pz * f.R.z;
    this.push = this.push.map(p => {
      const a = Math.abs(p), step = (a <= 0.5 ? 0.025 : a <= 2 ? 0.075 : a <= 4 ? (spun ? 0.15 : 0.1) : (spun ? 0.25 : 0.15)) * n;
      return a <= step ? 0 : p - Math.sign(p) * step;
    });
    if (!this.push[0] && !this.push[1]) this.push = null;
  }

  // mode: 'low' | 'high' | 'vertical' (TUMBLE). lift is the hop height above the kart's ground in MK64 units.
  startTumble(mode) {
    const c = TUMBLE[mode];
    this.spin = 0; this.spinAngle = 0; this.drift = 0; this.boost = 0;
    this.tumble = { mode, a8: 0, laps: c.laps, ground: 0, lift: 0, vy: 0, hop: c.hop(CHARACTER_ID[this.mesh.userData.character] ?? 0),
      acc: 0, jerk: c.jerk, t: 0 };
  }

  tumbleUpdate(dt) {
    for (this.tumble.t += dt; this.tumble && this.tumble.t >= TICK; ) { this.tumble.t -= TICK; this.tumbleTick(); }
  }

  // one 60 Hz tick: the effect (func_8008C62C / apply_hit_by_star_effect / func_8008E4A4), then the hop
  // (func_8002AAC0: acceleration -= jerk within +-9, velocity += acceleration up to 15, ends at 0) and kartGravity
  // on velocity[1] with the 0.12 * kartFriction drag, both added to the height (func_8002B9CC nextY)
  tumbleTick() {
    const T = this.tumble, c = TUMBLE[T.mode], top = this.top || MAX_SPEED;
    if (T.mode === 'low') {   // player_decelerate_alternative(player, 5): velocity ~ currentSpeed^2
      const cs = Math.max(0, 320 * Math.sqrt(Math.max(0, this.v) / top) - 5);
      this.v = top * (cs / 320) ** 2;
    } else {
      if (T.lift <= 0 && ++T.ground >= c.ground) { this.tumble = null; return; }   // unk_0E0
      this.v = T.mode === 'vertical' ? 0 : this.v * (1 - DRAG);
    }
    T.a8 += c.step;
    if (T.a8 >= 0x2000) {
      T.a8 = 0;
      if (--T.laps === 0) { if (T.mode === 'low') this.v = 0; this.tumble = null; return; }   // unk_236
    }
    T.acc = THREE.MathUtils.clamp(T.acc - T.jerk, -9, 9);
    T.hop = Math.min(15, T.hop + T.acc);
    if (T.hop <= 0) T.hop = T.acc = T.jerk = 0;
    T.vy += (-c.gravity - T.vy * 0.12 * 5800) / 6000;
    T.lift += T.hop + T.vy;
    if (T.lift <= 0) { T.lift = 0; T.vy = 0; }
  }

  // Can the kart drive straight to (x, y, z)? Ground sampled every 3 units: no wall, no hole, no step over 2.5
  // units, and it arrives on the point's floor (the battle mode has no CPU drivers on the console, so no ROM paths).
  clearPath(x, y, z) {
    const t = this.track, n = Math.max(1, Math.ceil(Math.hypot(x - this.x, z - this.z) / 3));
    let px = this.x, pz = this.z, py = this.y;
    for (let k = 1; k <= n; k++) {
      const qx = this.x + (x - this.x) * k / n, qz = this.z + (z - this.z) * k / n;
      if (t.blocked(px, pz, qx, qz, py)) return false;
      const g = t.groundAt(qx, qz, py) || t.groundBelow(qx, qz, py + 0.5);
      if (!g || Math.abs(g.y - py) > 2.5) return false;
      px = qx; pz = qz; py = g.y;
    }
    return Math.abs(py - y) < 2;
  }

  // Arena CPU: chase the nearest opponent it can drive straight to; when walls or another floor are in the way,
  // drive via the item box spots (on every deck and ramp), picking the reachable one that is closest to an
  // opponent. Re-planned twice a second; walls and edges ahead still turn it towards the open side.
  thinkFree(dt, karts, items = null) {
    const t = this.track;
    this.plan = (this.plan ?? 0) - dt;
    if (this.plan <= 0) {
      this.plan = 0.5;
      const foes = karts.filter(o => o !== this && !o.out && !(o.rescue > 0)).sort((a, b) =>
        Math.hypot(a.x - this.x, a.z - this.z) - Math.hypot(b.x - this.x, b.z - this.z));
      this.goal = foes.find(o => this.clearPath(o.x, o.y, o.z)) || null;
      if (!this.goal && foes.length) {
        if (!t.navSpots) t.navSpots = t.def.native.itemBoxes.map(([x, y, z]) => {
          const g = t.groundBelow(x * 0.1, z * 0.1, y * 0.1 + 0.5);   // NATIVE_SCALE
          return g && { x: x * 0.1, y: g.y, z: z * 0.1 };
        }).filter(Boolean);
        const near = (p, o) => Math.hypot(p.x - o.x, p.z - o.z) + 4 * Math.abs(p.y - o.y);
        let best = Infinity;
        for (const p of t.navSpots) {
          if (p === this.lastSpot || Math.hypot(p.x - this.x, p.z - this.z) < 4 || !this.clearPath(p.x, p.y, p.z)) continue;
          const cost = Math.min(...foes.map(o => near(p, o))) + 0.3 * Math.hypot(p.x - this.x, p.z - this.z);
          if (cost < best) { best = cost; this.goal = p; }
        }
      }
    }
    const target = this.goal && !this.goal.out ? this.goal : null;
    if (target && !(target instanceof Kart) && Math.hypot(target.x - this.x, target.z - this.z) < 4) { this.lastSpot = target; this.plan = 0; }
    this.wander = (this.wander ?? 0) + (Math.random() - 0.5) * dt * 2;
    this.wander = THREE.MathUtils.clamp(this.wander, -0.8, 0.8);
    let want = target ? Math.atan2(target.x - this.x, target.z - this.z) + this.wander * 0.2 : this.h + this.wander;
    // a dropped banana / fake item box in the way ahead (Items.hazards): steer past it on the side it is not on.
    // Not in MK64 (its CPUs keep to their path); the walls and edges below still win
    for (const o of items || []) {
      if (o.x === undefined || (o.owner === this && o.safe > 0)) continue;
      const dx = o.x - this.x, dz = o.z - this.z, dist = Math.hypot(dx, dz);
      if (dist > 8 + Math.abs(this.v) * 0.5 || Math.abs(o.y - this.y) > 2.5) continue;
      const off = Math.atan2(Math.sin(Math.atan2(dx, dz) - want), Math.cos(Math.atan2(dx, dz) - want));
      if (Math.abs(off) * dist < 3.5) { want = Math.atan2(dx, dz) - (off >= 0 ? 1 : -1) * Math.atan2(3.5, Math.max(dist, 1)); break; }
    }
    // probe ahead (further the faster it goes): a wall or a drop there turns the kart towards the open side
    const reach = 6 + Math.abs(this.v) * 0.5;
    // ground sampled along the ray: a step down of up to 6 units (decks, slabs) is fine, a hole is not
    const probe = (ang, dist = reach) => {
      let px = this.x, pz = this.z, py = this.y;
      for (let k = 1; k <= 3; k++) {
        const qx = this.x + Math.sin(ang) * dist * k / 3, qz = this.z + Math.cos(ang) * dist * k / 3;
        if (t.blocked(px, pz, qx, qz, py)) return false;
        const g = t.groundAt(qx, qz, py) || t.groundBelow(qx, qz, py + 0.5);
        if (!g || g.y < py - 6) return false;
        px = qx; pz = qz; py = g.y;
      }
      return true;
    };
    let blockedAhead = false;
    if (!probe(this.h) || !probe(this.h + 0.3, reach * 0.8) || !probe(this.h - 0.3, reach * 0.8)) {   // a corridor, not a single ray
      blockedAhead = true;
      if (this.avoid == null) {
        const l = probe(this.h + 0.8), r = probe(this.h - 0.8);
        this.avoid = l && !r ? 1 : r && !l ? -1 : probe(this.h + 1.6) ? 1 : probe(this.h - 1.6) ? -1 : (Math.random() < 0.5 ? 1 : -1);
      }
      want = this.h + this.avoid * 1.4;
    } else this.avoid = null;
    // nose stuck on a wall: no speed means no steering, so back off for a moment turning towards the open side
    // (reversing, steering right turns h positive)
    if (this.reverse > 0) { this.reverse -= dt; return { throttle: 0, brake: 1, steer: this.avoid || 1, drift: false }; }
    this.stuckT = Math.abs(this.v) < 3 && !(this.spin > 0) && !this.tumble ? (this.stuckT || 0) + dt : 0;
    if (this.stuckT > 0.7) { this.stuckT = 0; this.reverse = 0.9; }
    let diff = want - this.h;
    diff = Math.atan2(Math.sin(diff), Math.cos(diff));
    const steer = THREE.MathUtils.clamp(-diff * 2.5, -1, 1);   // steering right turns h negative
    return { throttle: blockedAhead ? 0.3 : Math.abs(diff) > 2.2 ? 0.5 : 1, brake: blockedAhead && this.v > 18 ? 0.8 : 0, steer, drift: false };
  }

  think(dt, karts, hazards = null, items = null) {
    if (this.free) return this.thinkFree(dt, karts, items);
    const t = this.track, look = 14 + this.v * 0.6;
    const f = t.frameAt(this.s + look, { pos: new THREE.Vector3(), T: new THREE.Vector3(), U: new THREE.Vector3(), R: new THREE.Vector3(), k: 0 });
    let target = this.aiOffset;
    // a finished kart on its cinematic laps drives a racing line: eased to the inside of the bend ahead (positive
    // d is the inside when k > 0: along = ds * (1 - k * d)), back to the middle on the straights; the lane is
    // kept only where the body clears the course's steep faces (Mario Raceway's pipe, ...) over the next
    // lengths, else the nearest clear lane; a kart pushing on a face without getting on backs off for a moment
    if (this.finished) {
      const fr = this.lineFrame ??= { pos: new THREE.Vector3(), T: new THREE.Vector3(), U: new THREE.Vector3(), R: new THREE.Vector3(), k: 0 };
      let kk = f.k;
      for (const extra of [12, 24]) kk += t.frameAt(this.s + look + extra, fr).k;
      // the bend ahead is the route's curvature averaged over three samples (the route wiggles: point samples
      // spike to twice the bend's). The steering only turns 1.9 * speedFactor rad/s (update), so the speed the
      // bend can be held at with a margin is v (1 + v / 90) / 1.9 <= 0.9 / k: brake for the corner, power out
      const kavg = Math.abs(kk / 3);
      this.cornerV = kavg > 1e-4 ? 1.7 / kavg / (1 + this.v / 90) : Infinity;
      const line = Math.sign(kk) * Math.min(7, kavg * 400);
      this.lineD = (this.lineD ?? this.d) + (line - (this.lineD ?? this.d)) * Math.min(1, dt * 1.5);
      target = this.lineD;
      if (t.wallPush) {
        this.probeT = (this.probeT ?? 0) - dt;
        if (this.probeT <= 0) {
          this.probeT = 0.1;
          const reach = 10 + this.v * 0.5;
          const clear = lane => {
            for (let i = 1; i <= 3; i++) {
              t.frameAt(this.s + reach * i / 3, fr);
              const x = fr.pos.x + fr.R.x * lane, z = fr.pos.z + fr.R.z * lane, g = t.groundAt(x, z, fr.pos.y + 2);
              if (t.wallPush(x, z, x, z, g ? g.y : fr.pos.y, this.visualHalfWidth)) return false;
            }
            return true;
          };
          this.lane = [0, -4, 4, -8, 8].map(o => target + o).find(clear) ?? target;
        }
        target = this.lane;
      }
      let adv = this.s - (this.lastS ?? this.s); if (adv < -t.length / 2) adv += t.length;
      this.lastS = this.s;
      this.stuckT = adv < dt * 3 && !(this.spin > 0) && !this.tumble && !this.rescue ? (this.stuckT || 0) + dt : 0;
      if (this.stuckT > 0.8) { this.stuckT = 0; this.reverse = 0.9; }
    }
    // a racing CPU that has not got 8 along the route in 4 s (spun out, tumbling, in flight or in Lakitu's hands aside)
    // is wedged where its driver cannot steer out: Lakitu fishes it out (src/lakitu.js) and drops it on the route at
    // its last ground spot. Not in MK64, whose CPUs keep to their path; here a kart pushed out wide beside Royal
    // Raceway's ramp at (125, -230) was held out by the ramp's side face, drove into the grass wedge where that face
    // meets the barrier at (70, -196) and stayed there for the rest of the race (about 1 race in 3)
    if (!this.finished) {
      let adv = this.s - (this.watchS ??= this.s);
      if (adv < -t.length / 2) adv += t.length; else if (adv > t.length / 2) adv -= t.length;
      if (adv > 8 || this.spin > 0 || this.tumble || this.air || this.rescue) { this.watchS = this.s; this.watchT = 0; }
      else if ((this.watchT = (this.watchT || 0) + dt) > 4 && !this.fell) { this.watchT = 0; this.fell = { kind: 'drop', base: this.y ?? this.world.y }; }
    }
    for (const o of karts) { // dodge slower karts ahead
      if (o === this) continue;
      let ds = o.s - this.s; if (ds < -t.length / 2) ds += t.length; if (ds > t.length / 2) ds -= t.length;
      if (ds > 0 && ds < 18 && Math.abs(o.d - this.d) < 3.5) target = this.d + (o.d >= this.d ? -4 : 4);
    }
    // the lane is kept clear of the narrowest wall limit just ahead too: where the limit closes in (beside Koopa
    // Troopa Beach's narrow ramp at (10, 277) it drops from 40 to 3.5) the clamp snapped the karts still out wide
    // in by a few units at once and bounced them off it. The limit is the dry one (Track.dryAt): beside D.K.'s Jungle
    // Parkway's river at (92, -188) the wall limit runs 40 out across the water, the lane (aiOffset -4.8) reached the
    // bank's edge and a kart a race slid down it into the river
    let wl = t.dryAt(this.s, -1), wr = t.dryAt(this.s, 1);
    for (let a = 2; a <= 10 + Math.max(0, this.v) * 0.3; a += 2) { wl = Math.min(wl, t.dryAt(this.s + a, -1)); wr = Math.min(wr, t.dryAt(this.s + a, 1)); }
    const lo = -Math.min(HALF_WIDTH, wl) + 2.5, hi = Math.min(HALF_WIDTH, wr) - 2.5;
    target = THREE.MathUtils.clamp(target, lo, hi);
    // Toad's Turnpike's traffic (Traffic.spots; update_player_track_position_factor_from_vehicle: a vehicle on the
    // path up to 21 points ahead moves the CPU's lane target off its lane - a left-lane vehicle to the right of it,
    // a right-lane one to the left, a middle one to the kart's own side). Here every vehicle within the lookahead
    // (growing with the closing speed: EXTRA's traffic drives against the karts) bars the lane across its body (half
    // width + the kart's + 1). A kart whose body is in the lane of a close vehicle (its tail under 0.7 s or 4 off, or
    // beside it) picks a spot to get out to (below), and brakes down to the speed of one going its way while its tail
    // is under 0.5 s or 3 off, i.e. follows it until a lane opens (not in MK64; the karts lag their lane target by a
    // few units, and steering for a far lane from inside the vehicle's took them through its tail. Never below the
    // vehicle's speed: braked to a crawl the kart has no sideways speed left to get out with, and in EXTRA a stop in
    // the lane of an oncoming truck is a hit); otherwise a barred lane target moves to such a spot too
    this.trafficBrake = false;
    if (hazards?.length) {
      const hw = this.visualHalfWidth, near = [];
      for (const o of hazards) {
        let ds = o.s - this.s; if (ds < -t.length / 2) ds += t.length; if (ds > t.length / 2) ds -= t.length;
        const closing = Math.max(0, this.v - o.v), gap = o.hw + hw + 1;
        if (ds > -o.fwd - 2 && ds < look + o.back + closing * 0.4) {
          const ttc = ds > o.back ? (ds - o.back) / Math.max(closing, 0.1) : 0;   // until the nose reaches its tail
          near.push({ ds, ttc, tail: ds - o.back, close: ttc < 0.7 || ds - o.back < 4, follow: o.v > 0 && closing > 0, c: o.d, w: o.hw + hw, lo: o.d - gap, hi: o.d + gap });
        }
      }
      if (near.length) {
        const barred = (x, m) => near.some(n => x > n.lo + m && x < n.hi - m);
        const reachable = x => !near.some(n => n.close && ((this.d <= n.lo && x >= n.hi) || (this.d >= n.hi && x <= n.lo)));
        // room the kart's body has at x from the close vehicles (under 0 is overlap): the space between two side by
        // side oncoming vehicles is 3.7-4 wide, the kart 2.7 - the lane margins above (1 a side) would never find it
        const room = x => Math.min(Infinity, ...near.filter(n => n.close).map(n => Math.abs(x - n.c) - n.w));
        // the spots to try: the lanes' edges and the middle of each gap between two vehicles, within the wall limits;
        // one the kart can reach with 0.3 of room, the nearest first (clear of the far vehicles' lanes too first)
        const open = list => {
          const spots = list.flatMap(n => [n.lo, n.hi]);
          for (const a of near) for (const b of near) if (a !== b && b.c > a.c) spots.push((a.c + a.w + b.c - b.w) / 2);
          const ok = spots.map(x => THREE.MathUtils.clamp(x, lo, hi)).filter(reachable);
          const fit = ok.filter(x => room(x) >= 0.3).sort((a, b) => (barred(a, 0.5) - barred(b, 0.5)) || Math.abs(a - this.d) - Math.abs(b - this.d));
          return fit.length ? fit[0] : ok.length ? ok.reduce((p, x) => (room(x) > room(p) ? x : p)) : null;   // nothing fits: the most room
        };
        const inside = near.filter(n => n.close && this.d > n.lo && this.d < n.hi);
        // the spot, once picked, is kept while it still fits (the vehicles in reach come and go as they pass, and
        // re-picking the nearest spot each time swung the karts from one side of the road to the other in front of
        // EXTRA's oncoming trucks)
        const held = this.trafficSpot;
        const keep = held !== null && held !== undefined && held >= lo && held <= hi && reachable(held) && room(held) >= 0.3;
        if (inside.length) {
          const spot = keep ? held : open(inside);
          if (spot !== null) target = spot;
          this.trafficSpot = spot;
          if (inside.some(n => n.follow && n.tail > -1 && (n.ttc < 0.5 || n.tail < 3) && Math.abs(this.d - n.c) - n.w < 0.3)) this.trafficBrake = true;
        } else if (barred(target, 0)) {
          const spot = keep ? held : open(near);
          if (spot !== null) target = spot;
          this.trafficSpot = spot;
        } else this.trafficSpot = null;
      }
    }
    this.dbgT = target;
    // a racing CPU's lane is kept where its body clears the steep faces over the next lengths too (as the finished
    // kart's above), probed every 1.5 units so a ramp is not stepped over: Koopa Troopa Beach's ramps at (-4, 69),
    // (-4, 48) and (-177, 18) stand on the road, and a lane along their side (d 4-6) brushed their side faces
    // ~10 times a lap; the nearest clear lane, toward the route first, takes the ramp or keeps off it. The offset is
    // kept for 0.1 s. (Every 3 units missed the 2.5-long side faces of the ramp at (-113, 114) on some probes, and the
    // lane flicked back onto them.) The 4-unit steps come first, so the karts still take the ramps; the 2-unit ones
    // keep a lane in the gap beside the small ramp at (-60, 170) (d -7..-5, slope rock past it) instead of crossing
    // its side to the far one.
    // A lane change, once started, is held (up to 1 s) while that lane stays clear and the kart has not got there
    // yet: the start ramp at (-177, 18) blocked a kart's lane (-4.8) beside its left side and it set off left (-6.8),
    // then a probe a few lengths on found the lane onto the ramp (-0.8) clear first and turned it back right
    // through the side face. A face just past a drop of the lane's ground is the lip the kart leaves behind (it
    // flies off it), not one it meets: the start ramp's lip over the dip past it (0.9 down to -0.8) read as a face
    // across every lane on the ramp, so the lanes onto it flicked blocked and clear as the lip came into reach.
    if (t.wallPush && !this.finished) {
      this.laneT = (this.laneT ?? 0) - dt;
      this.laneHold = (this.laneHold ?? 0) - dt;
      if (this.laneT <= 0) {
        this.laneT = 0.1;
        const fr = this.lineFrame ??= { pos: new THREE.Vector3(), T: new THREE.Vector3(), U: new THREE.Vector3(), R: new THREE.Vector3(), k: 0 };
        const reach = 10 + Math.max(0, this.v) * 0.5, hw = this.visualHalfWidth;
        const clear = (lane, path) => {
          let gy = null, drop = -Infinity;
          for (let a = 1.5; a <= reach; a += 1.5) {
            t.frameAt(this.s + a, fr);
            const dl = path ? lane + (this.d - lane) * Math.exp(-a / 12) : lane;
            const x = fr.pos.x + fr.R.x * dl, z = fr.pos.z + fr.R.z * dl, g = t.groundAt(x, z, fr.pos.y + 2);
            const y = g ? g.y : fr.pos.y;
            if (gy !== null && y < gy - 0.5) drop = a;
            gy = y;
            if (a - drop > 3 && t.wallPush(x, z, x, z, y, hw)) return false;
          }
          return true;
        };
        const side = target > 0 ? -1 : 1;   // toward the route first: the ramps stand on it
        const prev = this.laneOff ?? 0, ok = (o, path) => target + o >= lo && target + o <= hi && clear(target + o, path);
        if (!(prev && this.laneHold > 0 && Math.abs(this.d - target - prev) > 1 && ok(prev))) {
          const offs = [0, 4 * side, -4 * side, 2 * side, -2 * side, 6 * side, -6 * side, 8 * side, -8 * side];
          this.laneOff = offs.find(o => ok(o, true)) ?? offs.find(o => ok(o)) ?? 0;
          if (this.laneOff !== prev) this.laneHold = 1;
        }
      }
      target += this.laneOff;
    }
    // a dropped banana / fake item box on the lane ahead (Items.hazards, hit inside 2.2 of it): the lane moves to
    // the nearer side clear of it within the wall limits, kept until the kart is past. Not in MK64 (its CPUs keep
    // to their path and run into them)
    for (const o of items || []) {
      if (o.d === undefined || (o.owner === this && o.safe > 0)) continue;
      let ds = o.s - this.s; if (ds < -t.length / 2) ds += t.length; if (ds > t.length / 2) ds -= t.length;
      if (ds < -1 || ds > 10 + Math.max(0, this.v) * 0.8 || Math.abs(target - o.d) >= 3.6) continue;
      const sides = [o.d - 3.8, o.d + 3.8].filter(x => x >= lo && x <= hi).sort((a, b) => Math.abs(a - this.d) - Math.abs(b - this.d));
      if (sides.length) target = sides[0];
    }
    const want = Math.atan2(target - this.d, this.finished ? 20 : 14);
    // plus the steer that turns the nose with the route under the kart (update: psi -= k * ds, steering turns
    // 1.9 * speedFactor rad/s), the bend's curvature averaged over the next few lengths: with only the heading
    // error, Koopa Troopa Beach's bend at (10, 275) (k ~0.03, ~1.3 rad/s at full speed) carried the karts 2-3
    // units wide into the narrow ramp's limit and the rock face at (20, 250)
    const kv = (t.frameAt(this.s + 2, this.ffFrame ??= { pos: new THREE.Vector3(), T: new THREE.Vector3(), U: new THREE.Vector3(), R: new THREE.Vector3(), k: 0 }).k
      + t.frameAt(this.s + 5, this.ffFrame).k + t.frameAt(this.s + 8, this.ffFrame).k) / 3;
    const sf = THREE.MathUtils.clamp(Math.abs(this.v) / 10, 0, 1) / (1 + Math.abs(this.v) / 90);
    const ff = this.v > 0 && sf > 0.05 ? kv * this.v / Math.max(0.3, 1 - kv * this.d) / (1.9 * sf) : 0;
    // the error is taken on the travel direction phi, which trails the nose in a bend by about k v / grip (update):
    // on the nose alone the karts held ~0.1 rad less than wanted through Koopa Troopa Beach's wiggly bends and came
    // to the ramp faces 1-2 units short of their lane. Only the trail is counted (at most 0.3): after a wall
    // flipped phi round (DK's Jungle Parkway's bridge at (-137, -58)) the nose still steers by itself.
    const slip = THREE.MathUtils.clamp(this.phi - this.psi, -0.3, 0.3);
    const steer = THREE.MathUtils.clamp(ff + (want - this.psi - slip) * (this.finished ? 2.5 : 3.5), -1, 1);
    const sharp = Math.abs(f.k) * (this.v * this.v) / 40;
    // backing off a face: reversing, the nose turns the other way for the same steer (Kart.update dir)
    if (this.reverse > 0) { this.reverse -= dt; return { throttle: 0, brake: 1, steer: -steer, drift: false }; }
    if (this.trafficBrake) return { throttle: 0, brake: 0.6, steer, drift: false };
    // the finished kart brakes early for a tight bend instead of sliding wide into the wall
    if (this.finished && this.v > this.cornerV) return { throttle: 0, brake: this.v > this.cornerV * 1.15 ? 0.6 : 0.2, steer, drift: false };
    // a racing CPU brakes where the bend just ahead turns the route faster than full steer turns the nose (k v over
    // 1.9 * speedFactor rad/s): held at full speed it slid wide across its lane. Koopa Troopa Beach's bend into the
    // ramp pair at (-4, 69) / (-4, 48) (k ~0.045 at v 43, steer pinned at 1) carried the karts 5 units over, off the
    // first ramp's left half and onto the second one's left side face (5-13 hits a race). On full lock the bend under
    // it now (kv, s+2..8) counts too: the lookahead alone runs past the end of a hairpin while the kart is still in it,
    // so in Sherbet Land's at (47, -67) (s84-95, k -0.13) it powered out on full lock and slid onto the outside wall
    if (!this.finished && !this.air && this.v > 0 && sf > 0.05) {
      const kn = (t.frameAt(this.s + 6, this.ffFrame).k + t.frameAt(this.s + 10, this.ffFrame).k + t.frameAt(this.s + 14, this.ffFrame).k) / 3;
      const need = Math.max(Math.abs(kn), Math.abs(steer) >= 1 ? Math.abs(kv) : 0) * this.v / (1.9 * sf);
      if (need > 1) return { throttle: 0, brake: Math.min(1, (need - 1) * 2), steer, drift: false };
      // and lifts while full steer still leaves it sliding onto the wall limit within half a second: out of Banshee
      // Boardwalk's hairpin at (-5, -210) the karts powered away with the travel 0.2 rad outward of the nose (slip,
      // phi - psi), drifted 2 units across on full lock and hit the outside limit (20-30 times a race)
      const side = Math.sign(this.phi), lat = this.v * Math.sin(this.phi) * 0.5;
      if (Math.abs(steer) >= 1 && Math.sign(steer) === -side && Math.abs(this.phi) > 0.1
        && side * (this.d + lat) > t.wallAt(this.s + this.v * 0.5, side) - 1.2) return { throttle: 0, brake: 0.5, steer, drift: false };
      // and brakes where the route limit closes in ahead behind a steep face it is still out beside, its sideways move
      // not getting it in by then: out wide of the bend before Royal Raceway's ramp (k 0.03 at (160, -255)) the karts
      // came to the ramp's foot at (125, -230) 5-6 out, its limit 4.5, were held out by its side face and drove along
      // it into the grass wedge where it meets the barrier at (70, -196), for Lakitu (3 races in 6)
      const sg = Math.sign(this.d) || 1;
      if (sg * this.d < t.wallAt(this.s, sg) - 1.2) {
        for (let a = 2; a <= 6 + this.v * 0.6; a += 2) {
          const need = sg * this.d - (t.wallAt(this.s + a, sg) - 1.5);
          if (need > -sg * Math.tan(THREE.MathUtils.clamp(this.phi, -1, 1)) * a && this.wallBetween(t, this.d, sg * (t.wallAt(this.s + a, sg) - 1.5), this.s + a))
            return { throttle: 0, brake: 1, steer, drift: false };
        }
      }
    }
    // regulate_cpu_speed: under the class minimum always accelerate; at or above the target speed decelerate 2
    if (this.v >= CPU_MIN_SPEED[this.cc] * MK_UNIT) {
      const tbl = CPU_TARGET[t.def.id] || CPU_TARGET.default, n = t.n;
      const straight = t.cpuStraight && t.cpuStraight[Math.floor((((this.s % t.length) + t.length) % t.length) / t.ds) % n];
      let cap = (straight || this.drift || this.air ? tbl.curve : tbl.normal)[this.cc];
      if (Math.abs(this.d) > 0.9 * HALF_WIDTH) cap = tbl.off[this.cc];
      if (this.v >= cap * MK_UNIT) return { throttle: 0, brake: 2 * CPU_SLOW_BRAKE, steer, drift: false };
      if (this.aiSpeed === 'slow') return { throttle: 0, brake: CPU_SLOW_BRAKE, steer, drift: false };
    }
    // our steering model still needs a lift in the tightest bends (not in MK64)
    return { throttle: sharp > 1.4 ? 0.2 : 1, brake: 0, steer, drift: false };
  }

  update(dt, input) {
    if (this.free) return this.updateFree(dt, input);
    if (this.rescue) { this.v = 0; this.drift = 0; this.boost = 0; this.spin = 0; this.spinAngle = 0; return; }   // held by Lakitu (src/lakitu.js)
    const t = this.track;
    const absD = Math.abs(this.d);
    this.offroad = absD > HALF_WIDTH + 1.5 && !this.apart;
    let scale = this.speedScale * (this.isPlayer ? 1 : 0.93 + 0.05 * this.skill);
    // CPU_FAST_EFFECT: unk_0E8 eases to 380 on top of the speed force currentSpeed^2 / 25 (func_80030150);
    // top velocity is linear in the force: (cs^2 / 25 + 380) / (cs^2 / 25)
    if (!this.isPlayer && this.aiSpeed === 'fast') scale *= 1 + 380 * 25 / (320 * 320 * this.speedScale);
    this.top = MAX_SPEED * scale;
    let max = (this.boost > 0 ? BOOST_SPEED : MAX_SPEED) * scale;
    if (this.offroad && this.boost <= 0) max *= 0.45;
    // a finished kart keeps racing laps under the CPU driver (race_logic.c: player->type |= PLAYER_CPU), main.js
    if (this.spin > 0) {
      this.spin -= dt; this.spinAngle += dt * 11;
      input = { throttle: 0, brake: 0, steer: 0, drift: false };
      if (this.spin <= 0) this.spinAngle = 0;
    }
    if (this.tumble) { this.tumbleUpdate(dt); input = { throttle: 0, brake: 0, steer: 0, drift: false }; }

    this.throttle = input.throttle > 0;   // kartProps THROTTLE (exhaust smoke rate)
    // longitudinal
    if (input.throttle > 0) {
      const dv = (14 + 10 * (1 - this.v / max)) * Math.max(0, 1 - this.v / max) * input.throttle * dt * 2.2 + (this.boost > 0 ? 40 * dt : 0);
      this.phi = this.psi + this.thrust(dv, this.phi - this.psi);
    }
    if (input.brake > 0) this.v -= (this.v > 0 ? 55 : 14) * input.brake * dt;
    // coasting drag fades out with the throttle: at full throttle it held the kart at 88% of max, below the
    // decomp's terminal velocity (force / (0.12 * kartFriction)), e.g. 62 instead of 70.6 km/h for 150cc Mario
    this.v -= Math.sign(this.v) * 4 * dt * (1 - Math.max(0, input.throttle));
    // a boost tops out at BOOST_SPEED (its +40/s had no ceiling: a mushroom reached 124, a star 205, 2.8-4.7x top
    // speed, and hit Koopa Troopa Beach's rocks hard enough to fly over and into them); after it, the excess bleeds off
    if (this.v > max) this.v = this.boost > 0 ? max : Math.max(max, this.v - 30 * dt);
    this.v = Math.max(this.v, -12);
    if (this.boost > 0) this.boost -= dt;

    // drifting
    if (input.drift && !this.drift && this.v > 18 && Math.abs(input.steer) > 0.25) {
      this.drift = Math.sign(input.steer); this.driftTime = 0;
    }
    if (this.drift) {
      this.driftTime += dt;
      if (!input.drift || this.v < 12) {
        if (this.driftTime > 2.2) this.boost = 1.6; else if (this.driftTime > 1.1) this.boost = 0.8;
        this.drift = 0; this.driftTime = 0;
      }
    }
    // steering
    let steer = input.steer;
    if (this.drift) steer = this.drift * 0.3 + steer * 0.7;   // into the drift 1.0, neutral 0.3, counter-steer -0.4 (straightens / turns out)
    // against a wall (wallT) some steering stays at a standstill, so the nose can be turned off it
    const speedFactor = Math.max(this.wallT > 0 ? 0.35 : 0, THREE.MathUtils.clamp(Math.abs(this.v) / 10, 0, 1) / (1 + Math.abs(this.v) / 90));
    this.steerVis += (input.steer - this.steerVis) * Math.min(1, dt * 12);
    const dir = this.v >= 0 ? 1 : -1;
    // drift turn: full lock into a drift (1.2 * 1.6) matches normal full lock, as in MK64 (player_controller.c: drift
    // unk_078 = 53 * (var + 3.5) * 0.65 ~ 280 vs normal 53 * var * 1.4 ~ 287 at 150cc top speed); 2.3 turned 45% more
    this.psi += steer * (this.drift ? 1.6 : 1.9) * speedFactor * dt * dir;
    // the player can turn all the way round (detect_wrong_player_direction -> Lakitu's reverse sign), wrapped to
    // +-180 degrees with phi alongside; CPU karts keep to +-83 degrees of the course
    if (!this.isPlayer) this.psi = THREE.MathUtils.clamp(this.psi, -1.45, 1.45);
    else if (Math.abs(this.psi) > Math.PI) { const w = Math.sign(this.psi) * 2 * Math.PI; this.psi -= w; this.phi -= w; }
    // drift grip: lower slides the kart wider (slide angle ~ turn / grip)
    const grip = this.drift ? 2.5 : 9;
    this.phi += (this.psi - this.phi) * Math.min(1, grip * dt);
    if (this.drift) this.v -= 2 * dt;

    // advance along track (Frenet frame)
    t.frameAt(this.s, this.frame);
    const k = this.frame.k;
    const dsActual = this.v * dt;
    this.stepLen = Math.abs(dsActual);   // routeWallPush: a world step longer than this came from the route frame / limit
    const along = dsActual * Math.cos(this.phi);
    const lateral = dsActual * Math.sin(this.phi);
    let denom = (1 - k * this.d < 0.3 && this.routeStep(t, along, lateral)) || 0;
    if (!denom) {
      denom = frameDen(k, this.d);
      const ds = along / denom;
      this.s += ds; this.d += lateral;
      const yaw = k * ds;                 // frame rotates under us
      this.psi -= yaw; this.phi -= yaw;
    }
    this.shoveStep(dt, denom);

    // safety net: still against a wall (last frame's, wallN) at a crawl for half a second, the kart is moved 0.5 off
    // it and its nose turned up to 0.3 rad toward the wall's outward side; the wall checks below still apply
    this.wallStuck = this.wallT > 0 && Math.abs(this.v) < 3 && !(this.spin > 0) && !this.tumble ? (this.wallStuck || 0) + dt : 0;
    if (this.wallStuck > 0.5 && this.wallN) {
      this.wallStuck = 0;
      this.s += 0.5 * this.wallN.t / denom; this.d += 0.5 * this.wallN.r;
      let turn = Math.atan2(this.wallN.r, this.wallN.t) - this.psi;
      turn = THREE.MathUtils.clamp(Math.atan2(Math.sin(turn), Math.cos(turn)), -0.3, 0.3);
      this.psi += turn; this.phi += turn;
      if (!this.isPlayer) this.psi = THREE.MathUtils.clamp(this.psi, -1.45, 1.45);
    }

    // far out past the limit on another stretch of the route (Yoshi Valley's maze: its left fork at s225 comes out
    // on the route at s~510 while the kart's s stayed at 260, 150 out, and the limit there dragged it sideways
    // against the bridge's rail): the kart is put on that stretch
    if (Math.abs(this.d) > t.wallAt(this.s, Math.sign(this.d)) + 4) denom = this.rejoinRoute(t) ?? denom;

    // walls
    const sgn = Math.sign(this.d), wall = t.wallAt(this.s, sgn) - 1.2, out = Math.abs(this.d) - wall;
    // the limit closing in under the kart (more than a frame's sideways move past it at once: beside Koopa Troopa
    // Beach's narrow ramp at (10, 277) it drops from 40 to 3.5, at (41, 225) from 36 to 9) is taken in 0.5 a frame
    // instead of snapping the kart in by up to 7 units; the steep faces still push its body (routeWallPush). wallEase
    // is the eased edge's |d|, not its distance past the limit: where the limit keeps closing in over a few samples
    // (at (41, 225), s972) that distance shrank with it and still snapped the kart in by 5. (A quarter of the way a
    // frame dragged a kart out on Mario Raceway's hills, 22 past the limit at (110, -55), 5.5 a frame sideways.)
    // The 0.5 is a 60 Hz frame's (EASE_RATE dt): taken per update call, the game's two physics steps a frame made it 1
    // a frame, and with the kart's own sideways move 2.2 (Bowser's Castle at (108, 55), s1196). Any closing in under
    // the kart faster than that is eased, not only steps over 1: along Bowser's Castle's ledge over the lava at (68, 35-55)
    // (s1233-1238) the limit closes 4 in per 1 along, 0.7 a step, and snapping the kart in slid it along the edge at
    // 4x its own move (1.0-1.5 a frame); the kart's own sideways move into the limit is still met as a wall below.
    const closing = out - Math.max(0, sgn * lateral);
    const lim = this.wallEase > 0 ? this.wallEase : out > 1 || closing > EASE_RATE * dt ? Math.abs(this.d) : 0;
    const ease = out > 0 ? Math.max(0, Math.min(out, lim - EASE_RATE * dt - wall)) : 0;
    // ... but not into the ground: where the limit closes in over a mound (Koopa Troopa Beach's rock at (31, 250),
    // no steep faces, driven over in MK64, which has no route limit) a step of up to 6 carried the kart in under
    // its top, on the route plane inside the rock or falling through its floorless inside to Lakitu. Such a step is
    // held (the kart stays out, as in MK64) until the limit opens again or the way in is level. So is a step through
    // a steep face: a kart out in the open beside a barrier where the limit closes in behind it (Wario Stadium's at
    // (-46, 148), Royal Raceway's at (116, -230)) was carried through the barrier onto the road. And so is the kart
    // with a steep face anywhere between it and the limit, here or 4 ahead: on the grass beside Mario Raceway's road
    // at (102, 46) the limit drops from 19.5 to 6 at the mouth of the pipe ahead (s821, its sides 11 out), and a
    // kart 18 out was dragged 2.3 a frame sideways into the pipe before its side came level with it.
    // And so is a kart whose limit closes in ahead of a face across its lane: the limit is the narrowest of its
    // neighbours (Track tighten), so at Bowser's Castle's wall across the outside of the road at (105, 50-60)
    // (s1199) it closes from 14.5 to 4.5 over s1196-1197.5, 2.5 short of the face; a kart driving at the wall was
    // snapped sideways 1.1 a step (2.2 a frame), out < 1 so not even eased, instead of meeting the face. Held, the
    // face stops it (routeWallPush).
    // And so is a kart on ground of its own, apart from the route's (Yoshi Valley's maze: its left fork at s225 runs
    // 130-160 out with drops to Lakitu's canyon between, and the limit dragged a kart there 0.5 a frame sideways into
    // the bridge's rail): its own steep faces keep it in (routeWallPush); kept through a jump there.
    // And so is a kart that drives out past the limit onto road going on 6 ahead with no face across it (roadAhead):
    // Yoshi Valley's left fork into the maze leaves the route at s252-258 heading north while the route turns west,
    // its limit there 6-14 (the canyon either side of the fork's mouth); karts steering in met it as a wall and were
    // turned back (v 30 -> -18) 2 times in 3, and with 20 ahead still 4 in 10 when the canyon lay 20 ahead (only the
    // fork's own faces now: MK64 has no route limit). Kept while past the limit. The player only: CPUs keep to
    // the route, and the limit keeps them out of gaps they wedge in (Koopa Troopa Beach's start ramp and rock).
    this.apart = out > 0 && !!this.apart && (out > 4 || !this.air) || out > 4 && !this.air && this.apartFromRoute(t, wall) ||
      out > 0 && !this.air && this.isPlayer && this.roadAhead(t);
    const ahead = this.s + (this.v < 0 ? -4 : 4);
    const faceAhead = out > 0 && this.faceAlong(t, this.v < 0 ? -4 : 4);
    const held = this.apart || (ease > 0 || out > Math.abs(lateral) + 0.05) && faceAhead || ease > 0 && (this.intoGround(t, sgn * (wall + ease)) || this.wallBetween(t, this.d, sgn * (wall + ease)) ||
      this.wallBetween(t, this.d, sgn * wall) || this.wallBetween(t, this.d, sgn * wall, ahead));
    this.wallEase = held ? Math.abs(this.d) : ease > 0 ? wall + ease : 0;
    if (held) { /* stays out past the limit */ }
    else if (ease > 0) this.d = sgn * (wall + ease);
    else if (out > 0) {
      this.d = sgn * (wall - WALL_CLEAR);
      const into = sgn * Math.sin(this.phi) * this.v;
      // moving into the wall: the part along it stays and the part into it bounces back at half (func_8002C954, as
      // in the arenas); a fresh hit slows the kart by 18 (wallBounce). (Losing the part into the wall left a steep
      // hit with no speed to steer away with: the kart stuck, e.g. at the bridge edges of Frappe Snowland's grid,
      // Bowser's Castle, Banshee Boardwalk.)
      if (into > 0) this.wallBounce(this.v * Math.cos(this.phi), -0.5 * this.v * Math.sin(this.phi));
      this.wallT = 0.6; this.wallN = { t: 0, r: -sgn };
      // turned away from the wall: toward the course, or toward straight back when facing the wrong way
      const off = a => Math.abs(a) > Math.PI / 2 ? Math.sign(a) * Math.PI - (Math.sign(a) * Math.PI - a) * 0.4 : a * 0.4;
      if (sgn * this.psi > 0) this.psi = off(this.psi);
      if (sgn * this.phi > 0) this.phi = off(this.phi);
      this.drift = 0;
    }
    // the route's wall limit is probed straight out from the route every 0.5 and keeps only the kart's centre 1.2
    // from it: faces at an angle, between samples or beside the route still took up to half the drawn kart
    // (tools/test-walls.mjs). The steep faces themselves push the kart's sprite-wide body out, as in the arenas.
    if (t.wallPush) this.routeWallPush(t, denom);
    this.hitWall = Math.max(0, this.hitWall - dt);
    this.wallT = Math.max(0, (this.wallT || 0) - dt);

    // wrap & lap counting
    const L = t.length;
    if (this.s >= L) { this.s -= L; }
    else if (this.s < 0) { this.s += L; }
    if (this.prevS > L * 0.75 && this.s < L * 0.25) this.crossings++;
    else if (this.prevS < L * 0.25 && this.s > L * 0.75) this.crossings--;
    this.prevS = this.s;

    // boost pads
    for (const p of t.boostPads) {
      let dd = this.s - p.s; if (dd > L / 2) dd -= L; if (dd < -L / 2) dd += L;
      if (Math.abs(dd) < p.hl && Math.abs(this.d - p.d) < p.hw + 1) this.boost = Math.max(this.boost, 1.3);
    }
    this.syncMesh(dt);
  }

  // The frame step far in on the inside of a bend (1 - k d under 0.3, past the bend's centre where it goes below 0)
  // moved the kart backwards and up to 7x its speed: on Mario Raceway's infield at (257, 5), 35 in from the route,
  // 1.7 a frame at 14.5 (0.24 a frame), the route limit there 38. Here the step is taken in the world instead and the
  // kart put back on the route square across from it (s, d), the nose and travel kept in the world: the foot of the
  // perpendicular within 60 nearest to it, where the kart's offset along the route's tangent goes from ahead to
  // behind. (Taking the nearest route point instead left part of the offset along the tangent where the route wiggles,
  // dropped from d: jumps of 2-6.) Only a foot where the route runs the same way as here (within 90 degrees), not the
  // far leg of a hairpin. Returns the new spot's frame denominator, or null with no foot found.
  // Does the ground drop away between the route's limit (wall, |d|) and the kart: none within 6 under its height,
  // or Lakitu's, somewhere across (sampled every 2)?
  apartFromRoute(t, wall) {
    if (!t.groundBelow) return false;
    const f = t.frameAt(this.s, this.probeFrame ??= { pos: new THREE.Vector3(), T: new THREE.Vector3(), U: new THREE.Vector3(), R: new THREE.Vector3(), k: 0 });
    const sg = Math.sign(this.d), y = this.groundY ?? this.y;
    for (let a = wall; a < Math.abs(this.d) - 2; a += 2) {
      const g = t.groundBelow(f.pos.x + f.R.x * sg * a, f.pos.z + f.R.z * sg * a, y + 2);
      if (!g || g.lakitu || g.y < y - 6) return true;
    }
    return false;
  }

  // Does ground go on `reach` the way the kart travels, no steeper than 45 deg down (2 a step of 2) or 1.2 up a step,
  // not off-road (OFF_ROAD: past the limit the kart is not slowed as off-road) with no steep face and no Lakitu's
  // ground across it (a way leading off the route: Yoshi Valley's left fork into the maze at (-120, -130))?
  roadAhead(t, reach = 6) {
    if (!t.groundBelow) return false;
    const f = t.frameAt(this.s, this.probeFrame ??= { pos: new THREE.Vector3(), T: new THREE.Vector3(), U: new THREE.Vector3(), R: new THREE.Vector3(), k: 0 });
    const c = Math.cos(this.phi), s = Math.sin(this.phi), dx = f.T.x * c + f.R.x * s, dz = f.T.z * c + f.R.z * s;
    const x = f.pos.x + f.R.x * this.d, z = f.pos.z + f.R.z * this.d;
    let y = this.groundY ?? this.y;
    if (t.sweep && t.sweep(x, z, x + dx * reach, z + dz * reach, y)) return false;
    for (let a = 2; a <= reach; a += 2) {
      const g = t.groundBelow(x + dx * a, z + dz * a, y + 1.2);
      if (!g || g.lakitu || g.y < y - 2 || OFF_ROAD.has(g.surface)) return false;
      y = g.y;
    }
    return true;
  }

  // The nearest stretch of the route within a quarter lap whose limits the kart's world spot is inside (route point
  // within 8 of its height, the spot square across from it), nearer the route than now: (s, d) and the nose and travel
  // moved onto it. Returns the new spot's frame denominator, or null with no such stretch.
  rejoinRoute(t) {
    const g = this.probeFrame ??= { pos: new THREE.Vector3(), T: new THREE.Vector3(), U: new THREE.Vector3(), R: new THREE.Vector3(), k: 0 };
    const split = (q, u, w) => { const det = q.T.x * q.R.z - q.T.z * q.R.x; return [(u * q.R.z - w * q.R.x) / det, (q.T.x * w - q.T.z * u) / det]; };
    t.frameAt(this.s, g);
    const x = g.pos.x + g.R.x * this.d, z = g.pos.z + g.R.z * this.d;
    const h = [g.T.x * Math.cos(this.psi) + g.R.x * Math.sin(this.psi), g.T.z * Math.cos(this.psi) + g.R.z * Math.sin(this.psi)];
    const m = [g.T.x * Math.cos(this.phi) + g.R.x * Math.sin(this.phi), g.T.z * Math.cos(this.phi) + g.R.z * Math.sin(this.phi)];
    let best = null, bestD = Math.abs(this.d);
    for (let o = -t.length / 4; o <= t.length / 4; o++) {
      const u = this.s + o;
      t.frameAt(u, g);
      if (Math.abs(g.pos.y - this.y) > 8) continue;
      const [a, b] = split(g, x - g.pos.x, z - g.pos.z);
      if (Math.abs(a) > 1 || Math.abs(b) >= bestD || Math.abs(b) > t.wallAt(u, Math.sign(b)) - 1.2) continue;
      best = u + a; bestD = Math.abs(b);
    }
    if (best === null) return null;
    const f = this.frame;
    this.s = best; t.frameAt(this.s, f);
    this.d = split(f, x - f.pos.x, z - f.pos.z)[1];
    const ang = v => { const [a, b] = split(f, v[0], v[1]); return Math.atan2(b, a); };
    this.psi = ang(h); this.phi = this.psi + wrapAngle(ang(m) - this.psi);
    this.wallEase = 0;
    return frameDen(f.k, this.d);
  }

  routeStep(t, along, lateral) {
    const f = this.frame, x = f.pos.x + f.R.x * this.d + f.T.x * along + f.R.x * lateral;
    const z = f.pos.z + f.R.z * this.d + f.T.z * along + f.R.z * lateral, tx = f.T.x, tz = f.T.z;
    const g = this.probeFrame ??= { pos: new THREE.Vector3(), T: new THREE.Vector3(), U: new THREE.Vector3(), R: new THREE.Vector3(), k: 0 };
    // the offset along the frame's T and across it on R as they lie in the plane (a sloped route's are shorter there)
    const split = (q, u, w) => { const det = q.T.x * q.R.z - q.T.z * q.R.x; return [(u * q.R.z - w * q.R.x) / det, (q.T.x * w - q.T.z * u) / det]; };
    const at = u => { const q = t.frameAt(u, g); return split(q, x - q.pos.x, z - q.pos.z); };
    // with no such foot (past the centre of a bend that tightens, where the offset along the tangent only touches 0:
    // 36.5 in from Mario Raceway's bend at (178, 113) the frame step's scale flipped sign from frame to frame and the
    // kart, at full speed, shook on the spot 2-3 a frame) the nearest foot on any leg stands in
    let best = Infinity, lo = 0, prev = at(this.s - 60), any = Infinity, anyLo = 0;
    for (let o = -59; o <= 60; o++) {
      const c = at(this.s + o);
      if (prev[0] >= 0 && c[0] < 0 && Math.abs(c[1]) < best && g.T.x * tx + g.T.z * tz > 0) { best = Math.abs(c[1]); lo = this.s + o - 1; }
      if (prev[0] >= 0 && c[0] < 0 && Math.abs(c[1]) < any) { any = Math.abs(c[1]); anyLo = this.s + o - 1; }
      prev = c;
    }
    if (best === Infinity) { if (any === Infinity) return null; lo = anyLo; }
    let hi = lo + 1;
    for (let i = 0; i < 24; i++) { const mid = (lo + hi) / 2; if (at(mid)[0] >= 0) lo = mid; else hi = mid; }
    const h = [f.T.x * Math.cos(this.psi) + f.R.x * Math.sin(this.psi), f.T.z * Math.cos(this.psi) + f.R.z * Math.sin(this.psi)];
    const m = [f.T.x * Math.cos(this.phi) + f.R.x * Math.sin(this.phi), f.T.z * Math.cos(this.phi) + f.R.z * Math.sin(this.phi)];
    this.s = (lo + hi) / 2; t.frameAt(this.s, f);
    this.d = split(f, x - f.pos.x, z - f.pos.z)[1];
    const ang = v => { const [a, b] = split(f, v[0], v[1]); return Math.atan2(b, a); };
    this.psi = ang(h); this.phi = this.psi + wrapAngle(ang(m) - this.psi);
    return frameDen(f.k, this.d);
  }

  // Would the kart at lateral offset d be under the ground there? The ground it would ride (Track.groundAt from its
  // height) is more than a step above it, or there is none at its height but a surface over it.
  intoGround(t, d) {
    if (!t.groundAt) return false;
    const f = t.frameAt(this.s, this.probeFrame ??= { pos: new THREE.Vector3(), T: new THREE.Vector3(), U: new THREE.Vector3(), R: new THREE.Vector3(), k: 0 });
    const x = f.pos.x + f.R.x * d, z = f.pos.z + f.R.z * d, y = this.air ? this.y : this.groundY ?? f.pos.y;
    const g = t.groundAt(x, z, y);
    if (g) return g.y > y + 1;
    const top = t.groundBelow(x, z, y + 40);
    return !!top && top.y > y + 1;
  }

  // Is there a steep face between lateral offsets d0 and d1 at the kart's s (or at s), at its body height? In flight
  // too, at the kart's height: falling past the 70 deg side of the mound beside Royal Raceway's road at (-265, -14)
  // (d 22-24, s1437), the closing limit carried the kart 3.9 in one frame through the face into the mound, 6 under
  // its top
  wallBetween(t, d0, d1, s = this.s) {
    if (!t.sweep) return false;
    const f = t.frameAt(s, this.probeFrame ??= { pos: new THREE.Vector3(), T: new THREE.Vector3(), U: new THREE.Vector3(), R: new THREE.Vector3(), k: 0 });
    const y = this.air ? this.y : this.groundY ?? f.pos.y;
    return !!t.sweep(f.pos.x + f.R.x * d0, f.pos.z + f.R.z * d0, f.pos.x + f.R.x * d1, f.pos.z + f.R.z * d1, y);
  }

  // Is there a steep face across the kart's lane (its d) within ds along the route, at its body height?
  faceAlong(t, ds) {
    if (!t.sweep) return false;
    const f = t.frameAt(this.s, this.probeFrame ??= { pos: new THREE.Vector3(), T: new THREE.Vector3(), U: new THREE.Vector3(), R: new THREE.Vector3(), k: 0 });
    const y = this.air ? this.y : this.groundY ?? f.pos.y, x0 = f.pos.x + f.R.x * this.d, z0 = f.pos.z + f.R.z * this.d;
    t.frameAt(this.s + ds, f);
    return !!t.sweep(x0, z0, f.pos.x + f.R.x * this.d, f.pos.z + f.R.z * this.d, y);
  }

  // Race courses: Track.wallPush on the kart's world spot, the correction mapped back to (s, d) along the route; of
  // the velocity, the part along the face stays and the part into it bounces back at half (wallBounce). The body is
  // the sprite's half-width, or with the 3D kart a capsule (kart3d.js userData.capsule): a circle over each axle, so
  // the nose and tail stay out of the walls and a nose hit turns the kart along the face. settle: the pass after
  // wallBounce turned the nose (the capsule swung with it), no bounce.
  routeWallPush(t, denom, settle = false) {
    const f = t.frameAt(this.s, this.frame), x = f.pos.x + f.R.x * this.d, z = f.pos.z + f.R.z * this.d;
    // body height over the ground at the new spot: last frame's ground lags up a steep bank (Choco Mountain's
    // cliff foot at (-37, -59) rises 0.8 a frame), so the face above it was tested too low
    const y0 = this.air ? this.y : this.groundY ?? f.pos.y, g = this.air ? null : t.groundAt(x, z, y0);
    // ... but off a lip (Koopa Troopa Beach's start ramp at (-3, 48)) the kart is still at the top, not on the
    // ground below, so the lip's own back face is not in its body. Only off a lip, though (ground over 0.45 lower):
    // riding down a slope, last frame's ground held the body over the faces at its foot - eased sideways down Koopa
    // Troopa Beach's mound at (-15, 15) (0.25-0.4 lower a step) the face rising from its edge (top 3.7) stayed under
    // the body band and the Wii 3D kart sank 27-50% into it (tools/test-walls.mjs WII3D)
    const cap = this.model?.userData.capsule, gy = g ? (g.y > y0 - 0.45 ? g.y : y0) : y0, px = this.prevX ?? x, pz = this.prevZ ?? z;
    let wx = x, wz = z, nx = 0, nz = 0, turn = 0, touched = 0, fn = null;
    // a frame's step that went right through a face (wallPush only looks 1.6 behind one) is taken back to the face,
    // which then pushes the body out on the side it came from: the route frame's step on the inside of a tight bend
    // far out (1 - k d down to 0.3: 3.8 a frame at Bowser's Castle's (36, -139)) or the route limit snapping the kart
    // in from beside a narrow stretch (3.2 at Royal Raceway's (116, -230)) carried karts through walls. Only a step
    // well past the kart's own move: every step taken back to the face pinned karts at the faces wallPush lets
    // them pass (ramp sides, lips), where they lost the slide along it and stuck
    const sw = t.sweep && !this.air && Math.hypot(x - px, z - pz) > (this.stepLen ?? 0) + 0.6 ? t.sweep(px, pz, x, z, gy) : null;
    if (sw) { const k = Math.max(0, sw.k - 0.02); wx = px + (x - px) * k; wz = pz + (z - pz) * k; touched = 1; nx = sw.nx; nz = sw.nz; fn = sw; }
    if (!cap) {
      const h = t.wallPush(px, pz, wx, wz, gy, this.visualHalfWidth, y0);
      // pushed WALL_CLEAR past the surface, so the next frame doesn't start touching (and slowing) again
      if (h) { wx = h.x + h.nx * WALL_CLEAR; wz = h.z + h.nz * WALL_CLEAR; nx = h.nx; nz = h.nz; touched = 1; }
    } else for (let pass = 0; pass < 2; pass++) {
      // the capsule as a rigid body: each axle circle's push (plus WALL_CLEAR) split into a move and a turn, the
      // sideways parts solved for both ends at once (a long kart turned across a narrow bridge, Yoshi Valley's at
      // (-203, 83), turns back along it instead of one end pushing the other into the far rail); twice over, as
      // the move can bring the other end to a face
      const a = this.psi + turn, c = Math.cos(a), s = Math.sin(a);
      const hx = f.T.x * c + f.R.x * s, hz = f.T.z * c + f.R.z * s, sx = f.R.x * c - f.T.x * s, sz = f.R.z * c - f.T.z * s;
      const P = [cap.front, cap.rear].map((o, i) => {
        // each circle over the ground under it (in flight too: landing on the second ramp of the pair at (-96, 121) /
        // (-86, 128), the nose was at its lip): up a wedge ramp (Koopa Troopa Beach's at (-4, 69)) the nose circle
        // reached the lip 2 units ahead while the centre was still 0.7 down the slope, and tested at the centre's
        // height the lip's own back face was in its body and threw the kart back (40 -> 18)
        // (a slope's eased 0.15 creep is taken once a step, in the first pass: both passes took it, see the sum below)
        const go = t.groundAt(wx + hx * o, wz + hz * o, gy), gyo = go ? Math.max(go.y, gy) : gy;
        // (and the ground under the circle where it was: off the side of a ramp the centre comes down first, the nose
        // still on the ramp's top, Track.wallPush rode)
        const qx = px + hx * o, qz = pz + hz * o, yp = y0 + gyo - gy, gp = this.air ? null : t.groundAt(qx, qz, y0);
        const h = t.wallPush(qx, qz, wx + hx * o, wz + hz * o, gyo, cap.r, yp, pass || settle ? 0 : 0.15, gp ? Math.max(gp.y, yp) : yp);
        if (!h) return [0, 0];
        nx += h.nx; nz += h.nz; touched |= 1 << i; fn ??= h;
        const mx = h.x + h.nx * WALL_CLEAR - wx - hx * o, mz = h.z + h.nz * WALL_CLEAR - wz - hz * o;
        return [mx * sx + mz * sz, mx * hx + mz * hz, h];   // sideways, along the heading; the face's push
      });
      if (!P[0][0] && !P[0][1] && !P[1][0] && !P[1][1]) break;
      // the rigid turn only with both ends against faces (wedged across a narrow passage: Bowser's Castle's at
      // (169, -150) is 5 wide, Bowser's kart 5 long): a glancing nose hit alone (the side of a ramp driven past,
      // Koopa Troopa Beach's at (-177, 18)) swung the kart ~0.4 rad about its rear axle - the redirect off the jumps
      const both = (P[0][0] || P[0][1]) && (P[1][0] || P[1][1]);
      const th = both ? (P[0][0] - P[1][0]) / (cap.front - cap.rear) : 0;
      // (along the heading the body moves as one: both ends pushed the same way off one plane need the larger push, not
      // the sum - riding down Mario Raceway's 46 deg hillside at (98, -87) both circles cut the slope, and the summed
      // pushes shoved the Wii 3D kart down it 1.9 a frame)
      const same = P[0][2] && P[1][2] && P[0][2].nx * P[1][2].nx + P[0][2].nz * P[1][2].nz > 0.99 && P[0][1] * P[1][1] > 0;
      const side = both ? P[0][0] - th * cap.front : Math.abs(P[0][0]) > Math.abs(P[1][0]) ? P[0][0] : P[1][0];
      const along = same ? (Math.abs(P[0][1]) > Math.abs(P[1][1]) ? P[0][1] : P[1][1]) : P[0][1] + P[1][1];
      wx += sx * side + hx * along; wz += sz * side + hz * along; turn += th;
    }
    if (!touched) return;
    // wedged: both ends against faces over the passes (nose in one wall of Bowser's Castle's 5-wide passage at
    // (169, -150), the push brought the tail to the other, Bowser's kart 5 long): the opposite normals cancelled and
    // the hit was dropped, the nose left in the wall (37% of its width, tools/test-walls.mjs WII3D) - the first face's
    // normal stands in, and wallBounce turns the nose along it
    const wedged = touched === 3;
    let nl = Math.hypot(nx, nz);
    if (nl < 1e-6) { nx = fn.nx; nz = fn.nz; nl = 1; }
    const w = { x: wx, z: wz, nx: nx / nl, nz: nz / nl };
    // (dx, dz) = T * denom * ds + R * dd, a few Newton steps: far off a tight bend the frame turns under the kart
    for (let i = 0; i < 3; i++) {
      const g = i ? t.frameAt(this.s, this.frame) : f, dn = i ? frameDen(g.k, this.d) : denom;
      const dx = w.x - (g.pos.x + g.R.x * this.d), dz = w.z - (g.pos.z + g.R.z * this.d);
      if (i && dx * dx + dz * dz < 1e-6) break;
      const a = g.T.x * dn, b = g.R.x, c = g.T.z * dn, e = g.R.z, det = a * e - b * c;
      if (Math.abs(det) < 1e-6) break;
      this.s += (dx * e - b * dz) / det; this.d += (a * dz - c * dx) / det;
    }
    // a face pushing a kart that is being eased in (wallEase) out past the eased edge moves the edge out with it: the
    // edge then eased the kart back in 0.5 a frame from where it was eased to, not from where the face left it, and
    // snapped it 1.2 in one step back into the face, which pushed it out again (Royal Raceway's mound foot at (-116,
    // 8), 22 out past the limit: Bowser shuttled 1.15 a frame at a standstill)
    if (this.wallEase > 0 && Math.abs(this.d) > this.wallEase) this.wallEase = Math.abs(this.d);
    if (turn) { this.psi += turn; if (!this.isPlayer) this.psi = THREE.MathUtils.clamp(this.psi, -1.45, 1.45); }
    this.wallT = 0.6; this.wallN = { t: w.nx * f.T.x + w.nz * f.T.z, r: w.nx * f.R.x + w.nz * f.R.z };
    if (settle) return;
    const cp = Math.cos(this.phi), sp = Math.sin(this.phi);
    const fx = f.T.x * cp + f.R.x * sp, fz = f.T.z * cp + f.R.z * sp, vn = (fx * w.nx + fz * w.nz) * this.v;
    if (vn >= 0) return;
    const mx = fx * this.v - 1.5 * vn * w.nx, mz = fz * this.v - 1.5 * vn * w.nz;
    this.wallBounce(mx * f.T.x + mz * f.T.z, mx * f.R.x + mz * f.R.z, wedged);
    this.drift = 0;
    if (cap) this.routeWallPush(t, frameDen(this.frame.k, this.d), true);
  }

  // A wall contact's new motion (mt, mr along the frame's T / R) as speed and travel direction phi; a fresh hit slows
  // the kart by 18 currentSpeed units (player_decelerate_alternative). A glancing hit turns the nose 60% of the way to
  // the new heading (along the face), as at the route limit, so the grip doesn't steer the motion back into the face.
  // A steep hit (the reflected motion points behind the kart: over ~55 degrees into the face) bounces the player's
  // kart back the way it came with its facing kept, as in MK64 (func_8002C954 / func_8003F734 reflect the velocity,
  // the facing is never turned by a wall): the motion becomes a backwards speed. Before, the nose was turned 60% of the
  // way round, ~110 degrees head-on into Koopa Troopa Beach's rock at (36, 218). Not with the 3D capsule wedged across
  // a passage, both ends against faces (Bowser's Castle's 5-wide passage at (169, -150), Bowser's kart 5 long: kept
  // across it, the capsule sank 37% into the walls, tools/test-walls.mjs WII3D), nor for the CPUs (their driver
  // steers the nose, Kart.think). Kept facing on glancing hits too was tried: with the steer held into a wall the
  // nose kept turning into it until the capsule lay across Yoshi Valley's 3-wide bridge at (-199, 87), 37% in the rail.
  wallBounce(mt, mr, wedged = false) {
    let sp = Math.hypot(mt, mr);
    if (this.hitWall <= 0) sp = Math.max(0, sp - WALL_SLOW);
    this.hitWall = 0.25;
    if (this.isPlayer && !wedged) {
      let rel = Math.atan2(mr, mt) - this.psi;
      rel = Math.atan2(Math.sin(rel), Math.cos(rel));
      if (Math.abs(rel) > Math.PI / 2) { this.v = -sp; this.phi = this.psi + Math.atan2(Math.sin(rel + Math.PI), Math.cos(rel + Math.PI)); return; }
    }
    const dir = this.v < 0 ? -1 : 1;
    const turn = Math.atan2(dir * mr, dir * mt) - this.phi;
    this.phi += Math.atan2(Math.sin(turn), Math.cos(turn));
    this.v = dir * sp;
    const nose = this.phi - this.psi;
    this.psi += 0.6 * Math.atan2(Math.sin(nose), Math.cos(nose));
    if (!this.isPlayer) this.psi = THREE.MathUtils.clamp(this.psi, -1.45, 1.45);
  }

  // the throttle's dv pushes along the nose; returns the new slip (travel minus nose). With the travel far off the
  // nose (over 0.5 rad: only after a wall hit, a drift's slide is 0.35) dv was added to the speed along the travel:
  // a kart stopped nose-first against a wall (Double Deck's wall at (-17, 37), Block Fort's at (-33, 7)) was
  // bounced to travel along the wall at +-1.3-1.4 rad off the nose, and the throttle then pushed it sideways, the
  // other way each frame - pinned with the throttle held for good (arena fuzz stalls). It now goes to the motion in
  // the world, so the push along the wall stays and the kart scrapes off along it.
  thrust(dv, slip) {
    if (Math.abs(slip) <= 0.5) { this.v += dv; return slip; }
    const mt = this.v * Math.cos(slip) + dv, mr = this.v * Math.sin(slip);
    let rel = Math.atan2(mr, mt), sp = Math.hypot(mt, mr);
    if (Math.abs(rel) > Math.PI / 2) { sp = -sp; rel = Math.atan2(Math.sin(rel + Math.PI), Math.cos(rel + Math.PI)); }
    this.v = sp;
    return rel;
  }

  // Arena driving: the same speed / drift model, heading h integrated directly; the course collision mesh
  // gives the ground (slopes, ramps, upper decks) and steep faces are walls. Off an edge the kart falls; below
  // the course's fall height (lava, the void) it is put back on its start spot after a short rescue.
  updateFree(dt, input) {
    const t = this.track;
    this.offroad = false;
    const scale = this.speedScale * (this.isPlayer ? 1 : 0.93 + 0.05 * this.skill);   // gTopSpeedBattle row
    this.top = MAX_SPEED * scale;
    let max = (this.boost > 0 ? BOOST_SPEED : MAX_SPEED) * scale;
    if (this.rescue > 0) {   // Lakitu: hang above the start spot, then drop in
      this.rescue -= dt; this.v = 0; this.drift = 0; this.boost = 0; this.spin = 0;
      this.x = this.spawn.x; this.z = this.spawn.z; this.h = this.spawn.h; this.air = false; this.vy = 0;
      const g = t.groundAt(this.x, this.z, this.spawn.y) || t.groundBelow(this.x, this.z, this.spawn.y + 0.5);   // the spot's floor
      this.y = (g ? g.y : this.spawn.y) + (this.rescue > 0 ? 4 : 0);
      // effects.c (Lakitu rescue, state 4): letting go of the kart in BATTLE pops a balloon (pop_player_balloon)
      if (this.rescue <= 0) this.balloons = Math.max(0, this.balloons - 1);
      this.syncFree(0);
      return;
    }
    if (this.finished || this.out) input = { throttle: 0, brake: 0, steer: 0, drift: false };
    if (this.spin > 0) {
      this.spin -= dt; this.spinAngle += dt * 11;
      input = { throttle: 0, brake: 0, steer: 0, drift: false };
      if (this.spin <= 0) this.spinAngle = 0;
    }
    if (this.tumble) { this.tumbleUpdate(dt); input = { throttle: 0, brake: 0, steer: 0, drift: false }; }
    this.throttle = input.throttle > 0;
    if (input.throttle > 0) {
      this.slip = this.thrust((14 + 10 * (1 - this.v / max)) * Math.max(0, 1 - this.v / max) * input.throttle * dt * 2.2 + (this.boost > 0 ? 40 * dt : 0), this.slip);
    }
    if (input.brake > 0) this.v -= (this.v > 0 ? 55 : 14) * input.brake * dt;
    this.v -= Math.sign(this.v) * 4 * dt * (1 - Math.max(0, input.throttle));   // as in update()
    // a boost tops out at BOOST_SPEED (its +40/s had no ceiling: a mushroom reached 124, a star 205, 2.8-4.7x top
    // speed, and hit Koopa Troopa Beach's rocks hard enough to fly over and into them); after it, the excess bleeds off
    if (this.v > max) this.v = this.boost > 0 ? max : Math.max(max, this.v - 30 * dt);
    this.v = Math.max(this.v, -12);
    if (this.boost > 0) this.boost -= dt;
    if (input.drift && !this.drift && this.v > 18 && Math.abs(input.steer) > 0.25) { this.drift = Math.sign(input.steer); this.driftTime = 0; }
    if (this.drift) {
      this.driftTime += dt;
      if (!input.drift || this.v < 12) {
        if (this.driftTime > 2.2) this.boost = 1.6; else if (this.driftTime > 1.1) this.boost = 0.8;
        this.drift = 0; this.driftTime = 0;
      }
    }
    let steer = input.steer;
    if (this.drift) steer = this.drift * 0.3 + steer * 0.7;   // into the drift 1.0, neutral 0.3, counter-steer -0.4 (straightens / turns out)
    const speedFactor = Math.max(this.wallT > 0 ? 0.35 : 0, THREE.MathUtils.clamp(Math.abs(this.v) / 10, 0, 1) / (1 + Math.abs(this.v) / 90));   // as in update()
    this.steerVis += (input.steer - this.steerVis) * Math.min(1, dt * 12);
    const dir = this.v >= 0 ? 1 : -1;
    // right = fwd x up = (-cos h, 0, sin h): steering right turns h negative
    this.h -= steer * (this.drift ? 1.6 : 1.9) * speedFactor * dt * dir;
    // the nose points into the drift while the kart slides a little wide
    this.slip += ((this.drift ? this.drift * 0.35 : 0) - this.slip) * Math.min(1, (this.drift ? 1.6 : 9) * dt);
    if (this.drift) this.v -= 2 * dt;
    const a = this.h + this.slip, step = this.v * dt;
    let nx = this.x + Math.sin(a) * step, nz = this.z + Math.cos(a) * step;
    // walls, in the air too (func_8003F734 / func_8002A5F4 / func_8002C954): the kart's body is pushed back out of
    // the face; of the velocity, the part along the wall is kept and the part into it bounces back at half; the
    // drift ends and a fresh hit slows the kart by 18 (player_decelerate_alternative; as wallBounce: every frame of
    // contact took it, and a kart scraping Block Fort's outer wall at 3-10 deg stopped dead in half a second). The
    // body is the sprite's visible half-width, not gKartBoundingBoxSizeTable's 5.5 units: with that the drawn kart
    // sank 30-50% into the walls (tools/test-walls.mjs). Kart-to-kart bumps keep boxSize.
    const w = t.wallPush(this.x, this.z, nx, nz, this.y, this.visualHalfWidth);
    if (w) {
      nx = w.x; nz = w.z; this.wallT = 0.6;
      const mx = Math.sin(a) * this.v, mz = Math.cos(a) * this.v, vn = mx * w.nx + mz * w.nz;
      if (vn < 0) {
        const bx = mx - 1.5 * vn * w.nx, bz = mz - 1.5 * vn * w.nz;
        // keep the nose: the new motion becomes speed (backwards if it points behind the kart) plus slip
        let rel = Math.atan2(bx, bz) - this.h, sp = Math.max(0, Math.hypot(bx, bz) - (this.hitWall > 0 ? 0 : WALL_SLOW));
        rel = Math.atan2(Math.sin(rel), Math.cos(rel));
        if (Math.abs(rel) > Math.PI / 2) { sp = -sp; rel = Math.atan2(Math.sin(rel + Math.PI), Math.cos(rel + Math.PI)); }
        this.v = sp; this.slip = rel; this.drift = 0; this.hitWall = 0.25;
      }
    }
    this.hitWall = Math.max(0, this.hitWall - dt);
    this.wallT = Math.max(0, (this.wallT || 0) - dt);
    this.x = nx; this.z = nz;
    this.syncFree(dt);
  }

  // blob shadow on the ground under the kart (g: that ground, null on the route plane or over the void)
  syncShadow(g) {
    const lift = this.tumble ? this.tumble.lift * 0.1 : 0;
    this.mesh.userData.setShadow((g ? Math.max(0, this.world.y - g.y) : this.air ? Infinity : 0) + lift);
  }

  syncFree(dt = 0) {
    const t = this.track, x = this.x, z = this.z, px = this.prevX ?? x, pz = this.prevZ ?? z;
    this.prevX = x; this.prevZ = z;
    this.fwd.set(Math.sin(this.h), 0, Math.cos(this.h));
    let g = this.air ? t.groundBelow(x, z, this.y + 0.5) : t.groundAt(x, z, this.y);
    if (!g && !this.air) g = t.groundBelow(x, z, this.y + 0.5);   // rolled off an edge: whatever is below
    const accel = (vy = this.vy) => -KART_GRAVITY * GRAVITY_SCALE - AIR_DRAG * vy;
    if (!dt) { if (g && !this.rescue) this.y = g.y; this.vy = 0; this.air = false; this.arc = null; }
    else if (this.air) {
      this.vy += accel() * dt; this.y += this.vy * dt;
      if (g && this.y <= g.y) { this.air = false; this.y = g.y; this.vy = 0; }
    // ground more than GLUE_DROP down is fallen onto, not snapped to: off the edge of Block Fort's blocks (4.7 up)
    // the kart was put on the floor below in one frame
    } else if (g && g.y >= this.y - GLUE_DROP) this.rideGround(g, this.slopeRate(g, x - px, z - pz, dt), accel, dt);
    else { this.air = true; this.arc = null; this.vy += accel() * dt; this.y += this.vy * dt; }
    if (this.y <= t.fallY + 0.3 && dt) { this.rescue = 1.5; this.air = false; this.vy = 0; this.invuln = Math.max(this.invuln, 2.5); }   // fell into the lava / off the arena
    this.world.set(x, this.y, z);
    this.groundY = this.y;
    const n = g && !this.air ? g.normal : null;
    this.groundN = n ? (this.groundN || n.clone()).lerp(n, 0.25).normalize() : (this.groundN || new THREE.Vector3(0, 1, 0));
    this.up.copy(this.groundN);
    this.fwd.addScaledVector(this.up, -this.fwd.dot(this.up)).normalize();
    const right = new THREE.Vector3().crossVectors(this.fwd, this.up).normalize();
    this.up.crossVectors(right, this.fwd).normalize();
    const m = new THREE.Matrix4().makeBasis(right, this.up, this.fwd.clone().negate());
    this.mesh.quaternion.setFromRotationMatrix(m);
    this.mesh.userData.lean = 0;   // no body-roll: steering and drift show as the nose turning (sprite view angle), wheels on the ground
    this.mesh.userData.spinning = this.spin > 0;
    if (this.spinAngle) this.mesh.quaternion.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), this.spinAngle));
    this.mesh.position.copy(this.world);
    this.mesh.userData.tumble = this.tumble ? this.tumble.a8 >> 8 : null;
    if (this.tumble) this.mesh.position.addScaledVector(this.up, this.tumble.lift * 0.1);   // MK64 units at course scale 0.1
    this.model?.userData.update(this.steerVis, this.v, dt);
    this.syncShadow(g);
  }

  // Wii 3D kart test (src/kart3d.js, the 3 key): the model replaces the sprite under the same group, so the
  // position, heading, shadow and item scaling carry over; null brings the sprite back
  set3D(model) {
    if (this.model) this.mesh.remove(this.model);
    this.model = model || null;
    if (model) this.mesh.add(model);
    this.mesh.children.find(c => c.isSprite).visible = !model;
    if (!model) this.mesh.userData.wakeSprite?.();
    this.mesh.userData.setBlob(!model);
  }

  // Battle balloons (code_80057C60.c). update_player_one_balloon_position: each hangs from a point
  // BALLOON_Y[characterId] units over the kart's ground at (x, z) BALLOON_AT, pushed back speed_kmh / 10 units;
  // its lean D_8018D890 eases to player->speed degrees (move_s16_towards 0.1 a frame). render_battle_balloon: the
  // 18 x 18 card turned to the camera, rolled by its fan angle (init_all_player_balloons 0 / +-0x1C70) where the
  // camera sees the kart from behind, leaning back 4x / sideways 8x the lean, scaled 0.3 on the kart's own screen
  // and distance / 300 (0.3..1.8) on the others. A popped balloon (pop_player_balloon, BALLOON_STATUS_DEPARTING)
  // stops where it was and rises 0.2 units a frame for 0x78 frames.
  makeBalloons(character) {
    const map = HD.loadTexture('items/balloon.png');
    map.colorSpace = THREE.SRGBColorSpace;
    const id = CHARACTER_ID[character] ?? 0, rgb = h => new THREE.Vector3((h >> 16 & 255) / 255, (h >> 8 & 255) / 255, (h & 255) / 255);
    const prim = { value: rgb(BALLOON_PRIM[id]) }, env = { value: rgb(BALLOON_ENV[id]) };
    const material = new THREE.MeshBasicMaterial({ map, transparent: true, opacity: BALLOON_ALPHA, depthWrite: false,
      side: THREE.DoubleSide, toneMapped: false });
    material.onBeforeCompile = shader => {   // func_8004B614: (1 - ENV) * TEXEL0 + PRIM in the N64's gamma space
      shader.uniforms.uPrim = prim; shader.uniforms.uEnv = env;
      shader.fragmentShader = 'uniform vec3 uPrim;\nuniform vec3 uEnv;\n' + shader.fragmentShader.replace('#include <map_fragment>',
        '#include <map_fragment>\n  diffuseColor.rgb = pow(min(pow(diffuseColor.rgb, vec3(1.0 / 2.2)) * (1.0 - uEnv) + uPrim, 1.0), vec3(2.2));');
    };
    this.balloonY = BALLOON_Y[id]; this.balloonLean = 0; this.balloonOpacity = 1; this.balloonT = 0;
    this.balloonFx = BALLOON_AT.map((_, i) => {
      const m = new THREE.Mesh(balloonGeometry(), material);
      m.matrixAutoUpdate = false; m.frustumCulled = false; m.renderOrder = 3;
      const b = { m, pos: new THREE.Vector3(), depart: -1, sway: Math.random() * 6 };
      m.onBeforeRender = (_r, _s, camera) => { this.balloonStep(); this.placeBalloon(b, i, camera); };
      this.mesh.add(m);
      return b;
    });
    const dispose = this.mesh.userData.dispose;
    this.mesh.userData.dispose = () => { dispose(); map.dispose(); material.dispose(); };
  }

  // once per frame (the first balloon drawn): anchors, lean, popped balloons rising
  balloonStep() {
    const now = performance.now(), dt = Math.min(0.1, (now - (this.balloonT || now)) / 1000);
    if (this.balloonT && now - this.balloonT < 4) return;
    this.balloonT = now;
    this.balloonLean += (Math.abs(this.v) / MK_UNIT - this.balloonLean) * (1 - 0.9 ** (dt * 60));
    const right = _bRight.crossVectors(this.fwd, this.up).normalize(), back = speedKmh(this.v) / 10;
    this.balloonFx.forEach((b, i) => {
      if (i < this.balloons) b.depart = -1;
      else if (b.depart < 0 && b.m.visible) b.depart = 0;
      if (b.depart >= 0) {
        b.depart += dt; b.pos.y += 0.2 * 60 * dt * K_UNIT;
        b.m.visible = b.depart < 0x78 / 60;
        return;
      }
      b.m.visible = true;
      b.sway += dt;
      const [x, z] = BALLOON_AT[i], bob = 0.3 * (1 + Math.sin(b.sway * 2.3));   // assumption: D_8018D710's random spring as a sine
      b.pos.copy(this.mesh.position).addScaledVector(right, x * K_UNIT).addScaledVector(this.up, (this.balloonY - bob) * K_UNIT)
        .addScaledVector(this.fwd, (z - back) * K_UNIT);
    });
    this.balloonFx[0].m.material.opacity = BALLOON_ALPHA * this.balloonOpacity;
  }

  placeBalloon(b, i, camera) {
    camera.getWorldPosition(_bCam);
    _bZ.subVectors(_bCam, b.pos); _bZ.y = 0;
    const dist = _bZ.length();
    if (dist < 1e-6) return;
    _bZ.divideScalar(dist);
    _bX.crossVectors(_bUp, _bZ);   // screen right
    const own = camera.userData.kart === this;
    // distance in MK64 units at the karts' size (K_UNIT), so a balloon keeps the original's size next to its kart
    const scale = (own ? 0.3 : THREE.MathUtils.clamp(dist / K_UNIT / 300, 0.3, 1.8)) * K_UNIT;
    const behind = -this.fwd.x * _bZ.x - this.fwd.z * _bZ.z;   // cos of the camera's angle from the kart's tail
    const across = this.fwd.x * _bX.x + this.fwd.z * _bX.z;   // the kart's motion across the screen
    const up = b.depart < 0, lean = up ? this.balloonLean * DEG1 : 0;
    // roll: positive tips the top to screen-left. The fan opens outward; the balloons trail the kart's motion.
    const roll = (up ? -Math.sign(BALLOON_AT[i][0]) * BALLOON_FAN * behind + Math.sin(b.sway * 1.3 + i) * 5 * DEG1 : 0) + lean * 8 * across;
    const pitch = lean * 4 * behind;   // positive tips the top towards the camera (the kart driving away)
    _bM.makeBasis(_bX, _bUp, _bZ).multiply(_bR.makeRotationZ(roll)).multiply(_bR.makeRotationX(pitch)).scale(_bS.setScalar(scale));
    b.m.matrixWorld.copy(_bM).setPosition(b.pos);
  }

  // vertical speed of the slope under the kart for a (dx, dz) move (not frame-to-frame, so steps don't launch)
  slopeRate(g, dx, dz, dt) {
    const n = g.normal, cap = 0.6 * Math.abs(this.v);
    return n.y > 0.2 ? THREE.MathUtils.clamp(-(n.x * dx + n.z * dz) / (n.y * dt), -cap, cap) : 0;
  }

  // Grounded height step: the kart sits on the ground with the slope's vertical speed (rate). Where the ground
  // curves away faster than gravity (a crest, a ramp lip) a shadow arc follows the flight the kart would take; it
  // only takes off once that arc is LIFT above the ground, and the arc is dropped if the ground catches up with it.
  rideGround(g, rate, accel, dt) {
    let a = this.arc;
    if (a) { a.vy += accel(a.vy) * dt; a.y += a.vy * dt; }
    else if (this.vy + accel() * dt > rate) a = this.arc = { y: Math.max(g.y, this.y + this.vy * dt), vy: this.vy };   // carries on the climb
    if (a) {
      if (a.y <= g.y) this.arc = null;
      else if (a.y - g.y > LIFT) { this.arc = null; this.air = true; this.y = a.y; this.vy = a.vy; return; }
    }
    this.vy = rate; this.y = g.y;
  }

  // Option A: kart height stepped in 60 Hz player ticks (player_controller.c, TICK). newVelocity[1] gets gravity
  // and drag / unk_DAC; nextY = pos + the last tick's velocity[1] - 0.02; ground contact (surfaceDistance[2] <= 0)
  // pushes nextY back out by 10% of the depth (func_8003E048) and drops the velocity's part into the surface, or
  // reflects it when deeper than 2 units (func_8002A5F4(.., 1, 2)). Returns the ground (null on the route plane).
  tickHeight(g, f, x, z, px, pz, dt) {
    const t = this.track, wasAir = this.air;
    if (!wasAir && g && g.ramp) this.ramp = g.ramp;
    if (this.ramp) this.v = Math.max(this.v, this.top ?? MAX_SPEED);
    // the same fluid / void / route-plane rules as the frame-step path above, for a kart that is in the air
    const fluid = wasAir && t.fluidAt ? t.fluidAt(x, z, g) : -Infinity, sunk = !g || g.y < fluid;
    const floor = sunk ? -Infinity : !this.ramp && g.y < f.pos.y - 4 && this.y > f.pos.y - 1 ? f.pos.y : g.y;
    const n = floor === g?.y && g.normal.y > 0.2 ? g.normal : UP;
    this.ticks += dt / TICK;
    const count = Math.min(Math.floor(this.ticks), 8);
    this.ticks = Math.min(this.ticks - Math.floor(this.ticks), 1);
    const hx = (x - px) * TICK / (dt * 0.1), hz = (z - pz) * TICK / (dt * 0.1);   // MK units per tick
    let vy = this.vy * TICK / 0.1;
    for (let i = count - 1; i >= 0; i--) {   // tick i (+ the leftover fraction) ticks before this frame's position
      const target = this.ramp ? RAMP_AIR[this.ramp].dac : 1, step = this.ramp ? 1 : 0.07;
      this.dac += THREE.MathUtils.clamp(target - this.dac, -step, step);
      if (this.air && !this.ramp && this.y - floor >= 5) this.dac = 2 - 0.07;
      const gravity = this.ramp ? RAMP_AIR[this.ramp].gravity : KART_GRAVITY;
      const next = vy + (-gravity - vy * 0.12 * 5800) / 6000 / this.dac;
      let y = this.y + vy * 0.1 - 0.002;
      const back = (i + this.ticks) * 0.1, fy = floor + (n.x * hx + n.z * hz) * back / n.y;   // floor plane there
      const depth = (y - fy) * n.y / 0.1;
      if (depth <= 0) {
        if (this.air) { this.air = false; this.land(); }
        y -= n.y * depth * 0.1 * 0.1;
        vy = next - (hx * n.x + next * n.y + hz * n.z) * n.y * (depth < -2 ? 2 : 1);
      } else {
        if (!this.air) { this.air = true; this.airTicks = 0; }
        this.airTicks++; vy = next;
      }
      this.y = y;
    }
    this.vy = vy * 0.1 / TICK;
    this.lead = vy * 0.1 * this.ticks;
    if (this.air) {
      if (g && sunk && this.y < fluid - 0.55) this.fell = { kind: 'water', base: fluid };
      else if (!g && this.y < f.pos.y - 30) this.fell = { kind: 'drop', base: this.y };   // fell into the void
      return g;
    }
    if (floor !== g?.y) g = null;   // on the route plane
    if (!g || !g.ramp) this.ramp = null;
    return g;
  }

  // Landing bounce (player_controller.c): 4+ ticks in the air at speed (speed / 18 * 216 >= 20) squashes the sprite
  // with unk_DB4.unkC 1.5, 28+ ticks 2.8, 35+ ticks 3 at any speed (POOMP)
  land() {
    const ticks = this.airTicks || 0, fast = Math.abs(this.v) * 9 / MAX_SPEED / 18 * 216 >= 20;
    const c = ticks >= 35 ? 3 : ticks >= 28 && fast ? 2.8 : ticks >= 4 && fast ? 1.5 : 0;
    if (c) this.bounce = { c, t: 0, acc: 0, dip: 0 };
    this.airTicks = 0;
  }

  // func_80022DB4 per 30 Hz frame: dip = t * c - 0.7 t^2, each time it goes under 0 the bounce restarts at 0.8 c;
  // func_80022E84 lowers the sprite's top vertices (18 units high) by the dip
  stepBounce(dt) {
    const b = this.bounce;
    if (b) {
      for (b.acc += dt * 30; b.acc >= 1 && b.c; b.acc--) {
        b.t++;
        const d = Math.trunc(b.t * b.c - 0.7 * b.t * b.t);
        if (d < 0) { b.c *= 0.8; b.t = 0; if (b.c <= 0.1) b.c = 0; }
        b.dip = Math.max(d, 0);
      }
      if (!b.c) this.bounce = null;
    }
    this.mesh.userData.squash = this.bounce ? this.bounce.dip / 18 : 0;
  }

  syncMesh(dt = 0) {
    if (this.free) return this.syncFree(dt);
    const t = this.track;
    t.frameAt(this.s, this.frame);
    const f = this.frame;
    this.fwd.copy(f.T).multiplyScalar(Math.cos(this.psi)).addScaledVector(f.R, Math.sin(this.psi)).normalize();
    this.world.copy(f.pos).addScaledVector(f.R, this.d).addScaledVector(f.U, 0.0);
    const { x, z } = this.world, px = this.prevX ?? x, pz = this.prevZ ?? z;
    this.prevX = x; this.prevZ = z;
    // native courses: sit on the real surface (embankments, banked turns) instead of the route plane
    let g = null;
    if (t.groundAt) {
      if (this.air) {
        g = t.groundBelow(x, z, this.y + 0.5);
        // in flight under a sloped surface (within 3): inside a solid mound or hill. Koopa Troopa Beach's rock at
        // (31, 250), flown off its far side, then the route limit closing in from 40 to 6.5 at s930 carried the kart
        // back in under its top, and a boosted flight at its hill at (24, 216) went in under the rising slope; both
        // fell through the floorless inside (or past the inner faces) and Lakitu fished them out. MK64 pushes a kart
        // out of a surface it is in (check_collision_zx), so it is put on top, as a landing - where there is no floor
        // under it, or it has just come in from the open (not under the surface a frame ago: not under a bridge deck).
        // A frame ago is looked up to the surface's height, not just 3 over the kart: on Choco Mountain at (-78, 27)
        // a drawn-only hump lies up to 4 over the collision floor; a kart that rode the floor in under it and jumped its
        // crest fell back down past the hump's 3 and was snapped 3.2 up onto it in one frame (jumps physics)
        const top = t.groundBelow(x, z, this.y + 3);
        if (top && top.y > this.y + 0.5 && top.normal.y > 0.5) {
          const was = t.groundBelow(px, pz, Math.max(this.y + 3, top.y + 1));
          if (!g || !(was && was.y > this.y)) { g = top; this.y = top.y; this.vy = Math.max(0, this.vy); }
        }
      } else {
        g = t.groundAt(x, z, this.groundY ?? this.world.y);
        // ... onto a slope that rose more than CLIMB over this step (driven fast at a steep rock, Koopa Troopa Beach's at
        // (-129, -100), 33 deg, 0.67 a frame at boost speed, or met head-on from the flat at (-11, -5), 42 deg): groundAt
        // passed over it and the kart rode a hidden inner rock surface or the sand under it, inside the rock. A floor
        // surface up to 2.5 over last frame's ground whose plane, followed back to last frame's spot, starts within
        // CLIMB of that ground is the slope the kart drove onto (an overhang or a bridge deck does not reach down).
        // Surfaces are tried from the top down: a gentler hidden one can lie just over the slope (at (-98, 104) the
        // inner rock 0.1 over the drawn slope's foot). Pushed sideways off a wall onto another triangle of the slope
        // (at (-45, 181)) the plane test can miss: a floor up to 1.5 over the kart is taken too when nothing was over
        // it a frame ago (it has just come in under the surface, as in flight above)
        if (g && this.groundY != null) {
          const was = t.groundBelow(px, pz, this.groundY + 2.5), open = !was || was.y <= this.groundY + 0.3;
          for (let top = this.groundY + 2.5, i = 0; i < 4; i++) {
            const up = t.groundBelow(x, z, top), n = up?.normal;
            if (!up || up.y <= g.y + 0.3) break;
            if (n.y >= 0.7 && (up.y + (n.x * (x - px) + n.z * (z - pz)) / n.y <= this.groundY + 0.6 || open && up.y <= this.groundY + 1.5)) { g = up; break; }
            top = up.y - 0.01;
          }
        }
        // climbing off a ramp lip over a gap: fly. Rolling off any other edge keeps the route-plane fallback, unless
        // that would put the kart under the ground there: knocked off the top of Koopa Troopa Beach's rock at (31, 213)
        // (13 up, the next ground 8.7) it sat on the route plane at 0.1 inside the rock; it drops onto that ground.
        // Nor off an edge well over the route: off the side of Choco Mountain's hill at (-50, 115), 11 over the road,
        // the kart was snapped 11 down onto the route plane in one frame; it falls (and lands on the plane, above),
        // or with no ground under it at all (off the course's outer edge there) falls into the void for Lakitu.
        // Nor off an edge well under the route: sliding down Yoshi Valley's canyon side at (-291, 21), 24 under the road,
        // the slope's foot drops 3.8 to the next one and the kart was lifted 24 onto the route plane in one frame
        if (!g && this.groundY != null) {
          const gb = t.groundBelow(x, z, this.groundY + 0.5), off = Math.abs(this.groundY - f.pos.y) > GLUE_DROP;
          if (gb && (this.vy > 0.5 || gb.y > f.pos.y + 0.5 || off)) g = gb;
          else if (!gb && off && this.y != null && dt) { this.air = true; this.airTicks = 0; }
        }
      }
    }
    // ballistic height: leave the ground when it falls away faster than gravity (ramp lips, crests)
    if (this.y == null || !dt) { if (g) this.y = g.y; this.vy = 0; this.air = false; this.dac = 1; this.ramp = null; this.arc = null; this.airTicks = 0; this.ticks = 0; this.lead = 0; }
    else if (!PHYSICS.glue && (this.air || g)) { this.arc = null; g = this.tickHeight(g, f, x, z, px, pz, dt); }
    else {
      this.lead = 0;
      // BOOST_RAMP_* surface: trigger_*_ramp_boost / apply_boost_ramp_*_effect hold top speed until touchdown
      if (!this.air && g && g.ramp) this.ramp = g.ramp;
      if (this.ramp) this.v = Math.max(this.v, this.top ?? MAX_SPEED);
      // func_8002AB70: unk_DAC eases to the ramp's value (1/frame), else back to 1 (0.07/frame); >= 50 units up: 2
      const target = this.ramp ? RAMP_AIR[this.ramp].dac : 1, step = (this.ramp ? 1 : 0.07) * MK_FPS * dt;
      this.dac = this.dac + THREE.MathUtils.clamp(target - this.dac, -step, step);
      if (this.air && !this.ramp && g && this.y - g.y >= 5) this.dac = 2 - 0.07;
      const accel = (vy = this.vy) => (-(this.ramp ? RAMP_AIR[this.ramp].gravity : KART_GRAVITY) * GRAVITY_SCALE - AIR_DRAG * vy) / this.dac;
      if (this.air) {
        const y0 = this.y;
        this.vy += accel() * dt; this.y += this.vy * dt; this.airTicks += dt / TICK;
        // ground under the course's fluid level (water, lava: func_802AAB4C) or none at all (the void) is no landing:
        // the kart sinks / drops and Lakitu fishes it out (src/lakitu.js). Outside a ramp flight, other ground well
        // below the route is floored at the route - for a kart coming down onto it from above. One already down there
        // (off the 48 deg bank to the floor beside Royal Raceway's road at (-48, -181), route 0.4, floor -6) was lifted
        // 4.8 onto the route plane the moment it left the bank
        const fluid = t.fluidAt ? t.fluidAt(x, z, g) : -Infinity, sunk = !g || g.y < fluid;
        const floor = sunk ? -Infinity : !this.ramp && g.y < f.pos.y - 4 && y0 > f.pos.y - 1 ? f.pos.y : g.y;
        if (this.y <= floor) {
          this.air = false; this.y = floor; this.vy = 0; this.land();
          if (floor !== g.y) g = null;   // landed on the route plane
          if (!g || !g.ramp) this.ramp = null;
        }
        else if (g && sunk && this.y < fluid - 0.55) this.fell = { kind: 'water', base: fluid };
        else if (!g && this.y < f.pos.y - 30) this.fell = { kind: 'drop', base: this.y };   // fell into the void
      } else if (g) {
        const fall = this.y + (this.vy + accel() * dt) * dt;
        // glued: only a BOOST_RAMP_* lip or a real drop (ground gone GLUE_DROP below) takes off; crests and seams don't.
        // Nor is Lakitu ground (a chasm's flagged face) glued to: off Wario Stadium's jump lip at (-146, 55) the pit's
        // face starts 0.8 under the lip, and a kart climbing off it on that frame was snapped down onto it and fished out
        if (g.y < fall - 0.05 && (this.ramp || g.lakitu && this.vy > 0 || g.y < this.y - GLUE_DROP)) { this.air = true; this.airTicks = 0; this.vy += accel() * dt; this.y = fall; }
        else {
          this.vy = this.slopeRate(g, x - px, z - pz, dt); this.y = g.y;
          if (!g.ramp) this.ramp = null;
        }
      } else this.arc = null;
    }
    // func_80079860: over a 0x800 triangle (Yoshi Valley's canyon, track.groundBelow lakitu) within 3 MK64 units, Lakitu
    // fishes the kart out. A kart nudged past the edge onto the route plane over one never gets that low here (the
    // plane holds it up, and the shrinking route limit held it out there): a quarter second on the plane will do.
    // So does a kart held out past the route limit on the plane with no ground within 2 under it: beside Yoshi
    // Valley's rope bridge (limit 2.5) it rested at d 3.8 over the canyon slopes 3.7-19 down, floating, never fished
    if (dt && t.groundAt && !this.fell && !this.rescue) {
      let below = t.groundBelow(x, z, this.y + 0.5);
      // Frappe Snowland: the flagged snow fields lie flat beside the road with no drop, so a kart that slid just off it
      // (a wide power slide) was fished out at once. Lakitu waits until the kart is LAKITU_MARGIN past the flagged
      // edge: flagged ground with unflagged ground within that distance back toward the route does not count.
      // (Gameplay tweak, not MK64 behaviour.)
      const margin = LAKITU_MARGIN[t.def?.id];
      if (below?.lakitu && margin && this.d) {
        const k = Math.min(margin, Math.abs(this.d)) * -Math.sign(this.d);
        const back = t.groundBelow(x + f.R.x * k, z + f.R.z * k, this.y + 3);
        if (back && !back.lakitu) below = { ...below, lakitu: false };
      }
      const adrift = !t.arena && Math.abs(this.d) > t.wallAt(this.s, Math.sign(this.d)) - 0.7 && !(below && below.y > this.y - 2);
      this.overLakitu = (below?.lakitu || adrift) && !g && !this.air ? (this.overLakitu || 0) + dt : 0;
      // (not a kart still climbing off a lip: the flagged face of Wario Stadium's pit at (-146, 55) rises to 0.2 under
      // the lip and fished out a kart in its first frame of flight)
      const rising = this.air && this.vy > 0;
      if (below?.lakitu && this.y - below.y <= 0.3 && !rising || this.overLakitu > 0.25) this.fell = { kind: 'drop', base: this.y };
    }
    // D.K.'s Jungle Parkway: short of the big jump the kart lands on the river bed (just under the water level) or the
    // OUT_OF_BOUNDS island in it, and the 50-75 deg banks held it there for good. Half a second on either and Lakitu
    // fishes it out; one that came off the ramp is put down on the far bank: the first route point on from where it
    // is whose ground is dry, on the course and within 2.5 under the route (s494, past the island at s446-464)
    if (dt && RIVER_ACROSS[t.def?.id] && t.fluidAt && !this.rescue) {
      if (this.ramp) this.jumped = true;
      if (!this.fell) {
        const wading = g && !this.air && (g.surface === 'OUT_OF_BOUNDS' || g.y < t.fluidAt(x, z, g));
        this.wading = wading ? (this.wading || 0) + dt : 0;
        if (this.wading > 0.5) this.fell = { kind: 'water', base: t.fluidAt(x, z, g) };
      }
      if (this.fell && this.jumped) {
        for (let s = this.s; s < this.s + 150; s += 2) {
          const p = t.frameAt(s, RIVER_F).pos, q = t.groundBelow(p.x, p.z, p.y + 3);
          if (q && q.surface !== 'OUT_OF_BOUNDS' && q.y >= t.fluidAt(p.x, p.z, q) && p.y - q.y < 2.5) { this.lastGroundS = (s + 6) % t.length; break; }
        }
        this.jumped = false;
      }
    }
    this.stepBounce(dt);
    if (g && !this.air) {
      this.groundY = g.y; this.world.y = PHYSICS.glue ? g.y : this.y + this.lead;
      if (!this.ramp && !this.wading) { this.lastGroundS = this.s; this.jumped = false; }   // gCopyNearestPathPointByPlayerId: Lakitu's drop-off point
      this.groundN = (this.groundN || g.normal.clone()).lerp(g.normal, 0.25).normalize();
      this.up.copy(this.groundN);
      this.fwd.addScaledVector(this.up, -this.fwd.dot(this.up)).normalize();   // pitch with the slope
    } else if (this.air) {
      this.groundY = this.y; this.world.y = this.y + (PHYSICS.glue ? 0 : this.lead);

      this.up.copy(this.groundN || f.U);
      this.fwd.addScaledVector(this.up, -this.fwd.dot(this.up)).normalize();
    } else {
      this.y = this.world.y; this.vy = 0;
      this.groundY = this.world.y; this.groundN = null;
      this.up.copy(f.U);
    }
    const right = new THREE.Vector3().crossVectors(this.fwd, this.up).normalize();
    this.up.crossVectors(right, this.fwd).normalize();
    const m = new THREE.Matrix4().makeBasis(right, this.up, this.fwd.clone().negate());
    this.mesh.quaternion.setFromRotationMatrix(m);
    // no body-roll: steering and drift both show as the nose turning (sprite view angle), the wheels stay on the road
    this.mesh.userData.lean = 0;
    this.mesh.userData.spinning = this.spin > 0;
    if (this.spinAngle) this.mesh.quaternion.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), this.spinAngle));
    this.mesh.position.copy(this.world);
    this.mesh.userData.tumble = this.tumble ? this.tumble.a8 >> 8 : null;
    if (this.tumble) this.mesh.position.addScaledVector(this.up, this.tumble.lift * 0.1);   // MK64 units at course scale 0.1
    this.model?.userData.update(this.steerVis, this.v, dt);
    this.syncShadow(g);
  }
}
