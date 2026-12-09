# Tile stills into a labelled contact sheet for visual QA.
import sys, glob, os
from PIL import Image, ImageDraw
src, out = sys.argv[1], sys.argv[2]; cols = int(sys.argv[3]) if len(sys.argv) > 3 else 3
files = sorted(glob.glob(os.path.join(src, '*.jpg')))
tw, th = 360, 640
rows = (len(files) + cols - 1) // cols
sheet = Image.new('RGB', (cols * tw, rows * th), 'black')
for i, f in enumerate(files):
    im = Image.open(f).resize((tw, th)); d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 120, 26], fill='black'); d.text((6, 6), os.path.basename(f)[1:-4] + 's', fill='yellow')
    sheet.paste(im, ((i % cols) * tw, (i // cols) * th))
sheet.save(out, quality=88)
