const C='edificio-v1',A=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "img/01.webp", "img/02.webp", "img/03.webp", "img/04.webp", "img/05.webp", "img/06.webp", "img/07.webp", "img/08.webp", "img/09.webp", "img/10.webp", "img/11.webp"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n))))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
