/* Attendance Register service worker: lets the app install and open with no internet.
   Same-site files: try the network first (so a new index.html arrives as soon as you publish it),
   but after 3 seconds, or straight away when offline, use the saved copy so the app always opens.
   Google Fonts are saved after first use. Everything else (Google sign-in, Google Drive) goes to the network. */
const CACHE = 'attendance-register-v2';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png'];
const WAIT_MS = 3000;

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function saved(req) {
  return caches.match(req, { ignoreSearch: true }).then((hit) => hit || (req.mode === 'navigate' ? caches.match('index.html') : undefined));
}

function networkThenSaved(req) {
  return new Promise((resolve) => {
    let answered = false;
    const answer = (res) => { if (!answered && res) { answered = true; resolve(res); } };
    const timer = setTimeout(() => { saved(req).then(answer); }, WAIT_MS);
    fetch(req).then((res) => {
      clearTimeout(timer);
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      answer(res);
    }).catch(() => {
      clearTimeout(timer);
      saved(req).then((hit) => { if (hit) answer(hit); else if (!answered) { answered = true; resolve(Response.error()); } });
    });
  });
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.origin === self.location.origin) {
    event.respondWith(networkThenSaved(req));
    return;
  }

  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(
      caches.open(CACHE).then((c) =>
        c.match(req).then((hit) => {
          const fresh = fetch(req).then((res) => { if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; }).catch(() => hit || Response.error());
          return hit || fresh;
        })
      )
    );
  }
});
