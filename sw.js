// 인터넷이 되면 늘 서버에서 새 버전을 확인하고, 안 되면 저장해 둔 버전으로 연다.
// 깃허브는 파일을 10분 동안 브라우저에 저장하라고 보내므로(max-age=600), 그 저장본을 건너뛰고 서버에 확인한다.
importScripts('game.js'); // CARS, LINES: 자동차 사진과 목소리도 처음에 모두 저장해 둔다
const CACHE = 'car-board-game';
const FILES = ['./', 'index.html', 'game.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'credits.html',
  ...CARS.map(c => `cars/${c.file}.webp`),
  // 옛 game.js 가 섞여 들어와도 설치가 멈추지 않게
  ...(typeof LINES === 'undefined' ? [] : Object.keys(LINES).map(k => `voice/${k}.mp3`))];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
  self.skipWaiting();
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request))
  );
});
