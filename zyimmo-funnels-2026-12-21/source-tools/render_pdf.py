"""Render 'Your Cyprus Business Setup Roadmap' PDFs with Chromium (Playwright).
Usage: python3 render_pdf.py <repo_root> [lang ...]
Writes <repo_root>/assets/docs/zyimmo-cyprus-setup-roadmap-<lang>.pdf
Light Swiss corporate layout: warm white, graphite type, navy and bronze as accents only."""
import base64, importlib, os, sys
from playwright.sync_api import sync_playwright

ROOT = sys.argv[1]
LANGS = sys.argv[2:] or ['en', 'ru', 'de']
FONTS = os.path.join(ROOT, 'assets/fonts')
OUT = os.path.join(ROOT, 'assets/docs')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))


def ff(fam, file, style='normal', rng=''):
    b = base64.b64encode(open(os.path.join(FONTS, file), 'rb').read()).decode()
    return (f"@font-face{{font-family:'{fam}';font-style:{style};font-weight:300 700;"
            f"src:url(data:font/woff2;base64,{b}) format('woff2'){rng}}}")

CYR = ';unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116'
EXT = ';unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1E00-1EFF'
FONTCSS = '\n'.join([
    ff('Cormorant Garamond', 'cormorant-garamond-latin-wght-normal.woff2'),
    ff('Cormorant Garamond', 'cormorant-garamond-latin-ext-wght-normal.woff2', rng=EXT),
    ff('Cormorant Garamond', 'cormorant-garamond-cyrillic-wght-normal.woff2', rng=CYR),
    ff('Inter', 'inter-latin-wght-normal.woff2'),
    ff('Inter', 'inter-latin-ext-wght-normal.woff2', rng=EXT),
    ff('Inter', 'inter-cyrillic-wght-normal.woff2', rng=CYR),
])

CSS = FONTCSS + """
@page{size:A4;margin:15mm 16mm 17mm}
*{box-sizing:border-box}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{margin:0;font:9.1pt/1.5 Inter,sans-serif;color:#3A3F45}
strong{color:#292D32;font-weight:600}
h1,h2,h3{font-family:'Cormorant Garamond',serif;font-weight:500;color:#26384B;margin:0}
.arch{display:block}
/* cover */
.cover{height:265mm;background:#F6F6F3;border:1px solid #E5E5DF;padding:14mm 14mm 12mm;display:flex;flex-direction:column;break-after:page;position:relative}
.brand{display:flex;align-items:center;gap:9px;font:500 13pt/1 'Cormorant Garamond',serif;letter-spacing:.2em;color:#26384B}
.cover .kicker{margin:34mm 0 6mm;display:flex;align-items:center;gap:10px;font:500 8.2pt/1 Inter,sans-serif;letter-spacing:.08em;color:#75664C;text-transform:uppercase}
.cover .kicker::before{content:'';width:30px;height:1px;background:#B29B76}
.cover h1{font-size:38pt;line-height:1.02;max-width:140mm;color:#26384B}
.cover .sub{font-size:11.2pt;line-height:1.55;max-width:140mm;margin:7mm 0 0;color:#3A3F45}
.inside{margin-top:auto;border-top:1px solid #B29B76;padding-top:6mm}
.inside h2{font:600 8.2pt/1 Inter,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#626970;margin-bottom:4mm}
.inside ol{list-style:none;margin:0;padding:0;columns:2;column-gap:10mm}
.inside li{display:flex;gap:8px;padding:1.8mm 0;border-bottom:1px solid #E5E5DF;break-inside:avoid;font-size:9.4pt;color:#292D32}
.inside li b{font:500 11pt/1.2 'Cormorant Garamond',serif;color:#75664C;min-width:6mm}
.cover .note{margin:7mm 0 0;font-size:7.8pt;color:#626970;max-width:150mm}
.cover .big-arch{position:absolute;right:14mm;top:12mm;width:30mm;opacity:.85}
/* running content */
.pg{break-before:page}
.kick{display:flex;align-items:center;gap:10px;font:500 7.8pt/1 Inter,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#75664C;margin:0 0 3mm}
.kick::before{content:'';width:26px;height:1px;background:#B29B76}
h2.t{font-size:21pt;line-height:1.1;margin:0 0 4mm}
p{margin:0 0 2.6mm}
.lead{font-size:10.4pt;line-height:1.55;color:#292D32}
.sec{margin-top:7mm}
.sec-head{display:grid;grid-template-columns:15mm 1fr;gap:2mm;border-top:1px solid #26384B;padding-top:3.2mm;margin-bottom:3mm;break-after:avoid}
.sec-head .n{font:500 19pt/1 'Cormorant Garamond',serif;color:#B29B76}
.sec-head h2{font-size:17.5pt;line-height:1.1}
.sec .lead{margin-left:17mm}
.body{margin-left:17mm}
h3.h{font:600 8.6pt/1.3 Inter,sans-serif;letter-spacing:.04em;text-transform:uppercase;color:#26384B;margin:4.2mm 0 1.8mm;break-after:avoid}
ul.l{list-style:none;margin:0 0 2mm;padding:0}
ul.l li{position:relative;padding:1.3mm 0 1.3mm 4.5mm;border-bottom:1px solid #EDEDE8;break-inside:avoid}
ul.l li::before{content:'';position:absolute;left:0;top:3.2mm;width:2mm;height:1px;background:#B29B76}
.checks{margin:0;padding:0;list-style:none}
.checks li{display:grid;grid-template-columns:5mm 1fr;gap:2.5mm;padding:2mm 0;border-bottom:1px solid #EDEDE8;break-inside:avoid}
.checks .bx{width:3.4mm;height:3.4mm;border:1px solid #26384B;margin-top:.7mm}
.checks strong{display:block;color:#26384B}
.box{background:#F6F6F3;border-left:2px solid #B29B76;padding:3.4mm 4.5mm;margin:4mm 0 1mm;break-inside:avoid}
.box h4{margin:0 0 1.2mm;font:600 8.6pt/1.3 Inter,sans-serif;color:#26384B}
.box p{margin:0}
.note{font-size:8.4pt;color:#626970;margin:2.5mm 0}
table{width:100%;border-collapse:collapse;margin:1mm 0 2mm;font-size:8.7pt}
th{text-align:left;font:600 7.6pt/1.3 Inter,sans-serif;letter-spacing:.05em;text-transform:uppercase;color:#626970;padding:1.6mm 2.5mm 1.6mm 0;border-bottom:1px solid #26384B}
td{vertical-align:top;padding:1.6mm 3mm 1.6mm 0;border-bottom:1px solid #E5E5DF}
tr{break-inside:avoid}
td:first-child{font-weight:600;color:#292D32;width:30%}
table.t3 td:first-child{width:21%}table.t3 td:last-child{width:26%;color:#626970}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:7mm;margin-top:1mm}
.cols h3{font:600 8.6pt/1.3 Inter,sans-serif;letter-spacing:.04em;text-transform:uppercase;color:#26384B;margin:1mm 0 1.6mm}
ol.st{list-style:none;margin:1mm 0 2mm;padding:0;counter-reset:s}
ol.st li{counter-increment:s;display:grid;grid-template-columns:8mm 1fr;gap:2mm;padding:1.8mm 0;border-bottom:1px solid #EDEDE8;break-inside:avoid}
ol.st li::before{content:counter(s,decimal-leading-zero);font:500 12pt/1.1 'Cormorant Garamond',serif;color:#B29B76}
ol.st strong{color:#26384B}
/* page 2 */
.who{display:grid;grid-template-columns:repeat(3,1fr);gap:0;border:1px solid #E5E5DF;margin:3mm 0}
.who>div{padding:4mm 4mm 3mm;border-right:1px solid #E5E5DF;break-inside:avoid}
.who>div:last-child{border-right:0}
.who>div:first-child{background:#F6F6F3}
.who h3{font:600 8.6pt/1.35 Inter,sans-serif;color:#26384B;margin:0 0 2mm;padding-bottom:2mm;border-bottom:1px solid #B29B76}
.who ul{list-style:none;margin:0;padding:0}
.who li{font-size:8.5pt;padding:1.2mm 0;border-bottom:1px solid #EDEDE8}
.who li:last-child{border-bottom:0}
.two{display:grid;grid-template-columns:1.05fr .95fr;gap:9mm}
.glance{list-style:none;margin:2mm 0 0;padding:0;display:grid;grid-template-columns:repeat(6,1fr);border-top:1px solid #26384B}
.glance li{padding:3mm 3mm 0 0;position:relative}
.glance li b{display:block;font:500 15pt/1 'Cormorant Garamond',serif;color:#B29B76;margin-bottom:2mm}
.glance li strong{display:block;font-size:8.8pt;color:#26384B;margin-bottom:1mm}
.glance li span{display:block;font-size:8pt;line-height:1.4;color:#626970}
.glance li::after{content:'';position:absolute;right:2mm;top:5.2mm;width:5mm;height:1px;background:#B29B76}
.glance li:last-child::after{display:none}
.p2{font-size:8.7pt;line-height:1.46}.p2 .lead{font-size:9.8pt}.p2 .who li{font-size:8.1pt;padding:.9mm 0}.p2 .who>div{padding:3.2mm 3.5mm 2.5mm}.p2 .box p{font-size:8.5pt}
.glance{break-inside:avoid}
.keep{break-inside:avoid}p,li{orphans:2;widows:2}
/* end */
.next{border:1px solid #26384B;padding:5mm 6mm;margin-top:6mm;break-inside:avoid;display:grid;grid-template-columns:1.25fr .75fr;gap:7mm}
.next h2{font-size:17pt;margin-bottom:2mm}
.next dl{margin:0}
.next dt{font-size:7.4pt;letter-spacing:.06em;text-transform:uppercase;color:#626970;margin-top:1.4mm}
.next dd{margin:0;font-weight:600;color:#26384B;font-size:9.6pt}
.founder{font-size:8.4pt;color:#626970;margin-top:3mm}
.disc{margin-top:5mm;padding-top:3mm;border-top:1px solid #E5E5DF;font-size:7.5pt;line-height:1.45;color:#626970;break-inside:avoid}
.disc h4{margin:0 0 1mm;font:600 7.6pt/1.3 Inter,sans-serif;letter-spacing:.05em;text-transform:uppercase;color:#3A3F45}
"""

ARCH = ('<svg class="arch" width="{w}" height="{h}" viewBox="0 0 26 32" fill="none" aria-hidden="true">'
        '<path d="M1.5 31.5V13a11.5 11.5 0 0 1 23 0v18.5" stroke="{c}" stroke-width="{s}"/>'
        '<path d="M6 31.5V13.6a7 7 0 0 1 14 0v17.9" stroke="{c}" stroke-width="{s2}" opacity=".55"/>'
        '<path d="M0 31.5h26" stroke="{c}" stroke-width="{s}"/></svg>')


def block(b):
    k = b[0]
    if k == 'h':
        return f'<h3 class="h">{b[1]}</h3>'
    if k == 'p':
        return f'<p>{b[1]}</p>'
    if k == 'note':
        return f'<p class="note">{b[1]}</p>'
    if k == 'list':
        return '<ul class="l">' + ''.join(f'<li>{x}</li>' for x in b[1]) + '</ul>'
    if k == 'checks':
        return '<ul class="checks">' + ''.join(f'<li><span class="bx"></span><div><strong>{t}</strong>{d}</div></li>' for t, d in b[1]) + '</ul>'
    if k == 'steps':
        return '<ol class="st">' + ''.join(f'<li><div><strong>{t}.</strong> {d}</div></li>' for t, d in b[1]) + '</ol>'
    if k == 'box':
        return f'<div class="box"><h4>{b[1]}</h4><p>{b[2]}</p></div>'
    if k == 'table':
        head, rows = b[1], b[2]
        cls = ' class="t3"' if len(head) == 3 else ''
        return (f'<table{cls}><thead><tr>' + ''.join(f'<th>{h}</th>' for h in head) + '</tr></thead><tbody>' +
                ''.join('<tr>' + ''.join(f'<td>{c}</td>' for c in r) + '</tr>' for r in rows) + '</tbody></table>')
    if k == 'cols':
        return '<div class="cols">' + ''.join(
            f'<div><h3>{t}</h3><ul class="l">' + ''.join(f'<li>{x}</li>' for x in items) + '</ul></div>' for t, items in b[1]) + '</div>'
    raise ValueError(k)


def build(C):
    navy = '#26384B'
    h = [f'<!DOCTYPE html><html lang="{C["lang"]}"><head><meta charset="utf-8"><title>{C["doc_title"]}</title><style>{CSS}</style></head><body>']
    # cover
    h.append('<section class="cover">')
    h.append(f'<div class="brand">{ARCH.format(w=20, h=25, c=navy, s=1.4, s2=1.1)}ZY IMMO</div>')
    h.append(f'<div class="big-arch">{ARCH.format(w=113, h=139, c="#B29B76", s=.6, s2=.5)}</div>')
    h.append(f'<p class="kicker">{C["kicker"]}</p><h1>{C["title"]}</h1><p class="sub">{C["sub"]}</p>')
    h.append(f'<div class="inside"><h2>{C["inside_title"]}</h2><ol>' +
             ''.join(f'<li><b>{i+1:02d}</b><span>{t}</span></li>' for i, t in enumerate(C['inside'])) + '</ol>')
    h.append(f'<p class="note">{C["cover_note"]}</p></div></section>')
    # intro page
    h.append(f'<section class="p2"><p class="kick">{C["intro_kicker"]}</p><h2 class="t">{C["intro_title"]}</h2>')
    h.append('<div class="two"><div>' + ''.join(f'<p{" class=\"lead\"" if i == 0 else ""}>{p}</p>' for i, p in enumerate(C['intro'])) + '</div>')
    h.append(f'<div><div class="box" style="margin-top:0"><h4>{C["about_title"]}</h4>' + ''.join(f'<p style="margin-bottom:2mm">{p}</p>' for p in C['about']) + '</div></div></div>')
    h.append(f'<h3 class="h" style="margin-top:6mm">{C["who_title"]}</h3><div class="who">' + ''.join(
        f'<div><h3>{t}</h3><ul>' + ''.join(f'<li>{x}</li>' for x in items) + '</ul></div>' for t, items in C['who']) + '</div>')
    h.append(f'<p class="note">{C["who_note"]}</p>')
    h.append(f'<h3 class="h" style="margin-top:6mm">{C["glance_title"]}</h3><ol class="glance">' + ''.join(
        f'<li><b>{i+1:02d}</b><strong>{t}</strong><span>{d}</span></li>' for i, (t, d) in enumerate(C['glance'])) + '</ol></section>')
    # sections
    for s in C['sections']:
        cls = 'sec pg' if s.get('break', s['n'] in C.get('breaks', ('01',))) else 'sec'
        h.append(f'<section class="{cls}"><div class="keep"><div class="sec-head"><span class="n">{s["n"]}</span><h2>{s["t"]}</h2></div>')
        h.append(f'<p class="lead">{s["lead"]}</p></div><div class="body">' + ''.join(block(b) for b in s['blocks']) + '</div></section>')
    # next + disclaimer
    h.append(f'<div class="next"><div><h2>{C["next_title"]}</h2><p>{C["next_text"]}</p><p class="founder">{C["founder"]}</p></div><dl>' +
             ''.join(f'<dt>{a}</dt><dd>{b}</dd>' for a, b in C['contacts']) + '</dl></div>')
    h.append(f'<div class="disc"><h4>{C["disclaimer_title"]}</h4>{C["disclaimer"]}</div>')
    h.append('</body></html>')
    return ''.join(h)


with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    for lang in LANGS:
        C = importlib.import_module(f'pdf_{lang}').C
        html = build(C)
        open(f'/home/claude/work/roadmap-{lang}.html', 'w').write(html)
        pg = b.new_page()
        pg.set_content(html, wait_until='load')
        pg.evaluate('document.fonts.ready')
        path = os.path.join(OUT, f'zyimmo-cyprus-setup-roadmap-{lang}.pdf')
        pg.pdf(path=path, format='A4', print_background=True, display_header_footer=True,
               header_template='<span></span>',
               footer_template=('<div style="width:100%;font:6.8pt Helvetica,Arial,sans-serif;color:#8E949A;padding:0 16mm;'
                                'display:flex;justify-content:space-between"><span>ZY IMMO Capital Ltd &middot; zyimmo.com &middot; '
                                f'{C["doc_title"]}</span><span>{C["page"]} <span class="pageNumber"></span> / <span class="totalPages"></span></span></div>'),
               margin={'top': '15mm', 'bottom': '17mm', 'left': '16mm', 'right': '16mm'})
        pg.close()
        print(path, os.path.getsize(path))
    b.close()
