// Applique la langue mémorisée avant le premier rendu (évite le flash). Aucun suivi : localStorage local uniquement.
(function () {
  try {
    localStorage.removeItem('hadhrin-theme'); // ancien réglage clair/sombre, retiré
    var l = localStorage.getItem('hadhrin-lang');
    if (l === 'fr') { document.documentElement.lang = 'fr'; document.documentElement.dir = 'ltr'; }
  } catch (e) {}
})();
