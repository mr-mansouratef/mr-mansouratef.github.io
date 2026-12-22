/* معاينة التنقل الفوري — ملف مستقل، مبيتستخدمش على اللايف */
(function () {
  var PAGES = ['index.html','lessons.html','exams.html','golden.html','reviews.html','notebook.html','vip.html','login.html'];
  var SET = {}; PAGES.forEach(function (n) { SET[n] = 1; });

  function mapTarget(u) {
    if (!u) return null;
    if (/^(https?:|mailto:|tel:|javascript:|#)/i.test(u)) return null;
    var name = u.split('#')[0].split('?')[0].split('/').pop();
    if (!SET[name]) return null;
    return '/preview/' + name + (u.indexOf('?') > -1 ? u.slice(u.indexOf('?')) : '');
  }

  document.addEventListener('click', function (e) {
    var t = e.target, dest = null;
    while (t && t !== document) {
      if (t.tagName === 'A' && t.getAttribute('href')) { dest = mapTarget(t.getAttribute('href')); break; }
      if (t.tagName === 'BUTTON' && t.getAttribute('data-href')) { dest = mapTarget(t.getAttribute('data-href')); break; }
      t = t.parentNode;
    }
    if (!dest) return;
    e.preventDefault();
    e.stopPropagation();
    try { sessionStorage.setItem('pv_t0', String(Date.now())); } catch (x) {}
    location.href = dest;
  }, true);

  // prefetch بعد ما الصفحة تفتح: التحميل المسبق بيدخل الكاش عن طريق الـservice worker
  window.addEventListener('load', function () {
    setTimeout(function () {
      PAGES.forEach(function (n) {
        var l = document.createElement('link');
        l.rel = 'prefetch'; l.as = 'document'; l.href = '/preview/' + n;
        document.head.appendChild(l);
      });
    }, 500);
  });

  // شارة القياس: بتظهر زمن التنقل الفعلي على الجهاز
  function badge() {
    var t0 = null;
    try { t0 = sessionStorage.getItem('pv_t0'); } catch (x) {}
    var d = document.createElement('div');
    d.dir = 'rtl';
    d.style.cssText = 'position:absolute;z-index:2147483000;font:600 13px/1.5 Cairo,system-ui,sans-serif;color:#141024;background:#f5c85a;padding:7px 12px;border-radius:10px;box-shadow:0 6px 18px rgba(0,0,0,.35);direction:rtl;pointer-events:none';
    function place() { d.style.top = (window.scrollY + window.innerHeight - d.offsetHeight - 12) + 'px'; d.style.left = '12px'; }
    place();
    addEventListener('scroll', place, { passive: true });
    addEventListener('resize', place);
    var ms = t0 ? (Date.now() - Number(t0)) : null;
    var sw = navigator.serviceWorker && navigator.serviceWorker.controller ? 'كاش ✓' : 'تحميل أول';
    d.textContent = (ms === null ? 'أول فتح' : '⚡ التنقل: ' + ms + ' مللي') + ' — ' + sw + ' (معاينة)';
    document.body.appendChild(d);
    try { sessionStorage.removeItem('pv_t0'); } catch (x) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', badge); else badge();
})();
