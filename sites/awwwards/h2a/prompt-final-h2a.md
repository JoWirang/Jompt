# Type & Grid Plus — Communication Agency Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds expressive, motion-led agency sites with a bold two-colour identity, pinned scroll sections and organic blob shapes.

## Goal
Build a 1:1 replica of the Type & Grid Plus site, a fictional French-language communication and marketing agency based in the fictional city of Valmarin. The build is one HTML file with three hash-routed views: a long home page, a contact page and a 404 page. All visible copy stays in French exactly as written in this prompt.

## Rules
- Copy the French strings verbatim. Do not change dates or numbers. Do not invent sections, pages, buttons, popups, newsletters or decoration that are not listed here.
- The hero "video" is replaced by a labelled panel with a CSS frame-swap animation. Never use a `<video>` tag, WebGL or external images; every visual is CSS or inline SVG.
- Do not invent a copyright line and do not show any price or statistic: the original has none.
- The cookie dialog is shown but is never functional: its buttons do nothing.
- Respect `prefers-reduced-motion`; under 780px stack everything to one column.
- No loader, spinner or loading text.

---

# Replica Specification

## §1 Identity
- Brand: **Type & Grid Plus**, tagline "la source créative", a droplet mark next to the wordmark.
- Type: communication agency in Valmarin (fictional), site language French with an fr / en pill in the header.
- Contact data (stand-ins): "12, rue des Tilleuls L-0000 Valmarin", "hello@typegridplus.example", "+000 00 00 00-1".

## §2 Site Map
| View | Hash route | Notes |
|---|---|---|
| Home | `#/` | long scrolling page |
| Contact | `#/contact` | solid bright-red header, form on dark burgundy |
| 404 | any other hash such as `#/pricing`, `#/about`, `#/blog`, `#/careers` | burgundy with a drifting red blob, no header or footer |

The header links "l'agence", "portfolio", "actus" lead to the matching home sections or to the 404 view; only "contact" is a real page.

## §3 Colour Palette
- Bright red `#FF003C` (intro, expertises, buttons, blob shapes)
- Dark burgundy `#640028` (portfolio, closing call to action, form, 404)
- Black `#000000` (footer), white `#FFFFFF` (text on dark, news section)
- Mint `#7FE3C4` for the vertical "Honors" badge fixed at the left edge

## §4 Typography
Heavy geometric display sans (stand-in "Poppins" / system sans) for headings, lowercase and large (H1 clamp from 48px to 96px). Small neutral sans for the header and body text. A handwritten accent face for small asides. Header links are small lowercase.

## §5 Layout
- Header fixed at the top on every scrolled view: left "l'agence" and "portfolio", centre wordmark with droplet, right "actus" and "contact", then the fr / en pill and a round red button clipped by the right viewport edge (white asterisk-like mark, function unverified, show it with a note).
- Badge "Honors" fixed on the left edge on every view, including the 404.
- Cookie dialog fixed bottom right on every view (dark burgundy).

## §6 Section Order and Spec (Home)
1. **Hero** — full-bleed labelled panel, no headline. Three outline pills "humain", droplet, "stratégie", "design" drift over a frame-swap animation (a desk seen from above, then the agency exterior, drawn in CSS). Round red button "Défiler vers le contenu" with a looping arrow and droplet hint (2s linear).
2. **Intro** (bright red) — H1 "Type & Grid Plus, la source créative", H2 "Agence de communication à Valmarin"; short text: born in Valmarin more than 20 years ago, merges strategy and design to reveal identities, goes to the heart of a project, highlights the essential and gives meaning before form; closing line "the best ideas do not impose themselves, they flow from the source."
3. **Expertises** (bright red, pinned) — title "Nos expertises", four panels that advance as the page scrolls and a 4-dot indicator on the right edge that morphs between dots (1.65s / 0.85s, cubic-bezier(0.33,1,0.68,1)):
   1. stratégie — deep competitive audit, brand territory, positioning, values, tone, brand naming, brand creation and rebranding
   2. digital — bespoke website, UX/UI, mobile-first, accessibility, SEO, SEA and social ads
   3. design — compelling images and graphic content, branding, print and digital, illustration, photography, motion design
   4. advertising — scales campaigns across print, display, social and TV
   Each panel ends with a link "Découvrir …".
4. **Portfolio** (dark burgundy) — H2 "plongez dans le grand bain"; a pinned horizontal carousel of 8 cards that slides sideways while the page scrolls vertically (media zoom .55s cubic-bezier(.33,1,.68,1), panel .35s ease): "Corpus Alpha" (digital, print), "Packaging" (print; a honey jar in a carton, then a lit paper lamp), "Hostels Valmarin" (digital, print), "Ville de Valmarin" (digital, print), "Œuvre Régionale" (digital, print), "B17 Valmarin" (digital, print), "Foyer Lumière" (digital, print), "Rapports annuels" (digital, print; black book, spines 2022, 2023, 2024). Red pill link "plus de projets par ici" and a skip link "Passer les projets".
5. **News** (white) — H2 "gouttagoutte, les actus fraîches", link "Voir tous les articles", six cards in a 3×2 grid (image zoom .45s ease, underline .4s cubic-bezier(0.22,1,0.36,1)):
   - 16.11.2026 · Décryptages en profondeur · "Data visualisation : pourquoi confier vos données à des experts ?"
   - 13.11.2026 · Nos derniers projets · "Data visualisation : quand l'infographie donne du sens aux données"
   - 09.11.2026 · La vie de l'agence · "Dump d'octobre"
   - 02.11.2026 · La vie de l'agence · "Type & Grid Plus reçoit une mention honorable d'un jury design"
   - 22.10.2026 · Décryptages en profondeur · "Faille PHP2Shell : des milliers de sites potentiellement exposés à Valmarin"
   - 20.10.2026 · Nos derniers projets · "Au-delà du portfolio : les coulisses humaines de l'espace Lumen"
6. **Closing call to action** (dark burgundy with bright-red organic shapes) — H2 "et si on commençait par la fin ?" with line 1 and line 3 rotated 180° and the middle line upright (show it as is; whether intentional or mid-animation is unverified, add a note). Link "intégrez-nous à votre prochain brief →", services "stratégie design digital advertising", three social icons (LinkedIn, Instagram, Facebook) drawn as simple SVG.
7. **Footer** (black) — white droplet logo; "12, rue des Tilleuls L-0000 Valmarin"; "hello@typegridplus.example"; "+000 00 00 00-1"; right side four badge-style labels "Membre de Réseau Aval", "Pack PME Valmarin", "Label Fabriqué à Valmarin", "Partenaire Cloud" (CSS tiles, not images); bottom links "Plan du site", "On parle de Type & Grid Plus", "Flot de questions", "Politique de confidentialité", "Politique de cookies", "Gérer le consentement", "Accessibilité". No copyright line.
8. **Cookie dialog** — title "Gérer le consentement"; text starting "Pour offrir les meilleures expériences, nous utilisons des technologies telles que les cookies pour stocker et/ou accéder aux informations des appareils…" continuing about consent, browsing behaviour and unique IDs, and that refusing may affect some features; the text area has its own scrollbar. Buttons "Accepter" (filled white), "Refuser" (outline), "Voir les préférences"; links "Politique de cookies", "Politique de confidentialité"; close "×". Visible only; it may cover part of the sixth news card and the right footer link.

## §7 Contact View
Solid bright-red header with "contact" in heavy italic as the current page. Page title "Contactez Type & Grid Plus, agence de communication à Valmarin". H1 "Jetez-vous à l'eau!" in bright red with a line drawing of a diving board. Intro: write in the language that suits you best — French, English, German, the local dialect, Portuguese "and in Morse…". Then a dark burgundy block "Formulaire de contact": required fields "Prénom *", "Nom *", "Entreprise *", "E-mail *", "Message *" (large textarea), optional "Téléphone"; consent checkbox "J'accepte que mes données personnelles soient utilisées à des fins de communication entre Type & Grid Plus s.a. et moi-même *."; a bot-check box "Verify you are human" (static); submit button "J'envoie !" shown disabled and non-functional. Then the same services links, social icons, footer and cookie dialog as the home page.

## §8 404 View
Dark burgundy background, an animated bright-red blob placed at a random position on every load, small title "Page non trouvée - Type & Grid Plus", H1 "404 — Page introuvable", text "Notre source créative bouillonne, mais cette page s'est évaporée!", link "plonger dans nos vraies sources" back to the home view. No header and no footer; the badge, the round red button at top right and the cookie dialog remain.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing | Status |
|---|---|---|---|---|---|
| 1 | Hero frame swap | load | panel alternates desk and exterior frames | looping CSS, ~8s | verified |
| 2 | Scroll hint | load | arrow and droplet trail | 2s linear infinite | verified |
| 3 | Expertise panels and dots | scroll | panels advance, dots morph | 1.65s / 0.85s cubic-bezier(0.33,1,0.68,1) | verified |
| 4 | Portfolio carousel | vertical scroll | cards slide horizontally while pinned | scroll-driven | verified |
| 5 | 404 blob | load of 404 | blob at random position | not timed | verified |
| 6 | Fixed header | scroll | stays at the top | none | verified |
| 7 | Closing H2 rotation | load | lines 1 and 3 upside down | not timed | unverified |
| 8 | Hover effects | hover | media zoom, panel slide, underline draw | .55s / .35s / .45s / .4s | unverified |
| 9 | Loader | — | does not exist | — | absent |

## Responsive
Desktop reference 1919×998. Below 780px: header collapses to wordmark plus round button, expertise panels stack, portfolio becomes a native swipe row, news grid becomes one column, cookie dialog spans the width. Honour `prefers-reduced-motion` by freezing the hero, blob and carousel animations.

## What Does Not Exist
No loader, no copyright line, no prices, no statistics, no newsletter, no search, no language switching behaviour beyond the static pill, no working form submission, no working cookie buttons, no video element, no real photos.

## Build
One `index.html` with inline CSS and JS, hash routing for `#/`, `#/contact` and the 404 fallback, CSS and SVG placeholders for every visual.

## Verify
- The three views switch by hash and every other hash shows the 404 view.
- Colours match §3, the badge and the cookie dialog show on every view, and the footer has no copyright line.
- The closing H2 shows lines 1 and 3 rotated; the submit button is disabled.
- No `<video>`, no external requests, no price or currency code anywhere.
