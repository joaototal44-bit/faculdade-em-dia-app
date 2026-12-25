/* © 2026 Faculdade em Dia. Endereço antigo: apaga só a cópia do app guardada para uso sem internet e sai de cena. Os dados da pessoa ficam onde estão. */
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(K){return Promise.all(K.filter(function(k){return k.indexOf('faculdade-em-dia-')===0||k==='fed-lembretes'}).map(function(k){return caches.delete(k)}))}).then(function(){return self.registration.unregister()}))});
