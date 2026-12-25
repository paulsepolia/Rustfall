// Rustfall's service worker: keeps the game's files, so that the game opened from the Home Screen also plays with no
// network. Network first (a new version is taken whenever it can be fetched), the kept copy when there is none or
// when the server answers with an error.
// THE NETWORK IS ASKED PAST THE BROWSER'S OWN KEPT COPIES ('no-cache': the server is asked every time whether the file
// has changed), so that a new page never comes with an old game file, nor an old page with a new one.
var KEEP = 'rustfall-v2';
var FILES = ['./', './index.html', './rustfall-wasm.js', './manifest.webmanifest', './apple-touch-icon.png', './icon-192.png', './icon-512.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(KEEP).then(function (c) { return c.addAll(FILES.map(function (f) { return new Request(f, { cache: 'no-cache' }); })); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (names) { return Promise.all(names.filter(function (n) { return n.indexOf('rustfall-') === 0 && n !== KEEP; }).map(function (n) { return caches.delete(n); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var ask = e.request;
  try { if (e.request.url.indexOf(self.location.origin) === 0) ask = new Request(e.request, { cache: 'no-cache' }); } catch (err) { ask = e.request; }
  e.respondWith(fetch(ask).then(function (r) {
    if (r && r.ok) { var copy = r.clone(); caches.open(KEEP).then(function (c) { c.put(e.request, copy); }); return r; }
    return caches.match(e.request, { ignoreSearch: true }).then(function (kept) { return kept || r; });   // (the server answers with an error: the kept copy, if there is one)
  }).catch(function () { return caches.match(e.request, { ignoreSearch: true }); }));
});
