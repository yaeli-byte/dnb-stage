
(function () {
  var dlg = null, tries = 0;
  function make() {
    if (dlg) return dlg;
    if (!window.__popup || !window.__popup.create) return null;
    dlg = window.__popup.create({
      id: 'pn', variant: 'wide', art: false, grid: true, stars: true, eyebrow: 'לשכת אשראי', title: 'פניות הציבור',
      lede: 'יש לכם שאלה או תלונה? מלאו את הפרטים ונחזור אליכם.',
      fields: [
        { label: 'שם מלא', name: 'name', msg: 'יש למלא שם מלא' },
        { label: 'תעודת זהות', name: 'id', v: 'id', msg: 'יש למלא מספר תעודת זהות תקין' },
        { label: 'כתובת', name: 'address', req: false },
        { label: 'עיר', name: 'city', req: false },
        { label: 'טלפון', name: 'phone', type: 'tel', v: 'tel', ltr: true, msg: 'יש למלא מספר טלפון תקין' },
        { label: 'מייל', name: 'email', type: 'email', v: 'mail', ltr: true, msg: 'יש למלא כתובת מייל תקינה' },
        { label: 'נושא', name: 'subject', full: true, msg: 'יש למלא נושא' },
        { label: 'תיאור', name: 'description', kind: 'area', full: true, msg: 'יש לתאר את הפנייה' }
      ],
      note: 'לידיעתך, עפ"י ההוראה, משך הזמן המרבי למתן תשובה סופית של הלשכה לכל תלונה לא יעלה על 30 ימים ממועד קבלת התלונה. עם זאת, בנסיבות חריגות לממונה על פניות הציבור תהיה סמכות להאריך את מועד האמור ב15 ימים נוספים.',
      consent: 'הנני מאשר כי כל הפרטים שמסרתי לעיל הינם נכונים ומלאים והנני רשאי למסרם. ידוע לי כי הפרטים המבוקשים נדרשים לצורך המשך הטיפול ולא חלה עלי חובה חוקית למסרם, וכי פרטים אלו יוחזקו, כולם או חלקם, במאגרי המידע של הלשכה.',
      consentError: 'יש לאשר את הצהרת הנכונות כדי להמשיך.', error: 'יש להשלים את השדות המסומנים.',
      submit: 'שליחה',
      sent: { title: 'תודה, הפרטים התקבלו', text: 'הפנייה הועברה לממונה על פניות הציבור בלשכת האשראי.', button: 'סגירה' },
      onSubmit: function (data) { document.dispatchEvent(new CustomEvent('pniyot:submit', { detail: data })); }   
    });
    return dlg;
  }
  function open(e, from) {
    if (e && e.preventDefault) e.preventDefault();
    var d = make();
    if (!d) { if (tries++ < 20) setTimeout(function () { open(null, from); }, 250); return; }   
    d.open(from || document.activeElement);
  }
  window.__pniyot = { open: open, close: function () { if (dlg) dlg.close(); } };
  function wire() {
    [].slice.call(document.querySelectorAll('h3')).forEach(function (h) {
      var t = h.textContent.trim(), card = h.closest('a') || h.parentElement; if (!card || card.dataset.pnWired) return;
      if (t === 'פניות הציבור') { card.dataset.pnWired = '1'; card.style.cursor = 'pointer'; if (card.tagName === 'A') card.setAttribute('href', '#pniyot'); card.setAttribute('role', card.tagName === 'A' ? 'link' : 'button'); card.addEventListener('click', function (e) { open(e, card); }); }
      if (t === 'אמנת השירות') { card.dataset.pnWired = '1'; card.style.cursor = 'pointer'; if (card.tagName === 'A') { card.setAttribute('href', 'sla.html'); } else { card.setAttribute('role', 'link'); card.setAttribute('tabindex', '0'); card.addEventListener('click', function () { location.href = 'sla.html'; }); card.addEventListener('keydown', function (e) { if (e.key === 'Enter') location.href = 'sla.html'; }); } }
    });
    if (location.hash === '#pniyot') open();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire); else wire();
})();
