
(function () {
  var MAX = 16;
  var SKIP = { IMG: 1, SVG: 1, svg: 1, PATH: 1, CIRCLE: 1, SCRIPT: 1, STYLE: 1, LINK: 1, BR: 1, CANVAS: 1, VIDEO: 1, INPUT: 1 };
  function px(v) { var n = parseFloat(v); return isNaN(n) ? null : n; }
  function verdict(e) {
    if (SKIP[e.tagName] || e.childElementCount || (e.textContent && e.textContent.trim())) return null;
    var cs = getComputedStyle(e), w = px(cs.width), h = px(cs.height);
    if (w == null || h == null || w < 2 || h < 2 || w > MAX || h > MAX) return null;
    if (Math.max(w, h) / Math.min(w, h) > 1.25) return null;   
    var r = cs.borderTopLeftRadius, rv = px(r);
    var round = (/%/.test(r) && rv >= 49) || (!/%/.test(r) && rv != null && rv >= Math.min(w, h) / 2 - .5);
    if (!round) return null;
    if (cs.backgroundColor === 'rgba(0, 0, 0, 0)' || cs.backgroundColor === 'transparent') return null;
    if ((cs.maskImage && cs.maskImage !== 'none') || (cs.webkitMaskImage && cs.webkitMaskImage !== 'none')) return null;
    if (cs.boxShadow && cs.boxShadow !== 'none') return 'shadow';
    return 'dot';
  }
  function scan(root) {
    if (document.documentElement.getAttribute('data-dot-lock') === 'off') return;
    var list = root.nodeType === 1 ? [root].concat([].slice.call(root.getElementsByTagName('*'))) : [].slice.call(root.getElementsByTagName('*'));
    for (var i = 0; i < list.length; i++) {
      var e = list[i];
      if (e.hasAttribute && e.hasAttribute('data-dot')) continue;
      if (verdict(e) === 'dot') e.setAttribute('data-dot', '');
    }
  }
  
  function release(e) { if (e.hasAttribute && e.hasAttribute('data-dot')) { var cs = getComputedStyle(e), w = px(cs.width), h = px(cs.height); if (w && h && Math.max(w, h) / Math.min(w, h) > 1.25) e.removeAttribute('data-dot'); } }
  try { new MutationObserver(function (ms) { requestAnimationFrame(function () { ms.forEach(function (m) { var t0 = m.target; release(t0); if (t0.nodeType === 1 && !t0.hasAttribute('data-dot') && verdict(t0) === 'dot') t0.setAttribute('data-dot', ''); }); }); }).observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ['class', 'style'] }); } catch (e) {}
  window.addEventListener('transitionend', function (ev) { release(ev.target); }, true);
  var t;
  function later(fn, ms) { clearTimeout(t); t = setTimeout(fn, ms); }
  function all() { scan(document.body || document.documentElement); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', all); else all();
  window.addEventListener('load', function () { all(); setTimeout(all, 1000); setTimeout(all, 3000); });
  window.addEventListener('resize', function () { later(all, 250); });
  try {
    var pending = [], timer;
    new MutationObserver(function (ms) {
      ms.forEach(function (m) { [].forEach.call(m.addedNodes, function (n) { if (n.nodeType === 1) pending.push(n); }); });
      if (pending.length && !timer) timer = setTimeout(function () { var p = pending; pending = []; timer = 0; p.forEach(function (n) { if (n.isConnected) scan(n); }); }, 120);
    }).observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
  
  window.DNB_dotCheck = function () {
    var out = [], list = document.getElementsByTagName('*');
    for (var i = 0; i < list.length; i++) {
      var e = list[i], v = verdict(e);
      if (v === 'shadow' || (v === 'dot' && !e.hasAttribute('data-dot'))) out.push((e.tagName + '.' + String(e.className).slice(0, 30)).toLowerCase() + ' [' + v + ']');
    }
    return out;
  };
})();
