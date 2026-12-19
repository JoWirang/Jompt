---
title: Fizzora
sourceUrl: https://mimosaagency.com/
siteType: Agency & Studio
author: agot
tags: branding agency, creative studio, portfolio, rainbow gradient, editorial layout
---

# Fizzora — Creative and Branding Agency

## Role

You are a senior front-end engineer rebuilding a complete agency website for a fictional creative studio, in semantic HTML, modern CSS, and vanilla JavaScript with view transitions between routes. Reproduce layout, spacing, colour, typography, and motion at the exact pixel, hex, and millisecond values below. Invent no extra sections, navigation items, clients, or calls to action.

## Goal

Build the Fizzora agency site: a white, editorial, image-led site for a creative and branding agency in the fictional city of Valdora. The homepage opens with a giant blurred rainbow-gradient wordmark and an intro pill, then a selected-work band of seventeen project cards, followed in order by who-we-are copy, three campaign features, a beliefs section, a services accordion, a how-we-work section, a chaptered music feature, an approach section, a poster carousel feature, a client and industry section, a rental-brand feature, a testimonial switcher, a latest-articles list, and a closing call to action. Fixed chrome frames every page: a top-centre home link, a bottom-centre pill navigation, a bottom-left colophon button, a bottom-right language switch, and a top-right voices button. Sub-pages for About, Work, one case study, Legal, and a second-language homepage are specified after the homepage sections. Contact is a dialog, never a page.

## Rules

1. Every brand, client, person, place, publication, and project is fictional and taken from this specification. Never substitute real client names, real people, or a real city.
2. All media are labelled placeholder boxes: flat rectangle, 1px dashed border, centred caption naming the intended image or film, exact aspect ratio stated per section. Never hotlink an image, never embed a real video file, and never draw a real client logo; client logos are typeset wordmarks.
3. There are no prices anywhere on the site. The single funding figure in the news list is written in words as "5 million euros". Never use a currency symbol or a three-letter currency code.
4. The contact email uses the reserved example domain, shown as `HELLO@FIZZORA.EXAMPLE` on buttons. Never place an example-domain address at the end of a sentence; follow it with more words or wrap it in a button or link element.
5. No telephone number anywhere. The only postal address is the fictional studio address in the colophon dialog, contact dialog, and legal page.
6. Animation values are exact per section 8A. Where a row says "not recorded", reproduce the movement at a restrained default with a code comment naming the missing value; never invent a measured-sounding number.
7. Honour `prefers-reduced-motion: reduce` per section 8A: console word effects, overlays, sheets, and service slides become instant or static, and marquees stop.
8. Exactly one `h1` per page. On the homepage the `h1` is visually hidden and the giant wordmark is decorative; reproduce that relationship exactly. Heading levels never skip.
9. No cookie banner, no analytics copy, no newsletter form, no social links. Audio controls exist as buttons only; no sound ever plays.

# Replica Specification

## §1 Palette and type

Colour tokens: `--white #FFFFFF` page background; `--ink #171717` primary text; `--black #0B0B0B` transition overlay and dark panels; `--grey #767673` secondary text; `--grey-soft #8F8F8C` captions and counters; `--line #E3E3E0` hairlines; `--wash #F1F1F1` card and pill backgrounds; `--wash-warm #F1F0EE` alternating panels; `--magenta #FF38D4`, `--cyan #2CC5F9`, and `--green #44F33E` as gradient and accent stops; `--orange #FF7A1A` and `--violet #B44BF3` complete the hero gradient. The hero wordmark gradient runs cyan to orange to magenta to violet, blurred at 24px so colour fields melt inside the letterforms. One campaign feature uses a bright yellow-green background, `#D8F34E`, when its third chapter is selected.

Typography: body and interface text use a neutral grotesque sans, specified as "Fizzora Grotesk", system-ui, sans-serif, weights 400 and 500. Display headings and the wordmark use a wide grotesque, "Fizzora Breit", the same sans fallback, weight 500, letter-spacing -0.02em, lowercase for the wordmark. The visually hidden homepage `h1` is 28px at a 390px viewport. Section headings are 40px desktop, 28px mobile, line-height 1.1. Body copy is 18px, line-height 1.5. Eyebrow labels and counters are 13px uppercase, letter-spacing 0.1em. Navigation pill labels are 14px uppercase. Radii: media cards 12px, sheets 24px, pills 999px, small buttons 4px. Content padding is 24px desktop, 16px mobile; sections breathe with 96px vertical padding desktop, 56px mobile. Work cards keep a 4:5 media ratio unless a section states otherwise.

## §2 Fixed chrome

Five fixed elements frame every page, above content, below dialogs. Top centre: home link reading "fizzora — Home", 15px medium, 20px from the top. Bottom centre: pill navigation, background `--wash`, radius 999px, padding 6px, three links "ABOUT", "WORK", "CONTACT", 14px uppercase, 20px from the bottom. ABOUT and WORK navigate with the black overlay transition in section 8A row 30; CONTACT opens the contact dialog and never changes the URL. Bottom left: colophon button reading "© Fizzora Studio" — this button is the copyright line and opens the colophon dialog; there is no traditional footer. Bottom right: language switch "EN / DE", the active language in `--ink`, the inactive in `--grey-soft`, colour transition 300ms `cubic-bezier(0.16, 1, 0.3, 1)`. Top right: a collapsed "Voices" button; it is present and focusable but opens no audio in this build. A "Skip to content" link is the first focusable element. Corner links and the colophon button transition colour in 240ms `cubic-bezier(0.2, 0, 0, 1)` on hover. On load, the chrome enters with the intro choreography in rows 1 to 6: the console pill, the bottom navigation, and the corner elements fade and rise in 800ms `cubic-bezier(0.16, 1, 0.3, 1)` at delays 1000ms, 1150ms, and 1250ms.

Contact dialog: heading "Something on your mind?", a "BOOK A CALL" link to an example-domain booking address wrapped in a link element, an email button `HELLO@FIZZORA.EXAMPLE` as its label, a "Legal and privacy" link, the fictional address "14 Lantern Row, 10115 Valdora", and a CLOSE button. Overlay and body fade and translate in 450ms `cubic-bezier(0.22, 1, 0.36, 1)`. Colophon dialog: four tabs, AGENCY with About, Work, Contact, Legal; SERVICES with Branding, Websites, Campaigns; INDUSTRIES with Fashion and beauty, Seasons and drops, Technology and AI, Healthcare, Hospitality, B2B, New markets; STUDIO with About, Work, Contact, Legal. The address appears in the dialog. Sheet opacity 400ms and transform 500ms, both `cubic-bezier(0.22, 1, 0.36, 1)`; switching tab level animates in 300ms `cubic-bezier(0.2, 0, 0, 1)`; dialog links transition background colour in 300ms `cubic-bezier(0.22, 1, 0.36, 1)`. Round close buttons transition background colour in 240ms `cubic-bezier(0.2, 0, 0, 1)`. Escape closes either dialog and returns focus to its opener.

## §3 Hero and selected work

The homepage `h1` is visually hidden, exactly: "fizzora is a creative and branding agency in Valdora." It is not the visible headline. The visible hero is the wordmark "fizzora" in lowercase wide grotesque at roughly 22vw, filled with the blurred rainbow gradient from section 1, decorative and `aria-hidden`. The gradient colours shift continuously inside the letterforms; no stylesheet animation drives the shift, so its duration is not recorded — implement a slow hue drift and comment the gap. The wordmark element itself enters with a 1400ms `cubic-bezier(0.16, 1, 0.3, 1)` animation at 300ms delay, and carries 900ms opacity and filter transitions with `cubic-bezier(0.22, 1, 0.36, 1)` for state changes. Above the wordmark, centred, an intro pill, background `--wash`, radius 999px, max-width 720px, padding 18px 28px, text: "fizzora is a creative studio and branding agency for brands that like their ideas fresh and a little fizzy. We partner with curious minds and bold brands to craft identities, stories, and digital experiences that pop." Note the pill wording differs from the hidden `h1`; keep both exactly. Intro lines above the hero animate in 700ms `cubic-bezier(0.22, 1, 0.36, 1)` at delays 0ms, 320ms, and 640ms; an intro row exits in 600ms `cubic-bezier(0.4, 0, 1, 1)`; the intro container settles in 700ms `cubic-bezier(0.4, 0, 0.2, 1)` at 250ms delay.

Below the hero, the selected-work band: seventeen project cards in a staggered editorial grid, each a placeholder media box at 4:5 with the client name and tagline beneath, name colour transition 250ms on hover with no zoom and no overlay. Cards enter in 1000ms `cubic-bezier(0.16, 1, 0.3, 1)` with an 80ms stagger, delays running 650ms to 1370ms across the first ten cards. The seventeen fictional projects: "Lexica by Hartwell Group" — "Giving lawyers certainty." "Clearvoice" — "Giving voice its clarity." "Shopovia" — "Shifting the way a continent shops." "Datamond" — "Naming a new market." "MAISON VERRE" — "Keeping an icon ahead of its time." "Verdant Capital Group" — "Building one family of brands." "Waveform" — "Letting the city speak for itself." "ODDMENT" — "Making room for the unexpected." "Foodlane" — "Taking one brand across a continent." "Chargepoint" — "Charting the charging map." "Appeals Centre Valdora" — "Bringing fairness online." "Terra Lumen" — "Bringing nature's medicine to light." "Rentaro" — "Redefining ownership." "Chainlink Balance" — "Setting the new standard." "Voyager Luggage" — "Bringing joy to travel." "Roadsense" — "Reading the road." "Peachline Arts" — "Giving artists a home."

## §4 Who we are

Heading "Who we are". Opening copy: "We are a set of optimistic dreamers able to believe in you before anyone else." Continue with two further sentences in the same voice about operating as a creative studio that stays small, senior, and close to founders. A wide placeholder box labelled "Studio portrait placeholder, 16:9" sits beside the copy. No statistics, no client logos, and no call to action in this section.

## §5 Campaign feature: Lexica

A full-width feature panel for the legal-technology client Lexica by Hartwell Group. Controls: language buttons EN, DE, NL, PL, IT, RO; a SUBTITLES toggle shown pressed; a SOUND OFF button; and a LEARN MORE link. Displayed quote: "It is not just about the AI. It is about what is behind it." Media area is a placeholder box labelled "Campaign film placeholder, 16:9"; the film never plays and no sound control changes anything audible. Language buttons are pills transitioning colour and background colour in 240ms, background with `cubic-bezier(0.2, 0, 0, 1)`. Feature visual slides cross-fade opacity in 600ms `cubic-bezier(0.16, 1, 0.3, 1)`; feature video placeholders fade opacity in 400ms.

## §6 Campaign feature: MAISON VERRE

Feature panel for the fashion house MAISON VERRE. Copy opens: "We are with you at every pivotal moment. When a new paradigm takes shape and there is a threshold to cross, the brand must already know who it is." Continue for two sentences about heritage and reinvention. A carousel button labelled "MAISON VERRE: Next image" advances a stack of placeholder images at 4:5; slide opacity transitions in 600ms `cubic-bezier(0.16, 1, 0.3, 1)`. A LEARN MORE link sits under the copy.

## §7 What we believe

Heading "What we believe". Three belief items, each a bold lead sentence plus supporting copy. "It all starts with Hope." — before designing anything, look for what there is to hope for in an idea, because hope is the brief behind every brief. "The heart is faster than the mind." — people decide in a second whether to trust a company, before they read a single claim, so the first feeling must be the true one. "Nothing is boring to us." — a sample archive, an appeals body, and a platform for charge point operators all contain a story worth telling well. Link: "MORE ABOUT US". The About page carries five belief items; the homepage shows these three.

## §8 Campaign feature: Shopovia

Feature panel for the commerce platform Shopovia with a LEARN MORE link and the line "Shopovia. Shifting the way a continent shops." Media placeholder labelled "Commerce campaign placeholder, 16:9", slide fade 600ms `cubic-bezier(0.16, 1, 0.3, 1)`. No prices, product names, or shopping interface appear in the panel.

## §9 What we do

Heading "What we do". Intro copy: "We give a new company or a new idea its name, its identity, its website and the campaign that introduces it to the world." An accordion of three services, first open by default. "01 Branding" — "A name is the first story a company tells. We find it, then build the identity and the guidelines that keep it recognisable everywhere." "02 Websites" — "Structure, copy, design and development of websites that load fast and rank well in search." "03 Campaigns" — "Launch campaigns, brand films, social content and out of home advertising that bring a brand in front of the right people." Opening one item closes the previous and swaps a preview panel beside the accordion: Branding shows a placeholder labelled "Identity system placeholder, 4:3"; Websites shows the Datamond preview with the line "Monetise data, fuel AI."; Campaigns shows a placeholder labelled "Campaign still placeholder, 4:3". Accordion item background, head padding, and body grid rows transition in 400ms, grid rows with `cubic-bezier(0.22, 1, 0.36, 1)`; preview visual opacity transitions in 400ms with the same easing. Links under the accordion: "EXPLORE BRANDING" and "BOOK A CALL", the latter an example-domain booking link.

## §10 How we work

Heading "How we work". Four statements, each a short paragraph. Every project is founder-led, with a custom team built for each piece of specialised work. Photographers, filmmakers, and developers come from a network of more than five hundred creatives in nineteen countries. A project begins with a workshop with the people who lead the company, and every later decision is measured against what that room agreed. A launch identity and website take four weeks; a complete brand with strategy and website takes twelve weeks. No pricing, no retainer language, and no process diagram beyond the four statements.

## §11 Music feature: Waveform

Feature panel for the music platform Waveform. Chapter buttons in a row: TRAILER, O.N.A, SKY DEEP, GALESTIAN, INTAKTOGENE, AVER, KIDKANEVIL, DAHU. First chapter selected by default. Selecting a chapter marks it active and changes the panel background; selecting SKY DEEP turns the background bright yellow-green `#D8F34E`. A "Waveform: next ad" button advances chapters, a SOUND OFF button is present but silent, and a LEARN MORE link sits below. A marquee track inside the panel loops in 60000ms linear infinite. Media placeholder labelled "Music film placeholder, 16:9", fades in 400ms `cubic-bezier(0.22, 1, 0.36, 1)`. Chapter buttons are pills with the 240ms colour and background transitions from section 5.

## §12 Our approach

Heading "Our approach". Copy opens: "We use every tool available to make the best work possible." Continue with two sentences stating that all tools stay in the hands of a senior team that chooses technology per problem, never per fashion. A placeholder box labelled "Studio process placeholder, 16:9" accompanies the copy.

## §13 Poster feature: Forest Alliance

Feature panel for the fictional Forest Alliance. A counter reads "01 / 05". Five poster slides, each a placeholder box at 3:4 labelled "Poster placeholder" with a headline; the first reads "10 ARGUMENTS, WHY WE NEED RAINFORESTS." and one slide carries the quote "#forestfriends". A next button advances the counter from 01 / 05 to 02 / 05 and swaps the poster; slide opacity transitions in 600ms `cubic-bezier(0.16, 1, 0.3, 1)`. Caption swap animates in 350ms `cubic-bezier(0.16, 1, 0.3, 1)`. LEARN MORE link and closing line "Forest Alliance. Protecting what matters."

## §14 Who we work with

Heading "Who we work with". Copy: "We are industry agnostic, because the world is exciting in all its breadth. What brings our clients together is appetite: for clarity, for beauty, and for being believed." A client logo marquee typesets seven wordmarks — Shopovia, MAISON VERRE, Foodlane, Lexica by Hartwell Group, Rentaro, Waveform, Voyager Luggage — looping in 36000ms linear infinite on desktop and 28000ms in the mobile breakpoint. Industry links in a two-column list: Fashion and beauty; Technology and AI; Finance and future of work; Hospitality and experiences; Lifestyle and culture; Healthcare and wellness; Climate and sustainability; Legal and policy. Sub-heading "When we come in" with four stages, Start, Scale, Change, Expand, each with one sentence describing the moment a company calls the studio. Two further marquees belong to the work bands on this page: a visual marquee looping in 40000ms linear infinite and a reel marquee looping in 34000ms linear infinite; both pause under reduced motion.

## §15 Rental feature: Rentaro

Feature panel for the rental brand Rentaro with counter "01 / 03", a "Rentaro: next ad" button, a SOUND OFF button, and a LEARN MORE link. Three slides, placeholder boxes at 16:9 labelled "Rental campaign placeholder", slide fade 600ms `cubic-bezier(0.16, 1, 0.3, 1)`, band tile media transform 240ms `cubic-bezier(0.22, 1, 0.36, 1)` on hover, tile view opacity 350ms `cubic-bezier(0.16, 1, 0.3, 1)`.

## §16 In their words

Heading "In their words". A testimonial switcher with four name buttons; first selected by default, quote and attribution cross-fading opacity in 600ms `cubic-bezier(0.22, 1, 0.36, 1)` with a 120ms delay on the incoming text. Fictional people: "Clara Whitfield, Marketing Manager, Lexica by Hartwell Group" — "For me it has been nothing but a joy collaborating with you on this, from the first discovery call to the final film." "Britta Lindqvist, Marketing Manager, Chainlink Balance" — "They perfectly integrated our visions and expectations after just one workshop and continued to sharpen every decision after it." "Laura Freye, Head of Brand, Shopovia" — "The identity gave our teams a language they actually use, in every market, every week." "Vera Wien, Founder, Terra Lumen" — "They believed in the idea before anyone else did, and then made everyone else believe it too."

## §17 Latest

Heading "Latest" with a "FIZZ NOTES" link to the studio journal. Article rows, each with a category label and title, hover opacity and icon transform in 240ms `cubic-bezier(0.2, 0, 0, 1)`: "Recognised by the Design Annual." category Award. "The exposure economy." category Fizz Notes. "They promised exposure. Here is what I got." category Fizz Notes. "No more free labor: a freelancer's toolkit." category Fizz Notes. "Looking back." category Fizz Notes. Client news rows: "Lexica joins Hartwell Group." "Waveform acquires Northwind Audio." "Clearvoice raises 5 million euros." Article pages themselves are not built; rows link to example-domain addresses wrapped in link elements.

## §18 Closing call to action

Heading "Tell us what you are making." Two actions: "BOOK A CALL" example-domain booking link and the email button labelled `HELLO@FIZZORA.EXAMPLE` as a button element. Nothing else follows on the homepage: no footer columns, no address block, no social row. Reloading restores scroll position near the bottom but resets interactive state: accordion to Branding, poster counter to 01 / 05, Waveform chapter to TRAILER, testimonial to Clara Whitfield.

## §19 Sub-pages

About page: one `h1` reading "fizzora is a creative studio and branding agency in Valdora, a laboratory for new paradigms that gives brands, campaigns and websites the clarity and beauty they need to be believed." Sections: Our community with a photo carousel of placeholder boxes; What we believe with five items, the three from section 7 plus "Clarity is kindness." and "Beauty is a business case.", each with two sentences; What we do with tabs BRANDING, WEBSITES, CAMPAIGNS reusing the section 9 copy; Studio, How we work, and Our approach reusing sections 10 and 12; Clients with filter buttons ALL, CULTURE, TECHNOLOGY, FASHION, HEALTH, FINANCE, CLIMATE, LAW, PUBLIC filtering a typeset client list; closing call to action identical to section 18. Service slides cross-fade opacity in 600ms `cubic-bezier(0.22, 1, 0.36, 1)`, slide media transform in 240ms with the same easing.

Work page: one `h1` reading "Work. Brands, campaigns and platforms made since 2015." Twenty-three featured projects in the card pattern of section 3, the seventeen homepage projects plus six more fictional ones: "Nordbank" — "Making money feel calm." "Petal and Stem" — "A florist, replanted." "Orbital" — "Satellites for small teams." "Kaffa Roasters" — "Slow coffee, fast city." "Museum of Light" — "An exhibition you can hear." "Fleetfox" — "Logistics with a grin." Below, an "All projects" list and view controls STACK, INDEX, COLOUR switching the grid presentation; filter and view-control timing is not recorded. Work names and filters transition colour in 250ms.

Case study page for Lexica: one `h1` reading "Giving lawyers certainty with Lexica". Intro copy: "In law, trust is earned with proof, and the AI that lawyers welcome will be the one that shows its sources. Lexica by Hartwell Group is built on that idea: made for lawyers by lawyers, on verifiable legal sources, in more than ten European countries and their languages. For its hero campaign we made one bet: no actors. Practising lawyers from four countries play themselves." Meta lines: industry Legal and policy; services Campaigns and communications. Gallery of eighteen placeholder images at mixed ratios and one film placeholder; counter reads "01 / 18". Language buttons EN, DE, NL, PL, IT, RO as in section 5.

Legal page: one `h1` reading "Legal Notice and Privacy Policy", a line "Last updated 20 May 2025", and plain fictional legal copy naming the operator "Fizzora Studio", address "14 Lantern Row, 10115 Valdora", registration and tax identifiers written as fictional placeholders in words, managing director "Dario Serra", hosting and privacy-friendly analytics described generically, and the sentence "We do not currently use cookies or similar tracking technologies on this website." Contact line gives `hello@fizzora.example` for legal questions, followed by more words in the same sentence.

Second-language homepage: one `h1` in the second language naming the studio as a creative and branding agency in Valdora, navigation labels translated, section headings translated in the same order as the homepage, reached from the EN and DE switch with the same black overlay transition. Keep the fictional brand name unchanged in both languages.

## §8A Motion Table

Sources: CDP rendered, CSS measured, JS literal, live observation. Trust order on conflict: CDP rendered, CSS measured, JS literal, live.

| # | Movement | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Tooling and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Intro lines rise | Page load | Three intro lines opacity and transform | faded and lowered to settled | 700ms each; delays 0, 320, 640ms | cubic-bezier(0.22, 1, 0.36, 1) | None | Web Animations API; alt GSAP timeline | Instant | CDP rendered |
| 2 | Intro row exit | Page load | Intro row opacity and transform | visible to cleared | 600ms | cubic-bezier(0.4, 0, 1, 1) | None | Web Animations API | Instant | CDP rendered |
| 3 | Intro container settle | Page load | Intro container transform | offset to rest | 700ms, delay 250ms | cubic-bezier(0.4, 0, 0.2, 1) | None | Web Animations API | Instant | CDP rendered |
| 4 | Hero wordmark entrance | Page load | Wordmark opacity and filter | blurred and faded to full | 1400ms, delay 300ms | cubic-bezier(0.16, 1, 0.3, 1) | None | Web Animations API; alt CSS keyframes | Static final state | CDP rendered |
| 5 | Wordmark state transitions | State change | Wordmark opacity and filter | state to state | 900ms each | cubic-bezier(0.22, 1, 0.36, 1) | None | CSS transition | Instant | CSS measured |
| 6 | Hero gradient drift | Continuous | Gradient position inside letterforms | colour fields shifting | not recorded | not recorded | None | Canvas or CSS background animation; comment the gap | Static gradient | Live |
| 7 | Work card entrance | Page load and scroll into band | Card opacity and transform | faded and lowered to settled | 1000ms; 80ms stagger, delays 650 to 1370ms | cubic-bezier(0.16, 1, 0.3, 1) | First band on load | Web Animations API; alt GSAP ScrollTrigger | Instant | CDP rendered |
| 8 | Chrome entrance | Page load | Console pill, bottom nav, corners | faded and lowered to settled | 800ms; delays 1000, 1150, 1250ms | cubic-bezier(0.16, 1, 0.3, 1) | Fixed elements | Web Animations API | Instant | CDP rendered |
| 9 | Client logo marquee | Page load, loops | Logo track transform | 0 to -50 percent | 36000ms desktop, 28000ms mobile, infinite | linear | None | CSS keyframes | Static row | CDP rendered and CSS measured |
| 10 | Music feature marquee | Panel in view, loops | Feature track transform | 0 to -50 percent | 60000ms, infinite | linear | None | CSS keyframes | Static | CSS measured |
| 11 | Visual marquee | Page load, loops | Visual track transform | 0 to -50 percent | 40000ms, infinite | linear | None | CSS keyframes | Static | CDP rendered and CSS measured |
| 12 | Reel marquee | Page load, loops | Reel track transform | 0 to -50 percent | 34000ms, infinite | linear | None | CSS keyframes | Static | CDP rendered and CSS measured |
| 13 | Caption swap | Poster advance | Band caption | old caption to new caption | 350ms | cubic-bezier(0.16, 1, 0.3, 1) | None | CSS keyframes | Instant | CSS measured |
| 14 | Colophon tab level | Tab switch in dialog | Dialog level panel | level to level | 300ms | cubic-bezier(0.2, 0, 0, 1) | None | CSS keyframes | No animation | CSS measured |
| 15 | Colophon sheet | Open and close | Sheet opacity and transform | hidden to shown | opacity 400ms, transform 500ms | cubic-bezier(0.22, 1, 0.36, 1) | Fixed dialog | CSS transition | Instant | CSS measured |
| 16 | Contact dialog | CONTACT click, close | Overlay and body opacity and transform | hidden to shown | 450ms each | cubic-bezier(0.22, 1, 0.36, 1) | Fixed dialog, URL unchanged | CSS transition | Instant | CSS measured and live |
| 17 | Services accordion | Item click | Item background, head padding, body grid rows | closed to open | 400ms each | grid rows cubic-bezier(0.22, 1, 0.36, 1) | None | CSS grid-rows transition | Instant | CSS measured and live |
| 18 | Accordion preview swap | Item click | Preview visual opacity | 0 to 1 | 400ms | cubic-bezier(0.22, 1, 0.36, 1) | None | CSS transition | Instant | CSS measured |
| 19 | Testimonial switch | Name click | Quote and attribution opacity | old to new, incoming delayed | 600ms, incoming delay 120ms | cubic-bezier(0.22, 1, 0.36, 1) | None | CSS transition | Instant | CSS measured and live |
| 20 | Feature slide fade | Next button, chapter click | Slide opacity | 0 to 1 | 600ms | cubic-bezier(0.16, 1, 0.3, 1) | None | CSS transition | Instant | CSS measured and live |
| 21 | Service slide fade | About tab switch | Slide opacity | 0 to 1 | 600ms | cubic-bezier(0.22, 1, 0.36, 1) | None | CSS transition | Instant | CSS measured |
| 22 | Slide media hover | Hover | Slide image transform | scale 1 to 1.03 | 240ms | cubic-bezier(0.22, 1, 0.36, 1) | None | CSS transition | No movement | CSS measured |
| 23 | Feature film fade | Slide change | Film placeholder opacity | 0 to 1 | 400ms | cubic-bezier(0.22, 1, 0.36, 1) | None | CSS transition | Instant | CSS measured |
| 24 | Band tile hover | Hover | Tile opacity and transform; media transform | rest to raised | opacity 400ms, transform 240ms | cubic-bezier(0.22, 1, 0.36, 1) | None | CSS transition | Instant | CSS measured |
| 25 | Timeline tile drift | Scroll | Timeline media translate | offset to rest | 400ms | cubic-bezier(0.16, 1, 0.3, 1) | Scroll-linked band | CSS transition; alt GSAP ScrollTrigger | Static | CSS measured |
| 26 | Work name and filter hover | Hover | Name and filter colour | ink to grey | 250ms | not recorded | None | CSS transition | Instant | CSS measured |
| 27 | Card and dot states | Hover, active change | Card background; open state opacity; dot background | state to state | 240ms each | cubic-bezier(0.22, 1, 0.36, 1) | None | CSS transition | Instant | CSS measured |
| 28 | Language switch hover | Hover | Option colour | grey to ink | 300ms | cubic-bezier(0.16, 1, 0.3, 1) | None | CSS transition | Instant | CSS measured |
| 29 | Pill, corner, close, latest hovers | Hover and focus | Background, colour, opacity, icon transform | rest to hover | 240ms each | cubic-bezier(0.2, 0, 0, 1) | None | CSS transition | Instant | CDP rendered and CSS measured |
| 30 | Page transition overlay | Route or language change | Full-screen black overlay, old page out | covered then revealed | old page 420ms; group 720ms; navigation settles in about 1000ms | cubic-bezier(0.4, 0, 0.6, 1) | Scroll resets per route | View Transitions API; alt GSAP overlay | Instant swap | CSS measured and live |
| 31 | Back-navigation hero hold | Browser back | Hero cover element | held then released | 720ms | linear | Restores scroll | View Transitions API | Instant | CSS measured |
| 32 | Cursor pill | Pointer move over work | Pill opacity and width | hidden to labelled | opacity 180ms, width 320ms | cubic-bezier(0.22, 1, 0.36, 1) | Follows pointer | Vanilla JS; alt GSAP quickTo | Hidden | CSS measured |
| 33 | Voice console choices | Voices interaction | Choice background; marker transform and background | state to state | 240ms and 340ms | cubic-bezier(0.2, 0, 0, 1) | None | CSS transition | Instant | CSS measured |
| 34 | Scroll reveal rise | Section enters viewport | Reveal element transform and opacity | lowered to settled | 800ms | cubic-bezier(0.16, 1, 0.3, 1) | IntersectionObserver, once | CSS keyframes; alt GSAP ScrollTrigger | Static | CSS measured, trigger attributes added at runtime |
| 35 | Console word effects | Reading interaction | Single word transform, opacity, colour effects: pop 700ms, pop-ring 600ms, pop-spray 700ms, stamp 400ms, tilt 600ms, shrink 500ms, bloom 600ms, glitch 400ms steps(5, end), bold 400ms, gleam 600ms, spark 600ms, spectrum 600ms linear, type 80ms step-end, fizz 400ms ease-out, bubbles 900ms ease-out | word rest to effect and back | per effect as listed | per effect as listed | None | CSS keyframes | All disabled | CSS measured, not observed on homepage |
| 36 | Eased scrolling | Wheel and touch | Page scroll position | eased scroll | not recorded | not recorded | Whole page | Lenis-style smoothing; alt native scroll | Native scroll | JS literal presence only |

Script check found eased-scroll and view-transition routing, no duration, stagger, or spring literals in fetched chunks; timed values come from the rendered capture or stylesheet. Dominant easings: `cubic-bezier(0.22, 1, 0.36, 1)`, `cubic-bezier(0.16, 1, 0.3, 1)`, `cubic-bezier(0.2, 0, 0, 1)`; dominant durations 240ms, 400ms, 600ms, 900ms; marquees 28 to 60 seconds.

Reduced motion: under `prefers-reduced-motion: reduce`, the console system is disabled wholesale with transitions and animations removed, word effects do not run, contact and colophon overlays and sheets appear instantly, service slides are static with no hover transform, marquees stop, the gradient is static, and page changes swap instantly.

## Responsive

Breakpoints at 1180px, 699px, 520px, and 400px, plus hover and pointer media queries. At 390px wide there is no horizontal overflow, the hidden `h1` computes to 28px, and the homepage stacks to roughly 10024px tall. Below 1180px the work grid goes from three columns to two and feature panels stack copy above media. Below 699px the grid goes one column, the intro pill stretches full width with 16px margins, chapter buttons wrap, the client marquee runs at 28000ms, and section padding drops to 56px. Below 520px the bottom pill navigation shrinks labels to 12px and the colophon and language corners move above it so nothing overlaps. Below 400px the wordmark stays within the viewport at 22vw and testimonial names wrap two per row. Hover-only effects, including the cursor pill and tile media scale, are disabled on coarse pointers.

## What does not exist

No prices, shop, cart, or checkout. No traditional footer; the colophon button is the copyright line. No contact page; CONTACT opens a dialog and the URL does not change. No social links, no telephone number, no newsletter form, no cookie banner. No audible audio: SOUND OFF and Voices are buttons only. No playable video files; every film is a labelled placeholder. No dark-mode toggle. Journal article pages, industry pages, and service detail pages are not built; their links point to example-domain addresses. The second-language site mirrors the homepage only.

## Build

Build one static site with routes for home, about, work, the Lexica case study, legal, and the second-language homepage. Semantic landmarks, one `h1` per route with the homepage `h1` visually hidden, section 1 tokens as CSS custom properties. Intro choreography, card entrance, and chrome entrance with the Web Animations API at rows 1 to 8 values; marquees and word effects as CSS keyframes; accordion, switcher, carousels, dialogs, and filters in vanilla JavaScript with keyboard support and focus return. Route changes use the View Transitions API with the black overlay at row 30 values, falling back to an instant swap. Eased scrolling is optional and must yield to reduced motion. Every image and film position is a labelled placeholder at the stated aspect ratio.

## Verify

Homepage `h1` hidden with exact text, wordmark decorative, pill wording different from the `h1`. Seventeen work cards with exact fictional names and taglines, entering at 1000ms with 80ms stagger. Accordion opens Websites, closes Branding, swaps preview to the Datamond line. Poster counter moves 01 / 05 to 02 / 05. SKY DEEP chapter turns its panel `#D8F34E`. Testimonial switch cross-fades at 600ms with 120ms incoming delay. CONTACT opens the dialog without changing the URL; colophon tabs switch at 300ms. Route and language changes pass through the black overlay. Marquees loop at 36000ms, 60000ms, 40000ms, and 34000ms. At 390px no horizontal scroll. Reduced motion: console effects off, overlays instant, marquees and gradient static. No price, currency symbol, telephone number, social link, or real client, person, or city name anywhere.
