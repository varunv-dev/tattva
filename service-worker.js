const CACHE='tattva-shell-v151';
const PANCHANGA_ENGINE_URL='https://cdn.jsdelivr.net/npm/panchang-ts@5.4.0/+esm';

// These files are required for the app shell to start. If one is unavailable,
// installation fails safely and the currently active worker remains in control.
const CORE_FILES=[
  './index.html',
  './styles.css?v=20261223-11',
  './language.js?v=20261222-7',
  './app.js?v=20261223-11',
  './manifest.webmanifest'
];

// Content and media are optional during installation. Cache each independently
// so one missing or temporarily unavailable file cannot block the new worker.
const OPTIONAL_FILES=[
  './scriptures.js?v=20261222-12',
  './data/bhajans/ayyappa.js',
  './data/bhajans/shiva.js',
  './data/bhajans/ganesh.js',
  './data/bhajans/subramanya.js',
  './data/bhajans/ammavari.js',
  './data/bhajans/rama.js',
  './data/ayyappa-pooja.html',
  './data/daily-mantras.html',
  './data/festivals-2026-27.json',
  './assets/tattva-hero.jpeg',
  './assets/tattva-app-icon.png',
  './assets/yoga/tadasana.svg',
  './assets/yoga/vrikshasana.svg',
  './assets/yoga/cat-cow.svg',
  './assets/yoga/balasana.svg',
  './assets/yoga/setu-bandhasana.svg',
  './assets/yoga/shavasana.svg',
  './assets/yoga/setu-bandhasana-photo.jpg',
  './assets/yoga/bhujangasana-photo.jpg',
  './assets/yoga/surya-namaskara-sequence.svg',
  './apple-touch-icon.png'
];

self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);

    // The app shell is mandatory; fetch it independently of the browser HTTP cache.
    await Promise.all(CORE_FILES.map(async path=>{
      const response=await fetch(new Request(path,{cache:'reload'}));
      if(!response.ok)throw new Error('Required app shell file unavailable: '+path);
      await cache.put(path,response);
    }));

    // Optional content must never make installation fail as a group.
    await Promise.all(OPTIONAL_FILES.map(async path=>{
      try{
        const response=await fetch(new Request(path,{cache:'reload'}));
        if(response.ok)await cache.put(path,response);
      }catch(_){}
    }));

    // This dependency is pinned to a version; retain a cached copy for offline use.
    try{
      const engineResponse=await fetch(PANCHANGA_ENGINE_URL,{mode:'cors'});
      if(engineResponse.ok)await cache.put(PANCHANGA_ENGINE_URL,engineResponse.clone());
    }catch(_){}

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

  // This dependency is version-pinned, so cache-first is safe and supports offline use.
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

  // Network-first for every same-origin app resource. This includes changing
  // JavaScript modules, JSON and HTML, not just the app shell.
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const isNavigation=request.mode==='navigate';

    try{
      // Bypass the browser's HTTP cache so an online visit revalidates deployed files.
      const freshRequest=new Request(request,{cache:'no-cache'});
      const response=await fetch(freshRequest);

      if(response.ok){
        if(isNavigation)await cache.put('./index.html',response.clone());
        else await cache.put(request,response.clone());
        return response;
      }

      // Use the offline copy for server errors as well as network failures.
      if(isNavigation)return await cache.match('./index.html')||response;
      return await cache.match(request)||response;
    }catch(_){
      if(isNavigation)return await cache.match('./index.html')||Response.error();
      return await cache.match(request)||Response.error();
    }
  })());
});
