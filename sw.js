const cacheName='wx017-hmi-v3';
self.oninstall=e=>e.waitUntil(
  caches.open(cacheName).then(c=>c.addAll(['./','./index.html','./mqtt.min.js'])).then(()=>self.skipWaiting())
);
self.onactivate=e=>e.waitUntil(
  caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim())
);
self.onfetch=e=>{
  if(!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(
    fetch(e.request).then(res=>{
      if(res&&res.ok){const cp=res.clone();caches.open(cacheName).then(c=>c.put(e.request,cp)).catch(()=>{});}
      return res;
    }).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./')))
  );
};
