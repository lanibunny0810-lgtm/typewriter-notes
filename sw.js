/* Offline support. Bump VERSION whenever any file changes. */
const VERSION='typewriter-4';
const FILES=['./','manifest.webmanifest','cutive-mono-latin-400-normal.woff2','special-elite-latin-400-normal.woff2','sniglet-latin-400-normal.woff2','sniglet-latin-800-normal.woff2','courier-prime-latin-400-normal.woff2','bunny-192.png','bunny-512.png','bunny-touch.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('typewriter-')&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(registration.scope))return;
  if(e.request.mode==='navigate')e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();e.waitUntil(caches.open(VERSION).then(c=>c.put('./',copy)))}return r}).catch(()=>caches.match('./')));
  else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
