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
    '@font-face{font-family:ArefRuqaa;src:url(aref-ruqaa-arabic-700.woff2) format("woff2");font-weight:700;font-style:normal;font-display:block}' +
    '@font-face{font-family:ArefRuqaa;src:url(aref-ruqaa-latin-700.woff2) format("woff2");font-weight:700;font-style:normal;font-display:block}' +
    '.ab-board{margin:16px auto;max-width:900px;direction:rtl;text-align:right;font-family:Cairo,sans-serif;line-height:1.9}' +
    '.ab-frame{padding:12px;border-radius:14px;background:linear-gradient(135deg,#8a5a2b 0%,#b5834a 22%,#7a4b21 48%,#a8763d 74%,#6e421b 100%);box-shadow:0 14px 34px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.25),inset 0 -2px 0 rgba(0,0,0,.35)}' +
    '.ab-slate{position:relative;overflow:hidden;border-radius:6px;padding:20px 18px;color:#f6f3ea;' +
      'background:radial-gradient(ellipse 70% 55% at 22% 18%,rgba(255,255,255,.07),transparent 70%),radial-gradient(ellipse 60% 40% at 80% 85%,rgba(255,255,255,.05),transparent 70%),linear-gradient(160deg,#25412f 0%,#1b3024 55%,#16271d 100%);' +
      'box-shadow:inset 0 0 40px rgba(0,0,0,.55),inset 0 2px 6px rgba(0,0,0,.6)}' +
    '.ab-slate::before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.5;' +
      'background:radial-gradient(ellipse 45% 14% at 30% 30%,rgba(255,255,255,.06),transparent 70%),radial-gradient(ellipse 38% 10% at 68% 62%,rgba(255,255,255,.05),transparent 70%),radial-gradient(ellipse 30% 9% at 45% 90%,rgba(255,255,255,.045),transparent 70%)}' +
    '.ab-slate>*{position:relative}' +
    '.ab-slate>.ab-date{position:absolute;top:8px;left:12px;color:#fff;font-family:ArefRuqaa,"Aref Ruqaa",Cairo,sans-serif;font-weight:900;font-size:clamp(1.44rem,5.8vw,1.96rem);letter-spacing:.2px;opacity:.95;line-height:1.4;pointer-events:none}' +
    '.ab-title{color:#fff;font-family:ArefRuqaa,"Aref Ruqaa",Cairo,sans-serif;font-weight:900;font-size:clamp(2.2rem,7.8vw,2.95rem);letter-spacing:.4px;margin-bottom:6px}' +
    '.ab-item{background:rgba(255,255,255,.055);border-right:5px solid rgba(255,255,255,.7);border-radius:10px;padding:10px 12px;margin:10px 0;display:block}' +
    '.ab-grade{display:block;color:#ffe9a8;font-family:ArefRuqaa,"Aref Ruqaa",Cairo,sans-serif;font-weight:900;font-size:clamp(1.45rem,5.4vw,1.9rem);letter-spacing:.3px}' +
    '.ab-txt{display:block;color:#fff;font-family:ArefRuqaa,"Aref Ruqaa",Cairo,sans-serif;font-weight:900;font-size:clamp(1.4rem,5vw,1.65rem);letter-spacing:.2px;white-space:pre-wrap;word-break:break-word}' +
    '.ab-num{font-family:Cairo,"Segoe UI",Tahoma,sans-serif;font-weight:800;font-size:1.3em;letter-spacing:0;padding:0 1px;vertical-align:baseline}' +
    '.ab-foot{margin-top:12px;border-top:1px dashed rgba(255,255,255,.4);padding-top:10px;color:#fff;font-family:ArefRuqaa,"Aref Ruqaa",Cairo,sans-serif;font-weight:900;letter-spacing:.3px;font-size:clamp(1.55rem,5.6vw,2rem)}' +
    '.ab-shelf{position:relative;height:14px;margin:0 8px;border-radius:0 0 8px 8px;background:linear-gradient(180deg,#b5834a,#7a4b21);box-shadow:0 8px 14px rgba(0,0,0,.45)}' +
    '.ab-chalk{position:absolute;top:-7px;height:8px;border-radius:3px;background:#f4f1e6;box-shadow:0 1px 1px rgba(0,0,0,.4)}' +
    '.ab-chalk.c1{right:22px;width:34px}.ab-chalk.c2{right:66px;width:24px;background:#ffe9a8;transform:rotate(-3deg)}.ab-chalk.c3{right:100px;width:16px}' +
    '.ab-eraser{position:absolute;top:-10px;left:26px;width:46px;height:11px;border-radius:3px;background:linear-gradient(180deg,#4a3a2a 0 55%,#d9c9a5 55%);box-shadow:0 1px 2px rgba(0,0,0,.5)}';

  var CSS2 =
    '.ab-frame{background:linear-gradient(135deg,#8c6a24 0%,#e9cd7e 20%,#a67c2e 46%,#f0d98f 70%,#7d5c1c 100%)!important}' +
    '.ab-slate{background:radial-gradient(ellipse 70% 55% at 22% 14%,rgba(217,180,91,.14),transparent 70%),radial-gradient(ellipse 60% 40% at 80% 90%,rgba(140,90,220,.22),transparent 70%),linear-gradient(160deg,#2c1757 0%,#1d1040 55%,#150b30 100%)!important;box-shadow:inset 0 0 40px rgba(0,0,0,.55),inset 0 0 0 1px rgba(217,180,91,.35)!important}' +
    '.ab-head{display:flex;align-items:center;justify-content:center;gap:10px;margin:6px 0 4px}' +
    '.ab-head .ab-title{margin:0;color:#ffe9a8!important;text-shadow:0 2px 10px rgba(217,180,91,.35);text-align:center}' +
    '.ab-orn{flex:1;max-width:90px;height:2px;background:linear-gradient(90deg,transparent,#e9cd7e);position:relative}' +
    '.ab-orn.l{background:linear-gradient(270deg,transparent,#e9cd7e)}' +
    '.ab-orn::after{content:"";position:absolute;top:-3px;width:8px;height:8px;background:#e9cd7e;transform:rotate(45deg);inset-inline-end:-2px}' +
    '.ab-orn.l::after{inset-inline-end:auto;inset-inline-start:-2px}' +
    '.ab-rule{height:1px;margin:6px auto 12px;width:70%;background:linear-gradient(90deg,transparent,rgba(217,180,91,.9),transparent)}' +
    '.ab-item{background:rgba(255,255,255,.06)!important;border-right:0!important;border:1px solid rgba(217,180,91,.38);border-radius:14px!important;padding:12px 14px!important}' +
    '.ab-grade{display:inline-block!important;color:#2a1650!important;background:linear-gradient(135deg,#f3dfa2,#d9b45b);border-radius:999px;padding:1px 14px;font-size:clamp(1.1rem,4.2vw,1.4rem)!important;margin-bottom:6px;box-shadow:0 2px 8px rgba(0,0,0,.35)}' +
    '.ab-line{display:block;color:#fff;font-family:ArefRuqaa,"Aref Ruqaa",Cairo,sans-serif;font-weight:900;font-size:clamp(1.4rem,5vw,1.65rem);letter-spacing:.2px;word-break:break-word;padding:2px 0}' +
    '.ab-sep{display:block;margin:2px auto 8px;max-width:340px;height:22px;line-height:0}.ab-sep svg{display:block;width:100%;height:22px}' +
    '.ab-foot{border-top:0!important;position:relative;text-align:center;color:#ffe9a8!important;padding-top:14px!important}' +
    '.ab-foot::before{content:"";position:absolute;top:0;left:15%;right:15%;height:1px;background:linear-gradient(90deg,transparent,rgba(217,180,91,.9),transparent)}';
  var CHALKSVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 22" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><defs><filter id="abch" x="-5%" y="-50%" width="110%" height="200%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.6"/></filter></defs><g filter="url(#abch)" fill="none" stroke="#f4f1e6" stroke-linecap="round"><path d="M4 11 C60 9.5 110 12.5 128 11 M192 11 C220 12 270 9.5 316 11" stroke-width="2.2" opacity=".9"/><path d="M10 12.4 C70 11 118 13.2 130 12 M190 12 C230 13 280 11 312 12.2" stroke-width="1" opacity=".55"/><g stroke-width="1.9" opacity=".95"><circle cx="134" cy="11" r="7.5"/><circle cx="148" cy="11" r="7.5" stroke="#ffe9a8"/><circle cx="162" cy="11" r="7.5"/><circle cx="176" cy="11" r="7.5" stroke="#ffe9a8"/><circle cx="190" cy="11" r="7.5" opacity="0"/></g></g></svg>';
  function ensureStyle() {
    if (document.getElementById('ab-style')) return;
    var st = document.createElement('style'); st.id = 'ab-style'; st.textContent = CSS + CSS2; document.head.appendChild(st);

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
  function arNum(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  function todayLabel() {
    var D = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
    var M = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    var d = new Date();
    return D[d.getDay()] + ' ' + arNum(d.getDate()) + ' ' + M[d.getMonth()] + ' ' + arNum(d.getFullYear());
  }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function render(items) {
    ensureStyle();
    var box = el('div', 'ab-board'); box.setAttribute('role', 'status');
    var fr = el('div', 'ab-frame'), sl = el('div', 'ab-slate');
    sl.appendChild(el('div', 'ab-date', todayLabel()));
    var hd = el('div', 'ab-head'); hd.appendChild(el('i', 'ab-orn')); hd.appendChild(el('div', 'ab-title', 'إعلان هام')); hd.appendChild(el('i', 'ab-orn l')); sl.appendChild(hd); sl.appendChild(el('div', 'ab-rule'));
    (items || []).forEach(function (a) {
      var it = el('div', 'ab-item');
      it.appendChild(el('span', 'ab-grade', label(a)));
      var lines = String(a.body == null ? '' : a.body).split(/\r?\n/).filter(function (x) { return x.trim() !== ''; });
      lines.forEach(function (ln, i) {
        var tx = el('span', 'ab-line'); chalk(tx, ln); it.appendChild(tx);
        var sp = el('div', 'ab-sep'); sp.setAttribute('aria-hidden', 'true'); sp.innerHTML = CHALKSVG; it.appendChild(sp);
      });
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
