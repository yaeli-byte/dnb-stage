
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  function fit(cx) {
    var st = $('.stage', cx), ifr = $('iframe', st), phone = st.classList.contains('phone');
    var w = +ifr.getAttribute('width') || +cx.dataset.w, cw = st.clientWidth;
    var s = phone ? Math.min(1, (cw - 24) / w) : Math.min(1, cw / w);
    st.style.setProperty('--s', s); st.style.setProperty('--pw', w);
  }
  function measure(cx, n) {
    n = n || 0;
    var badge = $('[data-live]', cx), ifr = $('iframe', cx), probes = JSON.parse(cx.dataset.probe || '[]');
    if (!probes.length) { badge.textContent = 'no probe — visual only'; return; }
    if (cx.dataset.view && cx.dataset.view !== 'd') { badge.textContent = 'probes are measured at desktop 1440 — switch back to check'; badge.className = 'live'; return; }
    var d; try { d = ifr.contentDocument; d.body.innerHTML; } catch (e) { badge.textContent = 'open over http (cross-origin)'; return; }
    var miss = probes.some(function (p) { return p[2] !== 'exists' && !d.querySelector(p[1]); }) || probes.some(function (p) { return p[2] === 'exists' && !d.querySelector(p[1]); });
    if (miss && n < 12) { badge.textContent = 'measuring…'; setTimeout(function () { measure(cx, n + 1); }, 3000); return; }
    var bad = 0, msg = [];
    probes.forEach(function (p) {
      var el = d.querySelector(p[1]), got = null, ok = false;
      if (p[2] === 'exists') { got = el ? 1 : 0; ok = got === p[3]; }
      else if (el) { got = Math.round(el.getBoundingClientRect()[p[2]] * 100) / 100; ok = Math.abs(got - p[3]) <= p[4]; }
      if (!ok) bad++; msg.push((ok ? '✓ ' : '✗ ') + p[0] + ' ' + (got === null ? 'missing' : got) + ' (spec ' + p[3] + ')');
    });
    badge.textContent = bad ? '✗ drift: ' + msg.filter(function (m) { return m[0] === '✗'; }).join(' · ') : '✓ ' + msg.join(' · ');
    badge.className = 'live ' + (bad ? 'bad' : 'ok'); badge.title = msg.join('\n');
  }
  $$('.cx').forEach(function (cx) {
    var st = $('.stage', cx), ifr = $('iframe', st);
    var native = +cx.dataset.w < 800;
    if (native) { st.classList.add('phone'); ifr.dataset.pw = cx.dataset.w; }
    var tools = document.createElement('div'); tools.className = 'tools';
    ifr.dataset.base = ifr.getAttribute('src');
    var views = JSON.parse(cx.dataset.views || '{}'), names = { m: 'Mobile 390', t: 'Tablet 768', d: 'Desktop 1440', l: 'Large 1920' };
    tools.innerHTML = ['m', 't', 'd', 'l'].filter(function (k) { return views[k]; }).map(function (k) { return '<button data-v="' + k + '"' + (k === 'd' ? ' class="on"' : '') + '>' + names[k] + '</button>'; }).join('');
    cx.dataset.view = 'd';
    if (!native && tools.children.length) $('.cx-meta', cx).prepend(tools);
    function setView(k) {
      var v = views[k]; if (!v) return;
      cx.dataset.view = k;
      $$('button', tools).forEach(function (b) { b.classList.toggle('on', b.dataset.v === k); });
      st.classList.toggle('phone', v[0] < 1000);
      var want = v[3] || ifr.dataset.base; if (ifr.getAttribute('src') !== want) ifr.setAttribute('src', want);
      ifr.width = v[0]; ifr.height = v[1] + v[2];
      st.style.setProperty('--h', v[1]); st.style.setProperty('--crop', v[2]);
      fit(cx); setTimeout(function () { measure(cx); }, 800);
    }
    tools.addEventListener('click', function (e) { if (e.target.dataset && e.target.dataset.v) setView(e.target.dataset.v); });
    ifr.addEventListener('load', function () { fit(cx); });
    new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { o.disconnect(); setTimeout(function () { measure(cx); }, 3500); } }, { threshold: 0.2 }).observe(st);
    fit(cx);
  });
  window.addEventListener('resize', function () { $$('.cx').forEach(fit); });
  
  function isolate(box) {
    var ifr = $('iframe', box), sel = box.dataset.sel, tries = 0;
    function go() {
      var d; try { d = ifr.contentDocument; } catch (e) { return; }
      var el = d && d.body && d.querySelector(sel);
      if (!el) { if (++tries < 60) return setTimeout(go, 500); $('.pmiss', box).hidden = false; return; }
      var st = d.createElement('style');
      st.textContent = '*{animation:none!important;transition:none!important}.en,.en:not(.in){opacity:1!important;transform:none!important;translate:none!important}html,body{margin:0!important;background:#fff!important;min-height:0!important;height:auto!important;overflow:hidden!important}#frame{height:auto!important}';
      d.head.appendChild(st);
      var n = el;
      while (n && n !== d.body) {
        [].forEach.call(n.parentNode.children, function (c) { if (c !== n && !/^(SCRIPT|STYLE|LINK)$/.test(c.tagName)) c.style.display = 'none'; });
        n = n.parentNode;
      }
      d.defaultView.scrollTo(0, 0);
      setTimeout(function () {
        var h = Math.ceil(el.getBoundingClientRect().height) || 600, s = box.clientWidth / 1440;
        ifr.style.height = (h + 4) + 'px'; ifr.style.transform = 'scale(' + s + ')'; box.style.height = Math.ceil(h * s) + 'px';
      }, 700);
    }
    new IntersectionObserver(function (es, o) {
      if (es[0].isIntersecting) { o.disconnect(); ifr.addEventListener('load', function () { setTimeout(go, 1200); }); setTimeout(go, 3000); }
    }, { threshold: 0.01 }).observe(box);
  }
  $$('.plive').forEach(isolate);
  var links = $$('.top nav a');
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id); }); }); }, { rootMargin: '-30% 0px -65% 0px' });
  $$('main > section[id]').forEach(function (s) { io.observe(s); });
})();



(function () {
  var he; try { he = JSON.parse(document.getElementById('he-dict').textContent); } catch (e) { return; }
  var btn = document.querySelector('[data-lang-toggle]'); if (!btn) return;
  function key(el) { return el.getAttribute('data-k') || el.textContent.replace(/\s+/g, ' ').trim(); }
  function targets() { return [].slice.call(document.querySelectorAll('[data-k], .brand b, .ver, .facts span, h3.grp, .cx h5, .cx th, .tools button, .cx-meta .open, .cx-meta > span, .cx header h4, .cx header p, main h2, main h3, main h4, main p, main th, main summary, main figcaption, [data-live]')); }
  function apply(lang) {
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('dir', lang === 'he' ? 'rtl' : 'ltr'); document.documentElement.setAttribute('lang', lang);
    targets().forEach(function (el) {
      if (el.hasAttribute('data-live')) return;
      if (!el.hasAttribute('data-en')) {
        var t0 = el.textContent.replace(/\s+/g, ' ').trim();
        if (!(el.getAttribute('data-k') || he[t0])) {            
          var k1 = el.innerHTML.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
          if (!he[k1]) return;
        }
        el.setAttribute('data-en', el.innerHTML); el.setAttribute('data-t', t0);
      }
      var k = el.getAttribute('data-k') || el.getAttribute('data-en').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
      var dict = he; var v = dict[k] || dict[el.getAttribute('data-t')] || dict[el.getAttribute('data-en')];
      if (lang === 'he' && v) { el.innerHTML = v; }
      else { el.innerHTML = el.getAttribute('data-en'); }
    });
    btn.textContent = lang === 'he' ? 'English' : 'עברית';
    try { localStorage.setItem('sg-lang', lang); } catch (e) {}
  }
  btn.addEventListener('click', function () { apply(document.documentElement.getAttribute('data-lang') === 'he' ? 'en' : 'he'); });
  var saved = null; try { saved = localStorage.getItem('sg-lang'); } catch (e) {}
  if (saved === 'he') apply('he');
})();
