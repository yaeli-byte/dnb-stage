
(function () {
  var MAP = [
    
    [/^שיווק ומכירות$/, 'marketing.html'],
    
    [/^הבלוג שלנו$/, 'blog-lobby.html'],
    [/^הצטרפו אלינו$/, 'careers.html'],
    
    [/^מאחורי הדאטה שלנו$|^הדאטה שלנו$/, 'data.html'],
    [/^לשכת אשראי$|^לשכת האשראי$/, 'bureau.html'],
    [/^סיכוני אשראי צרכני$/, 'consumer-credit.html'],      
    [/^סיכוני אשראי עסקי$/, 'solution.html'],
    [/^צמיחה עסקית$/, 'growth-a.html'],
    
    
    [/^Master Data$/, 'sol-masterdata.html'], [/^API$/, 'sol-api.html'], [/^סיכוני ציות ורגולציה$/, 'sol-compliance.html'],
    [/^ארגז כלים(?: לשיווק ומכירות)?$/, 'product-toolbox.html'], [/^דוחות פיננסיים$/, 'product-reports.html'],
    [/^ניהול דאטה ו-AI$|^AI$/, 'family-data.html'],
    [/^סיכוני ספקים$/, 'sol-supplier.html'], [/^הזדמנויות צמיחה$|^חשיפה והזדמנויות$/, 'sol-growthopp.html'],   
    [/^ניהול סיכוני צד שלישי$|^ניהול סיכוני צד ג׳?$|^סיכוני צד ג׳?$|^סיכוני ציות ורגולציה$/, 'family-third.html'],
    [/Supplier Intelligence$/, 'product-supplier.html'],
    [/Compliance Intelligence$/, 'product-compliance.html'],
    [/^Finance Analytics$/, 'product-fa.html'],
    [/^D&B Direct\+$/, 'product-directplus.html'],
    [/^D&B Connect$|^Data Integration$/, 'product-connect.html'],
    [/^D&B Hoovers$/, 'product-hoovers.html'],
    // family — the solution family, in its three layouts
    
    
    [/^ניהול סיכונים$|^ניהול סיכוני אשראי$|^ניהול סיכוני אשראי$|^משפחת פתרונות|^צמיחה עסקית$|^אשראי צרכני$|^ניהול דאטה ו-AI$|^פתרונות נוספים|^לעמוד משפחת הפתרונות$|^לכל הפתרונות$|^ניהול סיכוני צד שלישי$|^ניהול סיכוני צד שלישי$/, 'family-a1.html'],   
    // the single solution page
    
    [/^ניהול סיכונים פיננסיים|^לעמוד הפתרון|^תמונת מצב פיננסית|^סיכוני ספקים|^בקרה וטיוב רגולטיבי|^סיכוני ציות ורגולציה$|^בדיקות אשראי$|^ניטור ובקרת אשראי$|^מודולים מותאמים לבחינת אשראי|^פתרונות מותאמים לבחינת אשראי|^הזדמנויות עסקיות$|^Master Data$|^API$|^AI$/, 'solution.html'],
    // the product page
    
    
    [/^מערכת ניהול סיכונים|^לעמוד המוצר|^למידע נוסף$/, 'product.html'],
    // industries
    [/^פתרונות לפי תעשיות$|^תעשיות$|^לכל התעשיות|^סקטורים נוספים$/, 'lobby.html'],
    
    
    
    [/^ייצור ותעשייה$/, 'ind-manufacturing.html'],
    [/^בנייה, תשתיות ונדל/, 'ind-construction.html'],
    [/^טכנולוגיה ותוכנה$/, 'ind-technology.html'],
    [/^פיננסים, ביטוח/, 'ind-finance.html'],
    [/^ייבוא וייצוא$|^יבוא ויצוא$|^קמעונאות|^תחבורה ולוגיסטיקה$|^אנרגיה, מים|^חקלאות$/, 'ind-a.html'],
    // ── 15/10, round 48: the two pages from content/cd-2026-10-15 ──
    [/^מספר D-U-N-S$|^D-U-N-S$|^מספר DUNS$/, 'duns.html'],
    [/^אודות$|^הסיפור שלנו$/, 'about.html'],
    // the homepage
    [/^עמוד הבית$|^ראשי$/, 'index.html'],
  ];

  

  
  var NOPAGE = /^Finance Analytics$/;      

  
  var here = (location.pathname.split('/').pop() || 'index.html')
               .replace(/^u-/, '');

  

  
  
  function label(a) {
    
    var dn = a.getAttribute('data-navlabel');
    if (dn) return dn.replace(/\s+/g, ' ').trim();
    var h = a.querySelector('h2,h3,h4,.t,.lbl');
    if (h) return (h.textContent || '').replace(/\s+/g, ' ').trim();
    
    var leaf = null;
    var walk = document.createTreeWalker(a, NodeFilter.SHOW_ELEMENT, null, false), n;
    while ((n = walk.nextNode())) {
      if (n.children.length) continue;                 // not a leaf
      
      if (n.closest('[aria-hidden="true"]')) continue;
      var v = (n.textContent || '').replace(/\s+/g, ' ').trim();
      if (!v) continue;                                // icon / rule / spacer
      leaf = v; break;
    }
    var t = (a.textContent || '').replace(/\s+/g, ' ').trim();
    if (leaf && leaf.length <= 60) return leaf;
    
    if (t.length > 44) t = t.split(/[.,:·|]| {2,}/)[0].trim();
    return t;
  }
  
  var NAVBTN = /^למידע נוסף$|^לעמוד המוצר$|^לעמוד הפתרון$|^למוצר$/;
  function upgradeButtons(root) {
    [].forEach.call((root || document).querySelectorAll('button'), function (b) {
      var lbl = (b.textContent || '').replace(/\s+/g, ' ').trim();
      var own = b.getAttribute('data-navlabel');   
      if (!NAVBTN.test(lbl) && !own) return;
      if (b.closest && b.closest('a')) return;
      var a = document.createElement('a');
      a.className = b.className;
      
      var st = b.getAttribute('style');
      if (st) a.setAttribute('style', st + (/text-decoration/.test(st) ? '' : '; text-decoration:none') +
        (/direction|dnb-btn/.test(st + ' ' + (b.className || '')) ? '' : '; direction:' + getComputedStyle(b.parentElement || b).direction));   // 30/11: a system .dnb-btn is LTR site-wide (badge LEFT) — it must NOT take its RTL parent's direction (that mirrored the badge to the right and swapped the 8/16 padding); only a legacy inline-styled export button follows its parent
      a.setAttribute('href', '#');
      var blk = b.closest && b.closest('.ns-prod-block, .prod, .pcard, article');
      var nm = blk && blk.querySelector('h3, h2');
      var nt = own || (nm ? (nm.textContent || '').replace(/\s+/g, ' ').trim() : '');
      if (nt) a.setAttribute('data-navlabel', nt);
      a.setAttribute('data-navbtn', '1');
      while (b.firstChild) a.appendChild(b.firstChild);
      if (b.parentNode) b.parentNode.replaceChild(a, b);
    });
  }
  function wire(root) {
  [].forEach.call((root || document).querySelectorAll('a'), function (a) {
    var href = a.getAttribute('href');
    if (href && href !== '#' && !/^#/.test(href)) return;   // already points somewhere
    
    if (a.getAttribute('aria-disabled') === 'true') return;
    if (a.hasAttribute('data-nopage')) return;   
    var t = label(a);
    if (!t) return;
    if (NOPAGE.test(t)) {
      a.setAttribute('aria-disabled', 'true');
      a.setAttribute('title', 'לא נבנה בפרוטוטייפ הזה');
      return;
    }
    for (var i = 0; i < MAP.length; i++) {
      if (MAP[i][0].test(t)) {
        if (MAP[i][1] !== here) a.setAttribute('href', MAP[i][1]);
        return;
      }
    }
    
    if (a.getAttribute('data-navbtn')) {
      a.setAttribute('aria-disabled', 'true');
      a.setAttribute('title', 'לא נבנה בפרוטוטייפ הזה');
    }
  });
  }

  
  (function () {
    if (document.querySelector('script[src*="content/popup.js"]') || window.__popup) return;
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'content/popup.css?v=20261213h';
    document.head.appendChild(l);
    var s = document.createElement('script'); s.src = 'content/popup.js?v=20261213e';   
    (document.body || document.head).appendChild(s);
  })();
  
  (function () {
    if (document.querySelector('script[src*="foot-phone.js"]') || !document.querySelector('script[src*="home-sections.js"]')) return;
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'foot-phone.css?v=20261220a';
    document.head.appendChild(l);
    var s = document.createElement('script'); s.src = 'foot-phone.js?v=20261213c';
    (document.body || document.head).appendChild(s);
  })();
  
  (function () {
    
    var img = document.querySelector('#header a img[src*="logo"], #header img[src*="logo"]');
    var a = img && img.closest ? img.closest('a') : null;
    if (a && (!a.getAttribute('href') || a.getAttribute('href') === '#')) {
      if (here !== 'index.html') a.setAttribute('href', 'index.html');
      a.setAttribute('aria-label', 'D\u0026B — לעמוד הבית');
    }
  })();

  upgradeButtons(document);
  wire(document);
  
  new MutationObserver(function (recs) {
    recs.forEach(function (r) {
      [].forEach.call(r.addedNodes, function (n) {
        if (n.nodeType === 1) { upgradeButtons(n.querySelectorAll ? n : document);
                                wire(n.querySelectorAll ? n : document); }
      });
    });
  }).observe(document.documentElement, {childList: true, subtree: true});


})();


(function () {
  var st = document.createElement('style');
  st.textContent =  'nav[aria-label="פירורי לחם"] [aria-hidden="true"],.crumb-in .sep{display:block!important;width:4px;height:4px;min-height:0;border-radius:50%;background:#64727c!important;opacity:1!important;font-size:0!important;line-height:0!important;color:transparent!important;flex:0 0 auto;align-self:center;margin:0;padding:0}' +
    'nav[aria-label="פירורי לחם"] a,nav[aria-label="פירורי לחם"] .crumb-in a{flex:0 0 auto;white-space:nowrap}' +
    'nav[aria-label="פירורי לחם"],.crumb-in{flex-wrap:nowrap!important}nav[aria-label="פירורי לחם"] [aria-current]{white-space:nowrap;flex:0 0 auto;max-width:100%;overflow:hidden;text-overflow:ellipsis}' +
    'nav[aria-label="פירורי לחם"] .crumb-ell{font-weight:500;letter-spacing:1px;color:#64727c;text-decoration:none;display:flex;align-items:center;min-height:44px;padding:0 2px}';
  document.head.appendChild(st);
  function isSep(e) { return e.getAttribute('aria-hidden') === 'true' && !e.textContent.trim().replace(/[\u00b7·]/g, ''); }
  function fit(nav) {
    var host = nav.querySelector('.crumb-in') || nav;
    [].forEach.call(host.querySelectorAll('.crumb-ell,.crumb-ell-sep'), function (e) { e.remove(); });
    [].forEach.call(host.children, function (e) { e.removeAttribute('data-cf'); });
    if (nav.__open) return;
    var kids = [].slice.call(host.children), items = kids.filter(function (e) { return !isSep(e); });
    if (items.length < 4 || host.scrollWidth <= host.clientWidth + 1) return;
    var ell = document.createElement('a'); ell.className = 'crumb-ell'; ell.href = '#'; ell.setAttribute('role', 'button');
    ell.setAttribute('aria-label', 'הצגת כל הנתיב'); ell.textContent = '…';
    var sep0 = items[0].nextElementSibling && isSep(items[0].nextElementSibling) ? items[0].nextElementSibling : null;
    [2, 1].some(function (tail) {            
      kids.forEach(function (e) { e.removeAttribute('data-cf'); });
      var hid = items.slice(1, items.length - tail), hide = [];
      hid.forEach(function (it) { hide.push(it); var nx = it.nextElementSibling; if (nx && isSep(nx)) hide.push(nx); });
      hide.forEach(function (e) { e.setAttribute('data-cf', ''); });
      ell.title = hid.map(function (x) { return x.textContent.trim(); }).join(' › ');
      if (!ell.parentNode) { host.insertBefore(ell, hide[0]); if (sep0) { var c = sep0.cloneNode(true); c.className += ' crumb-ell-sep'; host.insertBefore(c, hide[0]); } }
      return host.scrollWidth <= host.clientWidth + 1;
    });
    ell.addEventListener('click', function (ev) { ev.preventDefault(); nav.__open = true; fit(nav); });
  }
  
  function phoneTrim(nav) {
    
    var phone = !!(nav.classList.contains('m-swipe') || nav.classList.contains('m') || nav.closest('.crumb-c.m') || innerWidth < 768);
    var host = nav.querySelector('.crumb-in') || nav;
    var items = [].filter.call(host.children, function (e) { return !isSep(e) && !e.classList.contains('crumb-ell'); });
    if (!items.length) return;
    if (!nav.__tagged) {
      nav.__tagged = true;
      var first = items[0];
      function notPage(e) { var h = e.getAttribute('href') || ''; return /^(index\.html)?#/.test(h) || /^index\.html#/.test(h) || h === '#'; }
      
      items.forEach(function (it) {
        if (it.hasAttribute('aria-current')) return;
        var h = it.getAttribute('href') || '';
        if (it === first && (/index\.html$/.test(h) || /^ראשי$/.test(it.textContent.trim())) || notPage(it)) {
          it.setAttribute('data-ph-drop', ''); var nx = it.nextElementSibling; if (nx && isSep(nx)) nx.setAttribute('data-ph-drop', '');
        }
      });
    }
    [].forEach.call(host.querySelectorAll('[data-ph-drop]'), function (e) { if (phone) e.style.setProperty('display', 'none', 'important'); else e.style.removeProperty('display'); });
    var band = nav.closest('.crumb-c') || nav;
    var left = items.filter(function (e) { return !e.hasAttribute('data-ph-drop'); }).length;
    if (phone && left < 2) { band.style.setProperty('display', 'none', 'important'); band.__phHidden = true; }   
    else if (band.__phHidden) { band.style.removeProperty('display'); band.__phHidden = false; }
  }
  function all() { [].forEach.call(document.querySelectorAll('nav[aria-label="פירורי לחם"]'), function (n) { phoneTrim(n); n.__open = false; fit(n); }); }
  addEventListener('load', function () { setTimeout(all, 300); setTimeout(all, 1500); });
  addEventListener('resize', all);
})();


(function () { if (document.querySelector('link[href^="dnb-close.css"]')) return; var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'dnb-close.css?v=20261213a'; document.head.appendChild(l); })();

(function () { if (document.querySelector('link[href^="chips.css"]')) return; var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'chips.css?v=20261130c'; document.head.appendChild(l); })();


(function () { if (document.querySelector('script[src^="head-rhythm.js"]')) return; var sc = document.createElement('script'); sc.src = 'head-rhythm.js?v=20261130a'; document.head.appendChild(sc); })();


(function () { if (!document.querySelector('link[href^="dot-lock.css"]')) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'dot-lock.css?v=20261213b'; document.head.appendChild(l); } if (!document.querySelector('script[src^="dot-lock.js"]')) { var sc = document.createElement('script'); sc.src = 'dot-lock.js?v=20261213b'; document.head.appendChild(sc); } })();

(function () { if (document.querySelector('script[src^="ground-follow.js"]')) return; var sc = document.createElement('script'); sc.src = 'ground-follow.js?v=20261229a'; document.head.appendChild(sc); })();

(function () { if (document.querySelector('script[src^="fb-fit.js"]')) return; var sc = document.createElement('script'); sc.src = 'fb-fit.js?v=20261229h'; document.head.appendChild(sc); })();

(function () { var done;   
  function add() { if (done || (!document.querySelector('.solsec, .fa1-art') && !/[?&]panels=1/.test(location.search))) return; done = 1; if (document.querySelector('script[src^="hero-art-panels.js"]')) return; var sc = document.createElement('script'); sc.src = 'hero-art-panels.js?v=20261229t'; document.head.appendChild(sc); }
  add(); addEventListener('load', add); if (document.readyState === 'complete') setTimeout(add, 300); })();
