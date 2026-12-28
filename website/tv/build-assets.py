#!/usr/bin/env python3
"""Makes what the hero TV loads (needs Pillow and ffmpeg). Run from the repo root after changing the title GIF or the model.

  website/tv/tv.glb                  geometry, bundled into tv.js
  website/public/tv/textures/*.webp  the model's textures
  website/public/tv/screen/          title.webp (the first frame) and N.webp (sheets of 3 x 4 frames, see tv.js)
  website/public/tv/screen/title.mp4 all frames
"""
import glob, json, os, struct, subprocess, tempfile
from PIL import Image

STEP, WIDTH, HEIGHT = 2, 480, 360
gif, out = 'website/public/img/title3d.gif', 'website/public/tv/screen/'

with tempfile.TemporaryDirectory() as folder:
    subprocess.run(['ffmpeg', '-v', 'error', '-i', gif, '-fps_mode', 'passthrough', folder + '/%03d.png'], check=True)
    frames = [Image.open(name).convert('RGB') for name in sorted(glob.glob(folder + '/*.png'))]
frames[0].save(out + 'title.webp', quality=70, method=6)
some = frames[::STEP]
order = [*range(0, len(some), 2), *range(1, len(some), 2)]     # a rough animation first, then the frames between
for sheet in range(0, len(order), 12):
    picture = Image.new('RGB', (WIDTH * 3, HEIGHT * 4))
    for place, index in enumerate(order[sheet:sheet + 12]):
        picture.paste(some[index].resize((WIDTH, HEIGHT), Image.LANCZOS), (place % 3 * WIDTH, place // 3 * HEIGHT))
    picture.save(f'{out}{sheet // 12}.webp', quality=35, method=6)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', gif, '-an', '-c:v', 'libx264', '-preset', 'veryslow', '-crf', '22', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out + 'title.mp4'], check=True)

model = json.load(open('website/tv/Television_01_1k.gltf'))
for image in model['images']:
    name = image['uri'].rsplit('/', 1)[1].rsplit('.', 1)[0]
    Image.open(f'website/tv/textures/{name}.jpg').save(f'website/public/tv/textures/{name}.webp', quality=75, method=6)
    image.update(uri=f'textures/{name}.webp', mimeType='image/webp')
del model['buffers'][0]['uri']
text = json.dumps(model, separators=(',', ':')).encode()
text += b' ' * (-len(text) % 4)
data = open('website/tv/Television_01.bin', 'rb').read()
data += b'\0' * (-len(data) % 4)
with open('website/tv/tv.glb', 'wb') as glb:
    glb.write(struct.pack('<4sIIII', b'glTF', 2, 28 + len(text) + len(data), len(text), 0x4E4F534A) + text + struct.pack('<II', len(data), 0x004E4942) + data)
