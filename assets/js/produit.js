// Arolle, page produit.html. Sorti du HTML pour que la CSP n'autorise que des scripts
// du site (script-src 'self'), sans exception pour le code inline.
(function () {
  const A = window.Arolle;
  const main = document.getElementById("contenu");
  const p = A.parSlug(new URLSearchParams(location.search).get("p"));

  if (!p) {
    document.title = "Pièce introuvable | Arolle";
    document.querySelector('meta[name="robots"]').content = "noindex";
    main.innerHTML = `<section class="nf"><div><h1>Cette pièce n'existe pas.</h1>
      <p>Le lien est peut-être incomplet. Toute la gamme tient sur une page.</p>
      <a class="add big" href="gamme.html"><span>Voir la gamme</span></a></div></section>`;
    return;
  }

  document.title = `${p.nom} | Arolle`;
  const adr = `https://dunandchatellet.fr/arolle/produit.html?p=${encodeURIComponent(p.slug)}`;
  document.querySelector('link[rel="canonical"]').href = adr;
  document.querySelector('meta[property="og:url"]').content = adr;
  document.querySelector('meta[property="og:title"]').content = document.title;
  document.querySelector('meta[name="description"]').content = `${p.nom}, ${p.poids}, ${p.prix} € : ${p.accroche} Arolle est une marque fictive.`;

  // domaine d'usage : températures de −25 à +35 °C, altitude de 0 à 4 000 m
  const T0 = -25, T1 = 35;
  const tA = Math.max(p.tmin, T0), tB = Math.min(p.tmax, T1);
  const pct = (v, a, b) => ((v - a) / (b - a) * 100).toFixed(1) + "%";
  const tLabel = p.tmin <= -40 ? "Toutes températures" : `${A.signe(p.tmin)} à ${A.signe(p.tmax)} °C`;
  const aLabel = p.amin ? `Au-dessus de ${A.fmt(p.amin)} m` : "Toutes altitudes";

  const autres = A.PRODUITS.filter(x => x.slug !== p.slug && x.fam !== p.fam).slice(0, 3);
  const [etapeNom, etapeAlt] = p.etape.split(", ");

  main.innerHTML = `
  <section class="pband" aria-labelledby="h1">
    <div class="ph enter-photo">${A.picture(p.photo, p.alt, {eager: true, vt: "photo-" + p.slug, fx: p.fx})}</div>
    <div class="pband-in">
      <div>
        <h1 id="h1"><span class="line"><span>${p.nom}</span></span></h1>
        <p class="acc fade-up">${p.accroche}</p>
      </div>
      <div class="buybox fade-up" aria-label="Acheter">
        <div class="top"><span class="price num">${p.prix} €</span><span class="num">${p.poids}</span></div>
        <div class="qty"><span id="qlab">Quantité</span>
          <div class="step" role="group" aria-labelledby="qlab">
            <button type="button" id="moins" aria-label="Retirer un"><svg aria-hidden="true"><use href="#i-minus"/></svg></button>
            <output id="q" class="num" aria-live="polite">1</output>
            <button type="button" id="plus" aria-label="Ajouter un"><svg aria-hidden="true"><use href="#i-plus"/></svg></button>
          </div></div>
        <button class="add big" type="button" id="buy" data-add="${p.slug}" data-q="1"><svg aria-hidden="true"><use href="#i-plus"/></svg><span>Ajouter au panier</span></button>
        <small>Réf. ${p.ref}, famille <a href="gamme.html?f=${encodeURIComponent(p.fam)}">${p.fam}</a>. Marque fictive, aucun paiement.</small>
      </div>
    </div>
  </section>

  <div class="wrap">
    <section class="detail" aria-label="Description">
      <div>
        <p class="body rv">${p.texte}</p>
        <p class="where-used rv d1"><span>Dans la montée : <b class="num">${etapeAlt}</b>, ${etapeNom.charAt(0).toLowerCase() + etapeNom.slice(1)}</span><a class="ghost" style="margin-left:auto" href="index.html#montee">Voir la montée</a></p>
      </div>
      <div class="sheet">
        <h2 class="rv">Caractéristiques</h2>
        <table class="tech rv d1"><tbody>${p.specs.map(([k, v]) => `<tr><th scope="row">${k}</th><td class="num">${v}</td></tr>`).join("")}</tbody></table>
        <h2 class="rv">Domaine d'usage</h2>
        <div class="dom rv d1">
          <div class="dom-row"><span>Températures</span><div><div class="gauge" role="img" aria-label="${tLabel}"><i style="--a:${pct(tA, T0, T1)};--b:${pct(tB, T0, T1)}"></i></div>
            <div class="gauge-l num"><span>−25 °C</span><span class="gauge-v">${tLabel}</span><span>+35 °C</span></div></div></div>
          <div class="dom-row"><span>Altitude</span><div><div class="gauge" role="img" aria-label="${aLabel}"><i style="--a:${pct(p.amin, 0, 4000)};--b:100%"></i></div>
            <div class="gauge-l num"><span>0 m</span><span class="gauge-v">${aLabel}</span><span>4 000 m</span></div></div></div>
        </div>
      </div>
    </section>

    <section class="gal" aria-label="Photos">
      ${(p.objet ? [[p.objet, p.objetAlt], [p.galerie[0], ""]] : p.galerie.map(id => [id, ""])).map(([id, alt], i) => `<figure class="rv${i ? " d1" : ""}"><img src="${A.U(id, 1600)}" srcset="${A.srcset(id, [800, 1200, 1600, 2400])}" sizes="(max-width:900px) 100vw, ${i ? "40vw" : "60vw"}" alt="${alt}" loading="lazy"></figure>`).join("")}
    </section>

    <section class="side" aria-labelledby="side-h">
      <h2 id="side-h" class="rv">Dans le même sac</h2>
      <div class="tiles">${autres.map((x, i) => `<article class="tile rv${i ? " d" + i : ""}">
        <div class="pic"><img src="${A.U(x.vue, 900, 1125)}" srcset="${A.U(x.vue, 600, 750)} 600w, ${A.U(x.vue, 900, 1125)} 900w" sizes="(max-width:560px) 100vw, (max-width:1000px) 50vw, 400px" alt="${x.vueAlt}" loading="lazy"></div>
        <h3><a href="${A.lienProduit(x)}">${x.nom}</a></h3>
        <div class="meta"><span>${x.fam}</span><span class="num">${x.poids}</span></div>
        <div class="row"><span class="price num">${x.prix} €</span><button class="add" type="button" data-add="${x.slug}" aria-label="Ajouter ${x.nom} au panier"><svg aria-hidden="true"><use href="#i-plus"/></svg><span>Ajouter</span></button></div>
      </article>`).join("")}</div>
      <div style="height:var(--s9)"></div>
    </section>
  </div>`;

  // quantité
  let q = 1;
  const out = document.getElementById("q"), buy = document.getElementById("buy");
  const moins = document.getElementById("moins"), plus = document.getElementById("plus");
  function setQ(v) { q = Math.max(1, Math.min(9, v)); out.textContent = q; buy.dataset.q = q; moins.disabled = q <= 1; plus.disabled = q >= 9; }
  moins.addEventListener("click", () => setQ(q - 1));
  plus.addEventListener("click", () => setQ(q + 1));
  setQ(1);

  // la galerie se recadre doucement à l'arrivée (classe .in posée par les apparitions)
})();
