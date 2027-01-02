// Cache only the versioned, public app files. Never persist a navigation,
// private response, search URL, session, form, editor call or uploaded media.
const app={"build":"kv-jan02-f8d1ee4fa518","files":["/assets/client-BQRUZOWM.css","/assets/client-f8d1ee4fa518.js","/assets/chunks/chunk-H2OIG4A3.js","/assets/chunks/chunk-XQCKKP57.js","/assets/chunks/chunk-NM6J3ND7.js","/assets/chunks/chunk-SC73H2H5.js","/assets/chunks/tools-f8d1ee4fa518.js","/favicon.svg"],"css":"/assets/client-BQRUZOWM.css","js":"/assets/client-f8d1ee4fa518.js"};
const prefix='tn-static-v1-';
const key=prefix+app.build;
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const cache=await caches.open(key);
  await cache.addAll(app.files.map(path=>new Request(path,{credentials:'omit',cache:'force-cache',redirect:'error'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const names=await caches.keys();
  await Promise.all(names.filter(n=>n.startsWith(prefix)&&n!==key).map(n=>caches.delete(n)));
  if(self.registration.navigationPreload)await self.registration.navigationPreload.enable().catch(()=>{});
  await self.clients.claim();
})()));
const pause=ms=>new Promise(done=>setTimeout(done,ms));
async function asset(req){
  try{
    const cached=await caches.match(req.url,{cacheName:key,ignoreVary:true});
    if(cached)return cached;
  }catch{}
  return fetch(req);
}
function fallback(admin){
  const meta=JSON.stringify({path:'',offline:true,build:app.build});
  const shell=admin?
   '<main><h1>Connection interrupted</h1><p>Reconnect and try opening the admin panel again. A live connection is required to sign in.</p><p>If the problem continues, try a different network or browser.</p><a href="/admin">Try again</a></main>':
   '<div role="status" style="padding:12px;background:#fff1ce;color:#33270c;text-align:center">Showing a saved public copy. Some information may be out of date. <button onclick="location.reload()" style="text-decoration:underline">Try again</button></div><div id="app"></div><script type="application/json" id="snapshot">'+meta+'</script><script type="module" src="'+app.js+'"></script>';
  return new Response('<!doctype html><html lang="en"><meta charset="utf-8"><title>Toolnest · Connection interrupted</title><meta name="viewport" content="width=device-width,initial-scale=1">'+(admin?'<style>body{max-width:32rem;margin:12vh auto;padding:24px;font:17px/1.6 system-ui;color:#191a20}a{background:#ff681e;color:#191a20;padding:10px 20px;display:inline-block;border-radius:10px}</style>':'<link rel="stylesheet" href="'+app.css+'">')+'<body>'+shell+'</body></html>',{status:503,headers:{'Content-Type':'text/html;charset=utf-8','Cache-Control':'private, no-store','X-Robots-Tag':'noindex','X-Frame-Options':'DENY','Content-Security-Policy':"frame-ancestors 'none'; base-uri 'none'; object-src 'none'"}});
}
async function navigate(e,admin){
  let response;
  try{
    response=await e.preloadResponse || await fetch(e.request);
  }catch{
    // One jittered retry for an interrupted GET. Never replay submissions,
    // login attempts or explicit HTTP errors, especially rate limits.
    if(self.navigator.onLine!==false&&!e.request.signal.aborted){
      await pause(350+Math.random()*450);
      try{response=await fetch(e.request)}catch{}
    }
  }
  if(!response||(!admin&&[500,502,503,504,520,521,522,523,524].includes(response.status)))return fallback(admin);
  return response;
}
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin!==self.location.origin)return;
  const p=u.pathname;
  if(!u.search&&app.files.includes(p)&&r.mode!=='navigate'&&!r.headers.has('range')){
    e.respondWith(asset(r));return;
  }
  if(r.mode!=='navigate')return;
  const admin=/^\/admin\/?$/.test(p);
  if(admin||/^\/(?:$|(?:software|guides|blog|tools|collection)(?:\/[a-z0-9-]+)?\/?$|(?:contact|about|terms|privacy|search|saved)\/?$)/.test(p)){
    e.respondWith(navigate(e,admin));
  }
});
