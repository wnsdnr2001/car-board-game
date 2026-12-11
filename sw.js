// 인터넷이 되면 늘 새 버전을 받고, 안 되면 저장해 둔 버전으로 연다.
importScripts('game.js'); // CARS, LINES: 자동차 사진과 목소리도 처음에 모두 저장해 둔다
const CACHE = 'car-board-game';
const FILES = ['./', 'index.html', 'game.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'credits.html',
  ...CARS.map(c => `cars/${c.file}.webp`), ...Object.keys(LINES).map(k => `voice/${k}.mp3`)];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request))
  );
});
