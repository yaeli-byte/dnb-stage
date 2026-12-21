
(function () {
  if (window.__dnbSnap) return;
  var Z = 1.1, CAP = 1584;
  var MAP = { '10.0': 11, '12.0': 13, '13.3': 14, '14.0': 15, '16.0': 18, '18.0': 20, '22.0': 24, '24.0': 26, '26.0': 28, '32.0': 36, '44.0': 48, '61.0': 68, '102.0': 112 };
  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEMPLATE: 1, CANVAS: 1, 'DNB-GLOBE': 1, svg: 1, SVG: 1, IMG: 1, VIDEO: 1, IFRAME: 1 };
  function even(x) { return 2 * Math.round(x / 2); }
  function target(fs, E) {
    if (Math.abs(E - Z) < 0.002) { var k = (Math.round(fs * 10) / 10).toFixed(1); if (MAP[k] != null) return MAP[k]; }
    var r = fs * E; return r < 20 ? Math.round(r) : even(r);
  }
  function hasText(e) { for (var c = e.firstChild; c; c = c.nextSibling) if (c.nodeType === 3 && /\S/.test(c.nodeValue)) return true; return false; }
  var done = new Set(), ezCache = new WeakMap(), on = false;
  function zoomOf(e) {                                   
    if (!e || e.nodeType !== 1) return 1;
    var c = ezCache.get(e); if (c != null) return c;
    var z = parseFloat(getComputedStyle(e).zoom) || 1;
    c = z * zoomOf(e.parentElement); ezCache.set(e, c); return c;
  }
  function collect(root, out) {
    if (!root || root.nodeType !== 1) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT, { acceptNode: function (n) { return SKIP[n.tagName] ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; } });
    var n = SKIP[root.tagName] ? null : root;
    while (n) { if (!done.has(n) && hasText(n)) out.push(n); n = w.nextNode(); }
  }
  function snap(els) {
    if (!els.length) return;
    ezCache = new WeakMap();
    var read = els.map(function (e) {                    
      var cs = getComputedStyle(e);
      if (cs.display === 'none') return null;
      return [e.dataset.snapFs && e.style.getPropertyPriority('font-size') === 'important' ? parseFloat(e.dataset.snapFs) : parseFloat(cs.fontSize), cs.lineHeight === 'normal' ? NaN : parseFloat(cs.lineHeight), zoomOf(e)];
    });
    els.forEach(function (e, i) {
      var r = read[i]; if (!r || !(r[0] > 0)) return;
      var fs = r[0], lh = r[1], E = r[2], R = target(fs, E);
      if (!('snapO' in e.dataset)) {               
        e.dataset.snapO = JSON.stringify([e.style.getPropertyValue('font-size'), e.style.getPropertyPriority('font-size'), e.style.getPropertyValue('line-height'), e.style.getPropertyPriority('line-height')]);
      }
      e.dataset.snapFs = fs; e.dataset.snapLh = isNaN(lh) ? '' : lh;
      e.style.setProperty('font-size', (R / E) + 'px', 'important');
      if (!isNaN(lh)) e.style.setProperty('line-height', (even(R * (lh / fs)) / E) + 'px', 'important');
      done.add(e);
    });
  }
  function clear() {
    done.forEach(function (e) {
      e.style.removeProperty('font-size'); e.style.removeProperty('line-height');
      if (e.dataset.snapO) { try { var o = JSON.parse(e.dataset.snapO); if (o[0]) e.style.setProperty('font-size', o[0], o[1]); if (o[2]) e.style.setProperty('line-height', o[2], o[3]); } catch (x) {} }
      delete e.dataset.snapFs; delete e.dataset.snapLh; delete e.dataset.snapO;
    });
    done.clear(); on = false;
  }
  
  function hz() { return parseFloat(getComputedStyle(document.documentElement).zoom) || 1; }
  
  function wide() { return window.innerWidth > 1440 && hz() > 1.0001; }
  var lastZ = 0;
  function all() { if (!wide()) { if (on) clear(); return; } if (on && hz() !== lastZ) clear(); lastZ = hz(); on = true; var out = []; collect(document.body, out); snap(out); }
  var pend = new Set(), t = 0;
  function flush() { t = 0; if (!wide()) return; var out = []; pend.forEach(function (r) { if (r.isConnected) collect(r, out); }); pend.clear(); snap(out); }
  function start() {
    all();
    new MutationObserver(function (ms) {
      if (!on) { if (!t) t = setTimeout(function () { t = 0; all(); }, 120); return; }
      ms.forEach(function (m) {
        if (m.type === 'attributes') {                
          var e = m.target; if (done.has(e) && e.style.getPropertyPriority('font-size') !== 'important') { done.delete(e); pend.add(e); }
          return;
        }
        if (m.target && m.target.nodeType === 1) pend.add(m.target);
        m.addedNodes.forEach(function (n) { if (n.nodeType === 1) pend.add(n); });
      });
      if (!t) t = setTimeout(flush, 120);
    }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] });
    var rt = 0; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { if (wide()) { clear(); all(); } else if (on) clear(); }, 200); });
    [0, 300, 900, 2000, 5000].forEach(function (ms) { setTimeout(all, ms); });
    
    var rd = 0; function redo() { clearTimeout(rd); rd = setTimeout(function () { if (wide()) { clear(); all(); } }, 60); }
    window.addEventListener('load', function () { redo(); setTimeout(redo, 400); });
    new MutationObserver(redo).observe(document.head, { attributes: true, subtree: true, attributeFilter: ['media'] });
    [].forEach.call(document.querySelectorAll('link[rel=stylesheet]'), function (l) { l.addEventListener('load', redo); });
  }
  window.__dnbSnap = { all: all, clear: clear, Z: Z, CAP: CAP, MAP: MAP, zoomOf: zoomOf };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
