
(function () {
  var X = window.DNB_FAMX; if (!X || !X.C) return;
  var C = X.C;
  var t = function (el, s) {
    if (!el || !s) return;
    if (s.indexOf('<br>') < 0) { el.textContent = s; return; }
    el.textContent = '';
    s.split('<br>').forEach(function (part, i) { if (i) el.appendChild(document.createElement('br')); el.appendChild(document.createTextNode(part)); });
  };
  function ebText(el, s) {
    if (!el) return;
    var n = [].slice.call(el.childNodes).filter(function (x) { return x.nodeType === 3 && (x.nodeValue || '').trim(); })[0];
    if (n) n.nodeValue = s; else t(el, s);
  }
  function hero() {
    var h = document.querySelector('section.fh') || document.querySelector('section.fam-hero');
    if (!h) { var h1 = document.querySelector('h1'); for (var n = h1; n && n !== document.body; n = n.parentNode) if (n.tagName === 'SECTION') { h = n; break; } }
    if (!h) return;
    t(h.querySelector('h1, .fh__title'), C.hero.h1);
    t(h.querySelector('.fh__lede') || h.querySelector('p'), C.hero.lede);
    ebText(h.querySelector('.fh__eyebrow, .eb, .eyebrow'), C.hero.eyebrow);
    t(h.querySelector('.dnb-btn__label'), C.hero.cta);
  }
  function solutions() {
    var h2 = [].slice.call(document.querySelectorAll('.solsec h2'))[0]; if (h2 && C.solutions) t(h2, C.solutions.h2);
    if (h2 && X.lede && !h2.parentNode.querySelector('.shlede')) { var p = document.createElement('p'); p.className = 'shlede'; p.textContent = X.lede; h2.insertAdjacentElement('afterend', p); }
  }
  function go() { hero(); solutions(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  addEventListener('load', go);
})();
