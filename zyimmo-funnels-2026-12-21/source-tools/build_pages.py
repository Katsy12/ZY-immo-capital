"""Build the two funnel landing pages for EN/RU/DE from each language's existing page shell.
Usage: python3 build_pages.py <repo_root> [lang ...]"""
import html, importlib, json, os, re, sys

ROOT = sys.argv[1]
LANGS = sys.argv[2:] or ['en', 'ru', 'de']
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
VER = 'f2p1'          # cache-busting version for pages that need the new CSS/JS
SITE = 'https://zyimmo.com'

ARROW = '<svg class="i-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 12h15M13 6l6 6-6 6"/></svg>'
CHECK = '<svg class="i-check" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m5 12.5 4.2 4.2L19 7"/></svg>'
PLUS = '<svg class="i-plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 4v16"/><path d="M4 12h16"/></svg>'
CHEV = '<svg class="i-chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg>'
MAIL = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3.5 6 8.5 7 8.5-7"/></svg>'
TG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M21 4 3 11l6 2.2L18 7l-7 7.6.4 5.4 3.2-3.8L19 20z"/></svg>'
ICON_SUPPORT = '<svg class="icon" width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 42h36"/><path d="M9 42V19L24 9l15 10v23"/><path d="M8 19h32"/><path d="M15 23v15M21 23v15M27 23v15M33 23v15"/><path d="M12 38h24"/></svg>'
LOCALE = {'en': 'en_GB', 'ru': 'ru_RU', 'de': 'de_DE'}


def attr(s):
    return html.escape(s, quote=True).replace('\n', '&#10;')


def strip_tags(s):
    return html.unescape(re.sub(r'<[^>]+>', '', s))


def shell(lang, slug, title, desc, crumb_name, faq):
    src = open(os.path.join(ROOT, lang, 'consultation', 'index.html'), encoding='utf-8').read()
    head_end = src.find('<link rel="stylesheet"')
    head = src[:head_end]
    url = f'{SITE}/{lang}/{slug}/'
    head = re.sub(r'<title>.*?</title>', f'<title>{html.escape(title)}</title>', head, flags=re.S)
    head = re.sub(r'(<meta name="description" content=")[^"]*', lambda m: m.group(1) + attr(desc), head)
    head = re.sub(r'(<meta property="og:title" content=")[^"]*', lambda m: m.group(1) + attr(title), head)
    head = re.sub(r'(<meta property="og:description" content=")[^"]*', lambda m: m.group(1) + attr(desc), head)
    head = head.replace('/consultation/', f'/{slug}/')
    head += f'<link rel="stylesheet" href="/assets/css/site.css?v={VER}">\n'
    home = {'en': 'Home', 'ru': 'Главная', 'de': 'Startseite'}[lang]
    crumbs = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": home, "item": f'{SITE}/{lang}/'},
        {"@type": "ListItem", "position": 2, "name": crumb_name, "item": url}]}
    faqld = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
        {"@type": "Question", "name": strip_tags(q), "acceptedAnswer": {"@type": "Answer", "text": strip_tags(a)}} for q, a in faq]}
    head += '<script type="application/ld+json">' + json.dumps(crumbs, ensure_ascii=False) + '</script>\n'
    head += '<script type="application/ld+json">' + json.dumps(faqld, ensure_ascii=False) + '</script>\n</head>\n'
    body_start = src.find('<body')
    header = src[body_start:src.find('<main')]
    header = re.sub(r'<body[^>]*>', '<body class="page-funnel">', header)
    header = re.sub(r'href="/(en|ru|de)/consultation/" hreflang=', lambda m: f'href="/{m.group(1)}/{slug}/" hreflang=', header)
    footer = src[src.find('</main>'):]
    footer = re.sub(r'href="/(en|ru|de)/consultation/" hreflang=', lambda m: f'href="/{m.group(1)}/{slug}/" hreflang=', footer)
    footer = re.sub(r'site\.js\?v=[a-z0-9]+', f'site.js?v={VER}', footer)
    return head, header, footer


def hidden(form, lang, slug, subject, auto):
    return (f'<div class="form-summary" role="alert" tabindex="-1" hidden></div>\n'
            f'<div class="hp" aria-hidden="true"><label>Website <input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>\n'
            f'<input type="hidden" name="form" value="{form}"><input type="hidden" name="lang" value="{lang}">'
            f'<input type="hidden" name="page" value="{SITE}/{lang}/{slug}/">'
            f'<input type="hidden" name="_subject" value="{attr(subject)}"><input type="hidden" name="_autoresponse" value="{attr(auto)}">\n')


def field(fid, name, label, C, req=True, typ='text', ac=None, hint=None, full=False):
    rq = ' <span class="req" aria-hidden="true">*</span>' if req else f' <span class="opt">{C["optional"]}</span>'
    desc = (f'{fid}-hint ' if hint else '') + f'{fid}-err'
    h = f'<p class="hint" id="{fid}-hint">{hint}</p>' if hint else ''
    return (f'<div class="field{" full" if full else ""}"><label for="{fid}">{label}{rq}</label>'
            f'<input id="{fid}" name="{name}" type="{typ}"{" required" if req else ""}{f" autocomplete=\"{ac}\"" if ac else ""} aria-describedby="{desc}">'
            f'{h}<p class="err" id="{fid}-err"></p></div>\n')


def consent(fid, C, marketing=True):
    s = (f'<div class="field full consent"><label class="check"><input type="checkbox" name="consent" value="yes" required aria-describedby="{fid}-consent-err">'
         f'<span>{C["consent"]} <span class="req" aria-hidden="true">*</span></span></label><p class="err" id="{fid}-consent-err"></p></div>\n')
    if marketing:
        s += (f'<div class="field full consent"><label class="check"><input type="checkbox" name="marketing" value="yes">'
              f'<span>{C["marketing"]} <span class="opt">{C["optional"]}</span></span></label></div>\n')
    return s


def submit(label, note):
    return (f'<div class="form-actions"><button class="btn btn-primary btn-submit" type="submit"><span class="btn-label">{label}</span>{ARROW}</button>'
            f'<p class="form-note">{note}</p></div>\n')


def faq_block(C, items):
    out = (f'<section class="section bg-white" aria-labelledby="faq-title">\n<div class="container faq-grid">\n<div class="faq-head">\n'
           f'<h2 id="faq-title">{C["faq_title"]}</h2>\n<p>{C["faq_more"]}</p>\n</div>\n<div class="faq">')
    for q, a in items:
        out += f'<details class="faq-item">\n<summary><span>{q}</span>{PLUS}</summary>\n<div class="faq-a"><p>{a}</p></div>\n</details>'
    return out + '</div>\n</div>\n</section>\n'


def roles(C):
    cls = ['role role-us', 'role role-legal', 'role role-third']
    out = (f'<section class="section roles-sec" id="how-we-work" aria-labelledby="roles-title">\n<div class="container">\n'
           f'<div class="section-head"><h2 id="roles-title">{C["roles_title"]}</h2><p>{C["roles_lead"]}</p></div>\n<div class="roles">\n')
    for i, (t, items) in enumerate(C['roles']):
        out += f'<div class="{cls[i]} reveal"><p class="role-n">{i+1}</p><h3>{t}</h3><ul>' + ''.join(f'<li>{x}</li>' for x in items) + '</ul></div>\n'
    return out + '</div>\n</div>\n</section>\n'


def checks(items):
    return '<ul class="checks">' + ''.join(f'<li>{CHECK}<span>{x}</span></li>' for x in items) + '</ul>'


def fit(F, sid):
    return (f'<section class="section bg-white" aria-labelledby="{sid}">\n<div class="container">\n'
            f'<div class="section-head"><h2 id="{sid}">{F["fit_h"]}</h2><p>{F["fit_p"]}</p></div>\n<div class="fit">\n'
            f'<div class="reveal"><h3>{F["fit_yes_h"]}</h3>{checks(F["fit_yes"])}</div>\n'
            f'<div class="reveal"><h3>{F["fit_no_h"]}</h3>{checks(F["fit_no"])}</div>\n</div></div></section>\n')


def final(h, p, b1, href1, b2=None, href2=None):
    btns = f'<a class="btn btn-light" href="{href1}">{b1}{ARROW}</a>'
    if b2:
        btns += f'<a class="btn btn-ghost-light" href="{href2}">{b2}</a>'
    return (f'<section class="final">\n<div class="container final-inner reveal">\n<h2>{h}</h2>\n<p>{p}</p>\n'
            f'<div class="btn-row final-btns">{btns}</div>\n</div>\n</section>\n')


def page_f1(lang, M):
    C, F = M.COMMON, M.F1
    slug = F['slug']
    cover = f'/assets/img/roadmap-cover-{lang}'
    pic = (f'<picture><source srcset="{cover}.webp" type="image/webp"><img src="{cover}.jpg" width="420" height="594" alt="{attr(F["cover_alt"])}" loading="{{load}}" decoding="async"></picture>')
    m = ['<main id="main" tabindex="-1">\n']
    m.append(f'<section class="page-hero zf-hero">\n<div class="container">\n<nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="/{lang}/">{C["home"]}</a></li><li><span aria-current="page">{F["crumb"]}</span></li></ol></nav>\n'
             f'<div class="page-hero-grid zf-hero-grid">\n<div>\n<p class="kicker">{F["kicker"]}</p>\n<h1>{F["h1"]}</h1>\n<p class="page-lead">{F["lead"]}</p>\n'
             f'<div class="btn-row"><a class="btn btn-primary" href="#roadmap">{F["cta"]}{ARROW}</a><a class="btn btn-ghost" href="/{lang}/cyprus-company-support/">{F["cta2"]}</a></div>\n'
             f'<p class="fee-line">{F["meta"]}</p>\n</div>\n<figure class="zf-cover">{pic.format(load="eager")}</figure>\n</div>\n</div>\n</section>\n')
    m.append(f'<section class="section intro" aria-labelledby="intro-title"><div class="container intro-grid"><h2 id="intro-title" class="reveal">{F["intro_h"]}</h2>'
             f'<div class="intro-text reveal">' + ''.join(f'<p>{p}</p>' for p in F['intro']) + '</div></div></section>\n')
    m.append(f'<section class="section bg-ivory" aria-labelledby="inside-title"><div class="container">\n<div class="section-head"><h2 id="inside-title">{F["inside_h"]}</h2><p>{F["inside_p"]}</p></div>\n'
             '<ol class="steps zf-steps">' + ''.join(f'<li class="reveal"><span class="step-n">{i+1:02d}</span><h3>{t}</h3><p>{d}</p></li>' for i, (t, d) in enumerate(F['inside'])) +
             f'<li class="reveal zf-steps-cta"><a class="btn btn-primary" href="#roadmap">{F["cta"]}{ARROW}</a></li></ol>\n</div></section>\n')
    # form
    sit = ''.join(f'<label class="chip"><input type="radio" name="situation" value="{v}"><span>{t}</span></label>' for v, t in F['situations'])
    opts = f'<option value="">{C["choose"]}</option>' + ''.join(f'<option value="{v}">{t}</option>' for v, t in F['support_opts'])
    form = (f'<form class="form" id="rm" data-form="roadmap" data-download="/assets/docs/zyimmo-cyprus-setup-roadmap-{lang}.pdf" '
            f'data-success-title="{attr(F["ok_title"])}" data-success-text="{attr(F["ok_text"])}" data-download-label="{attr(F["ok_btn"])}" novalidate>\n'
            + hidden('roadmap', lang, slug, F['subject'], F['autoresponse']) + '<div class="form-grid">\n'
            + field('rm-name', 'name', F['f_name'], C, ac='name')
            + field('rm-email', 'email', F['f_email'], C, typ='email', ac='email')
            + field('rm-country', 'country', F['f_country'], C, ac='country-name', full=True)
            + f'<fieldset class="field full choice" data-required aria-describedby="rm-sit-err"><legend>{F["f_situation"]} <span class="req" aria-hidden="true">*</span></legend><div class="choices">{sit}</div><p class="err" id="rm-sit-err"></p></fieldset>\n'
            + f'<div class="field full"><label for="rm-support">{F["f_support"]} <span class="opt">{C["optional"]}</span></label><div class="select"><select id="rm-support" name="support" aria-describedby="rm-support-err">{opts}</select>{CHEV}</div><p class="err" id="rm-support-err"></p></div>\n'
            + consent('rm', C) + '</div>\n' + submit(F['cta'], C['required_note'])
            + f'<p class="form-note zf-privacy">{F["privacy_note"]}</p>\n</form>\n<div class="form-result" tabindex="-1" hidden></div>')
    m.append(f'<section class="section bg-white form-sec" id="roadmap" aria-labelledby="rm-title"><div class="container form-layout">\n'
             f'<div class="form-intro"><p class="kicker">{F["form_kicker"]}</p><h2 id="rm-title">{F["form_h"]}</h2><p class="lead">{F["form_p"]}</p>'
             f'{checks(F["form_points"])}<figure class="zf-cover zf-cover-sm">{pic.format(load="eager")}</figure></div>\n'
             f'<div class="form-card"><h3 class="form-title">{F["form_title"]}</h3>{form}</div>\n</div></section>\n')
    m.append(fit(F, 'fit-title'))
    m.append(roles(C))
    m.append(f'<section class="section-tight bg-ivory"><div class="container"><div class="zf-cross reveal"><div><h2>{F["cross_h"]}</h2><p>{F["cross_p"]}</p></div>'
             f'<a class="btn btn-primary" href="/{lang}/cyprus-company-support/">{F["cross_cta"]}{ARROW}</a></div></div></section>\n')
    m.append(faq_block(C, F['faq']))
    m.append(final(F['final_h'], F['final_p'], F['cta'], '#roadmap', F['final_cta2'], f'/{lang}/consultation/'))
    head, header, footer = shell(lang, slug, F['title'], F['desc'], F['crumb'], F['faq'])
    return head + header + ''.join(m) + footer


def page_f2(lang, M):
    C, F = M.COMMON, M.F2
    slug = F['slug']
    m = ['<main id="main" tabindex="-1">\n']
    m.append(f'<section class="page-hero">\n<div class="container">\n<nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="/{lang}/">{C["home"]}</a></li><li><span aria-current="page">{F["crumb"]}</span></li></ol></nav>\n'
             f'<div class="page-hero-grid">\n<div>\n<p class="kicker">{F["kicker"]}</p>\n<h1>{F["h1"]}</h1>\n<p class="page-lead">{F["lead"]}</p>\n'
             f'<div class="btn-row"><a class="btn btn-primary" href="#assessment">{F["cta"]}{ARROW}</a><a class="btn btn-ghost" href="#how">{F["cta2"]}</a></div>\n'
             f'<p class="fee-line">{F["meta"]}</p>\n</div>\n<div class="page-hero-icon" aria-hidden="true">{ICON_SUPPORT}</div>\n</div>\n</div>\n</section>\n')
    m.append(f'<section class="section intro" aria-labelledby="intro-title"><div class="container intro-grid"><h2 id="intro-title" class="reveal">{F["intro_h"]}</h2>'
             f'<div class="intro-text reveal">' + ''.join(f'<p>{p}</p>' for p in F['intro']) + '</div></div></section>\n')
    m.append(f'<section class="section bg-ivory" aria-labelledby="svc-title"><div class="container">\n<div class="section-head"><h2 id="svc-title">{F["svc_h"]}</h2><p>{F["svc_p"]}</p></div>\n'
             '<ol class="zf-list">' + ''.join(f'<li class="reveal"><span class="zf-n">{i+1:02d}</span><div><h3>{t}</h3><p>{d}</p></div></li>' for i, (t, d) in enumerate(F['svc'])) + '</ol>\n</div></section>\n')
    m.append(fit(F, 'fit-title'))
    m.append(roles(C).replace('id="how-we-work"', 'id="how-we-work"'))
    m.append(f'<section class="section bg-white" id="how" aria-labelledby="how-title"><div class="container">\n<div class="section-head"><h2 id="how-title">{F["how_h"]}</h2><p>{F["how_p"]}</p></div>\n'
             '<ol class="steps steps-5">' + ''.join(f'<li class="reveal"><span class="step-n">{i+1:02d}</span><h3>{t}</h3><p>{d}</p></li>' for i, (t, d) in enumerate(F['steps'])) + '</ol>\n</div></section>\n')
    reg = ''.join(f'<label class="chip"><input type="radio" name="registered_in_cyprus" value="{v}"><span>{t}</span></label>' for v, t in (('yes', F['yes']), ('no', F['no'])))
    sup = ''.join(f'<label class="check"><input type="checkbox" name="support_needed" value="{attr(t)}"><span>{t}</span></label>' for t in F['support_opts'])
    form = (f'<form class="form" id="cs" data-form="company-support" data-success-title="{attr(F["ok_title"])}" data-success-text="{attr(F["ok_text"])}" novalidate>\n'
            + hidden('company-support', lang, slug, F['subject'], F['autoresponse']) + '<div class="form-grid">\n'
            + field('cs-name', 'name', F['f_name'], C, ac='name')
            + field('cs-email', 'email', F['f_email'], C, typ='email', ac='email')
            + field('cs-company', 'company', F['f_company'], C, req=False, ac='organization')
            + field('cs-country', 'country_of_incorporation', F['f_country'], C, ac='country-name', hint=F['f_country_hint'])
            + f'<fieldset class="field full choice" data-required aria-describedby="cs-reg-hint cs-reg-err"><legend>{F["f_registered"]} <span class="req" aria-hidden="true">*</span></legend><div class="choices">{reg}</div><p class="hint" id="cs-reg-hint">{F["f_registered_hint"]}</p><p class="err" id="cs-reg-err"></p></fieldset>\n'
            + f'<fieldset class="field full choice" data-required aria-describedby="cs-sup-hint cs-sup-err"><legend>{F["f_support"]} <span class="req" aria-hidden="true">*</span></legend><p class="hint" id="cs-sup-hint">{F["f_support_hint"]}</p><div class="zf-checks">{sup}</div><p class="err" id="cs-sup-err"></p></fieldset>\n'
            + f'<div class="field full"><label for="cs-message">{F["f_message"]} <span class="opt">{C["optional"]}</span></label><textarea id="cs-message" name="message" rows="5" maxlength="3000" aria-describedby="cs-message-hint cs-message-err"></textarea><p class="hint" id="cs-message-hint">{F["f_message_hint"]}</p><p class="err" id="cs-message-err"></p></div>\n'
            + consent('cs', C, marketing=False) + '</div>\n'
            + f'<div class="form-fee"><p>{F["fee_note"]}</p></div>\n'
            + submit(F['cta'], C['required_note']) + '</form>\n<div class="form-result" tabindex="-1" hidden></div>')
    m.append(f'<section class="section bg-ivory form-sec" id="assessment" aria-labelledby="cs-title"><div class="container contact-grid">\n'
             f'<div><div class="form-card"><h2 class="form-title" id="cs-title">{F["form_title"]}</h2>{form}</div></div>\n'
             f'<aside class="contact-aside">\n<h2 class="h-small">{F["next_h"]}</h2>\n<div class="next"><ol>' + ''.join(f'<li>{x}</li>' for x in F['next']) + '</ol></div>\n'
             f'<h2 class="h-small">{C["write_title"]}</h2>\n<ul class="direct"><li>{MAIL}<div><span class="dl">{C["email_label"]}</span><a href="mailto:info@zyimmo.com">info@zyimmo.com</a></div></li>'
             f'<li>{TG}<div><span class="dl">{C["tg_label"]}</span><a href="https://t.me/inna_zyimmo" rel="noopener">@inna_zyimmo</a></div></li></ul>\n'
             f'<p class="small muted">{F["aside_note"]}</p>\n</aside>\n</div></section>\n')
    m.append(faq_block(C, F['faq']))
    m.append(final(F['final_h'], F['final_p'], F['cta'], '#assessment'))
    head, header, footer = shell(lang, slug, F['title'], F['desc'], F['crumb'], F['faq'])
    return head + header + ''.join(m) + footer


if __name__ == '__main__':
  for lang in LANGS:
    M = importlib.import_module(f'pages_{lang}')
    for slug, fn in (('cyprus-company-setup', page_f1), ('cyprus-company-support', page_f2)):
        d = os.path.join(ROOT, lang, slug)
        os.makedirs(d, exist_ok=True)
        open(os.path.join(d, 'index.html'), 'w', encoding='utf-8').write(fn(lang, M))
        print('wrote', os.path.join(lang, slug, 'index.html'))
