/* Language: same choice and storage as the homepage */
(function(){
  const root = document.documentElement;
  function setLang(l){
    root.dataset.lang = l; root.lang = l === "fr" ? "fr-CA" : "en-CA";
    const t = root.dataset[l === "fr" ? "titleFr" : "titleEn"]; if (t) document.title = t;
    try { localStorage.setItem("stl-lang", l); } catch (e) {}
    const u = new URL(location); u.searchParams.set("lang", l); history.replaceState(null, "", u);
    document.querySelectorAll("a[data-keep-lang]").forEach(a => {
      const h = new URL(a.getAttribute("href"), location); h.searchParams.set("lang", l);
      a.href = h.pathname + h.search + h.hash;
    });
  }
  let l = new URLSearchParams(location.search).get("lang");
  if (!l) { try { l = localStorage.getItem("stl-lang"); } catch (e) {} }
  if (!l) l = (navigator.language || "en").toLowerCase().startsWith("fr") ? "fr" : "en";
  setLang(l === "fr" ? "fr" : "en");
  document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.set)));
})();
