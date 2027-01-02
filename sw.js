/* 현서중기 달력 장부 — 오프라인 캐시 Service Worker
 * 전략: 같은 origin GET 요청은 network-first(온라인이면 항상 최신 응답 + 캐시 갱신),
 *       네트워크 실패 시 캐시 폴백. 내비게이션 실패 시 ./index.html 폴백.
 * 데이터는 localStorage + (v16부터) Firebase Firestore 실시간 동기화에 있습니다.
 * v16: config.js 추가(PRECACHE), 캐시 hyunseo-calendar-v16.
 *      Firebase SDK(gstatic)·Firestore(googleapis) 요청은 다른 origin이라 이 파일이
 *      가로채지 않고 브라우저 기본 처리(네트워크 패스스루)로 둡니다 —
 *      CDN 요청이 실패해도 앱은 로컬 전용 모드로 계속 동작합니다.
 */
const CACHE_NAME = 'hyunseo-calendar-v16';
const PRECACHE_URLS = [
  './',
  './index.html',
  './config.js?v=16',
  './manifest.json',
  './icon-180.png?v=16',
  './icon-192.png?v=16',
  './icon-512.png?v=16',
  './icon-1024.png?v=16'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS.map((url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

function fromCache(request) {
  return caches.match(request).then((cached) => {
    if (cached) return cached;
    if (request.mode === 'navigate') {
      return caches.match('./index.html').then((fallback) => fallback || caches.match('./'));
    }
    return undefined;
  });
}

function networkFirst(request) {
  // 내비게이션 요청은 init 없이 그대로 보내고(스펙상 navigate 요청 재구성 불가),
  // 정적 자산은 cache: 'no-cache'로 서버에 재검증해 배포 직후에도 최신을 받습니다.
  const fetchPromise = request.mode === 'navigate'
    ? fetch(request)
    : fetch(request, { cache: 'no-cache' });

  return fetchPromise
    .then((response) => {
      if (response && response.ok && response.type === 'basic') {
        const copy = response.clone();
        caches.open(CACHE_NAME)
          .then((cache) => cache.put(request, copy))
          .catch(() => {});
        return response;
      }
      // 서버 오류(5xx 등)면 캐시가 있을 때 캐시로 폴백
      return fromCache(request).then((cached) => cached || response);
    })
    .catch(() => fromCache(request).then((cached) => {
      if (cached) return cached;
      return new Response('오프라인 상태이며 캐시된 내용이 없습니다.', {
        status: 503,
        statusText: 'Offline',
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    }));
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  let url;
  try {
    url = new URL(request.url);
  } catch (e) {
    return;
  }
  // v16: Firebase SDK(gstatic) / Firestore(googleapis) 등 다른 origin 요청은
  // 캐시하지 않고 네트워크 패스스루 — 실패해도 앱이 죽지 않고 로컬 모드로 계속 동작.
  if (url.origin !== self.location.origin) return;

  event.respondWith(networkFirst(request));
});
