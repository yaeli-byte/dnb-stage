
(function () {
  var A = window.DNB_FAM_ART; if (!A) return;
  function fit(box, html, w, h, asLayer) {
    var holder = document.createElement('div'); holder.innerHTML = html;
    var art = holder.firstElementChild; if (!art) return;
    var bw = box.clientWidth, bh = box.clientHeight; if (!bw || !bh) return false;   
    var k = Math.min(bw / w, bh / h, 1.2);
    var wrap = document.createElement('div');
    wrap.setAttribute('data-fam-art', '');
    wrap.style.cssText = 'position:absolute;left:50%;top:50%;width:' + w + 'px;height:' + h + 'px;transform:translate(-50%,-50%) scale(' + k + ');transform-origin:center center;direction:rtl';
    
    art.style.position = 'relative'; art.style.flex = 'none';
    art.style.width = w + 'px'; art.style.height = h + 'px'; art.classList.add('asset-go');
    wrap.appendChild(art);
    box.innerHTML = ''; box.style.position = box.style.position || 'relative';
    if (asLayer) {            
      var lay = document.createElement('div'); lay.className = 'lay on';
      lay.style.cssText = 'position:absolute;inset:0;opacity:1';
      lay.appendChild(wrap); box.appendChild(lay);
    } else box.appendChild(wrap);
    return true;
  }
  function size(html) {
    if (/^<div[^>]*class="[^"]*ns-prod-media/.test(html)) return [618, 520];
    if (/^<div[^>]*class="[^"]*ns-hero-media/.test(html)) return [571, 450];
    var m = /width:\s*(\d+)px;\s*height:\s*(\d+)px/.exec(html); return m ? [+m[1], +m[2]] : [571, 450];
  }
  function go() {
    var st = document.querySelector('.fh .fh__visual') || document.querySelector('.fh .fh__stage');
    if (A.hero && st && !st.querySelector('[data-fam-art]')) {
      var s = size(A.hero), stage = st.closest('.fh__stage') || st;
      st.style.transform = 'none'; st.style.width = '100%'; st.style.height = stage.clientHeight + 'px';
      fit(st, A.hero, s[0], s[1]);
    }
    [].forEach.call(document.querySelectorAll('.solsec .sol'), function (sol) {
      var h = sol.querySelector('h3'), art = sol.querySelector('.sart');
      var nm = h && (h.textContent || '').trim(), html = nm && A.sols && A.sols[nm];
      if (!html || !art || art.getAttribute('data-media') === 'fam') return;
      var s = size(html);
      if (fit(art, html, s[0], s[1], true)) art.setAttribute('data-media', 'fam');
    });
  }
  function later() { go(); setTimeout(go, 400); setTimeout(go, 1500); }
  if (document.readyState === 'complete') later(); else addEventListener('load', later);
  new MutationObserver(function () { go(); }).observe(document.documentElement, { childList: true, subtree: true });
  
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.solsec')) { setTimeout(go, 30); setTimeout(go, 350); } }, true);
  document.addEventListener('keydown', function () { setTimeout(go, 60); }, true);
})();
