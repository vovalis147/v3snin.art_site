(() => {
  if (typeof IntersectionObserver === "undefined") return;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  if (motion.matches) return;
  const tiles = [...document.querySelectorAll("#gallery .tile, #projects .tile, #design .tile")];
  const pending = new Set();
  const reveal = (tile, stagger = 0, instant = false) => {
    if (!pending.delete(tile)) return;
    observer.unobserve(tile);
    if (!instant) {
      tile.style.setProperty("--reveal-delay", stagger + "ms");
      tile.classList.add("reveal-enter");
      tile.addEventListener("animationend", () => {
        tile.classList.remove("reveal-enter");
        tile.style.removeProperty("--reveal-delay");
      }, {once:true});
    }
    tile.classList.remove("reveal-waiting");
  };
  const observer = new IntersectionObserver(entries => {
    const arriving = entries.filter(e=>e.isIntersecting).sort((a,b)=>
      Math.abs(a.boundingClientRect.top-b.boundingClientRect.top)>16
        ? a.boundingClientRect.top-b.boundingClientRect.top
        : a.boundingClientRect.left-b.boundingClientRect.left);
    arriving.forEach((entry,i)=>reveal(entry.target,Math.min(i*24,72)));
  },{rootMargin:"0px 0px 56px 0px",threshold:.035});
  const prewarm = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const image = entry.target.querySelector(".media-slot > img");
      if (image) image.decode?.().catch(()=>{});
      prewarm.unobserve(entry.target);
    }
  }, {rootMargin:"210px 0px 540px 0px"});
  for(const tile of tiles){
    if(tile.getBoundingClientRect().top < innerHeight-30) continue;
    pending.add(tile);
    tile.classList.add("reveal-waiting");
    observer.observe(tile);
    prewarm.observe(tile);
    tile.addEventListener("focusin",()=>reveal(tile,0,true),{once:true});
  }
  motion.addEventListener?.("change",()=>{
    if(motion.matches) {
      for(const t of pending) reveal(t,0,true);
      for(const t of tiles) t.classList.remove("reveal-enter");
      observer.disconnect();
      prewarm.disconnect();
    }
  });
})();
