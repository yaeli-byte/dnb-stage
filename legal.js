
(function () {
  var root = document.querySelector('.lgx.lg');
  if (!root) return;
  var secs = [].slice.call(root.querySelectorAll('.lg-sec'));
  var tocs = [].slice.call(document.querySelectorAll('.lgx.lg [data-toc], [data-pop] [data-toc]'));
  var cur = root.querySelector('[data-cur]');
  var bar = root.querySelector('[data-bar]');
  var btn = bar && bar.querySelector('.lg-pm');
  var pop = document.querySelector('[data-pop]');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var active = -1;

  function setTop() {                       // the phone bar sticks BELOW the sticky site header
    var h = document.getElementById('header'), t = 0;
    if (h) { var cs = getComputedStyle(h); if (cs.position === 'sticky' || cs.position === 'fixed') t = Math.round(h.getBoundingClientRect().height); }
    root.style.setProperty('--lg-top', t + 'px');
  }
  function set(i) {
    if (i === active) return;
    active = i;
    tocs.forEach(function (n) {
      [].forEach.call(n.querySelectorAll('a'), function (a, k) {
        a.classList.toggle('on', k === i);
        if (k === i) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
      });
    });
    if (cur && secs[i]) {
      cur.innerHTML = '';
      var n = secs[i].querySelector('h2 .num'), t = secs[i].querySelector('h2');
      var a = document.createElement('span'); a.className = 'num'; a.textContent = n ? n.textContent : '';
      var b = document.createElement('span'); b.textContent = t ? t.textContent.replace(n ? n.textContent : '', '') : '';
      cur.appendChild(a); cur.appendChild(b);
    }
  }
  function spy() {
    var topLine = (bar && bar.offsetParent !== null ? (parseFloat(getComputedStyle(root).getPropertyValue('--lg-top')) || 0) + 90 : 130);
    var idx = 0;
    for (var i = 0; i < secs.length; i++) { if (secs[i].getBoundingClientRect().top <= topLine) idx = i; }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) idx = secs.length - 1;
    set(idx);
  }
  var tick = false;
  addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(function () { tick = false; spy(); }); } }, { passive: true });
  addEventListener('resize', function () { setTop(); spy(); });

  function close() { if (!pop || pop.hidden) return; pop.hidden = true; document.documentElement.style.overflow = ''; btn.setAttribute('aria-expanded', 'false'); btn.focus(); }
  function openPop() { pop.hidden = false; document.documentElement.style.overflow = 'hidden'; btn.setAttribute('aria-expanded', 'true'); var c = pop.querySelector('.dnb-close'); if (c) c.focus(); }
  if (btn && pop) {
    btn.addEventListener('click', function () { if (pop.hidden) openPop(); else close(); });
    pop.addEventListener('click', function (e) { if (e.target.closest('[data-close]')) close(); });
    document.addEventListener('keydown', function (e) {
      if (pop.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') { var f = [].slice.call(pop.querySelectorAll('button,a')); if (!f.length) return; var i = f.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } }
    });
  }
  tocs.forEach(function (n) {
    n.addEventListener('click', function (e) {
      var a = e.target.closest('a'); if (!a) return;
      var s = document.getElementById(a.getAttribute('href').slice(1)); if (!s) return;
      e.preventDefault(); if (pop && !pop.hidden) { pop.hidden = true; document.documentElement.style.overflow = ''; btn.setAttribute('aria-expanded', 'false'); }
      s.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      try { history.replaceState(null, '', a.getAttribute('href')); } catch (x) {}
    });
  });
  setTop(); spy();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { setTop(); spy(); });
  setTimeout(function () { setTop(); spy(); }, 600);
})();
