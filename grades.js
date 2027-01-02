// ===== PWA: installable app (manifest, icons, service worker). App name lives in manifest.webmanifest only. =====
(function () {
  try {
    var h = document.head, add = function (tag, attrs) { var e = document.createElement(tag); for (var k in attrs) e.setAttribute(k, attrs[k]); h.appendChild(e); };
    add('link', { rel: 'manifest', href: '/manifest.webmanifest' });
    add('meta', { name: 'theme-color', content: '#150826' });
    add('link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' });
    add('link', { rel: 'icon', type: 'image/png', href: '/favicon.png' });
    add('meta', { name: 'mobile-web-app-capable', content: 'yes' });
    add('meta', { name: 'apple-mobile-web-app-capable', content: 'yes' });
    add('meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'black-translucent' });
    if ('serviceWorker' in navigator) window.addEventListener('load', function () { navigator.serviceWorker.register('/sw.js'); });
  } catch (e) {}
})();
// ===== Site-wide gate: one code for the whole platform. Set SITE_GATE_ON = false to open the site to everyone. =====
var SITE_GATE_ON = true; // رجعت مقفولة ٧ ديسمبر ٨:١٥م — منص طلب يفتح الامتحانات بس مش المنصة كلها
var SITE_CODE = 'M0202';
// ===== Class codes (change them here, one place). Students type the code before opening an exam. =====
// Gate switch: false = exams open directly (gate disabled). Set true to bring the class-code gate back.
var GATE_ON = true; // بوابة كروت الصفوف رجعت شغالة ٧ ديسمبر ٨:١٥م
// أكواد قديمة لسه مقبولة (مش أساسية): بتشتغل زي الكود الأساسي بالظبط.
var CODE_ALIASES = {};
function codeOk(gid, v) {
  var n = normCode(v);
  if (!n) return false;
  if (n === normCode(CODES[gid])) return true;
  var al = CODE_ALIASES[gid] || [];
  for (var i = 0; i < al.length; i++) { if (n === normCode(al[i])) return true; }
  // تانية إعدادي: الطلبة بيدخلوا بأكواد شخصية، فالكارت بيتفتح بأي كود، والتحقق الحقيقي جوه الامتحان نفسه
  // m2: الكود الشخصي بيتفحص في personalCheck (مش أي كود بقى)
  return false;
}
var CODES = {
  p4: 'M4040', p5: 'M5050', p6: 'M6060',   // الرابع / الخامس / السادس الابتدائي
  m1: 'M1010', m2: 'M2020', m3: 'M3030',   // الأول / الثاني / الثالث الإعدادي
  m3g: 'M3G', m3b: 'M3B',                  // الثالث الإعدادي: طالبات / طلاب
  s1: 'B1-1285', s2: 'B2-2437', s3: 'B3-3862'    // الأول / الثاني / الثالث بكالوريا
};
// To add a grade later: add one line to the right stage below.
// To add an exam to a grade: add  exams: [ { title: '...', url: '...' } ]  to that grade.
// PDF files per grade (file must exist in the repo root). Add a line to attach more.
var PDFS = {
  m1: [{ t: 'حل تقييمات أولى إعدادي', f: 'حل-تقييمات-أولى-اعدادي.pdf' },
       { t: 'امتحان الدرس الأول - الوحدة الأولى: قارتنا إفريقيا (الأسئلة + الإجابات)', f: 'امتحان-الدرس-الأول-الوحدة-الأولى-أولى-إعدادي.pdf' }],
  m2: [{ t: 'امتحان الدرس الأول - الوحدة الرابعة (الأسئلة + الإجابات)', f: 'ثانية-إعدادي-امتحان-الدرس-الأول-الوحدة-الرابعة.pdf' }],
  m3: [{ t: 'امتحان الدرس الأول - الوحدة الثالثة (الأسئلة + الإجابات)', f: 'امتحان-الدرس-الأول-الوحدة-الثالثة.pdf' },
       { t: 'امتحان الدرس الأول - الوحدة الرابعة (الأسئلة + الإجابات)', f: 'امتحان-الدرس-الأول-الوحدة-الرابعة.pdf' },
       { t: 'امتحان الدرس الثاني - الوحدة الرابعة (الأسئلة + الإجابات)', f: 'امتحان-الدرس-الثاني-الوحدة-الرابعة.pdf' },
       { t: 'امتحان الدرس الثاني - الوحدة الرابعة - نموذج ٢ (الأسئلة)', f: 'امتحان-الدرس-الثاني-الوحدة-الرابعة-نموذج-٢.pdf' },
       { t: 'نموذج إجابة امتحان الدرس الثاني - الوحدة الرابعة - نموذج ٢', f: 'إجابات-امتحان-الدرس-الثاني-الوحدة-الرابعة-نموذج-٢.pdf' }]
};
var VIDEOS = {
  m1: [{ t: 'شرح الدرس بالفيديو — مظاهر سطح قارة إفريقيا (الوحدة الأولى، الدرس الثاني)', u: 'lesson-africa.html' }],
  m3: [{ t: 'شرح الدرس بالفيديو — الثورة العرابية وبداية الاحتلال البريطاني لمصر (الوحدة الرابعة، الدرس الأول)', u: 'lesson-orabi.html' }]
};
var LESSONS = {
  m1: [
    { title: 'مظاهر سطح قارة إفريقيا', unit: 'الوحدة الأولى — الدرس الثاني', img: '5-africa-1.jpg', url: 'lesson-africa.html', note: 'شرح الدرس بالفيديو — ٤ أجزاء، 720p خفيفة تفتح بسرعة.' }
  ],
  m3: [
    { title: 'الثورة العرابية وبداية الاحتلال البريطاني لمصر', unit: 'الوحدة الرابعة — الدرس الأول', img: '1-lesson-orabi-poster.jpg', url: 'lesson-orabi.html', note: 'شرح الدرس كامل بالفيديو — 9 دقائق، جودة عالية.' },
    { title: 'أهم ١٥ سؤال في خريطة قارات العالم الجديد', unit: 'مراجعة — خريطة قارات العالم الجديد', img: 'reel-m3-cover.jpg', url: 'lesson-m3-new-world.html', note: 'مراجعة سريعة في دقيقة و٣٠ ثانية — ١٥ سؤال على الخريطة.' },
    { title: 'معاهدة لندن ١٨٤٠', unit: 'مراجعة — معاهدة لندن ١٨٤٠', img: 'reel-m3-london-cover.jpg', url: 'lesson-m3-london1840.html', note: 'شرح سريع في دقيقة و٦ ثواني — شروط المعاهدة وموقف محمد علي والنتيجة.' }
  ],
  p5: [
    { title: 'عوامل قيام الحضارة المصرية القديمة', unit: 'الوحدة الثانية — الدرس الأول', img: '3-p5-egypt-poster.jpg', url: 'lesson-p5-egypt.html', note: 'شرح الدرس بالفيديو — ٧ دقائق و٢٥ ثانية، جودة عالية تفتح على الموبايل.' }
  ]
};
function videoList(id) {
  var a = VIDEOS[id] || [], h = '';
  a.forEach(function (v) { h += '<button type="button" class="pdf-link" data-href="' + v.u + '">🎬 ' + v.t + '</button>'; });
  return h;
}
function onlineList(g) {
  var h = '';
  (g.exams || []).forEach(function (e, i) {
    if (e.online) h += '<li><button type="button" class="exam-link" data-g="' + g.id + '" data-i="' + i + '" data-online="1" data-ex="' + e.ex + '"><span class="exam-ico">📝</span><span>' + e.title + '</span><em>ابدأ الامتحان ←</em></button></li>';
  });
  return h ? '<ul class="exam-list">' + h + '</ul>' : '';
}
function pdfLinks(id, cls) {
  var a = PDFS[id] || [], h = '';
  a.forEach(function (p) { h += '<button type="button" class="' + cls + '" data-dl="' + p.f + '" data-url="' + encodeURI(p.f) + '">📄 ' + p.t + ' <span style="display:inline-block;margin-right:8px;padding:3px 10px;border-radius:999px;background:linear-gradient(135deg,#f3dfa2,#d9b45b);color:#2a1650;font-weight:800;font-size:.8em;white-space:nowrap">⬇ تحميل</span></button>'; });
  return h;
}
var REVIEWS = {
  m1: [{ t: 'حل تقييمات أولى إعدادي', f: 'حل-تقييمات-أولى-اعدادي.pdf' }],
  m3: [
    { t: 'حل التقييمات', f: 'حل-التقييمات-تالتة-اعدادي.pdf' },
    { t: 'النماذج الاسترشادية (١- ١٦)', f: 'النماذج الاسترشادية (١- ١٦).pdf' },
    { t: 'النموذج الاسترشادي ١٨ — الدراسات الاجتماعية — الصف الثالث الإعدادي', f: 'النموذج الاسترشادي ١٨ - الدراسات الاجتماعية - الصف الثالث الإعدادي.pdf' }
  ]
};
REVIEWS.m3g = REVIEWS.m3; REVIEWS.m3b = REVIEWS.m3;
// القسمين بياخدوا نفس المذكرات والدروس
PDFS.m3g = PDFS.m3; PDFS.m3b = PDFS.m3;
if (LESSONS.m3) { LESSONS.m3g = LESSONS.m3; LESSONS.m3b = LESSONS.m3; }
var STAGES = [
  { id: 'primary', name: 'المرحلة الابتدائية', icon: '🎒', grades: [
    { id: 'p4', name: 'الصف الرابع الابتدائي' },
        { id: 'p5', name: 'الصف الخامس الابتدائي', exams: [
      { title: 'امتحان إلكتروني — مصر في عصري البطالمة والرومان', url: 'exam.html', online: true, ex: 'p5-u2l2-ptolemy' } ] },
    { id: 'p6', name: 'الصف السادس الابتدائي', exams: [
      { title: 'امتحان أونلاين — الدرس الثالث - الوحدة الثالثة (وطننا العربي: المناخ والنبات الطبيعي)', url: 'exam.html', online: true, ex: 'p6-u3l3' },
      { title: 'امتحان إلكتروني — الدرس الرابع - الوحدة الأولى (التحديات البيئية في وطننا العربي)', url: 'exam.html', online: true, ex: 'p6-u1l4-env' },
      { title: 'اختبار الوحدة الأولى — الوطن العربي (السادس الابتدائي)', url: 'exam.html', online: true, ex: 'p6-u1-review' }
      ] } ] },
  { id: 'prep', name: 'المرحلة الإعدادية', icon: '📘', grades: [
    { id: 'm1', name: 'الصف الأول الإعدادي', exams: [
      { title: 'امتحان أونلاين — الدرس الأول - الوحدة الأولى (قارتنا إفريقيا)', url: 'exam.html', online: true, ex: 'p1-u1l1' },
      { title: 'امتحان أونلاين — الدرس الثاني - الوحدة الأولى (مظاهر سطح قارة إفريقيا)', url: 'exam.html', online: true, ex: 'm1-u1l2-surface' },
      { title: 'امتحان إلكتروني — الدرس الثالث - الوحدة الأولى (نهر النيل والحضارات القديمة في إفريقيا)', url: 'exam.html', online: true, ex: 'm1-u1l3-nile' },
      { title: 'امتحان إلكتروني — وحدة قارة أفريقيا', url: 'exam.html', online: true, ex: 'm1-u1-africa-unit' } ] },
    { id: 'm2', name: 'الصف الثاني الإعدادي', exams: [
      { title: 'امتحان إلكتروني: الدرس الأول - حضارة بلاد اليونان ومصر تحت حكم الإسكندر الأكبر - الوحدة الرابعة', url: 'https://docs.google.com/forms/d/e/1FAIpQLSeQmlaCCThG7Z6J52MLL5EAHWE9FGl7YghUl1OtsEtC6YbdEw/viewform', closed: true },
      { title: 'امتحان أونلاين — الدرس الثاني - الوحدة الرابعة (الحضارة الرومانية)', url: 'exam.html', online: true, ex: 'm2-u4l2-rome' },
      { title: 'امتحان إلكتروني — الدرس الأول - الوحدة الثالثة (نظم الغابات في قارتي آسيا وأوروبا)', url: 'exam.html', online: true, ex: 'm2-u3l1-asia-europe' },
      { title: 'امتحان إلكتروني — الدرس الثاني - الوحدة الثالثة (نظم الحشائش ونظم الصحاري في قارتي آسيا وأوروبا)', url: 'exam.html', online: true, ex: 'm2-u3l2-asia-europe' } ] },
    { id: 'm3g', name: 'الصف الثالث الإعدادي — طالبات', exams: [
      { title: 'امتحان إلكتروني: الدرس الأول - نظم الغابات والحشائش في قارات العالم الجديد - الوحدة الثالثة', url: 'https://docs.google.com/forms/d/e/1FAIpQLSfQ21i6he_3cn2rrsX_SzvdB501OqxaFLb8tr5Fl0TIrgjoyA/viewform', closed: true },
      { title: 'امتحان أونلاين — الدرس الثاني - الوحدة الرابعة (نموذج ٢)', url: 'exam.html', online: true, ex: 'p3-u4l2-m2' },
      { title: 'امتحان أونلاين — الدرس الثاني - النظم البيئية الصحراوية والمائية - الوحدة الثالثة', url: 'exam.html', online: true, ex: 'm3-u3l2' },
      { title: 'امتحان إلكتروني — الدرس الثالث - الوحدة الثالثة (التغير المناخي وتأثيره على النظم البيئية)', url: 'exam.html', online: true, ex: 'm3g-u3l3-climate' } ] },
    { id: 'm3b', name: 'الصف الثالث الإعدادي — طلاب', exams: [
      { title: 'امتحان إلكتروني — الدرس الأول - الوحدة الثالثة (نظم الغابات والحشائش في قارات العالم الجديد)', url: 'exam.html', online: true, ex: 'm3b-u3l1-new-world' } ] } ] },
  { id: 'sec', name: 'مرحلة البكالوريا', icon: '🎓', grades: [
    { id: 's1', name: 'الصف الأول بكالوريا' },
    { id: 's2', name: 'الصف الثاني بكالوريا' },
    { id: 's3', name: 'الصف الثالث بكالوريا' } ] }
];
(function(){
  try{
    var nav=document.querySelector('header .links');
    if(nav&&!nav.querySelector('a[href="lessons.html"]')){
      var l=document.createElement('button'); l.type='button'; l.setAttribute('data-href','lessons.html'); l.textContent='شرح الدروس';
      var after=nav.querySelector('a[href="exams.html"]');
      if(after&&after.nextSibling) nav.insertBefore(l,after.nextSibling); else nav.appendChild(l);
    }
  }catch(e){}
})();

// ===== Home grade cards: counts + Arabic wording =====
function arNum(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
function arCount(n, w) {
  if (n === 1) return w.one;
  if (n === 2) return w.two;
  if (n >= 3 && n <= 10) return arNum(n) + ' ' + w.few;
  return arNum(n) + ' ' + w.many;
}
var CW = {
  lessons: { one: 'فيديو واحد', two: 'فيديوهين', few: 'فيديوهات', many: 'فيديو' },
  exams: { one: 'امتحان واحد', two: 'امتحانين', few: 'امتحانات', many: 'امتحان' },
  reviews: { one: 'مراجعة واحدة', two: 'مراجعتين', few: 'مراجعات', many: 'مراجعة' }
};
/* مكوّن كارت واحد لكل أنواع كروت الصفوف — حالتين بس: متاح أو قريب */
function gcBtn(kind, gid, n, ico, label) {
  var soon = !n, tag = soon ? 'span' : 'button';
  var cls = 'gc-btn gc-' + kind + (soon ? ' gc-soon' : '');
  var attrs = soon ? '' : ' type="button" data-href="' + kind + '.html?g=' + gid + '"';
  return '<' + tag + attrs + ' class="' + cls + '">' +
    '<span class="gc-ico">' + ico + '</span>' +
    '<span class="gc-lbl">' + label + '</span>' +
    '<span class="gc-count">' + (soon ? 'قريب' : arCount(n, CW[kind])) + '</span></' + tag + '>';
}
function gcSetCount(gid, kind, n) {
  var card = document.getElementById('home-' + gid);
  if (!card) return;
  var cur = card.querySelector('.gc-' + kind);
  if (!cur) return;
  var wants = !!n;
  var isSoon = cur.classList.contains('gc-soon') || cur.tagName !== 'BUTTON';
  if (wants === !isSoon) {
    var chip = cur.querySelector('.gc-count');
    if (chip) chip.textContent = wants ? arCount(n, CW[kind]) : 'قريب';
    return;
  }
  var tmp = document.createElement('div');
  tmp.innerHTML = gcBtn(kind, gid, n, cur.querySelector('.gc-ico').textContent, cur.querySelector('.gc-lbl').textContent);
  cur.parentNode.replaceChild(tmp.firstChild, cur);
}
function gradeCard(stageName, g) {
  var nv = (LESSONS[g.id] || []).length, ne = (g.exams || []).length, np = (PDFS[g.id] || []).length;
  return '<div class="gc" id="home-' + g.id + '">' +
    '<div class="gc-head"><h4>' + g.name + '</h4><span class="gc-stage">' + stageName + '</span></div>' +
    '<div class="gc-actions">' +
    gcBtn('lessons', g.id, nv, '🎬', 'الشرح') +
    gcBtn('exams', g.id, ne, '📝', 'الامتحانات') +
    gcBtn('reviews', g.id, np, '📄', 'المراجعات') +
    '</div></div>';
}
function onlyGrade() {
  try { return new URLSearchParams(location.search).get('g'); } catch (e) { return null; }
}
(function () {
  var el = document.getElementById('grades');
  if (!el) return;
  var kind = el.getAttribute('data-kind'); // 'home', 'exams' or 'reviews'
  var html = '';
  var only = onlyGrade();
  if (only) html += '<p class="filter-note">بتشوف <strong>' + ((findGrade(only) || {}).name || only) + '</strong> بس — <button type="button" data-href="' + location.pathname + '">عرض كل الصفوف</button></p>';
  STAGES.forEach(function (s) {
    var stageHtml = '';
    s.grades.forEach(function (g) {
      if (only && g.id !== only) return;
      if (kind === 'home') {
        stageHtml += gradeCard(s.name, g);
      } else {
        var what = kind === 'exams' ? 'امتحانات' : 'مراجعات';
        var items = kind === 'exams' ? (g.exams || []) : (REVIEWS[g.id] || []);
        if (items.length) {
          stageHtml += '<div class="grade-box" id="' + g.id + '"><h4>' + g.name + '</h4>' +
            
            '<ul class="exam-list">';
          items.forEach(function (e, i) {
            if (kind === 'reviews') {
              stageHtml += '<li><button type="button" class="pdf-link" data-dl="' + e.f + '" data-url="' + encodeURI(e.f) + '"><span class="exam-ico">📄</span><span>' + e.t + '</span><em style="display:inline-block;padding:3px 10px;border-radius:999px;background:linear-gradient(135deg,#f3dfa2,#d9b45b);color:#2a1650;font-weight:800;font-size:.8em;white-space:nowrap">⬇ تحميل</em></button></li>';
              return;
            }
            stageHtml += '<li><button type="button" class="exam-link" data-g="' + g.id + '" data-i="' + i + '"' + (e.online ? ' data-online="1" data-ex="' + e.ex + '"' : '') + (e.closed ? ' data-closed="1"' : '') + '><span class="exam-ico">📝</span><span>' + e.title + '</span><em>' + (e.closed ? 'اتقفل (انتهى وقته)' : 'ابدأ الامتحان ←') + '</em></button></li>';
          });
          stageHtml += '</ul>' + (kind === 'exams' && PDFS[g.id] ? '<div class="pdf-links" style="display:none"><h5>ملفات PDF (الأسئلة والإجابات)</h5>' + pdfLinks(g.id, 'pdf-link') + '</div>' : '') + '</div>';
        } else {
          stageHtml += '<div class="grade-box" id="' + g.id + '"><h4>' + g.name + '</h4>' +
            '<span class="soon-tag">قريباً</span><p>' + what + ' ' + g.name + ' ستضاف هنا قريباً.</p></div>';
        }
      }
    });
    if (stageHtml) html += '<h3 class="stage-title"><span>' + s.icon + '</span> ' + s.name + '</h3><div class="grade-grid">' + stageHtml + '</div>';
  });
  el.innerHTML = html;
})();

// ===== Home cards: counts come from the data (static list + DB), never hardcoded =====
(function () {
  var el = document.getElementById('grades');
  if (!el || el.getAttribute('data-kind') !== 'home' || typeof fetch === 'undefined') return;
  var U = 'https://hsgwpcoybwtwktkxkvgq.supabase.co', K = 'sb_publishable_C3vwQ0ejHqExLtF-Fxd3Rg_pDWaO6Rr';
  fetch(U + '/rest/v1/rpc/exams_public', { method: 'POST', headers: { 'apikey': K, 'Authorization': 'Bearer ' + K, 'Content-Type': 'application/json' }, body: '{}' })
    .then(function (r) { return r.json(); })
    .then(function (list) {
      if (!Array.isArray(list) || !list.length) return;
      var db = {};
      list.forEach(function (x) { (db[x.grade_page] = db[x.grade_page] || []).push(x.id); });
      STAGES.forEach(function (st) {
        st.grades.forEach(function (g) {
          var uniq = {}, staticIds = (g.exams || []).map(function (e) { return e.ex; }).filter(Boolean);
          staticIds.concat(db[g.id] || []).forEach(function (id) { uniq[id] = 1; });
          var n = Object.keys(uniq).length || (g.exams || []).length;
          gcSetCount(g.id, 'exams', n);
        });
      });
    }).catch(function () {});
})();

// ===== Reviews from DB (files uploaded from VIP) =====
(function () {
  var el = document.getElementById('grades');
  if (!el || el.getAttribute('data-kind') !== 'reviews' || typeof fetch === 'undefined') return;
  var U = 'https://hsgwpcoybwtwktkxkvgq.supabase.co', K = 'sb_publishable_C3vwQ0ejHqExWtF-Fxd3Rg_pDWaO6Rr';
  K = 'sb_publishable_C3vwQ0ejHqExLtF-Fxd3Rg_pDWaO6Rr';
  fetch(U + '/rest/v1/rpc/reviews_public', { method: 'POST', headers: { 'apikey': K, 'Authorization': 'Bearer ' + K, 'Content-Type': 'application/json' }, body: '{}' })
    .then(function (r) { return r.json(); })
    .then(function (list) {
      if (!Array.isArray(list) || !list.length) return;
      list.forEach(function (f) {
        var box = document.getElementById(f.grade_id);
        if (!box) return;
        var ul = box.querySelector('ul.exam-list');
        if (!ul) {
          var soon = box.querySelector('.soon-tag'); if (soon) soon.parentNode.removeChild(soon);
          var ps = box.querySelectorAll('p'); for (var i = 0; i < ps.length; i++) { if (ps[i].textContent.indexOf('قريباً') >= 0) ps[i].parentNode.removeChild(ps[i]); }
          ul = document.createElement('ul'); ul.className = 'exam-list'; box.appendChild(ul);
        }
        var li = document.createElement('li');
        var url = U + '/storage/v1/object/public/' + f.path.split('/').map(encodeURIComponent).join('/');
        li.innerHTML = '<button type="button" class="pdf-link" data-dl="' + f.filename + '" data-url="' + url + '"><span class="exam-ico">📄</span><span>' + f.title + '</span><em style="display:inline-block;padding:3px 10px;border-radius:999px;background:linear-gradient(135deg,#f3dfa2,#d9b45b);color:#2a1650;font-weight:800;font-size:.8em;white-space:nowrap">⬇ تحميل</em></button>';
        ul.appendChild(li);
      });
    }).catch(function () {});
})();

// exams DB block inserted into grades.js
(function () {
  var el = document.getElementById('grades');
  if (!el || el.getAttribute('data-kind') !== 'exams' || typeof fetch === 'undefined') return;
  var U = 'https://hsgwpcoybwtwktkxkvgq.supabase.co', K = 'sb_publishable_C3vwQ0ejHqExLtF-Fxd3Rg_pDWaO6Rr';
  function t(x) { return new Date(x).toLocaleTimeString('ar-EG', { timeZone: 'Africa/Cairo', hour: 'numeric', minute: '2-digit' }); }
  function cairoDay(x) { return new Date(x).toLocaleDateString('en-CA', { timeZone: 'Africa/Cairo' }); }
  function isTomorrow(x) { return cairoDay(x) === cairoDay(Date.now() + 86400000); }
  fetch(U + '/rest/v1/rpc/exams_public', { method: 'POST', headers: { 'apikey': K, 'Authorization': 'Bearer ' + K, 'Content-Type': 'application/json' }, body: '{}' })
    .then(function (r) { return r.json(); })
    .then(function (list) {
      if (!Array.isArray(list) || !list.length) return;
      list.forEach(function (x) {
        var box = document.getElementById(x.grade_page);
        if (!box) return;
        var g = findGrade(x.grade_page);
        if (!g) return;
        if (box.querySelector('.exam-link[data-ex="' + x.id + '"]')) return;
        g.exams = g.exams || [];
        var i = g.exams.length;
        g.exams.push({ title: x.title, url: 'exam.html', online: true, ex: x.id });
        var ul = box.querySelector('ul.exam-list');
        if (!ul) {
          var soon = box.querySelector('.soon-tag'); if (soon) soon.parentNode.removeChild(soon);
          var ps = box.querySelectorAll('p');
          for (var k = 0; k < ps.length; k++) { if (ps[k].textContent.indexOf('قريباً') >= 0) ps[k].parentNode.removeChild(ps[k]); }
          ul = document.createElement('ul'); ul.className = 'exam-list'; box.appendChild(ul);
        }
        var em = x.state === 'open' ? 'مفتوح الآن، ابدأ ←' : (x.state === 'upcoming' ? ('بيفتح ' + (isTomorrow(x.opens_at) ? 'بكرة ' : '') + 'الساعة ' + t(x.opens_at) + ' (لسه مقفول)') : 'اتقفل (انتهى وقته)');
        var li = document.createElement('li');
        li.innerHTML = '<button type="button" class="exam-link" data-g="' + x.grade_page + '" data-i="' + i + '" data-online="1" data-ex="' + x.id + '" data-state="' + x.state + '"><span class="exam-ico">📝</span><span>' + x.title + '</span><em>' + em + '</em></button>';
        if(x.id==='m1-middle-kingdom'){li.querySelector('.exam-link > span:nth-child(2)').appendChild(document.createTextNode(' (٤٠ سؤال / ٤٠ درجة)'));}
        ul.appendChild(li);
        if (window.__examSplit) window.__examSplit(box);
      });
    }).catch(function () {});
})();

// ===== Videos from DB (lessons page) =====
(function () {
  var host = document.getElementById('lessons');
  if (!host || typeof fetch === 'undefined') return;
  var U = 'https://hsgwpcoybwtwktkxkvgq.supabase.co', K = 'sb_publishable_C3vwQ0ejHqExLtF-Fxd3Rg_pDWaO6Rr';
  var NAMES = { p4: 'الصف الرابع الابتدائي', p5: 'الصف الخامس الابتدائي', p6: 'الصف السادس الابتدائي', m1: 'الصف الأول الإعدادي', m2: 'الصف الثاني الإعدادي', m3g: 'الصف الثالث الإعدادي — طالبات', m3b: 'الصف الثالث الإعدادي — طلاب', m3: 'الصف الثالث الإعدادي' };
  function esc2(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  fetch(U + '/rest/v1/rpc/videos_public', { method: 'POST', headers: { 'apikey': K, 'Authorization': 'Bearer ' + K, 'Content-Type': 'application/json' }, body: '{}' })
    .then(function (r) { return r.json(); })
    .then(function (list) {
      if (!Array.isArray(list) || !list.length) return;
      var by = {};
      list.forEach(function (v) { (by[v.grade_id] = by[v.grade_id] || []).push(v); });
      Object.keys(by).forEach(function (gid) {
        var sec = document.getElementById('lessons-' + gid);
        if (!sec) {
          sec = document.createElement('div');
          sec.className = 'lesson-grade';
          sec.id = 'lessons-' + gid;
          sec.innerHTML = '<h4>' + (NAMES[gid] || gid) + '</h4><div class="lesson-grid"></div>';
          host.appendChild(sec);
          var soon = host.querySelector('.section-desc');
          if (soon && soon.textContent.indexOf('قريباً') >= 0) soon.parentNode.removeChild(soon);
        }
        var grid = sec.querySelector('.lesson-grid');
        if (!grid) { grid = document.createElement('div'); grid.className = 'lesson-grid'; sec.appendChild(grid); }
        by[gid].forEach(function (v) {
          var art = document.createElement('article');
          art.className = 'lesson-card';
          art.innerHTML = '<button type="button" class="lesson-thumb" data-yt="' + esc2(v.yt_id) + '"><img src="https://img.youtube.com/vi/' + esc2(v.yt_id) + '/hqdefault.jpg" alt="' + esc2(v.title) + '" loading="lazy"></button>' +
            '<div class="lesson-body"><span class="lesson-unit">فيديو شرح</span><h5>' + esc2(v.title) + '</h5>' +
            '<button type="button" class="lesson-btn" data-yt="' + esc2(v.yt_id) + '">▶ اتفرج على الشرح</button></div>';
          grid.appendChild(art);
        });
      });
      document.addEventListener('click', function (ev) {
        var a = ev.target.closest ? ev.target.closest('[data-yt]') : null;
        if (!a) return;
        ev.preventDefault();
        var id = a.getAttribute('data-yt');
        var card = a.closest('.lesson-card');
        if (!card || card.getAttribute('data-playing') === '1') return;
        card.setAttribute('data-playing', '1');
        card.innerHTML = '<div style="position:relative;width:100%;aspect-ratio:16/9;background:#000"><iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0" title="شرح" style="position:absolute;inset:0;width:100%;height:100%;border:0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>';
      });
    }).catch(function () {});
})();

// ===== Class-code gate =====
function normCode(v) {
  return String(v || '')
    .replace(/[\u200B-\u200F\uFEFF\u00A0]/g, '')
    .replace(/[٠-٩]/g, function (d) { return d.charCodeAt(0) - 1632; })
    .replace(/[۰-۹]/g, function (d) { return d.charCodeAt(0) - 1776; })
    .replace(/[\s\-_.]/g, '').toUpperCase();
}
function gradeKey(x) {
  return String(x || '').replace(/[إأآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
    .replace(/[\u064B-\u0652\u0640]/g, '').replace(/\s+/g, '').toUpperCase();
}
function findGrade(id) {
  for (var a = 0; a < STAGES.length; a++) for (var b = 0; b < STAGES[a].grades.length; b++)
    if (STAGES[a].grades[b].id === id) return STAGES[a].grades[b];
}
function openExam(url, gid) {
  if (gid && PERSONAL_GATE[gid] && url === 'exam.html') url = 'exam.html?g=' + gid;
  var w = window.open(url, '_blank');
  if (!w) window.location.href = url;
}
var PERSONAL_GATE = { m1: 1, m2: 1, m3: 1, m3g: 1, m3b: 1, p6: 1 };
var PERSONAL_NOTE = 'اكتب الكود الشخصي اللي معاك، ولو مش معاك هتلاقيه مع أ. منصور';
var PERSONAL_GRADES = { m1: ['أولى إعدادي','الصف الأول الإعدادي','اولى اعدادي'], p6: ['الصف السادس الابتدائي', 'السادس الابتدائي', 'سادسة ابتدائي'], m2: ['تانية إعدادي', 'الصف الثاني الإعدادي'], m3: ['تالتة إعدادي', 'الثالث الإعدادي', 'الصف الثالث الإعدادي'], m3g: ['تالتة إعدادي', 'الثالث الإعدادي', 'الصف الثالث الإعدادي'], m3b: ['تالتة إعدادي', 'الثالث الإعدادي', 'الصف الثالث الإعدادي'] };
function personalCheck(gid, raw, cb) {
  var c = normCode(raw);
  if (c.length < 4) { cb('bad'); return; }
  try {
    fetch('https://hsgwpcoybwtwktkxkvgq.supabase.co/rest/v1/rpc/exam_info_student', { method: 'POST', headers: { 'Content-Type': 'application/json', 'apikey': 'sb_publishable_C3vwQ0ejHqExLtF-Fxd3Rg_pDWaO6Rr', 'Authorization': 'Bearer sb_publishable_C3vwQ0ejHqExLtF-Fxd3Rg_pDWaO6Rr' }, body: JSON.stringify({ p_code: c }) })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d && d.locked) { cb('locked', d.wait_sec); return; }
        if (d && d.ok && d.name) {
          var same = (PERSONAL_GRADES[gid] || []).some(function (x) { return gradeKey(x) === gradeKey(d.grade); });
          cb('ok', c, same);
        } else { cb('bad'); }
      })
      .catch(function () { cb('net'); });
  } catch (e) { cb('net'); }
}
function askCode(g, exam) {
  var ov = document.createElement('div');
  ov.className = 'gate-overlay';
  ov.innerHTML = '<div class="gate-box" role="dialog" aria-modal="true">' +
    '<div class="gate-ico">🔐</div><h3>' + (PERSONAL_GATE[g.id] ? (g.id === 'p6' ? 'كودك الشخصي أو كود الصف' : 'كودك الشخصي') : 'كود ' + g.name) + '</h3>' +
    '<p>' + (PERSONAL_GATE[g.id] ? (g.id === 'p6' ? 'اكتب كودك الشخصي أو كود الصف (M6060) — أي واحد فيهم يفتح الامتحان.' : PERSONAL_NOTE) : 'اكتب كود صفك لفتح الامتحان. هتلاقي الكود عند مستر منصور.') + '</p>' +
    '<form><input type="text" dir="ltr" autocomplete="off" autocapitalize="characters" placeholder="' + (PERSONAL_GATE[g.id] ? 'كودك' : 'مثال: M3-0000') + '" aria-label="كود الصف">' +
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
    if (codeOk(g.id, input.value)) {
      try { sessionStorage.setItem('ok-' + g.id, '1'); } catch (x) {}
      close(); openExam(exam.url, g.id);
    } else if (PERSONAL_GATE[g.id]) {
      err.textContent = 'بنراجع الكود...';
      personalCheck(g.id, input.value, function (res, code) {
        if (res === 'ok') {
          try { sessionStorage.setItem('ok-' + g.id, '1'); localStorage.setItem('exam-code', code); } catch (x) {}
          close(); openExam(exam.url, g.id);
        } else if (res === 'locked') { err.textContent = 'محاولات كثيرة غلط. استنى ' + (code > 0 ? code + ' ثانية' : 'دقيقة') + ' وجرب تاني.'; }
        else if (res === 'net') { err.textContent = 'حصلت مشكلة في الاتصال، حاول تاني.'; }
        else { err.textContent = 'الكود ده مش صح. اتأكد منه وجرّب تاني، أو اسأل مستر منصور.'; input.select(); }
      });
    } else {
      err.textContent = PERSONAL_GATE[g.id] ? 'الكود ده مش صح. اتأكد منه وجرّب تاني، أو اسأل مستر منصور.' : ('الكود ده مش صح. اتأكد إنه كود ' + g.name + ' وجرّب تاني، أو اسأل مستر منصور عن الكود الصحيح.');
      input.select();
    }
  };
}
document.addEventListener('click', function (ev) {
  var a = ev.target.closest && ev.target.closest('.exam-link');
  if (!a) return;
  ev.preventDefault();
  var g = findGrade(a.getAttribute('data-g')), exam = g.exams[+a.getAttribute('data-i')];
  if (exam.closed) { return; }
  var ok = false; try { ok = sessionStorage.getItem('ok-' + g.id) === '1'; } catch (x) {}
  if (exam.online) { try { localStorage.setItem('exam-code', CODES[g.id]); } catch (x) {} }
  if (!GATE_ON || ok) openExam(exam.url, g.id); else askCode(g, exam);
});

// ===== Site-wide gate logic =====
(function () {
  if (!SITE_GATE_ON) return;
  function norm(v) {
    return String(v || '').replace(/[٠-٩]/g, function (d) { return d.charCodeAt(0) - 1632; })
      .replace(/[\s\-_]/g, '').toUpperCase();
  }
  var want = norm(SITE_CODE), key = 'site-ok';
  try { if (localStorage.getItem(key) === want) return; } catch (x) {}
  var st = document.createElement('style');
  st.textContent = 'body.site-locked > *:not(.site-gate){display:none !important}' +
    '.site-gate{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:#1c1208;padding:16px;font-family:Cairo,sans-serif;direction:rtl}' +
    '.site-gate .gate-box{background:#fffaf0;border:2px solid #c9a24a;border-radius:18px;padding:28px 24px;max-width:380px;width:100%;text-align:center;box-shadow:0 10px 40px rgba(0,0,0,.5)}' +
    '.site-gate h3{margin:8px 0;color:#5a3a12}.site-gate p{margin:6px 0 14px;color:#6b5a3a}' +
    '.site-gate input{width:100%;box-sizing:border-box;padding:12px;font-size:18px;text-align:center;border:2px solid #c9a24a;border-radius:10px;margin-bottom:8px}' +
    '.site-gate button{width:100%;padding:12px;font-size:17px;font-weight:700;border:0;border-radius:10px;background:#c9a24a;color:#2b1a05;cursor:pointer;font-family:inherit}' +
    '.site-gate .gate-err{color:#b3261e;min-height:20px;font-size:14px;margin-bottom:8px}';
  document.head.appendChild(st);
  document.body.classList.add('site-locked');
  var ov = document.createElement('div');
  ov.className = 'site-gate';
  ov.innerHTML = '<div class="gate-box" role="dialog" aria-modal="true"><div style="font-size:40px">🔐</div>' +
    '<h3>Mr: MansourAtef Social Studies</h3><p>اكتب كود الدخول للمنصة. هتلاقي الكود عند مستر منصور.</p>' +
    '<form><input type="text" dir="ltr" autocomplete="off" autocapitalize="characters" placeholder="الكود" aria-label="كود الدخول">' +
    '<div class="gate-err" aria-live="polite"></div><button type="submit">دخول</button></form></div>';
  document.body.appendChild(ov);
  var input = ov.querySelector('input'), err = ov.querySelector('.gate-err');
  input.focus();
  ov.querySelector('form').onsubmit = function (ev) {
    ev.preventDefault();
    if (norm(input.value) && norm(input.value) === want) {
      try { localStorage.setItem(key, want); } catch (x) {}
      document.body.classList.remove('site-locked');
      document.body.removeChild(ov);
    } else {
      err.textContent = 'الكود ده مش صح، جرّب تاني أو اسأل مستر منصور.';
      input.select();
    }
  };
})();

// ===== Online exam status labels (open / opens at / closed) =====
(function () {
  var links = document.querySelectorAll('.exam-link[data-online]');
  if (!links.length || typeof fetch === 'undefined') return;
  var byG = {}, order = [];
  Array.prototype.forEach.call(links, function (a) {
    var g = a.getAttribute('data-g');
    if (!byG[g]) { byG[g] = []; order.push(g); }
    byG[g].push(a);
  });
  var codes = {};
  order.forEach(function (g) { codes[g] = CODES[g]; });
  function t(x) { return new Date(x).toLocaleTimeString('ar-EG', { timeZone: 'Africa/Cairo', hour: 'numeric', minute: '2-digit' }); }
  function cairoDay(x) { return new Date(x).toLocaleDateString('en-CA', { timeZone: 'Africa/Cairo' }); }
  function isTomorrow(x) { return cairoDay(x) === cairoDay(Date.now() + 86400000); }
  // قسمين جوه كل صف: امتحانات جديدة (شغال/جاي) وامتحانات سابقة (مقفول)
  function exHost(box) {
    var h = null, k;
    for (k = 0; k < box.children.length; k++) {
      if (box.children[k].className && (' ' + box.children[k].className + ' ').indexOf(' ex-sections ') >= 0) { h = box.children[k]; break; }
    }
    if (h) return h;
    var ul = box.querySelector('ul.exam-list');
    if (!ul) return null;
    h = document.createElement('div');
    h.className = 'ex-sections';
    box.insertBefore(h, ul);
    h.appendChild(ul);
    return h;
  }
  function splitBox(box) {
    var h = exHost(box);
    if (!h) return;
    var lis = [].slice.call(h.querySelectorAll('li'));
    if (!lis.length) return;
    var fresh = [], old = [];
    lis.forEach(function (li) {
      var a = li.querySelector('.exam-link');
      if (!a) return;
      var st = a.getAttribute('data-state');
      if (st === 'open' || st === 'upcoming') fresh.push(li);
      else if (st === 'closed') old.push(li);
      else if (a.getAttribute('data-closed') === '1') old.push(li);
      else fresh.push(li);
    });
    var pl = box.querySelector('.pdf-links');
    if (pl && pl.parentNode) pl.parentNode.removeChild(pl);
    var cur = h.getAttribute('data-tab') || (fresh.length || !old.length ? 'now' : 'old');
    h.innerHTML = '';
    var bar = document.createElement('div');
    bar.className = 'ex-tabs';
    bar.style.cssText = 'display:flex;gap:8px;margin:0 0 10px';
    var panels = {};
    function show(k) {
      h.setAttribute('data-tab', k);
      ['now', 'old'].forEach(function (x) {
        var on = x === k;
        panels[x].p.style.display = on ? '' : 'none';
        panels[x].b.setAttribute('aria-selected', on ? 'true' : 'false');
        panels[x].b.style.cssText = 'flex:1;cursor:pointer;font:inherit;font-weight:800;padding:9px 6px;border-radius:12px;border:1px solid rgba(217,180,91,.55);' + (on ? 'background:linear-gradient(135deg,#f3dfa2,#d9b45b);color:#2a1650' : 'background:rgba(255,255,255,.05);color:#ffe9a8');
      });
    }
    function mk(k, title, arr, emptyMsg) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = title; b.setAttribute('role', 'tab');
      b.onclick = function () { show(k); };
      bar.appendChild(b);
      var w = document.createElement('div'); w.className = 'ex-sec';
      var u = document.createElement('ul'); u.className = 'exam-list';
      arr.forEach(function (li) { u.appendChild(li); });
      if (!arr.length) { var m = document.createElement('p'); m.className = 'soon-tag'; m.style.cssText = 'display:block;text-align:center;margin:8px 0'; m.textContent = emptyMsg; w.appendChild(m); } else { w.appendChild(u); }
      h.appendChild(w);
      panels[k] = { b: b, p: w };
    }
    mk('now', 'إمتحانات الان', fresh, 'مفيش إمتحانات شغالة دلوقتي.');
    mk('old', 'إمتحانات سابقة', old, 'مفيش إمتحانات سابقة لسه.');
    if (pl) {
      pl.style.display = '';
      panels.old.p.appendChild(pl);
      var em = panels.old.p.querySelector('p.soon-tag'); if (em) em.style.display = 'none';
    }
    h.insertBefore(bar, h.firstChild);
    show(cur);
  }
  try { window.__examSplit = splitBox; } catch (e) {}
  function applyAll(grades) {
    order.forEach(function (g) {
      var d = grades[g] || {}, list = d.exams || [];
      var boxes = [];
      byG[g].forEach(function (a) {
        var id = a.getAttribute('data-ex');
        var x = null;
        for (var i = 0; i < list.length; i++) { if (list[i].id === id) { x = list[i]; break; } }
        if (x) a.setAttribute('data-state', x.state);
        var b = a.closest ? a.closest('.grade-box') : null;
        if (b && boxes.indexOf(b) < 0) boxes.push(b);
        var em = a.querySelector('em'); if (!x || !em) return;
        if (x.state === 'open') em.textContent = 'مفتوح الآن، ابدأ ←';
        else if (x.state === 'upcoming') em.textContent = 'بيفتح ' + (isTomorrow(x.opens_at) ? 'بكرة ' : '') + 'الساعة ' + t(x.opens_at) + ' (لسه مقفول)';
        else em.textContent = 'اتقفل (انتهى وقته)';
      });
      boxes.forEach(splitBox);
    });
  }
  // طلب واحد لكل الصفوف بدل طلب لكل صف
  fetch('https://hsgwpcoybwtwktkxkvgq.supabase.co/rest/v1/rpc/exam_status_all', {
    method: 'POST', headers: { 'apikey': 'sb_publishable_C3vwQ0ejHqExLtF-Fxd3Rg_pDWaO6Rr', 'Authorization': 'Bearer sb_publishable_C3vwQ0ejHqExLtF-Fxd3Rg_pDWaO6Rr', 'Content-Type': 'application/json' },
    body: JSON.stringify({ p_codes: codes }) }).then(function (r) { return r.json(); }).then(function (res) {
      var grades = (res && res.grades) || {};
      applyAll(grades);
      if (document.readyState !== 'complete') window.addEventListener('load', function () { applyAll(grades); });
    }).catch(function () { [].forEach.call(document.querySelectorAll('.pdf-links'), function (p) { p.style.display = ''; }); });
})();

// ===== Site branding: header logo + page icons =====
(function () {
  try {
    function addIcon(rel, href, sizes, type) {
      var ex = document.querySelector('link[rel="' + rel + '"]');
      if (ex) { ex.href = href; return; }
      var l = document.createElement('link');
      l.rel = rel; l.href = href;
      if (sizes) l.sizes = sizes;
      if (type) l.type = type;
      document.head.appendChild(l);
    }
    addIcon('icon', 'icon-180.png?v=2', '180x180', 'image/png');
    addIcon('apple-touch-icon', 'icon-180.png?v=2', '180x180', 'image/png');
    addIcon('manifest', 'manifest.webmanifest?v=2');
    var brand = document.querySelector('header .brand');
    if (brand && !brand.querySelector('img.brand-img')) {
      brand.innerHTML = '<img class="brand-img" src="logo-mans.jpg" alt="Mr: MansourAtef Social Studies" style="display:block;height:clamp(42px,6.5vw,58px);width:clamp(42px,6.5vw,58px);border-radius:14px;object-fit:cover;box-shadow:0 6px 18px rgba(0,0,0,.35)">';
    }
  } catch (e) {}
})();

// ===== Lessons page (lessons.html): data-driven lesson cards per grade =====
(function () {
  var host = document.getElementById('lessons');
  if (!host) return;
  var html = '';
  var onlyL = onlyGrade();
  var lead = '';
  if (onlyL) lead = '<p class="filter-note">بتشوف <strong>' + ((findGrade(onlyL) || {}).name || onlyL) + '</strong> بس — <button type="button" data-href="' + location.pathname + '">عرض كل الصفوف</button></p>';
  STAGES.forEach(function (st) {
    var gradesHtml = '';
    st.grades.forEach(function (g) {
      if (onlyL && g.id !== onlyL) return;
      var list = LESSONS[g.id] || [];
      if (!list.length) return;
      gradesHtml += '<div class="lesson-grade" id="lessons-' + g.id + '"><h4>' + g.name + '</h4><div class="lesson-grid">';
      list.forEach(function (v) {
        var _ext = /^https?:/i.test(v.url);
        var _tag = _ext ? 'a' : 'button';
        var _attr = _ext ? 'href="' + v.url + '"' : 'type="button" data-href="' + v.url + '"';
        gradesHtml += '<article class="lesson-card">' +
          '<' + _tag + ' class="lesson-thumb" ' + _attr + '><picture><source type="image/webp" srcset="' + String(v.img).replace(/\.jpe?g$/i,'.webp') + '"><img src="' + v.img + '" alt="' + v.title + '" loading="lazy" decoding="async"></picture></' + _tag + '>' +
          '<div class="lesson-body">' +
          '<span class="lesson-unit">' + v.unit + '</span>' +
          '<h5>' + v.title + '</h5>' +
          '<p>' + v.note + '</p>' +
          '<' + _tag + ' class="lesson-btn" ' + _attr + '>▶ اتفرج على الشرح</' + _tag + '>' +
          '</div></article>';
      });
      gradesHtml += '</div></div>';
    });
    if (gradesHtml) html += '<h3 class="stage-title"><span>' + st.icon + '</span> ' + st.name + '</h3>' + gradesHtml;
  });
  host.innerHTML = lead + (html || '<p class="section-desc">الدروس هتتضاف هنا قريباً.</p>');
})();

// ===== البانر القديم (احتياطي): بيظهر بس لو مفيش إعلان منشور على السبورة =====
function mnsOldBanner() {
  try {
    var CLOSE = new Date('2026-12-08T22:00:00+02:00').getTime();
    if (Date.now() >= CLOSE) return;
    var host = document.querySelector('main') || document.body;
    var box = document.createElement('div');
    box.className = 'exam-notice';
    box.setAttribute('role', 'status');
    box.innerHTML =
      '<div class="en-title">إعلان هام</div>' +
      '<div class="en-list">' +
        '<div class="en-item"><span class="en-grade">سادسة ابتدائي</span></div>' +
        '<div class="en-item"><span class="en-grade">أولى إعدادي</span></div>' +
        '<div class="en-item"><span class="en-grade">تانية إعدادي</span></div>' +
        '<div class="en-item"><span class="en-grade">الثالث الإعدادي — طلاب</span></div>' +
      '</div>' +
      '<div class="en-sub" style="margin-top:16px;margin-bottom:0">الامتحان النهاردة<br>من ٦ لـ ١٠ مساءً</div>';
    var st = document.createElement('style');
    st.textContent =
      '.exam-notice{margin:16px auto;max-width:900px;background:#1d0f2e;border:2px solid #d8b25c;border-radius:16px;padding:20px 18px;box-shadow:0 12px 34px rgba(0,0,0,.45);font-family:Cairo,sans-serif;direction:rtl;text-align:right;line-height:1.9}' +
      '.exam-notice .en-title{color:#f0c96b;font-weight:900;font-size:clamp(1.6rem,6vw,2.2rem);letter-spacing:.5px;margin-bottom:6px}' +
      '.exam-notice .en-sub{color:#ffffff;font-weight:700;font-size:clamp(1.05rem,3.8vw,1.35rem);margin-bottom:14px}' +
      '.exam-notice .en-item{background:#2a1740;border-right:5px solid #f0c96b;border-radius:10px;padding:10px 12px;margin:10px 0;display:block}' +
      '.exam-notice .en-grade{display:block;color:#f0c96b;font-weight:900;font-size:clamp(1.15rem,4.4vw,1.5rem)}' +
      '.exam-notice .en-txt{display:block;color:#ffffff;font-weight:600;font-size:clamp(1rem,3.6vw,1.2rem)}' +
      '.exam-notice .en-foot{color:#f0c96b;font-weight:800;font-size:clamp(.95rem,3.2vw,1.1rem);margin-top:12px;border-top:1px solid rgba(240,201,107,.4);padding-top:10px}';
    document.head.appendChild(st);
    host.insertBefore(box, host.firstChild);
  } catch (e) {}
}

// ===== السبورة — إعلانات أ. منصور عاطف: بتتقري من الداتابيز، ولو مفيش إعلان شغال بيظهر البانر القديم =====
(function () {
  var done = false;
  function old() { if (done) return; done = true; mnsOldBanner(); }
  try {
    var SBU = 'https://hsgwpcoybwtwktkxkvgq.supabase.co';
    fetch(SBU + '/rest/v1/rpc/ann_active', { method: 'POST', cache: 'no-store', headers: { 'apikey': 'sb_publishable_C3vwQ0ejHqExLtF-Fxd3Rg_pDWaO6Rr', 'Authorization': 'Bearer sb_publishable_C3vwQ0ejHqExLtF-Fxd3Rg_pDWaO6Rr', 'Content-Type': 'application/json' }, body: '{}' })
      .then(function (r) { return r.json(); })
      .then(function (items) {
        if (!Array.isArray(items) || !items.length) { old(); return; }
        var sc = document.createElement('script');
        sc.src = 'board.js?v=2';
        sc.onload = function () {
          try {
            var host = document.querySelector('main') || document.body;
            var node = window.MNSBoard.render(items);
            done = true;
            host.insertBefore(node, host.firstChild);
          } catch (e) { old(); }
        };
        sc.onerror = old;
        document.head.appendChild(sc);
      })
      .catch(old);
  } catch (e) { old(); }
})();

(function(){try{var st=document.createElement('style');st.textContent='button.lesson-thumb{display:block;width:100%;padding:0;border:0;background:none;cursor:pointer;font:inherit}button.lesson-btn{display:inline-block;cursor:pointer;font:inherit;background:none;border:0;padding:0;text-align:right}button.exam-link{cursor:pointer;font-family:inherit;width:100%;text-align:right}';document.head.appendChild(st);}catch(e){}})();

/* mns: download buttons (no <a> elements anywhere) */
document.addEventListener('click', function (e) {
  var t = e.target;
  while (t && t !== document && !(t.getAttribute && t.getAttribute('data-dl'))) t = t.parentNode;
  if (!t || t === document) return;
  e.preventDefault(); e.stopPropagation();
  var u = t.getAttribute('data-url'), f = t.getAttribute('data-dl');
  if (!u) return;
  var a = document.createElement('a');
  a.href = u; if (f) a.download = f; a.rel = 'noopener'; a.style.display = 'none';
  document.body.appendChild(a); a.click();
  setTimeout(function () { if (a.parentNode) a.parentNode.removeChild(a); }, 0);
}, true);

// ===== __closedFix: closed exams only in "previous", never look clickable =====
(function () {
  if (window.__closedFix) return;
  window.__closedFix = 1;
  function closeCard(a) {
    a.setAttribute('data-state', 'closed');
    try { a.onclick = null; } catch (e) {}
    a.setAttribute('disabled', 'disabled');
    a.style.pointerEvents = 'none';
    a.style.opacity = '.55';
    a.style.cursor = 'default';
    var em = a.querySelector('em');
    if (em) { em.textContent = 'مقفول — انتهى وقته 🔒'; em.style.opacity = '.95'; }
    var ico = a.querySelector('.exam-ico');
    if (ico) ico.textContent = '🔒';
  }
  function fixBox(box) {
    if (!box || !box.querySelector) return;
    var host = box.querySelector('.ex-sections');
    if (!host) return;
    var panels = [].slice.call(host.querySelectorAll('.ex-sec'));
    if (panels.length < 2) return;
    var nowPanel = panels[0], oldPanel = panels[1];
    var oldUl = oldPanel.querySelector('ul');
    if (!oldUl) { oldUl = document.createElement('ul'); oldUl.className = 'exam-list'; oldPanel.appendChild(oldUl); }
    [].slice.call(host.querySelectorAll('.exam-link')).forEach(function (a) {
      if (a.getAttribute('data-state') === 'closed') {
        closeCard(a);
        var li = a.closest ? a.closest('li') : null;
        if (li && li.parentNode !== oldUl) oldUl.appendChild(li);
      }
    });
    var nowUl = nowPanel.querySelector('ul');
    var hasNow = nowUl && nowUl.querySelectorAll('li').length > 0;
    if (!hasNow && !nowPanel.querySelector('.soon-tag')) {
      var p = document.createElement('p');
      p.className = 'soon-tag';
      p.textContent = 'مفيش امتحانات شغالة دلوقتي';
      nowPanel.appendChild(p);
    }
  }
  function run() { [].slice.call(document.querySelectorAll('.grade-box')).forEach(fixBox); }
  window.__closedFixRun = run;
  window.addEventListener('load', function () { setTimeout(run, 1200); setTimeout(run, 2600); });
  setTimeout(run, 2000);
})();
