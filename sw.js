// Offline support and fast loads. Pages (navigations) come from the network when possible (fresh), and from the
// cache when there's no reception. Everything with a ?v= in its URL — scripts, styles, data — is served from the
// cache FIRST (the user, 2026-10-26): those URLs never change under the same name, so there's no need to ask the
// network. Each big data file is versioned by its own content hash (window.DATA_V / publish.py), so a publish only
// makes a phone re-download the files that actually changed, and the cache is kept across publishes.
const CACHE = "prices";                 // one cache, kept across builds (unchanged files stay)
const BUILD = "20261225211755";
const DATA_V = {"data/butcher.json": "bdb4be1a9f", "data/c-index.json": "57e0f31979", "data/changes.json": "f51ce19c8e", "data/deals.json": "8ecbee9f72", "data/facets.json": "384406f504", "data/hishook.json": "74f1dcd684", "data/p-netto-052.json": "517bb2f588", "data/p-osherad-003.json": "ae90618e1b", "data/p-osherad-026.json": "9304cab874", "data/p-ramilevy-007.json": "2c5c362959", "data/p-victory-038.json": "49dfd5c30a", "data/products.json": "db88fa523c"};     // {"data/products.json": "<hash>", ...}: the content-hashed data files
const CAT_V = {"data/c/0.json": "a6f4679049", "data/c/1.json": "02a6f8a0e0", "data/c/10.json": "3452dcb9f3", "data/c/100.json": "37341f8033", "data/c/101.json": "a3ba79ebe4", "data/c/102.json": "1aff96e7e7", "data/c/103.json": "4c98b23555", "data/c/104.json": "11f8b7613e", "data/c/105.json": "9e06e0c3e4", "data/c/106.json": "6d08ab080b", "data/c/107.json": "416712dd0c", "data/c/108.json": "aa403d9a83", "data/c/109.json": "8d6f7ab8e8", "data/c/11.json": "c1340fa2c6", "data/c/110.json": "e1a299ea7c", "data/c/111.json": "0c307f9cbb", "data/c/112.json": "e08827ff12", "data/c/113.json": "0c514ead10", "data/c/115.json": "994df20ee4", "data/c/116.json": "5e5a427a91", "data/c/117.json": "7fe84fe109", "data/c/118.json": "51ac010a70", "data/c/119.json": "bc5f9f59fc", "data/c/12.json": "470471ec44", "data/c/120.json": "9bfd7157f5", "data/c/121.json": "0519c9f147", "data/c/122.json": "66071a2afb", "data/c/123.json": "737e614925", "data/c/124.json": "3115e99ac5", "data/c/125.json": "f5f45e74f1", "data/c/126.json": "88c6d8eb08", "data/c/127.json": "52eec3baa1", "data/c/128.json": "b0a6a3ffa6", "data/c/129.json": "fb4a4152f0", "data/c/13.json": "fbfbf0fbe4", "data/c/130.json": "3d0d0a2774", "data/c/131.json": "113a6b75e8", "data/c/132.json": "08ba9d191d", "data/c/133.json": "a8e86c07e0", "data/c/134.json": "d31edfa911", "data/c/135.json": "0c62a4a736", "data/c/136.json": "07699a4167", "data/c/137.json": "671aa87100", "data/c/138.json": "94b0da9797", "data/c/139.json": "9ba9a4c021", "data/c/14.json": "3f2d87a9b9", "data/c/15.json": "e6ff898d94", "data/c/16.json": "1dff76cc57", "data/c/17.json": "930689478e", "data/c/18.json": "1c38f2db7b", "data/c/19.json": "586f51464a", "data/c/2.json": "dc8e8fb49e", "data/c/20.json": "cab2ffae3d", "data/c/21.json": "4ac2321dcb", "data/c/22.json": "7c3d64cfe8", "data/c/23.json": "44937b0a20", "data/c/24.json": "28a85564a0", "data/c/25.json": "4e13003c03", "data/c/26.json": "246f5eda9d", "data/c/27.json": "3a72177291", "data/c/28.json": "4d7b0c0c87", "data/c/29.json": "6b44a589c1", "data/c/3.json": "02a5715044", "data/c/30.json": "dfc4fa658c", "data/c/31.json": "21e6d8cbe2", "data/c/32.json": "096e1967c7", "data/c/33.json": "aa701a018f", "data/c/34.json": "b58d080f49", "data/c/35.json": "53cc019d52", "data/c/36.json": "7ab1b88659", "data/c/37.json": "cae2eb87a9", "data/c/38.json": "57a9978826", "data/c/39.json": "57fdc4846d", "data/c/4.json": "1d960d1689", "data/c/40.json": "e5d3b45384", "data/c/41.json": "41a4609eda", "data/c/42.json": "46618c56a1", "data/c/43.json": "7fb547ac5a", "data/c/44.json": "16f5a1e71b", "data/c/45.json": "488b185fb8", "data/c/46.json": "f21b00c5da", "data/c/47.json": "14cee3a3a3", "data/c/48.json": "e8651ffbfa", "data/c/49.json": "14831049a0", "data/c/5.json": "289c3b74fc", "data/c/50.json": "5a59d98eaf", "data/c/51.json": "9e34e31a49", "data/c/52.json": "4e23f4de11", "data/c/53.json": "f5f0574f4b", "data/c/54.json": "29f34e1111", "data/c/55.json": "113f59e40d", "data/c/56.json": "ac163d2d1f", "data/c/57.json": "aa0bd85057", "data/c/58.json": "ffb2905612", "data/c/59.json": "89ee55700d", "data/c/6.json": "310c8e8f47", "data/c/60.json": "d0788e548f", "data/c/61.json": "58a8b6536e", "data/c/62.json": "fc5a4a7327", "data/c/63.json": "b8a20ae18d", "data/c/64.json": "cbd059828d", "data/c/65.json": "e3a2c57f11", "data/c/66.json": "379c5d4677", "data/c/67.json": "a96607d220", "data/c/68.json": "8f875ab33b", "data/c/69.json": "f49f3b4418", "data/c/7.json": "e35f67f600", "data/c/70.json": "6d6f7056b2", "data/c/71.json": "f592789bf3", "data/c/72.json": "006b8f7122", "data/c/73.json": "e1d9b75ab0", "data/c/74.json": "fcb06e6e52", "data/c/75.json": "0e37d0ff86", "data/c/76.json": "3fe827bec3", "data/c/77.json": "a3fc20da8b", "data/c/78.json": "083635b753", "data/c/79.json": "9caf66ce4f", "data/c/8.json": "06e65d24cd", "data/c/80.json": "7119986979", "data/c/81.json": "bdf32188a3", "data/c/82.json": "eecbf98cbd", "data/c/83.json": "a158e2829d", "data/c/84.json": "f36684225c", "data/c/85.json": "b23bdfcb95", "data/c/86.json": "0f454ecb1b", "data/c/87.json": "1dd404f598", "data/c/88.json": "bd87993e02", "data/c/89.json": "e7f8e0b653", "data/c/9.json": "78260b2ef1", "data/c/90.json": "62fd16c9ed", "data/c/91.json": "0ba1d00ec5", "data/c/92.json": "6f7844f984", "data/c/93.json": "05b8343e28", "data/c/94.json": "e6eaf31775", "data/c/95.json": "02b32945f5", "data/c/96.json": "1f18ee7856", "data/c/97.json": "1c97366af5", "data/c/98.json": "38fa59e385", "data/c/99.json": "baa7790472"};       // {"data/c/12.json": "<hash>", ...}: one subcategory's prices each
// The shell: pages, scripts, styles, and the data a phone needs offline. ?v= makes each cache entry immutable.
const CORE = ["./", "index.html", "search.html", "basket.html", "settings.html", "scan.html", "receipt.html",
  "spending.html", "notes.html", "review.html", "deals.html", "butcher.html", "hishook.html",
  "static/scan.js?v=20261225211755", "static/receipt.js?v=20261225211755", "static/review.js?v=20261225211755",
  "static/notes.js?v=20261225211755", "static/groups.js?v=20261225211755", "static/spending.js?v=20261225211755",
  "static/receipt-upload.js?v=20261225211755", "static/compare.js?v=20261225211755", "static/avoid.js?v=20261225211755",
  "static/style.css?v=20261225211755", "static/basket.js?v=20261225211755", "static/render.js?v=20261225211755",
  "static/photo.js?v=20261225211755", "static/catpick.js?v=20261225211755", "static/basket-page.js?v=20261225211755",
  "static/search.js?v=20261225211755", "static/watch.js?v=20261225211755", "static/deals.js?v=20261225211755",
  "static/stores.js?v=20261225211755", "static/category.js?v=20261225211755", "static/doodles-dark.svg",
  "data/changes.json?v=f51ce19c8e", "data/deals.json?v=8ecbee9f72",
  "data/products.json?v=db88fa523c", "data/c-index.json?v=57e0f31979"];
// (the per-store and per-subcategory price files are cached the first time a page asks for them)

// the version in a ?v= URL, and the path without it
function ver(url) {
  const m = url.match(/([^?]*)(?:\?|&)v=([^&]+)/);
  return m ? { path: m[1].replace(/^.*\/prices\//, "").replace(/^\//, ""), v: m[2] } : null;
}

self.addEventListener("install", (e) => {
  self.skipWaiting();
  // fetch only the shell files this cache doesn't already have: an unchanged file keeps the same ?v= URL, so
  // it is already cached and isn't downloaded again (the user: don't re-download what didn't change)
  e.waitUntil(caches.open(CACHE).then((c) =>
    Promise.all(CORE.map((u) => {
      const put = () => fetch(u).then((r) => (r.ok ? c.put(u, r) : null)).catch(() => null);
      // a ?v= asset is immutable: fetch it only when it isn't cached yet. A page (no ?v=) is refreshed so the
      // offline copy stays current after a publish.
      return /[?&]v=/.test(u) ? c.match(u).then((hit) => hit || put()) : put();
    }))));
});

self.addEventListener("activate", (e) => {
  // keep the cache; drop only stale versions of a file (an old ?v= of one that's now at another hash / build)
  e.waitUntil(caches.open(CACHE).then((c) => c.keys().then((reqs) => Promise.all(reqs.map((req) => {
    const u = ver(req.url);
    if (!u) return null;
    const current = DATA_V[u.path] || CAT_V[u.path] || BUILD;  // the version this build serves for that path
    return u.v === current ? null : c.delete(req);  // an older copy: remove it
  })))).then(() => self.clients.claim()));
});

// a navigation (page) can't be answered with a followed redirect ("/prices" -> "/prices/"); copy it
function page(request) {
  return fetch(request.url, { cache: "no-cache", credentials: "same-origin" }).then((res) =>
    (res.redirected ? res.blob().then((body) => new Response(body, { status: res.status, statusText: res.statusText, headers: res.headers })) : res));
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  if (req.mode === "navigate") {  // pages: network first (fresh), cache when offline
    e.respondWith(page(req).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(req, copy));
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true })));
    return;
  }
  if (/[?&]v=/.test(req.url)) {  // a versioned asset: cache first, the network only when it's not cached yet
    e.respondWith(caches.open(CACHE).then((c) => c.match(req).then((hit) =>
      hit || fetch(req).then((res) => { if (res.ok) c.put(req, res.clone()); return res; }))));
    return;
  }
  e.respondWith(fetch(req).catch(() => caches.match(req, { ignoreSearch: true })));  // anything else: network, cache fallback
});