const A='bisiklet-2',D=['./','./index.html','./ayarlar.js','./manifest.json','./simge.svg','./simge-192.png'];
addEventListener('install',e=>e.waitUntil(caches.open(A).then(c=>c.addAll(D)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=A&&x.startsWith('bisiklet-')).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(A).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});