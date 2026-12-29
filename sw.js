const N='cafe-da-esquina-2',BASE=new URL('./',self.location).href,ARQ=['./','config.js','manifest.webmanifest','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(ARQ)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(L=>Promise.all(L.filter(k=>k.startsWith('cafe-da-esquina-')&&k!==N).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET'||!u.href.startsWith(BASE)||/\/(auth|rest)\/|versao\.txt$/.test(u.pathname))return;
 const chave=u.origin+u.pathname;
 e.respondWith((async()=>{
  const c=await caches.open(N);
  try{
   const r=await fetch(chave,{cache:'no-cache',signal:AbortSignal.timeout(6000)});if(r.ok)e.waitUntil(c.put(chave,r.clone()));return r
  }catch(x){const g=await c.match(chave);if(g)return g;throw x}
 })())});
