// Arolle, page gamme.html. Sorti du HTML pour que la CSP n'autorise que des scripts
// du site (script-src 'self'), sans exception pour le code inline.
(function () {
  const A = window.Arolle;
  // altitude de chaque pièce, lue dans son étape (« La brume, 1 750 m »)
  const altDe = p => +(p.etape.split(", ")[1] || "0").replace(/\D/g, "");
  const nomDe = p => p.etape.split(", ")[0];
  const params = new URLSearchParams(location.search);
  let fam = A.FAMILLES.includes(params.get("f")) ? params.get("f") : "Tout";
  let tri = "montee";

  const chips = document.getElementById("chips");
  ["Tout", ...A.FAMILLES].forEach(f => {
    const n = f === "Tout" ? A.PRODUITS.length : A.PRODUITS.filter(p => p.fam === f).length;
    const b = document.createElement("button");
    b.type = "button"; b.dataset.f = f;
    b.innerHTML = `${f}<span class="c num">${n}</span>`;
    b.addEventListener("click", () => { fam = f; maj(true); });
    chips.appendChild(b);
  });
  document.getElementById("sort").addEventListener("change", e => { tri = e.target.value; maj(false); });

  function maj(url) {
    chips.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.f === fam));
    if (url) history.replaceState(null, "", fam === "Tout" ? "gamme.html" : "gamme.html?f=" + encodeURIComponent(fam));
    const liste = A.PRODUITS.filter(p => fam === "Tout" || p.fam === fam);
    if (tri === "prix") liste.sort((a, b) => a.prix - b.prix);
    else if (tri === "poids") liste.sort((a, b) => a.g - b.g);
    else liste.sort((a, b) => altDe(a) - altDe(b));
    document.getElementById("count").textContent = `${liste.length} pièce${liste.length > 1 ? "s" : ""}${fam === "Tout" ? "" : ", " + fam}`;
    const climb = document.getElementById("climb");
    climb.innerHTML = liste.map((p, i) => {
      const petit = i % 2 === 1;
      const img = petit
        ? `src="${A.U(p.photo, 800, 1000)}" srcset="${A.U(p.photo, 600, 750)} 600w, ${A.U(p.photo, 800, 1000)} 800w, ${A.U(p.photo, 1200, 1500)} 1200w" sizes="(max-width:900px) 100vw, 400px"`
        : `src="${A.U(p.photo, 1400, 963)}" srcset="${A.U(p.photo, 900, 619)} 900w, ${A.U(p.photo, 1400, 963)} 1400w, ${A.U(p.photo, 2000, 1375)} 2000w" sizes="(max-width:900px) 100vw, 640px"`;
      return `<li class="pal rv${petit ? " small" : ""}">
        <div class="mark" aria-hidden="true"><b class="num">${A.fmt(altDe(p))} m</b><span>${nomDe(p)}</span></div>
        <article class="body">
          <div class="pic"><img ${img} alt="${p.alt}" loading="${i < 2 ? "eager" : "lazy"}" style="view-transition-name:photo-${p.slug}"></div>
          <div class="txt">
            <h2><a href="${A.lienProduit(p)}">${p.nom}</a></h2>
            <p class="alt-inline">À <b class="num">${A.fmt(altDe(p))} m</b>, ${nomDe(p).charAt(0).toLowerCase() + nomDe(p).slice(1)}</p>
            <p class="meta"><span>${p.fam}</span><span class="num">${p.poids}</span></p>
            <p class="acc">${p.accroche}</p>
            <dl class="specs">${p.specs.slice(0, 2).map(([k, v]) => `<dt>${k}</dt><dd class="num">${v}</dd>`).join("")}</dl>
            <div class="buy"><span class="price num">${p.prix} €</span><button class="add" type="button" data-add="${p.slug}" aria-label="Ajouter ${p.nom} au panier"><svg aria-hidden="true"><use href="#i-plus"/></svg><span>Ajouter</span></button></div>
          </div>
        </article>
      </li>`;
    }).join("");
    A.apparitions(climb);
    rail();
  }

  // le rail se remplit d'or à mesure qu'on descend dans la liste
  function rail() {
    const c = document.getElementById("climb");
    const r = c.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * .6 - r.top) / r.height));
    c.style.setProperty("--p", p.toFixed(3));
  }
  addEventListener("scroll", rail, {passive: true});
  addEventListener("resize", rail);
  maj(false);
})();
