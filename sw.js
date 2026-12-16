/* MLC Kanji 320 service worker — offline app shell for the single-page flashcards.
   Bump CACHE whenever index.html or an asset changes. */
"use strict";
const CACHE = "kanji320-v3.3.0";
const CACHE_PREFIX = "kanji320-";
const SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/maskable-512.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(SHELL))
    // No skipWaiting(): the page shows an "update ready" banner instead.
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter(k => k.startsWith(CACHE_PREFIX) && k !== CACHE).map(k => caches.delete(k))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener("message", event => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

async function handleNavigate(request) {
  try {
    const res = await fetch(request);
    if (res && res.ok) {
      const copy = res.clone();
      caches.open(CACHE).then(cache => cache.put("./index.html", copy));
    }
    return res;
  } catch (e) {
    const cache = await caches.open(CACHE);
    const hit = (await cache.match("./index.html")) || (await cache.match("./"));
    return hit || new Response("Offline", { status: 503, headers: { "Content-Type": "text/plain" } });
  }
}

async function handleAsset(request) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(request, { ignoreSearch: true });
  if (hit) return hit;
  try {
    const res = await fetch(request);
    if (res && res.ok && res.type === "basic") cache.put(request, res.clone());
    return res;
  } catch (e) {
    return new Response("Offline", { status: 503, headers: { "Content-Type": "text/plain" } });
  }
}

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === "navigate") event.respondWith(handleNavigate(req));
  else event.respondWith(handleAsset(req));
});
