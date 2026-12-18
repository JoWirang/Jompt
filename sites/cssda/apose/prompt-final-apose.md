# Northbound East — French Watchmaker E-commerce (1:1 Replica Prompt)

## Role
You are a senior UI designer and front-end developer who rebuilds websites as faithful 1:1 replicas.

## Goal
Rebuild the Northbound East site (https://northboundeast.example), a French watchmaker shop with homepage, Journal, Contact and a 404 page, exactly as specified below. Build only from this specification.

## Rules
1. Copy text verbatim; French copy stays French, including accents and casing.
2. Do not change prices ("2800,00 €", "2700,00 €") or dates.
3. No cookie banner, modal or testimonials. The small currency prompt (bottom left, non-blocking) exists only before the first navigation.
4. Views: Home, Journal (/blog), Contact, 404 (/pricing, /about, /careers).
5. Replace watch photos with CSS placeholders; map as a placeholder. No video or iframe.
6. Use a geometric sans and a book serif as generic stacks.
7. Only animate what §8A lists.

---

# Replica Specification

## §1 Identity
- Name: Northbound East. Tab title "Northbound East | Montres Fabriquées en France".

## §2 Palette and Typography
- White #fff and black #000; geometric sans for UI, book serif for display headings. Container max 1280px, 16px side padding.

## §3 Header (white, sticky)
- "Northbound East", "Accueil", "Signature", "Collection", "Savoir-Faire", "Journal", "Newsletter", search / account / bag icons, "EUR".
- Fixed vertical section nav on the right edge with dot indicator that follows scroll.

## §4 Hero
- Black watch on a wrist; H1 "DÉCOUVREZ L'EXCELLENCE HORLOGÈRE FRANÇAISE"; product card "Montre N°3 - 37mm" — "2800,00 €" — "Acquérir".

## §5 NOS MONTRES SIGNATURE
- Carousel with 5 positions, 3 visible, each "2800,00 €" + "Acquérir": "Montre N°3 Vauz - Noir Poli", "Montre N°3 Vauz - Radial - Noir Intégral", "Montre N°3 Vauz - Noir Mat".

## §6 NOTRE COLLECTION FRANÇAISE
- "Montre N°3 Vauz - Or Rose & Noir" — "2700,00 €"; "Montre n°3-100 Or Rose & Champagne" — "2700,00 €"; "Montre N°3 - 37mm" — "2800,00 €".

## §7 Identity and know-how
- H3 "NOS SAVOIR-FAIRE" above H2 "NOTRE IDENTITÉ"; button "DÉCOUVRIR NOS ENGAGEMENTS".

## §8 LE JOURNAL
- "ENTRETENIR SA MONTRE Northbound East" (Nov 13, 2025, 3 min read); "LE BOÎTIER DES MONTRES Northbound East : UNE INNOVATION BREVETÉE" (Oct 31, 2025, 3 min read); "À LA DÉCOUVERTE DE L’USINE VALCOURT" (Oct 24, 2025, 4 min read); "TOUT SAVOIR SUR L'ÉTANCHÉITÉ D'UNE MONTRE" (Oct 15, 2025, 4 min read).

## §9 RESTEZ INFORMÉ and footer
- Newsletter "Votre e-mail" + "S'inscrire".
- Footer columns "Contact", "Suivez-Nous", "Liens Utiles", "Nos Collections", "Boutique", "Légal"; "12 rue des Tilleuls, 25000 Valfort, France", "+33 0.00.00.00.00", "hello@northboundeast.example", "Lun - Ven : 9h - 18h", "© 2026 Northbound East".
- Currency prompt: "Passer en US dollar" / "Rester en EUR".

## §10 Sub-pages
- Journal: H1 "Plongez dans l'univers Northbound East", filter "All Posts", the 4 cards above.
- Contact: H1 "NOUS CONTACTER" and H1 "Formulaire de contact"; fields "Prénom", "Nom", "Email", "Téléphone", reason select, message, "Envoyer"; "WhatsApp"; map panel.
- 404: H2 "ERROR: PAGE NOT FOUND", H1 "404", "This page isn’t available.", "Go to Homepage".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Sticky header | — | — | Verified |
| 2 | Right-edge section dots follow scroll | not recorded | — | Not verified |
| 3 | General transitions | .2s/.3s/.4s | ease | Verified |
| 4 | fadeIn | .1s | ease-in-out | Verified |
| 5 | bounce-in | .5s | ease | Verified |
| 6 | Section fade-in | 1200ms | cubic-bezier(.445,.05,.55,.95) | Verified |
- prefers-reduced-motion disables motion.

## Responsive
- Only desktop observed.

## What Does Not Exist
- No cookie banner, testimonials, video or iframe.

## Build
- One self-contained index.html with four views, inline CSS/JS, placeholders, reduced-motion support.

## Verify
- Prices exact; dots track sections; currency prompt dismisses; views switch; no external requests.
