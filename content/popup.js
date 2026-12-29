
(function () {
  var DEPTS = ['מכירות', 'שירות לקוחות', 'תמיכה טכנית', 'שיתופי פעולה', 'דוברות ותקשורת'];

  
  var FIELDS = [
    { id: 'cu-first', label: 'שם פרטי',     ph: 'ישראל',                    cls: '' },
    { id: 'cu-last',  label: 'שם משפחה',    ph: 'ישראלי',                   cls: '' },
    { id: 'cu-mail',  label: 'אימייל עסקי', ph: 'name@company.com', type: 'email', ltr: true, cls: 'tight' },
    { id: 'cu-tel',   label: 'טלפון',       ph: '050-0000000', type: 'tel', ltr: true, cls: 'tight' },   
    { id: 'cu-dept',  label: 'מחלקה',       select: true,                   cls: 'tight sel' },
    { id: 'cu-msg',   label: 'הודעה',       ph: 'ספרו לנו במה נוכל לעזור', area: true, cls: 'last' }
  ];

  function field(f) {
    var ctl;
    if (f.select) {
      ctl = '<select id="' + f.id + '">' +
        '<option value="" selected>בחרו מחלקה איתה תרצו לשוחח</option>' +
        DEPTS.map(function (d) { return '<option>' + d + '</option>'; }).join('') + '</select>';
    } else if (f.area) {
      ctl = '<textarea id="' + f.id + '" rows="1" placeholder="' + f.ph + '"></textarea>';
    } else {
      ctl = '<input id="' + f.id + '" type="' + (f.type || 'text') + '" placeholder="' + f.ph + '"' +
            (f.ltr ? ' dir="ltr"' : '') + '>';
    }
    return '<div class="f ' + f.cls + '">' +
             '<label for="' + f.id + '">' + f.label + '</label>' +
             '<div class="ctl">' + ctl + '</div>' +
           '</div>';
  }


  
  function enhanceSelects(scope) {
    [].forEach.call((scope || document).querySelectorAll('.f.sel select'), function (sel) {
      if (sel.dataset.dd) return; sel.dataset.dd = '1';
      var wrap = sel.closest('.ctl') || sel.parentNode;
      var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'cu-dd-btn';
      btn.setAttribute('aria-haspopup', 'listbox'); btn.setAttribute('aria-expanded', 'false');
      var pop = document.createElement('div'); pop.className = 'cu-dd-pop'; pop.setAttribute('role', 'listbox'); pop.hidden = true;
      var ph = sel.options[0] ? sel.options[0].text : '';
      [].forEach.call(sel.options, function (o) {
        if (!o.value) return;
        var a = document.createElement('a'); a.href = '#'; a.setAttribute('role', 'option'); a.dataset.v = o.value;
        a.innerHTML = '<span></span><i aria-hidden="true"></i>'; a.firstChild.textContent = o.text; pop.appendChild(a);
      });
      function paint() {
        var o = sel.options[sel.selectedIndex], on = !!(o && o.value);
        btn.textContent = on ? o.text : ph; btn.classList.toggle('ph', !on);
        [].forEach.call(pop.children, function (c) { if (c.dataset.v === sel.value && on) c.setAttribute('aria-current', 'true'); else c.removeAttribute('aria-current'); });
      }
      function set(v) {
        pop.hidden = !v; btn.setAttribute('aria-expanded', String(!!v));
        if (v) setTimeout(function () { var sc = (sel.closest('.f') || wrap).closest('.cu-scroll'); if (sc) { var r = pop.getBoundingClientRect(), b = sc.getBoundingClientRect(); if (r.bottom > b.bottom) sc.scrollTop += r.bottom - b.bottom + 12; } }, 30);
      }
      btn.addEventListener('click', function (e) { e.preventDefault(); set(pop.hidden); });
      pop.addEventListener('click', function (e) {
        var a = e.target.closest('a'); if (!a) return; e.preventDefault();
        sel.value = a.dataset.v; sel.dispatchEvent(new Event('input', { bubbles: true })); sel.dispatchEvent(new Event('change', { bubbles: true }));
        paint(); set(false); btn.focus();
      });
      (sel.closest('.f') || wrap).addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pop.hidden) { e.stopPropagation(); set(false); btn.focus(); } }, true);
      document.addEventListener('click', function (e) { if (!pop.hidden && !(sel.closest('.f') || wrap).contains(e.target)) set(false); });
      sel.addEventListener('change', paint);
      sel.classList.add('cu-dd-native'); sel.tabIndex = -1; sel.setAttribute('aria-hidden', 'true');
      wrap.appendChild(btn); (sel.closest('.f') || wrap).appendChild(pop); paint();
    });
  }
  var scrim = document.createElement('div');
  scrim.id = 'cu-scrim';
  document.body.appendChild(scrim);

  var box = document.createElement('div');
  box.className = 'cu cu--contact';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-labelledby', 'cu-title');
  box.setAttribute('data-node', '558:24363');
  box.hidden = true;
  box.innerHTML =
    '<div class="cu-body" data-node="558:24364">' +
      '<button class="cu-close" type="button" aria-label="סגירה" data-node="558:24426">' +
        '<span><img class="h" src="fig/cu-x-h.svg" alt=""><img class="v" src="fig/cu-x-v.svg" alt=""></span>' +
      '</button>' +
      '<div class="cu-in">' +
        '<div class="cu-scroll">' +
        '<div class="cu-head">' +
          '<h2 id="cu-title" data-node="558:24367">בואו נדבר</h2>' +
          '<p class="cu-lede">השאירו פרטים ומומחה מטעמנו יחזור אליכם עם ההצעה המותאמת לצרכים שלכם.</p>' +
        '</div>' +
        FIELDS.map(field).join('') +
        
        '<label class="cu-consent-row" for="cu-consent">' +
          '<input class="cu-consent-box" id="cu-consent" type="checkbox">' +
          '<span class="cu-consent-mark" aria-hidden="true"></span>' +

        
        '<span class="cu-consent">' +
          'במשלוח טופס זה הריני מסכים לקבל מדן אנד ברדסטריט (ישראל) בע”מ /או ' +
          'Dun &amp; Bradstreet International Limited ו/או ל.א.י. לשכת אשראי לישראל בע"מ ' +
          'ו/או חברות בנות ו/או חברות אם ו/או חברות קשורות של החברות הנזכרות לעיל, ' +
          'ביחד ולחוד דברי פרסומת לרבות הצעות ו/או הטבות, וזאת באמצעים אלקטרוניים ' +
          '(SMS, דוא"ל, חיוג אוטומטי ועוד). כמו כן, במשלוח טופס זה הריני מאשר את ' +
          '<a href="https://dbisrael.co.il/privacy-policy/" target="_blank" rel="noopener">' +
          'מדיניות הפרטיות</a>.' +
        '</span>' +        '</label>' +
        '</div>' +
        '<div class="cu-foot">' +
        '<button class="cu-submit" type="button" data-node="558:24404" disabled>' +
          '<span class="badge"><img src="fig/btn-arrow-dark.svg" alt=""></span>' +
          '<span class="lbl">שליחה</span>' +
        '</button>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div class="cu-art" data-node="558:24420">' +
      '<div class="grad"></div>' +
      '<div class="shot"><img src="fig/hero.png" alt=""></div>' +
    '</div>';
  
  (function () {
    var inEl = box.querySelector('.cu-in'); if (!inEl) return;
    var sent = document.createElement('div'); sent.className = 'cu-sent'; sent.hidden = true;
    sent.innerHTML = '<div class="cu-head"><h2>הפנייה נשלחה</h2><p class="cu-lede">תודה שפניתם אלינו. נציג מהמחלקה שבחרתם יחזור אליכם בהקדם.</p></div>' +
      '<button class="cu-submit cu-sent-close" type="button"><span class="badge"><img src="fig/btn-arrow-dark.svg" alt=""></span><span class="lbl">סגירה</span></button>';
    inEl.parentNode.insertBefore(sent, inEl.nextSibling);
  })();
  document.body.appendChild(box);
  enhanceSelects(box);

  
  var REQ = { mail: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, tel: /^[0-9+\-\s()]{9,15}$/ };
  var sendBtn = box.querySelector('.cu-submit');
  function ready() {
    var v = function (id) { var e = box.querySelector('#' + id); return e ? e.value.trim() : ''; };
    var ok = v('cu-first') && v('cu-last') && REQ.mail.test(v('cu-mail')) && REQ.tel.test(v('cu-tel')) && v('cu-dept') &&
             box.querySelector('#cu-consent').checked;
    sendBtn.disabled = !ok;
  }
  box.addEventListener('input', ready);
  box.addEventListener('change', ready);
  ready();
  sendBtn.addEventListener('click', function () {
    if (sendBtn.disabled) return;
    var inEl = box.querySelector('.cu-in'), sent = box.querySelector('.cu-sent'); if (!inEl || !sent) return;
    inEl.hidden = true; sent.hidden = false;
    var c = sent.querySelector('.cu-sent-close'); if (c) setTimeout(function () { c.focus(); }, 60);
  });
  box.addEventListener('click', function (e) { if (e.target.closest('.cu-sent-close')) close(); });

  
  (function () {
    var m = /[?&]cuv=([abcd])/.exec(location.search);
    if (m) document.documentElement.setAttribute('data-cuv', m[1]);
    
    
    else document.documentElement.setAttribute('data-cuv', 'd');
    
    var h = /[?&]cuh=([123])/.exec(location.search);
    if (h) document.documentElement.setAttribute('data-cuh', h[1]);
  })();


  var opener = null;

  function open(from) {
    opener = from || null;
    box.hidden = false;
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { scrim.classList.add('on'); box.classList.add('on'); });
    });
    var first = box.querySelector('input');
    if (first) setTimeout(function () { first.focus(); }, 320);
    document.addEventListener('keydown', onKey);
  }
  function close() {
    scrim.classList.remove('on');
    box.classList.remove('on');
    document.removeEventListener('keydown', onKey);
    setTimeout(function () {
      box.hidden = true;
      var inEl = box.querySelector('.cu-in'), sent = box.querySelector('.cu-sent');
      if (sent && !sent.hidden) { 
        sent.hidden = true; if (inEl) inEl.hidden = false;
        [].forEach.call(box.querySelectorAll('input[type=text],input[type=email],input[type=tel],textarea,select'), function (x) { x.value = ''; if (x.tagName === 'SELECT') x.dispatchEvent(new Event('change', { bubbles: true })); });
        var cb = box.querySelector('#cu-consent'); if (cb) cb.checked = false; ready();
      }
    }, 420);
    if (opener && opener.focus) opener.focus();
    opener = null;
  }
  function onKey(e) {
    if (e.key === 'Escape') { close(); return; }
    
    if (e.key !== 'Tab') return;
    var f = box.querySelectorAll('button,input,select,textarea,a[href]');
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  scrim.addEventListener('click', close);
  box.addEventListener('click', function (e) {
    if (e.target.closest('.cu-close')) close();
  });

  
  
  function wire(root) {
    [].forEach.call((root || document).querySelectorAll('a, button'), function (el) {
      if (el.dataset.cuWired) return;
      var t = (el.textContent || '').replace(/\s+/g, ' ').trim();
      
      if (!/^(צרו קשר|צור קשר|דברו עם מומחה|לתיאום פגישה עם מומחה)/.test(t)) return;
      el.dataset.cuWired = '1';
      el.addEventListener('click', function (e) { e.preventDefault(); open(el); });
    });
  }
  wire();
  
  var mo = new MutationObserver(function () { wire(); });
  mo.observe(document.body, { childList: true, subtree: true });

  
  var CONSENT_HTML = box.querySelector('.cu-consent-row').innerHTML;
  
  var PAT = { mail: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, tel: /^[0-9+\-\s()]{9,15}$/, id: /^\d{5,9}$/ };
  function create(cfg) {
    var p = cfg.id || 'cx', variant = cfg.variant || '';
    var d = document.createElement('div');
    d.className = 'cu cu--' + p + (variant ? ' cu--' + variant : '') + (cfg.art === false ? ' cu--noart' : '');
    d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
    d.setAttribute('aria-labelledby', p + '-title'); d.hidden = true;
    var n = cfg.fields.length;
    function fieldHtml(fd, i) {
      var id = p + '-f' + i, req = fd.req !== false, kind = fd.kind || 'text';
      var cls = (cfg.grid ? '' : (i === n - 1 ? 'last' : (i ? 'tight' : ''))) + (fd.full ? ' full' : '') + (kind === 'select' ? ' sel' : '');
      var star = req && (cfg.stars) ? ' *' : '';
      var ctl;
      if (kind === 'area') ctl = '<textarea id="' + id + '" name="' + (fd.name || id) + '" rows="1" placeholder="' + (fd.ph || '') + '"' + (req ? ' required' : '') + '></textarea>';
      else if (kind === 'file') ctl = '<label class="cu-file" for="' + id + '"><span class="cu-fn" data-ph="' + (fd.ph || '') + '">' + (fd.ph || '') + '</span><span class="cu-pick">' + (fd.pick || 'בחירת קובץ') + '</span></label>' +
        '<input id="' + id + '" name="' + (fd.name || id) + '" type="file" accept="' + (fd.accept || '') + '" hidden' + (req ? ' required' : '') + '>';
      else if (kind === 'select') ctl = '<select id="' + id + '" name="' + (fd.name || id) + '"' + (req ? ' required' : '') + '>' + (fd.options || []).map(function (o) { return '<option>' + o + '</option>'; }).join('') + '</select>';
      else ctl = '<input id="' + id + '" name="' + (fd.name || id) + '" type="' + (fd.type || 'text') + '" placeholder="' + (fd.ph || '') + '"' + (fd.ltr ? ' dir="ltr"' : '') +
        (fd.type === 'tel' || fd.v === 'tel' ? ' inputmode="tel"' : '') + (fd.v === 'id' ? ' inputmode="numeric" maxlength="9"' : '') + (req ? ' required' : '') + '>';
      return '<div class="f ' + cls + '" data-v="' + (typeof fd.v === 'string' ? fd.v : '') + '"><label for="' + id + '">' + fd.label + star + '</label><div class="ctl">' + ctl + '</div>' +
             (fd.msg ? '<span class="em" hidden>' + fd.msg + '</span>' : '') + '</div>';
    }
    var fields = cfg.fields.map(fieldHtml).join('');
    if (cfg.grid) fields = '<div class="cu-grid">' + fields + '</div>';
    var consent = cfg.consent
      ? '<label class="cu-consent-row" for="' + p + '-consent"><input class="cu-consent-box" id="' + p + '-consent" type="checkbox"><span class="cu-consent-mark" aria-hidden="true"></span><span class="cu-consent">' + cfg.consent + '</span></label>'
      : '<label class="cu-consent-row" for="' + p + '-consent">' + CONSENT_HTML.replace('id="cu-consent"', 'id="' + p + '-consent"') + '</label>';
    var sent = cfg.sent
      ? '<div class="cu-sent" hidden><div class="cu-head"><h2>' + cfg.sent.title + '</h2><p class="cu-lede">' + cfg.sent.text + '</p></div>' +
        '<button class="cu-submit cu-sent-close" type="button"><span class="badge"><img src="fig/btn-arrow-dark.svg" alt=""></span><span class="lbl">' + (cfg.sent.button || 'סגירה') + '</span></button></div>'
      : '';
    d.innerHTML =
      '<div class="cu-body"><button class="cu-close" type="button" aria-label="סגירה">' +
        '<span><img class="h" src="fig/cu-x-h.svg" alt=""><img class="v" src="fig/cu-x-v.svg" alt=""></span></button>' +
      '<form class="cu-in" novalidate><div class="cu-head">' + (cfg.eyebrow ? '<span class="cu-eb"><i></i>' + cfg.eyebrow + '</span>' : '') +
        '<h2 id="' + p + '-title">' + cfg.title + '</h2>' +
        (cfg.lede !== undefined ? '<p class="cu-lede">' + cfg.lede + '</p>' : '') + '</div>' + fields +
        (cfg.note ? '<p class="cu-note">' + cfg.note + '</p>' : '') + consent +
        '<p class="cu-msg" role="alert" hidden></p>' +
        '<button class="cu-submit" type="submit"><span class="badge"><img src="fig/btn-arrow-dark.svg" alt=""></span>' +
        '<span class="lbl">' + (cfg.submit || 'שליחה') + '</span></button></form>' + sent + '</div>' +
      (cfg.art === false ? '' : '<div class="cu-art"><div class="grad"></div><div class="shot"><img src="fig/hero.png" alt=""></div></div>');
    document.body.appendChild(d);
    enhanceSelects(d);
    var from = null, form = d.querySelector('form'), msg = d.querySelector('.cu-msg'), sentEl = d.querySelector('.cu-sent'), ledeEl = d.querySelector('form .cu-lede');
    function key(e) {
      if (e.key === 'Escape') { shut(); return; }
      if (e.key !== 'Tab') return;
      var f = [].filter.call(d.querySelectorAll('button,input,select,textarea,a[href]'), function (x) { return x.offsetParent !== null && x.type !== 'hidden' && !x.hidden; });
      if (!f.length) return;
      var a1 = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a1) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a1.focus(); }
    }
    function reset() {
      form.hidden = false; if (sentEl) sentEl.hidden = true; msg.hidden = true;
      [].forEach.call(d.querySelectorAll('.f'), function (f) { f.classList.remove('bad'); var em = f.querySelector('.em'); if (em) em.hidden = true; });
      [].forEach.call(d.querySelectorAll('[aria-invalid]'), function (i) { i.removeAttribute('aria-invalid'); });
    }
    function show(el, opts) {
      from = el || null; reset();
      if (opts && opts.lede != null && ledeEl) ledeEl.textContent = opts.lede;
      d.hidden = false;
      requestAnimationFrame(function () { requestAnimationFrame(function () { scrim.classList.add('on'); d.classList.add('on'); }); });
      setTimeout(function () { var i = d.querySelector('input:not([type=file]),textarea'); if (i) i.focus(); }, 320);
      document.addEventListener('keydown', key); scrim.onclick = shut;
    }
    function shut() {
      scrim.classList.remove('on'); d.classList.remove('on'); document.removeEventListener('keydown', key); scrim.onclick = null;
      setTimeout(function () { d.hidden = true; }, 420);
      if (from && from.focus) from.focus(); from = null;
    }
    d.querySelector('.cu-close').addEventListener('click', shut);
    if (sentEl) sentEl.querySelector('.cu-sent-close').addEventListener('click', shut);
    [].forEach.call(d.querySelectorAll('input[type=file]'), function (fi) {
      fi.addEventListener('change', function () {
        var fn = fi.parentNode.querySelector('.cu-fn'); fn.textContent = fi.files[0] ? fi.files[0].name : fn.getAttribute('data-ph'); fn.classList.toggle('on', !!fi.files[0]);
      });
    });
    function valid(f) {
      var i = f.querySelector('input,textarea,select'); if (!i) return true;
      var v = i.type === 'file' ? (i.files[0] ? 'x' : '') : i.value.trim(), t = f.getAttribute('data-v') || (i.type === 'email' ? 'mail' : '');
      var req = i.hasAttribute('required'); if (!req && !v) return true; if (req && !v) return false;
      var re = t && PAT[t]; return re ? re.test(v) : true;
    }
    function mark(f, ok) {
      f.classList.toggle('bad', !ok); var i = f.querySelector('input,textarea,select'); if (i) i.setAttribute('aria-invalid', ok ? 'false' : 'true');
      var em = f.querySelector('.em'); if (em) em.hidden = ok;
    }
    form.addEventListener('input', function (e) { var f = e.target.closest('.f'); if (f && f.classList.contains('bad') && valid(f)) mark(f, true); });
    form.addEventListener('submit', function (e) {
      e.preventDefault(); var bad = null, data = {};
      [].forEach.call(form.querySelectorAll('.f'), function (f) {
        var ok = valid(f); mark(f, ok); var i = f.querySelector('input,textarea,select'); if (!ok && !bad) bad = i;
        if (i) data[i.name] = i.type === 'file' ? (i.files[0] ? i.files[0].name : '') : i.value.trim();
      });
      var c = form.querySelector('.cu-consent-box'); data.consent = !!(c && c.checked);
      if (!bad && c && !c.checked) bad = c;
      if (bad) { msg.hidden = false; msg.className = 'cu-msg cu-msg--err'; msg.textContent = (c && !c.checked && bad === c ? (cfg.consentError || cfg.error) : cfg.error) || 'נא למלא את כל השדות ולאשר את התנאים.'; bad.focus(); return; }
      msg.hidden = true;
      if (cfg.onSubmit) cfg.onSubmit(data);
      if (sentEl) { form.hidden = true; sentEl.hidden = false; var b = sentEl.querySelector('button'); if (b) b.focus(); form.reset(); return; }
      msg.hidden = false; msg.className = 'cu-msg cu-msg--ok'; msg.textContent = cfg.done || 'תודה! קיבלנו את הפרטים.';
    });
    return { open: show, close: shut, reset: reset, el: d };
  }
  window.__popup = { open: open, create: create, close: close, wire: wire,
    count: function () { return document.querySelectorAll('[data-cu-wired]').length; } };

  if (/[?&]cu=1/.test(location.search)) setTimeout(function () { open(); }, 350);
})();
