/* ===== حركة موحّدة للمنصة (mns-motion) — سكربت صغير: تسلسل الدخول + خروج ناعم عند الانتقال ===== */
(function () {
  'use strict';
  try {
    var mq = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq && mq.matches) return; /* المستخدم طالب تقليل الحركة: المنصة تفضل زي ما هي */

    var SEL2 = '.cards > *, .grade-grid > *, .gc, .grade-box, .top-card, .lesson-card, .exam-link, .exam-list > li, .top-grid > *, tbody > tr';
    var CAP1 = 6, CAP2 = 9, BASE2 = 140;

    function ok(el) {
      if (!el || el.nodeType !== 1) return false;
      if (el.hasAttribute('data-mns')) return false;
      var t = el.tagName;
      return !(t === 'SCRIPT' || t === 'STYLE' || t === 'LINK' || t === 'TEMPLATE');
    }
    function mark(el, cls, i, base) {
      el.setAttribute('data-mns', '1');
      el.style.setProperty('--m-i', i);
      if (base != null) el.style.setProperty('--m-base', base + 'ms');
      el.classList.add(cls);
    }
    function level2(block, base) {
      if (!block.querySelectorAll) return;
      var items = block.querySelectorAll(SEL2), n = 0;
      for (var i = 0; i < items.length && n < CAP2; i++) {
        if (!ok(items[i])) continue;
        mark(items[i], 'mns-in-card', n, base);
        n++;
      }
    }
    function firstRun() {
      var main = document.querySelector('main');
      if (!main) return;
      var kids = main.children, idx = 0;
      for (var i = 0; i < kids.length; i++) {
        var el = kids[i];
        if (!ok(el)) continue;
        var d = Math.min(idx, CAP1);
        mark(el, 'mns-in', d, null);
        if (el.children.length && !el.matches('.card,.gc,.top-card,.lesson-card,.grade-box')) level2(el, BASE2 + d * 50);
        idx++;
      }
    }

    var raf = 0, pending = [];
    function applyBatch(nodes) {
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        if (!n.isConnected) continue;
        if (n.parentNode && n.parentNode.tagName === 'MAIN') {
          if (ok(n)) { mark(n, 'mns-in', 0, null); level2(n, BASE2); }
          continue;
        }
        if (n.matches && n.matches(SEL2)) {
          if (ok(n)) mark(n, 'mns-in-card', 0, BASE2);
          continue;
        }
        if (n.querySelectorAll) {
          var sub = n.querySelectorAll(SEL2), k = 0;
          for (var s = 0; s < sub.length && k < CAP2; s++) {
            if (ok(sub[s])) { mark(sub[s], 'mns-in-card', k, BASE2); k++; }
          }
        }
      }
    }
    function watch() {
      var main = document.querySelector('main');
      if (!main || !window.MutationObserver) return;
      new MutationObserver(function (muts) {
        for (var i = 0; i < muts.length; i++) {
          var added = muts[i].addedNodes;
          for (var j = 0; j < added.length; j++) if (added[j].nodeType === 1) pending.push(added[j]);
        }
        if (!pending.length || raf) return;
        raf = requestAnimationFrame(function () { raf = 0; var b = pending; pending = []; applyBatch(b); });
      }).observe(main, { childList: true, subtree: true });
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () { firstRun(); watch(); });
    } else { firstRun(); watch(); }

    /* ---- الانتقال بين الخانات: المحتوى يمشي بهدوء، الهيدر يفضل ثابت ---- */
    function target(el) {
      while (el && el !== document) {
        if (el.tagName === 'A' || (el.tagName === 'BUTTON' && el.getAttribute('data-href'))) return el;
        el = el.parentNode;
      }
      return null;
    }
    function leave(href) {
      var root = document.documentElement;
      if (root.classList.contains('mns-leaving')) return;
      root.classList.add('mns-leaving');
      var done = false;
      var go = function () { if (done) return; done = true; location.href = href; };
      setTimeout(go, 190);
      setTimeout(go, 900); /* أمان: لو حصل أي حاجة، الانتقال لازم يتم */
    }
    document.addEventListener('click', function (e) {
      try {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        var el = target(e.target);
        if (!el) return;
        var url = null;
        if (el.tagName === 'A') {
          if (el.target && el.target !== '_self') return;
          if (el.hasAttribute('download')) return;
          var h = el.getAttribute('href') || '';
          if (!h || h.charAt(0) === '#') return;
          if (/^(mailto:|tel:|javascript:|blob:|data:)/i.test(h)) return;
          url = new URL(el.href, location.href);
        } else {
          if (el.getAttribute('data-blank') === '1') return;
          var u = el.getAttribute('data-href') || '';
          if (!u || u.charAt(0) === '#') return;
          url = new URL(u, location.href);
        }
        if (url.origin !== location.origin) return;
        var ext = (url.pathname.toLowerCase().match(/\.([a-z0-9]+)$/) || [])[1];
        if (ext && ext !== 'html' && ext !== 'htm') return; /* ملفات/تحميلات: زي ما هي */
        if (url.pathname === location.pathname && url.search === location.search) return; /* نفس الصفحة */
        e.preventDefault();
        e.stopPropagation();
        leave(url.href);
      } catch (x) { /* لو حصل أي خطأ، التنقل الافتراضي بيمشي زي ما هو */ }
    }, true);

    window.addEventListener('pageshow', function () {
      document.documentElement.classList.remove('mns-leaving');
    });
  } catch (e) {}
})();


/* ---- زينة الكريسمس: بتحمّل طبقة الزينة لوحدها، مش بتعطّل أي حاجة ---- */
(function(){try{
  if(window.__mnsXmas) return; window.__mnsXmas=1;
  function start(){
    try{
      if(!document.body) return;
      if(document.getElementById('xmasStars')) return;
      function mk(id,cid,z){var d=document.createElement('div');d.id=id;d.style.cssText='position:fixed;inset:0;z-index:'+z+';pointer-events:none;overflow:hidden';var c=document.createElement('canvas');c.id=cid;c.style.cssText='width:100%;height:100%;display:block';d.appendChild(c);document.body.insertBefore(d,document.body.firstChild);}
      mk('xmasBack','xmasBackCv',0); mk('xmasFront','xmasStars',9999);
      var s=document.createElement('script'); s.src='/xmas.js?v=2'; s.async=true; document.body.appendChild(s);
    }catch(e){}
  }
  if(document.body) start(); else document.addEventListener('DOMContentLoaded', start);
}catch(e){}})();
