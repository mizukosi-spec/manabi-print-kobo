'use strict';
// Cache names are scoped to this app only, preserving other GitHub Pages apps.
const CACHE_PREFIX='manabi-print-kobo-shell-';
const CACHE=CACHE_PREFIX+'1.25.3-r1';
const ROOT=new URL(self.registration.scope);
const INDEX=new URL('index.html',ROOT).href;
const MASTER_ASSETS=['kanji-master/master.css','kanji-master/master.js',...Array.from({length:6},(_,i)=>['','b-','c-'].flatMap(v=>['a3','a4','write','key'].flatMap(k=>['pdf','webp'].map(e=>'kanji-master/g'+(i+1)+'/'+v+k+'.'+e)))).flat()];
const ASSETS=['','index.html','camera123.css','camera123-qr.js','camera123-model.js','camera123.js','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','Nunito-Regular.woff2','KleeOne-Regular.woff2','Nunito-Regular-OFL.txt','KleeOne-Regular-OFL.txt',...MASTER_ASSETS].map(p=>new URL(p,ROOT).href);
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})));await self.skipWaiting();})());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(CACHE_PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim();})());
});
self.addEventListener('fetch',event=>{
 const request=event.request;if(request.method!=='GET')return;
 const url=new URL(request.url);if(url.origin!==ROOT.origin||!url.pathname.startsWith(ROOT.pathname))return;
 if(request.mode==='navigate'&&(url.pathname===ROOT.pathname||url.pathname===new URL(INDEX).pathname)){
   event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const response=await fetch(request);if(response.ok){await cache.put(INDEX,response.clone());return response;}const saved=await cache.match(INDEX);return saved||response;}catch(e){return (await cache.match(INDEX))||Response.error();}})());return;
 }
 if(!ASSETS.includes(url.href))return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE);const saved=await cache.match(url.href);if(saved){
   const range=request.headers.get('range');
   if(range&&url.pathname.endsWith('.pdf')){
    const m=/^bytes=(\d*)-(\d*)$/.exec(range);
    if(!m)return fetch(request);
    const bytes=await saved.arrayBuffer(),size=bytes.byteLength;
    const start=m[1]?Number(m[1]):Math.max(0,size-Number(m[2]));
    const end=m[1]?(m[2]?Math.min(size-1,Number(m[2])):size-1):size-1;
    if(start>=size||end<start||(!m[1]&&!m[2]))return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
    return new Response(bytes.slice(start,end+1),{status:206,headers:{'Content-Type':'application/pdf','Accept-Ranges':'bytes','Content-Range':'bytes '+start+'-'+end+'/'+size,'Content-Length':String(end-start+1)}});
   }
   return saved;
  }const response=await fetch(request);if(response.ok&&response.status===200)await cache.put(request,response.clone());return response;})());
});
