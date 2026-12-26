// Работа без интернета. Дневник лежит в localStorage (ключ pit-kalk-1), кэш его не трогает.
// Номер версии подставляет build.py: при каждом изменении он обязан вырасти.
const CACHE='pit-kalk-1.12.1';
const FILES=['./','index.html','pwa.js','manifest.webmanifest','fonts/nunito-cyrillic.woff2','fonts/nunito-latin.woff2','img/girl.webp','img/boy.webp','img/girl-head.webp','img/boy-head.webp','img/girl-joy.webp','img/boy-joy.webp','img/girl-joy-head.webp','img/boy-joy-head.webp','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('pit-kalk-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Сначала сеть, чтобы новые формулы приходили сразу. Нет ответа 4 секунды или нет сети: берём сохранённое.
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 const old=()=>caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true}));
 const net=fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok){const c=await caches.open(CACHE);await c.put(e.request,r.clone())}return r});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith((async()=>{if(/\/(img|fonts|icons)\//.test(e.request.url)){const o=await old();if(o)return o}
  const slow=new Promise(r=>setTimeout(r,4000));
  const r=await Promise.race([net.catch(()=>null),slow]);if(r&&r.ok)return r;return(await old())||net})());
});
