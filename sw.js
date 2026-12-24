const C="hvn-v19",F=["./","index.html","manifest.webmanifest","icon-v19-192.png","icon-v19-512.png","dict/hanoi.txt","dict/vi-en.txt"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;const u=new URL(e.request.url),same=u.origin===location.origin,fresh=same&&!u.pathname.includes("/audio/");if(!same)return;
e.respondWith((fresh?fetch(e.request.url,{cache:"no-cache"}):fetch(e.request)).then(r=>{if(r.ok&&same){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("index.html"))))});
