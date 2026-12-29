
(function () {
  if (document.documentElement.getAttribute('data-fb-fit') === 'off') return;
  
  function homeFit(fr, fb) {
    var root = document.documentElement;
    if (window.innerWidth < 1441) { root.style.removeProperty('--fbx'); return; }
    var z = parseFloat(getComputedStyle(root).zoom) || 1;
    root.style.setProperty('--fbx', '0px');
    var over = (fb.getBoundingClientRect().bottom - fr.getBoundingClientRect().bottom) / z;
    root.style.setProperty('--fbx', (over > 0 ? Math.ceil(over) : 0) + 'px');
  }
  function fit() {
    [].slice.call(document.querySelectorAll('#faq')).forEach(function (faq) {
      var fb = faq.querySelector(':scope > #fb');
      if (!fb || !faq.getClientRects().length) return;
      var fr = faq.closest('#frame');
      if (fr && fr.querySelector(':scope > #hero')) { homeFit(fr, fb); return; } 
      if (getComputedStyle(fb).position !== 'absolute') return;
      
      var qs = [].filter.call(faq.querySelectorAll('.qa'), function (q) { return q.getClientRects().length; }), last = qs[qs.length - 1];
      if (last && window.innerWidth >= 768) {
        fb.style.setProperty('transition', 'none', 'important');      
        fb.style.removeProperty('top');
        var y = last.offsetHeight, e = last;                            
        while (e && e !== faq) { y += e.offsetTop; e = e.offsetParent; }
        if (e === faq && fb.offsetTop < y + 80) fb.style.setProperty('top', (y + 80 - (parseFloat(getComputedStyle(fb).marginTop) || 0)) + 'px', 'important');
        if (window.ResizeObserver && !faq.__fbq) { faq.__fbq = new ResizeObserver(fit); faq.__fbq.observe(last.parentNode); }
      }
      faq.style.setProperty('height', (fb.offsetTop + fb.offsetHeight) + 'px', 'important');
      if (fr && /^\d/.test(fr.style.height || '') === false) {  }
    });
  }
  function boot() {
    fit();
    window.addEventListener('resize', fit);
    window.addEventListener('load', fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    if (window.ResizeObserver) { var fb = document.querySelector('#faq > #fb'); if (fb) new ResizeObserver(fit).observe(fb); }
    setTimeout(fit, 600); setTimeout(fit, 2000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  var mo = new MutationObserver(function () { if (document.querySelector('#faq > #fb')) { mo.disconnect(); boot(); } });
  if (!document.querySelector('#faq > #fb')) { mo.observe(document.documentElement, { childList: true, subtree: true }); setTimeout(function () { mo.disconnect(); }, 12000); }
})();
