/* Arolle : données de la gamme, panier simulé, barre, pied de page, apparitions.
   Marque fictive : produits et prix inventés, aucun paiement. */
(function () {
  "use strict";

  /* ---------- la gamme ---------- */
  // tmin/tmax : domaine de température ; amin : altitude conseillée (m) ; photo/galerie : ids Unsplash
  const PRODUITS = [
    {slug:"legette-400", ref:"LEG-400", nom:"Lampe frontale Légette 400", court:"Légette 400", fam:"Lampes", prix:89, poids:"78 g",
     accroche:"La lumière des départs de nuit.",
     texte:"Quatre cents lumens pour lire le sentier dans les pierriers, une lumière rouge pour ne pas éblouir les autres au parking, et assez d'autonomie pour trois départs avant le jour sans recharger.",
     specs:[["Flux","400 lm, mode rouge"],["Autonomie","6 h à 400 lm, 60 h à 30 lm"],["Batterie","1 800 mAh, recharge USB-C"],["Étanchéité","IPX7"],["Poids","78 g"]],
     tmin:-20, tmax:30, amin:0, etape:"La brume, 1 750 m",
     photo:"1773946734703-596612c4b0fc", fx:.3, galerie:["1777212295420-7fbde5ca793f","1784521271878-fc6622fcc040"],
     alt:"Un randonneur éclaire le sentier avec sa lampe frontale à la tombée de la nuit"},
    {slug:"mirantin-28", ref:"MIR-28", nom:"Sac Mirantin 28", court:"Mirantin 28", fam:"Sacs", prix:149, poids:"980 g",
     accroche:"Tout ce qui sert dans la journée, sur le dos.",
     texte:"Un sac de journée pour la randonnée et le ski de randonnée : les skis se portent en diagonale, la pelle et la sonde ont leur poche à part, et le dos aéré évite d'arriver trempé au col.",
     specs:[["Volume","28 L"],["Portage","Dos aéré, ceinture amovible"],["Ski","Porte-skis diagonal"],["Sécurité","Poche pelle et sonde séparée"],["Poids","980 g"]],
     tmin:-40, tmax:50, amin:0, etape:"La forêt, 1 300 m",
     objet:"1509762774605-f07235a08f1f", objetAlt:"Un sac à dos gris posé sur un rocher au soleil couchant", photo:"1785970968342-d35fe06e8717", fx:.42, galerie:["1640189668430-f9791d4db74a","1785970887982-f2af18813369"],
     alt:"Deux skieurs de randonnée montent une pente raide et enneigée"},
    {slug:"roselend-075", ref:"ROS-075", nom:"Gourde isotherme Roselend 0,75", court:"Roselend 0,75", fam:"Gourdes", prix:39, poids:"380 g",
     accroche:"Le thé du départ, encore chaud au col.",
     texte:"Inox à double paroi : ce qui part chaud à 4 h l'est encore à midi, ce qui part froid l'est encore le soir. Le bouchon est tourné dans du bois d'arolle.",
     specs:[["Contenance","0,75 L"],["Isolation","Chaud 12 h, froid 24 h"],["Matière","Inox double paroi"],["Bouchon","Bois d'arolle"],["Poids","380 g"]],
     tmin:-15, tmax:35, amin:0, etape:"Le col, 2 000 m",
     objet:"1767525804740-e141f0be2614", objetAlt:"Une bouteille isotherme, une tasse et un en-cas posés sur un rocher enneigé", photo:"1646680827787-ab9b44a0fdde", galerie:["1692078090131-7d641cece8a7","1787224641811-124c8aa99f53"],
     alt:"Un lac de montagne entouré de rochers et de mélèzes"},
    {slug:"grand-mont", ref:"GMO-D", nom:"Doudoune Grand Mont", court:"Grand Mont", fam:"Vêtements", prix:229, poids:"340 g",
     accroche:"Dix minutes au sommet, sans grelotter.",
     texte:"Au sommet, le corps refroidit en deux minutes. La Grand Mont sort du sac, se porte le temps de manger, puis retourne dans sa propre poche pour la descente.",
     specs:[["Garnissage","Duvet 800 cuin"],["Construction","Coutures cloisonnées"],["Rangement","Dans sa propre poche"],["Températures","−20 à +5 °C"],["Poids","340 g"]],
     tmin:-20, tmax:5, amin:1500, etape:"Au-dessus des nuages, 3 100 m",
     photo:"1516660145674-d0cfd0f1db26", galerie:["1612360069998-dec1c5e14a9e","1790544260382-8690a936224d"],
     alt:"Un sommet enneigé au-dessus d'une mer de nuages"},
    {slug:"bisanne", ref:"BIS-G", nom:"Gants Bisanne", court:"Bisanne", fam:"Vêtements", prix:79, poids:"160 g la paire",
     accroche:"Sentir la prise sans y laisser la peau.",
     texte:"Une paume en cuir de chèvre pour garder le toucher sur le rocher, un dessus déperlant contre la neige qui fond, une doublure en laine pour les doigts qui ne bougent plus au relais.",
     specs:[["Paume","Cuir de chèvre"],["Dessus","Coque déperlante"],["Doublure","Laine"],["Températures","−15 à +5 °C"],["Poids","160 g la paire"]],
     tmin:-15, tmax:5, amin:1200, etape:"Le rocher, 2 750 m",
     objet:"1515951806792-63ac4250f2f3", objetAlt:"Deux gants posés sur des bâtons, face aux sommets enneigés", photo:"1698051540604-8d96863877aa", galerie:["1529669851596-ba9a5549af95","1761504556373-b74730013330"],
     alt:"Des aiguilles de rocher saupoudrées de neige sous un ciel chargé"},
    {slug:"col-du-pre", ref:"CDP-B", nom:"Bâtons Col du Pré", court:"Col du Pré", fam:"Bâtons", prix:129, poids:"420 g la paire",
     accroche:"Deux appuis de plus quand la pente se redresse.",
     texte:"Trois brins en carbone qui se replient dans le sac sur le plat et en sortent quand la neige durcit. Réglables de 110 à 130 cm, avec rondelles neige.",
     specs:[["Matière","Carbone, 3 brins repliables"],["Longueur","110 à 130 cm"],["Rondelles","Neige et été"],["Poignée","Mousse, dragonne réglable"],["Poids","420 g la paire"]],
     tmin:-40, tmax:50, amin:0, etape:"L'arête, 2 300 m",
     objet:"1776006534692-2c35e298732a", objetAlt:"Deux bâtons de randonnée appuyés contre un rocher au-dessus d'un lac", photo:"1785970978325-249db80b2a02", galerie:["1642366191037-fa8049dab875","1518784095177-ef1da6313126"],
     alt:"Un skieur de randonnée monte une pente enneigée sous un ciel de crépuscule"},
    {slug:"pointe-de-rosuel", ref:"ROZ-S", nom:"Sac de couchage Pointe de Rosuel", court:"Pointe de Rosuel", fam:"Bivouac", prix:319, poids:"1 100 g",
     accroche:"Une nuit dehors, au-dessus des arbres.",
     texte:"Un sac de couchage en duvet pour les bivouacs d'altitude : confortable jusqu'à −4 °C, il tient jusqu'à −10 °C pour une nuit difficile.",
     specs:[["Confort","−4 °C"],["Limite","−10 °C"],["Garnissage","Duvet"],["Forme","Sarcophage, capuche ajustable"],["Poids","1 100 g"]],
     tmin:-10, tmax:10, amin:1800, etape:"Le bivouac, 2 400 m",
     objet:"1558477280-1bfed08ea5db", objetAlt:"Un sac de couchage bleu déplié dans l'herbe face aux montagnes", photo:"1780949132941-39072c933515", galerie:["1794374732150-f813b96e6205","1733837323673-da9b3a98135e"],
     alt:"Des sommets enneigés sous un ciel étoilé"}
  ];
  const FAMILLES = ["Vêtements", "Sacs", "Lampes", "Gourdes", "Bâtons", "Bivouac"];
  // poids en grammes pour les totaux et le tri
  const GRAMMES = {"legette-400":78, "mirantin-28":980, "roselend-075":380, "grand-mont":340, "bisanne":160, "col-du-pre":420, "pointe-de-rosuel":1100};
  PRODUITS.forEach(p => { p.g = GRAMMES[p.slug]; p.vue = p.objet || p.photo; p.vueAlt = p.objetAlt || p.alt; });

  /* ---------- outils ---------- */
  const fmt = n => n.toLocaleString("fr-FR").replace(/ /g, " ");
  const signe = n => (n < 0 ? "−" + Math.abs(n) : (n > 0 ? "+" + n : "0"));
  const U = (id, w, h) => `https://images.unsplash.com/photo-${id}?w=${w}${h ? "&h=" + h : ""}&q=80&auto=format&fit=crop`;
  const srcset = (id, ws) => ws.map(w => `${U(id, w)} ${w}w`).join(", ");
  // grande photo plein cadre : paysage sur ordinateur (jusqu'à 3840 px), portrait recadré sur téléphone
  function picture(id, alt, opts = {}) {
    const lazy = opts.eager ? 'fetchpriority="high"' : 'loading="lazy"';
    const vt = opts.vt ? ` style="view-transition-name:${opts.vt}"` : "";
    // fx : position horizontale du sujet (0 à 1) pour le recadrage portrait du téléphone
    const fp = opts.fx ? `&crop=focalpoint&fp-x=${opts.fx}&fp-y=.5` : "";
    return `<picture>
      <source media="(max-width:700px)" srcset="${U(id, 828, 1600)}${fp} 828w, ${U(id, 1170, 2260)}${fp} 1170w" sizes="100vw">
      <img src="${U(id, 1920)}" srcset="${srcset(id, [1920, 2560, 3840])}" sizes="100vw" alt="${alt}" ${lazy} decoding="async"${vt}>
    </picture>`;
  }
  const parSlug = s => PRODUITS.find(p => p.slug === s);
  const lienProduit = p => `produit.html?p=${p.slug}`;

  /* ---------- panier (mémorisé dans ce navigateur seulement) ---------- */
  const CLE = "arolle-panier";
  let memoire = {};
  function lire() {
    try { const v = JSON.parse(localStorage.getItem(CLE) || "{}"); return v && typeof v === "object" ? v : {}; }
    catch (e) { return memoire; }
  }
  function ecrire(v) {
    memoire = v;
    try { localStorage.setItem(CLE, JSON.stringify(v)); } catch (e) { /* stockage indisponible : on garde en mémoire */ }
    document.dispatchEvent(new CustomEvent("panier"));
  }
  const panier = {
    lignes() { const v = lire(); return Object.keys(v).map(s => ({p: parSlug(s), q: v[s]})).filter(l => l.p && l.q > 0); },
    nombre() { return this.lignes().reduce((s, l) => s + l.q, 0); },
    total() { return this.lignes().reduce((s, l) => s + l.q * l.p.prix, 0); },
    ajouter(slug, q = 1) { const v = lire(); v[slug] = Math.min(9, (v[slug] || 0) + q); ecrire(v); },
    regler(slug, q) { const v = lire(); if (q <= 0) delete v[slug]; else v[slug] = Math.min(9, q); ecrire(v); },
    vider() { ecrire({}); }
  };

  /* ---------- icônes ---------- */
  const SPRITE = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    <symbol id="i-bag" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M7 7.5C7 5.6 8.6 4 10.5 4h3C15.4 4 17 5.6 17 7.5V19a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1zM9.5 11h5v4h-5z"/></symbol>
    <symbol id="i-plus" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M12 5v14M5 12h14"/></symbol>
    <symbol id="i-minus" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M5 12h14"/></symbol>
    <symbol id="i-check" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></symbol>
    <symbol id="i-arrow" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M13 6l6 6-6 6"/></symbol>
    <symbol id="i-back" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M19 12H5M11 6l-6 6 6 6"/></symbol>
    <symbol id="i-x" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/></symbol>
    <symbol id="i-arolle" viewBox="0 0 22 26"><path fill="currentColor" d="M11 0l4 6h-2l4.6 6.4h-2.3L20 19h-7.6v7H9.6v-7H2l4.7-6.6H4.4L9 6H7z"/></symbol>
  </defs></svg>`;

  /* ---------- barre et pied ---------- */
  const page = document.body.dataset.page || "";
  function barre() {
    const n = panier.nombre(), t = panier.total();
    const cur = k => (page === k ? ' aria-current="page"' : "");
    return `<a class="brand" href="index.html" aria-label="Arolle, accueil"><svg aria-hidden="true"><use href="#i-arolle"/></svg>Arolle</a>
      <nav class="links" aria-label="Navigation principale">
        <a href="gamme.html"${cur("gamme")}>La gamme</a>
        <a href="marque.html"${cur("marque")}>La marque</a>
      </nav>
      <a class="cart" id="cart" href="panier.html"${cur("panier")} aria-label="Panier : ${n} article${n > 1 ? "s" : ""}, ${fmt(t)} euros">
        <svg aria-hidden="true"><use href="#i-bag"/></svg><span class="n num">${n}</span><span class="t num">${fmt(t)} €</span></a>`;
  }
  function pied() {
    return `<div class="wrap"><div class="foot-grid">
      <div><a class="brand" href="index.html"><svg aria-hidden="true"><use href="#i-arolle"/></svg>Arolle</a>
        <p><strong>Arolle est une marque fictive</strong>, projet concept de <a href="https://dunandchatellet.fr/">Pierre Dunand-Chatellet</a>. Produits, prix et fiches sont inventés ; le panier ne prend aucun paiement.</p>
        <p>Photos : Unsplash. Les altitudes et températures sont des exemples, pas des conseils de sécurité.</p></div>
      <div><h2>La gamme</h2><ul>${FAMILLES.map(f => `<li><a href="gamme.html?f=${encodeURIComponent(f)}">${f}</a></li>`).join("")}</ul></div>
      <div><h2>Arolle</h2><ul><li><a href="index.html">La montée</a></li><li><a href="marque.html">La marque</a></li><li><a href="panier.html">Panier</a></li></ul></div>
    </div><div class="foot-end"><span>Arolle, projet concept, 2026</span><span>Pas de cookies, pas de suivi : le panier reste dans ce navigateur.</span></div></div>`;
  }

  function monter() {
    document.body.insertAdjacentHTML("afterbegin", SPRITE + '<a class="skip" href="#contenu">Aller au contenu</a>');
    const bar = document.getElementById("bar");
    if (bar) bar.innerHTML = barre();
    const foot = document.getElementById("pied");
    if (foot) foot.innerHTML = pied();
    if (!document.getElementById("toast")) document.body.insertAdjacentHTML("beforeend", '<div class="toast" id="toast" role="status" aria-live="polite"></div>');
  }

  function majBarre(bump) {
    const bar = document.getElementById("bar");
    if (!bar) return;
    bar.innerHTML = barre();
    if (bump) { const c = document.getElementById("cart"); c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump"); }
  }

  /* ---------- message ---------- */
  let tt;
  function dire(m) {
    const t = document.getElementById("toast");
    t.textContent = m; t.classList.add("show");
    clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2400);
  }

  /* ---------- boutons « ajouter » (data-add="slug") ---------- */
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-add]");
    if (!b) return;
    e.preventDefault();
    const p = parSlug(b.dataset.add);
    if (!p) return;
    const q = +(b.dataset.q || 1);
    panier.ajouter(p.slug, q);
    majBarre(true);
    const lab = b.querySelector("span"), use = b.querySelector("use");
    if (lab && !b.dataset.lab) b.dataset.lab = lab.textContent;
    b.classList.add("done");
    if (lab) lab.textContent = "Ajouté";
    if (use) use.setAttribute("href", "#i-check");
    clearTimeout(b._t);
    b._t = setTimeout(() => { b.classList.remove("done"); if (lab) lab.textContent = b.dataset.lab; if (use) use.setAttribute("href", "#i-plus"); }, 1500);
    dire(`${p.nom}${q > 1 ? " ×" + q : ""} ajouté au panier`);
  });
  document.addEventListener("panier", () => { if (page === "panier") majBarre(false); });

  /* ---------- apparitions ---------- */
  function apparitions(root = document) {
    const els = root.querySelectorAll(".rv:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach(r => r.classList.add("in")); return; }
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), {threshold: .2, rootMargin: "0px 0px -6% 0px"});
    els.forEach(r => io.observe(r));
  }

  /* ---------- barre opaque après le haut de page ---------- */
  function barreOpaque() {
    const bar = document.getElementById("bar"); if (!bar) return;
    const seuil = () => (document.querySelector(".hero, .band") ? Math.min(innerHeight * .45, 320) : 10);
    const f = () => bar.classList.toggle("solid", scrollY > seuil());
    addEventListener("scroll", f, {passive: true}); f();
  }

  /* ---------- départ : on attend la première photo (1,2 s au plus) ---------- */
  function depart() {
    const img = document.querySelector(".enter-photo img");
    let fait = false;
    const go = () => { if (fait) return; fait = true; requestAnimationFrame(() => document.body.classList.add("ready")); };
    if (!img || img.complete) go();
    else { img.addEventListener("load", go); img.addEventListener("error", go); setTimeout(go, 1200); }
  }

  window.Arolle = {PRODUITS, FAMILLES, parSlug, lienProduit, U, srcset, picture, fmt, signe, panier, dire, majBarre, apparitions};

  monter();
  barreOpaque();
  const lancer = () => { apparitions(); depart(); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", lancer);
  else lancer();
})();
