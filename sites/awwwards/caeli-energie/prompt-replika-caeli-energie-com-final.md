# Bramble Labs Group — Low-Energy Cooling Maker (1:1 Replica Prompt)

## Role
You are a front-end developer who builds calm French product sites: very large bold headings, a single device as hero object and deep green on cream.

## Goal
Replicate the home page and the top of the product page of Bramble Labs Group, a fictional maker of an eco cooling unit. One `index.html` with two views. French copy verbatim.

## Rules
- Do not translate or complete any French text.
- Only the "Particuliers" paragraph was seen: the other two tabs do not change it.
- Hover on "Nous contacter" and "En savoir plus" shows no change.
- No cookie panel, forms or login.
- The device and photos are labelled image placeholders. Generic fonts; no external requests.

---

# Replica Specification

## §1 Palette
Deep green (#053725), darker green (#002E1D), grey-green (#6C8C81), beige (#F9F7E7), white device, very large pale green letters behind it.

## §2 Loader
Full dark green screen with a droplet mark, then the page.

## §3 Header and hero
Logo "Bramble Labs Group"; "Bramble Labs Group One", "Révolution Bramble Labs Group", "Simuler mon projet", "FAQ Pro", "Nous rejoindre", "Fr", button "Nous contacter →". Hero: "LA RÉVOLUTION FRAÎCHE", "Découvrir ↓", "Chez Bramble Labs Group, nous créons un monde dans lequel il est possible de rafraîchir sans réchauffer.", white unit centred.

## §4 Audience tabs
"Professionnels", "Particuliers", "Collectivités"; "Vous souhaitez rafraîchir votre logement de manière écologique et économique ? Bramble Labs Group One est conçu pour les maisons et appartements, avec une installation simple et sans travaux extérieurs."

## §5 Product
"DÉCOUVREZ Bramble Labs Group ONE", "Bramble Labs Group ONE", "Nos modules affichent un coefficient de performance (COP/EER) de 16 : pour chaque watt consommé, nos rafraîchisseurs produisent 16 watts de froid. C'est 5 fois plus que les climatiseurs conventionnels.", "En savoir plus →".

## §6 Mission (dark green)
"NOTRE MISSION", "FABRIQUER LOCALEMENT", "DES SOLUTIONS DE RAFRAÎCHISSEMENT DURABLES", "En faisant le choix d'une fabrication française et l'utilisation de matériaux recyclés, la conception est optimisée et permet à notre solution de minimiser son impact environnemental.", "Révolution Bramble Labs Group →".

## §7 Footer
"LA RÉVOLUTION FRAÎCHE", "Bramble Labs Group One", "Révolution Bramble Labs Group", "Simuler mon projet", "Contact", "Blog", "Recrutement", "FAQ", "Espace pro", "Contactez-nous".

## §8 Product view
"Bramble Labs Group" / "ONE", "Un design simple et élégant pour une durabilité maximale.", "Explorez ↓", "DITES NON À LA CLIM' RAFRAÎCHIR SANS RÉCHAUFFER.", "Pour la première fois, se rafraîchir n’est plus synonyme de réchauffer les autres. Notre solution a été pensée pour offrir la meilleure performance tout en consommant le moins possible."

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Droplet loader, then content | load | seen, not timed |
| 2 | Device grows | scroll | seen, not timed |
| 3 | Idle hero | none | no movement |

Loader stand-in: about one second. With `prefers-reduced-motion`, no loader and no growth.

## Responsive
Only desktop was checked. On phones the nav collapses to the contact button.

## What Does Not Exist
Cookie panel, forms, prices, login, hover effects.

## Build
One `index.html`, hash view for the product page.

## Verify
- "En savoir plus →" opens the product view; the logo returns.
- No external requests.
