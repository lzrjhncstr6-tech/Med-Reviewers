// Med Reviewers offline helper. Version changes on every deploy (build_gh.py).
const V='mr-945eef931292', FONTS='mr-fonts', CORE=['./','manifest.webmanifest','icon-180.png','icon-512.png'];
// Locked module files: kept between versions, so an update only downloads the ones that changed.
const DATA='mr-data', PACKS=["d/040522d9b7fd9743d89db0b5.bin","d/096a0ebaaab8b0a8aaad1882.bin","d/09e8c22f77d2c6f3d3063c1c.bin","d/0b4b86cfabedd9c6ed3b77c4.bin","d/0d7225be0e7a328c04420150.bin","d/0fd442623c9d794feb1c7cf7.bin","d/12b3a405c9496ac59e4179cf.bin","d/166b74310a22a6436189874c.bin","d/31bd2256ed0f664ae1d90648.bin","d/3474472f08f843bdca4755d6.bin","d/365228f980d9e3b3fe89f4ba.bin","d/38b858023ed38dce6cc81acd.bin","d/3b6d20cf515029f82d6b7774.bin","d/3cbc99ca7aad12b588065b15.bin","d/3da9b12631055913f61572a9.bin","d/41224ae302bedebed221df74.bin","d/42fb1d7290d6a0968ff0d332.bin","d/436ec58da7982b846d1533eb.bin","d/44af640541168204fd0368dd.bin","d/464426e4255655b8f9cf2f54.bin","d/487352969cccf3b455fb05bc.bin","d/49a6df0061d9ab026fce6052.bin","d/4a46c8c3190d19637990f3ad.bin","d/4b34802472768d6da9fc527c.bin","d/5e3d5a0332b92bb4a19bba0c.bin","d/6356f0fd8c8eed554350c373.bin","d/6866069aebeb71f857a998fd.bin","d/6cad2e6115fd14427e528c1a.bin","d/6e2cd72b7365fe3a46965339.bin","d/70ff788611240371f3ca3011.bin","d/78536cfd6bf563fdf8b565f6.bin","d/78b3c7e3f65c7c180059d1af.bin","d/7b2787f45522be0e2f098940.bin","d/7b776eeeaa31cad2f3d1a583.bin","d/7c9c4cf5f52feddf2ced7d26.bin","d/81e99d4478b86459c0b97e4e.bin","d/839a8c97fd29e25330da9411.bin","d/871069eb3a62d3985c1875d6.bin","d/8831d6e68bacac54698548e5.bin","d/8e63eed7519fb2d6a9202894.bin","d/908af47d561b1c622dd1ab32.bin","d/969339bb36b70307a3292197.bin","d/992029a3e62ff87c2ba67c44.bin","d/9e8a8f9be7cd0b526d9e01d3.bin","d/9f600f7b11b70d73ddd89601.bin","d/ac87f131d350a23889b629cd.bin","d/adb31d56c6daa403e3b959e3.bin","d/b36c9156238670317055ac44.bin","d/b482090037805ceaad66779c.bin","d/bd0b1c48edb0fb39c127b39a.bin","d/c49995fc392c6c96ea00ac45.bin","d/c89dd9068a180e9992e02a2b.bin","d/cb2204765fb43ed28d5c2c25.bin","d/d0c75ee6afc849ef94aa1e2a.bin","d/d910743bfde4c523745c6754.bin","d/de2f1d91bc190be136fc88b8.bin","d/e6811297c7016dbcf039bfd3.bin","d/f207fb4a3eff025e9e128936.bin","d/f21b7d39dc685d7062b1c190.bin","d/f72e24324802b586deef0233.bin","d/f978ab2e352a5768f233f23f.bin","d/f9945da33ad01903a7b4e0f9.bin","d/fada34e8cdde6f18c6b83d32.bin","d/ff2c0d0b613d8f4ea5dbde64.bin","d/ffe459c1657e094656fc1f35.bin"];
async function packs(){const c=await caches.open(DATA),q=[];
  for(const u of PACKS)if(!await c.match(u))q.push(u);
  await Promise.all([1,2,3,4].map(async()=>{for(let u;u=q.shift();){const r=await fetch(u);if(!r.ok)throw new Error(u);await c.put(u,r)}}))}
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(V);
  await c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})));await packs();
  if(!self.registration.active)await self.skipWaiting();})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())
  if(k.startsWith('mr-')&&k!==V&&k!==FONTS&&k!==DATA)await caches.delete(k);
  const c=await caches.open(DATA),ok=new Set(PACKS.map(u=>new URL(u,location.href).href));
  for(const r of await c.keys())if(!ok.has(r.url))await c.delete(r);await self.clients.claim();})())});
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin===location.origin){
    if(r.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(V);
      const hit=await c.match('./');if(hit)return hit;
      const res=await fetch(r);if(res.ok)c.put('./',res.clone());return res;})());return}
    if(u.pathname.endsWith('/sw.js'))return;
    e.respondWith((async()=>{const hit=await caches.match(r,{ignoreSearch:true});return hit||fetch(r)})());return}
  if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){
    e.respondWith((async()=>{const c=await caches.open(FONTS);const hit=await c.match(r);
      const net=fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}).catch(()=>hit);
      return hit||net;})())}
});
