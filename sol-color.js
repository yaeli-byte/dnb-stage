
(function () {
  var H = document.documentElement, PROD = H.getAttribute('data-prodfam'), FAM = H.getAttribute('data-solfam') || PROD; if (!FAM) return;
  var T = { credit: [206, .15, '#EBEEF0'], data: [213, .42, '#E6EDF5'], growth: [194, .71, '#E1F4FA'], third: null }[FAM], done = new WeakSet();
  var K = ['background-color', 'background-image', 'box-shadow', 'fill', 'stroke'];
  function hsl(r, g, b) { r /= 255; g /= 255; b /= 255; var x = Math.max(r, g, b), n = Math.min(r, g, b), l = (x + n) / 2, h = 0, s = 0, d = x - n; if (d) { s = l > .5 ? d / (2 - x - n) : d / (x + n); h = x === r ? (g - b) / d + (g < b ? 6 : 0) : x === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; } return [h, s, l]; }
  function rgb(h, s, l) { var a = s * Math.min(l, 1 - l); function f(n) { var k = (n + h / 30) % 12; return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))); } return [f(0), f(8), f(4)]; }
  function hex(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
  function nums(i) { return i.split(/[ ,\/]+/).filter(Boolean).map(Number); }
  function out(q, a) { return a !== undefined ? 'rgba(' + q + ',' + a + ')' : 'rgb(' + q + ')'; }
  function each(v, fn) { return v.replace(/rgba?\(([^)]+)\)/g, function (c, i) { var a = nums(i); if (a[3] === 0) return c; return fn(a, hsl(a[0], a[1], a[2]), c); }); }
  function light(v) {
    return each(v, function (a, q, c) {
      var al = a[3];
      if (a[0] === 94 && a[1] === 94 && a[2] === 134 && al < .3) return out([81, 96, 107], +(al * .87).toFixed(3));   
      if (!(q[0] > 170 && q[0] < 225 && q[1] > .1 && q[2] > .8)) return c;
      var k = a.slice(0, 3).join();
      if (FAM === 'growth' && al > .4 && al < .8) al = .86;                         
      if (k === '229,243,249' || k === '232,236,239') return out(hex(T[2]), al);
      if (FAM === 'growth' && q[2] > .96) return c;
      return out(rgb(T[0], FAM === 'growth' ? T[1] : Math.min(q[1], T[1]), q[2]), al);
    });
  }
  var TILE = { credit: null, data: [[204, 225, 235], [217, 226, 234]], growth: [[206, 233, 241], [206, 225, 231]] }[FAM];
  function paint(root) {
    var F = frames(root).sort(function (a, b) { return b.offsetWidth * b.offsetHeight - a.offsetWidth * a.offsetHeight; }), back = F.length > 1 ? F[0] : null;
    [].slice.call(root.querySelectorAll('*')).forEach(function (e) {
      if (done.has(e)) return; done.add(e);
      var cs = getComputedStyle(e), inBack = back && back.contains(e), w0 = e.offsetWidth, a = !(e instanceof SVGElement) && solid(e), small = a && w0 >= 18 && w0 <= 48 && e.offsetHeight >= 18 && e.offsetHeight <= 48 && !e.textContent.trim();
      if (inBack && cs.color === 'rgb(94, 94, 134)') e.style.setProperty('color', '#5B6A75', 'important');
      if (TILE && small && !a[3]) {
        var tq = hsl(a[0], a[1], a[2]);
        if (inBack && a[0] === 252 && a[1] === 226) return e.style.setProperty('background-color', out(TILE[1]), 'important');
        if (tq[2] > .78 && tq[2] < .925 && tq[0] > 170 && tq[0] < 260) return e.style.setProperty('background-color', out(!inBack && e.querySelector('svg') ? TILE[0] : TILE[1]), 'important');
      }
      K.forEach(function (k) { var v = cs.getPropertyValue(k); if (!v || v === 'none') return; var w = light(v); if (w !== v) e.style.setProperty(k, w, 'important'); });
    });
  }
  
  var P = '#447F8D', N = '#5B8E9B', B = '#7DA7B1', HI = '#9EEDFA', INK = '#004657';
  function solid(e) { var a = nums((getComputedStyle(e).backgroundColor.match(/\(([^)]+)\)/) || [0, '0,0,0,0'])[1]); return a[3] === 0 ? null : a; }
  function ink(v, onHi) {
    return each(v, function (a, q, c) {
      if (onHi) return out(hex(INK));
      if (q[1] > .35 && (q[0] < 45 || q[0] > 340)) return q[2] < .65 ? out(hex('#FFC2BA')) : c;   
      if (q[0] > 180 && q[0] < 205 && q[1] > .45 && q[2] < .6) return out(hex(HI), a[3]);
      return out(hex(q[2] < .36 ? '#FFFFFF' : q[2] < .75 ? '#D5E2F2' : '#FFFFFF'), a[3]);
    });
  }
  function dark(e, inside, onHi) {
    if (done.has(e)) return; done.add(e);
    var cs = getComputedStyle(e), a = solid(e), svg = e instanceof SVGElement, set = function (k, v) { e.style.setProperty(k, v, 'important'); };
    if (e.tagName === 'STYLE') return;
    if (svg) {
      if (e.tagName !== 'svg' && e.tagName !== 'g') {
        var f = cs.fill, s = cs.stroke, teal = /rgb\((0, 131, 161|37, 155, 17[89]|38, 155, 179)\)/, own = e.ownerSVGElement;
        var filled = own && own.__hi;
        if (f !== 'none') { var fq = hsl.apply(0, nums(f.match(/\(([^)]+)\)/)[1])); if (fq[0] > 180 && fq[0] < 205 && fq[1] > .45 && fq[2] < .6) { set('fill', HI); if (own) own.__hi = 1; } else if (fq[2] > .97 && filled) set('fill', INK); else if (fq[2] > .75 && fq[2] < .97) set('fill', B); else if (fq[1] < .5) set('fill', ink(f)); }
        if (s !== 'none') { var sq = hsl.apply(0, nums(s.match(/\(([^)]+)\)/)[1])); if (sq[2] > .97) { if (filled || onHi) set('stroke', INK); } else if (sq[2] > .75) set('stroke', B); else set('stroke', ink(s, onHi)); }
      }
    } else {
      if (a) {
        var q = hsl(a[0], a[1], a[2]), b = e.getBoundingClientRect(), sm = (e.offsetHeight || b.height) < 15 || (e.offsetWidth || b.width) < 15;
        if (q[2] < .15) return;                                                                      
        if (a[0] === 92 && a[1] === 205) return;                                                     
        if (q[1] > .5 && (q[0] < 50 || q[0] > 340)) { if (q[2] < .8) return; }                       
        else if (a.length > 3 && a[0] === 255 && a[3] < .5) set('background-color', 'rgba(255,255,255,.2)');
        else if (q[2] > .8 && !sm) { set('background-color', a[3] !== undefined && a[3] < 1 ? 'rgba(68,127,141,' + Math.max(.6, a[3]) + ')' : inside ? N : P); inside = true; }
        else if (q[0] > 180 && q[0] < 205 && q[1] > .45 && q[2] < .6) { set('background-color', HI); onHi = true; }
        else set('background-color', a[3] !== undefined && a[3] < .5 ? 'rgba(255,255,255,.26)' : B);
      }
      if (cs.backgroundImage !== 'none' && !/146, 206|206, 143/.test(cs.backgroundImage) && /gradient/.test(cs.backgroundImage))
        set('background-image', each(cs.backgroundImage, function (g, q, c) { return q[0] > 180 && q[0] < 205 && q[1] > .45 && q[2] < .6 ? out(hex(HI), g[3]) : q[2] > .8 && q[0] > 170 ? out(hex(B), g[3]) : c; }));
      set('color', ink(cs.color, onHi));
      if (parseFloat(cs.borderTopWidth) || parseFloat(cs.borderBottomWidth)) set('border-color', 'rgba(255,255,255,.24)');
    }
    [].forEach.call(e.children, function (c) { dark(c, inside, onHi); });
  }
  function frames(root) {
    var o = []; (function w(e) { [].forEach.call(e.children, function (c) {
      if (c.tagName === 'svg' || c.tagName === 'STYLE') return; var a = solid(c);
      if (a && a[0] === 255 && a[3] > 0 && a[3] < .5 && (c.offsetWidth || 0) > 80) o.push(c); else w(c); }); })(root); return o;
  }
  function third(root) {
    if (done.has(root)) return; var F = frames(root); if (!F.length) return; done.add(root);
    var back = F.length > 4 ? F.filter(function (f) { return !/252, ?226, ?223|FCE2DF/i.test(f.innerHTML) || f.children.length > 1; })
      : F.slice().sort(function (a, b) { return b.offsetWidth * b.offsetHeight - a.offsetWidth * a.offsetHeight; }).slice(0, 1);
    back.forEach(function (f) { dark(f, false, false); });
  }
  
  function sized(fn) { return function (root) {
    var U = [], e = root;
    if (!root.getClientRects().length) for (; e && e !== document.body; e = e.parentElement) if (getComputedStyle(e).display === 'none') { U.push([e, e.getAttribute('style')]); e.style.setProperty('display', 'block', 'important'); e.style.setProperty('visibility', 'hidden', 'important'); }
    if (root.getClientRects().length && root.querySelector('div')) { fn(root); }
    U.forEach(function (u) { u[1] === null ? u[0].removeAttribute('style') : u[0].setAttribute('style', u[1]); });
  }; }
  function eyebrows() {
    [].forEach.call(document.querySelectorAll('.ns-hero-wrap,.smh-copy'), function (w) {
      [].forEach.call(w.querySelectorAll('span,i,div'), function (e) {
        if (e.closest('.ns-hero-media,.dnb-btn') || e.closest('[aria-hidden="true"]') && !/dot/.test(e.className)) return; var c = getComputedStyle(e);
        if (c.color === 'rgb(0, 131, 161)') e.style.setProperty('color', '#9EEDFA', 'important');
        if (c.backgroundColor === 'rgb(0, 131, 161)') e.style.setProperty('background', '#9EEDFA', 'important');
      });
    });
  }
  function run() {
    if (PROD) { [].forEach.call(document.querySelectorAll('[data-prodhero]'), sized(FAM === 'third' ? third : paint)); return; }   
    var R = [].slice.call(document.querySelectorAll('.ns-hero-media,.ns-prod-media,.smp-media,.pmedia'));
    [].forEach.call(document.querySelectorAll('.smh-copy'), function (c) { if (c.nextElementSibling) R.push(c.nextElementSibling); });
    if (FAM === 'third') { R.forEach(sized(third)); eyebrows(); } else R.forEach(sized(paint));
  }
  
  function enter(root) {
    if (root.__in || !root.getClientRects().length || !root.animate || matchMedia('(prefers-reduced-motion:reduce)').matches) return; root.__in = 1;
    var r = root, k, d = 0;
    do { k = [].filter.call(r.children, function (c) { return c.tagName !== 'STYLE' && !/radial-gradient|inset 0 0 0/.test(c.getAttribute('style') || ''); }); if (k.length !== 1) break; r = k[0]; } while (++d < 9);
    if (!k || k.length < 2) return;
    var E = 'cubic-bezier(.22,1,.36,1)', A = [], area = function (e) { var b = e.getBoundingClientRect(); return b.width * b.height; };
    function add(e, delay, y, ms) { A.push(e.animate([{ opacity: 0, translate: '0 ' + y + 'px' }, {}], { duration: ms || 560, delay: delay, easing: E, fill: 'backwards' })); }
    k.forEach(function (e) { if (e.classList) { e.classList.remove('hv5-in'); e.style.animation = 'none'; } });
    var flow = k.some(function (e) { return e.tagName === 'svg'; });                                  
    if (flow) k.slice().sort(function (a, b) { return a.getBoundingClientRect().top - b.getBoundingClientRect().top; }).forEach(function (e, i) { add(e, 60 + i * 200, 14, 520); });
    var back = k.slice().sort(function (a, b) { return area(b) - area(a); })[0], t = 0;
    if (!flow) add(back, 60, 18);
    var list = !flow && [].slice.call(back.querySelectorAll('div')).filter(function (e) { return e.children.length > 3 && e.offsetHeight > 120; }).sort(function (a, b) { return b.children.length - a.children.length; })[0];
    if (list) [].slice.call(list.children, 0, 12).forEach(function (e, i) { if (e.tagName !== 'STYLE') add(e, 260 + i * 60, 10, 420); });
    var svg = root.getAttribute('data-asset') && /growthopp/.test(root.getAttribute('data-asset')) && [].slice.call(back.querySelectorAll('svg')).sort(function (a, b) { return area(b) - area(a); })[0];
    if (svg) A.push(svg.animate([{ clipPath: 'inset(-20% 100% -20% 0)' }, { clipPath: 'inset(-20% -10% -20% 0)' }], { duration: 1100, delay: 500, easing: 'ease-out', fill: 'backwards' }));
    if (!flow) k.filter(function (e) { return e !== back; }).forEach(function (e, i) { add(e, 720 + i * 170, 14, 520); });
    A.forEach(function (a) { a.pause(); });
    var play = function () { A.forEach(function (a) { a.play(); }); };
    if (!window.IntersectionObserver) return play();
    var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); play(); } }, { threshold: .25 }); io.observe(root);
  }
  function go() {
    run(); [].forEach.call(document.querySelectorAll('[data-prodhero],[data-asset^="growthopp-hero"]'), enter); [80, 500, 1500].forEach(function (t) { setTimeout(run, t); });
    if (window.MutationObserver) new MutationObserver(function (L) {                                 
      if (L.some(function (m) { return m.addedNodes.length && m.target.closest && m.target.closest('.ns-prod-media,.smp-media,.pmedia'); })) run();
    }).observe(document.body, { childList: true, subtree: true });
  }
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', go) : go(); addEventListener('load', function () { setTimeout(run, 60); });
})();
