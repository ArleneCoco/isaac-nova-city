const PREFIX='noel-isaac-'+encodeURIComponent(self.registration.scope)+'-';
const CACHE=PREFIX+'v7-2-elite-signature';
const FILES=['index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-v59-192.png','icon-v59-512.png','isaac-images-1.js','isaac-images-2.js'];
const absolute=f=>new URL(f,self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);try{await c.addAll(FILES.map(f=>new Request(absolute(f),{cache:'reload'})));}catch(err){await caches.delete(CACHE);throw err;}await self.skipWaiting();})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),scope=new URL(self.registration.scope);if(e.request.method!=='GET'||u.origin!==scope.origin||!u.href.startsWith(scope.href))return;
const isIndex=u.pathname===scope.pathname||u.pathname===new URL('index.html',scope).pathname;
if(e.request.mode==='navigate'&&isIndex){e.respondWith((async()=>{const c=await caches.open(CACHE);return await c.match(absolute('index.html'))||fetch(e.request);})());return;}
const known=FILES.find(f=>new URL(f,scope).pathname===u.pathname);if(known)e.respondWith((async()=>{const c=await caches.open(CACHE);return await c.match(absolute(known))||fetch(e.request);})());});
