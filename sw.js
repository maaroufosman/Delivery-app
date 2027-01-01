self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let m = {};
  try { m = e.data.json(); } catch (x) {}
  e.waitUntil(self.registration.showNotification(m.title || '🔔', {
    body: m.body || '', tag: m.tag || 'order', renotify: true, requireInteraction: true,
    icon: '/icon.png', vibrate: [300, 150, 300, 150, 300], data: { url: m.url || '/merchant' }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL(e.notification.data.url, self.location.origin);
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const open = list.find(c => new URL(c.url).pathname.replace(/\.html$/, '') === url.pathname);
    return open ? open.focus() : self.clients.openWindow(url.href);
  }));
});
