const C='knm-v1',F=['./','index.html','style.css','game.js','ui.js','manifest.json','assets/icon-192.png','assets/icon-512.png','assets/kirana-mascot.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
