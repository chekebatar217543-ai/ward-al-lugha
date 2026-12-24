const C="wird-v1",LIB="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js";
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["./","manifest.json","icon.png",LIB])).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!="GET")return;
const lib=r.url==LIB||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname),own=u.origin==location.origin;if(!lib&&!own)return;
const save=res=>{if(res.ok||res.type=="opaque"){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy))}return res};
e.respondWith(lib?caches.match(r).then(m=>m||fetch(r).then(save)):fetch(r).then(save).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||Response.error())))});
