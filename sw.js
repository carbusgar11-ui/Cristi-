var V='etiquetas-v10';
var FILES=['./','index.html','manifest.json','fonts.css','fonts/f1.woff2','fonts/f2.woff2','fonts/f3.woff2','fonts/f4.woff2','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(V).then(function(c){return c.addAll(FILES);}).then(function(){return self.skipWaiting();}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));
});
self.addEventListener('fetch',function(e){
  var r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.url.indexOf('/fotos/')>=0){
    e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(function(res){if(res.ok){var c2=res.clone();caches.open(V).then(function(c){c.put(r,c2);});}return res;});}));
    return;
  }
  e.respondWith(
    fetch(r).then(function(res){
      var copia=res.clone();caches.open(V).then(function(c){c.put(r,copia);});return res;
    }).catch(function(){return caches.match(r).then(function(m){return m||caches.match('index.html');});})
  );
});
