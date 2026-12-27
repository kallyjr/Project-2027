const CACHE='kalmeijer-os-v1201-20261227';
const FILES=['./','index.html','manifest.json','apple-touch-icon.png','icon-192.png','icon-512.png','favicon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('kalmeijer-os-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const req=e.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
 if(req.mode==='navigate'){
  e.respondWith(fetch(req,{cache:'no-store'}).then(async r=>{if(r.ok){const c=await caches.open(CACHE);await c.put(req,r.clone())}return r}).catch(async()=>await caches.match(req)||await caches.match(new URL('index.html',self.registration.scope).href)||Response.error()));
 }else if(FILES.some(f=>new URL(f,self.registration.scope).pathname===url.pathname)){
  e.respondWith(fetch(req).then(async r=>{if(r.ok){const c=await caches.open(CACHE);await c.put(req,r.clone())}return r}).catch(async()=>await caches.match(req)||Response.error()));
 }
});
