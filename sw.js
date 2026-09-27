// Offline support and fast loads. Pages (navigations) come from the network when possible (fresh), and from the
// cache when there's no reception. Everything with a ?v= in its URL — scripts, styles, data — is served from the
// cache FIRST (the user, 2026-10-26): those URLs never change under the same name, so there's no need to ask the
// network. Each big data file is versioned by its own content hash (window.DATA_V / publish.py), so a publish only
// makes a phone re-download the files that actually changed, and the cache is kept across publishes.
const CACHE = "prices";                 // one cache, kept across builds (unchanged files stay)
const BUILD = "20270101211749";
const DATA_V = {"data/basket-idea.json": "16200a790e", "data/butcher.json": "c36fd271e3", "data/c-index.json": "be3dfbd1c4", "data/changes.json": "c32850d94c", "data/deals.json": "ae67070c03", "data/facets.json": "eb46a15a61", "data/hishook.json": "daff17c7ff", "data/p-netto-052.json": "b018d0b3a3", "data/p-osherad-003.json": "fbcf1e8b50", "data/p-osherad-026.json": "bf2cf953c6", "data/p-ramilevy-007.json": "8af6284063", "data/p-victory-038.json": "9f9388ef5c", "data/products.json": "709541baa0"};     // {"data/products.json": "<hash>", ...}: the content-hashed data files
const CAT_V = {"data/c/0.json": "3072e118e5", "data/c/1.json": "53c6fa9c60", "data/c/10.json": "5cd3c34d34", "data/c/100.json": "7f5b7c8500", "data/c/101.json": "284c8be792", "data/c/102.json": "ac9232efda", "data/c/103.json": "20f3f47688", "data/c/104.json": "71191474a1", "data/c/105.json": "0e7a5d7fc7", "data/c/106.json": "6d8af4b9c1", "data/c/107.json": "fda60a1338", "data/c/108.json": "e7c76e186f", "data/c/109.json": "5c5e5a56b2", "data/c/11.json": "a4ca581326", "data/c/110.json": "6c7412082b", "data/c/111.json": "c50c338051", "data/c/112.json": "6785062459", "data/c/113.json": "0a97073b8f", "data/c/115.json": "6735f300f8", "data/c/116.json": "7b8818351e", "data/c/117.json": "364d6b48b6", "data/c/118.json": "a75d5f0795", "data/c/119.json": "0d6fa3a5eb", "data/c/12.json": "9af53cad3d", "data/c/120.json": "4ee68f4ecb", "data/c/121.json": "4b2673dab9", "data/c/122.json": "1e162973bc", "data/c/123.json": "a6d4bf3d0f", "data/c/124.json": "97ad25532a", "data/c/125.json": "f46b2cae7d", "data/c/126.json": "d0d112c06b", "data/c/127.json": "9a8ea96f19", "data/c/128.json": "1666219393", "data/c/129.json": "d546b742c3", "data/c/13.json": "f53cdc7de8", "data/c/130.json": "a3cfd97d82", "data/c/131.json": "a9e3442fec", "data/c/132.json": "9bf6ea5c58", "data/c/133.json": "b2de4a7acc", "data/c/134.json": "315b462a44", "data/c/135.json": "dc44cd8d82", "data/c/136.json": "877f67f2dd", "data/c/137.json": "bdfc92e453", "data/c/138.json": "2638f662fd", "data/c/139.json": "56430e69de", "data/c/14.json": "06770b1e49", "data/c/15.json": "19062ff730", "data/c/16.json": "18d09fce3c", "data/c/17.json": "960302070b", "data/c/18.json": "7bc5625295", "data/c/19.json": "8db74656db", "data/c/2.json": "c0dc28d303", "data/c/20.json": "529fbeb0fd", "data/c/21.json": "a392be5c74", "data/c/22.json": "81ff073ec1", "data/c/23.json": "7237e45eba", "data/c/24.json": "a1d02fe5ff", "data/c/25.json": "ae92b2ddc6", "data/c/26.json": "31f0eac479", "data/c/27.json": "bacabdf7b2", "data/c/28.json": "363454bacd", "data/c/29.json": "ba06046ac5", "data/c/3.json": "3141571b55", "data/c/30.json": "ac0bebf891", "data/c/31.json": "de07c4b964", "data/c/32.json": "62f422816d", "data/c/33.json": "9b062c6b57", "data/c/34.json": "985ccf1731", "data/c/35.json": "d2435a60ba", "data/c/36.json": "b0541f555b", "data/c/37.json": "c1733eb8ed", "data/c/38.json": "da09245e9a", "data/c/39.json": "bb826e43f2", "data/c/4.json": "f032c6d32d", "data/c/40.json": "3458212257", "data/c/41.json": "372a0f5f4c", "data/c/42.json": "8d335ccb02", "data/c/43.json": "a86c6e7072", "data/c/44.json": "783b2dc6c9", "data/c/45.json": "1aa9962c7e", "data/c/46.json": "2c3d86b5d1", "data/c/47.json": "1988c09b20", "data/c/48.json": "3771008a30", "data/c/49.json": "306c92869a", "data/c/5.json": "cdd928a233", "data/c/50.json": "01a3d13124", "data/c/51.json": "9a99039ac4", "data/c/52.json": "0b72be1f1b", "data/c/53.json": "24f9a7285d", "data/c/54.json": "4e35e7ab4b", "data/c/55.json": "af127226c2", "data/c/56.json": "ddffd3b5aa", "data/c/57.json": "e4448301c3", "data/c/58.json": "0023560700", "data/c/59.json": "9951b988dd", "data/c/6.json": "b300cafe7c", "data/c/60.json": "65ec00289b", "data/c/61.json": "145d90606b", "data/c/62.json": "4dd4409fa0", "data/c/63.json": "11ddb661f7", "data/c/64.json": "a395937dc5", "data/c/65.json": "5ef5353623", "data/c/66.json": "f9eea7f287", "data/c/67.json": "61155b0e03", "data/c/68.json": "921d7ed6c1", "data/c/69.json": "23bd231704", "data/c/7.json": "281c9c4835", "data/c/70.json": "4216412012", "data/c/71.json": "1e5f358ef8", "data/c/72.json": "1a01051632", "data/c/73.json": "0692a4c840", "data/c/74.json": "e4e72104c5", "data/c/75.json": "8896682e0f", "data/c/76.json": "fbbffbade5", "data/c/77.json": "8e1a1b970b", "data/c/78.json": "effc5a4fde", "data/c/79.json": "4f4088c7bc", "data/c/8.json": "5ec616a182", "data/c/80.json": "acaa7d3556", "data/c/81.json": "b37238aa37", "data/c/82.json": "9ced61658c", "data/c/83.json": "4f4924291e", "data/c/84.json": "9a13192489", "data/c/85.json": "07db7e179a", "data/c/86.json": "001abfa9f7", "data/c/87.json": "098036c816", "data/c/88.json": "1429e9f470", "data/c/89.json": "6ce1de9413", "data/c/9.json": "360997f112", "data/c/90.json": "4d27856f50", "data/c/91.json": "ec5320af54", "data/c/92.json": "183a615808", "data/c/93.json": "033a5fc54d", "data/c/94.json": "58bc959c00", "data/c/95.json": "947dc51371", "data/c/96.json": "bd80aaebf7", "data/c/97.json": "eaf5dffec7", "data/c/98.json": "ee3b423895", "data/c/99.json": "a71f6d1c9f"};       // {"data/c/12.json": "<hash>", ...}: one subcategory's prices each
// The shell: pages, scripts, styles, and the data a phone needs offline. ?v= makes each cache entry immutable.
const CORE = ["./", "index.html", "search.html", "basket.html", "settings.html", "scan.html", "receipt.html",
  "spending.html", "notes.html", "review.html", "deals.html", "butcher.html", "hishook.html",
  "static/scan.js?v=20270101211749", "static/receipt.js?v=20270101211749", "static/review.js?v=20270101211749",
  "static/notes.js?v=20270101211749", "static/groups.js?v=20270101211749", "static/spending.js?v=20270101211749",
  "static/receipt-upload.js?v=20270101211749", "static/compare.js?v=20270101211749", "static/avoid.js?v=20270101211749",
  "static/style.css?v=20270101211749", "static/basket.js?v=20270101211749", "static/render.js?v=20270101211749",
  "static/photo.js?v=20270101211749", "static/catpick.js?v=20270101211749", "static/basket-page.js?v=20270101211749",
  "static/search.js?v=20270101211749", "static/watch.js?v=20270101211749", "static/deals.js?v=20270101211749",
  "static/stores.js?v=20270101211749", "static/category.js?v=20270101211749", "static/doodles-dark.svg",
  "data/changes.json?v=c32850d94c", "data/deals.json?v=ae67070c03",
  "data/products.json?v=709541baa0", "data/c-index.json?v=be3dfbd1c4"];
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