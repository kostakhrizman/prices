// Offline support and fast loads. Pages (navigations) come from the network when possible (fresh), and from the
// cache when there's no reception. Everything with a ?v= in its URL — scripts, styles, data — is served from the
// cache FIRST (the user, 2026-10-26): those URLs never change under the same name, so there's no need to ask the
// network. Each big data file is versioned by its own content hash (window.DATA_V / publish.py), so a publish only
// makes a phone re-download the files that actually changed, and the cache is kept across publishes.
const CACHE = "prices";                 // one cache, kept across builds (unchanged files stay)
const BUILD = "20261218211726";
const DATA_V = {"data/butcher.json": "905424e05e", "data/c-index.json": "f15ddb57f9", "data/changes.json": "8d54c92b57", "data/deals.json": "0a4ae0279a", "data/facets.json": "1b04283fab", "data/hishook.json": "49f7664052", "data/p-netto-052.json": "1f0f6f88d9", "data/p-osherad-003.json": "6bd81fcb14", "data/p-osherad-026.json": "b0fb902fba", "data/p-ramilevy-007.json": "e3a78a9696", "data/p-victory-038.json": "06e0130e27", "data/products.json": "48474e4ae3"};     // {"data/products.json": "<hash>", ...}: the content-hashed data files
const CAT_V = {"data/c/0.json": "b069df2607", "data/c/1.json": "0f65ba3a4c", "data/c/10.json": "ccf3a0f822", "data/c/100.json": "475a180d09", "data/c/101.json": "549cec2c28", "data/c/102.json": "072b38f299", "data/c/103.json": "59b8df9824", "data/c/104.json": "44cebeab9b", "data/c/105.json": "c2ffa8e8ff", "data/c/106.json": "3ab7a0f921", "data/c/107.json": "c11b150bb7", "data/c/108.json": "df5afd9707", "data/c/109.json": "2326db447f", "data/c/11.json": "f1475d6f49", "data/c/110.json": "bc1cb1de4c", "data/c/111.json": "54a50ec8ab", "data/c/112.json": "82b69738a6", "data/c/113.json": "986e113069", "data/c/114.json": "ce57a5a50f", "data/c/115.json": "0810ce5b78", "data/c/116.json": "0e9caebdf0", "data/c/117.json": "a659448ca5", "data/c/118.json": "20a83c8440", "data/c/119.json": "519a5b580b", "data/c/12.json": "f6f3b6cd19", "data/c/120.json": "dd98b21830", "data/c/121.json": "1da99b0beb", "data/c/122.json": "32980d654b", "data/c/123.json": "00ad438dbb", "data/c/124.json": "1d4fd5ed18", "data/c/125.json": "5fb51e043e", "data/c/126.json": "f58339eb2d", "data/c/127.json": "7ddc2d1adc", "data/c/128.json": "ac8c1cb42d", "data/c/129.json": "5471ccd912", "data/c/13.json": "b03da796d5", "data/c/130.json": "71ef220852", "data/c/131.json": "964d8d2888", "data/c/132.json": "4723769176", "data/c/133.json": "7ef3120134", "data/c/134.json": "74f6d1a822", "data/c/135.json": "81a0984901", "data/c/136.json": "03ee656e74", "data/c/137.json": "897549ff6b", "data/c/138.json": "ec5a523ac3", "data/c/139.json": "2466bd4581", "data/c/14.json": "65546fc4ce", "data/c/15.json": "84c4aa63ea", "data/c/16.json": "1e6b512fea", "data/c/17.json": "8c2b3c4f75", "data/c/18.json": "af673865b8", "data/c/19.json": "b141a265ad", "data/c/2.json": "53de4d86ff", "data/c/20.json": "c1c4d16886", "data/c/21.json": "4660711135", "data/c/22.json": "e78e9eb941", "data/c/23.json": "9f6350dec3", "data/c/24.json": "1eceae4c16", "data/c/25.json": "4927e0c1bc", "data/c/26.json": "08838c486a", "data/c/27.json": "6b8d44c1c9", "data/c/28.json": "2830559bd7", "data/c/29.json": "3311718a8b", "data/c/3.json": "4f8c00d64f", "data/c/30.json": "1ed657480c", "data/c/31.json": "71dd047017", "data/c/32.json": "1d5d9da942", "data/c/33.json": "2c5b281e4b", "data/c/34.json": "fcac0608b8", "data/c/35.json": "5cfbae5cbd", "data/c/36.json": "1f0f93f188", "data/c/37.json": "5ee379efcc", "data/c/38.json": "36c472ef60", "data/c/39.json": "626811b2ed", "data/c/4.json": "5662f66682", "data/c/40.json": "6d6f705c27", "data/c/41.json": "807198861b", "data/c/42.json": "8a928dabae", "data/c/43.json": "55d30cc1de", "data/c/44.json": "fe57407aee", "data/c/45.json": "891d2055f1", "data/c/46.json": "e433b207bc", "data/c/47.json": "40a40e2f3e", "data/c/48.json": "fbe0bd22a4", "data/c/49.json": "d4ba3b4824", "data/c/5.json": "890b90a31a", "data/c/50.json": "adcc6f05cb", "data/c/51.json": "090e77aed3", "data/c/52.json": "9d9fafb89c", "data/c/53.json": "18ecce01d5", "data/c/54.json": "c7295989e9", "data/c/55.json": "e0284bd89d", "data/c/56.json": "382356258c", "data/c/57.json": "9f41c500fb", "data/c/58.json": "d0f325e2ef", "data/c/59.json": "6dd3e50da1", "data/c/6.json": "59dbd4b3b3", "data/c/60.json": "22258340f5", "data/c/61.json": "3166730b24", "data/c/62.json": "375281ea41", "data/c/63.json": "047ec80635", "data/c/64.json": "0e7d382a31", "data/c/65.json": "ce52665110", "data/c/66.json": "fa849eef56", "data/c/67.json": "64bd0f7fbc", "data/c/68.json": "2805fd3d4b", "data/c/69.json": "48e282c5a3", "data/c/7.json": "68cb638b19", "data/c/70.json": "5694261ec0", "data/c/71.json": "1b93517d9a", "data/c/72.json": "ebab5ac3fe", "data/c/73.json": "1d1ebe44ad", "data/c/74.json": "f755b8660b", "data/c/75.json": "442af4b78f", "data/c/76.json": "baf8966c4e", "data/c/77.json": "de8d4717b4", "data/c/78.json": "1d93d52af0", "data/c/79.json": "302ed70a8b", "data/c/8.json": "18cdf75095", "data/c/80.json": "2cd57798b8", "data/c/81.json": "ab62691cad", "data/c/82.json": "e0365626f0", "data/c/83.json": "1a47982e6b", "data/c/84.json": "6b8c631f3b", "data/c/85.json": "25f3450367", "data/c/86.json": "87786ea71e", "data/c/87.json": "3ca83bbe36", "data/c/88.json": "644d3b8641", "data/c/89.json": "47c97dc504", "data/c/9.json": "e174d9f3e4", "data/c/90.json": "dadf908c0a", "data/c/91.json": "a98eb129e3", "data/c/92.json": "6e0dc4dc84", "data/c/93.json": "70c4f08de5", "data/c/94.json": "d2b1228ac5", "data/c/95.json": "1126c27fe0", "data/c/96.json": "a42531fbb8", "data/c/97.json": "e49abc476d", "data/c/98.json": "d84cf92809", "data/c/99.json": "54431b5056"};       // {"data/c/12.json": "<hash>", ...}: one subcategory's prices each
// The shell: pages, scripts, styles, and the data a phone needs offline. ?v= makes each cache entry immutable.
const CORE = ["./", "index.html", "search.html", "basket.html", "settings.html", "scan.html", "receipt.html",
  "spending.html", "notes.html", "review.html", "deals.html", "butcher.html", "hishook.html",
  "static/scan.js?v=20261218211726", "static/receipt.js?v=20261218211726", "static/review.js?v=20261218211726",
  "static/notes.js?v=20261218211726", "static/groups.js?v=20261218211726", "static/spending.js?v=20261218211726",
  "static/receipt-upload.js?v=20261218211726", "static/compare.js?v=20261218211726", "static/avoid.js?v=20261218211726",
  "static/style.css?v=20261218211726", "static/basket.js?v=20261218211726", "static/render.js?v=20261218211726",
  "static/photo.js?v=20261218211726", "static/catpick.js?v=20261218211726", "static/basket-page.js?v=20261218211726",
  "static/search.js?v=20261218211726", "static/watch.js?v=20261218211726", "static/deals.js?v=20261218211726",
  "static/stores.js?v=20261218211726", "static/category.js?v=20261218211726", "static/doodles-dark.svg",
  "data/changes.json?v=8d54c92b57", "data/deals.json?v=0a4ae0279a",
  "data/products.json?v=48474e4ae3", "data/c-index.json?v=f15ddb57f9"];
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