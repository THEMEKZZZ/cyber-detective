"""Cut recorded game frames into a sequence with crossfades.
cut(segments, out_dir, xf=12, loop=False, overlay=None)
segments: list of dicts {src, a, b, cards?} or {'card': PIL image fn, n}"""
import os, glob
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance

W, H = 1280, 720
F_EN = '/usr/share/fonts/truetype/dejavu/DejaVuSansCondensed-Bold.ttf'
F_TH = [p for p in glob.glob('/usr/share/fonts/**/Loma*.ttf', recursive=True) + glob.glob('/usr/share/fonts/**/Loma*.otf', recursive=True)]
F_TH_B = next((p for p in F_TH if 'Bold' in p and 'Oblique' not in p), F_TH[0] if F_TH else F_EN)
F_TH_R = next((p for p in F_TH if 'Bold' not in p and 'Oblique' not in p), F_TH_B)
ROOT = os.path.dirname(os.path.abspath(__file__))


def frames(src, a, b):
    return [os.path.join(ROOT, src, f'f{i:05d}.jpg') for i in range(a, b)]


def load(p):
    return Image.open(p).convert('RGB').resize((W, H))


def font(path, size):
    return ImageFont.truetype(path, size)


def spaced(d, xy, text, f, fill, spacing, anchor_center=True):
    """draw letter-spaced text centred on xy"""
    widths = [d.textlength(ch, font=f) for ch in text]
    total = sum(widths) + spacing * (len(text) - 1)
    x = xy[0] - total / 2 if anchor_center else xy[0]
    for ch, w in zip(text, widths):
        d.text((x, xy[1]), ch, font=f, fill=fill, anchor='lm')
        x += w + spacing
    return total


def card(lines, bg=None, k=1.0):
    """title card: list of (text, kind) where kind in en_big, en, th, mono, accent"""
    im = Image.new('RGB', (W, H), (6, 8, 11)) if bg is None else bg.copy()
    d = ImageDraw.Draw(im)
    y = H / 2 - (len(lines) - 1) * 34
    for text, kind in lines:
        if kind == 'en_big':
            spaced(d, (W / 2, y), text, font(F_EN, 74), (245, 247, 250), 14); y += 92
        elif kind == 'accent':
            spaced(d, (W / 2, y), text, font(F_EN, 74), (85, 255, 138), 14); y += 92
        elif kind == 'en':
            spaced(d, (W / 2, y), text, font(F_EN, 30), (245, 247, 250), 9); y += 56
        elif kind == 'mono':
            spaced(d, (W / 2, y), text, font(F_EN, 17), (85, 255, 138), 6); y += 44
        elif kind == 'th':
            d.text((W / 2, y), text, font=font(F_TH_R, 30), fill=(200, 207, 215), anchor='mm'); y += 54
        elif kind == 'gap':
            y += 20
    return im


def lower_third(im, text, sub=None):
    im = im.copy()
    ov = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)
    for i in range(160):
        d.line([(0, H - i), (W, H - i)], fill=(0, 0, 0, int(170 * (1 - i / 160))))
    im.paste(ov, (0, 0), ov)
    d = ImageDraw.Draw(im)
    d.rectangle([60, H - 158, 64, H - 112], fill=(85, 255, 138))
    d.text((80, H - 148), text, font=font(F_TH_B, 34), fill=(245, 247, 250), anchor='lt')
    if sub:
        spaced(d, (82, H - 100), sub, font(F_EN, 14), (85, 255, 138), 5, anchor_center=False)
    return im


def subtitle(im, text):
    im = im.copy()
    d = ImageDraw.Draw(im)
    f = font(F_TH_R, 30)
    w = d.textlength(text, font=f)
    d.rectangle([W / 2 - w / 2 - 18, H - 132, W / 2 + w / 2 + 18, H - 84], fill=(0, 0, 0))
    d.text((W / 2, H - 108), text, font=f, fill=(255, 236, 170), anchor='mm')
    return im


def grade(im):
    """light cinematic grade + letterbox bars"""
    im = ImageEnhance.Contrast(im).enhance(1.08)
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, W, 54], fill=(0, 0, 0)); d.rectangle([0, H - 54, W, H], fill=(0, 0, 0))
    return im


def render(plan, out, xf=12, loop=False, letterbox=False):
    """plan: list of segments. A segment is (list_of_paths_or_images, per_frame_fn or None)."""
    os.makedirs(out, exist_ok=True)
    for f in glob.glob(out + '/*.jpg'):
        os.remove(f)
    seq = []
    for items, fn in plan:
        seg = []
        for i, it in enumerate(items):
            seg.append((it, fn, i, len(items)))
        seq.append(seg)

    def get(e):
        it, fn, i, n = e
        im = load(it) if isinstance(it, str) else it
        if fn: im = fn(im, i, n)
        return im

    outn = 0

    def put(im):
        nonlocal outn
        if letterbox: im = grade(im)
        im.save(f'{out}/o{outn:05d}.jpg', quality=92); outn += 1

    first_head = None
    for si, seg in enumerate(seq):
        body = seg
        if si > 0 and xf:
            body = seg[xf:]
        tail_n = xf if (si < len(seq) - 1 or loop) else 0
        core = body[: len(body) - tail_n] if tail_n else body
        if si == 0 and loop:
            core = core[xf:] if xf else core  # the loop seam supplies these frames at the end
            first_head = seg[:xf]
        for e in core:
            put(get(e))
        if tail_n:
            nxt = seq[si + 1][:xf] if si < len(seq) - 1 else first_head
            tail = body[len(body) - tail_n:]
            for k in range(xf):
                a, b = get(tail[k]), get(nxt[k])
                put(Image.blend(a, b, (k + 1) / (xf + 1)))
    return outn
