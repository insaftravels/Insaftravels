// নতুন version চাইলে নিচের CACHE_NAME এর version বাড়াও (v3, v4...)
const CACHE_NAME = 'insaf-travels-v19';
const FILES_TO_CACHE = [
  './index.html',
  './manifest.json'
];

// Install — cache files, then activate immediately
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(FILES_TO_CACHE))
      .then(() => self.skipWaiting())
  );
});

// Activate — পুরনো version cache মুছে খোলা app-এর নিয়ন্ত্রণ নাও
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

// Fetch — সবসময় cache থেকে (CACHE-FIRST)
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(res => res || fetch(event.request))
  );
});
