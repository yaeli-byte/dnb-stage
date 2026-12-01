
(function () {
  
  function link() {
    [].slice.call(document.querySelectorAll('a[href="blog-article.html"], #guides a.g-card, #guides .g-card')).forEach(function (c) {
      var tag = c.querySelector('.g-tag p, .bl-chip, [data-tag]');
      var t = tag ? tag.textContent.trim() : '';
      if (t !== 'סקירה') return;
      var a = c.tagName === 'A' ? c : c.closest('a');
      if (a) a.setAttribute('href', 'review.html');
      else { c.style.cursor = 'pointer'; c.onclick = function () { location.href = 'review.html'; }; }
    });
  }
  link(); setTimeout(link, 700); setTimeout(link, 2200);

  var root = document.querySelector('.pg-review');
  if (!root) return;

  
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  function validate(form) {
    var first = null;
    [].slice.call(form.querySelectorAll('.rv-in')).forEach(function (i) {
      var ok = i.value.trim() !== '' && (i.type !== 'email' || EMAIL.test(i.value.trim()));
      i.setAttribute('aria-invalid', ok ? 'false' : 'true');
      if (!ok && !first) first = i;
    });
    var chk = form.querySelector('.rv-chk input'), lab = form.querySelector('.rv-chk');
    if (chk) { lab.toggleAttribute('data-invalid', !chk.checked); if (!chk.checked && !first) first = chk; }
    return first;
  }
  function submit(form) {
    var bad = validate(form);
    var er = form.querySelector('.rv-err');
    if (bad) {
      if (!er) { er = document.createElement('p'); er.className = 'rv-err'; er.setAttribute('role', 'alert'); er.setAttribute('data-invented', ''); er.textContent = 'נא למלא את כל השדות ולאשר את קבלת העדכונים.'; form.appendChild(er); }
      er.hidden = false; bad.focus(); return;
    }
    if (er) er.hidden = true;
    var data = {};
    [].slice.call(form.querySelectorAll('input')).forEach(function (i) { data[i.name] = i.type === 'checkbox' ? i.checked : i.value.trim(); });
    
    document.dispatchEvent(new CustomEvent('review:lead', { detail: data }));
    form.setAttribute('data-sent', '');
    if (!form.querySelector('.rv-pending')) {
      var p = document.createElement('p'); p.className = 'rv-pending'; p.setAttribute('data-invented', '');
      p.setAttribute('role', 'status');
      p.textContent = 'תודה! הסקירה המלאה בדרך אליכם, ונשלחה גם למייל שלכם.';
      form.appendChild(p);
    }
  }
  [].slice.call(root.ownerDocument.querySelectorAll('.rv-form')).forEach(function (form) {
    form.addEventListener('submit', function (e) { e.preventDefault(); submit(form); });
    form.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.tagName === 'INPUT' && e.target.type !== 'checkbox') { e.preventDefault(); submit(form); } });
    var b = form.querySelector('[data-rv-submit]');
    if (b) b.addEventListener('click', function (e) { e.preventDefault(); submit(form); });
    form.addEventListener('input', function (e) { if (e.target.getAttribute && e.target.getAttribute('aria-invalid') === 'true') e.target.setAttribute('aria-invalid', 'false'); });
  });

  
  (function () {
    var gate = root.querySelector('.rv-gate'), form = gate && gate.querySelector('.rv-form');
    if (!gate || !form || document.querySelector('[data-rv-sheet]')) return;
    var cover = gate.firstElementChild, head = form.previousElementSibling;
    var sheet = document.createElement('div');
    sheet.className = 'rv-sheet rv-sheet--modal'; sheet.hidden = true; sheet.setAttribute('data-rv-sheet', '');
    sheet.innerHTML = '<div class="rv-scrim" data-rv-close aria-hidden="true"></div>' +
      '<div role="dialog" aria-modal="true" tabindex="-1" aria-label="הסקירה המלאה, ישר אליכם"><div class="rv-mhead"></div></div>';
    var dlg = sheet.querySelector('[role="dialog"]'), mh = sheet.querySelector('.rv-mhead');
    if (head) mh.appendChild(head);
    var x = document.createElement('button'); x.type = 'button'; x.className = 'rv-close'; x.setAttribute('aria-label', 'סגירה');
    x.innerHTML = '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><g fill="#51606B">' +
      [[1, 1], [11, 1], [3.5, 3.5], [8.5, 3.5], [6, 6], [3.5, 8.5], [8.5, 8.5], [1, 11], [11, 11]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1"/>'; }).join('') + '</g></svg>';
    mh.appendChild(x);
    dlg.appendChild(form);
    root.appendChild(sheet);          // inside .pg-review: the form's own styles are scoped to it
    
    var sub = form.querySelector('[data-rv-submit]'), b = document.createElement('a');
    b.className = 'dnb-btn rv-gate-open'; b.href = '#'; b.setAttribute('data-rv-open', ''); b.setAttribute('role', 'button');
    b.innerHTML = sub ? sub.innerHTML : '<span class="dnb-btn__label">להורדת הסקירה המלאה</span>';
    cover.appendChild(b);
    gate.setAttribute('data-rv-popup', '');
  })();

  
  var sheet = document.querySelector('[data-rv-sheet]');
  if (!sheet) return;
  var dlg = sheet.querySelector('[role="dialog"]'), opener = null;
  function focusables() {
    return [].slice.call(dlg.querySelectorAll('input,button,a[href],[tabindex]:not([tabindex="-1"])')).filter(function (n) { return !n.disabled && n.offsetParent !== null; });
  }
  function open(from) {
    opener = from || document.activeElement;
    sheet.hidden = false; void sheet.offsetWidth;
    sheet.classList.add('is-in'); document.body.classList.add('rv-lock');
    var f = dlg.querySelector('.rv-in') || dlg; f.focus({ preventScroll: true });
  }
  function close() {
    sheet.classList.remove('is-in'); document.body.classList.remove('rv-lock');
    var done = function () { sheet.hidden = true; }, rm = matchMedia('(prefers-reduced-motion:reduce)').matches;
    rm ? done() : setTimeout(done, 280);
    if (opener && opener.focus) opener.focus();
  }
  [].slice.call(document.querySelectorAll('[data-rv-open]')).forEach(function (b) {
    b.addEventListener('click', function (e) { e.preventDefault(); open(b); });
  });
  [].slice.call(sheet.querySelectorAll('[data-rv-close], .rv-close')).forEach(function (b) { b.addEventListener('click', close); });
  document.addEventListener('keydown', function (e) {
    if (sheet.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key !== 'Tab') return;
    var f = focusables(); if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === dlg)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  if (/[?&]sheet=1/.test(location.search)) open();    
})();


(function () {
  var root = document.querySelector('.pg-review'); if (!root) return;
  var name = (root.getAttribute('data-author-name') || '').trim(), role = (root.getAttribute('data-author-role') || '').trim();
  var date = [].slice.call(root.querySelectorAll('span')).filter(function (s) { return /^\d{2}\.\d{2}\.\d{4}$/.test(s.textContent.trim()) && !s.children.length; })[0];
  if (!date) return;
  var meta = date.parentElement, row = meta.parentElement;
  var who = [].slice.call(row.children).filter(function (c) { return c !== meta && c.querySelector && !c.contains(date); });
  var phone = row.children.length === 2 && row.contains(date) && meta.tagName === 'DIV';          
  var avatar = row.querySelector('span[aria-hidden="true"]');
  if (!name) {
    if (phone) { var col = meta; [].slice.call(col.children).forEach(function (c) { if (!c.contains(date)) c.remove(); }); if (avatar) avatar.remove(); }
    else { who.forEach(function (c) { c.remove(); }); meta.style.marginInlineStart = '0'; }
  } else {
    var sp = row.querySelectorAll('span'); for (var i = 0; i < sp.length; i++) { if (sp[i].textContent.trim() === 'מיכל רוזן') sp[i].textContent = name; else if (role && sp[i].textContent.trim() === 'אנליסטית אשראי בכירה') sp[i].textContent = role; }
  }
  var holder = document.createElement('span'); holder.innerHTML = window.DNBShare ? DNBShare.html() : ''; var st = holder.querySelector('style'), share = holder.querySelector('div');
  if (!share) return;
  if (st && !document.getElementById('dnb-share-style')) { st.id = 'dnb-share-style'; document.head.appendChild(st); }
  DNBShare.wire(share);
  if (phone) { var wrap = document.createElement('div'); wrap.style.cssText = 'display:flex;justify-content:center;margin-top:16px'; wrap.appendChild(share); row.parentElement.insertBefore(wrap, row.nextSibling); }
  else { var div = document.createElement('span'); div.setAttribute('aria-hidden', 'true'); div.style.cssText = 'width:1px;height:24px;flex-shrink:0;background-color:rgba(11,22,32,.14)'; meta.appendChild(div); meta.appendChild(share); }
})();


(function () {
  var root = document.querySelector('.pg-review'), C = window.DNB_COVERS || {}; if (!root) return;
  var id = new URLSearchParams(location.search).get('cover') || 'P6';
  var box = [].slice.call(root.querySelectorAll('div[aria-hidden="true"]')).filter(function (d) {
    var st = d.getAttribute('style') || ''; return /overflow:\s*hidden/.test(st) && /(width:\s*1152px; height:\s*420px|width:\s*350px; height:\s*200px)/.test(st);
  })[0];
  if (!box) return;
  var phone = /width:\s*350px/.test(box.getAttribute('style'));
  
  
  if (!C[id] && /^[A-Z]+\d+$/.test(id)) {
    var b = 'fig/blog-covers/' + id + '/' + id + '_';
    C = {}; C[id] = { files: { mobile: { w: 326, h: 200, '1x': b + 'mobile.webp', '2x': b + 'mobile@2x.webp' },
                               hero: { w: 1240, h: 420, '1x': b + 'hero.webp', '2x': b + 'hero@2x.webp' } } };
  }
  if (!C[id]) return;
  var f = C[id].files[phone ? 'mobile' : 'hero'];
  var img = document.createElement('img'); img.src = f['1x']; img.srcset = f['1x'] + ' 1x, ' + f['2x'] + ' 2x'; img.width = f.w; img.height = f.h; img.alt = ''; img.decoding = 'async';
  img.style.cssText = 'display:block;width:100%;height:auto;aspect-ratio:' + f.w + '/' + f.h + ';object-fit:cover;border-radius:' + (phone ? '8px' : '16px');
  box.replaceWith(img);
})();



(function () {
  var dlg = null;
  function make() {
    if (dlg || !window.__popup || !window.__popup.create) return dlg;
    dlg = window.__popup.create({
      id: 'rv', title: 'הסקירה המלאה, ישר אליכם', lede: 'ממלאים פרטים ומקבלים את הקובץ להורדה.',
      fields: [{ label: 'שם מלא', ph: 'ישראל ישראלי', name: 'name' },
               { label: 'אימייל עבודה', ph: 'name@company.com', name: 'email', type: 'email', ltr: true },
               { label: 'שם החברה', ph: 'החברה שלכם', name: 'company' },
               { label: 'תפקיד', ph: 'למשל: מנהל/ת אשראי', name: 'role' }],
      submit: 'להורדת הסקירה המלאה',
      done: 'תודה! הסקירה המלאה בדרך אליכם, ונשלחה גם למייל שלכם.',
      onSubmit: function (data) { document.dispatchEvent(new CustomEvent('review:lead', { detail: data })); }
    });
    return dlg;
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-rv-open], .rv-gate-open');
    if (!b) return;
    var d = make(); if (!d) return;            
    e.preventDefault(); e.stopImmediatePropagation(); d.open(b);
  }, true);
  var t = 0, iv = setInterval(function () { if (make() || ++t > 60) clearInterval(iv); }, 150);
})();
