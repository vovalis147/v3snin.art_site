(() => {
  const bar = document.querySelector(".compact-nav");
  if (!bar) return;
  let last = Math.max(0, window.scrollY), frame = 0;
  const update = () => {
    frame = 0;
    const y = Math.max(0, Math.min(window.scrollY, document.documentElement.scrollHeight - window.innerHeight));
    const delta = y - last;
    if (y < 9) bar.classList.remove("nav-tucked");
    else if (delta > -5 && delta < 10) return;
    else bar.classList.toggle("nav-tucked", delta > 0 && y > bar.offsetHeight);
    last = y;
  };
  window.addEventListener("scroll", () => {
    if (!frame) frame = requestAnimationFrame(update);
  }, {passive:true});
})();
