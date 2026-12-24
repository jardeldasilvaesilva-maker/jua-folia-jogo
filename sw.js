const CACHE = 'juafolia-jogo-6';
const ASSETS = ["./", "index.html", "assets/manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "version.json", "assets/ojua.jpg", "assets/pais.jpg", "assets/sobrado.jpg", "assets/rosa.jpg", "assets/brancoazul.jpg", "assets/muro.jpg", "assets/asfalto.jpg", "assets/copa.jpg", "assets/tronco.jpg", "assets/calcada.jpg", "assets/CREDITOS.txt", "assets/models/arvore.glb", "assets/models/arvore2.glb", "assets/models/aviao.glb", "assets/models/aviao2.glb", "assets/models/barco.glb", "assets/models/bicicleta.glb", "assets/models/carro-esporte.glb", "assets/models/carro.glb", "assets/models/helicoptero.glb", "assets/models/jetski.glb", "assets/models/lancha.glb", "assets/models/moto.glb", "assets/models/navio.glb", "assets/models/palmeira.glb", "assets/models/personagem-f.glb", "assets/models/personagem.glb", "assets/models/suv.glb", "assets/pbr/asfalto-cor.jpg", "assets/pbr/asfalto-normal.jpg", "assets/pbr/asfalto-rough.jpg", "assets/pbr/ceu.jpg", "assets/pbr/concreto-cor.jpg", "assets/pbr/concreto-normal.jpg", "assets/pbr/grama-cor.jpg", "assets/pbr/parede-cor.jpg", "assets/pbr/parede-normal.jpg"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone();
    caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
    return r;
  }).catch(() => caches.match(e.request)));
});
