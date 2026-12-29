
(function () {
  if (document.documentElement.getAttribute('data-head-rhythm') === 'off') return;
  var EB = '.eb,.eyebrow,.bnf__eb,.ns-eyebrow,[data-eb-dots],.tag';
  var SKIP = '#hero,#trust,#stats,#statsw,#sol,#cta,#ctaw,#faq,#fb,#header,[data-head-keep],#m-frame'; 
  var T_D = { e: 20, t: 16, b: 28 }, T_M = { e: 16, t: 12, b: 20 };
  function vis(e) { var b = e.getBoundingClientRect(); return b.height > 0 && b.width > 0; }
  function bump(el, delta, measure, target, tol) {
    var cs = getComputedStyle(el), cur = parseFloat(cs.marginTop) || 0, prev = el.style.getPropertyValue('margin-top'), prevP = el.style.getPropertyPriority('margin-top');
    el.style.setProperty('margin-top', (cur + delta) + 'px', 'important');
    var got = measure();
    if (Math.abs(got - target) > (tol || 1.5)) {       
      if (prev) el.style.setProperty('margin-top', prev, prevP); else el.style.removeProperty('margin-top');
      return false;
    }
    el.setAttribute('data-hr', ''); return true;
  }
  
  var MS = document.createElement('style');
  MS.textContent = 'html.hr-measure *,html.hr-measure *::before,html.hr-measure *::after{translate:none!important;transition:none!important;animation-play-state:paused!important}';
  (document.head || document.documentElement).appendChild(MS);
  function run() { document.documentElement.classList.add('hr-measure'); try { run0(); } finally { document.documentElement.classList.remove('hr-measure'); } }
  function run0() {
    [].forEach.call(document.querySelectorAll('[data-hr]'), function (e) { e.removeAttribute('data-hr'); });
    [].forEach.call(document.querySelectorAll('h2'), function (h) {
      if (h.closest(SKIP) || !vis(h)) return;
      var fs = parseFloat(getComputedStyle(h).fontSize); if (fs < 22) return;
      var sec = h.closest('section') || h.parentElement.parentElement || document.body;
      var T = (window.innerWidth < 768 || document.documentElement.hasAttribute('data-m') || h.closest('#m,#m-frame')) ? T_M : T_D; 
      var r = h.getBoundingClientRect();
      
      var eb = [].slice.call(sec.querySelectorAll(EB)).filter(function (e) { var b = e.getBoundingClientRect(); return b.height > 0 && b.bottom <= r.top + 2 && r.top - b.bottom < 40 && !h.contains(e); }).pop();
      if (eb) {
        var gap = h.getBoundingClientRect().top - eb.getBoundingClientRect().bottom, d = T.e - gap;
        if (Math.abs(d) >= 1) bump(h, d, function () { return h.getBoundingClientRect().top - eb.getBoundingClientRect().bottom; }, T.e);
      }
      
      r = h.getBoundingClientRect();
      var cand = [].slice.call(sec.querySelectorAll('p,div,span')).filter(function (e) {
        if (e.children.length > 3 || h.contains(e) || e.contains(h) || e.closest('button,a,li,td')) return false;
        var t = (e.textContent || '').trim(); if (t.length < 25) return false;
        var b = e.getBoundingClientRect(); if (b.height < 14 || b.height > 150) return false;
        if (parseFloat(getComputedStyle(e).fontSize) > 24) return false;
        return b.top >= r.bottom - 1 && b.top - r.bottom <= 40;
      }).sort(function (a, b) { return a.getBoundingClientRect().top - b.getBoundingClientRect().top; })[0];
      var base = h;
      if (cand) {
        var g2 = cand.getBoundingClientRect().top - h.getBoundingClientRect().bottom, d2 = T.t - g2;
        if (Math.abs(d2) >= 1) bump(cand, d2, function () { return cand.getBoundingClientRect().top - h.getBoundingClientRect().bottom; }, T.t);
        base = cand;
      }
      
      var bb = base.getBoundingClientRect().bottom;
      var btn = [].slice.call(sec.querySelectorAll('a.btn,a.dnb-btn,.btn-all,a[class*="btn"]')).filter(function (e) {
        var b = e.getBoundingClientRect(); return b.height > 20 && b.top >= bb - 1 && b.top - bb <= 60 && !base.contains(e) && !h.contains(e);
      }).sort(function (a, b) { return a.getBoundingClientRect().top - b.getBoundingClientRect().top; })[0];
      if (btn) {
        var g3 = btn.getBoundingClientRect().top - base.getBoundingClientRect().bottom, d3 = T.b - g3;
        if (Math.abs(d3) >= 1) bump(btn, d3, function () { return btn.getBoundingClientRect().top - base.getBoundingClientRect().bottom; }, T.b);
      }
    });
  }
  var t; function again() { clearTimeout(t); t = setTimeout(function () { [].forEach.call(document.querySelectorAll('[data-hr]'), function (e) { e.style.removeProperty('margin-top'); }); run(); }, 250); }
  function go() { run(); setTimeout(run, 1200); }
  if (document.readyState === 'complete') setTimeout(go, 400); else addEventListener('load', function () { setTimeout(go, 400); });
  addEventListener('resize', again);
  window.DNBHeadRhythm = { run: run };
})();
