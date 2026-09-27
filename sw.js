// Offline support and fast loads. Pages (navigations) come from the network when possible (fresh), and from the
// cache when there's no reception. Everything with a ?v= in its URL — scripts, styles, data — is served from the
// cache FIRST (the user, 2026-10-26): those URLs never change under the same name, so there's no need to ask the
// network. Each big data file is versioned by its own content hash (window.DATA_V / publish.py), so a publish only
// makes a phone re-download the files that actually changed, and the cache is kept across publishes.
const CACHE = "prices";                 // one cache, kept across builds (unchanged files stay)
const BUILD = "20261206181653";
const DATA_V = {"data/butcher.json": "e96186c48d", "data/c-index.json": "42aa8643e9", "data/changes.json": "bc3b3b7e8f", "data/deals.json": "3e53268939", "data/facets.json": "8248b69c43", "data/hishook.json": "a9b343d440", "data/p-netto-052.json": "1ee458f6e0", "data/p-osherad-003.json": "1ce8f37a2e", "data/p-osherad-026.json": "afd3435a68", "data/p-ramilevy-007.json": "5d2a66d21e", "data/p-victory-038.json": "5ce62fba84", "data/products.json": "58dde8aa50"};     // {"data/products.json": "<hash>", ...}: the content-hashed data files
const CAT_V = {"data/c/0.json": "cea5a05ab0", "data/c/1.json": "3939a9495c", "data/c/10.json": "3c7e055c6f", "data/c/100.json": "1fc4990671", "data/c/101.json": "fd1c6df95a", "data/c/102.json": "abcf3d540d", "data/c/103.json": "81b451d598", "data/c/104.json": "0869e549ad", "data/c/105.json": "6164d1e623", "data/c/106.json": "c9edc58373", "data/c/107.json": "e3a7472eca", "data/c/108.json": "56481063c1", "data/c/109.json": "abe9832758", "data/c/11.json": "7994865c71", "data/c/110.json": "2fc0fcb990", "data/c/111.json": "f285965267", "data/c/112.json": "d8b69d4275", "data/c/113.json": "e337114df2", "data/c/115.json": "173fb6a22b", "data/c/116.json": "dd835a3de8", "data/c/117.json": "c3e09ad4f9", "data/c/118.json": "08f2622e1f", "data/c/119.json": "96b5277ad7", "data/c/12.json": "1cacb31a96", "data/c/120.json": "31b0a5e4ba", "data/c/121.json": "6768bb0f51", "data/c/122.json": "faa44f59ac", "data/c/123.json": "d9141a88bb", "data/c/124.json": "74a275d3f7", "data/c/125.json": "a9cb88f78b", "data/c/126.json": "903d8d13b4", "data/c/127.json": "648a962e26", "data/c/128.json": "8f3ae29a5b", "data/c/129.json": "c31b59115e", "data/c/13.json": "3a576dbaa8", "data/c/130.json": "5b42d43718", "data/c/131.json": "1b97c72057", "data/c/132.json": "6a45abca11", "data/c/133.json": "f5821a6087", "data/c/134.json": "79477dd453", "data/c/135.json": "9729a2f3ca", "data/c/136.json": "56dff5f1f7", "data/c/137.json": "7a4b6c7b31", "data/c/138.json": "4a565bba12", "data/c/139.json": "d6cb5fa047", "data/c/14.json": "ce72d7680c", "data/c/15.json": "97d2fbc035", "data/c/16.json": "2fc890947c", "data/c/17.json": "103306bce3", "data/c/18.json": "b7691b67d4", "data/c/19.json": "527fe695ab", "data/c/2.json": "91add01efe", "data/c/20.json": "7503743c66", "data/c/21.json": "373cb8793d", "data/c/22.json": "7036046ec2", "data/c/23.json": "a732217ba1", "data/c/24.json": "db2dc84db3", "data/c/25.json": "e8d48c23d8", "data/c/26.json": "c80aafe9fa", "data/c/27.json": "a3deec069b", "data/c/28.json": "2d674c72ce", "data/c/29.json": "ccb4fa4630", "data/c/3.json": "896c7908ed", "data/c/30.json": "2ed616940e", "data/c/31.json": "a33d74b268", "data/c/32.json": "d36816a9fa", "data/c/33.json": "0ce2efc019", "data/c/34.json": "9dab041088", "data/c/35.json": "3f738348cd", "data/c/36.json": "d74df2f407", "data/c/37.json": "9c5cd0ab8d", "data/c/38.json": "b5b91471eb", "data/c/39.json": "d11e6a64e9", "data/c/4.json": "9e942a6502", "data/c/40.json": "2b284a31f4", "data/c/41.json": "779c4a0aac", "data/c/42.json": "5618c84dd8", "data/c/43.json": "120cb0b557", "data/c/44.json": "f55088fe60", "data/c/45.json": "1b96db99a2", "data/c/46.json": "79454d3b8f", "data/c/47.json": "fadba0e300", "data/c/48.json": "947dc0dd0c", "data/c/49.json": "47734a2593", "data/c/5.json": "ae4cc0d73f", "data/c/50.json": "cbf2f894b4", "data/c/51.json": "7bdcc10ba2", "data/c/52.json": "973c4112ea", "data/c/53.json": "13c8210222", "data/c/54.json": "b8622728ed", "data/c/55.json": "40d2454ed3", "data/c/56.json": "5886f35746", "data/c/57.json": "f8449dbdf4", "data/c/58.json": "765af6bd9b", "data/c/59.json": "552aa7b323", "data/c/6.json": "9ce15d1eab", "data/c/60.json": "6989a58f0e", "data/c/61.json": "8da9c47acc", "data/c/62.json": "4f710af43f", "data/c/63.json": "1942cf390c", "data/c/64.json": "2f7e1d289d", "data/c/65.json": "f28e7a4094", "data/c/66.json": "7f1eec0f19", "data/c/67.json": "db69c31f46", "data/c/68.json": "32cd2e28e6", "data/c/69.json": "391daa45e0", "data/c/7.json": "6ccfca29b5", "data/c/70.json": "a607f49df9", "data/c/71.json": "5aa9053e08", "data/c/72.json": "4d59379366", "data/c/73.json": "5a3b7943b2", "data/c/74.json": "c760033c5c", "data/c/75.json": "dca05ccb5d", "data/c/76.json": "1fdbcf02f9", "data/c/77.json": "82627bb7bc", "data/c/78.json": "6a597f76b1", "data/c/79.json": "54fc781a7e", "data/c/8.json": "75e29ab43e", "data/c/80.json": "acb15abcac", "data/c/81.json": "8ac626c983", "data/c/82.json": "ab273aa9c3", "data/c/83.json": "0bdf64ca08", "data/c/84.json": "033714c0a6", "data/c/85.json": "6cb907e1f4", "data/c/86.json": "70f9169211", "data/c/87.json": "93953d195a", "data/c/88.json": "cc31acb57c", "data/c/89.json": "706a15eea2", "data/c/9.json": "d12cece45b", "data/c/90.json": "c4464363c8", "data/c/91.json": "b7e08dde5d", "data/c/92.json": "42d0c9fc59", "data/c/93.json": "c933c41ce8", "data/c/94.json": "4d879033f3", "data/c/95.json": "223050f043", "data/c/96.json": "c3310f5187", "data/c/97.json": "12468e2691", "data/c/98.json": "77d27cc904", "data/c/99.json": "91f54a03de"};       // {"data/c/12.json": "<hash>", ...}: one subcategory's prices each
// The shell: pages, scripts, styles, and the data a phone needs offline. ?v= makes each cache entry immutable.
const CORE = ["./", "index.html", "search.html", "basket.html", "settings.html", "scan.html", "receipt.html",
  "spending.html", "notes.html", "review.html", "deals.html", "butcher.html", "hishook.html",
  "static/scan.js?v=20261206181653", "static/receipt.js?v=20261206181653", "static/review.js?v=20261206181653",
  "static/notes.js?v=20261206181653", "static/groups.js?v=20261206181653", "static/spending.js?v=20261206181653",
  "static/receipt-upload.js?v=20261206181653", "static/compare.js?v=20261206181653", "static/avoid.js?v=20261206181653",
  "static/style.css?v=20261206181653", "static/basket.js?v=20261206181653", "static/render.js?v=20261206181653",
  "static/photo.js?v=20261206181653", "static/catpick.js?v=20261206181653", "static/basket-page.js?v=20261206181653",
  "static/search.js?v=20261206181653", "static/watch.js?v=20261206181653", "static/deals.js?v=20261206181653",
  "static/stores.js?v=20261206181653", "static/category.js?v=20261206181653", "static/doodles-dark.svg",
  "data/changes.json?v=bc3b3b7e8f", "data/deals.json?v=3e53268939",
  "data/products.json?v=58dde8aa50", "data/c-index.json?v=42aa8643e9"];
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