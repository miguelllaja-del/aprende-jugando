// Guarda la app en la tableta para que funcione sin internet.
// Con internet siempre baja la versión nueva; sin internet usa la guardada.
const VERSION = 'aprende-v1';
const FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png',
  ...['inicio', 'fiesta', 'cara1', 'cara2', 'tile-salta', 'tile-animales', 'tile-casa',
      'rz-juntos', 'rz-pajarito', 'rz-ardilla', 'rz-casita', 'rz-abrazo',
      'rz-casa-jugando', 'rz-torre', 'rz-torre-cae', 'rz-bosque', 'rz-conejo', 'rz-idea',
      'rz-trayendo', 'rz-fiesta', 'rz-baile', 'rz-baile-final', 'rz-atardecer'].map(n => `./img/${n}.jpg`),
  './img/q15-dino.png', './img/q15-gato.png',
  ...['gato', 'perro', 'pato', 'vaca', 'oveja', 'pollito'].map(n => `./snd/${n}.wav`)];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = e.request.url;
  if (!url.startsWith(self.location.origin) && !url.includes('fonts.g')) return;
  // Primero internet (y guarda copia); si no hay conexión, la copia guardada.
  e.respondWith(
    fetch(e.request).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
      return res;
    }).catch(() => caches.match(e.request).then(hit => hit || caches.match('./index.html')))
  );
});
