# Pozadí dárkového poukazu (A4 na šířku, 2×): mramor z webu, světlý panel, zlatý rám, logo.
# Spuštění: python3 scripts/poukaz-bg.py  → public/media/poukaz-bg.jpg
from PIL import Image, ImageDraw, ImageFilter
W, H = 1684, 1190
bg = Image.open('public/media/bg-marble.webp').convert('RGB')
s = H / bg.height
bg = bg.resize((int(bg.width * s), H), Image.LANCZOS)
x0 = (bg.width - W) // 2
bg = bg.crop((x0, 0, x0 + W, H))
bg = Image.blend(bg, Image.new('RGB', (W, H), (246, 238, 250)), 0.25)

# světlý panel pro text
panel = Image.new('L', (W, H), 0)
ImageDraw.Draw(panel).rounded_rectangle((120, 110, W - 120, H - 110), radius=36, fill=205)
panel = panel.filter(ImageFilter.GaussianBlur(28))
bg.paste(Image.new('RGB', (W, H), (253, 249, 255)), (0, 0), panel)

d = ImageDraw.Draw(bg)
gold, gold_lt = (184, 149, 90), (222, 196, 140)
d.rectangle((44, 44, W - 45, H - 45), outline=gold, width=5)
d.rectangle((62, 62, W - 63, H - 63), outline=gold_lt, width=2)
# rohové kosočtverce
for cx, cy in [(62, 62), (W - 63, 62), (62, H - 63), (W - 63, H - 63)]:
    r = 16
    d.polygon([(cx, cy - r), (cx + r, cy), (cx, cy + r), (cx - r, cy)], fill=gold)

logo = Image.open('public/media/logo.webp').convert('RGBA')
bbox = logo.getbbox(); logo = logo.crop(bbox)
lh = 150; logo = logo.resize((int(logo.width * lh / logo.height), lh), Image.LANCZOS)
bg.paste(logo, ((W - logo.width) // 2, 128), logo)
bg.save('public/media/poukaz-bg.jpg', quality=88, optimize=False)
print('ok', bg.size)
