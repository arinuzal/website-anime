self.addEventListener("fetch", (event) => {
    // Pastikan preloadResponse diambil dan digunakan jika ada
    event.respondWith(
      (async () => {
        const preloadResponse = await event.preloadResponse;
  
        // Jika preloadResponse ada, kembalikan itu
        if (preloadResponse) {
          return preloadResponse;
        }
  
        // Jika tidak ada, lakukan fetch biasa
        return fetch(event.request);
      })()
    );
  });
  
  self.addEventListener("activate", (event) => {
    event.waitUntil(
      (async () => {
        if ("navigationPreload" in self.registration) {
          await self.registration.navigationPreload.enable();
        }
      })()
    );
  });