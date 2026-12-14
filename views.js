/* تتبّع مشاهدات الدروس — Mr: MansourAtef Social Studies
   الاستخدام: <script>window.LESSON_VIEW={id:'orabi-1',grade:'m3',title:'...'}</script>
              <script src="views.js?v=1"></script>
*/
(function () {
  var URL_ = 'https://hsgwpcoybwtwktkxkvgq.supabase.co';
  var KEY = 'sb_publishable_C3vwQ0ejHqExLtF-Fxd3Rg_pDWaO6Rr';
  var HEAD = { 'apikey': KEY, 'Authorization': 'Bearer ' + KEY, 'Content-Type': 'application/json' };
  var CFG = window.LESSON_VIEW || {};
  var LESSON = CFG.id || 'orabi-1';
  var GRADE = CFG.grade || 'm3';
  var maxPos = 0, lastPost = 0, lastPct = -1;

  function rpc(fn, body, keep) {
    try {
      return fetch(URL_ + '/rest/v1/rpc/' + fn, {
        method: 'POST', headers: HEAD, body: JSON.stringify(body), keepalive: !!keep
      }).then(function (r) { return r.json(); }).catch(function () { return null; });
    } catch (e) { return null; }
  }
  function ls(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function lss(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function lsd(k) { try { localStorage.removeItem(k); } catch (e) {} }

  function dayStr() {
    try {
      var s = new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Cairo' });
      if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
    } catch (e) {}
    var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }

  function pos() {
    var s = document.getElementById('seek');
    if (s) {
      var cur = parseFloat(s.value), tot = parseFloat(s.max);
      if (!isNaN(tot) && tot > 0) return { cur: isNaN(cur) ? 0 : cur, total: tot };
    }
    var v = document.querySelector('video');
    if (v && v.duration) return { cur: v.currentTime || 0, total: v.duration || 0 };
    return { cur: 0, total: 0 };
  }
  function tick() {
    var p = pos();
    if (p.total && p.cur > maxPos) maxPos = p.cur;
    return p;
  }
  function pct() {
    var p = pos();
    if (!p.total) return 0;
    return Math.max(0, Math.min(100, Math.round(maxPos / p.total * 100)));
  }

  function send(keep) {
    tick();
    var nm = ls('lw-name').trim();
    var progress = pct();
    if (!keep && progress === lastPct && Date.now() - lastPost < 60000) return;
    var body = {
      p_name: nm, p_grade: GRADE, p_lesson: LESSON,
      p_progress: progress, p_seconds: Math.round(maxPos), p_completed: progress >= 90
    };
    if (!nm) {
      // من غير اسم: عدد مشاهدات بس، مرة واحدة في اليوم من نفس الجهاز
      var k = 'lw-anon-' + LESSON + '-' + dayStr();
      if (ls(k)) return;
      lss(k, '1');
    }
    lastPost = Date.now();
    lastPct = progress;
    rpc('log_lesson_view', body, keep);
  }

  // ---- شريط الاسم ----
  var CSS = ''
    + '.lw-card{margin-top:14px;background:var(--panel,#1b1030);border:1px solid rgba(217,180,91,.35);border-radius:14px;padding:12px 14px}'
    + '.lw-q{color:var(--gold-soft,#e6cf94);font-weight:700;font-size:.95rem;margin:0 0 8px}'
    + '.lw-row{display:flex;gap:8px;flex-wrap:wrap}'
    + '.lw-row input{flex:1;min-width:150px;background:rgba(255,255,255,.06);border:1px solid rgba(217,180,91,.35);border-radius:10px;padding:9px 12px;color:#f4e7c3;font:inherit}'
    + '.lw-row input::placeholder{color:var(--muted,#a89bc4)}'
    + '.lw-btn{flex:none;background:linear-gradient(180deg,#e2c168,#c9a445);color:#231038;border:0;border-radius:10px;padding:9px 18px;font:inherit;font-weight:800;cursor:pointer}'
    + '.lw-ok{color:var(--muted,#a89bc4);font-size:.92rem;line-height:1.9}'
    + '.lw-ok b{color:var(--gold,#d9b45b)}'
    + '.lw-ok a{color:var(--gold-soft,#e6cf94);margin-inline-start:6px}'
    + '.lw-hint{color:var(--muted,#a89bc4);font-size:.8rem;margin:8px 0 0}';

  function render() {
    var host = document.getElementById('lw-card');
    if (!host) {
      host = document.createElement('div');
      host.id = 'lw-card';
      host.className = 'lw-card';
      var anchor = document.querySelector('.player-card') || document.querySelector('main');
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(host, anchor.nextSibling);
      else document.body.appendChild(host);
    }
    var nm = ls('lw-name').trim();
    if (nm) {
      host.innerHTML = '<div class="lw-ok">✓ المشاهدة بتتسجل باسم <b>' + esc(nm) + '</b>'
        + ' <button type="button" id="lw-chg">تغيير الاسم</button></div>';
      document.getElementById('lw-chg').onclick = function (e) {
        e.preventDefault(); lsd('lw-name'); render();
      };
    } else {
      host.innerHTML = '<p class="lw-q">اكتب اسمك عشان أ. منصور يعرف إنك شفت الدرس</p>'
        + '<div class="lw-row"><input id="lw-in" placeholder="اسمك" autocomplete="off" maxlength="40">'
        + '<button class="lw-btn" id="lw-sv">سجّل</button></div>'
        + '<p class="lw-hint">لو مش عايز تكتب اسمك، الدرس بيفتح عادي والمشاهدة بتتسجل كرقم من غير اسم.</p>';
      var inp = document.getElementById('lw-in'), btn = document.getElementById('lw-sv');
      var save = function () {
        var v = (inp.value || '').replace(/\s+/g, ' ').trim();
        if (v.length < 2) { inp.focus(); return; }
        lss('lw-name', v);
        render();
        send(false);
      };
      btn.onclick = save;
      inp.onkeydown = function (e) { if (e.key === 'Enter') save(); };
    }
  }
  function esc(t) {
    return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  // ---- التشغيل ----
  function start() {
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    render();
    send(false); // فتح الدرس = مشاهدة

    setInterval(function () {
      tick();
      if (Date.now() - lastPost < 60000) return;
      var v = document.querySelector('video.layer.on') || document.querySelector('video');
      if (v && v.paused) return;
      send(false);
    }, 15000);

    Array.prototype.forEach.call(document.querySelectorAll('video'), function (v) {
      v.addEventListener('pause', function () { send(false); });
      v.addEventListener('ended', function () { send(false); });
    });
    document.addEventListener('visibilitychange', function () { if (document.hidden) send(true); });
    window.addEventListener('pagehide', function () { send(true); });
    window.addEventListener('beforeunload', function () { send(true); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
