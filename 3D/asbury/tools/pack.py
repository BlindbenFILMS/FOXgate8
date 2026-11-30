# Packs a private playable preview of the Asbury page: the map itself + a handful of the games, in one clean folder (no path starts with "_").
import json, os, re, shutil, sys, urllib.request, urllib.parse
REPO = '/home/claude/ap/repo'; CACHE = '/home/claude/ap/cache'; OUT = '/home/claude/ap/preview'; D3 = REPO + '/3D'
GAMES = { 'volleyball': 'Volleyball.dc.html', 'frisbee': 'Frisbee.dc.html', 'bowling': 'minigames/meru/tenpin.html', 'whack-a-mole': 'Whack-a-Mole.dc.html', 'pizza': 'minigames/13-foxy-pies/index.html', 'pinball': 'pinball.dc.html', 'diner': 'minigames/20-breakfast-all-day-diner/index.html' }
shutil.rmtree(OUT, ignore_errors=True); os.makedirs(OUT)
def src(path):
    for root in (REPO, CACHE):
        f = os.path.join(root, path)
        if os.path.isfile(f): return f
    return None
def clean(path): return '/'.join(('dsys' if seg == '_ds' else seg[1:] if seg.startswith('_') else seg) for seg in path.split('/'))
TEXT = ('.html', '.js', '.css', '.json')
n = 0
# ---- the games, under games/ with their own paths kept
files = set()
for gid, page in GAMES.items():
    lst = json.load(open(CACHE + '/_list_' + re.sub(r'[^A-Za-z0-9]+', '_', page) + '.json'))
    files.update(lst)
for path in sorted(files):
    f = src(path)
    if not f: print('MISSING', path); continue
    dst = os.path.join(OUT, 'games', clean(path)); os.makedirs(os.path.dirname(dst), exist_ok=True)
    if path.endswith(TEXT):
        s = open(f, encoding='utf-8', errors='surrogateescape').read()
        s = s.replace('_ds/', 'dsys/').replace('_ds_bundle.js', 'ds_bundle.js').replace('_ds_manifest.json', 'ds_manifest.json')
        open(dst, 'w', encoding='utf-8', errors='surrogateescape').write(s)
    else: shutil.copyfile(f, dst)
    n += 1
print('game files', n)
# ---- the map
for f in sorted(os.listdir(D3 + '/asbury')):
    if not f.endswith('.js'): continue
    s = open(D3 + '/asbury/' + f).read().replace("from 'three'", "from '../vendor/three/three.module.js'")
    os.makedirs(OUT + '/asbury', exist_ok=True); open(OUT + '/asbury/' + f, 'w').write(s); n += 1
os.makedirs(OUT + '/vendor/three/addons'); shutil.copyfile(D3 + '/vendor/three/three.module.js', OUT + '/vendor/three/three.module.js')
shutil.copyfile(D3 + '/vendor/three/addons/BufferGeometryUtils.js', OUT + '/vendor/three/addons/BufferGeometryUtils.js'); n += 2
shutil.copytree(D3 + '/vendor/fonts', OUT + '/vendor/fonts'); n += len(os.listdir(OUT + '/vendor/fonts'))
os.makedirs(OUT + '/gallery/img')
for f in ('wix_walk_through_fear.webp', 'bcp_logo_white.webp'): shutil.copyfile(D3 + '/gallery/img/' + f, OUT + '/gallery/img/' + f); n += 1
# ---- the page: content only (the host wraps it), no import map, the preview switch for games
h = open(D3 + '/asbury.html').read()
style = re.search(r'<style>.*?</style>', h, re.S).group(0); bodyc = re.search(r'<body class="intro">(.*)</body>', h, re.S).group(1)
page = '<title>Asbury Park Walk</title>\n<meta name="viewport" content="width=device-width,initial-scale=1,minimum-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">\n<link rel="stylesheet" href="vendor/fonts/archivo.css">\n' + style + '\n' + bodyc.replace('<script type="module" src="asbury/main.js"></script>', '<script>document.body.classList.add("intro"); window.ASBURY_PREVIEW = { base: "games/", has: ' + json.dumps(list(GAMES)) + ' };</script>\n<script type="module" src="asbury/main.js"></script>')
assert 'asbury/main.js' in page
open(OUT + '/index.html', 'w').write(page); n += 1
bad = [os.path.join(r, x) for r, d, fs in os.walk(OUT) for x in fs + d if x.startswith('_')]
tot = sum(os.path.getsize(os.path.join(r, x)) for r, d, fs in os.walk(OUT) for x in fs)
print('files', sum(len(fs) for r, d, fs in os.walk(OUT)), 'bytes', tot, 'underscore paths', bad)
