(function () {
  try {
    var root = document.documentElement;
    var stored = localStorage.getItem("gooma-theme");
    if (stored === "dark") root.classList.add("dark");
    if (stored === "light") root.classList.remove("dark");
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || sessionStorage.getItem("gooma-intro") === "1") {
      root.classList.add("intro-seen");
    }
  } catch {
    /* first paint must never depend on storage */
  }
})();
