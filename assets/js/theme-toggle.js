// Bouton jour / nuit. Sombre par défaut (DA « Opération furtive ») ; le mode jour reste disponible.
// Aucun cookie : le choix est gardé dans localStorage seulement.
(function () {
  var root = document.documentElement;
  var btn = document.querySelector(".theme-toggle");
  if (!btn) return;
  function current() { return root.getAttribute("data-theme") === "light" ? "light" : "dark"; }
  function sync() { btn.setAttribute("aria-pressed", current() === "dark" ? "true" : "false"); }
  btn.addEventListener("click", function () {
    var next = current() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    sync();
  });
  sync();
})();
