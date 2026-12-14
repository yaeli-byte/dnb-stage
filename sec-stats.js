
(function () {
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function mount(sec) {
    if (sec.hasAttribute('data-stx-done')) return;
    var src = sec.querySelector('script[type="application/json"]'), raw = src ? src.textContent : sec.getAttribute('data-stx-json');   
    if (!raw) return;
    var d; try { d = JSON.parse(raw); } catch (e) { return; }
    sec.classList.add('stx', 'stx--' + (d.layout || 'grid'), 'stx--' + (d.ground || 'dark'));
    var art = sec.querySelector('[data-stx-art]');
    var wrap = el('div', 'stx__wrap'), panel = el('div', 'stx__panel');
    if (sec.hasAttribute('data-stx-fit')) sec.classList.add('stx--fit');
    if (art) { art.classList.add('stx__art'); panel.appendChild(art); }
    var head = el('div', 'stx__head'), eb = el('div', 'stx__eb');
    eb.setAttribute('data-eb-dots', '2');
    eb.appendChild(el('i')); eb.appendChild(el('span', null, d.eyebrow || '')); eb.appendChild(el('i'));
    head.appendChild(eb); if (d.h2) head.appendChild(el('h2', 'stx__h2', d.h2));
    var ul = el('ul', 'stx__grid'); if (d.cols) ul.style.setProperty('--stx-cols', d.cols);
    (d.items || []).forEach(function (it) {
      var li = el('li', 'stx__item'), cap = el('div', 'stx__cap'), img = el('img'), p = el('p');
      img.src = 'fig/stat-node.svg?v=20261213p'; img.alt = ''; p.innerHTML = it[1].replace(/,\s+(?![^<]*>)/, ',<br>');   
      cap.appendChild(img); cap.appendChild(p);
      li.appendChild(el('p', 'stx__num', it[0])); li.appendChild(cap); ul.appendChild(li);
    });
    panel.appendChild(head); panel.appendChild(ul); wrap.appendChild(panel); sec.appendChild(wrap);
    sec.setAttribute('data-stx-done', ''); if (!sec.getAttribute('aria-label')) sec.setAttribute('aria-label', d.eyebrow || 'מספרים');
  }
  function all() { [].forEach.call(document.querySelectorAll('[data-stx]'), mount); }
  all(); if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', all);
  window.DNBStats = { mount: mount };
})();
