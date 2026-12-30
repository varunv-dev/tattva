const CACHE='tattva-shell-v243';
const PANCHANGA_ENGINE_URL='https://cdn.jsdelivr.net/npm/panchang-ts@5.4.0/+esm';

// These files are required for the app shell to start. If one is unavailable,
// installation fails safely and the currently active worker remains in control.
const CORE_FILES=[
  './index.html',
  './styles.css?v=20261229-8',
  './icons.js?v=20261229-5','./language.js?v=20261222-7',
  './data/scriptures/shared-passages.js?v=20261224-1',
  './data/scriptures/loader.js?v=20261224-1',
  './temple-data.js?v=20261225-4',
  './temple-projects.js?v=20261230-1',
  './app.js?v=20261230-1',
  './manifest.webmanifest'
];

// Content and media are optional during installation. Cache each independently
// so one missing or temporarily unavailable file cannot block the new worker.
const OPTIONAL_FILES=[
  './data/scriptures/index.json',
  './data/scriptures/library-reference.json',
  './data/temple-projects/registry.json',
  './data/temple-projects/sabarimala/manifest.json',
  './data/temple-projects/sabarimala/content/te/overview.json',
  './data/temple-projects/sabarimala/content/te/introduction.json',
  './data/temple-projects/sabarimala/content/te/ayyappa-charitra.json',
  './data/temple-projects/sabarimala/content/te/sthala-purana.json',
  './data/temple-projects/sabarimala/content/te/historical-research.json',
  './data/temple-projects/sabarimala/content/te/sacred-geography.json',
  './data/temple-projects/sabarimala/content/te/temple-architecture.json',
  './data/temple-projects/sabarimala/content/te/pathinettampadi.json',
  './data/temple-projects/sabarimala/content/te/pilgrimage-and-vratham.json',
  './data/temple-projects/sabarimala/content/te/festivals-and-observances.json',
  './data/temple-projects/sabarimala/content/te/associated-deities.json',
  './data/temple-projects/sabarimala/content/te/spiritual-philosophy.json',
  './data/temple-projects/sabarimala/content/te/scriptures-and-literature.json',
  './data/temple-projects/sabarimala/content/te/mantras-stotras-bhajans.json',
  './data/temple-projects/sabarimala/content/te/evidence-and-research.json',
  './data/temple-projects/sabarimala/content/en/overview.json',
  './data/temple-projects/sabarimala/content/en/introduction.json',
  './data/temple-projects/sabarimala/content/en/ayyappa-charitra.json',
  './data/temple-projects/sabarimala/content/en/sthala-purana.json',
  './data/temple-projects/sabarimala/content/en/historical-research.json',
  './data/temple-projects/sabarimala/content/en/sacred-geography.json',
  './data/temple-projects/sabarimala/content/en/temple-architecture.json',
  './data/temple-projects/sabarimala/content/en/pathinettampadi.json',
  './data/temple-projects/sabarimala/content/en/pilgrimage-and-vratham.json',
  './data/temple-projects/sabarimala/content/en/festivals-and-observances.json',
  './data/temple-projects/sabarimala/content/en/associated-deities.json',
  './data/temple-projects/sabarimala/content/en/spiritual-philosophy.json',
  './data/temple-projects/sabarimala/content/en/scriptures-and-literature.json',
  './data/temple-projects/sabarimala/content/en/mantras-stotras-bhajans.json',
  './data/temple-projects/sabarimala/content/en/evidence-and-research.json',
  './data/bhajans/ayyappa.js',
  './data/bhajans/shiva.js',
  './data/bhajans/ganesh.js',
  './data/bhajans/subramanya.js',
  './data/bhajans/ammavari.js',
  './data/bhajans/rama.js',
  './data/bhajans/venkanna.js',
  './data/ayyappa-pooja-index.json',
  './data/mantras/index.json',
  './data/mantras/ganesha-ashtottara.html',
  './data/mantras/subrahmanya-ashtottara.html',
  './data/mantras/ayyappa-ashtottara.html',
  './data/pooja-sections/achamanam.html',
  './data/pooja-sections/sankalpam.html',
  './data/pooja-sections/vinayaka-anga.html',
  './data/pooja-sections/vinayaka-ashtottara.html',
  './data/pooja-sections/subrahmanya-anga.html',
  './data/pooja-sections/subrahmanya-ashtottara.html',
  './data/pooja-sections/ayyappa-anga.html',
  './data/pooja-sections/ayyappa-ashtottara.html',
  './data/pooja-sections/sharanu.html',
  './data/pooja-sections/shasta-stuti.html',
  './data/pooja-sections/harathi.html',
  './data/pooja-sections/mantrapushpam.html',
  './data/pooja-sections/pradakshina.html',
  './data/pooja-sections/kshamapana.html',
  './data/pooja-sections/pavalimpu-seva.html',
  './data/daily-mantras/daily.html',
  './data/daily-mantras/gayatri.html',
  './data/daily-mantras/hanuman.html',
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
  './apple-touch-icon.png',
  './assets/ios-startup-1206x2622-light.svg',
  './assets/ios-startup-1206x2622-dark.svg'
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

  // Versioned devotional data is served cache-first after optional pre-cache or first successful access.
  const isStaticContent=url.pathname.endsWith('/data/ayyappa-pooja-index.json')||url.pathname.includes('/data/pooja-sections/')||url.pathname.includes('/data/mantras/')||url.pathname.includes('/data/daily-mantras/')||url.pathname.includes('/data/scriptures/')||url.pathname.includes('/data/temple-projects/');
  if(isStaticContent){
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

  // Network-first for changing same-origin app resources, with cache fallback.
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
