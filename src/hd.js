// Resolution presets + HD texture tiers.
// G cycles 1x (N64 textures, 480 lines) / 2x (480p, Wii VC) / 4x (960p) / Native (window x devicePixelRatio).
// Every image under public/mk64 may have 2x/4x versions in public/mk64-hd/<N>x/ (built from the
// MK64 Reloaded pack by tools/build-hd-textures.py); the tier follows the preset (native picks
// 2x below 720 lines, else 4x) and falls back to the highest tier that exists, or the ROM image.
// 1x keeps hard N64 pixels; HD tiers use smooth filtering with mipmaps + anisotropy.
// The hosted build (vite --mode web, see vite.config.js) ships every tier too: same presets as the desktop apps.
import * as THREE from 'three';

const BASE = import.meta.env?.BASE_URL ?? '/';
// The hosted build has every picture as lossless WebP too (tools/build-web-assets.mjs): the same pixels, about 30% smaller
export const picture = url => import.meta.env?.MODE === 'web' ? url.replace(/\.png$/, '.webp') : url;
export const PRESETS = [
  { id: '1x', label: '1× N64 480p', lines: 480 },   // N64 textures + hard pixels, at half the pixel size of true 240p
  { id: '2x', label: '2× 480p', lines: 480 },
  { id: '4x', label: '4× 960p', lines: 960 },
  { id: 'native', label: 'Native', lines: 0 },
];
let preset = Math.max(0, PRESETS.findIndex(p => p.id === globalThis.localStorage?.getItem('mk64res')));   // no storage under node tests
let files = {};            // 'mario-raceway/gMRTextureRoad0.png' -> highest tier built
let hasManifest = false;   // until it is here nobody knows which tiers exist
let holdsAll = false;      // holdTextures()
let maxAniso = 1;
const textures = new Set();
const listeners = [];

export const presetLabel = () => PRESETS[preset].label;
export const presetId = () => PRESETS[preset].id;
export const renderLines = () => PRESETS[preset].lines || Math.round(innerHeight * devicePixelRatio);
export const tier = () => { if (preset === 0) return 1; const t = Math.round(renderLines() / 240); return t <= 1 ? 1 : t === 2 ? 2 : 4; };
export const smooth = () => tier() > 1;
export function onChange(fn) { listeners.push(fn); }
export function setRenderer(renderer) { maxAniso = renderer.capabilities.getMaxAnisotropy(); textures.forEach(applyFilter); }

export function cyclePreset() {
  preset = (preset + 1) % PRESETS.length;
  localStorage.setItem('mk64res', PRESETS[preset].id);
  refresh();
}

export function setPreset(id) {
  const i = PRESETS.findIndex(p => p.id === id);
  if (i < 0 || i === preset) return;
  preset = i;
  localStorage.setItem('mk64res', id);
  refresh();
}

// URL + scale for a public/mk64-relative image at the current tier.
export function hdSource(rel) {
  const t = Math.min(tier(), files[rel] || 1);
  return { url: picture(t > 1 ? `${BASE}mk64-hd/${t}x/${rel}` : romUrl(rel)), scale: t };
}
const romUrl = rel => `${BASE}mk64/${rel}`;

// The menus show no course: the one that is built under them all the same fetches no pictures.
export function holdTextures() { holdsAll = true; }

// Brings pictures into the browser's cache before they are needed, after everything else.
export function prefetch(rels, { rom = false } = {}) {
  for (const rel of rels) { const img = new Image(); img.fetchPriority = 'low'; img.src = rom ? picture(romUrl(rel)) : hdSource(rel).url; }
}

// THREE.Texture that swaps its image when the tier changes. onLoad(texture, scale) runs after
// every (re)load; scale = image size / native size. Linear filtering in retro (1x) via retroFilter.
// '<course>/common/x.png' -> 'common/x.png': images a course JSON names as common/... are shared
// across courses and live in public/mk64/common/ (tools/dedupe-textures.py).
// asleep: nothing is fetched before wakeTexture(). romFirst: the small ROM image shows while a large HD one is on its way.
export function loadTexture(rel, { mipmaps = true, retroFilter = THREE.NearestFilter, onLoad, asleep = false, romFirst = false } = {}) {
  rel = rel.replace(/^[^/]+\/(?=common\/)/, '');
  const tex = new THREE.Texture();
  tex.userData.hd = { rel, mipmaps, retroFilter, onLoad, asleep, romFirst, url: null, scale: 1 };
  textures.add(tex);
  tex.addEventListener('dispose', () => textures.delete(tex));
  applyFilter(tex);
  loadImage(tex);
  return tex;
}

export function wakeTexture(tex) {
  if (!tex.userData.hd.asleep) return;
  tex.userData.hd.asleep = false;
  loadImage(tex);
}

function loadImage(tex) {
  const hd = tex.userData.hd;
  if (holdsAll || hd.asleep || (!hasManifest && tier() > 1)) return;   // refresh() comes back once the manifest is here
  const { url, scale } = hdSource(hd.rel);
  if (url === hd.url) return;
  hd.url = url;
  if (hd.romFirst && scale > 1 && !tex.image) fetchImage(tex, url, picture(romUrl(hd.rel)), 1, () => fetchImage(tex, url, url, scale));
  else fetchImage(tex, url, url, scale);
}

// wanted: hd.url when it was asked for; then: what comes after it, whether it came or not
function fetchImage(tex, wanted, src, scale, then) {
  const hd = tex.userData.hd, img = new Image();
  img.onerror = () => { if (hd.url === wanted) then?.(); };
  img.onload = () => {
    if (hd.url !== wanted) return;   // tier changed again while loading
    // New size: drop the GL texture so three reallocates it (2x -> 4x keeps the same filters,
    // so three would texSubImage2D into the old, smaller storage and fail).
    if (tex.image && (tex.image.width !== img.width || tex.image.height !== img.height)) { tex.dispose(); textures.add(tex); }
    tex.image = img; hd.scale = scale;
    tex.needsUpdate = true;
    hd.onLoad?.(tex, scale);
    then?.();
  };
  img.src = src;
}

function applyFilter(tex) {
  const hd = tex.userData.hd, on = smooth();
  tex.magFilter = on || preset === 0 ? THREE.LinearFilter : hd.retroFilter;   // 1x: bilinear magnification like the N64, so close-up texels don't turn into big blocks
  tex.minFilter = on ? (hd.mipmaps ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter) : hd.retroFilter;
  tex.generateMipmaps = on && hd.mipmaps;
  tex.anisotropy = on && hd.mipmaps ? maxAniso : 1;
  if (tex.image) tex.needsUpdate = true;
}

// <img data-hd="menu/logo.png">: CSS fixes the on-screen size, so only the source changes.
export function setImg(img, rel) { img.dataset.hd = rel; img.src = hdSource(rel).url; }

function refresh() {
  for (const tex of textures) { applyFilter(tex); loadImage(tex); }
  for (const img of document.querySelectorAll('img[data-hd]')) img.src = hdSource(img.dataset.hd).url;
  document.documentElement.classList.toggle('hd', smooth());
  listeners.forEach(fn => fn());
}

const browser = typeof document !== 'undefined';   // tools/test-*.mjs import track.js under node
export const ready = browser && fetch(`${BASE}mk64-hd/manifest.json`, { cache: 'no-cache' })
  .then(r => (r.ok ? r.json() : {}))
  .catch(() => ({}))
  .then(m => { files = m.files || {}; hasManifest = true; refresh(); });
if (browser) {
  document.documentElement.classList.toggle('hd', smooth());
  addEventListener('resize', () => { if (PRESETS[preset].lines === 0) refresh(); });
}
