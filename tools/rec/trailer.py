import json, os, subprocess
from PIL import Image, ImageEnhance, ImageDraw
from comp import *

FPS, XF = 24, 10
BLACK = Image.new('RGB', (W, H), (0, 0, 0))


def vid(fn_extra=None, lt=None, dark=1.0, subs=None):
    def f(im, i, n):
        if dark != 1.0: im = ImageEnhance.Brightness(im).enhance(dark)
        im = grade(im)
        if subs and subs[i]: im = subtitle(im, subs[i])
        if lt and 8 <= i < n - 6: im = lower_third(im, *lt)
        return im
    return f


def card_seg(lines, n, bg=None):
    base = card(lines, bg)
    def f(im, i, k):
        a = min(1, i / 10, (k - 1 - i) / 10)
        return Image.blend(BLACK, base, max(0, a))
    return [base] * n, f


# under-bed scene: pick the window from the stranger's first taunt to him walking out
meta = [json.loads(x) for x in json.load(open('bed/meta.json'))]
sub = [m[2] if 'ชายแปลกหน้า' in m[2] or 'ว่างเปล่า' in m[2] else '' for m in meta]
first = next(i for i, s in enumerate(sub) if 'ชายแปลกหน้า' in s)
opened = next(i for i, m in enumerate(meta) if m[0])
bed_a = max(0, first - 30)
bed_b = min(len(meta), opened + 150)
print('bed window', bed_a, bed_b, 'opened at', opened)

plan, marks = [], {}
def add(name, seg):
    marks[name] = len(plan); plan.append(seg)

add('open', card_seg([('CASE FILE 1407', 'mono'), ('ONE NIGHT. ONE HOUSE.', 'en'), ('คืนเดียว ในบ้านของผู้ว่าจ้าง', 'th')], 66))
add('drive', (frames('drv_pov', 0, 96), vid()))
add('side', (frames('drv_side', 0, 92), vid()))
add('wide', (frames('drv_wide', 78, 130), vid()))
add('spy', (frames('spy1', 0, 112), vid(lt=('มีใครบางคนเฝ้ามองอยู่', 'SURVEILLANCE · HOUSE ACROSS THE STREET'))))
add('c1', card_seg([('EVERY HOUSE HAS A SECRET.', 'en')], 56))
add('exit', (frames('exit', 20, 140), vid()))
add('living', (frames('living', 0, 72), vid()))
add('pc', (frames('pc', 0, 100), vid(lt=('สืบจากหลักฐานดิจิทัล', 'CYBER FORENSICS · CCTV · CASE FILES'))))
add('c2', card_seg([('EVERY SECRET HAS A PRICE.', 'en')], 56))
add('c3', card_seg([('แล้วไฟก็ดับ', 'th')], 50))
add('hall', (frames('hall', 0, 150), vid(dark=.82, lt=('เขาอยู่ในบ้าน', 'INTRUDER · UPSTAIRS'))))
add('ward', (frames('ward', 50, 110), vid(dark=.9)))
add('bed', (frames('bed', 13, 132), vid(subs=sub[13:132])))
add('bed2', (frames('bed', 180, 345), vid(subs=sub[180:345])))
add('police', (frames('epi0', 0, 120), vid()))
add('lawn', (frames('epi1', 10, 110), vid()))
add('crane', (frames('epi6', 0, 100), vid()))
add('end', card_seg([('CYBER', 'en_big'), ('DETECTIVE', 'accent'), ('gap', 'gap'), ('EVERY HOUSE HAS A SECRET. EVERY SECRET HAS A PRICE.', 'mono'), ('ดาวน์โหลดฟรี  ·  Windows / macOS / Linux', 'th')], 150))

# start time of every segment after crossfades
starts, t = [], 0
for i, (items, fn) in enumerate(plan):
    starts.append(t)
    t += len(items) - (XF if i < len(plan) - 1 else 0)
dur = t / FPS
st = lambda name: starts[marks[name]] / FPS
print({k: round(st(k), 2) for k in marks}, 'duration', round(dur, 2))

n = render(plan, 'out_trailer', xf=XF)
open_t = st('bed2') + (opened - 180) / FPS
tl = {'duration': dur,
      'music': [[0, st('c3')], [st('police'), dur]],
      'dark': [[st('c3'), st('police')]],
      'impacts': [st('c1') + .15, st('c2') + .15, st('c3') + .1, st('end') + .2],
      'risers': [[st('c2') - 3.0, st('c2') + .1]],
      'heart': [st('hall') + .5, open_t - .3],
      'stings': [open_t]}
json.dump(tl, open('timeline.json', 'w'))
json.dump({k: round(st(k), 2) for k in marks}, open('marks.json', 'w'))
subprocess.run(['python3', 'make_audio.py', 'timeline.json', 'trailer.wav'], check=True)
