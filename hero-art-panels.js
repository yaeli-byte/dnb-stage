
(function () {
  if (window.__heroArtPanels) return; window.__heroArtPanels = 1;
  var SOL = {        
    'סיכוני אשראי עסקי': ['hero-sol-v2', 571, 450],
    'סיכוני אשראי צרכני': ['hero-consumer-credit', 571, 450],
    'לשכת אשראי': ['hero-bureau', 640, 600],
    'שיווק ומכירות': ['hero-sol-marketing', 571, 450],
    'Master Data': ['hero-sol-masterdata', 571, 450],
    'API': ['hero-sol-api', 571, 450],
    'סיכוני ציות ורגולציה': ['hero-sol-compliance', 571, 450],
    'סיכוני ספקים': ['hero-sol-supplier', 571, 450],
    'חשיפה והזדמנויות': ['hero-sol-growthopp', 571, 450],
    'הזדמנויות צמיחה': ['hero-sol-growthopp', 571, 450]
  };
  var PROD = [       
    [/מערכת ניהול סיכונים/, ['hero-product-risk', 601, 600]],
    [/Finance Analytics/, ['hero-product-fa', 601, 600]],
    [/דוחות פיננסיים/, ['hero-product-reports', 601, 600]],
    [/Direct\+/, ['hero-product-directplus', 601, 600]],
    [/Data Integration|D&B Connect/, ['hero-product-connect-rotem', 601, 600]],
    [/ארגז כלים/, ['hero-product-toolbox', 601, 600]],
    [/Hoovers/, ['hero-product-hoovers', 601, 600]],
    [/Compliance Intelligence/, ['hero-product-compliance', 601, 600]],
    [/Supplier Intelligence/, ['hero-product-supplier', 601, 600]]
  ];
  
  if (!/[?&]panels=1/.test(location.search)) PROD = [];
  
  var BOX = { 'hero-sol-marketing': [188, 49, 665, 339], 'hero-sol-v2': [223, 46, 560, 340], 'hero-sol-masterdata': [240, 84, 590, 396], 'hero-sol-growthopp': [250, 137, 506, 288],
    'hero-consumer-credit': [456, 30, 334, 285], 'hero-sol-api': [221, 42, 553, 339], 'hero-sol-supplier': [215, 50, 640, 340], 'hero-bureau': [325, 93, 380, 420, '.bhx'], 'hero-sol-compliance': [246, 133, 500, 320] };
  function put(box, a) {
    var bw = box.clientWidth, bh = box.clientHeight;
    if (!bw || !bh) return false;      
    var B = BOX[a[0]], k = B ? Math.min((bw - 48) / B[2], (bh - 44) / B[3], 1.1) : Math.min(bw / a[1], bh / a[2], 1);
    var f = box.querySelector('iframe[data-hap]');
    if (!f || f.getAttribute('data-hap') !== a[0]) {
      box.innerHTML = '';
      f = document.createElement('iframe');
      f.setAttribute('data-hap', a[0]); f.setAttribute('aria-hidden', 'true'); f.setAttribute('tabindex', '-1');
      f.setAttribute('scrolling', 'no'); f.setAttribute('allowtransparency', 'true'); f.loading = 'lazy';
      f.src = 'panel-art/' + a[0] + '.html?v=20261229r';
      f.addEventListener('load', function () { place(f); });
      box.style.position = box.style.position || 'relative';
      box.appendChild(f);
    }
    if (B) {
      var W = bw / k, H = bh / k;
      f.style.cssText = 'position:absolute;left:0;top:0;width:' + W + 'px;height:' + H + 'px;border:0;background:transparent;pointer-events:none;transform:scale(' + k + ');transform-origin:0 0';
      f.__own = B[4]; f.__at = [(W - B[2]) / 2 - B[0], (H - B[3]) / 2 - B[1]]; place(f);
      return true;
    }
    f.style.cssText = 'position:absolute;left:50%;top:50%;width:' + a[1] + 'px;height:' + a[2] + 'px;border:0;background:transparent;pointer-events:none;' +
      'transform:translate(-50%,-50%) scale(' + k + ');transform-origin:center center';
    return true;
  }
  function place(f) {
    var d; try { d = f.contentDocument; } catch (e) {} if (!d || !d.body || !d.body.firstElementChild || !f.__at) return;
    d.documentElement.style.overflow = 'hidden';
    d.body.style.setProperty('overflow', 'visible', 'important');
    [['position', 'absolute'], ['left', '0'], ['top', '0'], ['right', 'auto'], ['width', '1000px']].forEach(function (q) { d.body.style.setProperty(q[0], q[1], 'important'); });   
    d.body.style.setProperty('transform', 'translate(' + f.__at[0] + 'px,' + f.__at[1] + 'px)', 'important');
    var own = f.__own && d.querySelector(f.__own);      
    if (own) { own.style.setProperty('overflow', 'visible', 'important'); var ox = own.getBoundingClientRect().left - d.body.getBoundingClientRect().left;
      d.body.style.setProperty('transform', 'translate(' + (f.__at[0] - ox) + 'px,' + f.__at[1] + 'px)', 'important'); }
    if (!d.__dots) { tint(d); enter(f); }
    if (d.__dots) return; d.__dots = 1;      
    [].forEach.call(d.querySelectorAll('body *'), function (e) { if (e.offsetWidth > 560 && /radial-gradient/.test(d.defaultView.getComputedStyle(e).backgroundImage)) e.style.setProperty('background-image', 'none', 'important'); });
  }
  
  function tint(d) {
    var st = d.createElement('style');
    st.textContent = '.ns-hero-wrap::before,.ns-hero-wrap::after{background-image:none!important}';
    d.head.appendChild(st);
    var W = d.defaultView, grey = document.documentElement.getAttribute('data-family') !== 'growth';
    [].forEach.call(d.querySelectorAll('body *'), function (e) {
      var cs = W.getComputedStyle(e), mk = cs.maskImage || cs.webkitMaskImage || '';
      if (/0\.35\) 100%\), linear-gradient\(to right/.test(mk)) ['mask-image', '-webkit-mask-image'].forEach(function (k) { e.style.setProperty(k, 'linear-gradient(180deg,#000 62%,rgba(0,0,0,.2) 100%),linear-gradient(to right,rgba(0,0,0,.35) 0%,#000 34%)', 'important'); });
      if (!grey) { if (cs.backgroundColor === 'rgb(229, 243, 249)') e.style.setProperty('background-color', '#E1F4FA', 'important'); return; }   
      ['background-color', 'background-image', 'box-shadow'].forEach(function (k) { var v = cs.getPropertyValue(k); if (!v || v === 'none') return; var w = greyer(v); if (w !== v) e.style.setProperty(k, w, 'important'); });
    });
  }
  function greyer(v) {
    return v.replace(/rgba?\(([^)]+)\)/g, function (c, i) {
      var a = i.split(/[ ,\/]+/).filter(Boolean).map(Number), x = Math.max(a[0], a[1], a[2]) / 255, n = Math.min(a[0], a[1], a[2]) / 255, l = (x + n) / 2, t = x - n;
      if (l < .8 || !t || a[2] < a[0] || a[3] === 0) return c;                 
      if (t / (1 - Math.abs(2 * l - 1)) < .2) return c;
      var q = .15 * (1 - Math.abs(2 * l - 1)) / 2, g = [l - q, l + q * .13, l + q].map(function (z) { return Math.round(z * 255); });
      return a.length > 3 ? 'rgba(' + g + ',' + a[3] + ')' : 'rgb(' + g + ')';
    });
  }
  
  function anims(el) { try { return el.contentDocument ? el.contentDocument.getAnimations() : el.getAnimations({ subtree: true }); } catch (e) { return []; } }
  function enter(el) {
    if (!window.IntersectionObserver || el.__io || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    var box = el.contentDocument ? el.parentElement : el, seen = false;
    anims(el).forEach(function (a) { a.pause(); a.currentTime = 0; });
    el.__io = new IntersectionObserver(function (es) {
      var e = es[es.length - 1];
      if (!e.boundingClientRect.width) { seen = false; return; }
      if (e.intersectionRatio < .35 || seen) return; seen = true;
      var L = anims(el); L.forEach(function (a) { a.currentTime = 0; a.play(); });
      if (!L.length && el.animate) el.animate([{ opacity: 0, translate: '0 14px' }, { opacity: 1, translate: '0 0' }], { duration: 520, easing: 'cubic-bezier(.22,1,.36,1)' });
    }, { threshold: [0, .35] });
    el.__io.observe(box);
  }
  function go() {
    [].forEach.call(document.querySelectorAll('.solsec .sol'), function (sol) {
      var h = sol.querySelector('h3'), box = sol.querySelector('.sart'), a = h && SOL[(h.textContent || '').trim()];
      if (a && box && put(box, a)) box.setAttribute('data-media', 'fam'); else if (box && !a && box.clientWidth) enter(box);      
    });
    [].forEach.call(document.querySelectorAll('#ns-prod-sec, .ns-sec'), function (sec) {
      var media = sec.querySelectorAll('.ns-prod-media'); if (!media.length) return;
      var tabs = sec.querySelectorAll('.ns-prod-tab');
      [].forEach.call(media, function (m, i) {
        var label = tabs.length ? (tabs[i] && tabs[i].textContent) : sec.textContent.slice(0, 400);
        for (var j = 0; j < PROD.length; j++) if (PROD[j][0].test(label || '')) { put(m, PROD[j][1]); m.classList.add('has-hap'); break; }
      });
    });
  }
  function phone() {
    
    [].forEach.call(document.querySelectorAll('.fa1-art'), function (box) {
      var p = box, h = null; for (var i = 0; i < 4 && p && !h; i++) { p = p.parentElement; h = p && p.querySelector('h3'); }
      var a = h && SOL[(h.textContent || '').trim()]; if (a) put(box, a);
    });
    
    var seen = [];
    [].forEach.call(document.querySelectorAll('.smp-media'), function (m) {
      var sec = m.closest('section'); if (!sec || seen.indexOf(sec) > -1) return; seen.push(sec);
      var media = sec.querySelectorAll('.smp-media');
      var labels = [].filter.call(sec.querySelectorAll('button'), function (b) { return PROD.some(function (r) { return r[0].test(b.textContent || ''); }); });
      [].forEach.call(media, function (box, i) {
        var label = labels[i] ? labels[i].textContent : (media.length === 1 ? sec.textContent.slice(0, 400) : '');
        for (var j = 0; j < PROD.length; j++) if (PROD[j][0].test(label || '')) { put(box, PROD[j][1]); break; }
      });
    });
  }
  var go0 = go; go = function () { go0(); phone(); };
  var t; function soon() { clearTimeout(t); t = setTimeout(go, 60); }
  if (document.readyState === 'complete') go(); else addEventListener('load', go);
  setTimeout(go, 600); setTimeout(go, 2000);
  addEventListener('resize', soon);
  document.addEventListener('click', function () { setTimeout(go, 40); setTimeout(go, 400); }, true);
  new MutationObserver(function (ms) {
    for (var i = 0; i < ms.length; i++) { var n = ms[i].target; if (n.closest && n.closest('.sart, .ns-prod-media, .fa1-art, .smp-media') && !(ms[i].addedNodes[0] && ms[i].addedNodes[0].tagName === 'IFRAME')) { soon(); return; } }
  }).observe(document.documentElement, { childList: true, subtree: true });
})();
