/* سطر التاريخ الميلادي بالعربي — بيتحسب من تاريخ الجهاز عند التحميل وبيتحدث لوحده كل يوم */
(function () {
  var DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var AR = '٠١٢٣٤٥٦٧٨٩';
  function ar(n) {
    return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; });
  }
  function label(d) {
    return DAYS[d.getDay()] + ' ' + ar(d.getDate()) + ' ' + MONTHS[d.getMonth()] + ' ' + ar(d.getFullYear());
  }
  function style() {
    if (document.getElementById('mns-date-style')) return;
    var st = document.createElement('style');
    st.id = 'mns-date-style';
    st.textContent = '.mns-date{display:block;text-align:center;font-size:clamp(.7rem,2.4vw,.82rem);font-weight:700;color:rgba(183,168,212,.9);letter-spacing:.2px;padding:5px 12px 0;line-height:1.5}';
    document.head.appendChild(st);
  }
  function paint() {
    var el = document.getElementById('mnsDate');
    if (el) el.textContent = label(new Date());
  }
  function start() {
    style();
    var el = document.getElementById('mnsDate');
    if (!el) {
      var h = document.querySelector('header');
      if (!h) return;
      el = document.createElement('div');
      el.id = 'mnsDate';
      el.className = 'mns-date';
      h.insertBefore(el, h.firstChild);
    }
    paint();
    setInterval(paint, 60 * 1000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) paint(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
