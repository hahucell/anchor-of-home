/* ============================================================================
 *  Anchor of Home — Offline-First Service Worker (Android PWA)
 *  Pre-caches the app shell and Papa Ramer's family Polaroid photo so the
 *  entire keepsake opens 100% offline in the middle of the ocean.
 * ============================================================================ */

importScripts("./data/content.js");

const CONTENT = self.APP_CONTENT || {};
const CACHE_VERSION = CONTENT.cacheVersion || "v2";
const CACHE_NAME = `anchor-of-home-${CACHE_VERSION}`;

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/styles.css",
  "./js/app.js",
  "./data/content.js",
  "./assets/photos/family-polaroid.jpg",
  "./assets/icons/icon.svg",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/icon-maskable-512.png"
];

function getOptionalMediaAssets() {
  const urls = new Set();
  if (CONTENT.photo && typeof CONTENT.photo.src === "string" && CONTENT.photo.src.trim()) {
    const src = CONTENT.photo.src.trim();
    if (!CORE_ASSETS.includes(src)) {
      urls.add(src);
    }
  }
  return Array.from(urls);
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      await cache.addAll(CORE_ASSETS);

      const extraAssets = getOptionalMediaAssets();
      await Promise.all(
        extraAssets.map(async (url) => {
          try {
            const response = await fetch(url, { cache: "no-cache" });
            if (response && response.ok) {
              await cache.put(url, response);
            }
          } catch {
            // Skip any optional extra asset gracefully
          }
        })
      );

      await self.skipWaiting();
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith("anchor-of-home-") && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  // Handle page navigations offline by returning cached index.html
  if (req.mode === "navigate") {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        const cached = await cache.match("./index.html");
        if (cached) {
          event.waitUntil(
            fetch(req)
              .then((res) => {
                if (res && res.ok) return cache.put("./index.html", res.clone());
              })
              .catch(() => {})
          );
          return cached;
        }
        try {
          const networkRes = await fetch(req);
          if (networkRes && networkRes.ok) {
            cache.put("./index.html", networkRes.clone());
          }
          return networkRes;
        } catch {
          return new Response("Offline — please open Anchor of Home once with Wi-Fi first.", {
            status: 503,
            headers: { "Content-Type": "text/plain" }
          });
        }
      })()
    );
    return;
  }

  // Cache-first for all same-origin assets (fast and reliable at sea)
  const reqUrl = new URL(req.url);
  if (reqUrl.origin === self.location.origin) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        const cached = await cache.match(req, { ignoreSearch: true });
        if (cached) return cached;

        try {
          const networkRes = await fetch(req);
          if (networkRes && networkRes.ok) {
            cache.put(req, networkRes.clone());
          }
          return networkRes;
        } catch {
          return new Response("", { status: 404, statusText: "Offline Asset Unavailable" });
        }
      })()
    );
  }
});

// Allow the app UI to check how many files are safely stored offline
self.addEventListener("message", (event) => {
  if (!event.data) return;
  if (event.data.type === "GET_OFFLINE_STATUS") {
    event.waitUntil(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        const keys = await cache.keys();
        const client = event.source;
        if (client && client.postMessage) {
          client.postMessage({
            type: "OFFLINE_STATUS",
            ready: keys.length >= CORE_ASSETS.length - 1,
            cachedCount: keys.length,
            version: CACHE_VERSION
          });
        }
      })()
    );
  } else if (event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});
