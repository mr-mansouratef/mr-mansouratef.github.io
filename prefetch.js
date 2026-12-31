/* تحميل مسبق على دفعات بعد ما الصفحة تخلص — مش بيعطّل أول فتحة */
(function () {
  if (!('serviceWorker' in navigator)) return;
  var PAGES = ['/lessons.html','/exams.html','/reviews.html','/notebook.html','/timetable.html','/timetable-student.html','/top.html','/golden.html','/login.html','/taqyeem.html'];
  var c = navigator.connection || {};
  var et = (c.effectiveType || '');
  if (c.saveData || et.indexOf('2g') > -1 || et === 'slow-2g' || et === '3g') return;
  var i = 0;
  function batch() {
    if (i >= PAGES.length) return;
    PAGES.slice(i, i + 4).forEach(function (u) { try { fetch(u, { cache: 'no-cache' }); } catch (e) {} });
    i += 4;
    if (i < PAGES.length) setTimeout(batch, 900);
  }
  function start() { setTimeout(batch, 1200); }
  if (document.readyState === 'complete') start();
  else addEventListener('load', start, { once: true });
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
