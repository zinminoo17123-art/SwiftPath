const CACHE_NAME = 'swiftpath-cache-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/style.css',
  '/script.js'
];

// Install Service Worker 
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache);
      })
  );
});

// Fetch Data (Offline Support)
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Cache ထဲမှာရှိရင် အဲ့ဒါကိုပြမယ်၊ မရှိရင် Network ကနေ ဆွဲမယ်
        return response || fetch(event.request);
      })
  );
});