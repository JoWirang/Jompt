# Aurelia Lab Co — Design Community Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds playful, bold community sites: saturated colour blocks, pixel-block display type and tongue-in-cheek copy.

## Goal
Build a 1:1 replica of the Aurelia Lab Co homepage, a fictional French-language design community based in the fictional city of Valmont that runs "secret" talks and apéros for designers. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`). The site stays in French: copy the French text verbatim, do not translate it.

## Rules
- Colours (visual estimates): vivid saturated blue `#350AFF` (hero shape, intro, footer, contact), light grey / off-white `#EFEEEC` (light background), white `#FFFFFF` (text on blue, footer panels), near-black `#1E1E1E` (text on light), lime `#BCF015` (small panels, carousel progress bar, arrow circles, marquee separators).
- Type: a chunky pixel/block display face for "Aurelia Lab Co", "Un message ?" and the giant "D S ©"; a lighter serif for part of the hero headline and the header wordmark; small bracketed uppercase mono labels like "[CRITÈRE D'ACCÈS : SAVOIR RESPIRER]"; plain sans body copy. Generic font stacks only (emulate the pixel face with heavy monospace or block shapes).
- A subtle horizontal scanline/grain texture sits over the page.
- Photos are replaced by labelled CSS panels. No prices, currency, dates, venues, forms, cookie dialog or video anywhere.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Name "Aurelia Lab Co", URL `https://aurelialabco.example`, page title "Aurelia Lab Co". Multi-page in the source: homepage and /contact load; /pricing, /about, /blog and /careers are a plain 404. Replicate the homepage; contact content is summarised in §8.

## §2 Loader
After a reload a full-screen vivid blue loader shows the pixel star logo, a faint "Aurelia Lab Co", "ACCÈS PRESQUE RESTREINT" centred at the bottom and a thin grey progress bar bottom-left, then fades into the hero. Keep it short and non-blocking.

## §3 Header (fixed pill)
A narrow centred light-grey pill stays fixed at the top while scrolling: small blue pixel star/eye mark, "Aurelia Lab Co" in serif, and a two-line hamburger on the right. No visible nav links; the menu was not opened (structure lists Accueil, Évènements, A propos, Contact, Photogram, Prolink, Ticketbay — do not invent destinations).

## §4 Hero (off-white)
Large blue pixel star/eye logo above the heading, bracket label "[CRITÈRE D'ACCÈS : SAVOIR RESPIRER]", then the big headline "Aurelia Lab Co — La société secrète la moins gardée de Valmont" (brand in pixel type, the rest in lighter serif), then "[FORMATION SUR PLACE POSSIBLE]". A large abstract vivid-blue blob rises from the bottom edge, only partly visible (slow 12s ease-in-out morph).

## §5 Intro (vivid blue, white text)
Scroll-animated paragraph: words start widely spaced and overflowing to the right, then settle into normal wrapping. Copy: "Né de l'envie de 5 designers, Aurelia Lab Co organise des évènements pour rassembler les designers de Valmont. Entre talks pour partager le savoir et apéros pour l'oublier, on poursuit un but presque secret : créer des occasions de se rencontrer et de rassembler le métier." Corner labels "SOCIÉTÉ SECRÈTE", "Basée à Valmont", "Since 2025", "Aurelia Lab Co©". Two small images bottom-right: a lime panel with a black eye/star mark and an audience photo panel.

## §6 Events (light)
Wide photo panel of an audience listening to a presenter, label "■ NOS ÉVÈNEMENTS", heading "On fait des évènements secrets dans des lieux secrets. L'adresse est sur Ticketbay." Scroll-driven talk carousel: three portrait panels side by side (centre one with a lime progress bar) and one talk text at a time:
- TALK#1 AVEC HUGO VERNAY — "L'histoire du Design" — how tools (Framekit, Openpen, Pixelroom, Meshforge...) shape the creative approach.
- TALK#2 AVEC JULIEN MARCEAU — "L'UX par la philosophie" — UX design through philosophy, questioning familiar methods and frameworks; blue button "VOIR L'ÉVÈNEMENT" with a lime arrow circle.
- TALK#3 AVEC SALOMÉ ROUVIER — "L'impact des couleurs" — colour as an act of resistance and identity marker, "à l'heure où tout s'uniformise".
Each talk has "Voir l'évènement". Active card grows (flex-grow 0.6s cubic-bezier(0.7,0,0.3,1), opacity 0.4s ease).

## §7 Team "LES SAINTS REPRÉSENTANTS" (light)
Subheading "On vous montre nos têtes, mais évitez de nous reconnaître dans la rue." Five portrait panels in a row:
- Samuel Brévin — "PRÉSIDENT" / "RÉFÉRENT IA DESIGN"
- Floriane Jouvet — "TRÉSORIÈRE" / "LEAD DESIGNER"
- Daniela Moreno — "COMMUNICATION" / "UX/UI DESIGNER"
- Loïc Perrault — "PATERNARIATS" (spelled as seen) / "LEAD DESIGNER"
- Léa Morvan — "COMMUNICATION" / "UX/UI DESIGNER"

## §8 Footer (vivid blue)
Two white panels: "RÉSEAUX [+]" with "[PHOTOGRAM] [PROLINK] [TICKETBAY]" and "WEBSITE [+]" with "[ACCUEIL] [ÉVÈNEMENTS] [À PROPOS] [CONTACT]" (accordion, 500ms cubic-bezier(0.625,0.05,0,1)). Big pixel wordmark "Aurelia Lab Co"; marquee "AURELIA LAB CO EST UNE SOCIÉTÉ SECRÈTE QUI COMMUNIQUE SUR PROLINK, PERSONNE N'A ENCORE RELEVÉ L'INCOHÉRENCE ✦" (30s linear); giant white block letters "D S ©" built from horizontal bars, cropped by the viewport.
Contact page (reference only): "(Pssst) Un message ?", panels "ADRESSE EMAIL [+]" with "hello@aurelialabco.example" and "RÉSEAUX [+]", marquee "ON LIT VRAIMENT NOS MAILS ✦ MÊME LE DIMANCHE ✦ SAM ATTEND VOS COMPLIMENTS ✦ RÉPONSE SOUS 48H, PARFOIS 49 ✦ AUCUN SPEAKER N'A ÉTÉ REFUSÉ POUR SES BLAGUES ✦ L'ARGENT AUSSI EST LE BIENVENU ✦", no form.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing | Status |
|---|---|---|---|---|---|
| 1 | Blue loader | Load | Logo, "ACCÈS PRESQUE RESTREINT", progress bar, then fades | not recorded | Verified |
| 2 | Intro re-flow | Scroll | Spaced overflowing words settle into normal wrapping | scroll-driven | Verified |
| 3 | Talk carousel | Scroll | Talk #1 → #2 → #3, lime progress bar | flex-grow 0.6s cubic-bezier(0.7,0,0.3,1) | Verified |
| 4 | Sticky pill | Scroll | Header pill stays fixed | none | Verified |
| 5 | Marquee | Auto | Horizontal ticker | 30s linear infinite | Not verified |
| 6 | Accordion "[+]" | Click | Panel opens | 500ms cubic-bezier(0.625,0.05,0,1) | Not verified |
| 7 | Hover | Hover | General transitions | 300ms | Not verified |
| 8 | Grain shift | Auto | Scanline texture flicker | 400ms steps(4) infinite | Measured in CSS |

## Responsive
Only desktop 1919×998 was observed. Breakpoints 991/767/479: stack the talk carousel and team row, shrink pixel type.

## What Does Not Exist
No prices or currency, no contact form, no talk dates/venues/tickets, no video, no cookie dialog, no separate footer on contact.

## Build
One `index.html`, inline CSS and JS, CSS/SVG imagery, generic fonts, no external URLs; links `#` or `.example`.

## Verify
French copy verbatim, sticky pill, scroll-driven intro and carousel, moving marquee, reduced-motion disables animation.
