const PREFIX='noel-isaac-'+encodeURIComponent(self.registration.scope)+'-';
const CACHE=PREFIX+'v5-8';
const FILES=['index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
const absolute=f=>new URL(f,self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(FILES.map(f=>new Request(absolute(f),{cache:'reload'})));await self.skipWaiting();})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;
if(e.request.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(CACHE);try{const response=await fetch(e.request,{cache:'no-cache'});if(response.ok)return response;}catch(err){}return await c.match(absolute('index.html'))||Response.error();})());return;}
e.respondWith((async()=>{const c=await caches.open(CACHE);return await c.match(e.request)||fetch(e.request);})());});
