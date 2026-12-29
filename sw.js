const CACHE = 'treino-f000833f6a'
const ARQUIVOS = ["./","./assets/index-D55qamt3.js","./assets/index-Cocu8fh2.css","./icone-180.png","./icone-192.png","./icone-512.png","./manifest.webmanifest"]
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARQUIVOS.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()))
})
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((k) => k.startsWith('treino-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()))
})
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return
  e.respondWith(
    caches.match(e.request.mode === 'navigate' ? './' : e.request, { cacheName: CACHE }).then((r) => r || fetch(e.request)),
  )
})
