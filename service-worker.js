const C='knm-v6',F=['./','index.html','style.css','game.js','ui.js','extra.js','progres.js','manifest.json','assets/icon-192.png','assets/icon-512.png','assets/kirana-mascot.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('knm-')&&n!==C).map(n=>caches.delete(n))))));
