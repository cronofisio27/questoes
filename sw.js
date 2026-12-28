/* Guarda só o necessário para abrir sem internet. Imagens e PDFs não ficam no aparelho. */
const V='questoes-d95aea70ba',L=["./", "questoes.json", "provas.json", "nuvem.js", "fonte-500.woff2", "fonte-700.woff2", "icone.png", "manifest.json"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(L.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('questoes-')&&n!=V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||u.origin!=location.origin)return;
 if(u.pathname.endsWith('.webp')){e.respondWith(fetch(r.url,{cache:'no-store'}));return}
 e.respondWith(caches.open(V).then(c=>c.match(r.mode=='navigate'?'./':r,{ignoreSearch:true})).then(x=>x||fetch(r)))});
