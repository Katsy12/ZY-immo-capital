"""Insert two-path entry and cross-link bands into existing pages; bump asset versions on touched pages.
Usage: python3 patch_site.py <repo_root>"""
import importlib, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build_pages import ARROW, VER

ROOT = sys.argv[1]
MARK = 'data-zf="1"'


def paths_section(H, sid):
    cards = ''.join(
        f'<article class="zf-path reveal"><p class="kicker">{k}</p><h3>{h}</h3><p>{p}</p><p class="zf-meta">{meta}</p>'
        f'<a class="btn btn-primary" href="{href}">{cta}{ARROW}</a></article>'
        for k, h, p, meta, cta, href in H['cards'])
    return (f'<section class="section bg-ivory" id="{sid}" aria-labelledby="{sid}-title" {MARK}><div class="container">'
            f'<div class="section-head"><h2 id="{sid}-title">{H["h"]}</h2><p>{H["p"]}</p></div>'
            f'<div class="zf-paths">{cards}</div></div></section>\n')


def band(b):
    h, p, cta, href = b
    return (f'<section class="section-tight bg-ivory" {MARK}><div class="container"><div class="zf-cross reveal"><div><h2>{h}</h2><p>{p}</p></div>'
            f'<a class="btn btn-primary" href="{href}">{cta}{ARROW}</a></div></div></section>\n')


def bump(s):
    s = re.sub(r'site\.css\?v=[a-z0-9]+', f'site.css?v={VER}', s)
    return re.sub(r'site\.js\?v=[a-z0-9]+', f'site.js?v={VER}', s)


def patch(path, before, block):
    p = os.path.join(ROOT, path)
    s = open(p, encoding='utf-8').read()
    if MARK in s:
        print('skip (already patched)', path); return
    i = s.find(before)
    assert i > 0, (path, before)
    s = s[:i] + block + s[i:]
    open(p, 'w', encoding='utf-8').write(bump(s))
    print('patched', path)


for lang in ['en', 'ru', 'de']:
    M = importlib.import_module(f'pages_{lang}')
    patch(f'{lang}/index.html', '<section class="section intro"', paths_section(M.HOME, 'start'))
    patch(f'{lang}/services/index.html', '<section class="final">', paths_section(M.HOME, 'start'))
    patch(f'{lang}/services/company-formation/index.html', '<section class="final">', band(M.BANDS['setup']))
    patch(f'{lang}/services/corporate-services/index.html', '<section class="final">', band(M.BANDS['support']))
