// 휴대폰 알림만 맡아요. 화면을 저장해 두지는 않아요
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => { let m = {}; try { m = e.data.json(); } catch {} e.waitUntil(self.registration.showNotification(m.title || '1여전도회', {body:m.body || '앱에서 확인해 주세요.', icon:'icon-192.png', tag:m.tag, data:{url:m.url || './'}})); });
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil((async () => {
  const url = new URL(e.notification.data?.url || './', self.registration.scope).href, l = await self.clients.matchAll({type:'window', includeUncontrolled:true});
  if (l[0]) { try { await l[0].focus(); } catch {} l[0].postMessage({go:new URL(url).hash}); } else await self.clients.openWindow(url);
})()); });
