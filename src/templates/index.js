/* Page templates. Content comes from src/content/<lang>.js; nothing here is language-specific. */
const I = require('./icons');

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = (s) => String(s ?? '').replace(/<[^>]+>/g, '');
const svcSlugs = (c) => Object.keys(c.services);

/* ---------- small components ---------- */

function btn(href, label, cls = 'btn-primary', arrow = true) {
  return `<a class="btn ${cls}" href="${href}">${label}${arrow ? I.ui.arrow : ''}</a>`;
}

function langSwitch(ctx, cls = '') {
  const items = ctx.cfg.languages.map((l) => {
    const cur = l === ctx.lang;
    const target = (ctx.langs || ctx.cfg.languages).includes(l) ? ctx.path : '';
    return `<li><a href="${ctx.url(l, target)}" hreflang="${l}" lang="${l}" data-lang="${l}" title="${esc(ctx.all[l].name)}"${cur ? ' aria-current="true"' : ''}><span class="visually-hidden">${esc(ctx.all[l].name)} </span><span aria-hidden="true">${ctx.all[l].short}</span></a></li>`;
  }).join('');
  return `<nav class="lang ${cls}" aria-label="${esc(ctx.c.ui.language)}"><ul>${items}</ul></nav>`;
}

function breadcrumbs(ctx, trail) {
  const u = ctx.c.ui;
  const all = [{ name: u.home, path: '' }, ...trail];
  const li = all.map((b, i) => i === all.length - 1
    ? `<li><span aria-current="page">${b.name}</span></li>`
    : `<li><a href="${ctx.url(ctx.lang, b.path)}">${b.name}</a></li>`).join('');
  ctx.jsonld.push({
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: all.map((b, i) => ({ '@type': 'ListItem', position: i + 1, name: strip(b.name), item: ctx.abs(ctx.lang, b.path) })),
  });
  return `<nav class="crumbs" aria-label="${esc(u.breadcrumb)}"><ol>${li}</ol></nav>`;
}

function pageHero(ctx, { trail, title, lead, icon, actions = '', kicker = '' }) {
  return `<section class="page-hero">
<div class="container">
${breadcrumbs(ctx, trail)}
<div class="page-hero-grid">
<div>
${kicker ? `<p class="kicker">${kicker}</p>` : ''}
<h1>${title}</h1>
${lead ? `<p class="page-lead">${lead}</p>` : ''}
${actions ? `<div class="btn-row">${actions}</div>` : ''}
</div>
${icon ? `<div class="page-hero-icon" aria-hidden="true">${icon}</div>` : `<div class="page-hero-arch" aria-hidden="true">${I.bgArch}</div>`}
</div>
</div>
</section>`;
}

function serviceCard(ctx, slug, s) {
  return `<article class="card reveal">
<div class="card-ic">${I.service[s.icon]}</div>
<h3><a class="card-link" href="${ctx.url(ctx.lang, `services/${slug}/`)}">${s.card.title}</a></h3>
<p>${s.card.text}</p>
<span class="more" aria-hidden="true">${ctx.c.ui.learnMore}${I.ui.arrow}</span>
</article>`;
}

function faqBlock(ctx, items, title, cls = 'bg-ivory') {
  const u = ctx.c.ui;
  ctx.jsonld.push({
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: strip(f.q), acceptedAnswer: { '@type': 'Answer', text: strip(f.a) } })),
  });
  const list = items.map((f) => `<details class="faq-item">
<summary><span>${f.q}</span>${I.ui.plus}</summary>
<div class="faq-a"><p>${f.a}</p></div>
</details>`).join('');
  return `<section class="section ${cls}" aria-labelledby="faq-title">
<div class="container faq-grid">
<div class="faq-head">
<h2 id="faq-title">${title}</h2>
<p>${u.faqMore} <a class="link" href="${ctx.url(ctx.lang, 'contact/')}">${u.faqMoreLink}</a></p>
</div>
<div class="faq">${list}</div>
</div>
</section>`;
}

function finalCta(ctx) {
  const h = ctx.c.home.final;
  return `<section class="final">
<div class="container final-inner reveal">
<h2>${h.title}</h2>
<p>${h.text}</p>
<div class="btn-row final-btns">${btn(ctx.url(ctx.lang, 'contact/'), ctx.c.ui.ctaPrimary, 'btn-light')}${ctx.cfg.contact.calendly ? `<a class="btn btn-ghost-light" href="${esc(ctx.cfg.contact.calendly)}" target="_blank" rel="noopener">${ctx.c.ui.bookCall}</a>` : ''}</div>
</div>
</section>`;
}

function steps(items) {
  return `<ol class="steps">${items.map((s, i) => `<li class="reveal"><span class="step-n">${s.n || String(i + 1).padStart(2, '0')}</span><h3>${s.t}</h3><p>${s.d}</p></li>`).join('')}</ol>`;
}

function rolesSection(ctx, roles) {
  const u = ctx.c.ui;
  const col = (n, title, items, cls) => `<div class="role ${cls} reveal"><p class="role-n">${n}</p><h3>${title}</h3><ul>${items.map((x) => `<li>${x}</li>`).join('')}</ul></div>`;
  return `<section class="section roles-sec" aria-labelledby="roles-title">
<div class="container">
<div class="section-head"><h2 id="roles-title">${u.rolesTitle}</h2><p>${u.rolesLead}</p></div>
<div class="roles">
${col('1', u.rolesUs, roles.us, 'role-us')}
${col('2', u.rolesLegal, roles.legal, 'role-legal')}
${col('3', u.rolesThird, roles.third, 'role-third')}
</div>
</div>
</section>`;
}

function noteBox(ctx, text, strong = false) {
  return `<aside class="note${strong ? ' note-strong' : ''}" role="note"><p class="note-label">${ctx.c.ui.noteLabel}</p><p>${text}</p></aside>`;
}


function bookBlock(ctx, cls = 'btn-ghost') {
  const link = ctx.cfg.contact.calendly; if (!link) return '';
  return `<div class="book">${`<a class="btn ${cls}" href="${esc(link)}" target="_blank" rel="noopener">${ctx.c.ui.bookCall}${I.ui.arrow}</a>`}<p class="book-note">${ctx.c.ui.bookNote}</p></div>`;
}

/* ---------- forms ---------- */

function field(f, { name, label, type = 'text', req = false, auto = '', full = false, hint = '', attrs = '' }) {
  const id = `${f.id}-${name}`;
  const opt = req ? ' <span class="req" aria-hidden="true">*</span>' : ` <span class="opt">(${f.u.optional})</span>`;
  const desc = `${hint ? `${id}-hint ` : ''}${id}-err`;
  const control = type === 'textarea'
    ? `<textarea id="${id}" name="${name}" rows="5" ${req ? 'required' : ''} aria-describedby="${desc}" ${attrs}></textarea>`
    : `<input id="${id}" name="${name}" type="${type}" ${req ? 'required' : ''} ${auto ? `autocomplete="${auto}"` : ''} aria-describedby="${desc}" ${attrs}>`;
  return `<div class="field${full ? ' full' : ''}"><label for="${id}">${label}${opt}</label>${control}${hint ? `<p class="hint" id="${id}-hint">${hint}</p>` : ''}<p class="err" id="${id}-err"></p></div>`;
}

function select(f, { name, label, options, req = true, value = '', placeholder = '' }) {
  const id = `${f.id}-${name}`;
  const opts = (placeholder ? `<option value="">${placeholder}</option>` : '') + options.map(([v, t]) => `<option value="${v}"${v === value ? ' selected' : ''}>${t}</option>`).join('');
  return `<div class="field"><label for="${id}">${label}${req ? ' <span class="req" aria-hidden="true">*</span>' : ''}</label><div class="select"><select id="${id}" name="${name}" ${req ? 'required' : ''} aria-describedby="${id}-err">${opts}</select>${I.ui.chevron}</div><p class="err" id="${id}-err"></p></div>`;
}

function radios(f, { name, label, options, value = '', req = true }) {
  const id = `${f.id}-${name}`;
  return `<fieldset class="field full choice" ${req ? 'data-required' : ''} aria-describedby="${id}-err"><legend>${label}${req ? ' <span class="req" aria-hidden="true">*</span>' : ''}</legend><div class="choices">${options.map(([v, t]) => `<label class="chip"><input type="radio" name="${name}" value="${v}"${v === value ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div><p class="err" id="${id}-err"></p></fieldset>`;
}

function formShell(ctx, f, inner, submitLabel) {
  const u = f.u;
  const consent = u.consent.replace('{privacy}', ctx.url(ctx.lang, 'privacy/'));
  const turnstile = ctx.cfg.turnstileSiteKey ? `<div class="cf-turnstile" data-sitekey="${esc(ctx.cfg.turnstileSiteKey)}" data-language="${ctx.lang}"></div>` : '';
  return `<form class="form" id="${f.id}" data-form="${f.type}" novalidate>
<div class="form-summary" role="alert" tabindex="-1" hidden></div>
<div class="hp" aria-hidden="true"><label>Website <input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
<input type="hidden" name="form" value="${f.type}"><input type="hidden" name="lang" value="${ctx.lang}"><input type="hidden" name="page" value="${esc(ctx.abs(ctx.lang, ctx.path))}">
<div class="form-grid">
${inner}
<div class="field full consent"><label class="check"><input type="checkbox" name="consent" value="yes" required aria-describedby="${f.id}-consent-err"><span>${consent} <span class="req" aria-hidden="true">*</span></span></label><p class="err" id="${f.id}-consent-err"></p></div>
</div>
${turnstile}
<div class="form-actions"><button class="btn btn-primary btn-submit" type="submit"><span class="btn-label">${submitLabel}</span>${I.ui.arrow}</button><p class="form-note">${u.requiredNote}</p></div>
</form>
<div class="form-result" tabindex="-1" hidden></div>`;
}

function contactForm(ctx, opts = {}) {
  const u = ctx.c.ui.form; const f = { id: 'cf', type: opts.landing ? `landing-${opts.landing}` : 'contact', u };
  const svc = svcSlugs(ctx.c).map((s) => [s, ctx.c.services[s].nav]).concat([['private-client', u.serviceExtra.private], ['unsure', u.serviceExtra.unsure]]);
  const inner = [
    field(f, { name: 'name', label: u.fullName, req: true, auto: 'name' }),
    field(f, { name: 'email', label: u.email, type: 'email', req: true, auto: 'email' }),
    field(f, { name: 'phone', label: u.phone, type: 'tel', auto: 'tel' }),
    field(f, { name: 'country', label: u.countryResidence, req: true, auto: 'country-name' }),
    select(f, { name: 'preferred_language', label: u.prefLanguage, value: ctx.lang, options: Object.entries(u.langOptions) }),
    select(f, { name: 'service', label: u.service, placeholder: u.servicePlaceholder, options: svc, value: opts.service || '' }),
    field(f, { name: 'message', label: u.message, type: 'textarea', req: true, full: true, hint: u.messageHint, attrs: 'maxlength="3000"' }),
    radios(f, { name: 'contact_method', label: u.contactMethod, value: 'email', options: Object.entries(u.methods) }),
  ].join('\n');
  return formShell(ctx, f, inner, u.submit);
}

function residenceForm(ctx) {
  const u = ctx.c.ui.form; const f = { id: 'rf', type: 'residence-assessment', u };
  const inner = [
    field(f, { name: 'name', label: u.fullName, req: true, auto: 'name' }),
    field(f, { name: 'email', label: u.email, type: 'email', req: true, auto: 'email' }),
    field(f, { name: 'citizenship', label: u.citizenship, req: true }),
    field(f, { name: 'residence', label: u.currentResidence, req: true, auto: 'country-name' }),
    radios(f, { name: 'assistance', label: u.assistType, options: Object.entries(u.assistOptions) }),
    field(f, { name: 'family_members', label: u.familyMembers, type: 'number', attrs: 'min="0" max="20" inputmode="numeric"' }),
    field(f, { name: 'message', label: u.additional, type: 'textarea', full: true, hint: u.messageHint, attrs: 'maxlength="3000"' }),
  ].join('\n');
  return formShell(ctx, f, inner, u.submitAssessment);
}

/* ---------- header / footer / layout ---------- */

function header(ctx) {
  const { c, lang, url } = ctx; const u = c.ui;
  const cur = (p) => (ctx.path === p ? ' aria-current="page"' : '');
  const inServices = ctx.path.startsWith('services/');
  const sub = svcSlugs(c).map((s) => `<li><a href="${url(lang, `services/${s}/`)}"${cur(`services/${s}/`)}><span class="sub-ic">${I.service[c.services[s].icon]}</span><span>${c.services[s].nav}</span></a></li>`).join('');
  return `<header class="site-header" data-header>
<div class="container header-inner">
<a class="logo" href="${url(lang, '')}" aria-label="ZY IMMO, ${esc(u.home)}">${I.logoMark}<span class="logo-text">ZY IMMO</span></a>
<nav class="main-nav" id="main-nav" aria-label="Main">
<ul class="nav-list">
<li><a href="${url(lang, '')}"${cur('')}>${u.home}</a></li>
<li class="has-sub${inServices ? ' is-active' : ''}">
<button type="button" class="sub-toggle" aria-expanded="false" aria-controls="sub-services">${u.services}${I.ui.chevron}</button>
<div class="sub" id="sub-services">
<ul>${sub}</ul>
<a class="sub-all" href="${url(lang, 'services/')}">${u.allServices}${I.ui.arrow}</a>
</div>
</li>
<li><a href="${url(lang, 'about/')}"${cur('about/')}>${u.about}</a></li>
<li><a href="${url(lang, 'insights/')}"${ctx.path.startsWith('insights/') ? ' aria-current="page"' : ''}>${u.insights}</a></li>
<li><a href="${url(lang, 'contact/')}"${cur('contact/')}>${u.contact}</a></li>
</ul>
<div class="nav-extra">
${langSwitch(ctx, 'lang-mobile')}
${btn(url(lang, 'contact/'), u.ctaPrimary, 'btn-primary btn-block')}
</div>
</nav>
<div class="header-tools">
${langSwitch(ctx, 'lang-desktop')}
<a class="btn btn-primary btn-sm header-cta" href="${url(lang, 'contact/')}">${u.ctaHeader}</a>
<button type="button" class="nav-toggle" aria-expanded="false" aria-controls="main-nav"><span class="visually-hidden">${u.menu}</span>${I.ui.menu}</button>
</div>
</div>
</header>`;
}

function footer(ctx) {
  const { c, cfg, lang, url } = ctx; const u = c.ui; const k = cfg.contact; const o = cfg.registeredOffice;
  const svc = svcSlugs(c).map((s) => `<li><a href="${url(lang, `services/${s}/`)}">${c.services[s].nav}</a></li>`).join('');
  const contacts = [
    k.email && `<li>${I.ui.mail}<a href="mailto:${esc(k.email)}">${esc(k.email)}</a></li>`,
    k.phone && `<li>${I.ui.phone}<a href="tel:${esc(k.phone.replace(/\s/g, ''))}">${esc(k.phone)}</a></li>`,
    k.telegram && `<li>${I.ui.telegram}<a href="https://t.me/${esc(k.telegram)}" rel="noopener">Telegram @${esc(k.telegram)}</a></li>`,
    k.whatsapp && `<li>${I.ui.phone}<a href="https://wa.me/${esc(k.whatsapp)}" rel="noopener">WhatsApp</a></li>`,
    k.linkedin && `<li><a href="${esc(k.linkedin)}" rel="noopener">LinkedIn</a></li>`,
    o.line1 && `<li class="addr">${I.ui.pin}<span><span class="addr-label">${u.regOffice}</span>${esc(o.line1)}<br>${esc(o.postalCode)} ${esc(o.city)}, ${esc(o.country)}</span></li>`,
  ].filter(Boolean).join('');
  const year = new Date().getFullYear();
  return `<footer class="site-footer">
<div class="container">
<div class="f-top">
<div class="f-brand">
<a class="logo logo-light" href="${url(lang, '')}">${I.logoMark}<span class="logo-text">ZY IMMO</span></a>
<p>${u.footerAbout}</p>
${langSwitch(ctx, 'lang-footer')}
</div>
<div class="f-col"><h2>${u.footerServices}</h2><ul>${svc}</ul></div>
<div class="f-col"><h2>${u.footerCompany}</h2><ul><li><a href="${url(lang, 'services/')}">${u.allServices}</a></li><li><a href="${url(lang, 'about/')}">${u.about}</a></li><li><a href="${url(lang, 'insights/')}">${u.insights}</a></li><li><a href="${url(lang, 'contact/')}">${u.contact}</a></li></ul></div>
<div class="f-col f-contact"><h2>${u.footerContact}</h2><ul>${contacts}</ul></div>
</div>
<p class="f-note">${u.footerNote}</p>
<div class="f-bottom">
<p>© ${year} ${esc(cfg.legalName)}. ${u.rights}${cfg.registrationNumber ? ` ${u.regNo}, ${esc(cfg.registrationNumber)}.` : ''}</p>
<ul class="f-legal">
<li><a href="${url(lang, 'privacy/')}">${u.privacy}</a></li>
<li><a href="${url(lang, 'terms/')}">${u.terms}</a></li>
<li><a href="${url(lang, 'disclaimer/')}">${u.disclaimer}</a></li>
<li><a href="${url(lang, 'cookies/')}">${u.cookies}</a></li>
<li><button type="button" class="linkish" data-cookie-settings>${u.cookieSettings}</button></li>
</ul>
</div>
</div>
</footer>`;
}

function cookieBanner(ctx) {
  const u = ctx.c.ui.cookie;
  return `<div class="cookie" data-cookie role="region" aria-labelledby="cookie-title" hidden>
<p class="cookie-title" id="cookie-title">${u.title}</p>
<p>${u.text} <a class="link" href="${ctx.url(ctx.lang, 'cookies/')}">${u.more}</a></p>
<div class="cookie-actions"><button type="button" class="btn btn-sm btn-ghost" data-consent="necessary">${u.necessary}</button><button type="button" class="btn btn-sm btn-primary" data-consent="analytics">${u.accept}</button></div>
</div>`;
}

function clientData(ctx) {
  const { cfg, c } = ctx;
  const showBanner = cfg.cookieBanner === 'always' || ctx.preview || !!(cfg.analytics.plausibleDomain || cfg.analytics.googleAnalyticsId || cfg.analytics.googleAdsId || cfg.analytics.clarityId);
  const data = {
    lang: ctx.lang, endpoint: cfg.formEndpoint, email: cfg.contact.email,
    analytics: cfg.analytics, cookieBanner: showBanner, turnstile: !!cfg.turnstileSiteKey,
    t: { form: c.ui.form },
  };
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function layout(ctx, { meta, body, key, ogType = 'website', noindex = false }) {
  const { cfg, lang } = ctx;
  const canonical = ctx.abs(lang, ctx.path);
  const alts = (ctx.langs || cfg.languages).map((l) => `<link rel="alternate" hreflang="${l}" href="${ctx.abs(l, ctx.path)}">`).join('\n');
  const xdef = ctx.abs(cfg.defaultLanguage, ctx.path);
  const ogAlt = (ctx.langs || cfg.languages).filter((l) => l !== lang).map((l) => `<meta property="og:locale:alternate" content="${cfg.locales[l]}">`).join('\n');
  const ogImg = `${cfg.siteUrl}/assets/img/og-${lang}.png`;
  const fontPreload = lang === 'ru'
    ? ['inter-cyrillic-wght-normal.woff2', 'cormorant-garamond-cyrillic-wght-normal.woff2']
    : ['inter-latin-wght-normal.woff2', 'cormorant-garamond-latin-wght-normal.woff2'];
  const ld = ctx.jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('\n');
  const search = ctx.preview ? `<meta name="claude:search" content="Preview of the ZY IMMO corporate website: a multilingual (English, Russian, German) site for corporate and private client services in Cyprus. Navy, ivory and champagne gold, serif headings, service pages, FAQ accordions and enquiry forms. Similar to a private bank or wealth manager website.">` : '';
  const turnstile = cfg.turnstileSiteKey && /data-form=/.test(body) ? '<script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>' : '';
  return `<!DOCTYPE html>
<html lang="${lang}" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(meta.title)}</title>
${search}
<meta name="description" content="${esc(meta.description)}">
${noindex ? '<meta name="robots" content="noindex, follow">' : `<link rel="canonical" href="${canonical}">\n${alts}\n<link rel="alternate" hreflang="x-default" href="${xdef}">`}
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="ZY IMMO">
<meta property="og:title" content="${esc(meta.title)}">
<meta property="og:description" content="${esc(meta.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:locale" content="${cfg.locales[lang]}">
${ogAlt}
<meta property="og:image" content="${ogImg}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#17263B">
<meta name="format-detection" content="telephone=no">
<link rel="icon" href="${ctx.asset('img/favicon.svg')}" type="image/svg+xml">
<link rel="icon" href="${ctx.asset('img/favicon-32.png')}" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${ctx.asset('img/apple-touch-icon.png')}">
${fontPreload.map((f) => `<link rel="preload" href="${ctx.asset(`fonts/${f}`)}" as="font" type="font/woff2" crossorigin>`).join('\n')}
<link rel="stylesheet" href="${ctx.asset('css/site.css')}?v=${ctx.version}">
${ld}
${turnstile}
</head>
<body class="page-${key}">
<a class="skip-link" href="#main">${ctx.c.ui.skip}</a>
${header(ctx)}
<main id="main" tabindex="-1">
${body}
</main>
${footer(ctx)}
${cookieBanner(ctx)}
<script id="zy-data" type="application/json">${clientData(ctx)}</script>
<script src="${ctx.asset('js/site.js')}?v=${ctx.version}" defer></script>
</body>
</html>`;
}

/* ---------- pages ---------- */

function organizationLd(ctx) {
  const { cfg } = ctx; const o = cfg.registeredOffice;
  return {
    '@context': 'https://schema.org', '@type': 'Organization', '@id': `${cfg.siteUrl}/#organization`,
    name: cfg.brand, legalName: cfg.legalName, url: `${cfg.siteUrl}/`, logo: `${cfg.siteUrl}/assets/img/logo.png`,
    email: cfg.contact.email || undefined, telephone: cfg.contact.phone || undefined,
    address: o.line1 ? { '@type': 'PostalAddress', streetAddress: o.line1, postalCode: o.postalCode, addressLocality: o.city, addressCountry: 'CY' } : undefined,
    areaServed: { '@type': 'Country', name: 'Cyprus' }, knowsLanguage: ['en', 'ru', 'de', 'el'],
    identifier: cfg.registrationNumber || undefined,
    sameAs: cfg.sameAs && cfg.sameAs.length ? cfg.sameAs : undefined,
    contactPoint: cfg.contact.email ? { '@type': 'ContactPoint', contactType: 'customer service', email: cfg.contact.email, availableLanguage: ['English', 'Russian', 'German', 'Greek'] } : undefined,
    founder: cfg.founder ? personLd(ctx) : undefined,
  };
}

function personLd(ctx) {
  const { cfg, lang } = ctx; const f = cfg.founder;
  return {
    '@type': 'Person', '@id': `${cfg.siteUrl}/#founder`, name: f.name, jobTitle: 'Founder & Principal Advisor',
    url: ctx.abs(lang, 'about/'), sameAs: [f.linkedin], worksFor: { '@id': `${cfg.siteUrl}/#organization` },
    alumniOf: f.university ? { '@type': 'CollegeOrUniversity', name: f.university } : undefined,
    image: f.photo ? `${cfg.siteUrl}/assets/img/${f.photo}-640.jpg` : undefined,
    knowsLanguage: ['ru', 'uk', 'en', 'de', 'el'],
  };
}

function heroDust() {
  let d = '';
  for (let i = 0; i < 18; i++) {
    const left = (i * 53 + 7) % 100; const size = 1.5 + (i % 3) * 0.8; const dur = 16 + (i * 7) % 14; const delay = (i * 2.3) % dur;
    d += `<span style="left:${left}%;width:${size}px;height:${size}px;animation-duration:${dur}s;animation-delay:-${delay.toFixed(1)}s"></span>`;
  }
  return `<div class="hero-dust" aria-hidden="true">${d}</div>`;
}

function home(ctx) {
  const { c, lang, url, cfg } = ctx; const h = c.home; const u = c.ui;
  ctx.jsonld.push(organizationLd(ctx), {
    '@context': 'https://schema.org', '@type': 'WebSite', url: `${cfg.siteUrl}/${lang}/`, name: 'ZY IMMO', inLanguage: lang, publisher: { '@id': `${cfg.siteUrl}/#organization` },
  });
  const h1 = h.hero.h1.split(/(?<=\.)\s+/).map((s, i, a) => `<span class="h1-line${i === a.length - 1 ? ' h1-last' : ''}">${s}</span>`).join(' ');
  const media = cfg.photos.hero
    ? `<img class="hero-photo" src="${ctx.asset(`img/photos/${cfg.photos.hero}`)}" alt="" width="1040" height="1280" fetchpriority="high">`
    : I.heroArt();
  const cards = svcSlugs(c).map((s) => serviceCard(ctx, s, c.services[s])).join('');
  const body = `
<section class="hero">
${heroDust()}
<div class="container hero-grid">
<div class="hero-text">
<p class="kicker kicker-light">${h.hero.kicker}</p>
<h1>${h1}</h1>
<p class="hero-sub">${h.hero.sub}</p>
<div class="btn-row">
${btn(url(lang, 'services/'), u.ctaSecondary, 'btn-light')}
${btn(url(lang, 'contact/'), u.ctaConsultation, 'btn-ghost-light', false)}
</div>
</div>
<figure class="hero-media">${media}<figcaption>${h.hero.coords}</figcaption></figure>
</div>
</section>

<section class="section intro" aria-labelledby="intro-title">
<div class="container">
<div class="intro-grid">
<h2 id="intro-title" class="reveal">${h.intro.title}</h2>
<div class="intro-body reveal"><p class="lede">${h.intro.paras[0]}</p><p>${h.intro.paras[1]}</p></div>
</div>
<ul class="points">${h.intro.points.map((p) => `<li class="reveal"><h3>${p.t}</h3><p>${p.d}</p></li>`).join('')}</ul>
</div>
</section>

<section class="section bg-ivory" id="services" aria-labelledby="services-title">
<div class="container">
<div class="section-head section-head-row">
<div><h2 id="services-title">${h.services.title}</h2><p>${h.services.lead}</p></div>
<a class="link-arrow" href="${url(lang, 'services/')}">${u.allServices}${I.ui.arrow}</a>
</div>
<div class="cards">${cards}</div>
</div>
</section>

<section class="section why" aria-labelledby="why-title">
<div class="container why-grid">
<div class="why-head">
<h2 id="why-title">${h.why.title}</h2>
<p class="lead">${h.why.lead}</p>
<p class="small muted">${h.why.note}</p>
</div>
<ul class="why-list">${h.why.items.map((it) => `<li class="reveal"><h3>${it.t}</h3><p>${it.d}</p></li>`).join('')}</ul>
</div>
</section>

<section class="section bg-white how" aria-labelledby="how-title">
<div class="container">
<div class="section-head"><h2 id="how-title">${h.how.title}</h2><p>${h.how.lead}</p></div>
${steps(h.how.steps)}
</div>
</section>

<section class="section private" aria-labelledby="private-title">
${I.bgArch}
<div class="container private-grid">
<div class="private-text reveal">
<p class="kicker kicker-light">${h.private.kicker}</p>
<h2 id="private-title">${h.private.title}</h2>
<p class="lead">${h.private.lead}</p>
${btn(url(lang, 'services/relocation-residence/'), h.private.cta, 'btn-light')}
<p class="small private-note">${h.private.note}</p>
</div>
<ul class="private-list">${h.private.items.map((x) => `<li class="reveal">${I.ui.check}<span>${x}</span></li>`).join('')}</ul>
</div>
</section>

${faqBlock(ctx, h.faq.items, h.faq.title)}
${finalCta(ctx)}`;
  return layout(ctx, { meta: h.meta, body, key: 'home' });
}

function servicesIndex(ctx) {
  const { c, lang, url } = ctx; const p = c.servicesIndex; const u = c.ui;
  const cards = svcSlugs(c).map((s) => serviceCard(ctx, s, c.services[s])).join('');
  const body = `
${pageHero(ctx, { trail: [{ name: u.services, path: 'services/' }], title: p.h1, lead: p.lead, actions: btn(url(lang, 'contact/'), u.ctaPrimary) })}
<section class="section bg-ivory" aria-labelledby="svc-list-title"><div class="container"><h2 id="svc-list-title" class="visually-hidden">${p.h1}</h2><div class="cards">${cards}</div></div></section>
${rolesSection(ctx, { us: p.rolesUs, legal: p.rolesLegal, third: p.rolesThird })}
<section class="section bg-ivory how" aria-labelledby="how-title">
<div class="container">
<div class="section-head"><h2 id="how-title">${c.home.how.title}</h2><p>${c.home.how.lead}</p></div>
${steps(c.home.how.steps)}
</div>
</section>
${finalCta(ctx)}`;
  return layout(ctx, { meta: p.meta, body, key: 'services' });
}

function servicePage(ctx, slug) {
  const { c, lang, url, cfg } = ctx; const s = c.services[slug]; const u = c.ui;
  ctx.jsonld.push({
    '@context': 'https://schema.org', '@type': 'Service', name: strip(s.h1), description: strip(s.meta.description),
    serviceType: strip(s.nav), areaServed: { '@type': 'Country', name: 'Cyprus' }, inLanguage: lang,
    provider: { '@type': 'Organization', '@id': `${cfg.siteUrl}/#organization`, name: cfg.legalName, url: `${cfg.siteUrl}/` }, url: ctx.abs(lang, ctx.path),
  });
  const isRes = slug === 'relocation-residence';
  const ctaHref = isRes ? '#assessment' : `${url(lang, 'contact/')}?service=${slug}`;
  const ctaLabel = isRes ? u.form.submitAssessment : (s.cta ? s.cta.button : u.ctaPrimary);
  const sections = [];

  sections.push(`<section class="section intro intro-svc"><div class="container intro-grid"><p class="lede reveal">${s.intro[0]}</p><div class="intro-body reveal">${s.intro.slice(1).map((p) => `<p>${p}</p>`).join('')}</div></div></section>`);
  if (s.guide) {
    const g = s.guide;
    sections.push(`<section class="section bg-ivory" aria-labelledby="guide-title"><div class="container guide-grid">
<div class="guide-head reveal"><h2 id="guide-title">${g.title}</h2><p>${g.intro}</p><h3>${g.reqTitle}</h3><ul class="checks">${g.req.map((x) => `<li>${I.ui.check || ''}<span>${x}</span></li>`).join('')}</ul></div>
<div class="guide-steps reveal"><h3>${g.stepsTitle}</h3><ol class="steps-list">${g.steps.map((x) => `<li><strong>${x.t}</strong><span>${x.d}</span></li>`).join('')}</ol><p class="guide-note">${g.note}</p></div>
</div></section>`);
  }

  const R = c.residence && c.residence.parent === slug ? c.residence : null;
  const subUrl = (i) => (R && R.pages[i] ? url(lang, `services/${slug}/${R.pages[i].slug}/`) : '');
  if (R) {
    sections.push(`<section class="section bg-white" aria-labelledby="routes-title"><div class="container">
<div class="section-head"><h2 id="routes-title">${R.hubTitle}</h2><p>${R.hubIntro}</p></div>
<ul class="related routes">${R.pages.map((pg) => `<li><a href="${url(lang, `services/${slug}/${pg.slug}/`)}"><span>${pg.nav}</span>${I.ui.arrow}</a></li>`).join('')}</ul>
</div></section>`);
  }
  if (R) sections.push(checklistBlock(ctx));
  if (s.table) {
    const t = s.table;
    sections.push(`<section class="section" aria-labelledby="cmp-title"><div class="container">
<div class="section-head"><h2 id="cmp-title">${t.title}</h2>${t.intro ? `<p>${t.intro}</p>` : ''}</div>
<div class="cmp-wrap reveal"><table class="cmp"><thead><tr>${t.head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${t.rows.map((r, ri) => `<tr>${r.map((x, i) => (i === 0 ? `<th scope="row">${subUrl(ri) ? `<a href="${subUrl(ri)}">${x}</a>` : x}</th>` : `<td>${x}</td>`)).join('')}</tr>`).join('')}</tbody></table></div>
${t.note ? `<p class="small muted cmp-note">${t.note}</p>` : ''}
</div></section>`);
  }

  if (s.tracks) {
    sections.push(`<section class="section bg-ivory" aria-labelledby="tracks-title"><div class="container">
<div class="section-head"><h2 id="tracks-title">${u.scopeTitle}</h2></div>
<div class="tracks">${s.tracks.map((t) => `<article class="track reveal"><p class="track-label" aria-hidden="true">${t.label}</p><p class="track-sub">${t.sub}</p><h3>${t.t}</h3><ul class="ticks">${t.items.map((x) => `<li>${I.ui.check}<span>${x}</span></li>`).join('')}</ul></article>`).join('')}</div>
${s.property ? `<aside class="callout reveal"><h3>${s.property.t}</h3><p>${s.property.d}</p></aside>` : ''}
</div></section>`);
  }

  if (s.scope) {
    sections.push(`<section class="section bg-ivory" aria-labelledby="scope-title"><div class="container">
<div class="section-head"><h2 id="scope-title">${u.scopeTitle}</h2></div>
<ul class="scope">${s.scope.map((x) => `<li class="reveal"><h3>${x.t}</h3><p>${x.d}</p></li>`).join('')}</ul>
</div></section>`);
  }

  sections.push(rolesSection(ctx, s.roles));

  sections.push(`<section class="section bg-white" aria-labelledby="journey-title"><div class="container">
<div class="section-head"><h2 id="journey-title">${u.journeyTitle}</h2>${s.journey ? '' : `<p>${u.processNote}</p>`}</div>
${s.journey ? `<ol class="journey">${s.journey.map((j, i) => `<li class="reveal"><span class="j-n">${String(i + 1).padStart(2, '0')}</span><div><h3>${j.t}</h3><p>${j.d}</p></div></li>`).join('')}</ol>` : steps(c.home.how.steps)}
</div></section>`);

  if (s.docs) {
    sections.push(`<section class="section bg-ivory" aria-labelledby="docs-title"><div class="container">
<div class="section-head"><h2 id="docs-title">${u.docsTitle}</h2><p>${s.docs.intro}</p></div>
<div class="docs">${s.docs.groups.map((g) => `<div class="doc-group reveal"><h3>${g.t}</h3><ul class="ticks">${g.items.map((x) => `<li>${I.ui.check}<span>${x}</span></li>`).join('')}</ul></div>`).join('')}</div>
${noteBox(ctx, s.docs.note)}
</div></section>`);
  }

  if (s.cities) {
    sections.push(`<section class="section bg-white" aria-labelledby="cities-title"><div class="container">
<div class="section-head"><h2 id="cities-title">${s.cities.title}</h2><p>${s.cities.intro}</p></div>
<ul class="scope scope-4">${s.cities.items.map((x) => `<li class="reveal"><h3>${x.t}</h3><p>${x.d}</p></li>`).join('')}</ul>
</div></section>`);
  }

  if (s.note || (s.disclaimer && !isRes)) {
    sections.push(`<section class="section-tight"><div class="container narrow">${s.disclaimer && !isRes ? noteBox(ctx, s.disclaimer, true) : ''}${s.note ? noteBox(ctx, s.note, true) : ''}</div></section>`);
  }

  if (isRes) {
    sections.push(`<section class="section bg-ivory form-sec" id="assessment" aria-labelledby="assess-title"><div class="container form-layout">
<div class="form-intro"><h2 id="assess-title">${s.formTitle}</h2><p class="lead">${s.formLead}</p>${bookBlock(ctx)}${noteBox(ctx, s.disclaimer, true)}</div>
<div class="form-card">${residenceForm(ctx)}</div>
</div></section>`);
  } else {
    const cta = s.cta || { title: u.ctaPrimary, text: c.home.final.text };
    sections.push(`<section class="section-tight"><div class="container"><div class="cta-panel reveal"><div><h2>${cta.title}</h2><p>${cta.text}</p></div>${btn(ctaHref, ctaLabel, 'btn-light')}</div></div></section>`);
  }

  sections.push(faqBlock(ctx, s.faq, u.faqTitle, 'bg-white'));

  const related = svcSlugs(c).filter((x) => x !== slug).map((x) => `<li><a href="${url(lang, `services/${x}/`)}"><span class="sub-ic">${I.service[c.services[x].icon]}</span><span>${c.services[x].nav}</span>${I.ui.arrow}</a></li>`).join('');
  sections.push(`<section class="section-tight related-sec" aria-labelledby="related-title"><div class="container"><h2 id="related-title" class="h-small">${u.related}</h2><ul class="related">${related}</ul></div></section>`);

  const body = `
${pageHero(ctx, {
    trail: [{ name: u.services, path: 'services/' }, { name: s.nav, path: ctx.path }],
    title: s.h1, lead: s.lead, icon: I.service[s.icon],
    actions: btn(ctaHref, ctaLabel) + (isRes ? '' : btn(url(lang, 'contact/'), u.ctaConsultation, 'btn-ghost', false)),
  })}
${sections.join('\n')}
${finalCta(ctx)}`;
  return layout(ctx, { meta: s.meta, body, key: `service-${slug}` });
}

function checklistBlock(ctx, cls = 'bg-ivory') {
  const { c, lang } = ctx; const k = c.ui.checklist; const u = c.ui.form;
  const f = { id: 'ck', type: 'checklist', u };
  const inner = [
    field(f, { name: 'name', label: u.fullName, req: true, auto: 'name' }),
    field(f, { name: 'email', label: u.email, type: 'email', req: true, auto: 'email' }),
  ].join('\n');
  const form = formShell(ctx, f, inner, k.button)
    .replace('data-form="checklist"', `data-form="checklist" data-download="${ctx.asset(`docs/zyimmo-cyprus-checklist-${lang}.pdf`)}" data-success-title="${esc(k.successTitle)}" data-success-text="${esc(k.successText)}" data-download-label="${esc(k.download)}"`);
  return `<section class="section ${cls} checklist-sec" id="checklist" aria-labelledby="ck-title"><div class="container form-layout">
<div class="form-intro"><p class="kicker">${k.kicker}</p><h2 id="ck-title">${k.title}</h2><p class="lead">${k.text}</p></div>
<div class="form-card">${form}</div>
</div></section>`;
}

function residencePage(ctx, pg) {
  const { c, lang, url, cfg } = ctx; const R = c.residence; const u = c.ui; const parent = c.services[R.parent];
  ctx.jsonld.push({
    '@context': 'https://schema.org', '@type': 'Service', name: strip(pg.h1), description: strip(pg.meta.description),
    serviceType: strip(pg.nav), areaServed: { '@type': 'Country', name: 'Cyprus' }, inLanguage: lang,
    provider: { '@type': 'Organization', '@id': `${cfg.siteUrl}/#organization`, name: cfg.legalName, url: `${cfg.siteUrl}/` }, url: ctx.abs(lang, ctx.path),
  });
  const parentUrl = url(lang, `services/${R.parent}/`);
  const ctaHref = `${parentUrl}#assessment`;
  const others = R.pages.filter((x) => x.slug !== pg.slug).map((x) => `<li><a href="${url(lang, `services/${R.parent}/${x.slug}/`)}"><span>${x.nav}</span>${I.ui.arrow}</a></li>`).join('');
  const body = `
${pageHero(ctx, {
    trail: [{ name: u.services, path: 'services/' }, { name: parent.nav, path: `services/${R.parent}/` }, { name: pg.nav, path: ctx.path }],
    title: pg.h1, lead: pg.lead, icon: I.service[parent.icon],
    actions: btn(ctaHref, u.form.submitAssessment) + (cfg.contact.calendly ? `<a class="btn btn-ghost" href="${esc(cfg.contact.calendly)}" target="_blank" rel="noopener">${c.ui.bookCall}${I.ui.arrow}</a>` : ''),
  })}
<section class="section intro intro-svc"><div class="container intro-grid"><p class="lede reveal">${pg.intro[0]}</p><div class="intro-body reveal">${pg.intro.slice(1).map((p) => `<p>${p}</p>`).join('')}</div></div></section>
<section class="section bg-ivory" aria-labelledby="facts-title"><div class="container">
<div class="section-head"><h2 id="facts-title">${R.factsTitle}</h2></div>
<dl class="facts reveal">${pg.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
</div></section>
<section class="section" aria-labelledby="req-title"><div class="container guide-grid">
<div class="guide-head reveal"><h2 id="req-title">${pg.reqTitle}</h2><ul class="checks">${pg.req.map((x) => `<li>${I.ui.check || ''}<span>${x}</span></li>`).join('')}</ul>
<h3>${R.limitsTitle}</h3><ul class="limits">${pg.limits.map((x) => `<li>${x}</li>`).join('')}</ul></div>
<div class="guide-steps reveal"><h2 class="h3-like">${pg.stepsTitle}</h2><ol class="steps-list">${pg.steps.map((x) => `<li><strong>${x.t}</strong><span>${x.d}</span></li>`).join('')}</ol></div>
</div></section>
<section class="section-tight"><div class="container"><div class="cta-panel reveal"><div><h2>${parent.formTitle}</h2><p>${parent.formLead}</p></div>${btn(ctaHref, u.form.submitAssessment, 'btn-light')}</div></div></section>
${checklistBlock(ctx)}
${faqBlock(ctx, pg.faq, u.faqTitle, 'bg-white')}
<section class="section-tight"><div class="container narrow">
<section class="sources" aria-labelledby="src-title"><h2 id="src-title">${u.sourcesTitle}</h2><ol>${pg.sources.map((x) => `<li><a href="${esc(x.url)}" target="_blank" rel="noopener">${x.t}</a></li>`).join('')}</ol></section>
${noteBox(ctx, R.disclaimer, true)}
</div></section>
<section class="section-tight related-sec" aria-labelledby="other-title"><div class="container"><h2 id="other-title" class="h-small">${R.otherTitle}</h2><ul class="related">${others}<li><a href="${parentUrl}"><span class="sub-ic">${I.service[parent.icon]}</span><span>${parent.nav}</span>${I.ui.arrow}</a></li></ul></div></section>
${finalCta(ctx)}`;
  return layout(ctx, { meta: pg.meta, body, key: `service-${R.parent}` });
}

function about(ctx) {
  const { c, lang, url, cfg } = ctx; const a = c.about; const u = c.ui;
  ctx.jsonld.push(organizationLd(ctx));
  const photo = cfg.photos.about ? `<img class="about-photo" src="${ctx.asset(`img/photos/${cfg.photos.about}`)}" alt="" loading="lazy">` : '';
  const body = `
${pageHero(ctx, { trail: [{ name: u.about, path: 'about/' }], title: a.h1, lead: a.lead })}
<section class="section intro"><div class="container intro-grid"><p class="lede reveal">${a.paras[0]}</p><div class="intro-body reveal"><p>${a.paras[1]}</p>${photo}</div></div></section>
${a.founder ? `<section class="section bg-white founder" aria-labelledby="founder-title"><div class="container founder-grid">
<div class="founder-head reveal">${cfg.founder && cfg.founder.photo ? `<picture class="founder-photo"><source type="image/webp" srcset="${ctx.asset(`img/${cfg.founder.photo}-320.webp`)} 320w, ${ctx.asset(`img/${cfg.founder.photo}-640.webp`)} 640w" sizes="240px"><img src="${ctx.asset(`img/${cfg.founder.photo}-640.jpg`)}" srcset="${ctx.asset(`img/${cfg.founder.photo}-320.jpg`)} 320w, ${ctx.asset(`img/${cfg.founder.photo}-640.jpg`)} 640w" sizes="240px" width="240" height="240" alt="${esc(a.founder.name)}" loading="lazy" decoding="async"></picture>` : ''}<p class="kicker">${a.founder.title}</p><h2 id="founder-title">${a.founder.name}</h2><p class="founder-role">${a.founder.role}</p>
${cfg.founder && cfg.founder.linkedin ? `<a class="link-arrow" href="${esc(cfg.founder.linkedin)}" target="_blank" rel="noopener me">${a.founder.link}${I.ui.arrow}</a>` : ''}</div>
<div class="founder-bio reveal">${a.founder.bio.map((p) => `<p>${p}</p>`).join('')}</div>
</div></section>` : ''}
<section class="section bg-ivory" aria-labelledby="pr-title"><div class="container">
<div class="section-head"><h2 id="pr-title">${a.principlesTitle}</h2></div>
<ul class="why-list why-list-4">${a.principles.map((p) => `<li class="reveal"><h3>${p.t}</h3><p>${p.d}</p></li>`).join('')}</ul>
</div></section>
<section class="section"><div class="container isnot">
<div class="is reveal"><h2>${a.isTitle}</h2><ul class="ticks">${a.is.map((x) => `<li>${I.ui.check}<span>${x}</span></li>`).join('')}</ul></div>
<div class="not reveal"><h2>${a.notTitle}</h2><ul class="crosses">${a.not.map((x) => `<li><span class="x" aria-hidden="true"></span><span>${x}</span></li>`).join('')}</ul></div>
</div></section>
${rolesSection(ctx, { us: c.servicesIndex.rolesUs, legal: c.servicesIndex.rolesLegal, third: c.servicesIndex.rolesThird })}
${finalCta(ctx)}`;
  return layout(ctx, { meta: a.meta, body, key: 'about' });
}

function fmtDate(lang, iso) {
  return new Intl.DateTimeFormat({ en: 'en-GB', ru: 'ru-RU', de: 'de-DE' }[lang], { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));
}

function insightsIndex(ctx) {
  const { c, lang, url } = ctx; const p = c.insights; const u = c.ui;
  const sorted = [...p.articles].sort((x, y) => (y.date > x.date ? 1 : (y.date < x.date ? -1 : 0)));
  const used = Object.keys(u.topics).filter((t) => sorted.some((a) => a.topic === t));
  const filters = used.length > 1 ? `<div class="topic-filter" role="group" aria-label="${u.insights}"><button type="button" class="chip is-on" data-topic="">${u.allTopics}</button>${used.map((t) => `<button type="button" class="chip" data-topic="${t}">${u.topics[t]}</button>`).join('')}</div>` : '';
  const list = sorted.map((a) => `<article class="post reveal"${a.topic ? ` data-topic="${a.topic}"` : ''}>
${a.topic ? `<p class="post-topic">${u.topics[a.topic]}</p>` : ''}<p class="post-meta"><time datetime="${a.date}">${fmtDate(lang, a.date)}</time><span aria-hidden="true">·</span>${a.read} ${u.minRead}</p>
<h2><a class="card-link" href="${url(lang, `insights/${a.slug}/`)}">${a.title}</a></h2>
<p>${a.desc}</p>
<span class="more" aria-hidden="true">${u.readArticle}${I.ui.arrow}</span>
</article>`).join('');
  const body = `
${pageHero(ctx, { trail: [{ name: u.insights, path: 'insights/' }], title: p.h1, lead: p.lead })}
<section class="section bg-ivory"><div class="container">${filters}<div class="posts">${list}</div></div></section>
${checklistBlock(ctx, 'bg-white')}
${finalCta(ctx)}`;
  return layout(ctx, { meta: p.meta, body, key: 'insights' });
}

function articleCta(ctx) {
  const { c, lang, url, cfg } = ctx; const k = c.ui.articleCta;
  const cal = cfg.contact.calendly ? `<a class="btn btn-ghost" href="${esc(cfg.contact.calendly)}" target="_blank" rel="noopener">${c.ui.bookCall}${I.ui.arrow}</a>` : '';
  return `<aside class="article-cta"><h2>${k.title}</h2><p>${k.text}</p><div class="btn-row"><a class="btn btn-primary" href="${url(lang, 'contact/')}">${k.button}${I.ui.arrow}</a>${cal}</div></aside>`;
}

function article(ctx, a) {
  const { c, lang, url, cfg } = ctx; const u = c.ui;
  ctx.jsonld.push({
    '@context': 'https://schema.org', '@type': 'Article', headline: strip(a.title), description: strip(a.desc),
    datePublished: a.date, dateModified: a.updated || a.date, inLanguage: lang, mainEntityOfPage: ctx.abs(lang, ctx.path),
    author: cfg.founder ? { '@type': 'Person', '@id': `${cfg.siteUrl}/#founder`, name: cfg.founder.name, url: ctx.abs(lang, 'about/'), sameAs: [cfg.founder.linkedin] } : { '@type': 'Organization', name: cfg.brand }, publisher: { '@type': 'Organization', name: cfg.legalName, logo: { '@type': 'ImageObject', url: `${cfg.siteUrl}/assets/img/logo.png` } },
    image: `${cfg.siteUrl}/assets/img/og-${lang}.png`,
    citation: a.sources ? a.sources.map((x) => x.url) : undefined,
    about: a.topic ? c.ui.topics[a.topic] : undefined,
  });
  const svcBox = a.services && a.services.length ? `<aside class="article-svc"><p class="h-small">${u.related}</p><ul class="related">${a.services.map((x) => `<li><a href="${url(lang, `services/${x}/`)}"><span class="sub-ic">${I.service[c.services[x].icon]}</span><span>${c.services[x].nav}</span>${I.ui.arrow}</a></li>`).join('')}</ul></aside>` : '';
  const src = a.sources && a.sources.length ? `<section class="sources" aria-labelledby="src-title"><h2 id="src-title">${u.sourcesTitle}</h2><ol>${a.sources.map((x) => `<li><a href="${esc(x.url)}" target="_blank" rel="noopener">${x.t}</a></li>`).join('')}</ol><p class="small muted">${u.sourcesNote.replace('{date}', fmtDate(lang, a.updated || a.date))}</p></section>` : '';
  // Table of contents from H2s (3 or more), with anchor ids
  let n = 0; const toc = [];
  const blocks = a.body.map((b) => b.replace(/^<h2>([\s\S]*?)<\/h2>/, (m, t) => { n++; toc.push({ id: `s${n}`, t: strip(t) }); return `<h2 id="s${n}">${t}</h2>`; }));
  const tocBox = toc.length >= 3 ? `<nav class="toc" aria-label="${u.toc}"><p class="h-small">${u.toc}</p><ol>${toc.map((x) => `<li><a href="#${x.id}">${x.t}</a></li>`).join('')}</ol></nav>` : '';
  const f = cfg.founder; const af = c.about.founder;
  const ph = (sz) => (f && f.photo ? `<img src="${ctx.asset(`img/${f.photo}-320.jpg`)}" width="${sz}" height="${sz}" alt="${esc(f.name)}" loading="lazy" decoding="async">` : '');
  const byline = f && af ? `<p class="byline">${ph(40)}<span><a href="${url(lang, 'about/')}">${af.name}</a><span class="byline-role">${af.role}</span></span></p>` : '';
  const upd = a.updated && a.updated !== a.date ? `<span aria-hidden="true">·</span>${u.updated} <time datetime="${a.updated}">${fmtDate(lang, a.updated)}</time>` : '';
  const authorBox = f && af ? `<aside class="author-box">${ph(72)}<div><p class="h-small">${af.title}</p><p class="author-name"><a href="${url(lang, 'about/')}">${af.name}</a></p><p>${u.authorBio}</p><p class="author-links"><a class="link-arrow" href="${url(lang, 'about/')}">${u.authorMore}${I.ui.arrow}</a>${f.linkedin ? `<a class="link-arrow" href="${esc(f.linkedin)}" target="_blank" rel="noopener me">LinkedIn${I.ui.arrow}</a>` : ''}</p></div></aside>` : '';
  const body = `
<article class="article">
<header class="page-hero article-hero"><div class="container narrow">
${breadcrumbs(ctx, [{ name: u.insights, path: 'insights/' }, { name: a.title, path: ctx.path }])}
<p class="post-meta"><time datetime="${a.date}">${fmtDate(lang, a.date)}</time>${upd}<span aria-hidden="true">·</span>${a.read} ${u.minRead}</p>
<h1>${a.title}</h1>
<p class="page-lead">${a.desc}</p>
${byline}
</div></header>
<div class="section-tight"><div class="container narrow prose">
${tocBox}
${blocks.map((b) => (/^<(h[23]|ul|ol|table|div|aside|blockquote)/.test(b) ? b : `<p>${b}</p>`)).join('\n')}
${a.cta ? articleCta(ctx) : ''}
${authorBox}
${svcBox}
${src}
<p class="back"><a class="link-arrow" href="${url(lang, 'insights/')}">${u.backToInsights}${I.ui.arrow}</a></p>
</div></div>
</article>
${finalCta(ctx)}`;
  const at = strip(a.metaTitle || a.title); const metaTitle = at.length + 10 <= 65 ? `${at} | ZY IMMO` : at;
  return layout(ctx, { meta: { title: metaTitle, description: strip(a.desc) }, body, key: 'article', ogType: 'article' });
}

function contact(ctx) {
  const { c, cfg } = ctx; const p = c.contact; const u = c.ui; const k = cfg.contact; const o = cfg.registeredOffice;
  const direct = [
    k.email && `<li>${I.ui.mail}<div><span class="dl">${u.email}</span><a href="mailto:${esc(k.email)}">${esc(k.email)}</a></div></li>`,
    k.telegram && `<li>${I.ui.telegram}<div><span class="dl">${u.telegram}</span><a href="https://t.me/${esc(k.telegram)}" rel="noopener">@${esc(k.telegram)}</a></div></li>`,
    k.phone && `<li>${I.ui.phone}<div><span class="dl">${u.phone}</span><a href="tel:${esc(k.phone.replace(/\s/g, ''))}">${esc(k.phone)}</a></div></li>`,
    k.whatsapp && `<li>${I.ui.phone}<div><span class="dl">${u.whatsapp}</span><a href="https://wa.me/${esc(k.whatsapp)}" rel="noopener">WhatsApp</a></div></li>`,
    o.line1 && `<li>${I.ui.pin}<div><span class="dl">${u.regOffice}</span><span>${esc(o.line1)}<br>${esc(o.postalCode)} ${esc(o.city)}, ${esc(o.country)}</span></div></li>`,
  ].filter(Boolean).join('');
  const body = `
${pageHero(ctx, { trail: [{ name: u.contact, path: 'contact/' }], title: p.h1, lead: p.lead })}
<section class="section bg-ivory form-sec"><div class="container contact-grid">
<div class="form-card">${contactForm(ctx)}</div>
<aside class="contact-aside">
${bookBlock(ctx, 'btn-primary btn-block')}
<h2 class="h-small">${p.asideTitle}</h2>
<p>${p.asideText}</p>
<ul class="direct">${direct}</ul>
<div class="next"><h2 class="h-small">${p.next.t}</h2><ol>${p.next.items.map((x) => `<li>${x}</li>`).join('')}</ol></div>
</aside>
</div></section>`;
  return layout(ctx, { meta: p.meta, body, key: 'contact' });
}

function legal(ctx, key) {
  const { c, cfg, lang } = ctx; const p = c.legal[key]; const u = c.ui; const o = cfg.registeredOffice;
  const vars = {
    legalName: esc(cfg.legalName), regNo: esc(cfg.registrationNumber || ''), email: `<a href="mailto:${esc(cfg.contact.email)}">${esc(cfg.contact.email)}</a>`,
    address: esc(`${o.line1}, ${o.postalCode} ${o.city}, ${o.country}`),
  };
  const fill = (s) => s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
  const body = `
${pageHero(ctx, { trail: [{ name: p.h1, path: ctx.path }], title: p.h1 })}
<section class="section-tight"><div class="container narrow prose">
<p class="small muted">${u.updated}: <time datetime="${cfg.lastUpdatedLegal}">${fmtDate(lang, cfg.lastUpdatedLegal)}</time></p>
${p.body.map((b) => (b.startsWith('<h2') ? b : `<p>${fill(b)}</p>`)).join('\n')}
</div></section>`;
  return layout(ctx, { meta: p.meta, body, key: `legal-${key}` });
}


function landing(ctx, lp) {
  const { c, lang, cfg } = ctx; const u = c.ui; const tg = cfg.contact.telegram;
  ctx.jsonld.push({
    '@context': 'https://schema.org', '@type': 'Service', name: strip(lp.kicker), description: strip(lp.meta.description),
    areaServed: { '@type': 'Country', name: 'Cyprus' }, inLanguage: lang,
    provider: { '@type': 'Organization', name: cfg.legalName, url: `${cfg.siteUrl}/` }, url: ctx.abs(lang, ctx.path),
  });
  const tgBtn = tg ? `<a class="btn btn-ghost-light" href="https://t.me/${esc(tg)}" rel="noopener">Telegram @${esc(tg)}</a>` : '';
  const body = `
<section class="hero lp-hero">
<div class="container lp-grid">
<div class="hero-text">
<p class="kicker kicker-light">${lp.kicker}</p>
<h1 class="lp-h1">${lp.h1}</h1>
<p class="hero-sub">${lp.sub}</p>
<div class="btn-row">${btn('#lp-form', lp.ctaLabel, 'btn-light')}${tgBtn}</div>
</div>
<div class="lp-card"><ul class="ticks">${lp.points.map((x) => `<li>${I.ui.check}<span>${x}</span></li>`).join('')}</ul></div>
</div>
</section>

<section class="section" aria-labelledby="pain-title"><div class="container">
<div class="section-head"><h2 id="pain-title">${lp.painTitle}</h2></div>
<ul class="scope lp-pains">${lp.pains.map((x) => `<li class="reveal"><h3>${x.t}</h3><p>${x.d}</p></li>`).join('')}</ul>
</div></section>

<section class="section bg-ivory" aria-labelledby="offer-title"><div class="container lp-offer">
<div class="doc-group reveal"><h2 id="offer-title" class="h-offer">${lp.offerTitle}</h2><ul class="ticks">${lp.offer.map((x) => `<li>${I.ui.check}<span>${x}</span></li>`).join('')}</ul></div>
<div><h2 class="h-offer">${u.journeyTitle}</h2><ol class="journey journey-1">${lp.steps.map((j, i) => `<li class="reveal"><span class="j-n">${String(i + 1).padStart(2, '0')}</span><div><h3>${j.t}</h3><p>${j.d}</p></div></li>`).join('')}</ol></div>
</div></section>

${rolesSection(ctx, lp.roles)}

<section class="section-tight"><div class="container"><div class="not lp-honest reveal"><h2>${lp.honestTitle}</h2><ul class="crosses">${lp.honest.map((x) => `<li><span class="x" aria-hidden="true"></span><span>${x}</span></li>`).join('')}</ul></div></div></section>

<section class="section bg-ivory form-sec" id="lp-form" aria-labelledby="lpf-title"><div class="container form-layout">
<div class="form-intro"><h2 id="lpf-title">${lp.formTitle}</h2><p class="lead">${lp.formLead}</p>${tg ? `<p class="lp-tg">${u.telegram}: <a class="link" href="https://t.me/${esc(tg)}" rel="noopener">@${esc(tg)}</a></p>` : ''}${bookBlock(ctx)}</div>
<div class="form-card">${contactForm(ctx, { service: lp.service, landing: lp.slug })}</div>
</div></section>

${faqBlock(ctx, lp.faq, u.faqTitle, 'bg-white')}
${finalCta(ctx)}`;
  // Ads landing pages are noindex so they don't compete with the main service pages in organic search.
  return layout(ctx, { meta: lp.meta, body, key: `lp-${lp.slug}`, noindex: true });
}

function notFound(ctx) {
  const { c, lang, url } = ctx; const p = c.notFound; const u = c.ui;
  const body = `<section class="section nf"><div class="container narrow">
<p class="nf-code" aria-hidden="true">404</p>
<h1>${p.h1}</h1><p class="page-lead">${p.lead}</p>
<div class="btn-row">${btn(url(lang, ''), u.backHome)}${btn(url(lang, 'services/'), u.ctaSecondary, 'btn-ghost', false)}</div>
<div class="nf-langs">${ctx.cfg.languages.filter((l) => l !== lang).map((l) => `<a class="link" href="${url(l, '')}" hreflang="${l}" lang="${l}">${ctx.all[l].ui.backHome} (${ctx.all[l].short})</a>`).join('')}</div>
</div></section>`;
  return layout(ctx, { meta: p.meta, body, key: 'notfound', noindex: true });
}

module.exports = { landing, home, servicesIndex, servicePage, residencePage, about, insightsIndex, article, contact, legal, notFound, esc };
