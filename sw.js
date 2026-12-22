/* Jit Learning Live service worker.
   এই ফাইল বদলালেই সবার অ্যাপে "নতুন আপডেট এসেছে" বার দেখাবে।
   নতুন index.html দেওয়ার সময় নিচের V-এর সংখ্যা একটা বাড়িয়ে দিন। */
const V = "jll-v25";

self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(caches.open(V).then(c => c.addAll(["./", "./index.html"])).catch(() => {}));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  // Firebase-এর ডেটা/লগইন কল ছোঁব না। শুধু নিজের ফাইল আর Firebase JS ফাইল।
  if (u.origin !== location.origin && u.hostname !== "www.gstatic.com") return;
  const timeout = new Promise((_, rej) => setTimeout(rej, 6000));
  e.respondWith(
    Promise.race([fetch(r), timeout])
      .then(res => {
        if (res && res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)).catch(() => {}); }
        return res;
      })
      .catch(() => caches.match(r).then(m => m || (r.mode === "navigate" ? caches.match("./index.html") : Response.error())))
  );
});
