/* Maps — service worker (GitHub Pages / qualquer alojamento HTTPS)
   Casca da app em cache para abrir offline; dados grandes ficam
   na cache própria da app (download lento em segundo plano).
   APIs ao vivo (rotas, horários, tempo, eventos) nunca são
   guardadas aqui: vão sempre à rede. */
const SHELL_CACHE = "maps-shell-v4";
const SHELL = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "assets/favicon-32.png",
  "assets/icon-pixel-180.png",
  "assets/icon-pixel-192.png",
  "assets/icon-pixel-512.png",
  "assets/viagem-silencio.wav"
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(SHELL_CACHE)
    .then((c) => c.addAll(SHELL))
    .then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((names) => Promise.all(
    names.filter((n) => n.startsWith("maps-shell-") && n !== SHELL_CACHE)
      .map((n) => caches.delete(n))
  )).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; /* APIs ao vivo */
  if (req.mode === "navigate") {
    /* página: rede primeiro (atualizações chegam), cache se offline */
    e.respondWith(fetch(req).then((res) => {
      const copy = res.clone();
      caches.open(SHELL_CACHE).then((c) => c.put("index.html", copy));
      return res;
    }).catch(() => caches.match("index.html")));
    return;
  }
  /* ficheiros da app: cache primeiro, rede atualiza por trás */
  e.respondWith(caches.match(req).then((hit) => {
    const net = fetch(req).then((res) => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(SHELL_CACHE).then((c) => c.put(req, copy));
      }
      return res;
    }).catch(() => hit);
    return hit || net;
  }));
});
