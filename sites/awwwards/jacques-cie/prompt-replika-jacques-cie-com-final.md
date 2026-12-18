# Ridgeline Group — Dental and Implant Clinic (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds calm healthcare sites: very large light headlines, cream sections, navy pill buttons and full-width smiling photography.

## Goal
Rebuild the French-language site of Ridgeline Group, a fictional dental clinic and implant centre in the fictional town of Val-Ménard, Canada (ridgelinegroup.example), as one `index.html` with the home page and `#/parodontie`.

## Rules
- Copy French text verbatim, including accents. Text that was cut off in the source stays cut off with an ellipsis.
- No motion was verified: hover colour changes are instant, the menu panel appears instantly, no scroll reveal.
- Do not build the cookie panel.
- Photos are labelled placeholder boxes.
- Use a generic geometric sans stack.

---

# Replica Specification

## §1 Colours
Pale cream #F7F3EB / #FBF9F5; dark ink #333347; faded blue text #526F9C; pale blue menu panel #E6EFFA; white text on photos. Radii 10px and 20px.

## §2 Navigation
Logo "Ridgeline Group" with "Centre dentaire" / "+ Implantologie"; white pill "Menu" (navy on hover); square calendar button for appointments (navy with white icon on hover).

## §3 Menu panel (right, pale blue)
"Services", "Parodontie", "Implantologie", "Chirurgie", "Dentisterie esthétique", "Dentisterie générale", "Guides", "Portraits de nos experts", "À propos", "Équipe", "Carrière", "Nous joindre".

## §4 Hero
Full-width close-up photo of someone smiling; "Soins dentaires pour tous"; "+ de soins", "+ de précisions", "+ de sourires".

## §5 Intro
"… technologie de pointe. Chaque visite assure un service précis et attentif, conçu pour améliorer la santé et l'esthétique de votre sourire." / "Prendre rendez-vous →" / "+ À propos" / "Une approche personnalisée où la précision technique rencontre le bien-être et la santé dentaire de chaque patient" / "Chaque visite associe expertise médicale et attention bienveillante, pour sublimer la santé et l'esthétique de votre sourire." / "En savoir plus →".

## §6 Services
"+ Services" / "Des soins d'exception pour chaque sourire" / "Nous proposons une gamme complète de services dentair…" / "Voir tout" / cards "Parodontie", "Implantologie", "Dentisterie générale".

## §7 Guides
"+ Guides" / "Nos conseils pratiques" / "Voir tout →" / "Blanchiment dentaire à domicile" / "Les greffes gingivales".

## §8 Footer
"Services:" "Parodontie" "Implantologie" "Chirurgie" "Dentisterie esthétique" "Dentisterie générale"; "Guides" "Portraits de nos experts"; "À propos" "Équipe" "Carrière" "Nous joindre"; "Clinique" "201-1000 chemin des Érables, Val-Ménard, (Qc) G0A 0A0 Canada,"; "Contact" "hello@ridgelinegroup.example" "Tél. 000 000-0000" "Téléc. 000 000-0001" "Facebook" "Instagram"; "Rendez-vous" "Prendre rendez-vous"; "Infolettre" "S'inscrire →"; bottom logo "Ridgeline Group" "Centre dentaire" "+ Implantologie"; "Politique de confidentialité".

## §9 Parodontie view
"Parodontie" / "Des soins spécialisés pour la santé de vos gencives" / "Nous croyons en une approche éducative et collaborative. Pour en apprendre davantage sur la maladie parodontale et mieux comprendre les étapes du traitement, nous vous invitons à consulter notre guide explicatif sur la parodontite." Reached from the menu, cards and footer; the logo returns home.

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | "Menu" turns navy | hover | colour change only |
| 2 | Calendar button turns navy | hover | colour change only |
| 3 | Menu panel | click | appears, no motion captured |
| 4 | Sections appear | scroll | not verified (not built) |

## Responsive
Breakpoints 576, 768, 1024, 1200px; headlines 52–104px. Cards stack and footer goes to two columns on small screens.

## What Does Not Exist
Cookie panel, login, filled forms, animations.

## Build
One `index.html`, inline CSS/JS, hash view, labelled placeholders.

## Verify
- Menu opens instantly with all twelve entries.
- The Parodontie view is reachable from menu, card and footer.
