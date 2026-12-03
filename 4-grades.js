// ===== Class codes (change them here, one place). Students type the code before opening an exam. =====
// Gate switch: false = exams open directly (gate disabled). Set true to bring the class-code gate back.
var GATE_ON = false;
var CODES = {
  p4: 'P4-4821', p5: 'P5-5173', p6: 'P6-6390',   // الرابع / الخامس / السادس الابتدائي
  m1: 'M1-1746', m2: 'M2726', m3: 'M3771',   // الأول / الثاني / الثالث الإعدادي
  s1: 'B1-1285', s2: 'B2-2437', s3: 'B3-3862'    // الأول / الثاني / الثالث بكالوريا
};
// To add a grade later: add one line to the right stage below.
// To add an exam to a grade: add  exams: [ { title: '...', url: '...' } ]  to that grade.
var STAGES = [
  { id: 'primary', name: 'المرحلة الابتدائية', icon: '🎒', grades: [
    { id: 'p4', name: 'الصف الرابع الابتدائي' },
    { id: 'p5', name: 'الصف الخامس الابتدائي' },
    { id: 'p6', name: 'الصف السادس الابتدائي' } ] },
  { id: 'prep', name: 'المرحلة الإعدادية', icon: '📘', grades: [
    { id: 'm1', name: 'الصف الأول الإعدادي' },
    { id: 'm2', name: 'الصف الثاني الإعدادي', exams: [
      { title: 'امتحان إلكتروني: الدرس الأول - حضارة بلاد اليونان ومصر تحت حكم الإسكندر الأكبر - الوحدة الرابعة', url: 'https://docs.google.com/forms/d/e/1FAIpQLSeQmlaCCThG7Z6J52MLL5EAHWE9FGl7YghUl1OtsEtC6YbdEw/viewform' } ] },
    { id: 'm3', name: 'الصف الثالث الإعدادي', exams: [
      { title: 'امتحان إلكتروني: الدرس الأول - نظم الغابات والحشائش في قارات العالم الجديد - الوحدة الثالثة', url: 'https://docs.google.com/forms/d/e/1FAIpQLSfQ21i6he_3cn2rrsX_SzvdB501OqxaFLb8tr5Fl0TIrgjoyA/viewform' } ] } ] },
  { id: 'sec', name: 'مرحلة البكالوريا', icon: '🎓', grades: [
    { id: 's1', name: 'الصف الأول بكالوريا' },
    { id: 's2', name: 'الصف الثاني بكالوريا' },
    { id: 's3', name: 'الصف الثالث بكالوريا' } ] }
];
(function () {
  var el = document.getElementById('grades');
  if (!el) return;
  var kind = el.getAttribute('data-kind'); // 'home', 'exams' or 'reviews'
  var html = '';
  STAGES.forEach(function (s) {
    html += '<h3 class="stage-title"><span>' + s.icon + '</span> ' + s.name + '</h3><div class="grade-grid">';
    s.grades.forEach(function (g) {
      if (kind === 'home') {
        html += '<div class="grade-box" id="home-' + g.id + '"><h4>' + g.name + '</h4>' +
          '<div class="grade-links"><a href="exams.html#' + g.id + '">الامتحانات</a><a href="reviews.html#' + g.id + '">المراجعات</a></div></div>';
      } else {
        var what = kind === 'exams' ? 'امتحانات' : 'مراجعات';
        var items = kind === 'exams' ? (g.exams || []) : [];
        if (items.length) {
          html += '<div class="grade-box" id="' + g.id + '"><h4>' + g.name + '</h4><ul class="exam-list">';
          items.forEach(function (e, i) {
            html += '<li><a class="exam-link" href="#" data-g="' + g.id + '" data-i="' + i + '"><span class="exam-ico">📝</span><span>' + e.title + '</span><em>ابدأ الامتحان ←</em></a></li>';
          });
          html += '</ul></div>';
        } else {
          html += '<div class="grade-box" id="' + g.id + '"><h4>' + g.name + '</h4>' +
            '<span class="soon-tag">قريباً</span><p>' + what + ' ' + g.name + ' ستضاف هنا قريباً.</p></div>';
        }
      }
    });
    html += '</div>';
  });
  el.innerHTML = html;
})();

// ===== Class-code gate =====
function normCode(v) {
  return String(v || '').replace(/[٠-٩]/g, function (d) { return d.charCodeAt(0) - 1632; })
    .replace(/[\s\-_]/g, '').toUpperCase();
}
function findGrade(id) {
  for (var a = 0; a < STAGES.length; a++) for (var b = 0; b < STAGES[a].grades.length; b++)
    if (STAGES[a].grades[b].id === id) return STAGES[a].grades[b];
}
function openExam(url) {
  var w = window.open(url, '_blank');
  if (!w) window.location.href = url;
}
function askCode(g, exam) {
  var ov = document.createElement('div');
  ov.className = 'gate-overlay';
  ov.innerHTML = '<div class="gate-box" role="dialog" aria-modal="true">' +
    '<div class="gate-ico">🔐</div><h3>كود ' + g.name + '</h3>' +
    '<p>اكتب كود صفك لفتح الامتحان. هتلاقي الكود عند مستر منصور.</p>' +
    '<form><input type="text" dir="ltr" autocomplete="off" autocapitalize="characters" placeholder="مثال: M3-0000" aria-label="كود الصف">' +
    '<div class="gate-err" aria-live="polite"></div>' +
    '<div class="gate-btns"><button type="submit" class="btn btn-gold">فتح الامتحان</button><button type="button" class="btn btn-ghost gate-cancel">إلغاء</button></div></form></div>';
  document.body.appendChild(ov);
  var input = ov.querySelector('input'), err = ov.querySelector('.gate-err');
  input.focus();
  function close() { document.body.removeChild(ov); }
  ov.querySelector('.gate-cancel').onclick = close;
  ov.addEventListener('click', function (ev) { if (ev.target === ov) close(); });
  ov.querySelector('form').onsubmit = function (ev) {
    ev.preventDefault();
    if (normCode(input.value) && normCode(input.value) === normCode(CODES[g.id])) {
      try { sessionStorage.setItem('ok-' + g.id, '1'); } catch (x) {}
      close(); openExam(exam.url);
    } else {
      err.textContent = 'الكود ده مش صح. اتأكد إنه كود ' + g.name + ' وجرّب تاني، أو اسأل مستر منصور عن الكود الصحيح.';
      input.select();
    }
  };
}
document.addEventListener('click', function (ev) {
  var a = ev.target.closest && ev.target.closest('a.exam-link');
  if (!a) return;
  ev.preventDefault();
  var g = findGrade(a.getAttribute('data-g')), exam = g.exams[+a.getAttribute('data-i')];
  var ok = false; try { ok = sessionStorage.getItem('ok-' + g.id) === '1'; } catch (x) {}
  if (!GATE_ON || ok) openExam(exam.url); else askCode(g, exam);
});
