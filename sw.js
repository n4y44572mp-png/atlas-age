const CACHE = 'atlas-offline-sync-v2-' + self.registration.scope;
const ASSETS = ['index.html','style.css','index.js','laws.js','units.js',
 'cloud.js','questions.js','applied.js','psych.js','lab.js','app.js','offline.js',
 'manifest.webmanifest','icon192.png','icon512.png'];
const urls = ASSETS.map(p => new URL(p, self.registration.scope).href);
self.addEventListener('install', event => {
 event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(urls))
   .then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
 event.waitUntil(self.clients.claim());
});
self.addEventListener('message', event => {
 if (event.data !== 'check-offline' || !event.ports[0]) return;
 event.waitUntil(caches.open(CACHE).then(async cache => {
  const entries = await Promise.all(urls.map(url => cache.match(url)));
  event.ports[0].postMessage(entries.every(Boolean));
 }));
});
self.addEventListener('fetch', event => {
 const request = event.request;
 if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
 if (request.mode === 'navigate') {
  event.respondWith(caches.open(CACHE).then(cache =>
   cache.match(urls[0]).then(hit => hit || fetch(request))));
 } else if (urls.includes(request.url)) {
  event.respondWith(caches.open(CACHE).then(cache =>
   cache.match(request).then(hit => hit || fetch(request))));
 }
});
