// Applique le thème mémorisé avant le premier rendu (évite le flash). Aucun suivi : localStorage local uniquement.
(function () {
  try {
    var t = localStorage.getItem('hadhrin-theme');
    if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
    var l = localStorage.getItem('hadhrin-lang');
    if (l === 'fr') { document.documentElement.lang = 'fr'; document.documentElement.dir = 'ltr'; }
  } catch (e) {}
})();
