/* Renders the checklist PDFs with Chromium (Playwright). Usage: NODE_PATH=<dir with playwright> node tools/checklist/render.js */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const C = require('./content');

const ROOT = path.join(__dirname, '..', '..');
const FONTS = path.join(ROOT, 'src/assets/fonts');
const OUT = path.join(ROOT, 'src/assets/docs');
fs.mkdirSync(OUT, { recursive: true });
const logo = fs.readFileSync(path.join(ROOT, 'src/assets/img/favicon.svg'), 'utf8');

const ff = (fam, file, range = '') => `@font-face{font-family:'${fam}';font-weight:300 700;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS, file)).toString('base64')}) format('woff2')${range}}`;
const css = `
${ff('Cormorant Garamond', 'cormorant-garamond-latin-wght-normal.woff2')}
${ff('Cormorant Garamond', 'cormorant-garamond-latin-ext-wght-normal.woff2', ';unicode-range:U+0100-02BA,U+1E00-1EFF')}
${ff('Cormorant Garamond', 'cormorant-garamond-cyrillic-wght-normal.woff2', ';unicode-range:U+0400-045F')}
${ff('Inter', 'inter-latin-wght-normal.woff2')}
${ff('Inter', 'inter-latin-ext-wght-normal.woff2', ';unicode-range:U+0100-02BA,U+1E00-1EFF')}
${ff('Inter', 'inter-cyrillic-wght-normal.woff2', ';unicode-range:U+0400-045F')}
@page{size:A4;margin:16mm 16mm 18mm}
*{box-sizing:border-box}
body{margin:0;font:9.6pt/1.5 Inter,sans-serif;color:#292D32}
.cover{background:#17263B;color:#F7F6F2;padding:10mm 10mm 9mm}
.brand{display:flex;align-items:center;gap:8px;font:500 12pt/1 'Cormorant Garamond',serif;letter-spacing:.18em}
.brand svg{width:20px;height:20px}
.kicker{margin:10mm 0 3mm;color:#B39A70;font-size:8pt;letter-spacing:.14em;text-transform:uppercase}
h1{font:500 27pt/1.08 'Cormorant Garamond',serif;margin:0 0 5mm;color:#fff}
.lead{font-size:10.2pt;line-height:1.6;max-width:160mm;color:#e9e7e1;margin:0}
.howto{margin:6mm 0 2mm;font-size:8.8pt;color:#7a6644}
h2{font:500 15pt/1.2 'Cormorant Garamond',serif;color:#17263B;margin:6mm 0 2.5mm;padding-bottom:1.5mm;border-bottom:1px solid #B39A70;break-after:avoid}
ul.ck{list-style:none;margin:0;padding:0}
ul.ck li{display:grid;grid-template-columns:5mm 1fr;gap:3mm;padding:2.2mm 0;border-bottom:1px solid #e4e2dc;break-inside:avoid}
.box{width:3.6mm;height:3.6mm;border:1.2px solid #17263B;margin-top:.6mm}
ul.ck strong{display:block;color:#17263B;font-weight:600;font-size:9.8pt}
ul.ck span{color:#4a4e54}
.mist{background:#F7F6F2;border-left:2px solid #B39A70;padding:4mm 5mm;margin-top:6mm;break-inside:avoid}
.mist h2{border:0;margin-top:0}
.mist ol{margin:0;padding-left:5mm}.mist li{margin:1.2mm 0}
.cta{background:#17263B;color:#F7F6F2;padding:6mm 7mm;margin-top:6mm;break-inside:avoid}
.cta h2{color:#fff;border:0;margin:0 0 2mm;padding:0}
.cta p{margin:0 0 3mm;color:#e9e7e1}.cta .contact{color:#B39A70;font-weight:600;margin:0}
.disc{margin-top:5mm;font-size:7.6pt;color:#6b6f75;line-height:1.45}
`;

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
(async () => {
  const b = await chromium.launch();
  for (const [lang, c] of Object.entries(C)) {
    const html = `<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8"><title>${esc(c.file)}</title><style>${css}</style></head><body>
<section class="cover"><div class="brand">${logo.replace(/stroke="[^"]*"/g, 'stroke="#B39A70"')}ZY IMMO</div><p class="kicker">${c.kicker}</p><h1>${esc(c.title)}</h1><p class="lead">${esc(c.lead)}</p></section>
<p class="howto">${esc(c.howTo)}</p>
${c.sections.map((s) => `<h2>${esc(s.t)}</h2><ul class="ck">${s.items.map(([t, d]) => `<li><div class="box"></div><div><strong>${esc(t)}</strong><span>${esc(d)}</span></div></li>`).join('')}</ul>`).join('')}
<div class="mist"><h2>${esc(c.mistakesTitle)}</h2><ol>${c.mistakes.map((m) => `<li>${esc(m)}</li>`).join('')}</ol></div>
<div class="cta"><h2>${esc(c.ctaTitle)}</h2><p>${esc(c.ctaText)}</p><p class="contact">${esc(c.contact)}</p></div>
<p class="disc">${esc(c.disclaimer)}</p>
</body></html>`;
    const p = await b.newPage();
    await p.setContent(html, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    const file = path.join(OUT, `zyimmo-cyprus-checklist-${lang}.pdf`);
    await p.pdf({
      path: file, format: 'A4', printBackground: true, displayHeaderFooter: true,
      headerTemplate: '<span></span>',
      footerTemplate: `<div style="width:100%;font:7pt Helvetica,Arial,sans-serif;color:#8a8d92;padding:0 16mm;display:flex;justify-content:space-between"><span>ZY IMMO Capital Ltd · zyimmo.com</span><span>${c.page} <span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`,
      margin: { top: '16mm', bottom: '18mm', left: '16mm', right: '16mm' },
    });
    await p.close();
    console.log(file, fs.statSync(file).size);
  }
  await b.close();
})();
