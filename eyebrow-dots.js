
(function () {
  var SEL = '.eb, .eyebrow';
  function isDot(n) {
    if (n.nodeType !== 1) return false;
    if (n.tagName === 'I') return true;
    if (n.tagName !== 'SPAN') return false;
    if ((n.textContent || '').trim()) return false;      
    var r = n.getBoundingClientRect();
    return r.width > 0 && r.width < 10;
  }
  function run() {
    [].forEach.call(document.querySelectorAll(SEL), function (eb) {
      if (eb.hasAttribute('data-eb-dots')) return;
      var r = eb.getBoundingClientRect();
      if (r.height < 8 || r.width < 8) return;
      
      var pe = eb.parentElement;
      for (var k = 0; k < 4 && pe && pe.parentElement && pe.getBoundingClientRect().width < r.width + 40; k++) pe = pe.parentElement;
      var par = pe && pe.getBoundingClientRect();
      if (!par || !par.width) return;

      
      var lab = [].slice.call(eb.children).filter(function (c) { return !isDot(c) && (c.textContent || '').trim(); })[0];
      var lr;
      if (lab) lr = lab.getBoundingClientRect();
      else {
        
        var rg = document.createRange();
        var tn = [].slice.call(eb.childNodes).filter(function (n) { return n.nodeType === 3 && n.textContent.trim(); })[0];
        if (tn) { rg.selectNodeContents(tn); lr = rg.getBoundingClientRect(); }
        if (!lr || !lr.width) lr = r;
      }
      var slack = par.width - lr.width;
      var offCentre = Math.abs((lr.left + lr.right) / 2 - (par.left + par.right) / 2);
      var centred = slack > 24 && offCentre < 12;

      
      [].slice.call(eb.children).forEach(function (c) { if (isDot(c)) c.remove(); });
      eb.setAttribute('data-eb-dots', centred ? '2' : '1');

      function dot() {
        var i = document.createElement('i');
        i.className = 'eb-dot';
        i.setAttribute('aria-hidden', 'true');
        return i;
      }
      
      eb.insertBefore(dot(), eb.firstChild);
      if (centred) eb.appendChild(dot());
    });
  }
  
  function normalize() {
    [].forEach.call(document.querySelectorAll('span,p,div,b,a'), function (e) {
      if (e.children.length > 1) return;
      var t = (e.textContent || '').trim();
      if (!t || t.length > 40) return;
      var cs = getComputedStyle(e);
      if (Math.abs(parseFloat(cs.fontSize) - 14) > 1.1 || +cs.fontWeight < 500 ||
          !(parseFloat(cs.letterSpacing) >= 0.3)) return;
      var host = e.parentElement; if (!host) return;
      
      if (e.closest('.ev-tag,.dnb-chip,.g-tag') || /(^|\s)(ev-tag|g-tag|dnb-chip)(\s|$)/.test(host.className || '')) return;
      var dots = [];
      [].forEach.call(host.children, function (c) {
        if (c === e || c.contains(e)) return;
        var r = c.getBoundingClientRect(), ccs = getComputedStyle(c);
        
        if (!(r.width > 0 && r.width <= 10 && Math.abs(r.width - r.height) < 1.5 &&
              (parseFloat(ccs.borderRadius) >= r.width / 3 || c.tagName === 'IMG' || c.hasAttribute('data-dot')))) return;  
        dots.push(c);
        c.style.setProperty('width', '4px', 'important');
        c.style.setProperty('height', '4px', 'important');
        c.style.setProperty('border-radius', '50%', 'important');
        c.style.setProperty('background', cs.color, 'important');
        c.style.setProperty('flex', '0 0 auto', 'important');
        
        if (/[\u0590-\u05FF]/.test(t) && host.children.length === 2) {
          var pr = host.parentElement && host.parentElement.getBoundingClientRect(), hr = host.getBoundingClientRect();
          if (pr && Math.abs((hr.left + hr.right) / 2 - (pr.left + pr.right) / 2) > 12 && (hr.left + hr.right) / 2 > (pr.left + pr.right) / 2)
            host.style.setProperty('direction', 'rtl', 'important');
        }
      });
      fixCount(e, host, dots);
    });
  }
  
  function fixCount(e, host, dots) {
    if (!dots.length || host.hasAttribute('data-eb-dots') || host.hasAttribute('data-eb-fixed')) return;
    var rg = document.createRange(); rg.selectNodeContents(e); var L = rg.getBoundingClientRect();
    if (!L.width) return;
    var pe = host; for (var k = 0; k < 4 && pe && pe.parentElement && pe.getBoundingClientRect().width < L.width + 60; k++) pe = pe.parentElement;
    var P = pe.getBoundingClientRect(), mid = (L.left + L.right) / 2;
    var centred = (P.width - L.width) > 24 && Math.abs(mid - (P.left + P.right) / 2) < 12;
    host.setAttribute('data-eb-fixed', centred ? '2' : '1');
    if (centred && dots.length === 1) {
      var c2 = dots[0].cloneNode(true);
      if (dots[0].compareDocumentPosition(e) & Node.DOCUMENT_POSITION_FOLLOWING) e.after(c2); else e.before(c2);
    } else if (!centred && dots.length >= 2) {
      dots.forEach(function (d) { var x = d.getBoundingClientRect(); if ((x.left + x.right) / 2 < mid) d.remove(); });
    }
    if (!centred) {
      var one = dots.filter(function (d) { return d.isConnected; })[0];
      if (one) { var x = one.getBoundingClientRect(); if ((x.left + x.right) / 2 < mid)
        host.style.setProperty('direction', getComputedStyle(host).direction === 'rtl' ? 'ltr' : 'rtl', 'important'); }
    }
  }
  
  function again() {
    [].forEach.call(document.querySelectorAll('[data-eb-dots="1"]'), function (e) { if (e.getClientRects().length) e.removeAttribute('data-eb-dots'); });
    both();
  }
  function both() { run(); normalize(); }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(both, 0); });
  } else { setTimeout(both, 0); }
  
  addEventListener('load', function () { setTimeout(again, 60); setTimeout(again, 1500); });
})();
