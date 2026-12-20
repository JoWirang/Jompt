---
title: Elin Hartmann
sourceUrl: https://selv.framer.website/
siteType: Portfolio
author: tole
tags: portfolio, resume, product-design, dark-glass, minimal
---

# Elin Hartmann

## Role

You are a front-end developer building the personal portfolio and résumé site of Elin Hartmann, a product designer. The whole site is one centred column of frosted dark-glass rounded cards floating over a full-screen photograph of a muted grey-green grass field at dusk, its sky a soft pink-grey. A floating vertical icon rail is fixed at the right edge. There are two views in one page: a Home view — profile card, a fanned portfolio deck, Services, Process, Selected Work, a blog list, a newsletter card, and a footer/contact card — and an About view with a profile header, a short biography, Work Experience, and a returning-clients figure. Every photograph is a labelled placeholder panel in a flat tone described in words, or in the single measured accent colour below; no real photography, video, or audio is loaded anywhere.

## Goal

The site should feel calm, nocturnal, and intimate, like a résumé card held up against an evening field: black and dark translucent surfaces, white primary text, grey secondary text, thin light borders on every card, and one bright yellow accent used sparingly, with one project panel in a bright lime-green tone described in words. Type is a clean rounded sans-serif throughout — large and bold for the name, small and grey for labels and dates. Motion is gentle and layered where it was recorded in rendered observation: card and section arrivals run over 800 ms with a soft cubic-bezier ease-out, smaller elements settle over 550 ms, hover changes run over 350 ms, a slower 1,000 ms layer arrives after a 500 ms delay, and short 400 ms fades accompany them, all exactly as set out in the motion table. Nothing loops, autoplays, or moves on its own once settled.

## Rules

- Use only the fictional person, projects, employers, posts, and copy in this prompt. Invent no further projects, clients, dates, prices, or contact details.
- Keep the palette to the single measured hex value below, plus black, white, and tones described in words. Add no further hex anywhere, including shadows, gradients, borders, and placeholder fills.
- Motion must follow the motion table exactly. Where a duration is not recorded, keep the element settled or change it instantly, and never invent a timing to make a section feel livelier.
- The portfolio deck fans out on click and the blog rows highlight on hover; those are the two signature interactions. The newsletter controls, the three unobserved rail icons, and the social labels are inert, because where they lead was never verified.
- Home and About are two views of one page, switched by the home and person icons in the right rail; no separate blog, project, contact, or error page exists.
- Every photograph area is a labelled placeholder panel. Load no real image, logo file, icon font, video, or media file.
- The only contact address allowed is a placeholder on an `.example` domain, given in the footer section.
- No cookie, consent, privacy, or age prompt of any kind appears, at any width, and no platform badge or credit link is reproduced.

# Replica Specification

## §1 Palette and type

One measured colour, and no other hex:

- `#ffd020` — bright yellow. A rare accent for a small marker, a highlighted detail, or one placeholder tone; never a full section and never body text.

Everything else is black, white, or a tone described in words: a black page ground behind the dusk field panel, frosted dark-grey translucent cards with thin light borders, white primary text, grey secondary text for labels, dates, and captions, a muted grey-green field and soft pink-grey sky inside the background placeholder, and one bright lime-green project panel. Mix those tones from black and white at partial opacity; add no further hex for any of them. The lime-green is a photographic tone inside one project panel, not a colour token, so describe it in words only.

Type has one character with three registers: a clean, rounded, friendly sans-serif throughout. The name uses it large and bold. Section headings use it at a medium size, calm rather than shouty. Labels, locations, dates, reading times, and rail captions use it small and grey, with the blog eyebrow small, uppercase, and lightly letter-spaced. No proprietary font name is specified; choose a freely available rounded sans with that character and use its regular, medium, and bold weights only.

## Background and frame

Behind everything sits a full-screen placeholder panel standing for a photograph of a muted grey-green grass field at dusk under a soft pink-grey sky, captioned "Photograph: a grass field at dusk under a pale pink-grey sky". It stays fixed while the centred column of cards scrolls over it. The column is narrow and centred, each card frosted dark-grey and translucent so the field shows faintly through it, with generously rounded corners and a thin light border. Cards stack vertically with even gaps, in the order given below, and nothing else — no top navigation bar, no hero banner, no sidebar text — frames them. On load the background layer and card imagery arrive with the slower recorded layer: a 1,000 ms fade after a 500 ms delay, accompanied by the 800 ms card arrivals and 550 ms smaller-element settles in the motion table, so the page begins dark and the field and cards emerge rather than appearing all at once. With scripting disabled, everything is simply present in its final state.

## Right icon rail

A floating vertical rail of five icons is fixed at the right edge of the viewport, vertically centred, on its own small frosted dark pill with a thin light border. From top to bottom the icons stand for home, briefcase, file, person, and paper-plane; draw them as simple inline line icons, with no icon font and no text labels. The active icon is highlighted — brighter, on a slightly lighter ground — according to the view: the home icon on the Home view, the person icon on the About view. Clicking the home icon shows the Home view and clicking the person icon shows the About view, updating the highlight at the same moment; the change of view itself has no recorded duration, so switch instantly and claim no timing. The briefcase, file, and paper-plane icons are inert: real, focusable controls that do nothing when activated, because their destinations were never observed. The rail stays fixed and present over both views and at every width, shrinking slightly on narrow screens so it never covers the card text.

## Profile card — Home

The first card introduces the designer. At its top is a portrait placeholder panel, captioned "Photograph: a portrait of the designer in soft evening light", filling the card's width with rounded corners. Beneath it, the name "Elin Hartmann" is set in the large bold sans, followed by two quieter lines: the location "Bergen, Norway" and the role "Product Designer", in small grey type. A pill-shaped button reading "About Me" sits below; activating it shows the About view, exactly as the rail's person icon does. Hovering the pill was observed to produce no visible change, so keep it visually still on hover beyond the ordinary cursor, and give it a clear focus state for keyboard use. Nothing else belongs to this card: no availability badge, no statistics row, no social icons.

## Portfolio deck — Home

The second card holds a fanned deck of overlapping project panels, like a hand of cards resting at slight angles, with the label "Portfolio" in small grey type and a pill button reading "View Portfolio". Each panel in the deck is a labelled placeholder standing for a project image, in flat tones described in words — one of them the bright lime-green panel — with short captions naming the work each stands for. Clicking or tapping a panel in the deck fans the deck out into a three-dimensional spread: the front panel comes upright and centred while its neighbours tilt away to the left and right, revealing more of each. The fan-out is fast and settles in one movement; in rendered observation the click-driven card movements belong to the recorded 400 ms and 550 ms families, so build the spread over 550 ms with the sampled soft ease-out character in the motion table, and let a second click settle the deck back to its resting fan over the same timing. The "View Portfolio" button scrolls within the same page to the Selected Work card; it opens no separate page. No panel is a link to a case study, and no project detail view exists.

## Services — Home

A card headed "Services" lists four offerings as calm rows of medium type with hairline rules between them, in this order: "Product Design", "Marketing Support", "Functional Prototypes", and "Brand Identity". No descriptions, prices, icons, or links accompany the four; keep them as four quiet lines. As the card enters view it arrives with the recorded card motion — fading and rising slightly over 800 ms with cubic-bezier(0.22, 1, 0.36, 1) easing — and then sits settled. Hovering a row changes nothing that was recorded, so keep the rows still.

## Process — Home

A card headed "Process" carries the subheading "My design process" in smaller grey type, then six steps in order: "Research", "Wireframing", "Visual Design", "Design System", "Development", and "Launch". Present them as a simple numbered or ruled list in the same quiet register as Services, each step a single line with no explanatory sentence, duration, or deliverable invented for it. The card arrives on scroll with the same 800 ms fade-and-rise as the other lower cards. The steps are not links and open nothing.

## Selected Work — Home

A card headed "Selected Work" presents three projects, each as a placeholder panel with a name and a one-line description beneath or beside it, in this order: "LUMIO" — "Light that follows your evening."; "fjell" — "Tools for slow mornings outdoors."; and "ara" — "Skincare, stripped back to essentials." One of the three panels carries the bright lime-green tone; the others are muted dark and pale tones described in words, each captioned as the photograph it stands for. The card is the scroll target of the portfolio deck's "View Portfolio" button. The projects are not links, open no case-study page, and carry no dates, client names, or results beyond the single line each. The card arrives on scroll over 800 ms as recorded; hovering a project was not recorded to change it, so keep the panels still on hover.

## Blog list — Home

A card opens with the small uppercase eyebrow "LATEST" and the heading "From the blog". Four post rows follow, each a title with a date and reading time in small grey type: "How to Sharpen Your Portfolio in Ten Small Steps", "Quiet Habits Behind a Memorable Portfolio", "Building a Personal Brand Without the Noise", and "Keeping a Reference Collection You Actually Use". Every row carries the same date, "March 4, 2026", and the same "7 min read". Hovering or focusing a row highlights it: a darker rounded background with a light border fades in around the row over 350 ms with a plain ease, exactly as recorded, and fades back out on the same timing when the pointer leaves. The rows are inert — no article page exists and none opens — but they remain focusable so the highlight is reachable by keyboard. No thumbnails, categories, or excerpts accompany the rows.

## Newsletter — Home

A card headed "From my desk to your inbox." holds one email field with the placeholder "name@email.example", a pill button reading "Subscribe", and the line "New work, notes from my process, and design finds worth sharing." in small grey type. The controls render complete and focusable, but submitting was never verified, so the button is inert: activating it sends nothing, shows no confirmation, and navigates nowhere. Build no validation messages, success state, or subscriber count. The card arrives on scroll with the 800 ms card motion.

## Footer and contact — Home

The final card asks "Have a question or an idea?" in large type, with a link-styled line reading "Let's connect" beneath it. Below sit two quiet social labels, "Dribbble" and "LinkedIn", and a "Contact" label; all three are inert, because where they lead was never verified. The contact address shown is "hello@elinhartmann.example", the only address allowed anywhere on the site. Two small credit lines close the card: "Made by Elin Hartmann" and "All work shown is fictional." No platform badge, builder credit, map, phone number, or form appears, and nothing in the footer animates beyond the card's 800 ms arrival.

## About view

Choosing the person icon, or the profile card's "About Me" pill, replaces the Home column with the About view over the same dusk field background and the same right rail, now with the person icon highlighted. Its first card repeats the portrait placeholder and the name "Elin Hartmann" as a profile header, with the location and role lines. A biography card follows, carrying one paragraph: "I am a digital product designer who cares about how things work as much as how they look. I turn tangled ideas into clear, intuitive experiences, guided by the people who will use them every day." Next, a card headed "Work Experience" lists three roles as quiet rows: "Senior Product Designer at Norvik, 2024–2026", "Senior Product Designer at Halden Studio, 2022–2024", and "Product Designer at Ara Labs, 2020–2022". The last card is headed "Returning Clients" and carries one large figure, "75%", with the line "Good work builds lasting relationships. Most clients return for their next project." The figure renders as the static value "75%": whether it ever counted up was not observed, so build no count-up and claim no timing for it. The About cards arrive with the same recorded families as Home — 800 ms card arrivals, 550 ms smaller settles — and the home icon returns the visitor to the Home view instantly.

## §8A Motion Table

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Background and imagery arrival | Load | Dusk field background layer and card imagery | Fades in from dark; the page begins black, then the field and images emerge | 1,000 ms | 500 ms | linear | Opacity |
| Card arrival | Load and scroll into view | Frosted cards in the centred column | Each card fades in while rising slightly into place, then sits settled | 800 ms | 0 ms | cubic-bezier(0.22, 1, 0.36, 1) | Opacity and translateY |
| Smaller element settle | Load and scroll into view | Labels, pills, and small elements within cards | Fades and settles into place with a soft sampled ease-out character | 550 ms | 0 ms | Sampled linear() ease-out curve | Opacity and transform |
| Slow companion layer | Load | A long layer recorded running alongside the arrival | Its visible effect was not isolated, so it is recorded only and not built as separate motion | 10,000 ms | 0 ms | linear | Not isolated |
| Portfolio deck fan-out | Click / tap | Overlapping project panels in the deck | Deck fans into a three-dimensional spread, front panel upright, side panels tilted left and right; a second click settles it back | 550 ms | 0 ms | Sampled linear() ease-out curve | Transform and opacity |
| Short companion fades | Load, scroll, and click | Small overlays and accompanying elements | Brief fades accompanying the card and deck movements | 400 ms | 0 ms | Sampled linear() ease-out curve | Opacity |
| Blog-row hover highlight | Hover / focus | Blog post rows | Darker rounded background and light border fade in around the row, and back out on leave | 350 ms | 0 ms | ease | Background and border colour |
| "About Me" hover | Hover | "About Me" pill | No visible change was observed; the pill stays still | not recorded | not recorded | not recorded | not recorded |
| View switch and rail highlight | Click | Home / About views and right icon rail | Active icon changes with the view; the switch itself is instant | not recorded | not recorded | not recorded | not recorded |
| Returning-clients figure | Scroll into view | "75%" figure on the About view | Already at its final value when seen; renders static with no count-up | not recorded | not recorded | not recorded | not recorded |
| Newsletter submission | Click | "Subscribe" button | Never verified; the control is inert | not recorded | not recorded | not recorded | not recorded |

Notes on the table: the built timings come from rendered observation at desktop and phone widths, where the same families held at both — the 800 ms card arrivals with cubic-bezier(0.22, 1, 0.36, 1), the 550 ms smaller settles, the 350 ms hover changes, the 400 ms companion fades, and the 1,000 ms background layer after its 500 ms delay. The sampled linear() curves are long spring-like ease-out samplings; reproduce their character with a soft ease-out rather than inventing a different curve, and keep every duration and delay exactly as tabled. The 10,000 ms layer is recorded honestly and deliberately not built, because no distinct visible effect could be isolated for it. Where a cell says "not recorded", build no animation for that row.

## Responsive

Two widths were exercised in rendered observation, a desktop width of 1,440 by 900 and a phone width of 390 by 844, and the recorded timing families held identically at both; no exact breakpoint values are claimed, so choose breakpoints that achieve the following layouts and keep every timing the same across widths. At both widths the site is the same single centred column of frosted cards over the fixed dusk field, because the column is already narrow: on a wide screen it sits centred with generous field visible on both sides and the icon rail at the right edge; on a narrow phone screen the column widens to nearly the full width with small side margins, the portrait and project panels keep their proportions, the deck's fan-out spread tightens so no panel leaves the card, blog rows wrap their date and reading time beneath the title if needed, and the rail shrinks and hugs the right edge without covering card text. Headings and the name scale down whole rather than reflowing into new arrangements, and no section is added, removed, or reordered between widths. No banner, prompt, or overlay appears at any width, and nothing gains further animation on the narrow screen.

## What does not exist

- No cookie, consent, privacy, or age banner or prompt, at any width.
- No separate blog, article, projects, project-detail, contact, or error page; Home and About are the only views, in one page.
- No working destination behind the briefcase, file, or paper-plane rail icons, the "Dribbble", "LinkedIn", or "Contact" labels, or the "Subscribe" button; all are inert.
- No count-up animation on the "75%" figure, and no hover change on the "About Me" pill.
- No contact form, search, account area, shop, pricing, or testimonials anywhere.
- No video, audio, autoplay media, ticker, marquee, parallax, or looping ambient motion.
- No platform badge or builder credit link of any kind.
- No invented services descriptions, process explanations, project case studies, post excerpts, or employer details beyond what is specified.
- No real photography, logo files, or icon fonts; every image area is a labelled placeholder panel and every icon is drawn inline.
- No contact details beyond the single `.example` placeholder address, and no phone number or map.
- No colours beyond the single measured hex value, black, white, and tones described in words.

## Build

Build one self-contained page with plain scripting and no page reload: the fixed dusk-field placeholder background, the centred column of frosted cards for the Home view, the About view column, and the fixed right icon rail switching between them with the correct active icon per view. Placeholder panels are flat fills in black, white, the measured yellow, or tones described in words, each with a centred caption naming the photograph it stands for, and they never load real media. Implement the recorded motion exactly: the background layer fades in over 1,000 ms after a 500 ms delay, cards fade and rise over 800 ms with cubic-bezier(0.22, 1, 0.36, 1) as they load or enter view, smaller elements settle over 550 ms with a soft sampled ease-out character, companion fades run over 400 ms, the portfolio deck fans into its three-dimensional spread and settles back over 550 ms on click, and blog rows highlight over 350 ms with a plain ease on hover and focus. Elements start transparent or offset only when scripting is active, so with scripting disabled everything is simply visible in its final state; under a reduced-motion preference every movement becomes instant and all content is present at once. The "View Portfolio" button is a real anchor scrolling within the page to Selected Work using native smooth scrolling with no claimed duration; every inert control is a real, focusable element with a visible focus state that simply does nothing when activated. Use semantic landmarks, one top-level heading per view, alt-style captions for placeholders, and keep the single measured hex value as the only hex in the stylesheet.

## Verify

- The page opens dark, then the dusk-field background fades in over 1,000 ms after a 500 ms delay while the centred column of frosted cards arrives over 800 ms, and nothing loops afterwards.
- The profile card shows the portrait placeholder, "Elin Hartmann", "Bergen, Norway", "Product Designer", and the still-on-hover "About Me" pill.
- The portfolio deck shows overlapping labelled panels, one bright lime-green, with the "Portfolio" label and "View Portfolio" button; clicking a panel fans the deck into a three-dimensional spread over 550 ms, clicking again settles it back, and "View Portfolio" scrolls to Selected Work.
- Services lists "Product Design", "Marketing Support", "Functional Prototypes", and "Brand Identity" with no descriptions; Process shows "My design process" and the six steps in order.
- Selected Work shows "LUMIO", "fjell", and "ara" with their one-line descriptions and no links or case studies.
- The blog card shows the "LATEST" eyebrow, "From the blog", and four rows each dated "March 4, 2026" with "7 min read"; hovering or focusing a row fades in its darker rounded highlight over 350 ms.
- The newsletter card shows its heading, the "name@email.example" field, the inert "Subscribe" button, and its one grey line, with no submission behaviour.
- The footer card asks "Have a question or an idea?", shows "Let's connect", the inert "Dribbble", "LinkedIn", and "Contact" labels, the `.example` address, and the two credit lines, with no badge or builder link.
- The right rail shows five icons with the home icon highlighted on Home; choosing the person icon or "About Me" switches instantly to the About view with the person icon highlighted, showing the biography, the three Work Experience rows, and the static "75%" Returning Clients figure with no count-up.
- At a phone width of 390 by 844 the column fills the width, the deck spread stays inside its card, and the rail shrinks clear of the text; at 1,440 by 900 the column sits centred with field on both sides, with identical timings at both widths.
- No banner, form submission, video, ticker, parallax, real media, extra colour, or invented copy appears anywhere, and the only hex value in the build is the single measured one.
