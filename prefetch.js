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
