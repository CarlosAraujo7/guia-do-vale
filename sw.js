// Rede primeiro, cache como reserva: atualiza sozinho e funciona sem internet.
const CACHE='guia-vale-v3';
const ARQ=['./','index.html','style.css','dados.js','conteudo.js','plano.js','nucleo.js','arte.js','som.js','ia.js','app.js','manifest.webmanifest','icones/icone-192.png'];
const FONTES=['https://fonts.googleapis.com','https://fonts.gstatic.com'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARQ.map(a=>new Request(a,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const o=new URL(e.request.url).origin, fonte=FONTES.includes(o);
  if(e.request.method!=='GET'||(o!==location.origin&&!fonte))return;
  const rede=()=>fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(CACHE).then(x=>x.put(e.request,c)))}return r});
  e.respondWith(fonte?caches.match(e.request).then(r=>r||rede()):rede().catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
