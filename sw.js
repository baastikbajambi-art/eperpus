const CACHE_NAME = 'eperpus-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  'https://jsdelivr.net'
];

// Install & simpan aset ke cache browser
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

// Ambil dari jaringan dulu, jika offline ambil dari cache
self.addEventListener('fetch', (e) => {
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});// JavaScript Document