'use strict';
// Serves the saved copy when it is there. The page (offline.js) does the saving.
// Other sites share this address, so only this one store is ever touched.
const DATA='fiqhenc-data';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const late=(p,ms)=>new Promise((y,n)=>{setTimeout(n,ms);p.then(y,n)});
self.addEventListener('fetch',e=>{
 const q=e.request,u=new URL(q.url);if(q.method!=='GET'||!q.url.startsWith(self.registration.scope)||u.searchParams.has('h'))return;
 e.respondWith((async()=>{
  const c=await caches.open(DATA),plain=u.origin+u.pathname;
  if(q.mode==='navigate'){
   const old=await c.match(self.registration.scope);if(!old)return fetch(q);
   try{const r=await late(fetch(q),4000);return r.ok?r:old}catch(x){return old}
  }
  if(plain.endsWith('/offline-files.json')){try{return await fetch(q)}catch(x){const m=await c.match(plain);if(m)return m;throw x}}
  // data and lexicon files: the saved copy first. Page code: the network first, so updates arrive
  const code=!/\/(data|lex|fonts|icons)\//.test(u.pathname);
  if(code){try{const r=await late(fetch(q),5000);if(r.ok)return r}catch(x){}}
  return await c.match(plain)||fetch(q);
 })());
});
