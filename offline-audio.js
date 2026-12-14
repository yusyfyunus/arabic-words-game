(() => {
  if (!("serviceWorker" in navigator) || location.protocol !== "https:") return;
  const button = document.getElementById("save-audio");
  const progress = document.getElementById("audio-progress");
  navigator.serviceWorker.ready.then(() => {
    if (navigator.serviceWorker.controller) button.hidden = false;
  });
  button.addEventListener("click", async () => {
    button.disabled = true;
    const queue = LISTEN_ITEMS.map(listenAudioUrl);
    const total = queue.length;
    let saved = 0;
    let earliest = Infinity;
    progress.textContent = "Проверяю записи…";
    async function download() {
      while (queue.length) {
        const url = queue.shift();
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 25000);
        try {
          const response = await fetch(url, { signal: controller.signal, cache: "no-store", credentials: "omit" });
          const expiry = Number(response.headers.get("X-Kalimat-Saved-Until"));
          if (response.ok && expiry > Date.now()) {
            saved++;
            earliest = Math.min(earliest, expiry);
            progress.textContent = "Сохранено " + saved + " из " + total;
          }
        } catch { /* Continue with the remaining files. */ }
        finally { clearTimeout(timeout); }
      }
    }
    await Promise.all(Array.from({ length: 4 }, download));
    progress.textContent = saved === total
      ? "Все записи сохранены. Обнови их до " + new Date(earliest).toLocaleString("ru-RU") + ". Для проверки голоса может понадобиться интернет."
      : "Сохранено " + saved + " из " + total + ". Проверь интернет и свободное место, затем попробуй ещё раз.";
    button.disabled = false;
    button.textContent = saved === total ? "Проверить записи" : "Дозагрузить записи";
  });
})();
