const C="cq-v14",F=["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png","./logo.png","./qr.png","./banner-login.jpg","./banner-home.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>c.add(new Request(u,{cache:"reload"})).catch(()=>{})))));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  const r=e.request; if(r.method!=="GET")return;
  const u=new URL(r.url);
  if(u.hostname==="www.gstatic.com"&&u.pathname.startsWith("/firebasejs/")){
    e.respondWith(caches.open(C).then(c=>c.match(r).then(m=>m||fetch(r).then(x=>{c.put(r,x.clone());return x}))));
    return;
  }
  if(u.origin!==location.origin)return;
  e.respondWith(caches.open(C).then(c=>c.match(r).then(m=>{
    const n=fetch(r).then(x=>{c.put(r,x.clone());return x}).catch(()=>m);
    return m||n;
  })));
});
