self.addEventListener("install",function(e){e.waitUntil(caches.open("ff1").then(function(c){return c.addAll(["freefall.html","freefall-manifest.json","freefall-icon.svg"]);}));});
self.addEventListener("fetch",function(e){e.respondWith(caches.match(e.request).then(function(r){return r||fetch(e.request);}));});
