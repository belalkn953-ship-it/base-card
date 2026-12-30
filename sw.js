/* Base Card intentionally does not cache pages or assets offline. */
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith('base-card-')).map(k=>caches.delete(k)));await self.registration.unregister();await self.clients.claim()})()));
