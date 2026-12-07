const CACHE = 'c40en-shell-v1';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'fonts/Vazirmatn.woff2', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
const REPORT_HOUR = 22;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('c40en-shell-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Pages: network first so updates arrive; fall back to cache offline. Other files: cache first.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put('index.html', copy));
      return res;
    }).catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});

const pad = n => String(n).padStart(2, '0');
const keyOf = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());

// The page saves a small summary (start, done, last reported nights) for the worker to read.
async function remindIfNeeded() {
  const res = await caches.match(new URL('state.json', self.registration.scope).href, { cacheName: 'c40en-state' });
  if (!res) return;
  const s = await res.json();
  const now = new Date();
  if (!s.start || s.done || now.getHours() < REPORT_HOUR || s.reported.includes(keyOf(now))) return;
  await self.registration.showNotification('Time for tonight’s report', {
    body: 'Did you give in to your nafs today? You have until midnight.',
    tag: 'nightly', renotify: true, requireInteraction: true, dir: 'ltr', lang: 'en',
    icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', vibrate: [200, 100, 200]
  });
}

// Chrome/Android installed apps only; the browser decides how often this actually runs.
self.addEventListener('periodicsync', e => {
  if (e.tag === 'nightly') e.waitUntil(remindIfNeeded());
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) if ('focus' in c) return c.focus();
    return self.clients.openWindow(self.registration.scope);
  }));
});
