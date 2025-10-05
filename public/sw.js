const CACHE = 'spotify-clone-v1';
const ASSETS = [
'/',
'/index.html',
'/style.css',
'/app.js',
'/assets/icons/logo.png'
];


self.addEventListener('install', (ev)=>{
ev.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)));
self.skipWaiting();
});


self.addEventListener('activate', (ev)=>{
ev.waitUntil(self.clients.claim());
});


self.addEventListener('fetch', (ev)=>{
const url = new URL(ev.request.url);
// simple cache-first for assets, network-first for API/html
if (ASSETS.includes(url.pathname) || url.pathname.startsWith('/assets')){
ev.respondWith(caches.match(ev.request).then(r => r || fetch(ev.request)));
return;
}
ev.respondWith(fetch(ev.request).catch(()=>caches.match('/index.html')));
});