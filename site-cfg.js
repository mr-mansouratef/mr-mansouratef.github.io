/* تطبيق إعدادات المنصة (التصميم + خانات القائمة) على الصفحات — لو مفيش إعدادات محفوظة مبيعملش أي حاجة */
(function () {
  var API = 'https://hsgwpcoybwtwktkxkvgq.supabase.co/rest/v1/rpc/site_public';
  var KEY = 'sb_publishable_C3vwQ0ejHqExLtF-Fxd3Rg_pDWaO6Rr';
  var CACHE = 'mns-site-cfg', TTL = 60000;

  function apply(cfg) {
    if (!cfg || typeof cfg !== 'object') return;
    var look = cfg.look || {}, nav = cfg.nav;
    var css = '';
    if (look.bg) css += '--bg:' + look.bg + ';';
    if (look.ac) css += '--gold:' + look.ac + ';--gold-soft:' + look.ac + ';';
    if (look.tx) css += '--text:' + look.tx + ';';
    var extra = '';
    if (look.bg) extra += 'html,body{background-color:' + look.bg + ' !important;background-image:none !important}';
    if (look.tx) extra += 'body{color:' + look.tx + ' !important}';
    if (css || extra) {
      var st = document.getElementById('mns-cfg-css');
      if (!st) { st = document.createElement('style'); st.id = 'mns-cfg-css'; document.head.appendChild(st); }
      st.textContent = (css ? ':root{' + css + '}' : '') + extra;
    }
    if (look.ft) document.body.style.fontFamily = "'" + look.ft + "','Cairo',Tahoma,sans-serif";
    if (look.lg) { var im = document.querySelector('header img'); if (im && im.getAttribute('src') !== look.lg) im.setAttribute('src', look.lg); }
    if (Object.prototype.toString.call(nav) === '[object Array]' && nav.length) {
      var n = document.querySelector('header nav') || document.querySelector('nav.links');
      if (!n) return;
      var want = {};
      for (var i = 0; i < nav.length; i++) { if (nav[i] && nav[i].u) want[nav[i].u] = 1; }
      var kids = n.querySelectorAll('[data-href]');
      for (var j = 0; j < kids.length; j++) {
        var h = kids[j].getAttribute('data-href');
        if (!want[h]) kids[j].style.display = 'none';
      }
      for (var k = 0; k < nav.length; k++) {
        var it = nav[k]; if (!it || !it.u) continue;
        var sel = '[data-href="' + String(it.u).replace(/"/g, '') + '"]';
        var el = n.querySelector(sel);
        if (el) {
          if (!el.querySelector('svg') && it.t && el.textContent.replace(/\s+/g, ' ').trim() !== it.t) el.textContent = it.t;
          if (it.ext) el.setAttribute('data-blank', '1');
        } else {
          var b = document.createElement('button');
          b.type = 'button';
          b.setAttribute('data-href', it.u);
          b.textContent = it.t || it.u;
          if (it.ext) b.setAttribute('data-blank', '1');
          n.appendChild(b);
        }
      }
    }
  }

  function cached() {
    try {
      var raw = localStorage.getItem(CACHE); if (!raw) return null;
      var o = JSON.parse(raw); if (!o || !o.v || typeof o.v !== 'object') return null;
      return o;
    } catch (e) { return null; }
  }

  function boot() {
    var c = cached();
    if (c && c.v && Object.keys(c.v).length) apply(c.v);
    try {
      fetch(API, { method: 'POST', headers: { 'apikey': KEY, 'Authorization': 'Bearer ' + KEY, 'Content-Type': 'application/json' }, body: '{}' })
        .then(function (r) { return r.json(); })
        .then(function (v) {
          if (!v || typeof v !== 'object') return;
          var old = c && c.v ? JSON.stringify(c.v) : '';
          if (JSON.stringify(v) !== old) apply(v);
          try { localStorage.setItem(CACHE, JSON.stringify({ at: Date.now(), v: v })); } catch (e) {}
        })
        .catch(function () {});
    } catch (e) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
