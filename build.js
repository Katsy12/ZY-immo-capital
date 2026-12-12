#!/usr/bin/env node
/**
 * ZY IMMO static site build. No dependencies: Node 18+.
 *   node build.js            -> dist/     (production: clean URLs like /en/services/)
 *   node build.js --preview  -> preview/  (relative links to index.html files, for opening locally or in a file-based preview)
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = __dirname;
const PREVIEW = process.argv.includes('--preview');
const BASE = (process.env.BASE || '').replace(/\/$/, ''); // e.g. BASE=/ZY-immo-capital for GitHub Pages without a custom domain
const OUT = path.join(ROOT, PREVIEW ? 'preview' : (process.env.OUT || 'dist'));
const cfg = require('./src/config');
const T = require('./src/templates');
const landings = require('./src/content/landings.js');

if (process.env.LANGS) cfg.languages = process.env.LANGS.split(','); // e.g. LANGS=en for a quick draft build
const all = {};
for (const l of cfg.languages) all[l] = require(`./src/content/${l}.js`);

/* SEO additions (src/content/seo/<lang>.js): search-led titles, H1, guide blocks and extra FAQs per service */
for (const l of cfg.languages) {
  const f = path.join(ROOT, `src/content/seo/${l}.js`);
  if (!fs.existsSync(f)) continue;
  const seo = require(f);
  if (seo.home && seo.home.meta) Object.assign(all[l].home.meta, seo.home.meta);
  for (const [slug, p] of Object.entries(seo.services || {})) {
    const s = all[l].services[slug];
    if (!s) { console.error(`[${l}] seo: unknown service ${slug}`); process.exit(1); }
    if (p.meta) Object.assign(s.meta, p.meta);
    if (p.h1) s.h1 = p.h1;
    if (p.lead) s.lead = p.lead;
    if (p.guide) s.guide = p.guide;
    if (p.table) s.table = p.table;
    if (p.faqAdd && p.faqAdd.length) s.faq = [...(s.faq || []), ...p.faqAdd];
  }
}

/* ---------- consistency check: every language must have the same structure ---------- */
function shape(o, p = '') {
  if (Array.isArray(o)) return [`${p}[${o.length}]`, ...o.flatMap((x, i) => shape(x, `${p}[${i}]`))];
  if (o && typeof o === 'object') return Object.keys(o).flatMap((k) => shape(o[k], p ? `${p}.${k}` : k));
  return [p];
}
const base = new Set(shape(all[cfg.defaultLanguage]));
let problems = 0;
for (const l of cfg.languages) {
  if (l === cfg.defaultLanguage) continue;
  const s = new Set(shape(all[l]));
  for (const k of base) if (!s.has(k)) { console.warn(`[${l}] missing: ${k}`); problems++; }
  for (const k of s) if (!base.has(k)) { console.warn(`[${l}] extra: ${k}`); problems++; }
  all[l].insights.articles.forEach((a, i) => {
    if (a.slug !== all[cfg.defaultLanguage].insights.articles[i].slug) { console.warn(`[${l}] article slug mismatch: ${a.slug}`); problems++; }
  });
}
if (problems) { console.error(`\n${problems} content structure problem(s). Fix them so all languages match.`); process.exit(1); }

/* Dedicated residence-route pages (src/content/residence/<lang>.js), same structure in every language */
for (const l of cfg.languages) {
  const f = path.join(ROOT, `src/content/residence/${l}.js`);
  if (fs.existsSync(f)) all[l].residence = require(f);
}
{
  const ref = all[cfg.defaultLanguage].residence;
  if (ref) for (const l of cfg.languages) {
    const r = all[l].residence;
    const a = new Set(shape(ref)); const b = new Set(r ? shape(r) : []);
    const diff = [...a].filter((k) => !b.has(k)).concat([...b].filter((k) => !a.has(k)));
    if (diff.length || r.pages.map((x) => x.slug).join() !== ref.pages.map((x) => x.slug).join()) { console.error(`[${l}] residence pages differ: ${diff.slice(0, 5).join(', ')}`); process.exit(1); }
  }
}

/* ---------- editorial hub: articles written natively per language (bodies may differ in structure) ---------- */
const hub = require('./src/content/articles/index.js');
// Scheduled publishing: an article dated after the build date stays out of the site until a later build.
const PUBLISH_DATE = process.env.PUBLISH_DATE || new Date().toISOString().slice(0, 10);
for (const l of cfg.languages) {
  all[l].insights.articles.forEach((a) => { if (!a.topic && hub.topics[a.slug]) a.topic = hub.topics[a.slug]; });
  all[l].insights.articles.push(...(hub.articles[l] || []).filter((a) => a.date <= PUBLISH_DATE));
}
// Links to articles that aren't published yet become plain text, so nothing points at a missing page.
{
  const live = new Set(all[cfg.defaultLanguage].insights.articles.map((a) => a.slug));
  for (const l of cfg.languages) for (const a of all[l].insights.articles) {
    a.body = a.body.map((b) => b.replace(/<a href="\.\.\/([a-z0-9-]+)\/">([\s\S]*?)<\/a>/g, (m, slug, txt) => (live.has(slug) ? m : txt)));
  }
  for (const l of cfg.languages) for (const sv of Object.values(all[l].services)) {
    if (sv.guide && sv.guide.note) sv.guide.note = sv.guide.note.replace(/<a href="\.\.\/\.\.\/insights\/([a-z0-9-]+)\/">([\s\S]*?)<\/a>/g, (m, slug, txt) => (live.has(slug) ? m : txt));
  }
}
for (const l of cfg.languages) {
  const ref = all[cfg.defaultLanguage].insights.articles.map((a) => a.slug).join();
  if (all[l].insights.articles.map((a) => a.slug).join() !== ref) { console.error(`[${l}] hub article slugs/order differ from ${cfg.defaultLanguage}`); process.exit(1); }
  for (const a of all[l].insights.articles) for (const k of ['slug', 'date', 'title', 'desc', 'body']) if (!a[k]) { console.error(`[${l}] article ${a.slug} missing ${k}`); process.exit(1); }
}

/* ---------- routes ---------- */
function routes(c) {
  const r = [{ key: 'home', path: '' }, { key: 'services', path: 'services/' }];
  for (const slug of Object.keys(c.services)) r.push({ key: 'service', slug, path: `services/${slug}/` });
  if (c.residence) for (const pg of c.residence.pages) r.push({ key: 'residence', page: pg, path: `services/${c.residence.parent}/${pg.slug}/` });
  r.push({ key: 'about', path: 'about/' }, { key: 'insights', path: 'insights/' });
  for (const a of c.insights.articles) r.push({ key: 'article', article: a, path: `insights/${a.slug}/` });
  r.push({ key: 'contact', path: 'contact/' });
  for (const k of ['privacy', 'terms', 'disclaimer', 'cookies']) r.push({ key: 'legal', legal: k, path: `${k}/` });
  return r;
}

/* ---------- url helpers ---------- */
function makeCtx(lang, pagePath, filePath) {
  const depth = filePath.split('/').length - 1; // segments before index.html
  const up = '../'.repeat(depth);
  return {
    lang, c: all[lang], all, cfg, path: pagePath, preview: PREVIEW, version, jsonld: [],
    url: (l, p) => {
      const [clean, hash] = p.split('#');
      const u = PREVIEW ? `${up}${l}/${clean}index.html` : `${BASE}/${l}/${clean}`;
      return hash !== undefined ? `${u}#${hash}` : u;
    },
    asset: (p) => (PREVIEW ? `${up}assets/${p}` : `${BASE}/assets/${p}`),
    abs: (l, p) => `${cfg.siteUrl}/${l}/${p}`,
  };
}

function write(rel, html) {
  const f = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  // typographic apostrophes in text (don't -> don’t), never inside <script>
  const out = html.split(/(<script[\s\S]*?<\/script>)/).map((part, i) => (i % 2 ? part : part.replace(/([A-Za-zÀ-ÿ])'([A-Za-zÀ-ÿ])/g, '$1\u2019$2'))).join('');
  fs.writeFileSync(f, out);
}

function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name); const d = path.join(dst, e.name);
    if (e.isDirectory()) copyDir(s, d); else fs.copyFileSync(s, d);
  }
}

/* ---------- build ---------- */
fs.rmSync(OUT, { recursive: true, force: true });
const hash = crypto.createHash('md5');
for (const f of ['css/site.css', 'js/site.js']) hash.update(fs.readFileSync(path.join(ROOT, 'src/assets', f)));
const version = hash.digest('hex').slice(0, 8);

copyDir(path.join(ROOT, 'src/assets'), path.join(OUT, 'assets'));
// Files that must sit at the site root (e.g. Google Search Console verification)
if (fs.existsSync(path.join(ROOT, 'src/root'))) copyDir(path.join(ROOT, 'src/root'), OUT);

let count = 0;
const sitemap = [];
for (const lang of cfg.languages) {
  for (const r of routes(all[lang])) {
    const file = `${lang}/${r.path}index.html`;
    const ctx = makeCtx(lang, r.path, file);
    let html;
    switch (r.key) {
      case 'home': html = T.home(ctx); break;
      case 'services': html = T.servicesIndex(ctx); break;
      case 'service': html = T.servicePage(ctx, r.slug); break;
      case 'residence': html = T.residencePage(ctx, r.page); break;
      case 'about': html = T.about(ctx); break;
      case 'insights': html = T.insightsIndex(ctx); break;
      case 'article': html = T.article(ctx, r.article); break;
      case 'contact': html = T.contact(ctx); break;
      case 'legal': html = T.legal(ctx, r.legal); break;
      default: throw new Error(r.key);
    }
    write(file, html); count++;
    if (lang === cfg.defaultLanguage) sitemap.push(r.path);
  }
}

/* Google Ads landing pages (only in the languages defined in landings.js) */
const lpLangs = Object.keys(landings).filter((l) => cfg.languages.includes(l));
const lpBase = landings[lpLangs[0]] || [];
for (const l of lpLangs) {
  if (landings[l].map((x) => x.slug).join() !== lpBase.map((x) => x.slug).join()) { console.error(`[${l}] landing slugs differ`); process.exit(1); }
  for (const lp of landings[l]) {
    const p = `lp/${lp.slug}/`; const file = `${l}/${p}index.html`;
    const ctx = makeCtx(l, p, file); ctx.langs = lpLangs;
    write(file, T.landing(ctx, lp)); count++;
  }
}

/* 404 (English, with links to other languages) */
{
  const ctx = makeCtx(cfg.defaultLanguage, '', PREVIEW ? '404.html' : 'x/404.html');
  if (!PREVIEW) { ctx.url = (l, p) => `${BASE}/${l}/${p}`; ctx.asset = (p) => `${BASE}/assets/${p}`; }
  write('404.html', T.notFound(ctx)); count++;
}

/* Root: language redirect (stored choice > browser language > English) */
{
  const target = PREVIEW ? "l+'/index.html'" : `'${BASE}/'+l+'/'`;
  const links = cfg.languages.map((l) => `<li><a href="${PREVIEW ? `${l}/index.html` : `${BASE}/${l}/`}" hreflang="${l}" lang="${l}">${all[l].name}</a></li>`).join('');
  write('index.html', `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>ZY IMMO | Corporate &amp; Private Client Services in Cyprus</title>
${PREVIEW ? '<meta name="claude:search" content="Preview of the ZY IMMO corporate website in English, Russian and German. Opens the visitor\'s language automatically; navy, ivory and gold private-banking style.">' : ''}
<meta name="description" content="${T.esc(all.en.home.meta.description)}">
<link rel="canonical" href="${cfg.siteUrl}/${cfg.defaultLanguage}/">
<link rel="icon" href="${PREVIEW ? '' : `${BASE}/`}assets/img/favicon.svg" type="image/svg+xml">
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#17263B;color:#F7F6F2;font:16px/1.6 system-ui,sans-serif}ul{list-style:none;padding:0;display:flex;gap:24px}a{color:#F7F6F2}</style>
<script>(function(){var L=${JSON.stringify(cfg.languages)},l=null;try{l=localStorage.getItem('zy_lang')}catch(e){}
if(L.indexOf(l)<0){var n=navigator.languages||[navigator.language||''];for(var i=0;i<n.length;i++){var c=String(n[i]).slice(0,2).toLowerCase();if(L.indexOf(c)>=0){l=c;break}}}
if(L.indexOf(l)<0)l='${cfg.defaultLanguage}';location.replace(${target});})();</script>
</head><body><nav aria-label="Language"><ul>${links}</ul></nav></body></html>`);
}

/* SEO files */
if (!PREVIEW) {
  const today = new Date().toISOString().slice(0, 10);
  const urls = sitemap.map((p) => cfg.languages.map((l) => `  <url>
    <loc>${cfg.siteUrl}/${l}/${p}</loc>
    <lastmod>${today}</lastmod>
${cfg.languages.map((x) => `    <xhtml:link rel="alternate" hreflang="${x}" href="${cfg.siteUrl}/${x}/${p}"/>`).join('\n')}
    <xhtml:link rel="alternate" hreflang="x-default" href="${cfg.siteUrl}/${cfg.defaultLanguage}/${p}"/>
  </url>`).join('\n')).join('\n');
  const lpUrls = lpBase.map((lp) => lpLangs.map((l) => `  <url>
    <loc>${cfg.siteUrl}/${l}/lp/${lp.slug}/</loc>
    <lastmod>${today}</lastmod>
${lpLangs.map((x) => `    <xhtml:link rel="alternate" hreflang="${x}" href="${cfg.siteUrl}/${x}/lp/${lp.slug}/"/>`).join('\n')}
  </url>`).join('\n')).join('\n');
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`);
  write('.nojekyll', '');
  write('robots.txt', `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${cfg.siteUrl}/sitemap.xml\n`);
  fs.copyFileSync(path.join(ROOT, 'server/.htaccess'), path.join(OUT, '.htaccess'));
  if (cfg.formEndpoint === '/api/contact.php') {
    fs.mkdirSync(path.join(OUT, 'api'), { recursive: true });
    fs.copyFileSync(path.join(ROOT, 'server/contact.php'), path.join(OUT, 'api/contact.php'));
  }
}

console.log(`Built ${count} pages in ${cfg.languages.length} languages -> ${path.relative(ROOT, OUT)}/ (assets v${version})`);
