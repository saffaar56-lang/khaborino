self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('push', event => {
  const data = event.data ? event.data.json() : { title: 'خبر جدید', body: 'یک خبر تازه دارید.' };
  const options = {
    body: data.body,
    icon: 'icon.png'
  };
  event.waitUntil(self.registration.showNotification(data.title, options));
});
