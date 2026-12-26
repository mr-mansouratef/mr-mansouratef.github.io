// Mans PWA service worker — تنقل فوري ناعم: الصفحات من الكاش فورًا والتحديث في الخلفية
// صفحات حساسة (امتحان/نتيجة/VIP/إعدادات/طالب): نت أولًا وترجع للكاش لو النت وقع — عشان مفيش سؤال أو مفتاح قديم
var CACHE = 'mansour-v21';
var VERSION = 'v18';
var NETFIRST = /^\/(exam\.html|exam-[a-z0-9-]*\.html|results?\.html|vip\.html|settings\.html|student\.html)$/i;
var MEDIA = /\.(mp4|webm|m4a|mp3|pdf|docx?|xlsx?)$/i;
var PRECACHE = ['/index.html','/lessons.html','/exams.html','/reviews.html','/notebook.html','/golden.html','/top.html','/login.html','/taqyeem.html','/timetable.html','/timetable-student.html','/style.css','/pyr-icons.css','/quiet.css','/smooth.css','/prefetch.js','/grades.js','/site-cfg.js','/date-line.js','/logo-mans.jpg','/2-teacher-mans.webp','/stone-tex.webp','/cairo-arabic.woff2','/aref-ruqaa-arabic-700.woff2'];

self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(PRECACHE.map(function (u) {
      return fetch(u, { cache: 'no-cache' }).then(function (r) { if (r && r.ok) return c.put(u, r); }).catch(function () {});
    }));
  }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }).then(function () {
    return self.clients.matchAll({ type: 'window' }).then(function (cs) {
      cs.forEach(function (c) { try { c.navigate(c.url); } catch (x) {} });
    });
  }));
});

self.addEventListener('message', function (e) {
  if (e.data === 'version') { try { e.source.postMessage({ version: VERSION }); } catch (x) {} }
});

self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET') return;
  var u = new URL(r.url);
  if (u.origin !== location.origin) return;
  if (MEDIA.test(u.pathname)) return;

  var isPage = r.mode === 'navigate' || /\.html$/i.test(u.pathname);
  var isAsset = /\.(js|css)$/i.test(u.pathname);

  if (NETFIRST.test(u.pathname)) {
    e.respondWith(fetch(r).then(function (res) {
      if (res && res.ok) { var cp = res.clone(); caches.open(CACHE).then(function (c) { c.put(r, cp); }); }
      return res;
    }).catch(function () {
      return caches.open(CACHE).then(function (c) { return c.match(r, { ignoreSearch: true }); }).then(function (hit) {
        return hit || Response.error();
      });
    }));
    return;
  }

  if (isPage) {
    // نت أولًا للصفحات: أي تعديل بننزّله يظهر فورًا، والكاش احتياطي لو النت وقع
    e.respondWith(fetch(r, { cache: 'no-cache' }).then(function (res) {
      if (res && res.ok) { var cp = res.clone(); caches.open(CACHE).then(function (c) { c.put(r, cp); }); }
      return res;
    }).catch(function () {
      return caches.open(CACHE).then(function (c) { return c.match(r, { ignoreSearch: true }); }).then(function (hit) {
        return hit || Response.error();
      });
    }));
    return;
  }

  if (isAsset) {
    // ملفات JS/CSS: نت أولًا عشان أي تحديث يظهر فورًا من غير hard refresh، والكاش احتياطي
    e.respondWith(fetch(r, { cache: 'no-cache' }).then(function (res) {
      if (res && res.ok) { var cp = res.clone(); caches.open(CACHE).then(function (c) { c.put(r, cp); }); }
      return res;
    }).catch(function () {
      return caches.open(CACHE).then(function (c) { return c.match(r); }).then(function (hit) { return hit || Response.error(); });
    }));
    return;
  }

  e.respondWith(caches.open(CACHE).then(function (c) {
    return c.match(r).then(function (hit) {
      if (hit) {
        fetch(r).then(function (res) { if (res && res.ok) c.put(r, res.clone()); }).catch(function () {});
        return hit;
      }
      return fetch(r).then(function (res) { if (res && res.ok) c.put(r, res.clone()); return res; }).catch(function () { return hit || Response.error(); });
    });
  }));
});
