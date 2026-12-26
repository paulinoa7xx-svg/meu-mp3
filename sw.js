const C='musicas',F=['./','manifest.json','icon.png','jsmediatags.min.js'];
self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting()));
self.onactivate=e=>e.waitUntil(clients.claim());
self.onfetch=e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r).then(n=>{if(n.ok){const k=n.clone();caches.open(C).then(c=>c.put(r,k))}return n}).catch(()=>caches.match(r,{ignoreSearch:true})))};
