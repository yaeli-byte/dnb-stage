
(function () {
  if (window.__apply) return;
  var dlg = null;
  function make() {
    if (dlg) return dlg;
    if (!window.__popup || !window.__popup.create) return null;
    dlg = window.__popup.create({
      id: 'ap', variant: 'tall', stars: true, title: 'הגשת מועמדות', lede: '', submit: 'שליחת מועמדות',
      fields: [
        { label: 'שם פרטי', ph: 'ישראל', name: 'first' },
        { label: 'שם משפחה', ph: 'ישראלי', name: 'last' },
        { label: 'אימייל', ph: 'name@company.com', name: 'email', type: 'email', ltr: true },
        { label: 'טלפון', ph: '050-0000000', name: 'phone', type: 'tel', ltr: true, req: false },
        { label: 'פרופיל לינקדאין (לא חובה)', ph: 'linkedin.com/in/…', name: 'linkedin', type: 'url', ltr: true, req: false },
        { label: 'קורות חיים', kind: 'file', ph: 'צרפו קובץ - PDF או Word', pick: 'בחירת קובץ', accept: '.pdf,.doc,.docx', name: 'cv', req: false },
        { label: 'ספרו לנו עליכם (לא חובה)', kind: 'area', ph: 'כמה מילים על הניסיון שלכם', name: 'about', req: false }
      ],
      consent: 'אני מאשר/ת את <a href="https://dbisrael.co.il/privacy-policy/" target="_blank" rel="noopener">מדיניות הפרטיות</a> ואת שמירת קורות החיים שלי לצורך גיוס.',
      consentError: 'יש לאשר את מדיניות הפרטיות כדי להמשיך.', error: 'יש להשלים את השדות המסומנים.',
      sent: { title: 'תודה, קיבלנו!', text: 'קורות החיים שלך אצלנו. אם נמצא התאמה, נחזור אליך בהקדם.', button: 'סגירה' },
      onSubmit: function (data) { document.dispatchEvent(new CustomEvent('apply:lead', { detail: data })); }   
    });
    return dlg;
  }
  function role() { var h = document.querySelector('h1'); return h ? h.textContent.trim() : ''; }
  function open(from, title) {
    var d = make(); if (!d) return;
    d.open(from, { lede: title ? 'המשרה: ' + title : 'השאירו פרטים וקורות חיים, ונחזור אליכם כשתיפתח משרה מתאימה.' });
  }
  function close() { if (dlg) dlg.close(); }
  function wire(root) {
    [].forEach.call((root || document).querySelectorAll('a,button'), function (el) {
      if (el.dataset.apWired || el.closest('.cu')) return;
      var t = (el.textContent || '').replace(/\s+/g, ' ').trim();
      var job = /^הגשת מועמדות/.test(t), cvband = /^שליחת קורות חיים/.test(t);
      if (!job && !cvband) return;
      el.dataset.apWired = '1';
      el.addEventListener('click', function (ev) { ev.preventDefault(); open(el, job ? role() : ''); });
    });
  }
  wire();
  new MutationObserver(function () { wire(); }).observe(document.body, { childList: true, subtree: true });
  window.__apply = { open: open, close: close, wire: wire };
})();
