const CACHE = 'ss-v1';
const FILES = ["./", "index.html", "privacy.html", "manifest.webmanifest", "lib/three.min.js", "fonts/fonts.css", "fonts/baloo-da-2-bengali-500-normal.woff2", "fonts/baloo-da-2-bengali-700-normal.woff2", "fonts/baloo-da-2-bengali-800-normal.woff2", "fonts/baloo-da-2-latin-500-normal.woff2", "fonts/baloo-da-2-latin-700-normal.woff2", "fonts/baloo-da-2-latin-800-normal.woff2", "fonts/hind-siliguri-bengali-400-normal.woff2", "fonts/hind-siliguri-bengali-500-normal.woff2", "fonts/hind-siliguri-bengali-600-normal.woff2", "fonts/hind-siliguri-bengali-700-normal.woff2", "fonts/hind-siliguri-latin-400-normal.woff2", "fonts/hind-siliguri-latin-500-normal.woff2", "fonts/hind-siliguri-latin-600-normal.woff2", "fonts/hind-siliguri-latin-700-normal.woff2", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "icons/apple-touch-icon.png"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())) });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())) });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, {ignoreSearch:true}).then(hit => hit || fetch(e.request).then(res => { if (res.ok && new URL(e.request.url).origin === location.origin) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)) } return res }).catch(() => caches.match('index.html'))));
});
