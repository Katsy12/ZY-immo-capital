/* ZY IMMO site script: navigation, language memory, reveal, cookie consent, forms. No dependencies. */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  root.classList.add('js');

  var DATA = {};
  try { DATA = JSON.parse(doc.getElementById('zy-data').textContent); } catch (e) {}
  var T = (DATA.t && DATA.t.form) || {};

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
  function loadAnalytics() {
    var a = DATA.analytics || {};
    if (a.plausibleDomain && !doc.getElementById('pl-script')) {
      var s = doc.createElement('script'); s.id = 'pl-script'; s.defer = true;
      s.setAttribute('data-domain', a.plausibleDomain); s.src = 'https://plausible.io/js/script.js'; doc.head.appendChild(s);
    }
    var gid = a.googleAnalyticsId || a.googleAdsId;
    if (gid && !doc.getElementById('ga-script')) {
      var g = doc.createElement('script'); g.id = 'ga-script'; g.async = true;
      g.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(gid); doc.head.appendChild(g);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      if (a.googleAnalyticsId) window.gtag('config', a.googleAnalyticsId, { anonymize_ip: true });
      if (a.googleAdsId) window.gtag('config', a.googleAdsId);
    }
    if (a.clarityId && !window.clarity) {
      (function (c, l, r, t, y) {
        c[r] = c[r] || function () { (c[r].q = c[r].q || []).push(arguments); };
        t = l.createElement('script'); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + encodeURIComponent(y);
        l.head.appendChild(t);
      })(window, doc, 'clarity', 'script', a.clarityId);
      window.clarity('consent');
    }
  }
  function track(label, ev, params) {
    var a = DATA.analytics || {};
    if (window.gtag && a.googleAnalyticsId && ev) window.gtag('event', ev, params || {});
    if (window.clarity && ev) window.clarity('event', ev);
    if (window.gtag && a.googleAdsId && label) window.gtag('event', 'conversion', { send_to: a.googleAdsId + '/' + label });
  }
  doc.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('a[href*="t.me/"]');
    if (t) track((DATA.analytics || {}).googleAdsTelegramLabel, 'contact_telegram');
    var c = e.target.closest && e.target.closest('a[href*="calendly.com"]');
    if (c) track((DATA.analytics || {}).googleAdsBookingLabel, 'book_consultation');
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
    var v = b.getAttribute('data-consent'); store.set('zy_consent', v);
    banner.hidden = true; if (v === 'analytics') loadAnalytics();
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
    var fs = el.closest('fieldset'); if (fs) return fs.querySelector('legend').textContent.replace('*', '').trim();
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

  doc.querySelectorAll('form[data-form]').forEach(function (form) {
    var summary = form.querySelector('.form-summary');
    var btn = form.querySelector('button[type=submit]');

    fieldsOf(form).forEach(function (el) {
      var ev = el.tagName === 'FIELDSET' || el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'blur';
      el.addEventListener(ev, function () { if (el.getAttribute('aria-invalid') || el.classList.contains('invalid') || ev === 'change') validateField(el); });
      if (ev === 'blur') el.addEventListener('input', function () { if (el.getAttribute('aria-invalid')) validateField(el); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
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
        else if (el && el.type === 'radio') { var r = form.querySelector('[name="' + k + '"][value="' + v + '"]'); if (r && r.nextElementSibling) v = r.nextElementSibling.textContent.trim(); }
        sent[k] = v;
      });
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

      btn.disabled = true; btn.classList.add('is-sending');
      var label = btn.querySelector('.btn-label'), orig = label.textContent; label.textContent = T.sending;
      fetch(DATA.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(Object.assign({ _subject: 'ZY IMMO website: ' + data.form + ' (' + (data.lang || '').toUpperCase() + ')', _replyto: data.email, _template: 'table', _captcha: 'false', _url: location.origin + '/', elapsed_ms: Date.now() - loadedAt }, sent))
      }).then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json().catch(function () { return {}; });
      }).then(function (r) {
        // The service accepted the request (HTTP 2xx). FormSubmit may still answer success:"false" while a form
        // awaits activation; the enquiry is stored and forwarded once activated, so it counts as received.
        // Only an explicit validation-type error (Formspree style "errors") is treated as a failure.
        if (r && Array.isArray(r.errors) && r.errors.length) throw new Error('rejected');
        track((DATA.analytics || {}).googleAdsFormLabel, 'generate_lead', { form_type: (form.querySelector('[name="form"]') || {}).value || 'contact' });
        var S = T.success || {};
        if (form.dataset.download) {
          showResult(form, '<div class="result-mark">' + checkSvg + '</div><h3>' + esc(form.dataset.successTitle) + '</h3><p>' + esc(form.dataset.successText) + '</p><div class="btn-row"><a class="btn btn-primary" href="' + esc(form.dataset.download) + '" download target="_blank" rel="noopener">' + esc(form.dataset.downloadLabel) + '</a></div>');
          return;
        }
        showResult(form, '<div class="result-mark">' + checkSvg + '</div><h3>' + esc(form.dataset.successTitle || S.title) + '</h3><p>' + esc(form.dataset.successText || S.text) + '</p>');
      }).catch(function () {
        var F = T.failed || {};
        summary.innerHTML = '<strong>' + esc(F.title) + '.</strong> ' + esc(F.text) + (mailTo ? ' <a href="mailto:' + esc(mailTo) + '">' + esc(mailTo) + '</a>.' : '');
        summary.hidden = false; summary.focus();
      }).then(function () {
        btn.disabled = false; btn.classList.remove('is-sending'); label.textContent = orig;
      });
    });
  });
})();
