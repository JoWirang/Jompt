# Margin Works Press — Digital Agency Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds dark, glitchy, motion-led agency sites with a vertical side rail, a numeric loader and repeating link marquees.

## Goal
Build a 1:1 replica of Margin Works Press, a fictional web/digital agency in the fictional city of Valmont, founded 2006. One `index.html` with views: Home, Agence (`#/agence`), a quote-request modal opened from "contact", and a 404 view (`#/404`). The site copy is French and is kept verbatim as observed.

## Rules
- Copy text verbatim (French), including punctuation such as "l’agence", ">>>", "/* Nothing to see here */".
- No prices or currency; the only money-like strings are the form budget bands "- 10K", "10K à 20K", "20K à 40K", "40K à 60K", "60K +".
- Palette (visual estimate): deep purple #2E1A4E hero/loader, darker purple #1A0F2E sections, pink #EC4899 bird logo, counter and loader line, white text, grey #9CA3AF secondary. Sans-serif headings and body with a serif italic accent; use generic stacks.
- The hero background is a dark purple feather/3D texture: draw it with CSS gradients (no `<video>`).
- The modal closes only with its round "X" button; Escape does NOT close it.
- No cookie banner, carousel, typing effect or extra counters.

---

# Replica Specification

## §1 Identity
Margin Works Press — "agence web", "agence digitale". Page title "Agence web à Valmont - Margin Works Press - Sites Internet et stratégie digitale". Live pages: home, /projets/, /agence-digitale-valmont/, /equipe/; /pricing, /about, /blog, /contact, /careers are 404.

## §2 Loader
Full-screen deep-purple overlay, small pink bird logo centred, pink counter bottom-right counting "000.00000" → "014.17276" → "043.53062" → "100.00000", thin pink line bottom-left; fades out (1s ease-out). Build it short (~2.5 s) and skip it under reduced motion.

## §3 Side rail and nav
Left edge, vertical: "Margin Works Press" + pink bird logo; nav "les projets", "l’agence", "l’équipe", "contact". Right edge, vertical: "2006" / "NOW".

## §4 Hero
Headline "Cool digital experiences." (letters revealed staggered/clipped). H1 subtext "Margin Works Press, agence web à Valmont, Stratégie - Design - Développement". Feather/3D background that shifts angle on scroll. No CTA.

## §5 01. intro
"01. intro" — H2 "Margin Works Press est une agence digitale. Oui, mais pas comme vous l’entendez." — "Notre studio basé à Valmont booste vos projets digitaux avec brio depuis plus de 18 ans." / "Oui, on sait être créatifs, agiles et efficaces." / "Confiez-nous votre stratégie digitale, et votre marque va faire exploser les internets." — links ">>>" "l’agence", "l’équipe".

## §6 02. nos derniers projets
"02. nos derniers projets": "northwind", "delta group", "orchard", "fieldnote", "stonegate" (large list rows with image placeholders).

## §7 Agency teaser
"en savoir plus sur l'agence?" / "Découvrez nos expertises" / marquee link "l'agence Margin Works Press l'agence Margin Works Press l'agence Margin Works Press".

## §8 Footer
Marquee "rencontrons-nous ! rencontrons-nous !", "hello@marginworkspress.example", "00 00 55 50 10", "24 Example Avenue", "00009 Valmont", "©2026 Margin Works Press /" "mentions légales", "ig" "ln" "fb".

## §9 Agence view
H1 "Une agence web agile." — "Notre agence digitale à Valmont" / "On connaît nos compétences, et on ne s’éparpille pas." Pillars "Planifier", "Créer", "Construire", "Promouvoir" with services "Stratégie digitale", "Design UX UI", "Création & refonte de sites Internet", "Site CMS", "Boutique en ligne", "Plateforme e-commerce", "Optimisation & référencement SEO". Values "01 Engagés pour la créativité", "02 Agiles, mais pas que", "03 Pour vos utilisateurs avant tout", "04 Votre site doit être unique", "05 Une optimisation constante". Then "Découvrez notre équipe".

## §10 Contact modal "Demande de devis"
"Demande de devis" / "Formulaire de contact". Fields "Prénom & Nom *", "Société *", "Email *", "Téléphone *", "Site internet", file input ("Choose File" / "No file chosen"), "Votre projet", budget "- 10K", "10K à 20K", "20K à 40K", "40K à 60K", "60K +", button "Envoyer ma demande". Right column "Ecrivez-nous", "hello@marginworkspress.example", "24 Example Avenue", "Bâtiment 2", "00009 Valmont", "00 00 55 50 10", ">> Prendre un RDV en ligne", "network", "photos", "Join us", "Tu es créatif, innovant, passionné par le digital et tu souhaites faire partie de l'aventure Margin Works Press? Tout commence ici :", "hello@marginworkspress.example". Round "X" close. Opens with a 0.5s "switch on TV" scale; the form is not submitted.

## §11 404 view
Title "Page not found - Margin Works Press": "404", "/* Nothing to see here */", button "retour", glitch words ">REFERENCE ERROR", "ERROR", "SYNTAX ERROR".

## §8A Motion Table
| # | Motion | Trigger | Timing | Status |
|---|---|---|---|---|
| 1 | Loader counter + fade | load | overlay 1s ease-out; line 5s ease-out | verified |
| 2 | Staggered clipped headline reveal | load / scroll | not recorded | verified |
| 3 | Feather background shifts angle | scroll | not recorded | verified |
| 4 | Link marquees scroll | in view | not recorded | verified |
| 5 | Section reveal | scroll | not recorded | verified |
| 6 | Modal opens | click "contact" | 0.5s cubic-bezier(1,.01,.8,-.06) | verified |
| 7 | "X" closes modal | click | 0.2s ease-out | verified |
| 8 | Escape does not close modal | key | — | verified |
| 9 | Glitch on 404 text | load | 0.15–0.3s infinite | code only |

## Responsive
Desktop only observed. Under 800px the side rail becomes a top bar and grids stack.

## What Does Not Exist
Pricing, blog, careers, standalone contact page, video, cookie banner, carousel, typing effect.

## Build
One `index.html`, inline CSS/JS, hash routes, CSS-drawn feather background, marquees in CSS, reduced-motion disables loader, marquee and reveals.

## Verify
- Loader counter reaches "100.00000"; Escape leaves the modal open; "X" closes it.
- No `<video>`, no external requests, no currency.
