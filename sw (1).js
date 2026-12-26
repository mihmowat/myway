self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||!r.url.startsWith(self.location.origin))return;
e.respondWith(fetch(r).then(n=>{const c=n.clone();caches.open('myway').then(k=>k.put(r,c));return n}).catch(()=>caches.match(r)))});
