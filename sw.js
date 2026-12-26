'use strict';
// Cache names are scoped to this app only, preserving other GitHub Pages apps.
const CACHE_PREFIX='manabi-print-kobo-shell-';
const CACHE=CACHE_PREFIX+'1.17.6.1';
const ROOT=new URL(self.registration.scope);
const INDEX=new URL('index.html',ROOT).href;
const ASSETS=['','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','Nunito-Regular.woff2','KleeOne-Regular.woff2','Nunito-Regular-OFL.txt','KleeOne-Regular-OFL.txt'].map(p=>new URL(p,ROOT).href);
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
 event.respondWith((async()=>{const cache=await caches.open(CACHE);const saved=await cache.match(request);if(saved)return saved;const response=await fetch(request);if(response.ok)await cache.put(request,response.clone());return response;})());
});
