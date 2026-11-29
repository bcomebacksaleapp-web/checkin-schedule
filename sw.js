const V='checkin-v23';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  // API สภาพอากาศ/ที่อยู่/แผนที่ ไม่ cache ที่นี่ (แอปมี cache ของตัวเองแล้ว)
  const same=u.origin===location.origin, lib=u.hostname==='cdn.jsdelivr.net';
  if(!same&&!lib)return;
  // network-first: ได้เวอร์ชันใหม่ทันทีเมื่อออนไลน์ ออฟไลน์ค่อยใช้ cache
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request)));
});
