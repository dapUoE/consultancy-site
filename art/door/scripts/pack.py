# Quantises the renders into pixel-art sheets for the site.
import sys, glob, json, os
from PIL import Image
src, dst = sys.argv[1], sys.argv[2]
os.makedirs(dst, exist_ok=True)
for f in sorted(glob.glob(f'{src}/bg_*.png')):
    im = Image.open(f).convert('RGB').quantize(56, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
    im.save(f'{dst}/{os.path.basename(f)}', optimize=True)
meta = {}
for name in ('idle', 'think', 'nod', 'punch', 'clap'):
    fs = sorted(glob.glob(f'{src}/man_{name}_*.png'))
    ims = [Image.open(f).convert('RGBA') for f in fs]
    w, h = ims[0].size
    sheet = Image.new('RGBA', (w * len(ims), h))
    for i, im in enumerate(ims):
        a = im.getchannel('A').point(lambda v: 255 if v > 110 else 0)
        rgb = im.convert('RGB').quantize(28, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).convert('RGB')
        out = Image.merge('RGBA', (*rgb.split(), a))
        sheet.paste(out, (i * w, 0))
    sheet.save(f'{dst}/man_{name}.png', optimize=True)
    meta[name] = len(ims)
a = json.load(open(f'{src}/anchors.json')); a['frames'] = meta
json.dump(a, open(f'{dst}/anchors.json', 'w'))
print(meta, {f: os.path.getsize(f'{dst}/{f}') for f in sorted(os.listdir(dst))})
