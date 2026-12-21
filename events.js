
(function () {
  var s = document.querySelector('.ev-slide'); if (!s) return;
  var W = 1257, last = -1;
  function fit() {
    var host = s.parentElement, w = document.documentElement.clientWidth;
    var avail = host.clientWidth;
    
    var btns = s.querySelectorAll('.dnb-btn');
    if (!matchMedia('(min-width:1024px) and (max-width:1439.98px)').matches) { s.style.width = ''; s.style.zoom = ''; for (var i = 0; i < btns.length; i++) btns[i].style.zoom = ''; last = -1; return; }
    if (avail === last) return; last = avail;
    s.style.width = W + 'px';
    var z = Math.min(1, avail / W);
    s.style.zoom = z.toFixed(4);
    
    for (var j = 0; j < btns.length; j++) btns[j].style.zoom = (1 / z).toFixed(4);
  }
  fit(); addEventListener('resize', fit); addEventListener('load', fit);
})();


(function () {
  var dlg, last, t, m, img, v, bMin, bX;
  
  var SVG_MIN = '<i class="evv-ic evv-ic--min" aria-hidden="true"></i>';
  var SVG_MAX = '<svg class="evv-g" viewBox="0 0 20.6356 20.5633" aria-hidden="true">' +
    '<circle cx="12.1744" cy="1.7250" r="1.225"/><circle cx="18.9105" cy="1.7250" r="1.225"/><circle cx="18.9106" cy="8.4633" r="1.225"/><circle cx="15.2492" cy="5.3149" r="1.225"/>' +
    '<circle cx="1.7250" cy="18.8383" r="1.225"/><circle cx="1.7250" cy="12.1000" r="1.225"/><circle cx="8.4611" cy="18.8383" r="1.225"/><circle cx="5.4370" cy="15.1977" r="1.225"/></svg>';
  var SVG_X = '';
  function build() {
    if (dlg) return;
    dlg = document.createElement('div');
    dlg.className = 'evv'; dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true'); dlg.setAttribute('aria-label', 'צפייה בהקלטה');
    dlg.innerHTML = '<div class="evv-p"><div class="evv-bar"><div class="evv-t"><b></b><span></span></div>' +
      '<div class="evv-b"><button type="button" data-evv-min aria-label="מזעור">' + SVG_MIN + '</button><button type="button" class="dnb-close dnb-close--dark" data-evv-x aria-label="סגירה">' + SVG_X + '</button></div></div>' +
      '<div class="evv-s"><div class="evv-v" role="button" tabindex="0" aria-label="הפעלה"><img alt=""><span class="ev-play" aria-hidden="true"></span><span class="evv-pr"><i></i></span></div></div></div>';
    document.body.appendChild(dlg);
    t = dlg.querySelector('.evv-t b'); m = dlg.querySelector('.evv-t span'); img = dlg.querySelector('img'); v = dlg.querySelector('.evv-v');
    bMin = dlg.querySelector('[data-evv-min]'); bX = dlg.querySelector('[data-evv-x]');
    bX.addEventListener('click', close);
    bMin.addEventListener('click', function () { setMin(!dlg.classList.contains('min')); });
    v.addEventListener('click', function () { v.classList.toggle('playing'); });
    v.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); v.classList.toggle('playing'); } });
    dlg.addEventListener('click', function (e) { if (e.target === dlg && !dlg.classList.contains('min')) close(); });
    document.addEventListener('keydown', function (e) {
      if (!dlg.classList.contains('on')) return;
      if (e.key === 'Escape') { close(); return; }
      if (e.key !== 'Tab') return;
      var f = [].slice.call(dlg.querySelectorAll('button,[tabindex="0"]')), i = f.indexOf(document.activeElement);
      if (!dlg.contains(document.activeElement)) { f[0].focus(); e.preventDefault(); return; }
      if (e.shiftKey && i === 0) { f[f.length - 1].focus(); e.preventDefault(); } else if (!e.shiftKey && i === f.length - 1) { f[0].focus(); e.preventDefault(); }
    });
  }
  function setMin(on) {
    dlg.classList.toggle('min', on);
    document.documentElement.classList.toggle('evv-lock', !on);
    dlg.setAttribute('aria-modal', on ? 'false' : 'true');
    bMin.innerHTML = on ? SVG_MAX : SVG_MIN; bMin.setAttribute('aria-label', on ? 'הגדלה' : 'מזעור');
  }
  function open(b) {
    build(); last = b;
    t.textContent = b.getAttribute('data-title'); m.textContent = b.getAttribute('data-meta');
    var c = b.getAttribute('data-cover'), base = 'fig/blog-covers/' + c + '/' + c + '_featured';
    img.src = base + '@2x.webp'; img.srcset = base + '.webp 754w, ' + base + '@2x.webp 1508w';
    v.classList.remove('playing');
    setMin(false); dlg.classList.add('on'); bX.focus();
  }
  function close() {
    if (!dlg) return;
    dlg.classList.remove('on', 'min'); v.classList.remove('playing');
    document.documentElement.classList.remove('evv-lock');
    if (last && last.focus) last.focus();
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-rec-open]');
    if (b) { e.preventDefault(); open(b); }
  });
})();


(function () {
  var o = document.querySelector('[data-ev-slider]'); if (!o) return;
  var t = o.querySelector('.ev-trk'), s = [].slice.call(o.querySelectorAll('.ev-sl')), d = [].slice.call(o.querySelectorAll('.pdots i')), sq = o.querySelectorAll('.sctl .sq');
  var i = 0, first = true;
  function go(n) {
    i = Math.max(0, Math.min(s.length - 1, n));
    s.forEach(function (x, k) { x.classList.toggle('on', k === i); });
    d.forEach(function (x, k) { x.classList.toggle('on', k === i); });
    sq[0].setAttribute('aria-disabled', i === s.length - 1 ? 'true' : 'false');
    sq[1].setAttribute('aria-disabled', i === 0 ? 'true' : 'false');
    
    var a = s[i].getBoundingClientRect(), b = t.getBoundingClientRect();
    var z = parseFloat(getComputedStyle(document.documentElement).zoom) || 1;   
    t.scrollBy({ left: ((a.left + a.width / 2) - (b.left + b.width / 2)) / z, behavior: first ? 'auto' : 'smooth' });
  }
  function bind(el, dlt) { el.addEventListener('click', function () { go(i + dlt); }); el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(i + dlt); } }); }
  bind(sq[0], 1); bind(sq[1], -1);
  
  go(s.length > 2 ? 1 : 0); first = false;
  window.addEventListener('resize', function () { first = true; go(i); first = false; });
})();
