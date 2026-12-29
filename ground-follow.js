
(function () {
  if (document.documentElement.getAttribute('data-ground-follow') === 'off') return;
  var TARGETS = '#ctaw, #faq, #fb.standalone';
  function alpha(c) { var m = /rgba?\(([^)]+)\)/.exec(c || ''); if (!m) return 0; var p = m[1].split(','); return p.length > 3 ? parseFloat(p[3]) : 1; }
  function above(t) {
    var r = t.getBoundingClientRect(); if (!r.height) return null;
    var y = r.top - 3, x = 4;
    if (y < 0 || y > innerHeight) { window.scrollTo({ left: 0, top: scrollY + y - 200, behavior: "instant" }); r = t.getBoundingClientRect(); y = r.top - 3; if (y < 0) return null; }
    var els = document.elementsFromPoint(x, y);
    for (var i = 0; i < els.length; i++) {
      var e = els[i]; if (e === t || t.contains(e) || e.contains(t) && e === document.documentElement) continue;
      var bg = getComputedStyle(e).backgroundColor;
      if (alpha(bg) > .5 && !(e === document.body || e === document.documentElement)) return bg;
    }
    return null;
  }
  
  function below(t) {
    var r = t.getBoundingClientRect(); if (!r.height) return null;
    var y = r.bottom + 3; if (y > innerHeight || y < 0) { window.scrollTo({ left: 0, top: scrollY + r.bottom - 200, behavior: "instant" }); r = t.getBoundingClientRect(); y = r.bottom + 3; if (y > innerHeight || y < 0) return null; }
    var els = document.elementsFromPoint(4, y);
    for (var i = 0; i < els.length; i++) {
      var e = els[i]; if (e === t || t.contains(e) || e.contains(t)) continue;
      var bg = getComputedStyle(e).backgroundColor;
      if (alpha(bg) > .5) return bg;
    }
    return null;
  }
  function run() {
    var sy = scrollY, set = 0;
    [].forEach.call(document.querySelectorAll('.crumb-c'), function (t) {
      if (t.hasAttribute('data-fg-off')) return;
      var c = below(t); if (c) { t.style.setProperty('--fg', c); t.setAttribute('data-fg', ''); }
    });
    [].forEach.call(document.querySelectorAll(TARGETS), function (t) {
      if (t.hasAttribute('data-fg-off')) return;
      var c = above(t);
      if (c) {
        t.style.setProperty('--fg', c); t.setAttribute('data-fg', ''); set++;
        if (t.id === 'fb') {                              
          var card = t.querySelector('.dotp, .nl'), h = card ? Math.max(0, t.getBoundingClientRect().top - card.getBoundingClientRect().top) : 0;
          t.style.setProperty('--fg-h', Math.round(h) + 'px');
        }
      }
    });
    if (scrollY !== sy) window.scrollTo({ left: 0, top: sy, behavior: "instant" });
  }
  function go() { setTimeout(run, 500); setTimeout(run, 1800); }
  if (document.readyState === 'complete') go(); else addEventListener('load', go);
})();
