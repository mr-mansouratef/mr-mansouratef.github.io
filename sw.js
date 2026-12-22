// Mans PWA service worker — تنقل فوري: الصفحات من الكاش فورًا والتحديث في الخلفية، والأصول كاش
// مستثنى تمامًا من الكاش: الامتحان، النتيجة، VIP، الإعدادات، الطالب، الفيديوهات والـPDF
var CACHE = 'mansour-v15';
var VERSION = 'v15';
var BYPASS = /^\/(exam\.html|exam-[a-z0-9-]*\.html|results?\.html|vip\.html|settings\.html|student\.html)$/i;
var MEDIA = /\.(mp4|webm|m4a|mp3|pdf|docx?|xlsx?)$/i;
var PRECACHE = ['/index.html','/lessons.html','/exams.html','/golden.html','/reviews.html','/notebook.html','/login.html','/style.css','/motion.css','/pyr-icons.css','/views.js','/grades.js','/motion.js','/site-cfg.js','/logo-mans.jpg'];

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
  if (u.origin !== location.origin) return;                 // Supabase وأي خدمة خارجية: نت مباشر
  if (BYPASS.test(u.pathname) || MEDIA.test(u.pathname)) return; // الامتحان/النتيجة/VIP/الملفات: نت مباشر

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
