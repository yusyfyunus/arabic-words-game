const CACHE_NAME = "kalimat-trainer-20261214-shams-web";
const SURAH_COUNTS = { 91: 15, 92: 21, 93: 11, 94: 8, 95: 8, 96: 19, 97: 5, 98: 8, 99: 8, 100: 11, 101: 11, 102: 8, 103: 3, 104: 9, 105: 5, 106: 4, 107: 7, 108: 3, 109: 6, 110: 3, 111: 5, 112: 4, 113: 5, 114: 6 };
const AUDIO_ASSETS = Object.entries(SURAH_COUNTS).flatMap(([surah, count]) =>
  Array.from({ length: count }, (_, index) => `https://everyayah.com/data/Ayman_Sowaid_64kbps/${String(surah).padStart(3, "0")}${String(index + 1).padStart(3, "0")}.mp3`)
);
const APP_ASSETS = [
  "./",
  "./index.html",
  "./privacy.html",
  "./style.css",
  "./UthmanicHafs1Ver18.woff2",
  "./juz30-data.js",
  "./game.js",
  "./ayah-game.js",
  "./daily-game.js",
  "./continue-game.js",
  "./listen-game.js",
  "./offline-audio.js",
  "./juz-audio/",
  "./juz-audio/index.html",
  "./juz-audio/app.js",
  "./juz-audio/style.css",
  "./manifest.webmanifest",
  "./audio/feedback/mashaallah.wav"
];

const AUDIO_CACHE = "kalimat-trainer-voice-v1";
const WEEK = 7 * 24 * 60 * 60 * 1000;
const EXPIRY = "X-Kalimat-Saved-Until";

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const requests = APP_ASSETS.map(path => new Request(new URL(path, self.location), { cache: "reload" }));
    await cache.addAll(requests);
    await self.skipWaiting();
  })());
});

async function purgeExpired() {
  const cache = await caches.open(AUDIO_CACHE);
  const keys = await cache.keys();
  for (const key of keys) {
    const file = await cache.match(key);
    if (!AUDIO_ASSETS.includes(key.url) || !(Number(file?.headers.get(EXPIRY)) > Date.now())) {
      await cache.delete(key);
    }
  }
}

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith("kalimat-trainer-") && key !== CACHE_NAME && key !== AUDIO_CACHE) await caches.delete(key);
    }
    await purgeExpired();
    await self.clients.claim();
  })());
});

// Audio elements on iOS may ask for just the first two bytes before playback.
async function rangeResponse(file, header) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header || "");
  if (!match || (!match[1] && !match[2])) return file;
  const bytes = await file.arrayBuffer();
  const length = bytes.byteLength;
  const start = match[1] ? Number(match[1]) : Math.max(0, length - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(Number(match[2]), length - 1) : length - 1;
  if (end < start || start >= length) return new Response(null, { status: 416, headers: { "Content-Range": "bytes */" + length } });
  const headers = new Headers(file.headers);
  headers.set("Content-Range", "bytes " + start + "-" + end + "/" + length);
  headers.set("Content-Length", String(end - start + 1));
  return new Response(bytes.slice(start, end + 1), { status: 206, headers });
}

async function recording(request) {
  const url = request.url;
  const cache = await caches.open(AUDIO_CACHE).catch(() => null);
  const saved = cache && await cache.match(url);
  if (saved && Number(saved.headers.get(EXPIRY)) > Date.now()) {
    return rangeResponse(saved, request.headers.get("Range"));
  }
  if (saved) await cache.delete(url);
  const response = await fetch(url, { mode: "cors", credentials: "omit", cache: "no-store" });
  if (response.status !== 200 || !/^audio\//i.test(response.headers.get("Content-Type"))) return response;
  const bytes = await response.arrayBuffer();
  const headers = new Headers({
    "Content-Type": "audio/mpeg", "Accept-Ranges": "bytes", "Cache-Control": "no-store",
    "Content-Length": String(bytes.byteLength)
  });
  if (cache && bytes.byteLength > 1024) {
    headers.set(EXPIRY, String(Date.now() + WEEK));
    try { await cache.put(url, new Response(bytes, { headers })); }
    catch { headers.delete(EXPIRY); } // Allow streaming even when storage is full.
  }
  return rangeResponse(new Response(bytes, { headers }), request.headers.get("Range"));
}

async function appFile(request, path) {
  const cache = await caches.open(CACHE_NAME);
  const fresh = request.mode === "navigate" || ["script", "style"].includes(request.destination);
  if (fresh) {
    try {
      const response = await fetch(request, { cache: "no-store" });
      if (response.ok) {
        await cache.put(path, response.clone()).catch(() => {});
        return response;
      }
    } catch { /* use the installed version */ }
  }
  return (await cache.match(path)) || fetch(request);
}

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  if (AUDIO_ASSETS.includes(req.url)) {
    event.respondWith(recording(req));
    return;
  }
  const url = new URL(req.url);
  const path = APP_ASSETS.find(asset => new URL(asset, self.location).href === url.origin + url.pathname);
  if (!path) return;
  if (req.mode === "navigate") event.waitUntil(purgeExpired());
  event.respondWith(appFile(req, path));
});
