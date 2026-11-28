// Arolle, page panier.html. Sorti du HTML pour que la CSP n'autorise que des scripts
// du site (script-src 'self'), sans exception pour le code inline.
(function () {
  const A = window.Arolle, P = A.panier;
  const zone = document.getElementById("zone");
  const kg = g => g >= 1000 ? (g / 1000).toLocaleString("fr-FR", {maximumFractionDigits: 2}) + " kg" : g + " g";

  function rendre() {
    const lignes = P.lignes();
    const n = P.nombre();
    document.getElementById("h1sub").textContent = n ? `${n} article${n > 1 ? "s" : ""} prêt${n > 1 ? "s" : ""} pour la montée.` : "";
    if (!lignes.length) {
      zone.innerHTML = `<section class="empty"><h2>Le sac est vide.</h2>
        <p>Commence par la montée : chaque étape montre la pièce qui sert à cette altitude.</p>
        <a class="add big" href="gamme.html"><span>Voir la gamme</span></a></section>`;
      return;
    }
    const g = lignes.reduce((s, l) => s + l.q * l.p.g, 0);
    zone.innerHTML = `<div class="cart-grid">
      <ul class="lines" aria-label="Articles du panier">${lignes.map(({p, q}) => `<li class="ln" data-s="${p.slug}">
        <div class="im"><img src="${A.U(p.vue, 200, 250)}" srcset="${A.U(p.vue, 200, 250)} 1x, ${A.U(p.vue, 400, 500)} 2x" alt="" loading="lazy"></div>
        <div><b><a href="${A.lienProduit(p)}">${p.nom}</a></b><span class="sub num">${p.prix} €, ${p.poids}</span></div>
        <div class="step" role="group" aria-label="Quantité de ${p.nom}">
          <button type="button" data-d="-1" aria-label="Retirer un" ${q <= 1 ? "disabled" : ""}><svg aria-hidden="true"><use href="#i-minus"/></svg></button>
          <output class="num">${q}</output>
          <button type="button" data-d="1" aria-label="Ajouter un" ${q >= 9 ? "disabled" : ""}><svg aria-hidden="true"><use href="#i-plus"/></svg></button></div>
        <span class="lt num">${A.fmt(q * p.prix)} €</span>
        <button class="rm" type="button" data-rm aria-label="Retirer ${p.nom} du panier"><svg aria-hidden="true"><use href="#i-x"/></svg></button>
      </li>`).join("")}</ul>
      <aside class="sum" aria-labelledby="sum-h">
        <h2 id="sum-h">Récapitulatif</h2>
        <dl>
          <dt>Articles</dt><dd class="num">${n}</dd>
          <dt>Sur le dos</dt><dd class="num">${kg(g)}</dd>
          <dt>Livraison</dt><dd>Aucune, marque fictive</dd>
          <dt class="tot">Total</dt><dd class="tot v num">${A.fmt(P.total())} €</dd>
        </dl>
        <button class="add big off" type="button" disabled aria-describedby="why">Commander</button>
        <p id="why">Arolle est une marque inventée pour un portfolio : aucune commande ni paiement n'est possible. Le panier reste dans ce navigateur.</p>
        <button class="clear" type="button" data-clear>Vider le sac</button>
      </aside></div>`;
  }

  zone.addEventListener("click", e => {
    const li = e.target.closest(".ln");
    const d = e.target.closest("[data-d]");
    if (d && li) { const l = P.lignes().find(x => x.p.slug === li.dataset.s); P.regler(li.dataset.s, l.q + +d.dataset.d); rendre(); focusSur(li.dataset.s, d.dataset.d === "1" ? 2 : 0); return; }
    if (e.target.closest("[data-rm]") && li) {
      const nom = A.parSlug(li.dataset.s).nom;
      li.classList.add("out");
      setTimeout(() => { P.regler(li.dataset.s, 0); rendre(); A.dire(`${nom} retiré du panier`); const f = document.querySelector(".ln .rm, .empty a"); if (f) f.focus(); }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 320);
      return;
    }
    if (e.target.closest("[data-clear]")) { P.vider(); rendre(); A.dire("Le sac est vide"); }
  });
  function focusSur(slug, i) { const b = document.querySelectorAll(`.ln[data-s="${slug}"] .step button`)[i ? 1 : 0]; if (b && !b.disabled) b.focus(); }
  document.addEventListener("panier", () => A.majBarre(false));
  rendre();
})();
