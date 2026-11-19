---
name: Arolle
description: Marque fictive d'équipement de montagne ; le site est une montée, de la forêt jusqu'au-dessus des nuages.
colors:
  night: "#0B1015"
  night-raised: "#121920"
  night-track: "#1A232B"
  night-deep: "#070A0D"
  snow-ink: "#F3F5F6"
  mist-ink: "#C9D2D7"
  scree-ink: "#9AA8B0"
  dawn-gold: "#F2C46D"
  gold-ink: "#2A1D05"
  rule: "rgba(243,245,246,.18)"
  rule-strong: "rgba(243,245,246,.32)"
typography:
  display:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "clamp(52px, 8.4vw, 128px)"
    fontWeight: 400
    lineHeight: 0.92
    letterSpacing: "-0.01em"
  page-title:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "clamp(48px, 7vw, 104px)"
    fontWeight: 400
    lineHeight: 0.94
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "clamp(38px, 4.6vw, 68px)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.01em"
  headline-small:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "clamp(32px, 3.4vw, 50px)"
    fontWeight: 400
    lineHeight: 1
  title-large:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "26px"
    fontWeight: 400
    lineHeight: 1.1
  lead:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
  body-small:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  caption:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.4
  title:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 650
    lineHeight: 1.3
  body:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.4
  price:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "28px"
    fontWeight: 400
    lineHeight: 1
    fontFeature: "tnum, lnum"
  price-small:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "24px"
    fontWeight: 400
    lineHeight: 1
    fontFeature: "tnum, lnum"
rounded:
  xs: "3px"
  sm: "4px"
  md: "6px"
  lg: "8px"
  xl: "10px"
  pill: "999px"
spacing:
  s1: "4px"
  s2: "8px"
  s3: "12px"
  s4: "16px"
  s5: "24px"
  s6: "32px"
  s7: "48px"
  s8: "72px"
  s9: "120px"
components:
  button-primary:
    backgroundColor: "{colors.snow-ink}"
    textColor: "{colors.night}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "11px 18px"
  button-primary-hover:
    backgroundColor: "{colors.dawn-gold}"
    textColor: "{colors.night}"
  button-primary-done:
    backgroundColor: "{colors.dawn-gold}"
    textColor: "{colors.gold-ink}"
  button-primary-large:
    backgroundColor: "{colors.snow-ink}"
    textColor: "{colors.night}"
    rounded: "{rounded.pill}"
    padding: "15px 26px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.snow-ink}"
    rounded: "{rounded.pill}"
    padding: "11px 20px"
  button-ghost-hover:
    backgroundColor: "{colors.snow-ink}"
    textColor: "{colors.night}"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.mist-ink}"
    rounded: "{rounded.pill}"
    padding: "7px 15px"
  chip-selected:
    backgroundColor: "{colors.snow-ink}"
    textColor: "{colors.night}"
  panel-over-photo:
    backgroundColor: "rgba(11,16,21,.74)"
    textColor: "{colors.snow-ink}"
    rounded: "{rounded.xl}"
    padding: "24px"
  summary-panel:
    backgroundColor: "{colors.night-raised}"
    textColor: "{colors.snow-ink}"
    rounded: "{rounded.xl}"
    padding: "32px"
  product-tile-photo:
    rounded: "{rounded.lg}"
---

# Design System: Arolle

## Overview

**Creative North Star: "La montée avant le jour"**

Arolle se lit comme une ascension. La photographie de montagne plein cadre porte chaque page, et l'interface reste à l'ombre : un fond de nuit presque noire, du texte blanc neige, une seule lumière d'aube dorée pour ce qui compte (l'aiguille de l'altimètre, les altitudes, le survol des boutons). Les titres sont des sérifs à fort contraste posés directement sur les photos ; tout le reste est une sans-sérif calme et lisible.

La densité est faible et le rythme lent : une idée par écran, beaucoup d'air, des photos qui changent d'échelle quand on défile. Le mouvement imite la montée : la photo passe du flou au net en reculant, les titres montent ligne par ligne, chaque étape glisse par-dessus la précédente qui s'assombrit. Le site n'utilise ni verre dépoli, ni dégradé dans le texte, ni lueur colorée.

**Key Characteristics:**
- Photo plein cadre jusqu'à 3 840 px, recadrée en portrait sur téléphone.
- Fond de nuit, texte neige, une seule lumière d'aube.
- Sérif d'affiche (Gloock) pour titres et prix, Figtree pour tout le reste.
- Chiffres tabulaires partout où il y a une mesure (poids, prix, altitude).
- Mouvement lent, au ralenti exponentiel, réduit à des fondus en mouvement réduit.

## Colors

Une palette de nuit en montagne : quatre noirs bleutés, trois blancs du plus vif au plus gris, et une seule couleur chaude.

### Primary
- **Lumière d'aube** (dawn-gold) : l'aiguille et les altitudes de l'altimètre, le soulignement des liens de navigation, le survol des boutons pleins, les jauges du domaine d'usage, la sélection de texte et l'anneau de focus. Jamais en fond de surface.

### Neutral
- **Nuit** (night) : le fond de toutes les pages.
- **Nuit relevée** (night-raised) : les panneaux posés sur le fond (récapitulatif du panier, fonds d'images en attente).
- **Piste** (night-track) : le rail vide des jauges.
- **Nuit profonde** (night-deep) : le pied de page.
- **Encre neige** (snow-ink) : titres, texte principal, fond des boutons pleins.
- **Encre brume** (mist-ink) : texte courant secondaire et chapeaux.
- **Encre éboulis** (scree-ink) : légendes, intitulés de caractéristiques, métadonnées.
- **Filet** (rule) et **filet appuyé** (rule-strong) : séparateurs de listes et contours des boutons fantômes, en blanc translucide.

### Named Rules
**La règle de la seule lumière.** L'or d'aube est la seule couleur chaude du site et ne couvre jamais une surface : un trait, un chiffre, un état de survol. Sa rareté le rend lisible.

**La règle du voile mesuré.** Le texte posé sur photo a toujours un voile sombre dédié (dégradé de nuit à 0,8–0,95 sous le texte), jamais une ombre portée sur les lettres.

## Typography

**Display Font:** Gloock (avec Georgia, serif)
**Body Font:** Figtree (avec system-ui, sans-serif)

**Character:** Une sérif d'affiche à fort contraste, qui a l'air gravée sur la photo, et une sans-sérif géométrique douce qui reste lisible petite. La sérif ne sert qu'aux titres et aux prix.

### Hierarchy
- **Display** (400, clamp(52px, 8.4vw, 128px), 0.92) : le titre d'ouverture de l'accueil, deux lignes au plus.
- **Page title** (400, clamp(48px, 7vw, 104px), 0.94) : le titre des bandeaux de page (gamme, panier, marque).
- **Headline** (400, clamp(38px, 4.6vw, 68px), 0.98) : titres d'étape et de section.
- **Headline small** (400, clamp(32px, 3.4vw, 50px), 1) : nom de chaque pièce dans la montée de la gamme.
- **Title large** (Gloock 400, 26px) : nom du produit dans un panneau posé sur photo.
- **Title** (650, 19px, 1.3) : noms de produit dans les listes et les fiches courtes.
- **Lead** (400, 18px) : chapeaux sous les titres de bandeau.
- **Body** (400, 17px, 1.55) : texte courant, largeur limitée à 40–60 caractères.
- **Body small** (400, 15px) : textes de caractéristiques, accroches de liste.
- **Label** (600, 14px) : boutons, navigation, en casse normale.
- **Caption** (400, 13px) : métadonnées, familles, mentions sous un bouton.
- **Price** (Gloock 400, 28px) et **Price small** (24px), chiffres tabulaires : tous les prix.

### Named Rules
**La règle de la casse normale.** Aucun intitulé en petites capitales espacées ; les libellés restent en casse normale à 13–15px.

**La règle des chiffres alignés.** Poids, prix, altitudes et quantités portent `tabular-nums lining-nums`.

## Layout

Conteneur de 1 200px plus des marges latérales fluides (clamp(16px, 4vw, 56px)). L'échelle d'espacement va de 4 à 120px (s1 à s9) ; les sections respirent avec s9 (120px) sur ordinateur et s8 (72px) sur téléphone, avec plus d'espace au-dessus d'un titre qu'en dessous.

Les écrans d'ouverture font 100svh (accueil, fiche produit) ou un bandeau de 42 à 92vh (gamme, panier, marque), le texte calé en bas à gauche. L'accueil empile des cadres collants de 100svh : chaque étape de 190vh remonte de 100vh sur la précédente. Les grilles passent de 3 à 2 puis 1 colonne (1 000px, 560px) ; une pièce seule sur sa ligne prend toute la largeur en paysage. Points de rupture : 560, 700, 900 et 1 000px. Sur téléphone, les photos d'ouverture remontent dans le cadre (−22 à −24 %) pour libérer le bas au texte.

## Elevation & Depth

Le site est plat ; la profondeur vient de la photo et de voiles sombres superposés. Les panneaux posés sur une photo sont un fond de nuit translucide (0,72–0,78) avec un filet ; seuls les cadres d'étape s'assombrissent (jusqu'à 0,7) quand l'étape suivante les recouvre.

### Named Rules
**La règle sans ombre.** Pas d'ombre portée sur les composants ; la profondeur se lit dans l'empilement des photos et des voiles.

## Shapes

Des angles doucement arrondis, plus ronds à mesure que l'objet est petit et interactif : 6–8px pour les photos de vignettes, 10px pour les panneaux, pilule complète (999px) pour tout ce qui se clique (boutons, filtres, panier, pas à pas de quantité). Les filets font 1px, en blanc translucide.

## Components

### Buttons
- **Shape :** pilule (999px).
- **Primary :** fond neige, texte nuit, 600 à 15px, 11px 18px (17px et 15px 26px en grande taille), icône de 16px à gauche.
- **Hover / Focus :** le fond passe à l'or d'aube en 0,25s ; pression à 0,97 ; anneau de focus or de 2px décalé de 3px. Après un ajout, le bouton reste or avec une coche et « Ajouté » pendant 1,5s.
- **Ghost :** contour blanc à 55 %, texte neige ; au survol il se remplit de neige, texte nuit.
- **Disabled :** bouton « Commander » du panier à 55 % d'opacité, explication juste en dessous.

### Chips
- **Style :** pilule à contour (rule-strong), texte brume, compteur atténué.
- **State :** sélectionnée = fond neige, texte nuit ; survol = contour et texte neige.

### Cards / Containers
- **Vignette produit :** photo 4:5 arrondie à 8px qui grossit de 6 % au survol, puis famille et poids, nom, accroche, prix en sérif et bouton plein. Toute la vignette est cliquable vers la fiche.
- **Panneau sur photo :** fond nuit à 0,74, filet, 10px, 24px de marge interne (produit mis en avant de l'accueil, boîte d'achat de la fiche).
- **Récapitulatif :** fond nuit relevée, filet, 10px, 32px, collant sous la barre sur ordinateur.

### Inputs / Fields
- **Sélecteur de tri :** pilule sur fond nuit relevée, chevron dessiné en SVG.
- **Pas à pas de quantité :** pilule à contour avec boutons ronds de 36–38px ; les bornes (1 et 9) désactivent le bouton concerné.

### Navigation
- **Barre fixe :** logo (arolle dessiné + mot en Gloock), deux liens, panier en pilule avec compteur et total. Transparente sur les photos avec un voile du haut, elle devient nuit à 0,9 avec un filet après l'ouverture. Le lien de la page courante et le survol tracent un soulignement or depuis la gauche. Sur téléphone, le total du panier disparaît, le compteur reste.

### Altimètre (signature)
Échelle verticale fixe de 1 000 à 3 500m sur le bord gauche de l'accueil (graduations tous les 100m, valeurs tous les 500m) avec une aiguille or et l'altitude courante qui suivent le défilement en douceur. Il n'apparaît que pendant la montée. Sur téléphone, il se réduit à une étiquette d'altitude en haut à droite.

### Jauges du domaine d'usage
Rail de 8px (piste) avec la plage de la pièce en or, qui se déroule depuis la gauche à l'apparition ; bornes et valeur en chiffres tabulaires en dessous.

## Do's and Don'ts

### Do:
- **Do** poser chaque ouverture de page sur une vraie photo de montagne plein cadre, servie en srcset jusqu'à 3 840px et recadrée en portrait sur téléphone.
- **Do** garder l'or d'aube (#F2C46D) pour les traits, chiffres et états, jamais pour une surface.
- **Do** donner au texte sur photo un voile sombre dédié et vérifier 4,5:1.
- **Do** écrire les mesures en chiffres tabulaires avec leur unité (980 g, 1 750 m, 229 €).
- **Do** garder en mouvement réduit les fondus et retirer les déplacements, agrandissements et parallaxes.

### Don't:
- **Don't** mettre de pastille ou de petite étiquette au-dessus d'un titre.
- **Don't** utiliser d'ombre portée colorée, de lueur ou de verre dépoli décoratif.
- **Don't** utiliser d'emoji ou de caractère Unicode comme icône ; les icônes sont des SVG à trait de 1,7–2px.
- **Don't** inventer de chiffres sur la marque (clients, années, avis) ; seuls les produits et leurs caractéristiques sont de la fiction, annoncée en pied de page.
