const CACHE='gympl-v12';
const FILES=[
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png',
  "./baloo-2-latin-600-normal.woff2",
  "./baloo-2-latin-800-normal.woff2",
  "./baloo-2-latin-ext-600-normal.woff2",
  "./baloo-2-latin-ext-800-normal.woff2",
  "./nunito-latin-400-normal.woff2",
  "./nunito-latin-600-normal.woff2",
  "./nunito-latin-800-normal.woff2",
  "./nunito-latin-ext-400-normal.woff2",
  "./nunito-latin-ext-600-normal.woff2",
  "./nunito-latin-ext-800-normal.woff2",
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// Network first for the page (so updates arrive), cache first for the rest
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put('./index.html',cp));return res}).catch(()=>caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(r).then(m=>m||fetch(r)));
});
