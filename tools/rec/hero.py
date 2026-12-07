from comp import *
from PIL import ImageEnhance
g = lambda im, i, n: grade(im)
plan = [(frames('epi0', 0, 150), g), (frames('drv_side', 0, 110), g), (frames('epi1', 0, 150), g), (frames('drv_wide', 60, 130), g), (frames('epi6', 0, 150), g)]
print(render(plan, 'out_hero', xf=12, loop=True))
