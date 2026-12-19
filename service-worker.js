const CACHE='tattva-shell-v104';
const PANCHANGA_ENGINE_URL='https://cdn.jsdelivr.net/npm/panchang-ts@5.4.0/+esm';
const FILES=['./','./index.html','./styles.css','./app.js','./scriptures.js','./data/ayyappa-pooja.html','./data/daily-mantras.html','./data/ayyappa-bhajans.html','./data/shiva-bhajans.html','./data/ganesh-bhajans.html','./data/subramanya-bhajans.html','./data/ammavari-bhajans.html','./data/ammavari-bhajans.html','./data/festivals-2026-27.json','./manifest.webmanifest','./assets/tattva-hero.jpeg','./assets/tattva-app-icon.png','./assets/yoga/tadasana.svg','./assets/yoga/vrikshasana.svg','./assets/yoga/cat-cow.svg','./assets/yoga/balasana.svg','./assets/yoga/setu-bandhasana.svg','./assets/yoga/shavasana.svg','./assets/yoga/setu-bandhasana-photo.jpg','./assets/yoga/bhujangasana-photo.jpg','./assets/yoga/surya-namaskara-sequence.svg','./apple-touch-icon.png'];

self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    await cache.addAll(FILES);
    try {
      const engineResponse=await fetch(PANCHANGA_ENGINE_URL,{mode:'cors'});
      if(engineResponse.ok)await cache.put(PANCHANGA_ENGINE_URL,engineResponse.clone());
    } catch (_) {}
    await self.skipWaiting();
  })());
});

self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(key=>key.startsWith('tattva-shell-')&&key!==CACHE).map(key=>caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  if(url.origin==='https://cdn.jsdelivr.net'&&url.pathname.startsWith('/npm/')){
    event.respondWith((async()=>{
      const cache=await caches.open(CACHE);
      const cached=await cache.match(request);
      if(cached)return cached;
      try{
        const response=await fetch(request);
        if(response.ok)await cache.put(request,response.clone());
        return response;
      }catch(_){return Response.error();}
    })());
    return;
  }
  if(url.origin!==self.location.origin)return;

  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);

    if(request.mode==='navigate'){
      try{
        const response=await fetch(request);
        if(response.ok)await cache.put('./index.html',response.clone());
        return response;
      }catch(_){
        return await cache.match('./index.html')||Response.error();
      }
    }

    const cached=await cache.match(request);
    if(cached)return cached;

    try{
      const response=await fetch(request);
      if(response.ok)await cache.put(request,response.clone());
      return response;
    }catch(_){
      return Response.error();
    }
  })());
});
