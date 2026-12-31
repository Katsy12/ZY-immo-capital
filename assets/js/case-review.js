/* Strategic Case Review questionnaire: shows follow-up questions only where they apply. Nothing is sent from here. */
(function () {
  var f = document.getElementById('cf'); if (!f) return;
  function checked(n) { var e = f.querySelector('[name="' + n + '"]:checked'); return e ? e.value : ''; }
  function show(id, on) { var el = document.getElementById(id); if (el) el.hidden = !on; }
  function update() {
    var svc = (f.querySelector('[name="service"]') || {}).value || '';
    var personal = ['relocation-residence', 'non-dom', 'private-client', 'unsure'].indexOf(svc) >= 0;
    var hc = checked('has_companies');
    show('cr-reloc', personal);
    show('cr-family', personal);
    show('cr-companies', hc === 'Yes' || hc === 'Planning to');
    show('cr-event', checked('planned_event') === 'Yes' || checked('planned_event') === 'Possibly');
    show('cr-assets', checked('has_assets') === 'Yes');
  }
  f.addEventListener('change', update);
  update(); setTimeout(update, 400);
})();
