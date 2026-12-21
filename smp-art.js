
(function () {
  var STYLE = 'position:absolute; left:50%; top:50%; width:713px; height:600px; overflow:clip; ' +
              'background-image:linear-gradient(180deg,#F6F8FA 0%,#F4F6F8 100%); transform-origin:center; ' +
              'transform:translate(-50%,-50%) scale(var(--k,.42))';
  function mount() {
    var boxes = [].slice.call(document.querySelectorAll('.smp-media'));
    if (!boxes.length) return;
    boxes.forEach(function (m) { m.style.height = 'auto'; m.style.aspectRatio = '618 / 520'; });
    var art = window.DNB_SOL_ART1;   
    var first = boxes.find(function (m) { return m.querySelector('.hv5'); });
    if (art && first && !first.querySelector('.sv2-fit')) {
      var fit = document.createElement('div');
      fit.className = 'sv2-fit'; fit.setAttribute('style', STYLE); fit.innerHTML = art;
      [].slice.call(first.children).forEach(function (c) { c.remove(); });
      first.appendChild(fit);
    }
    size();
  }
  function size() {
    [].forEach.call(document.querySelectorAll('.smp-media .sv2-fit'), function (p) {
      var b = p.parentElement, w = b.clientWidth - 32, h = b.clientHeight - 32;
      if (w > 0 && h > 0) p.style.setProperty('--k', Math.min(w / 713, h / 600).toFixed(4));
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
  addEventListener('load', size); addEventListener('resize', size);
  if (window.ResizeObserver) addEventListener('load', function () {
    var ro = new ResizeObserver(size); [].forEach.call(document.querySelectorAll('.smp-media'), function (m) { ro.observe(m); });
  });
})();
