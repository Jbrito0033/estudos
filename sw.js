const V = "estudos-v2";
const ARQ = ["./", "./index.html", "./manifest.json", "./icone.svg"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(ARQ)));
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))
  );
});

self.addEventListener("fetch", e => {
  if (e.request.url.includes("api.anthropic.com")) return;
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
