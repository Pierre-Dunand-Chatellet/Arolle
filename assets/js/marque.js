// Arolle, page marque.html. Sorti du HTML pour que la CSP n'autorise que des scripts
// du site (script-src 'self'), sans exception pour le code inline.
document.querySelectorAll(".ph[data-photo]").forEach(ph => { ph.innerHTML = Arolle.picture(ph.dataset.photo, ph.dataset.alt); });
