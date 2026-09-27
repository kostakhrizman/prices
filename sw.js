// Offline support and fast loads. Pages (navigations) come from the network when possible (fresh), and from the
// cache when there's no reception. Everything with a ?v= in its URL — scripts, styles, data — is served from the
// cache FIRST (the user, 2026-10-26): those URLs never change under the same name, so there's no need to ask the
// network. Each big data file is versioned by its own content hash (window.DATA_V / publish.py), so a publish only
// makes a phone re-download the files that actually changed, and the cache is kept across publishes.
const CACHE = "prices";                 // one cache, kept across builds (unchanged files stay)
const BUILD = "20261211211655";
const DATA_V = {"data/butcher.json": "e96186c48d", "data/c-index.json": "4006cf0de3", "data/changes.json": "6bc7d71a4e", "data/deals.json": "962526be9d", "data/facets.json": "6d918d0a7c", "data/hishook.json": "a9b343d440", "data/p-netto-052.json": "7d688d424c", "data/p-osherad-003.json": "1c92fd9fa2", "data/p-osherad-026.json": "947a8c63b7", "data/p-ramilevy-007.json": "b3a382e6d0", "data/p-victory-038.json": "e65a69ffd0", "data/products.json": "32488a4ef5"};     // {"data/products.json": "<hash>", ...}: the content-hashed data files
const CAT_V = {"data/c/0.json": "4eefd4241b", "data/c/1.json": "6c0f8fb5e8", "data/c/10.json": "fee40c9f8e", "data/c/100.json": "a344268704", "data/c/101.json": "ea3c08ebb9", "data/c/102.json": "970b1592c5", "data/c/103.json": "2cec272fce", "data/c/104.json": "c8328f92fe", "data/c/105.json": "d2aac66978", "data/c/106.json": "4d4a3da36f", "data/c/107.json": "48896ac7ef", "data/c/108.json": "3e593fa13c", "data/c/109.json": "47bce8a97f", "data/c/11.json": "4e522e2251", "data/c/110.json": "372aedc54f", "data/c/111.json": "8f67e21fe9", "data/c/112.json": "34b4444d65", "data/c/113.json": "7150e553c0", "data/c/115.json": "d8f2b8a70d", "data/c/116.json": "462348e153", "data/c/117.json": "079cf3f6c8", "data/c/118.json": "0617ab82c1", "data/c/119.json": "929d5c0a00", "data/c/12.json": "0c28b4a8c8", "data/c/120.json": "37af2a5341", "data/c/121.json": "1d50484c0c", "data/c/122.json": "a478f62f4a", "data/c/123.json": "146bce0fab", "data/c/124.json": "65d48b9657", "data/c/125.json": "765beb7a0b", "data/c/126.json": "1e907859b5", "data/c/127.json": "079dd1ca6b", "data/c/128.json": "8de6a3a9ed", "data/c/129.json": "fcee64c59b", "data/c/13.json": "0fd92971e9", "data/c/130.json": "e68b163804", "data/c/131.json": "e7373e9521", "data/c/132.json": "88274c581c", "data/c/133.json": "000e8d3f69", "data/c/134.json": "4978fd63fc", "data/c/135.json": "a4f1635c49", "data/c/136.json": "bfda18fdb3", "data/c/137.json": "a15485cd0e", "data/c/138.json": "bdaa5e539a", "data/c/139.json": "a594510dde", "data/c/14.json": "0f9bfc00d3", "data/c/15.json": "98f672591a", "data/c/16.json": "c84b452e52", "data/c/17.json": "ec208bd41f", "data/c/18.json": "b4ee722a94", "data/c/19.json": "b1cc87e3f6", "data/c/2.json": "d4de9e0e2a", "data/c/20.json": "d288290458", "data/c/21.json": "e92707c3a7", "data/c/22.json": "2e16c10f7d", "data/c/23.json": "a37528f860", "data/c/24.json": "96f4250882", "data/c/25.json": "c761f86fae", "data/c/26.json": "5666dbf643", "data/c/27.json": "9c80ce7b3b", "data/c/28.json": "25fc7d7a45", "data/c/29.json": "e5459830b5", "data/c/3.json": "04aca9dd39", "data/c/30.json": "d47fb0fa5e", "data/c/31.json": "efa28755c4", "data/c/32.json": "cdf86e89dc", "data/c/33.json": "3fefb57ec2", "data/c/34.json": "3604a99556", "data/c/35.json": "fd7aba5485", "data/c/36.json": "de66da538f", "data/c/37.json": "2c838d2f42", "data/c/38.json": "41152bb4a3", "data/c/39.json": "caed6743ff", "data/c/4.json": "f4e2c65de3", "data/c/40.json": "44ce10fc09", "data/c/41.json": "43d77e0335", "data/c/42.json": "8366daf854", "data/c/43.json": "37a3578fa4", "data/c/44.json": "2e4b50cfdd", "data/c/45.json": "184fbba490", "data/c/46.json": "bf3939e369", "data/c/47.json": "1f017e6904", "data/c/48.json": "3fe73357bb", "data/c/49.json": "a47c98db12", "data/c/5.json": "d3c1237593", "data/c/50.json": "67caf8cb5b", "data/c/51.json": "c5ebf3dad3", "data/c/52.json": "326017dfba", "data/c/53.json": "572ae7b9e1", "data/c/54.json": "f51ed8305e", "data/c/55.json": "7a16bdddf7", "data/c/56.json": "6cf4192137", "data/c/57.json": "5264374a04", "data/c/58.json": "0ff6a5f63a", "data/c/59.json": "f532a5dda1", "data/c/6.json": "39f118e0ef", "data/c/60.json": "2fe804d10e", "data/c/61.json": "b53c4aab5a", "data/c/62.json": "772e058a00", "data/c/63.json": "f6a45f1a0e", "data/c/64.json": "ae23155387", "data/c/65.json": "506e1b547e", "data/c/66.json": "6db4994be5", "data/c/67.json": "84988b4c0b", "data/c/68.json": "9f36f028a2", "data/c/69.json": "1cfe028c09", "data/c/7.json": "d60cdd11fb", "data/c/70.json": "f4632fae9e", "data/c/71.json": "bd0048f111", "data/c/72.json": "8f35b33875", "data/c/73.json": "61de84abd7", "data/c/74.json": "181cbb56c7", "data/c/75.json": "8d5d57b739", "data/c/76.json": "62a1e245fd", "data/c/77.json": "0f8eb55ba3", "data/c/78.json": "d2c2c5846a", "data/c/79.json": "80d63cdb5c", "data/c/8.json": "3c8c3c3e9d", "data/c/80.json": "c31dafe71f", "data/c/81.json": "c06055d2ac", "data/c/82.json": "227aa59b88", "data/c/83.json": "948d076660", "data/c/84.json": "7f9e11fb2e", "data/c/85.json": "de5a7b6ab5", "data/c/86.json": "dd7c704f01", "data/c/87.json": "d311df3b72", "data/c/88.json": "86821d8dba", "data/c/89.json": "f3c28da216", "data/c/9.json": "f15d08b25e", "data/c/90.json": "d3ecee076e", "data/c/91.json": "842e2db381", "data/c/92.json": "55985bddf1", "data/c/93.json": "e7bc47e628", "data/c/94.json": "cc2056d181", "data/c/95.json": "86ae469da0", "data/c/96.json": "8ee0d75055", "data/c/97.json": "3600a913ba", "data/c/98.json": "285ee0f600", "data/c/99.json": "fd99afb879"};       // {"data/c/12.json": "<hash>", ...}: one subcategory's prices each
// The shell: pages, scripts, styles, and the data a phone needs offline. ?v= makes each cache entry immutable.
const CORE = ["./", "index.html", "search.html", "basket.html", "settings.html", "scan.html", "receipt.html",
  "spending.html", "notes.html", "review.html", "deals.html", "butcher.html", "hishook.html",
  "static/scan.js?v=20261211211655", "static/receipt.js?v=20261211211655", "static/review.js?v=20261211211655",
  "static/notes.js?v=20261211211655", "static/groups.js?v=20261211211655", "static/spending.js?v=20261211211655",
  "static/receipt-upload.js?v=20261211211655", "static/compare.js?v=20261211211655", "static/avoid.js?v=20261211211655",
  "static/style.css?v=20261211211655", "static/basket.js?v=20261211211655", "static/render.js?v=20261211211655",
  "static/photo.js?v=20261211211655", "static/catpick.js?v=20261211211655", "static/basket-page.js?v=20261211211655",
  "static/search.js?v=20261211211655", "static/watch.js?v=20261211211655", "static/deals.js?v=20261211211655",
  "static/stores.js?v=20261211211655", "static/category.js?v=20261211211655", "static/doodles-dark.svg",
  "data/changes.json?v=6bc7d71a4e", "data/deals.json?v=962526be9d",
  "data/products.json?v=32488a4ef5", "data/c-index.json?v=4006cf0de3"];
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