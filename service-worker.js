const CACHE='tattva-shell-v18';
const FILES=['./','./index.html','./styles.css','./app.js','./data/ayyappa-pooja.html','./data/ayyappa-bhajans.html','./data/shiva-bhajans.html','./data/ganesh-bhajans.html','./data/subramanya-bhajans.html','./manifest.webmanifest','./assets/tattva-hero.jpeg','./assets/tattva-app-icon.png','./apple-touch-icon.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET')return;event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));return response}).catch(()=>caches.match('./index.html'))))});
