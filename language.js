(() => {
  const keys = ["ru", "en"];
  const key = "v3snin-language";
  const urls = new URL(location.href);
  const links = [...document.querySelectorAll("[data-language]")];
  const text = [...document.querySelectorAll("[data-ru]")].map(el => [el, el.textContent, el.dataset.ru]);
  const localAttrs = [["data-ru-label", "aria-label"], ["data-ru-title", "title"], ["data-ru-alt","data-alt"]];
  const attrs = localAttrs.flatMap(([source, target]) =>
    [...document.querySelectorAll("[" + source + "]")].map(el => [el, target, el.getAttribute(target), el.getAttribute(source)]));
  const titleEn = document.title;
  const meta = document.querySelector('meta[name="description"]');
  const descriptionEn = meta.content;
  const readChoice = () => { try { return localStorage.getItem(key); } catch { return null; } };
  const save = lang => { try { localStorage.setItem(key, lang); } catch {} };
  const urlChoice = urls.searchParams.get("lang");
  const browser = (navigator.languages?.[0] || navigator.language || "").toLowerCase();
  const pick = (...options) => options.find(x => keys.includes(x)) || "en";
  function apply(lang) {
    document.documentElement.lang = lang;
    for (const [el, en, ru] of text) el.textContent = lang === "ru" ? ru : en;
    for (const [el, attr, en, ru] of attrs) {
      const value = lang === "ru" ? ru : en;
      el.setAttribute(attr, value);
      if (attr === "data-alt" && el.querySelector("img")) el.querySelector("img").alt = value;
    }
    document.title = lang === "ru" ? "V3SNIN.ART — обложки, принты и иллюстрации" : titleEn;
    meta.content = lang === "ru" ? "V3SNIN.ART — обложки для музыки, принты для одежды и иллюстрации для печати." : descriptionEn;
    for (const link of links) {
      if (link.dataset.language === lang) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
  }
  for (const link of links) {
    const destination = new URL(location.href);
    destination.searchParams.set("lang", link.dataset.language);
    link.href = destination.href;
    link.addEventListener("click", event => {
      if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const language = link.dataset.language;
      save(language);
      try { history.replaceState(null, "", link.href); } catch {}
      apply(language);
    });
  }
  if (keys.includes(urlChoice)) save(urlChoice);
  apply(pick(urlChoice, readChoice(), /^ru(?:-|$)/.test(browser) ? "ru" : "en"));
})();
