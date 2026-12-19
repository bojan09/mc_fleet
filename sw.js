/* Trucking Academy — service worker
   - App shell precached so the academy works offline.
   - Page navigations: network-first (fresh HTML when online), cached copy offline.
   - script.js, styles.css and content/<track>.json (lesson text) are
     requested with a content hash (?v=…) stamped by tools/build.mjs, so they
     are cache-first: a given URL never changes, and new HTML always loads
     the code and lessons it was built with. All are precached, so every
     lesson works offline once the service worker is installed.
   - Other same-origin files (icons, images): stale-while-revalidate — served
     instantly from cache and refreshed in the background.
   - Visual Library thumbnails: precached; full photos cached once viewed (stale-while-revalidate).
   VERSION is stamped by tools/build.mjs; a new release gets a new cache and
   the old one is cleared on activate. */
const VERSION = 'mca-43a700ade2';
const APP_CACHE = `${VERSION}-app`;
const APP_SHELL = [
  './',
  'index.html',
  'styles.css?v=8e3e5da94d',
  'script.js?v=1ae0567226',
  'manifest.webmanifest',
  'theme.js',
  // Lesson text per track (tools/build.mjs fills this list).
  // content:start
  'content/beginner.json?v=0fcf713daa',
  'content/advanced.json?v=9fc4a0743b',
  'content/expert.json?v=b86feeb809',
  'content/operations.json?v=75e5127650',
  'content/opsadvanced.json?v=66277d2d31',
  'content/opsexpert.json?v=5683c22642',
  'content/security.json?v=5c339c2e25',
  'content/secadvanced.json?v=f8db3ed6ad',
  'content/secexpert.json?v=df8efd61eb',
  'content/afterhours.json?v=5e9e446b8d',
  'content/afhadvanced.json?v=b793e9a8e3',
  'content/afhexpert.json?v=8d67ddc9e8',
  'content/dispatch.json?v=174cc6f512',
  'content/dspexpert.json?v=d980cf325a',
  'content/safety.json?v=16e2ca73cc',
  'content/safadvanced.json?v=1a8ffa508f',
  'content/safexpert.json?v=568db4553b',
  'content/msah.json?v=48778b1847',
  'content/msahadvanced.json?v=e4290cfbb4',
  'content/tracking.json?v=ffb426e052',
  'content/ttadvanced.json?v=8a9c27fcb3',
  'content/software.json?v=0d40c85e71',
  'content/finals.json?v=27177be3fe',
  // content:end
  'fonts/plex-sans-latin.woff2',
  'fonts/plex-sans-cyrillic.woff2',
  'fonts/plex-mono-400-latin.woff2',
  'fonts/plex-mono-500-latin.woff2',
  'fonts/plex-mono-600-latin.woff2',
  'icons/icon-192.png?v=8f24eac14f',
  'icons/icon-512.png?v=d6187501b8',
  'icons/icon-maskable-512.png?v=8e661acad4',
  'icons/apple-touch-icon.png?v=6e92e3d4ad'
];

// Visual Library thumbnails are precached so browsing works offline from the first visit;
// full-size photos are cached the first time a student opens an item.
const LIB_THUMBS = [
  'img/library/airdisc-sm.webp',
  'img/library/airdryer-sm.webp',
  'img/library/airspring-sm.webp',
  'img/library/airtanks-sm.webp',
  'img/library/alternator-sm.webp',
  'img/library/apu-sm.webp',
  'img/library/battery-sm.webp',
  'img/library/belt-sm.webp',
  'img/library/chamber-sm.webp',
  'img/library/chassis-sm.webp',
  'img/library/clutch-sm.webp',
  'img/library/compressor-sm.webp',
  'img/library/container-sm.webp',
  'img/library/daycab-sm.webp',
  'img/library/def-sm.webp',
  'img/library/differential-sm.webp',
  'img/library/dock-sm.webp',
  'img/library/dolly-sm.webp',
  'img/library/doubles-sm.webp',
  'img/library/dpf-sm.webp',
  'img/library/driveshaft-sm.webp',
  'img/library/dryvan-sm.webp',
  'img/library/ecm-sm.webp',
  'img/library/eld-sm.webp',
  'img/library/engine-sm.webp',
  'img/library/fifthwheel-sm.webp',
  'img/library/flatbed-sm.webp',
  'img/library/gladhands-sm.webp',
  'img/library/injector-sm.webp',
  'img/library/leafspring-sm.webp',
  'img/library/liftgate-sm.webp',
  'img/library/radiator-sm.webp',
  'img/library/reefer-sm.webp',
  'img/library/reeferunit-sm.webp',
  'img/library/rgn-sm.webp',
  'img/library/sleeper-sm.webp',
  'img/library/starter-sm.webp',
  'img/library/steering-sm.webp',
  'img/library/straight-sm.webp',
  'img/library/tandem-sm.webp',
  'img/library/tanker-sm.webp',
  'img/library/tire-sm.webp',
  'img/library/tow-sm.webp',
  'img/library/tractor-sm.webp',
  'img/library/transmission-sm.webp',
  'img/library/triangle-sm.webp',
  'img/library/turbo-sm.webp',
  'img/library/wheel-sm.webp',
  'img/library/yard-sm.webp'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(APP_CACHE).then((c) => c.addAll([...APP_SHELL, ...LIB_THUMBS].map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function networkFirst(request) {
  const cache = await caches.open(APP_CACHE);
  try {
    const response = await fetch(request);
    if (response.ok) cache.put(request, response.clone());
    return response;
  } catch (err) {
    const cached = await cache.match(request, { ignoreSearch: true });
    if (cached) return cached;
    return cache.match('index.html');
  }
}

async function staleWhileRevalidate(event) {
  const cache = await caches.open(APP_CACHE);
  const cached = await cache.match(event.request, { ignoreSearch: true });
  // no-cache: revalidate with the server instead of reusing a stale HTTP-cache copy
  const refresh = fetch(event.request.url, { cache: 'no-cache' })
    .then((response) => { if (response.ok) cache.put(event.request, response.clone()); return response; })
    .catch(() => cached);
  if (cached) { event.waitUntil(refresh); return cached; }
  return refresh;
}

async function cacheFirst(request) {
  const cache = await caches.open(APP_CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok || response.type === 'opaque') cache.put(request, response.clone());
  return response;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  // Audio streams with range requests: let the browser fetch it directly, never cached.
  if (url.origin === self.location.origin && url.pathname.includes('/audio/')) return;
  // Vercel Web Analytics: never cache or intercept.
  if (url.origin === self.location.origin && url.pathname.startsWith('/_vercel/')) return;
  if (url.origin === self.location.origin) {
    if (request.mode === 'navigate') event.respondWith(networkFirst(request));
    else if (url.searchParams.has('v')) event.respondWith(cacheFirst(request));
    else event.respondWith(staleWhileRevalidate(event));
  }
});
