"""Build the downloadable game zip from play/ (run from the repo root):  python3 tools/build_zip.py 27
The zip is opened from file://, where fetch() of sfx/*.mp3 is blocked, so the sound files are embedded
as base64 in sfx/sfx_data.js (window.SFX_B64) and loaded before js/sfx.js."""
import base64, glob, json, os, shutil, sys, zipfile

ver = sys.argv[1]
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src, out = os.path.join(root, 'play'), os.path.join(root, f'cyber-detective-v{ver}.zip')
readme = os.path.join(root, 'tools', 'README_download.txt')

data = {os.path.basename(f)[:-4]: base64.b64encode(open(f, 'rb').read()).decode() for f in sorted(glob.glob(os.path.join(src, 'sfx', '*.mp3')))}
sfx_js = 'window.SFX_B64 = ' + json.dumps(data, separators=(',', ':')) + ';\n'
html = open(os.path.join(src, 'index.html'), encoding='utf-8').read()
tag = '<script src="js/sfx.js'
assert html.count(tag) == 1
html = html.replace(tag, '<script src="sfx/sfx_data.js"></script>' + tag)

with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
    for dp, dn, fn in os.walk(src):
        dn.sort()
        for f in sorted(fn):
            p = os.path.join(dp, f); rel = os.path.relpath(p, src)
            if rel.startswith('sfx' + os.sep) or rel == 'index.html':
                continue
            z.write(p, rel)
    z.writestr('index.html', html)
    z.writestr('sfx/sfx_data.js', sfx_js)
    z.write(readme, 'README_อ่านก่อน.txt')
print(out, round(os.path.getsize(out) / 1e6, 1), 'MB', len(data), 'sounds')
