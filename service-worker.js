const CACHE='elms-production-v3';
const ASSETS=['./','./index.html','./style.css','./theme.css','./responsive.css','./animations.css','./config.js','./utils.js','./api.js','./router.js','./app.js','./dashboard.js','./students.js','./seats.js','./attendance.js','./payments.js','./reports.js','./settings.js','./notifications.js','./backup.js','./manifest.json','./icon.svg'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET')return;event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));return response;})));});
