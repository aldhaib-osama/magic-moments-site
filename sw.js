var C="mm-v2",A=["./","./index.html","./manifest.webmanifest","./icon.svg"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(A)}).catch(function(){return caches.open(C)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET")return;
if(r.mode==="navigate"){e.respondWith(fetch(r).then(function(x){var c=x.clone();caches.open(C).then(function(k){k.put(r,c)});return x}).catch(function(){return caches.match(r).then(function(h){return h||caches.match("./index.html")}).then(function(h){return h||caches.match("./")})}));return}
e.respondWith(caches.match(r).then(function(h){return h||fetch(r).then(function(x){var c=x.clone();caches.open(C).then(function(k){k.put(r,c)});return x})}))});
