// Offline cache. Host next to quit-and-cut.html. Bump V when you update the app.
const V='qc-v2';
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.add('./quit-and-cut.html')));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('qc-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!new URL(e.request.url).pathname.endsWith('/quit-and-cut.html'))return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
