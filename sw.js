// Offline support and fast loads. Pages (navigations) come from the network when possible (fresh), and from the
// cache when there's no reception. Everything with a ?v= in its URL — scripts, styles, data — is served from the
// cache FIRST (the user, 2026-10-26): those URLs never change under the same name, so there's no need to ask the
// network. Each big data file is versioned by its own content hash (window.DATA_V / publish.py), so a publish only
// makes a phone re-download the files that actually changed, and the cache is kept across publishes.
const CACHE = "prices";                 // one cache, kept across builds (unchanged files stay)
const BUILD = "20261204211627";
const DATA_V = {"data/c-index.json": "869028d43c", "data/changes.json": "8b8ff11238", "data/deals.json": "89b4af8d7d", "data/facets.json": "3767400864", "data/p-netto-052.json": "ab4c5189a1", "data/p-osherad-003.json": "7d7938fda2", "data/p-osherad-026.json": "9afb894f3f", "data/p-ramilevy-007.json": "c1754c5365", "data/p-victory-038.json": "5ea0fe2e86", "data/products.json": "c49e33dc41"};     // {"data/products.json": "<hash>", ...}: the content-hashed data files
const CAT_V = {"data/c/0.json": "a83ca403eb", "data/c/1.json": "2c937688e0", "data/c/10.json": "544ab90907", "data/c/100.json": "7cc63416b4", "data/c/101.json": "d13ed6d436", "data/c/102.json": "c54cde4b2e", "data/c/103.json": "c73733b062", "data/c/104.json": "20b5df6f7a", "data/c/105.json": "23cee73972", "data/c/106.json": "fb4827ef05", "data/c/107.json": "3931f262ac", "data/c/108.json": "8cf022ec69", "data/c/109.json": "9b62676bd6", "data/c/11.json": "af5500d1d0", "data/c/110.json": "2ea9e14f4a", "data/c/111.json": "1c97879acf", "data/c/112.json": "c2ecc67ce4", "data/c/113.json": "ab900feca5", "data/c/115.json": "50ad0bcecc", "data/c/116.json": "b5256419e7", "data/c/117.json": "18dbd7db8f", "data/c/118.json": "82166b5186", "data/c/119.json": "f76eca91d4", "data/c/12.json": "9c67c641b7", "data/c/120.json": "5e2dba3d68", "data/c/121.json": "41f40c071f", "data/c/122.json": "2b66996b7a", "data/c/123.json": "986d147c63", "data/c/124.json": "8e01f10610", "data/c/125.json": "be30d7cb6d", "data/c/126.json": "4b1cd6c05b", "data/c/127.json": "50ba77cc60", "data/c/128.json": "a0a8cedf2f", "data/c/129.json": "1dfff35eaa", "data/c/13.json": "b130d727f9", "data/c/130.json": "544487c18b", "data/c/131.json": "e00da97bd2", "data/c/132.json": "2a59e8d497", "data/c/133.json": "b44b51f957", "data/c/134.json": "6810b3491e", "data/c/135.json": "858c8f032d", "data/c/136.json": "0397739761", "data/c/137.json": "8bd0580833", "data/c/138.json": "14cfc2aba7", "data/c/139.json": "e4c9d0b3ab", "data/c/14.json": "a2e9a4e52a", "data/c/15.json": "c6baa47b27", "data/c/16.json": "0f65115c44", "data/c/17.json": "1ff643950a", "data/c/18.json": "7c2b759149", "data/c/19.json": "f9905957d5", "data/c/2.json": "eb2f708c62", "data/c/20.json": "4a9b66f3b0", "data/c/21.json": "ebc1d660e8", "data/c/22.json": "8988b5e328", "data/c/23.json": "c95af0aee8", "data/c/24.json": "e1a2d55bc2", "data/c/25.json": "e6529fa2ac", "data/c/26.json": "297a164da5", "data/c/27.json": "778390d8c4", "data/c/28.json": "3c92b14fba", "data/c/29.json": "6c56915883", "data/c/3.json": "dd3ebacab1", "data/c/30.json": "b4eaeddd96", "data/c/31.json": "51bec64b18", "data/c/32.json": "41fa426a6b", "data/c/33.json": "ef41abcb14", "data/c/34.json": "2910bd908f", "data/c/35.json": "787e3ac27a", "data/c/36.json": "ef44832904", "data/c/37.json": "a63b9eb026", "data/c/38.json": "e13753bf3b", "data/c/39.json": "a6a7c4b0fd", "data/c/4.json": "7001b58c0c", "data/c/40.json": "3532473e2e", "data/c/41.json": "b0a66f2171", "data/c/42.json": "ac8b8f7ebc", "data/c/43.json": "cf5434c4a8", "data/c/44.json": "a908d35e8f", "data/c/45.json": "b53d81f3c8", "data/c/46.json": "706cf1fa71", "data/c/47.json": "091584d692", "data/c/48.json": "8224afb37c", "data/c/49.json": "95b0eb7d1a", "data/c/5.json": "f41dedd75b", "data/c/50.json": "71fb5547e7", "data/c/51.json": "c9492fa3e3", "data/c/52.json": "7545e39f0a", "data/c/53.json": "f9a208fb38", "data/c/54.json": "74887ffaaf", "data/c/55.json": "1a779c6c04", "data/c/56.json": "893a9af409", "data/c/57.json": "e148da226b", "data/c/58.json": "cf937f6b19", "data/c/59.json": "ad65ec8d30", "data/c/6.json": "670d814104", "data/c/60.json": "36ad933016", "data/c/61.json": "619f45c48c", "data/c/62.json": "a53635e50c", "data/c/63.json": "872956e7ae", "data/c/64.json": "136c08534a", "data/c/65.json": "0fbd2b8f75", "data/c/66.json": "ba5860ba35", "data/c/67.json": "b4defa9546", "data/c/68.json": "7efd18a8b7", "data/c/69.json": "f70c55e06b", "data/c/7.json": "cca1df13a6", "data/c/70.json": "0d3c1050ed", "data/c/71.json": "21561caf31", "data/c/72.json": "6d50440de8", "data/c/73.json": "a7f343e380", "data/c/74.json": "e769a0c46c", "data/c/75.json": "4ea7f75205", "data/c/76.json": "355fd6b748", "data/c/77.json": "363875609f", "data/c/78.json": "795828525a", "data/c/79.json": "ed5ceb2bb0", "data/c/8.json": "8ba13052a9", "data/c/80.json": "b6bd4dd2d0", "data/c/81.json": "8b2e56f271", "data/c/82.json": "e6a8886d73", "data/c/83.json": "40d86b1f61", "data/c/84.json": "cfdeb3272e", "data/c/85.json": "4e2491b9bb", "data/c/86.json": "2b8f225e82", "data/c/87.json": "2f83b93f06", "data/c/88.json": "d0c2965c91", "data/c/89.json": "d02e8e5d64", "data/c/9.json": "2698e2c6b6", "data/c/90.json": "1477f61e7e", "data/c/91.json": "4818cbedf9", "data/c/92.json": "8cb1e205c2", "data/c/93.json": "b87ac23eab", "data/c/94.json": "98601f04fd", "data/c/95.json": "325d574604", "data/c/96.json": "fce57eddc7", "data/c/97.json": "3cbe4fee28", "data/c/98.json": "6408057af9", "data/c/99.json": "bde5f1638e"};       // {"data/c/12.json": "<hash>", ...}: one subcategory's prices each
// The shell: pages, scripts, styles, and the data a phone needs offline. ?v= makes each cache entry immutable.
const CORE = ["./", "index.html", "search.html", "basket.html", "settings.html", "scan.html", "receipt.html",
  "spending.html", "notes.html", "review.html", "deals.html", "butcher.html", "hishook.html",
  "static/scan.js?v=20261204211627", "static/receipt.js?v=20261204211627", "static/review.js?v=20261204211627",
  "static/notes.js?v=20261204211627", "static/groups.js?v=20261204211627", "static/spending.js?v=20261204211627",
  "static/receipt-upload.js?v=20261204211627", "static/compare.js?v=20261204211627", "static/avoid.js?v=20261204211627",
  "static/style.css?v=20261204211627", "static/basket.js?v=20261204211627", "static/render.js?v=20261204211627",
  "static/photo.js?v=20261204211627", "static/catpick.js?v=20261204211627", "static/basket-page.js?v=20261204211627",
  "static/search.js?v=20261204211627", "static/watch.js?v=20261204211627", "static/deals.js?v=20261204211627",
  "static/stores.js?v=20261204211627", "static/category.js?v=20261204211627", "static/doodles-dark.svg",
  "data/changes.json?v=8b8ff11238", "data/deals.json?v=89b4af8d7d",
  "data/products.json?v=c49e33dc41", "data/c-index.json?v=869028d43c"];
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