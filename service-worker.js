const CACHE_NAME='gta6-ultimate-guide-v12';
const APP_SHELL=["./","./index.html","./vehicle-database.html","./starfish-island.html","./standout-sets.html","./garage-codes.html","./scoop-container-hunter.html","./vehicle-ownership-guide.html","./scoop-container-hunter.html","./garage-codes.html","./secret-vehicle-hunter.html","./easter-egg-hunter.html","./guide-planner.html","./story-tracker.html","./completion-tracker.html","./evidence-guide.html","./offline.html","./favicon.svg","./manifest.webmanifest","./vehicles/gold-rush-tempesta.html","./vehicles/andrew-node-thrax.html","./vehicles/charred-toros.html","./vehicles/black-moth-kamacho.html","./vehicles/cultist-nightblade.html","./standout-hunt-planner.html","./vehicles/bourbon-windsor.html","./vehicles/driveshaft-gauntlet.html","./vehicles/penumbra-ff-eclipse.html","./vehicles/black-widow-emerus.html","./vehicles/purple-drank-emerus.html","./vehicles/gold-rope-infernus.html","./vehicles/firebug-dominator.html","./vehicles/royal-ruby-emerus.html","./vehicles/dantes-vitello.html","./vehicles/starfish-island-mansion-garage.html","./vehicles/dragon-gate-furia.html","./vehicles/class-act-comet.html","./vehicles/tsunami-zorrusso.html","./vehicles/grotti-1010-cheetah.html","./vehicles/splattered-vitello.html","./vehicles/gunrunner-kamacho.html"];
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE_NAME).then(cache=>Promise.all(APP_SHELL.map(async path=>{try{const response=await fetch(path,{cache:'reload'});if(response.ok)await cache.put(path,response)}catch(error){}}))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('gta6-ultimate-guide-')&&key!==CACHE_NAME).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin)return;
  if(request.mode==='navigate'){
    event.respondWith((async()=>{
      try{
        const response=await fetch(request);
        if(response.ok){const cache=await caches.open(CACHE_NAME);await cache.put(request,response.clone());}
        return response;
      }catch(error){
        return await caches.match(request,{ignoreSearch:true})||await caches.match('./offline.html')||Response.error();
      }
    })());
    return;
  }
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE_NAME);
    try{const response=await fetch(request);if(response.ok)await cache.put(request,response.clone());return response;}catch(error){return await cache.match(request)||Response.error();}
  })());
});
