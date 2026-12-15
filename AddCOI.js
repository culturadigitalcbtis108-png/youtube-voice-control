// GitHub Pages COOP/COEP workaround required by Vosklet SharedArrayBuffer.
if(typeof window==='undefined'){
 self.addEventListener('install',()=>self.skipWaiting());
 self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
 async function handleFetch(request){
  if(request.cache==='only-if-cached'&&request.mode!=='same-origin')return;
  if(request.mode==='no-cors'){
   request=new Request(request.url,{cache:request.cache,credentials:'omit',headers:request.headers,integrity:request.integrity,destination:request.destination,keepalive:request.keepalive,method:request.method,mode:request.mode,redirect:request.redirect,referrer:request.referrer,referrerPolicy:request.referrerPolicy,signal:request.signal});
  }
  const response=await fetch(request).catch(e=>{console.error(e);});
  if(!response||response.status===0)return response;
  const headers=new Headers(response.headers);
  headers.set('Cross-Origin-Embedder-Policy','require-corp');
  headers.set('Cross-Origin-Opener-Policy','same-origin');
  return new Response(response.body,{status:response.status,statusText:response.statusText,headers});
 }
 self.addEventListener('fetch',e=>e.respondWith(handleFetch(e.request)));
}else{
 (async()=>{
  if(window.crossOriginIsolated!==false)return;
  const registration=await navigator.serviceWorker.register(document.currentScript.src).catch(e=>{console.error('COOP/COEP service worker:',e);});
  if(registration){
   registration.addEventListener('updatefound',()=>window.location.reload());
   if(registration.active&&!navigator.serviceWorker.controller)window.location.reload();
  }
 })();
}