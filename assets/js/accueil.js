/* Arolle : accueil. Photos des étapes, fiches courtes, gamme en lignes, altimètre et défilement. */
(function () {
  "use strict";
  const A = window.Arolle;
  const $ = s => document.querySelector(s);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");

  // photos des étapes et de la fin
  document.querySelectorAll(".ph[data-photo]").forEach(ph => { ph.innerHTML = A.picture(ph.dataset.photo, ph.dataset.alt); });

  // fiche courte de chaque étape
  document.querySelectorAll("[data-prod]").forEach(el => {
    const p = A.parSlug(el.dataset.prod);
    el.innerHTML = `<h3><a href="${A.lienProduit(p)}">${p.nom}</a></h3>
      <dl class="specs">${p.specs.slice(0, 3).map(([k, v]) => `<dt>${k}</dt><dd class="num">${v}</dd>`).join("")}</dl>
      <div class="buy"><span class="price num">${p.prix} €</span>
        <span class="links2"><a class="more" href="${A.lienProduit(p)}">La fiche</a>
        <button class="add" type="button" data-add="${p.slug}"><svg aria-hidden="true"><use href="#i-plus"/></svg><span>Ajouter au panier</span></button></span></div>`;
  });

  // la gamme en lignes
  $("#list").innerHTML = A.PRODUITS.map(p => `<li class="row rv">
    <div class="thumb"><img src="${A.U(p.photo, 360, 216)}" srcset="${A.U(p.photo, 240, 144)} 240w, ${A.U(p.photo, 480, 288)} 480w" sizes="120px" alt="" loading="lazy"></div>
    <div><b><a href="${A.lienProduit(p)}">${p.nom}</a></b><span class="fam">${p.fam}, ${p.ref}</span></div>
    <div class="d">${p.specs.slice(0, 2).map(s => s[1]).join(", ")}</div>
    <div class="w num">${p.poids}</div>
    <div class="p num">${p.prix} €</div>
    <button class="add" type="button" data-add="${p.slug}" aria-label="Ajouter ${p.nom} au panier"><svg aria-hidden="true"><use href="#i-plus"/></svg><span>Ajouter</span></button>
  </li>`).join("");

  /* ---------- altimètre et défilement ---------- */
  const MIN = 1000, MAX = 3500;
  const scale = $("#scale");
  for (let a = MIN; a <= MAX; a += 100) {
    const t = document.createElement("i");
    t.className = "tick" + (a % 500 === 0 ? " major" : "");
    t.style.top = (100 - (a - MIN) / (MAX - MIN) * 100) + "%";
    scale.appendChild(t);
    if (a % 500 === 0) { const l = document.createElement("span"); l.className = "lab num"; l.style.top = t.style.top; l.textContent = A.fmt(a); scale.appendChild(l); }
  }
  const stages = [...document.querySelectorAll(".stage")];
  const shades = stages.map(s => s.querySelector(".shade"));
  const imgs = () => stages.map(s => s.querySelector(".ph img"));
  const alts = stages.map(s => +s.dataset.alt);
  const alti = $("#alti"), needle = $("#needle"), out = $("#altOut");
  const close = $(".close");
  let shown = MIN, target = MIN, raf = 0;

  function measure() {
    const vh = innerHeight, y = scrollY;
    const tops = stages.map(s => s.getBoundingClientRect().top + y);   // positions dans la page
    // altitude : fixe tant qu'une étape est seule à l'écran, interpolée pendant que la suivante monte
    const clamp = v => Math.min(1, Math.max(0, v));
    let a;
    if (y < tops[0]) a = MIN + (alts[0] - MIN) * clamp((y - (tops[0] - vh)) / vh);
    else {
      a = alts[alts.length - 1];
      for (let i = 0; i < stages.length - 1; i++) {
        if (y >= tops[i] && y < tops[i + 1]) { a = alts[i] + (alts[i + 1] - alts[i]) * clamp((y - (tops[i + 1] - vh)) / vh); break; }
      }
    }
    target = a;
    const fin = tops[tops.length - 1] + stages[stages.length - 1].offsetHeight;
    alti.classList.toggle("on", y > vh * .5 && y < fin - vh * 1.05);

    if (!reduce.matches) {
      const im = imgs();
      stages.forEach((s, i) => {
        if (!im[i]) return;
        const h = s.offsetHeight;
        const p = Math.min(1, Math.max(0, (y - tops[i] + vh) / (h + vh)));     // traversée de l'étape
        const entre = Math.min(1, Math.max(0, (y - tops[i] + vh) / vh));       // le cadre monte
        im[i].style.setProperty("--sc", (1.14 - .14 * p).toFixed(4));
        im[i].style.setProperty("--py", (-(1 - entre) * vh * .35).toFixed(1) + "px");
        const couvert = i + 1 < stages.length ? Math.min(1, Math.max(0, (y - tops[i + 1]) / vh + 1)) : 0;
        shades[i].style.opacity = (couvert * .7).toFixed(3);
      });
      const ci = close.querySelector("img");
      if (ci) { const r = close.getBoundingClientRect(); ci.style.setProperty("--sc", (1.12 - .12 * Math.min(1, Math.max(0, 1 - r.top / vh))).toFixed(4)); }
    }
    if (!raf) raf = requestAnimationFrame(tick);
  }
  function tick() {
    raf = 0;
    shown += (target - shown) * (reduce.matches ? 1 : .18);
    if (Math.abs(target - shown) < .5) shown = target;
    out.textContent = A.fmt(Math.round(shown / 10) * 10) + " m";
    const h = scale.offsetHeight || 1;
    needle.style.setProperty("--y", ((1 - (shown - MIN) / (MAX - MIN)) * h - 12).toFixed(1) + "px");
    if (shown !== target) raf = requestAnimationFrame(tick);
  }
  addEventListener("scroll", measure, {passive: true});
  addEventListener("resize", measure);
  measure();
})();
