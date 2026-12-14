// Set an entry to a path relative to index.html, such as "assets/artworks/spectral-figures.webp".
// Optional responsive format: { src: "assets/artworks/full.webp", srcset: "assets/artworks/medium.webp 800w, assets/artworks/full.webp 2400w", alt: "…" }.
const artwork = {
  "spectral-figures": {"src": "assets/artworks/digital-art/spectral-figures.png", "srcset": "assets/artworks/digital-art/spectral-figures-preview.png 1800w, assets/artworks/digital-art/spectral-figures.png 3500w"},
  "liquid-memory": {"src": "assets/artworks/digital-art/liquid-memory.png", "srcset": "assets/artworks/digital-art/liquid-memory-preview.png 1800w, assets/artworks/digital-art/liquid-memory.png 3500w"},
  "inner-architecture": {"src": "assets/artworks/digital-art/inner-architecture.png", "srcset": "assets/artworks/digital-art/inner-architecture-preview.png 1800w, assets/artworks/digital-art/inner-architecture.png 3000w"},
  "transition": {"src": "assets/artworks/digital-art/transition.png", "srcset": "assets/artworks/digital-art/transition-preview.png 1800w, assets/artworks/digital-art/transition.png 3500w"},
  "organic-system": {"src": "assets/artworks/digital-art/organic-system.jpg", "srcset": "assets/artworks/digital-art/organic-system-preview.jpg 1800w, assets/artworks/digital-art/organic-system.jpg 9000w"},
  "mutation": {"src": "assets/artworks/digital-art/mutation.jpg", "srcset": "assets/artworks/digital-art/mutation-preview.jpg 1800w, assets/artworks/digital-art/mutation.jpg 3000w"},
  "zodiac-cover": "assets/artworks/zodiac/zodiac-cover.jpg",
  "zodiac-merch-black": "assets/artworks/zodiac/zodiac-merch-black.png",
  "zodiac-print": "assets/artworks/zodiac/zodiac-print.jpg",
  "zodiac-merch-white": "assets/artworks/zodiac/zodiac-merch-white.png",
  "skrima-cover": {"src": "assets/artworks/skrima/skrima-cover.png", "srcset": "assets/artworks/skrima/skrima-cover-preview.png 1800w, assets/artworks/skrima/skrima-cover.png 3500w"},
  "skrima-merch-white": "assets/artworks/skrima/skrima-merch-white.jpg",
  "skrima-print": "assets/artworks/skrima/skrima-print.jpg",
  "skrima-merch-black": "assets/artworks/skrima/skrima-merch-black.jpg",
  "scarf-original": {"src": "assets/artworks/panoramas/scarf-original.png", "srcset": "assets/artworks/panoramas/scarf-original-preview.png 1800w, assets/artworks/panoramas/scarf-original.png 9000w"},
  "scarf-application": "assets/artworks/panoramas/scarf-application.png",
  "dreams-original": {"src": "assets/artworks/panoramas/dreams-original.png", "srcset": "assets/artworks/panoramas/dreams-original-preview.png 1800w, assets/artworks/panoramas/dreams-original.png 9000w"},
  "dreams-coloring": {"src": "assets/artworks/panoramas/dreams-coloring.png", "srcset": "assets/artworks/panoramas/dreams-coloring-preview.png 1800w, assets/artworks/panoramas/dreams-coloring.png 3597w"},
  "fluid-original": {"src": "assets/artworks/panoramas/fluid-original.png", "srcset": "assets/artworks/panoramas/fluid-original-preview.png 1800w, assets/artworks/panoramas/fluid-original.png 8993w"},
  "fluid-application": "assets/artworks/panoramas/fluid-application.png",
};

const optimizedWidths = {"spectral-figures":{"640":640,"1150":1150},"liquid-memory":{"640":640,"1150":1150},"inner-architecture":{"640":640,"1150":1150},"transition":{"640":640,"1150":1150},"organic-system":{"640":640,"1150":1150},"mutation":{"640":640,"1150":1150},"zodiac-cover":{"640":611,"1150":1098},"zodiac-merch-black":{"640":480,"1150":862},"zodiac-print":{"640":640,"1150":1150},"zodiac-merch-white":{"640":479,"1150":861},"skrima-cover":{"640":640,"1150":1150},"skrima-merch-white":{"640":480,"1150":862},"skrima-print":{"640":640,"1150":1150},"skrima-merch-black":{"640":512,"1150":920},"scarf-original":{"640":640,"1150":1150},"scarf-application":{"640":640,"1150":1150},"dreams-original":{"640":640,"1150":1150},"dreams-coloring":{"640":640,"1150":1150},"fluid-original":{"640":640,"1150":1150},"fluid-application":{"640":640,"1150":1150}};
for (const slot of document.querySelectorAll("[data-artwork]")) {
  const entry = artwork[slot.dataset.artwork];
  if (!entry) continue;

  const source = typeof entry === "string" ? { src: entry } : entry;
  const image = document.createElement("img");
  image.alt = source.alt ?? slot.dataset.alt;
  image.loading = slot.closest(".hero") ? "eager" : "lazy";
  if (image.loading === "eager") image.fetchPriority = "high";
  image.decoding = "async";
  const key = slot.dataset.artwork;
  const path = "assets/optimized/" + key, widths = optimizedWidths[key];
  image.dataset.original = path + "-detail.jpg";
  image.sizes = (image.loading === "lazy" ? "auto, " : "") + Math.max(200, Math.ceil(slot.getBoundingClientRect().width)) + "px";
  if (widths["640"] < widths["1150"]) image.srcset = path + "-640.jpg " + widths["640"] + "w, " + path + "-1150.jpg " + widths["1150"] + "w";
  image.src = path + "-1150.jpg";
  const inGallery = !!slot.closest("#gallery");
  const inPanorama = !!slot.closest("#design");
  if (inGallery || inPanorama) {
    const detailsWidth = inGallery ? 2400 : 3000;
    // Reserve extra image pixels for the digital gallery's hover zoom.
    const fallback = inGallery
      ? "(max-width: 760px) calc((100vw - clamp(36px, 7.2vw, 136px) - 10px) * .625), min(calc((100vw - clamp(36px, 5vw, 100px) - 2 * clamp(13px, 2.15vw, 33px)) * .417), 773px)"
      : "(max-width: 1100px) calc(100vw - 68px), (max-width: 2000px) 46vw, 925px";
    image.sizes = (inGallery ? "" : "auto, ") + fallback;
    image.srcset += ", " + path + "-detail.jpg " + detailsWidth + "w";
  }
  if (key === "zodiac-cover" || key === "skrima-cover") {
    image.srcset += ", " + path + "-detail.jpg " + (key === "zodiac-cover" ? 2291 : 2400) + "w";
  }
  if (slot.closest(".hero")) {
    image.srcset = "assets/optimized/spectral-hero-1140.jpg 1140w, assets/optimized/spectral-hero-2280.jpg 2280w";
    image.sizes = "(max-width: 760px) 100vw, min(68vw, 880px)";
    image.src = "assets/optimized/spectral-hero-1140.jpg";
  }
  slot.append(image);
}


(() => {
  const sources = [...document.querySelectorAll("[data-artwork]")].flatMap(slot => {
    const image = slot.querySelector("img");
    return image ? [{slot, image}] : [];
  });
  if (!sources.length) return;
  const dialog = document.createElement("dialog");
  dialog.className = "artwork-viewer";
  dialog.setAttribute("aria-labelledby", "artwork-viewer-title");
  dialog.innerHTML = `<button type="button" class="artwork-viewer-close" autofocus>×</button>
    <div class="artwork-viewer-stage" tabindex="0" aria-describedby="artwork-viewer-help"><img alt="" draggable="false"></div>
    <footer class="artwork-viewer-caption"><button type="button" class="artwork-viewer-prev" hidden>←</button>
      <div class="artwork-viewer-meta"><h2 class="artwork-viewer-title" id="artwork-viewer-title"></h2><span class="artwork-viewer-count" hidden></span></div>
      <button type="button" class="artwork-viewer-next" hidden>→</button></footer>
    <p class="visually-hidden" id="artwork-viewer-help"></p>`;
  document.body.append(dialog);

  const title = dialog.querySelector("h2");
  const help = dialog.querySelector("#artwork-viewer-help");
  const close = dialog.querySelector(".artwork-viewer-close");
  const stage = dialog.querySelector(".artwork-viewer-stage");
  const full = stage.querySelector("img");
  const ru = () => document.documentElement.lang === "ru";
  const prev = dialog.querySelector(".artwork-viewer-prev");
  const next = dialog.querySelector(".artwork-viewer-next");
  const count = dialog.querySelector(".artwork-viewer-count");
  let group = [], selected = 0, trigger = null;
  function dismiss() { if (dialog.open) dialog.close(); }
  function showArtwork(index) {
    selected = (index + group.length) % group.length;
    const {image} = group[selected];
    resetZoom();
    title.textContent = image.alt;
    full.alt = image.alt;
    fitViewer(image.naturalWidth || 900, image.naturalHeight || 900);
    const preview = image.currentSrc || image.src;
    const detail = image.dataset.original;
    full.src = preview;
    if (preview !== new URL(detail, document.baseURI).href) {
      const upgrade = new Image();
      upgrade.src = detail;
      upgrade.decode().then(() => {
        if (dialog.open && group[selected]?.image === image) full.src = detail;
      }).catch(() => {});
    }
    prev.hidden = next.hidden = count.hidden = group.length < 2;
    prev.setAttribute("aria-label", ru() ? "Предыдущая работа" : "Previous artwork");
    next.setAttribute("aria-label", ru() ? "Следующая работа" : "Next artwork");
    count.textContent = (selected + 1) + " / " + group.length;
  }
  function step(amount) {
    if (group.length < 2) return;
    showArtwork(selected + amount);
  }
  prev.addEventListener("click", () => step(-1));
  next.addEventListener("click", () => step(1));
  dialog.addEventListener("keydown", event => {
    if(group.length < 2 || stage.classList.contains("is-zoomed")) return;
    if(event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();step(event.key === "ArrowRight" ? 1 : -1);
  });
  let tap = null;
  let lastTouchZoom = -Infinity;
  const limit = (value, lower, upper) => Math.max(lower, Math.min(upper, value));
  function fitViewer(width, height) {
    if (!width || !height) return;
    const photoWidth = Math.min(1240, window.innerWidth - 36);
    const photoHeight = Math.max(72, Math.min(940, window.innerHeight * 0.91 - 48));
    const scale = Math.min(photoWidth / width, photoHeight / height, 1);
    dialog.style.setProperty("--viewer-photo-width", Math.floor(width * scale) + "px");
    dialog.style.setProperty("--viewer-photo-height", Math.floor(height * scale) + "px");
  }
  full.addEventListener("load", () => fitViewer(full.naturalWidth, full.naturalHeight));
  window.addEventListener("resize", () => {
    if (!dialog.open) return;
    resetZoom();
    fitViewer(full.naturalWidth, full.naturalHeight);
  });
  function resetZoom() {
    stage.classList.remove("is-zoomed");
    full.style.removeProperty("--zoom-width");
    stage.scrollTo(0, 0);
    tap = null;
  }
  function toggleZoom(clientX, clientY) {
    if (stage.classList.contains("is-zoomed")) { resetZoom(); return; }
    if (!full.complete || !full.naturalWidth) return;
    const photo = full.getBoundingClientRect();
    const frame = stage.getBoundingClientRect();
    if (!photo.width || !photo.height) return;
    const x = clientX ?? photo.left + photo.width / 2;
    const y = clientY ?? photo.top + photo.height / 2;
    const fractionX = limit((x - photo.left) / photo.width, 0, 1);
    const fractionY = limit((y - photo.top) / photo.height, 0, 1);
    const scale = 2.4;
    full.style.setProperty("--zoom-width", photo.width * scale + "px");
    stage.classList.add("is-zoomed");
    const zoomed = full.getBoundingClientRect();
    stage.scrollLeft = zoomed.left - frame.left + fractionX * zoomed.width - (x - frame.left);
    stage.scrollTop = zoomed.top - frame.top + fractionY * zoomed.height - (y - frame.top);
  }
  full.addEventListener("dblclick", event => {
    event.preventDefault();
    if (performance.now() - lastTouchZoom > 500) toggleZoom(event.clientX, event.clientY);
  });
  let touchStart = null;
  full.addEventListener("pointerdown", event => {
    if (event.pointerType === "touch" && event.isPrimary)
      touchStart = {x: event.clientX, y: event.clientY};
  });
  full.addEventListener("pointercancel", () => { touchStart = null; tap = null; });
  full.addEventListener("pointerup", event => {
    if (event.pointerType !== "touch" || !event.isPrimary || !touchStart) return;
    const start = touchStart;
    touchStart = null;
    const dx = event.clientX-start.x, dy = event.clientY-start.y;
    if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)*1.35 && !stage.classList.contains("is-zoomed")) {
      tap = null; step(dx < 0 ? 1 : -1); return;
    }
    if (Math.hypot(dx, dy) > 12) { tap = null; return; }
    const now = performance.now();
    if (tap && now - tap.time < 340 && Math.hypot(event.clientX - tap.x, event.clientY - tap.y) < 32) {
      lastTouchZoom = now;
      toggleZoom(event.clientX, event.clientY);
    } else tap = {time: now, x: event.clientX, y: event.clientY};
  });
  stage.addEventListener("keydown", event => {
    if ((event.key === "Enter" || event.key === " ") && !event.repeat) {
      event.preventDefault();
      toggleZoom();
    }
  });
  close.addEventListener("click", dismiss);
  dialog.addEventListener("cancel", event => { event.preventDefault(); dismiss(); });
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)
      dismiss();
  });
  dialog.addEventListener("close", () => {
    resetZoom();
    group = [];
    full.removeAttribute("src");
    trigger?.focus({preventScroll:true});
  });
  for (const {slot, image} of sources) {
    const link = document.createElement("a");
    link.className = "artwork-trigger";
    link.href = image.dataset.original;
    link.target = "_blank";
    link.rel = "noopener";
    const updateLabel = () => link.setAttribute("aria-label", (ru() ? "Открыть работу: " : "View artwork: ") + image.alt);
    updateLabel();
    const observer = new MutationObserver(updateLabel);
    observer.observe(image, {attributes:true, attributeFilter:["alt"]});
    link.addEventListener("click", event => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.showModal) return;
      event.preventDefault();
      trigger = link;
      const container = slot.closest(".case, .gallery, .pair");
      group = sources.filter(item => container ? container.contains(item.slot) : item.slot === slot);
      showArtwork(group.findIndex(item => item.slot === slot));
      close.setAttribute("aria-label", ru() ? "Закрыть" : "Close");
      help.textContent = ru()
        ? "Листай работы свайпом или стрелками. Двойное нажатие или Enter приближает рисунок."
        : "Swipe or use arrow keys to browse. Double-tap or press Enter to zoom.";
      lastTouchZoom = -Infinity;
      dialog.showModal();
      resetZoom();
    });
    slot.append(link);
  }
})();
