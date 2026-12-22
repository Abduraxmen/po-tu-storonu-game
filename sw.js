// игра без сети: сначала пробуем свежую версию, без сети берём сохранённую
const C='pts-2',ART='room joke clock mirror page nursery window blot station two her note knock hat apple train vera'.split(' ').map(n=>'art/'+n+'.webp'),FILES=['./','index.html','manifest.webmanifest','icons/180.png','icons/192.png','icons/512.png'];
async function fonts(c){const h=await (await c.match('./')).text();for(const m of h.matchAll(/href="(https:\/\/fonts\.googleapis\.com[^"]+)"/g)){const u=m[1].replace(/&amp;/g,'&'),r=await fetch(u,{mode:'cors'});await c.put(u,r.clone());for(const q of(await r.text()).matchAll(/url\((https:[^)]+)\)/g))await c.add(q[1]).catch(()=>{})}}
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{await c.addAll(FILES);await fonts(c).catch(()=>{});await Promise.all(ART.map(u=>c.add(u).catch(()=>{})));return self.skipWaiting()})));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('pts-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const own=new URL(r.url).origin===location.origin;
 e.respondWith((async()=>{const c=await caches.open(C);if(!own){const h=await c.match(r.url);return h||fetch(r)}
  try{const n=await Promise.race([fetch(r),new Promise((_,j)=>setTimeout(()=>j(Error('slow')),4000))]);if(n.ok)c.put(r,n.clone());return n}catch{return(await c.match(r,{ignoreSearch:true}))||(r.mode==='navigate'?c.match('./'):Response.error())}})())});
