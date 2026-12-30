const N='cafe-da-esquina-3',BASE=new URL('./',self.location).href,ARQ=['./','config.js','manifest.webmanifest','icone-192.png','icone-512.png','selo-96.png'];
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
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}e.waitUntil(self.registration.showNotification(String(d.t||'Café da Esquina').slice(0,60),{body:String(d.c||'Tem novidade no seu café.').slice(0,140),icon:'icone-192.png',badge:'selo-96.png',tag:'cafe-'+(d.k||0),lang:'pt-BR',data:{k:+d.k||0}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const k=e.notification.data?.k||0;e.waitUntil((async()=>{
 const L=await self.clients.matchAll({type:'window',includeUncontrolled:true}),j=L.find(x=>x.url.startsWith(BASE));if(j){j.postMessage({abre:k});try{return await j.focus()}catch{}}return self.clients.openWindow('./#a'+k)})())});
