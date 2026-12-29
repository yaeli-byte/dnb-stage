
(function () {
  var dlg = null;
  function make() {
    if (dlg || !window.__popup || !window.__popup.create) return dlg;
    dlg = window.__popup.create({
      id: 'ev', title: 'הרשמה לוובינר',
      lede: 'איך לקרוא דוח אשראי עסקי כמו אנליסט · 18 בדצמבר 2026, 11:00 · אונליין',
      fields: [{ label: 'שם מלא', ph: 'ישראל ישראלי', name: 'name' },
               { label: 'אימייל עבודה', ph: 'name@company.com', name: 'email', type: 'email', ltr: true },
               { label: 'שם החברה', ph: 'החברה שלכם', name: 'company' },
               { label: 'תפקיד', ph: 'למשל: מנהל/ת אשראי', name: 'role' }],
      submit: 'להרשמה',
      done: 'נרשמתם! קישור לשידור יישלח למייל שלכם, ותזכורת שעה לפני תחילתו.',
      onSubmit: function (data) { document.dispatchEvent(new CustomEvent('event:register', { detail: data })); }
    });
    return dlg;
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-ev-register]');
    if (!b) return;
    e.preventDefault();
    var d = make(); if (d) { e.stopImmediatePropagation(); d.open(b); }
  }, true);
  var t = 0, iv = setInterval(function () { if (make() || ++t > 60) clearInterval(iv); }, 150);
})();
