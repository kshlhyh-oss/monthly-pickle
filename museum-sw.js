// keeps one page, museum.html, on the phone so it opens without internet
const BOX='stampit-1', PAGE=new URL('museum.html',self.location).href;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(BOX).then(c=>c.add(new Request(PAGE,{cache:'reload'}))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
async function refresh(old){
  try{const r=await fetch(PAGE,{cache:'no-cache'});if(!r.ok)return;const t=await r.clone().text();if(!t.includes('stampit'))return;
    if(old&&await old.text()!==t){await(await caches.open(BOX)).put(PAGE,r);for(const c of await self.clients.matchAll())c.postMessage('new')}}catch{}}
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.mode!=='navigate'||u.origin+u.pathname!==PAGE)return;
  e.respondWith((async()=>{const hit=await(await caches.open(BOX)).match(PAGE);if(!hit)return fetch(e.request);const copy=hit.clone();e.waitUntil(new Promise(r=>setTimeout(r,2500)).then(()=>refresh(copy)));return hit})())});
