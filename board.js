/* السبورة — إعلانات أ. منصور عاطف. العارض المشترك: بيستخدمه البانر عند الطلبة وصفحة الإدارة. */
(function () {
  var GRADES = {
    p4: 'الصف الرابع الابتدائي', p5: 'الصف الخامس الابتدائي', p6: 'الصف السادس الابتدائي',
    m1: 'الصف الأول الإعدادي', m2: 'الصف الثاني الإعدادي', m3: 'الصف الثالث الإعدادي',
    m3g: 'الصف الثالث الإعدادي — طالبات', m3b: 'الصف الثالث الإعدادي — طلاب',
    s1: 'الصف الأول بكالوريا', s2: 'الصف الثاني بكالوريا', s3: 'الصف الثالث بكالوريا'
  };
  function label(a) {
    if (a.aud === 'all') return 'لكل الطلبة';
    return GRADES[a.aud_value] || 'إعلان';
  }
  var CSS =
    '@font-face{font-family:ArefRuqaa;src:url(aref-ruqaa-arabic-700.woff2) format("woff2");font-weight:700;font-style:normal;font-display:swap}' +
    '@font-face{font-family:ArefRuqaa;src:url(aref-ruqaa-latin-700.woff2) format("woff2");font-weight:700;font-style:normal;font-display:swap}' +
    '.ab-board{margin:16px auto;max-width:900px;direction:rtl;text-align:right;font-family:Cairo,sans-serif;line-height:1.9}' +
    '.ab-frame{padding:12px;border-radius:14px;background:linear-gradient(135deg,#8a5a2b 0%,#b5834a 22%,#7a4b21 48%,#a8763d 74%,#6e421b 100%);box-shadow:0 14px 34px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.25),inset 0 -2px 0 rgba(0,0,0,.35)}' +
    '.ab-slate{position:relative;overflow:hidden;border-radius:6px;padding:20px 18px;color:#f6f3ea;' +
      'background:radial-gradient(ellipse 70% 55% at 22% 18%,rgba(255,255,255,.07),transparent 70%),radial-gradient(ellipse 60% 40% at 80% 85%,rgba(255,255,255,.05),transparent 70%),linear-gradient(160deg,#25412f 0%,#1b3024 55%,#16271d 100%);' +
      'box-shadow:inset 0 0 40px rgba(0,0,0,.55),inset 0 2px 6px rgba(0,0,0,.6)}' +
    '.ab-slate::before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.5;' +
      'background:radial-gradient(ellipse 45% 14% at 30% 30%,rgba(255,255,255,.06),transparent 70%),radial-gradient(ellipse 38% 10% at 68% 62%,rgba(255,255,255,.05),transparent 70%),radial-gradient(ellipse 30% 9% at 45% 90%,rgba(255,255,255,.045),transparent 70%)}' +
    '.ab-slate>*{position:relative}' +
    '.ab-title{color:#fff;font-family:ArefRuqaa,"Aref Ruqaa",Cairo,sans-serif;font-weight:700;font-size:clamp(1.6rem,6vw,2.2rem);letter-spacing:.4px;margin-bottom:6px;text-shadow:0 0 1px rgba(255,255,255,.8),0 0 2px rgba(255,255,255,.35)}' +
    '.ab-item{background:rgba(255,255,255,.055);border-right:5px solid rgba(255,255,255,.7);border-radius:10px;padding:10px 12px;margin:10px 0;display:block}' +
    '.ab-grade{display:block;color:#ffe9a8;font-family:ArefRuqaa,"Aref Ruqaa",Cairo,sans-serif;font-weight:700;font-size:clamp(1.15rem,4.4vw,1.5rem);letter-spacing:.3px;text-shadow:0 0 1px rgba(255,233,168,.5)}' +
    '.ab-txt{display:block;color:#f6f3ea;font-family:ArefRuqaa,"Aref Ruqaa",Cairo,sans-serif;font-weight:700;font-size:clamp(1rem,3.6vw,1.2rem);letter-spacing:.2px;text-shadow:0 0 1px rgba(255,255,255,.55);white-space:pre-wrap;word-break:break-word}' +
    '.ab-num{font-family:Cairo,"Segoe UI",Tahoma,sans-serif;font-weight:800;font-size:1.1em;letter-spacing:0;padding:0 1px;vertical-align:baseline}' +
    '.ab-foot{margin-top:12px;border-top:1px dashed rgba(255,255,255,.4);padding-top:10px;color:#fff;font-family:ArefRuqaa,"Aref Ruqaa",Cairo,sans-serif;font-weight:700;letter-spacing:.3px;font-size:clamp(1.3rem,4.8vw,1.7rem)}' +
    '.ab-shelf{position:relative;height:14px;margin:0 8px;border-radius:0 0 8px 8px;background:linear-gradient(180deg,#b5834a,#7a4b21);box-shadow:0 8px 14px rgba(0,0,0,.45)}' +
    '.ab-chalk{position:absolute;top:-7px;height:8px;border-radius:3px;background:#f4f1e6;box-shadow:0 1px 1px rgba(0,0,0,.4)}' +
    '.ab-chalk.c1{right:22px;width:34px}.ab-chalk.c2{right:66px;width:24px;background:#ffe9a8;transform:rotate(-3deg)}.ab-chalk.c3{right:100px;width:16px}' +
    '.ab-eraser{position:absolute;top:-10px;left:26px;width:46px;height:11px;border-radius:3px;background:linear-gradient(180deg,#4a3a2a 0 55%,#d9c9a5 55%);box-shadow:0 1px 2px rgba(0,0,0,.5)}';
  function ensureStyle() {
    if (document.getElementById('ab-style')) return;
    var st = document.createElement('style'); st.id = 'ab-style'; st.textContent = CSS; document.head.appendChild(st);

  }
  function chalk(host, text) {
    var parts = String(text == null ? '' : text).split(/([0-9\u0660-\u0669]+)/);
    parts.forEach(function (p) {
      if (!p) return;
      if (/^[0-9\u0660-\u0669]+$/.test(p)) {
        var sp = document.createElement('span'); sp.className = 'ab-num'; sp.textContent = p; host.appendChild(sp);
      } else { host.appendChild(document.createTextNode(p)); }
    });
  }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function render(items) {
    ensureStyle();
    var box = el('div', 'ab-board'); box.setAttribute('role', 'status');
    var fr = el('div', 'ab-frame'), sl = el('div', 'ab-slate');
    sl.appendChild(el('div', 'ab-title', 'إعلان هام'));
    (items || []).forEach(function (a) {
      var it = el('div', 'ab-item');
      it.appendChild(el('span', 'ab-grade', label(a)));
      var tx = el('span', 'ab-txt'); chalk(tx, a.body); it.appendChild(tx);
      sl.appendChild(it);
    });
    sl.appendChild(el('div', 'ab-foot', 'أ. منصور عاطف'));
    fr.appendChild(sl); box.appendChild(fr);
    var sh = el('div', 'ab-shelf');
    sh.appendChild(el('i', 'ab-chalk c1')); sh.appendChild(el('i', 'ab-chalk c2')); sh.appendChild(el('i', 'ab-chalk c3')); sh.appendChild(el('i', 'ab-eraser'));
    box.appendChild(sh);
    return box;
  }
  window.MNSBoard = { render: render, GRADES: GRADES, label: label, ensureStyle: ensureStyle };
})();
