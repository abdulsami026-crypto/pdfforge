const CACHE_PREFIX='pdfforge-offline-';
const CACHE=CACHE_PREFIX+'20261226-1';
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const response=await fetch('./precache.json',{cache:'no-store'});
 if(!response.ok) throw new Error('Offline manifest unavailable');
 const assets=await response.json();
 const cache=await caches.open(CACHE);
 await cache.addAll([...assets,'./precache.json']);
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys()) if(key.startsWith(CACHE_PREFIX)&&key!==CACHE) await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=='GET'||!url.href.startsWith(self.registration.scope))return;
 event.respondWith((async()=>{
 const cache=await caches.open(CACHE);
 const hit=await cache.match(event.request);
 return hit||fetch(event.request);
 })());
});
