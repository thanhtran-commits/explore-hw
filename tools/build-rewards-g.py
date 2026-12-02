"""(copied from the 2026-11-30 run) Unit G rewards from the Image Pipeline result (explore-image-G.json):
monster-*.webp 600x600 RGBA (ONE common scale for all monsters, feet on one line -> small / short stay small),
logo.webp 512x512 RGBA, street.webp 1920x815 RGB. White background removed by flood-fill from the edges.
usage: python -I build_unit_g_rewards.py <explore-image-G.json> <out dir> [preview dir]"""
import sys, json, base64, io, os
from PIL import Image, ImageDraw, ImageFilter, ImageChops

src, out = sys.argv[1], sys.argv[2]
prev = sys.argv[3] if len(sys.argv) > 3 else None
data = json.load(open(src))
pics = {it["id"]: Image.open(io.BytesIO(base64.b64decode(it["b64"]))).convert("RGB") for it in data["items"]}
print({k: v.size for k, v in pics.items()})


def cutout(im, thr=205, flat_max=24):
    """alpha: 0 for near-white pixels connected to the border."""
    w, h = im.size
    r, g, b = im.split()
    lo = ImageChops.darker(ImageChops.darker(r, g), b)          # min channel
    hi = ImageChops.lighter(ImageChops.lighter(r, g), b)        # max channel
    white = lo.point(lambda v: 255 if v >= thr else 0)
    flat = ImageChops.subtract(hi, lo).point(lambda v: 255 if v <= flat_max else 0)  # not coloured
    m = ImageChops.multiply(white, flat)                         # 255 = white-ish
    d = ImageDraw.Draw(m)
    px = m.load()
    seeds = [(x, 0) for x in range(w)] + [(x, h - 1) for x in range(w)] + [(0, y) for y in range(h)] + [(w - 1, y) for y in range(h)]
    for s in seeds:
        if px[s] == 255:
            ImageDraw.floodfill(m, s, 128)
    bg = m.point(lambda v: 255 if v == 128 else 0)
    bg = bg.filter(ImageFilter.MaxFilter(3))                     # eat the 1px light fringe
    alpha = ImageChops.invert(bg).filter(ImageFilter.GaussianBlur(0.7))
    rgba = im.convert("RGBA")
    rgba.putalpha(alpha)
    return rgba


os.makedirs(out, exist_ok=True)
mons = {k: cutout(v) for k, v in pics.items() if k.startswith("m-")}
# per-item floor clean-up: in the bottom part of the subject (fraction of its height), clear every light grey / white pixel even when
# it is not connected to the border (a floor shadow joining the feet leaves a white gap between the legs). Orange toes etc. stay.
FLOOR = {"m-short": 0.2}
for k, f in FLOOR.items():
    im = mons[k]
    b = im.getchannel("A").point(lambda a: 255 if a > 40 else 0).getbbox()
    px = im.load()
    for y in range(round(b[3] - (b[3] - b[1]) * f), im.size[1]):
        for x in range(im.size[0]):
            r, g, bl, a = px[x, y]
            if a and min(r, g, bl) >= 150 and max(r, g, bl) - min(r, g, bl) <= 45:   # warm grey shadow / white gap
                px[x, y] = (r, g, bl, 0)
    al = im.getchannel("A").filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.7))   # no 1 px light halo on the cut
    al = ImageChops.darker(al, im.getchannel("A"))
    im.putalpha(al)
# per-item size fix (fraction of the drawn frame height) when the drawing missed the asked size: G1 'small' must stay clearly smaller than 'short'
SIZE = {"m-small": 0.42}
# common scale: the tallest / widest monster fills 588 px high or 588 px wide; every monster uses that same scale
boxes = {k: v.getchannel("A").point(lambda a: 255 if a > 40 else 0).getbbox() for k, v in mons.items()}
for k, b in boxes.items():
    print(k, "box", b, "h%", round((b[3] - b[1]) / mons[k].size[1] * 100), "w%", round((b[2] - b[0]) / mons[k].size[0] * 100))
maxh = max((b[3] - b[1]) / mons[k].size[1] for k, b in boxes.items())
maxw = max((b[2] - b[0]) / mons[k].size[0] for k, b in boxes.items())
for k, im in mons.items():
    b = boxes[k]
    base = im.size[1]
    sc = min(588 / (maxh * base), 588 / (maxw * im.size[0]))
    if k in SIZE: sc *= SIZE[k] * base / (b[3] - b[1])
    crop = im.crop(b)
    nw, nh = max(1, round(crop.size[0] * sc)), max(1, round(crop.size[1] * sc))
    crop = crop.resize((nw, nh), Image.LANCZOS)
    canvas = Image.new("RGBA", (600, 600), (0, 0, 0, 0))
    canvas.alpha_composite(crop, ((600 - nw) // 2, 594 - nh))   # feet on one line, 6 px above the bottom
    name = "monster-" + k[2:] + ".webp"
    canvas.save(os.path.join(out, name), "WEBP", quality=88, method=6)
    print(name, nw, "x", nh)

if "logo" in pics:
    lg = cutout(pics["logo"])
    b = lg.getchannel("A").point(lambda a: 255 if a > 40 else 0).getbbox()
    c = lg.crop(b)
    s = 504 / max(c.size)
    c = c.resize((round(c.size[0] * s), round(c.size[1] * s)), Image.LANCZOS)
    canvas = Image.new("RGBA", (512, 512), (0, 0, 0, 0))
    canvas.alpha_composite(c, ((512 - c.size[0]) // 2, (512 - c.size[1]) // 2))
    canvas.save(os.path.join(out, "logo.webp"), "WEBP", quality=90, method=6)
    print("logo", c.size)

if "street" in pics:
    st = pics["street"]
    h = round(st.size[1] * 1920 / st.size[0])
    st = st.resize((1920, h), Image.LANCZOS)
    top = (h - 815) // 2
    st = st.crop((0, top, 1920, top + 815))
    st.save(os.path.join(out, "street.webp"), "WEBP", quality=85, method=6)
    print("street", st.size, "crop top", top)

if prev:  # contact sheet on a grey checker to eyeball the cut edges and relative sizes
    os.makedirs(prev, exist_ok=True)
    names = sorted(f for f in os.listdir(out) if f.startswith("monster-"))
    order = ["tall", "small", "big", "short", "old", "young", "flower", "silly", "eyes", "ears", "head", "hair",
             "oneeye", "feet", "mouth", "nose", "heads", "arms", "hands", "robot"]
    names = ["monster-" + o + ".webp" for o in order if "monster-" + o + ".webp" in names]
    sheet = Image.new("RGBA", (4 * 300, 5 * 300), (200, 205, 215, 255))
    for i, n in enumerate(names):
        im = Image.open(os.path.join(out, n)).resize((300, 300), Image.LANCZOS)
        tile = Image.new("RGBA", (300, 300), (170, 190, 210, 255) if (i // 4 + i) % 2 else (215, 200, 180, 255))
        tile.alpha_composite(im)
        sheet.alpha_composite(tile, ((i % 4) * 300, (i // 4) * 300))
    sheet.convert("RGB").save(os.path.join(prev, "monsters-sheet.jpg"), quality=85)
