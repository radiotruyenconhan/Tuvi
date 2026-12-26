const KHO='tuvi-app-687fed7ca703',TEP=['./','manifest.webmanifest','bieu-tuong-180.png','bieu-tuong-192.png','bieu-tuong-512.png']
addEventListener('install',e=>e.waitUntil(caches.open(KHO).then(k=>k.addAll(TEP.map(t=>new Request(t,{cache:'reload'})))).then(()=>skipWaiting())))
addEventListener('activate',e=>e.waitUntil(caches.keys().then(ds=>Promise.all(ds.filter(k=>k.startsWith('tuvi-app-')&&k!==KHO).map(k=>caches.delete(k)))).then(()=>clients.claim())))
addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return
 e.respondWith(caches.open(KHO).then(async k=>await k.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})??fetch(e.request)))
})
