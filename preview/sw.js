/* معاينة: service worker مستقل بنطاق /preview/ بس */
var CACHE = 'mans-preview-v3';
var PRECACHE = ['/preview/index.html','/preview/lessons.html','/preview/exams.html','/preview/golden.html','/preview/reviews.html','/preview/notebook.html','/preview/vip.html','/preview/login.html','/preview/pv.js'];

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
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET') return;
  var u = new URL(r.url);
  if (u.origin !== location.origin) return;          // Supabase وغيره: نت مباشر
  if (/\.(mp4|webm|m4a|mp3)$/i.test(u.pathname)) return; // الفيديوهات الكبيرة: نت مباشر

  var isPage = r.mode === 'navigate' || /\.html$/i.test(u.pathname);
  if (isPage) {
    e.respondWith(caches.open(CACHE).then(function (c) {
      return c.match(r, { ignoreSearch: true }).then(function (hit) {
        var net = fetch(r).then(function (res) { if (res && res.ok) c.put(r, res.clone()); return res; }).catch(function () { return hit; });
        return hit || net;   // من الكاش فورًا، والتحديث في الخلفية
      });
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
