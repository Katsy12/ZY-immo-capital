/* ZY IMMO site script: navigation, language memory, reveal, cookie consent, forms. No dependencies. */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  root.classList.add('js');

  var DATA = {};
  try { DATA = JSON.parse(doc.getElementById('zy-data').textContent); } catch (e) {}
  var T = (DATA.t && DATA.t.form) || {};
  // form delivery: Web3Forms (replaced FormSubmit on 23 Dec 2026 after its outage); emails go to info@zyimmo.com
  var W3F_KEY = '5fc4ff16-ca78-40a5-b2c9-75b30f5bd6da';
  if (DATA.endpoint) DATA.endpoint = 'https://api.web3forms.com/submit';

  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------- remember language ---------- */
  if (DATA.lang) store.set('zy_lang', DATA.lang);
  doc.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-lang]');
    if (a) store.set('zy_lang', a.getAttribute('data-lang'));
  });

  /* ---------- header shadow ---------- */
  var header = doc.querySelector('[data-header]');
  var onScroll = function () { if (header) header.classList.toggle('is-scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- mobile menu ---------- */
  var toggle = doc.querySelector('.nav-toggle');
  var nav = doc.getElementById('main-nav');
  function setMenu(open) {
    if (!toggle) return;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    doc.body.classList.toggle('nav-open', open);
    if (open) { var f = nav.querySelector('a,button'); if (f) f.focus(); }
  }
  if (toggle) toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });

  /* ---------- services submenu ---------- */
  var subItem = doc.querySelector('.has-sub');
  var subBtn = subItem && subItem.querySelector('.sub-toggle');
  function setSub(open) {
    if (!subBtn) return;
    subItem.classList.toggle('open', open);
    subBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (subBtn) {
    subBtn.addEventListener('click', function () { setSub(subBtn.getAttribute('aria-expanded') !== 'true'); });
    if (window.matchMedia('(hover:hover) and (min-width:1181px)').matches) {
      subItem.addEventListener('mouseenter', function () { subBtn.setAttribute('aria-expanded', 'true'); });
      subItem.addEventListener('mouseleave', function () { setSub(false); });
    }
    subItem.addEventListener('focusout', function (e) {
      if (window.innerWidth > 1180 && !subItem.contains(e.relatedTarget)) setSub(false);
    });
    var cur = subItem.querySelector('.sub a[aria-current]');
    if (cur && window.innerWidth <= 1180) setSub(true);
  }
  doc.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (subItem && subItem.classList.contains('open') && window.innerWidth > 1180) { setSub(false); subBtn.focus(); }
    else if (doc.body.classList.contains('nav-open')) { setMenu(false); toggle.focus(); }
  });
  doc.addEventListener('click', function (e) {
    if (subItem && window.innerWidth > 1180 && !subItem.contains(e.target)) setSub(false);
  });
  if (nav) nav.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (a && doc.body.classList.contains('nav-open') && a.getAttribute('href').indexOf('#') !== 0) setMenu(false);
  });
  window.addEventListener('resize', function () { if (window.innerWidth > 1180 && doc.body.classList.contains('nav-open')) setMenu(false); });

  /* ---------- reveal on scroll ---------- */
  var reveals = doc.querySelectorAll('.reveal');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || reduce) {
    reveals.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    reveals.forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });
    // safety net: never leave content hidden
    setTimeout(function () { reveals.forEach(function (el) { if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('in'); }); }, 1200);
  }

  /* ---------- insights topic filter ---------- */
  var tf = doc.querySelector('.topic-filter');
  if (tf) tf.addEventListener('click', function (e) {
    var b = e.target.closest('[data-topic]'); if (!b) return;
    var t = b.getAttribute('data-topic');
    tf.querySelectorAll('.chip').forEach(function (c) { c.classList.toggle('is-on', c === b); c.setAttribute('aria-pressed', c === b ? 'true' : 'false'); });
    doc.querySelectorAll('.posts .post').forEach(function (p) { p.hidden = !!t && p.getAttribute('data-topic') !== t; if (!p.hidden) p.classList.add('in'); });
  });

  /* ---------- cookie consent ---------- */
  var banner = doc.querySelector('[data-cookie]');
  /* ---------- analytics, consent and lead source (Dec 2026) ----------
     Nothing below loads Google or Microsoft scripts, or writes analytics storage, until the visitor accepts
     analytics in the cookie banner. Events carry no personal data: only funnel, form type, language, file. */
  var A = DATA.analytics || {};
  var FUNNEL_PAGE = (doc.body && doc.body.getAttribute('data-funnel')) || 'general';
  var FORM_META = {
    roadmap: ['new_business_setup', 'roadmap_request'],
    'company-support': ['existing_company_support', 'initial_assessment'],
    consultation: [null, 'consultation_request'],
    'nondom-calc': ['non_dom', 'nondom_calc'],
    contact: [null, 'contact'],
    diagnostic: [null, 'diagnostic']
  };
  function formMeta(name) {
    var m = FORM_META[name] || [null, name || 'contact'];
    return { funnel_type: m[0] || FUNNEL_PAGE, form_type: m[1] };
  }
  window.zyFormMeta = formMeta;
  function hasConsent() { return store.get('zy_consent') === 'analytics'; }
  var SAFE = ['funnel_type', 'form_type', 'site_language', 'file_name', 'result', 'content_type'];
  function zyTrack(name, params, adsLabel) {
    if (!hasConsent() || !window.gtag) return;
    var p = { funnel_type: FUNNEL_PAGE, site_language: DATA.lang || '' }, k;
    params = params || {};
    for (k in params) if (SAFE.indexOf(k) >= 0 && params[k] != null) p[k] = String(params[k]).slice(0, 100);
    if (A.googleAnalyticsId) window.gtag('event', name, p);
    if (A.googleAdsId && adsLabel) window.gtag('event', 'conversion', { send_to: A.googleAdsId + '/' + adsLabel });
    if (window.clarity) window.clarity('event', name);
  }
  window.zyTrack = zyTrack;

  /* Lead source: utm_* parameters and ad click ids. Without consent they only travel in the page address
     (nothing is stored on the device); after analytics consent the first visit is kept in localStorage for 90 days. */
  var UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id'];
  var CLICK = ['gclid', 'gbraid', 'wbraid', 'fbclid', 'msclkid'];
  var qs = {};
  try { new URLSearchParams(location.search).forEach(function (v, k) { if ((UTM.indexOf(k) >= 0 || CLICK.indexOf(k) >= 0) && v) qs[k] = v.slice(0, 150); }); } catch (e) {}
  function refHost() {
    try { var h = new URL(doc.referrer).hostname; return h && h !== location.hostname ? h.replace(/^www\./, '') : ''; } catch (e) { return ''; }
  }
  function sourceFromRef(h) {
    if (!h) return ['(direct)', '(none)'];
    if (/(^|\.)(google|bing|yandex|duckduckgo|yahoo|ecosia|baidu)\./.test(h)) return [h.replace(/^(.*\.)?(google|bing|yandex|duckduckgo|yahoo|ecosia|baidu)\..*$/, '$2'), 'organic'];
    if (/(facebook|instagram|linkedin|threads|(^|\.)t\.co$|(^|\.)x\.com$|twitter|(^|\.)t\.me$|telegram|youtube|tiktok|vk\.com)/.test(h)) return [h, 'social'];
    return [h, 'referral'];
  }
  function touchNow() {
    var h = refHost(), sm = sourceFromRef(h), click = '';
    CLICK.forEach(function (c) { if (!click && qs[c]) click = c + ':' + qs[c]; });
    var gads = /^(gclid|gbraid|wbraid):/.test(click);
    return {
      source: qs.utm_source || (gads ? 'google' : sm[0]),
      medium: qs.utm_medium || (gads ? 'cpc' : sm[1]),
      campaign: qs.utm_campaign || '', term: qs.utm_term || '', content: qs.utm_content || '',
      landing_page: location.pathname, referrer: h, click_id: click, date: new Date().toISOString().slice(0, 10)
    };
  }
  var ATTR_KEY = 'zy_attr', ATTR_DAYS = 90;
  function storedTouch() {
    try { var t = JSON.parse(store.get(ATTR_KEY) || 'null'); if (t && Date.now() - t.ts < ATTR_DAYS * 864e5) return t; } catch (e) {}
    return null;
  }
  function rememberTouch() {
    if (!hasConsent()) return;
    var now = touchNow(), first = storedTouch();
    if (!first) { now.ts = Date.now(); store.set(ATTR_KEY, JSON.stringify(now)); return; }
    if (now.referrer || Object.keys(qs).length) {
      first.last = { source: now.source, medium: now.medium, campaign: now.campaign, landing_page: now.landing_page, date: now.date };
      store.set(ATTR_KEY, JSON.stringify(first));
    }
  }
  function forgetTouch() { try { localStorage.removeItem(ATTR_KEY); } catch (e) {} }
  // Without stored consent, campaign parameters are carried to the next page through internal link addresses only.
  if (Object.keys(qs).length && !storedTouch()) {
    var carry = Object.keys(qs).map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(qs[k]); }).join('&');
    doc.querySelectorAll('a[href^="/"]').forEach(function (a) {
      var h = a.getAttribute('href');
      if (/^\/\//.test(h) || /^\/assets\//.test(h) || /^\/[^?#]*\.[a-z0-9]{2,5}(?:[?#]|$)/i.test(h) || /[?&](utm_|gclid|fbclid)/.test(h)) return;
      var i = h.indexOf('#'), base = i >= 0 ? h.slice(0, i) : h, hash = i >= 0 ? h.slice(i) : '';
      a.setAttribute('href', base + (base.indexOf('?') >= 0 ? '&' : '?') + carry + hash);
    });
  }
  function gaClientId() {
    var m = doc.cookie.match(/(?:^|;\s*)_ga=GA\d\.\d\.(\d+\.\d+)/);
    return m ? m[1] : '';
  }
  // Fields added to every enquiry email. They go to info@zyimmo.com only, never to Google.
  window.zyLeadSource = function (formName) {
    var t = storedTouch(), basis = 'first visit (stored with analytics consent)';
    if (!t) { t = touchNow(); basis = hasConsent() ? 'this visit' : 'this page only (no analytics consent)'; }
    var o = {
      lead_funnel: formMeta(formName).funnel_type,
      src_source: t.source, src_medium: t.medium, src_campaign: t.campaign, src_term: t.term, src_content: t.content,
      src_landing_page: t.landing_page, src_referrer: t.referrer, src_click_id: t.click_id, src_first_visit: t.date,
      src_basis: basis
    };
    if (t.last) o.src_latest_visit = [t.last.source, t.last.medium, t.last.campaign, t.last.landing_page, t.last.date].join(' | ');
    if (hasConsent()) o.ga_client_id = gaClientId();
    Object.keys(o).forEach(function (k) { if (!o[k]) delete o[k]; });
    return o;
  };

  function loadAnalytics() {
    rememberTouch();
    if (A.plausibleDomain && !doc.getElementById('pl-script')) {
      var s = doc.createElement('script'); s.id = 'pl-script'; s.defer = true;
      s.setAttribute('data-domain', A.plausibleDomain); s.src = 'https://plausible.io/js/script.js'; doc.head.appendChild(s);
    }
    var gid = A.googleAnalyticsId || A.googleAdsId;
    if (gid && !doc.getElementById('ga-script')) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      // The visitor has just accepted analytics and Google Ads measurement. Ad personalisation is not part of that consent.
      window.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'denied' });
      window.gtag('js', new Date());
      if (A.googleAnalyticsId) window.gtag('config', A.googleAnalyticsId, { content_group: FUNNEL_PAGE, funnel_type: FUNNEL_PAGE });
      if (A.googleAdsId) window.gtag('config', A.googleAdsId);
      var g = doc.createElement('script'); g.id = 'ga-script'; g.async = true;
      g.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(gid); doc.head.appendChild(g);
    }
    if (A.clarityId && !window.clarity) {
      (function (c, l, r, t, y) {
        c[r] = c[r] || function () { (c[r].q = c[r].q || []).push(arguments); };
        t = l.createElement('script'); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + encodeURIComponent(y);
        l.head.appendChild(t);
      })(window, doc, 'clarity', 'script', A.clarityId);
      window.clarity('consent');
    }
  }
  // The visitor withdrew consent: stop sending, delete analytics cookies and the stored lead source.
  function revokeAnalytics() {
    if (window.gtag) window.gtag('consent', 'update', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    if (window.clarity) { try { window.clarity('consent', false); } catch (e) {} }
    forgetTouch();
    var host = location.hostname, parts = host.split('.'), doms = ['', host];
    for (var i = 1; i < parts.length - 1; i++) doms.push('.' + parts.slice(i).join('.'));
    doc.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (!/^(_ga|_gid|_gat|_gcl_|_clck|_clsk)/.test(n)) return;
      doms.forEach(function (d) { doc.cookie = n + '=; Max-Age=0; path=/' + (d ? '; domain=' + d : ''); });
    });
  }
  doc.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    if (e.target.closest('a[href*="t.me/"]')) zyTrack('contact_telegram', { content_type: 'telegram' }, A.googleAdsTelegramLabel);
    if (e.target.closest('a[href*="calendly.com"]')) zyTrack('book_consultation', { form_type: 'calendly' }, A.googleAdsBookingLabel);
    var d = e.target.closest('a[href*="zyimmo-cyprus-setup-roadmap-"]');
    if (d) zyTrack('roadmap_download', { funnel_type: 'new_business_setup', form_type: 'roadmap_request', file_name: d.getAttribute('href').split('/').pop() });
    var f = e.target.closest('[data-funnel-link]');
    if (f) zyTrack('select_funnel', { funnel_type: f.getAttribute('data-funnel-link'), content_type: 'funnel_entry' });
  });
  /* Floating Telegram button (all pages) */
  (function () {
    if (doc.querySelector('.tg-float')) return;
    var L = { en: 'Message me on Telegram', ru: 'Написать в Telegram', de: 'Auf Telegram schreiben' };
    var lbl = L[DATA.lang] || L.en;
    var a = doc.createElement('a');
    a.className = 'tg-float'; a.href = 'https://t.me/inna_zyimmo'; a.target = '_blank'; a.rel = 'noopener';
    a.setAttribute('aria-label', lbl + ' (@inna_zyimmo)');
    a.innerHTML = '<span class="tg-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="#fff"><path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z"/></svg></span><span class="tg-lbl">' + lbl + '</span>';
    doc.body.appendChild(a);
  })();
  var consent = store.get('zy_consent');
  if (consent === 'analytics') loadAnalytics();
  if (banner && DATA.cookieBanner && !consent) banner.hidden = false;
  if (banner) banner.addEventListener('click', function (e) {
    var b = e.target.closest('[data-consent]'); if (!b) return;
    var v = b.getAttribute('data-consent'), was = store.get('zy_consent'); store.set('zy_consent', v);
    banner.hidden = true;
    if (v === 'analytics') loadAnalytics(); else if (was === 'analytics') revokeAnalytics();
  });
  doc.querySelectorAll('[data-cookie-settings]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!banner) return; banner.hidden = false;
      var f = banner.querySelector('button'); if (f) f.focus();
    });
  });

  /* ---------- forms ---------- */
  var loadedAt = Date.now();
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  /* Temporary / throwaway inboxes: refused so checklist leads leave a real address. */
  var DISPOSABLE = 'mailinator.com guerrillamail.com guerrillamail.net guerrillamail.org guerrillamailblock.com sharklasers.com grr.la pokemail.net spam4.me 10minutemail.com 10minutemail.net 10minemail.com temp-mail.org temp-mail.io tempmail.com tempmail.net tempmail.dev tempmail.plus tempmailo.com tempmail.email tmpmail.org tmpmail.net tempr.email mytemp.email yopmail.com yopmail.net yopmail.fr trashmail.com trashmail.de trashmail.net throwawaymail.com getnada.com nada.email dispostable.com maildrop.cc mailnesia.com mintemail.com mohmal.com emailondeck.com fakeinbox.com spamgourmet.com discard.email mailcatch.com inboxkitten.com moakt.com burnermail.io emailfake.com fakemail.net mail.tm mail.gw byom.de wegwerfmail.de einrot.com spambog.com mailtemp.net linshiyouxiang.net 1secmail.com 1secmail.org 1secmail.net esiix.com wwjmp.com xojxe.com yoggm.com kzccv.com qiott.com cuvox.de armyspy.com dayrep.com fleckens.hu gustr.com jourrapide.com rhyta.com superrito.com teleworm.us emailnax.com tempinbox.com getairmail.com mailpoof.com tempmailaddress.com fakemailgenerator.com dropmail.me minuteinbox.com'.split(' ');
  var DISPOSABLE_TLD = /\.(click)$/;
  var DISPOSABLE_MSG = { en: 'Please use your permanent email address. Temporary addresses aren\'t accepted.', ru: 'Пожалуйста, укажите вашу постоянную почту. Временные адреса мы не принимаем.', de: 'Bitte verwenden Sie Ihre dauerhafte E-Mail-Adresse. Temporäre Adressen werden nicht akzeptiert.' };
  function isDisposable(v) {
    var d = (v.split('@')[1] || '').toLowerCase();
    if (DISPOSABLE_TLD.test(d)) return true;
    for (var i = 0; i < DISPOSABLE.length; i++) { var x = DISPOSABLE[i]; if (d === x || d.slice(-(x.length + 1)) === '.' + x) return true; }
    return false;
  }
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var checkSvg = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.2 4.2L19 7"/></svg>';
  var warnSvg = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><path d="M12 7v6M12 17h.01"/></svg>';

  // preselect service from ?service=
  try {
    var q = new URLSearchParams(location.search).get('service');
    var sel = q && doc.querySelector('select[name="service"]');
    if (sel && sel.querySelector('option[value="' + q.replace(/[^a-z-]/g, '') + '"]')) sel.value = q;
  } catch (e) {}

  function setError(el, msg) {
    var errId = el.getAttribute('aria-describedby') || '';
    var errEl = doc.getElementById(errId.split(' ').pop());
    if (el.tagName === 'FIELDSET') el.classList.toggle('invalid', !!msg);
    else if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
    if (errEl) errEl.textContent = msg || '';
  }

  function validateField(el) {
    var E = T.errors || {};
    if (el.tagName === 'FIELDSET') {
      var ok = !!el.querySelector('input:checked');
      setError(el, ok ? '' : E.choose); return ok;
    }
    var v = (el.value || '').trim(), msg = '';
    if (el.type === 'checkbox') msg = el.required && !el.checked ? E.consent : '';
    else if (el.required && !v) msg = el.tagName === 'SELECT' ? E.choose : E.required;
    else if (el.type === 'email' && v && !EMAIL.test(v)) msg = E.email;
    else if (el.type === 'email' && v && isDisposable(v)) msg = DISPOSABLE_MSG[DATA.lang] || DISPOSABLE_MSG.en;
    else if (el.type === 'number' && v && (isNaN(+v) || +v < 0 || +v > 20 || +v % 1 !== 0)) msg = E.number;
    setError(el, msg); return !msg;
  }

  function fieldsOf(form) {
    return Array.prototype.slice.call(form.querySelectorAll('input:not([type=hidden]):not([type=radio]):not([name=website]),select,textarea,fieldset[data-required]'));
  }

  function collect(form) {
    var fd = new FormData(form), out = {};
    fd.forEach(function (v, k) {
      if (k === 'website') return;
      v = typeof v === 'string' ? v.trim() : v;
      out[k] = out[k] ? out[k] + ', ' + v : v; // checkbox groups: keep every ticked value
    });
    return out;
  }

  function labelFor(form, name) {
    var el = form.querySelector('[name="' + name + '"]'); if (!el) return name;
    var fs = el.closest('fieldset'); if (fs) return fs.querySelector('legend').textContent.replace(/\*|\(.*\)/g, '').trim();
    var l = form.querySelector('label[for="' + el.id + '"]');
    return l ? l.textContent.replace(/\*|\(.*\)/g, '').trim() : name;
  }

  function readable(form, data) {
    var lines = [];
    Object.keys(data).forEach(function (k) {
      if (['form', 'lang', 'page', 'consent', 'cf-turnstile-response'].indexOf(k) >= 0 || k.charAt(0) === '_' || !data[k]) return;
      var el = form.querySelector('[name="' + k + '"]'), val = data[k];
      if (el && el.tagName === 'SELECT') { var o = el.querySelector('option[value="' + val + '"]'); if (o) val = o.textContent; }
      if (el && el.type === 'radio') { var r = form.querySelector('[name="' + k + '"][value="' + val + '"]'); if (r) val = r.nextElementSibling.textContent; }
      lines.push(labelFor(form, k) + ': ' + val);
    });
    return lines.join('\n');
  }

  function showResult(form, html, warn) {
    var box = form.nextElementSibling;
    box.innerHTML = html; box.hidden = false; box.classList.toggle('is-warn', !!warn);
    form.hidden = true; box.focus();
    box.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
  }

  /* Forms marked data-measure: "form seen" and "first answer" events (sent only with analytics consent, no personal
     data), and the floating Telegram button steps aside while the form is on screen. */
  doc.querySelectorAll('form[data-measure]').forEach(function (form) {
    var ev = form.dataset.measure, seen = false, started = false, meta = formMeta(form.dataset.form);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) {
      var on = en[en.length - 1].isIntersecting;
      doc.body.classList.toggle('form-in-view', on);
      if (on && !seen && hasConsent()) { seen = true; zyTrack(ev + '_view', meta); }
    }, { threshold: [0, 0.15, 0.3] }).observe(form.parentNode);
    form.addEventListener('input', function () { if (!started && hasConsent()) { started = true; zyTrack(ev + '_start', meta); } });
  });

  doc.querySelectorAll('form[data-form]').forEach(function (form) {
    var summary = form.querySelector('.form-summary');
    var btn = form.querySelector('button[type=submit]');
    var busy = false; // one request at a time, and none after a confirmed one
    var requestId = Date.now().toString(36) + Math.random().toString(36).slice(2, 6); // same id if the visitor retries

    fieldsOf(form).forEach(function (el) {
      var ev = el.tagName === 'FIELDSET' || el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'blur';
      el.addEventListener(ev, function () { if (el.getAttribute('aria-invalid') || el.classList.contains('invalid') || ev === 'change') validateField(el); });
      if (ev === 'blur') el.addEventListener('input', function () { if (el.getAttribute('aria-invalid')) validateField(el); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (busy) return;
      var bad = fieldsOf(form).filter(function (el) { return !validateField(el); });
      if (bad.length) {
        summary.textContent = (T.errors || {}).summary; summary.hidden = false;
        var first = bad[0].tagName === 'FIELDSET' ? bad[0].querySelector('input') : bad[0];
        first.focus(); return;
      }
      summary.hidden = true;

      // spam protection: honeypot + minimum fill time
      if (form.querySelector('[name=website]').value) return;
      if (Date.now() - loadedAt < 3000) { summary.textContent = (T.errors || {}).tooFast; summary.hidden = false; return; }

      var data = collect(form);
      // send the visible option text (not internal codes) so the enquiry email reads cleanly
      var sent = {};
      Object.keys(data).forEach(function (k) {
        var v = data[k], el = form.querySelector('[name="' + k + '"]');
        if (el && el.tagName === 'SELECT' && k !== 'form') { var o = el.querySelector('option[value="' + v + '"]'); if (o && v) v = o.textContent.trim(); }
        else if (el && el.type === 'checkbox' && el.closest('fieldset')) {
          v = Array.prototype.map.call(form.querySelectorAll('[name="' + k + '"]:checked'), function (c) { return c.nextElementSibling ? c.nextElementSibling.textContent.trim() : c.value; }).join(', ');
        }
        else if (el && el.type === 'radio') { var r = form.querySelector('[name="' + k + '"][value="' + v + '"]'); if (r && r.nextElementSibling) v = r.nextElementSibling.textContent.trim(); }
        sent[k] = v;
      });
      var formName = data.form || form.dataset.form || 'contact';
      var leadSrc = window.zyLeadSource ? window.zyLeadSource(formName) : {};
      Object.keys(leadSrc).forEach(function (k) { if (!(k in sent)) sent[k] = leadSrc[k]; });
      // optional: the answers that qualify the lead go first in the email, exactly as the visitor gave them (no scoring)
      if (form.dataset.leadSummary) {
        var NA = form.dataset.leadEmpty || '-';
        sent = Object.assign({ message: form.dataset.leadSummary.split(',').map(function (k) { return labelFor(form, k) + ': ' + (sent[k] || NA); }).join('\n') }, sent);
        sent.marketing = sent.marketing || 'no';
        sent.request_id = requestId;
      }
      var mailTo = DATA.email || '';

      if (!DATA.endpoint) {
        var N = T.notConfigured || {};
        var text = readable(form, data);
        var subject = (form.dataset.form === 'contact' ? 'Website enquiry' : 'Residence assessment request') + ' (' + (data.lang || '').toUpperCase() + ')';
        var href = 'mailto:' + mailTo + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text);
        showResult(form,
          '<div class="result-mark">' + warnSvg + '</div><h3>' + esc(N.title) + '</h3><p>' + N.text + '</p>' +
          (mailTo ? '<p><a class="link" href="mailto:' + esc(mailTo) + '">' + esc(mailTo) + '</a></p>' : '') +
          '<div class="btn-row"><a class="btn btn-primary" href="' + esc(href) + '">' + esc(N.mail) + '</a>' +
          '<button type="button" class="btn btn-ghost" data-copy>' + esc(N.copy) + '</button></div>', true);
        var cp = form.nextElementSibling.querySelector('[data-copy]');
        cp.addEventListener('click', function () {
          var done = function () { cp.textContent = N.copied; };
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () {});
        });
        return;
      }

      busy = true; btn.disabled = true; btn.classList.add('is-sending');
      var label = btn.querySelector('.btn-label'), orig = label.textContent; label.textContent = T.sending;
      // never leave the visitor waiting: give up after 25 s and show the error with direct contacts
      var ctrl = window.AbortController ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 25000) : null;
      fetch(DATA.endpoint, {
        method: 'POST', signal: ctrl ? ctrl.signal : undefined,
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(Object.assign({ access_key: W3F_KEY, subject: form.dataset.subject || 'ZY IMMO website: ' + data.form + ' (' + (data.lang || '').toUpperCase() + ')', from_name: 'ZY IMMO website', replyto: data.email, page: location.href, elapsed_ms: Date.now() - loadedAt }, sent))
      }).then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json().catch(function () { return {}; });
      }).then(function (r) {
        // Web3Forms confirms every accepted enquiry with success:true. Anything else (an error, an empty or
        // unreadable answer) counts as not sent, so the visitor never sees a false confirmation.
        if (!r || String(r.success) !== 'true') throw new Error('rejected');
        // fires only after the form service has accepted the submission (HTTP 2xx), never on a button click
        var meta = formMeta(formName);
        zyTrack('generate_lead', meta, A.googleAdsFormLabel);
        if (meta.form_type === 'consultation_request') zyTrack('consultation_request', meta);
        var box = form.nextElementSibling;
        box.setAttribute('data-form-success', meta.form_type); box.setAttribute('data-funnel', meta.funnel_type);
        var S = T.success || {};
        if (form.dataset.download) {
          showResult(form, '<div class="result-mark">' + checkSvg + '</div><h3>' + esc(form.dataset.successTitle) + '</h3><p>' + esc(form.dataset.successText) + '</p><div class="btn-row"><a class="btn btn-primary" href="' + esc(form.dataset.download) + '" target="_blank" rel="noopener">' + esc(form.dataset.downloadLabel) + '</a></div>');
          return;
        }
        showResult(form, '<div class="result-mark">' + checkSvg + '</div><h3>' + esc(form.dataset.successTitle || S.title) + '</h3><p>' + esc(form.dataset.successText || S.text) + '</p>');
      }).catch(function () {
        busy = false;
        var F = T.failed || {};
        var TG = { en: 'or on Telegram', ru: 'или в Telegram', de: 'oder per Telegram' };
        summary.innerHTML = '<strong>' + esc(F.title) + '.</strong> ' + esc(F.text) + (mailTo ? ' <a href="mailto:' + esc(mailTo) + '">' + esc(mailTo) + '</a>' : '') +
          ' ' + (TG[DATA.lang] || TG.en) + ' <a href="https://t.me/inna_zyimmo" target="_blank" rel="noopener">@inna_zyimmo</a>.';
        summary.hidden = false; summary.focus();
      }).then(function () {
        if (timer) clearTimeout(timer);
        btn.disabled = false; btn.classList.remove('is-sending'); label.textContent = orig;
      });
    });
  });
})();
