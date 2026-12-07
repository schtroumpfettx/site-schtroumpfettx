// Applique le thème choisi avant l'affichage (évite le flash). Aucun cookie : localStorage uniquement.
(function () {
  try {
    var t = localStorage.getItem("theme");
    if (t === "light" || t === "dark") document.documentElement.setAttribute("data-theme", t);
  } catch (e) {}
})();
