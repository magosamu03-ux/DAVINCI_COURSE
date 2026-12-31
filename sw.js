// Offline copy of the course. The network is tried first, so updates appear as soon as there is a connection.
const CACHE='davinci-course';
const FILES=['./', 'index.html', 'manifest.webmanifest', 'css/style.css', 'js/app.js', 'js/boot.js', 'js/engine.js', 'js/i18n.js', 'js/it.js', 'js/lab.js', 'js/month1.js', 'js/month2.js', 'js/month3.js', 'js/pdfs.js', 'js/plan.js', 'js/review.js', 'js/week01-extras.js', 'js/week01.js', 'js/week02.js', 'js/week03.js', 'js/week04.js', 'js/week05.js', 'js/week06.js', 'js/week07.js', 'js/week08.js', 'js/week09.js', 'js/week10.js', 'js/week11.js', 'js/week12.js', 'js/week13.js', 'js/week31.js', 'icons/icon-192.png', 'icons/icon-512-maskable.png', 'icons/icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,copy)))}return r})
  .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
