// Met en avant le bouton de téléchargement du système de la personne qui visite.
(function () {
  var plateforme = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || navigator.userAgent || '';
  var os = /win/i.test(plateforme) ? 'windows' : /mac|iphone|ipad/i.test(plateforme) ? 'mac' : null;
  if (!os) return;
  var boutons = document.querySelectorAll('[data-telechargements] .bouton');
  for (var i = 0; i < boutons.length; i++) {
    boutons[i].classList.toggle('principal', boutons[i].getAttribute('data-os') === os);
  }
  if (os === 'windows') {
    var conteneur = document.querySelector('[data-telechargements]');
    var win = conteneur.querySelector('[data-os="windows"]');
    conteneur.insertBefore(win, conteneur.firstChild);
  }
})();
