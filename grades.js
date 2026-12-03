// To add a grade later: add one line to the right stage below.
var STAGES = [
  { id: 'primary', name: 'المرحلة الابتدائية', icon: '🎒', grades: [
    { id: 'p4', name: 'الصف الرابع الابتدائي' },
    { id: 'p5', name: 'الصف الخامس الابتدائي' },
    { id: 'p6', name: 'الصف السادس الابتدائي' } ] },
  { id: 'prep', name: 'المرحلة الإعدادية', icon: '📘', grades: [
    { id: 'm1', name: 'الصف الأول الإعدادي' },
    { id: 'm2', name: 'الصف الثاني الإعدادي' },
    { id: 'm3', name: 'الصف الثالث الإعدادي' } ] },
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
        html += '<div class="grade-box" id="' + g.id + '"><h4>' + g.name + '</h4>' +
          '<span class="soon-tag">قريباً</span><p>' + what + ' ' + g.name + ' ستضاف هنا قريباً.</p></div>';
      }
    });
    html += '</div>';
  });
  el.innerHTML = html;
})();
