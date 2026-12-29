/* ZY IMMO Corporate Structure Risk Diagnostic. Questions are in the page; scoring and the result are built here. No dependencies. */
(function () {
  'use strict';
  var doc = document;
  var root = doc.querySelector('[data-diagnostic]');
  if (!root) return;
  var C = {};
  try { C = JSON.parse(doc.getElementById('dg-data').textContent); } catch (e) { return; }
  var M = C.msgs || {};
  var steps = Array.prototype.slice.call(root.querySelectorAll('.dg-step'));
  var bar = root.querySelector('.dg-progress span');
  var resultBox = doc.querySelector('[data-result]');
  var form = doc.getElementById('dg-form');
  var loadedAt = Date.now();
  var cur = 0;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var ARROW = '<svg class="i-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';

  function show(i) {
    steps[cur].hidden = true;
    cur = i;
    steps[cur].hidden = false;
    if (bar) bar.style.width = Math.round(cur / (steps.length - 1) * 100) + '%';
    var focusEl = steps[cur].querySelector('legend, h2') || steps[cur];
    focusEl.setAttribute('tabindex', '-1'); focusEl.focus({ preventScroll: true });
    var top = root.getBoundingClientRect().top + window.scrollY - 110;
    if (Math.abs(window.scrollY - top) > 40) window.scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });
  }

  root.addEventListener('change', function (e) {
    if (e.target.type !== 'radio') return;
    var step = e.target.closest('.dg-step');
    var nx = step && step.querySelector('[data-next]');
    if (nx) nx.disabled = false;
  });
  root.addEventListener('click', function (e) {
    if (e.target.closest('[data-next]')) { if (cur < steps.length - 1) show(cur + 1); }
    else if (e.target.closest('[data-prev]')) { if (cur > 0) show(cur - 1); }
  });

  function band(score, max) {
    var r = score / max;
    return r <= 0.25 ? 'low' : (r <= 0.55 ? 'moderate' : 'elevated');
  }

  function score() {
    var zones = {}, total = 0, max = 0, answers = [];
    root.querySelectorAll('.dg-q').forEach(function (fs, i) {
      var z = fs.getAttribute('data-zone');
      var opts = fs.querySelectorAll('input[type=radio]');
      var top = 0; opts.forEach(function (o) { top = Math.max(top, +o.value); });
      var ch = fs.querySelector('input:checked');
      var v = ch ? +ch.value : 0;
      zones[z] = zones[z] || { s: 0, m: 0 };
      zones[z].s += v; zones[z].m += top; total += v; max += top;
      answers.push({ n: i + 1, z: z, q: fs.getAttribute('data-q'), a: ch ? ch.getAttribute('data-label') : '(no answer)', v: v });
    });
    var out = { zones: {}, answers: answers };
    var worst = 'low';
    Object.keys(zones).forEach(function (z) {
      var b = band(zones[z].s, zones[z].m); out.zones[z] = b;
      if (b === 'elevated') worst = 'elevated'; else if (b === 'moderate' && worst === 'low') worst = 'moderate';
    });
    var overall = band(total, max);
    // one weak area is enough to lift the overall indication
    if (worst === 'elevated' && overall === 'low') overall = 'moderate';
    out.overall = overall;
    return out;
  }

  function renderResult(r, sendFailed) {
    var zones = '';
    Object.keys(C.zones).forEach(function (z) {
      var b = r.zones[z]; if (!b) return;
      var w = b === 'low' ? 25 : (b === 'moderate' ? 60 : 100);
      zones += '<li><h3>' + esc(C.zones[z]) + '</h3><div class="dg-meter" role="img" aria-label="' + esc(C.bands[b]) + '"><i class="' + b + '" style="width:' + w + '%"></i></div><p><strong>' + esc(C.bands[b]) + '.</strong> ' + esc(C.text[z][b]) + '</p></li>';
    });
    resultBox.innerHTML =
      '<p class="kicker">' + esc(M.resultTitle) + '</p>' +
      '<p class="dg-band ' + r.overall + '">' + esc(M.overall) + ': ' + esc(C.bands[r.overall]) + '</p>' +
      '<ul class="dg-zones">' + zones + '</ul>' +
      '<p class="small muted">' + esc(M.disclaimer) + '</p>' +
      (sendFailed ? '<p class="small" style="color:var(--error)">' + esc(M.sendFail) + '</p>' : '') +
      '<div class="cta-panel" style="margin-top:32px"><div><h2>' + esc(M.next) + '</h2><p>' + esc(M.nextText) + '</p><p class="fee-line fee-line-light"><span class="fee-badge">€450</span> ' + esc(C.cta.fee) + '</p></div>' +
      '<div class="cta-actions"><a class="btn btn-light" href="' + esc(C.cta.href) + '">' + esc(C.cta.label) + ARROW + '</a>' +
      '<a class="link-light" href="' + esc(C.checklist) + '" target="_blank" rel="noopener">' + esc(M.pdf) + '</a></div></div>';
    root.hidden = true;
    resultBox.hidden = false;
    resultBox.focus({ preventScroll: true });
    var top = resultBox.getBoundingClientRect().top + window.scrollY - 110;
    window.scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });
  }

  /* ---------- gate form ---------- */
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var DISPOSABLE = /(^|\.)(mailinator\.com|yopmail\.(com|net|fr)|guerrillamail\.(com|net|org)|sharklasers\.com|10minutemail\.(com|net)|temp-mail\.(org|io)|tempmail\.(com|net|dev|plus)|trashmail\.(com|de|net)|getnada\.com|maildrop\.cc|dispostable\.com|mail\.tm|1secmail\.(com|org|net))$/i;
  var summary = form.querySelector('.form-summary');
  function setErr(el, msg) {
    var e = doc.getElementById(el.id + '-err') || (el.name === 'consent' ? doc.getElementById('dg-consent-err') : null);
    if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
    if (e) e.textContent = msg || '';
  }
  function check(el) {
    var v = (el.value || '').trim(), msg = '';
    if (el.type === 'checkbox') msg = el.required && !el.checked ? M.consent : '';
    else if (el.required && !v) msg = M.required;
    else if (el.type === 'email' && v && (!EMAIL.test(v) || DISPOSABLE.test(v.split('@')[1] || ''))) msg = M.email;
    setErr(el, msg); return !msg;
  }
  var fields = Array.prototype.slice.call(form.querySelectorAll('input[required]'));
  fields.forEach(function (el) { el.addEventListener(el.type === 'checkbox' ? 'change' : 'blur', function () { if (el.getAttribute('aria-invalid') || el.type === 'checkbox') check(el); }); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = fields.filter(function (el) { return !check(el); });
    if (bad.length) { summary.textContent = M.summary; summary.hidden = false; bad[0].focus(); return; }
    summary.hidden = true;
    if (form.querySelector('[name=website]').value) return; // honeypot
    var r = score();
    var g = function (n) { var el = form.querySelector('[name="' + n + '"]'); return el ? (el.type === 'checkbox' ? (el.checked ? 'yes' : 'no') : el.value.trim()) : ''; };
    var payload = { access_key: '5fc4ff16-ca78-40a5-b2c9-75b30f5bd6da', subject: 'ZY IMMO website: structure risk diagnostic (' + (doc.documentElement.lang || 'en').slice(0, 2).toUpperCase() + ') ' + C.bands[r.overall], from_name: 'ZY IMMO website', replyto: g('email'), form: 'diagnostic', lang: (doc.documentElement.lang || 'en').slice(0, 2), page: location.href.split('#')[0],
      name: g('name'), email: g('email'), country: g('country'), citizenship: g('citizenship'),
      consent: g('consent'), marketing_consent: g('marketing_consent'),
      result_overall: C.bands[r.overall], elapsed_ms: Date.now() - loadedAt
    };
    Object.keys(C.zones).forEach(function (z) { payload['result_' + C.zones[z]] = C.bands[r.zones[z]]; });
    if (window.zyLeadSource) { var src = window.zyLeadSource('diagnostic'); Object.keys(src).forEach(function (k) { payload[k] = src[k]; }); }
    r.answers.forEach(function (a) { payload['Q' + (a.n < 10 ? '0' : '') + a.n + ' ' + a.q] = a.a; });
    var btn = form.querySelector('button[type=submit]'), label = btn.querySelector('.btn-label'), orig = label.textContent;
    btn.disabled = true; label.textContent = M.sending;
    var ctrl = window.AbortController ? new AbortController() : null;
    if (ctrl) setTimeout(function () { ctrl.abort(); }, 25000);
    fetch('https://api.web3forms.com/submit', { method: 'POST', signal: ctrl ? ctrl.signal : undefined, headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(payload) })
      .then(function (res) { if (!res.ok) throw new Error('HTTP ' + res.status); return res.json().catch(function () { return {}; }); })
      .then(function () {
        // only after the form service accepted the submission; site.js sends nothing without analytics consent
        if (window.zyTrack) window.zyTrack('generate_lead', { form_type: 'diagnostic', result: r.overall });
        renderResult(r, false);
      })
      .catch(function () { renderResult(r, true); })
      .then(function () { btn.disabled = false; label.textContent = orig; });
  });
})();
