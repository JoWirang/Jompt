---
title: Crumb and Signal Studio
sourceUrl: https://www.panko.dk
siteType: Agency & Studio
author: tole
tags: studio, branding, portfolio, editorial, motion
---

# Crumb and Signal Studio

## Role

You are a senior front-end designer-developer rebuilding a small brand and digital design studio homepage as a single, self-contained page. Work from this specification only. The studio, its clients, people, places, quotations and project names below are fictional; build them exactly as written and do not substitute real organisations, real portfolios or stock copy.

## Goal

Produce a calm, mostly white, typography-led studio homepage whose confidence comes from restraint: one huge sentence that keeps changing one word, a drifting belt of client cards, six selected projects, a long filterable client index, three long testimonials, and a contact panel that slides over the page instead of navigating away. The page should feel like a printed annual report that happens to move — generous white space, hairline rules, small grey labels, oversized black sentences, and a single hot orange used so rarely that it reads as a punctuation mark. Every interaction is quiet and physical: words rise, panels glide in from the right, rows nudge, and a small custom cursor dot boils at its edges like a hand-drawn circle.

## Rules

- Build one page only. Navigation items labelled Projects, Profile and Contact may scroll, open overlays, or be inert anchors; do not build separate pages, a checkout, a blog, or a client login.
- All media are labelled placeholder boxes. Each box carries a short caption inside it describing the fictional image it stands for, for example "[Placeholder: harbour at dawn, duotone]". Never hot-link photographs, never use a real logo, and never leave an empty grey rectangle without its label.
- Client names are fictional wordmarks set in type, not images. Do not draw or approximate any real company logo.
- Use only the seven colours listed in §1. Do not introduce a second accent, a gradient wash, or coloured section backgrounds beyond the pale grey surfaces named there. Project placeholder boxes may use flat tints mixed from those colours only.
- No cookie banner, consent bar, newsletter modal, chat widget, age gate, or pop-up of any kind.
- Respect reduced-motion preferences: when the visitor prefers reduced motion, every entrance, belt, cursor wobble and panel slide described here becomes instant or static, and rotating words simply swap.
- Keep body text left-aligned, ragged right, with no justified columns and no centred paragraphs except where a section explicitly says so.
- Links and email addresses use the .example domain only, for example hello@crumbandsignal.example.
- Keyboard access is part of the design: filter menus, drawers and the contact panel must be openable, escapable and focus-visible, with a visible focus ring in the accent colour.
- Do not add a loading screen, progress bar, preloader percentage, or page-transition fade. Page changes and first paint are instant; motion begins after content is already present.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours and no others:

- Paper white `#ffffff` — the page background, card faces, drawer and contact panel surfaces.
- Ink `#1b1b1b` — headlines, body text, the dark testimonial ground, and the custom cursor dot.
- Secondary grey `#605f5f` — supporting sentences, sector labels, captions and inactive filter text.
- Tag grey `#ededed` — the fill behind small pill tags and sector chips.
- Hairline `#d9d9d9` — row rules, card borders and dividers.
- Surface grey `#f2f2f2` — alternating placeholder tints, hover fills and the quiet band behind the client index controls.
- Signal orange `#ff5f1f` — used only for the full stop after the studio name, the active filter dot, focus rings, and one small arrow in the contact panel. If orange appears more than a handful of times on screen at once, remove some.

A dark variant of the testimonial band inverts to ink ground with paper-white text; its greys are the same seven colours at reduced opacity, never new hex values.

Type is a single neutral grotesque sans-serif family in two weights, regular and medium, with tight, even colour and slightly condensed-feeling capitals. Describe it by character only: a plain, workmanlike grotesque with flat terminals, a double-storey a, and numerals that sit on the baseline like text. No serif, no display face, no monospace anywhere. Display sentences run at about 52px on wide screens with line-height near 1.2 and letter-spacing pulled very slightly negative; at tablet width the display size steps down to about 28px, and on phones to about 24px, always keeping the same line-height ratio so the sentence block never jumps. Section headings sit in the 36–50px range. Captions and card titles are about 18px on desktop and 14px on phones. Body copy is 16px, small labels and row metadata are 14px, and the smallest legal line is 12px. Weight contrast is minimal: medium is reserved for the studio name, active states and the first words of headings; everything else is regular, and hierarchy comes from size and grey value rather than boldness. Sentence case everywhere, including headings; the only capitals are proper names and the small sector labels, which stay sentence case too.

Layout constants: page edge padding is 24px on desktop and tablet and 8px on phones. Corner radius is 8px for cards, panels and buttons, and 4px for media placeholder boxes. Hairlines are 1px. The content column is full-bleed to the page edge rather than a narrow centred container; text blocks cap their measure around 60 characters even though rows and cards run edge to edge.

## §2 Fixed header

A fixed header floats over the top of the page with no background fill at rest. Left: the wordmark "Crumb and Signal." set at about 22px medium, the final full stop in signal orange, preceded by a tiny round mascot mark — a simple ink disc with two white eye dots, drawn as inline shapes, roughly the height of the capitals. Right: three text links, Projects, Profile, Contact, at 16px, spaced about 32px apart, ink on transparent. Each link is a rolling label: the word is duplicated in a clipped vertical stack so that on hover the visible copy rolls up and the duplicate rolls in from below. The header hides while scrolling down and returns while scrolling up, translating up by its full height plus a margin and fading as it goes; near the very top it is always visible. On phones the three links shrink but stay on one line; there is no hamburger menu, because three short words fit. The header must never gain a drop shadow or a solid bar; when it passes over the dark testimonial band, a twin copy in paper white takes over so the words stay legible.

## §3 Hero sentence with rotating word

The first screen is mostly empty white. Near the top, below the header, sits one display sentence across most of the width: "Crumb and Signal. A small design studio partnering with [rotating word] brands and in-house teams to deliver great [rotating word], always grounded in a crisp narrative." The two bracketed slots are live windows: the first cycles through sector words such as "harbour", "fintech", "bakery", "museum", "railway" and "clinic"; the second cycles through service words such as "branding", "websites", "packaging", "campaigns" and "identities". Each window is exactly as wide as its current word, and when the word changes the window width animates smoothly so the rest of the sentence reflows without a jump, while the outgoing word slides up and fades and the incoming word rises into place. Some words are marked fast and dwell for a shorter beat; most dwell longer. The rotating words are also buttons in disguise: clicking a sector word opens the tag drawer (§9) filtered to that sector, and clicking a service word opens the same drawer in service mode. They show no underline at rest; on hover they take the tag-grey fill as a soft highlight pill behind the word. Below the sentence, a single text link, "See selected projects", with a small downward arrow, smooth-scrolls to §5. The hero occupies roughly one viewport height on desktop; on phones the sentence wraps to more lines and the link follows immediately, with no forced full-screen height.

Entrance: the whole sentence is split into words, each word starting invisible and shifted down about 10px, then rising and fading in one after another in reading order, beginning shortly after load. The rotating windows participate as single words in that stagger.

## §4 Client card belt

Directly under the hero sentence, a horizontal belt of client cards drifts slowly and continuously, looping seamlessly. Each card is a tall rounded rectangle, roughly portrait, with a hairline border and paper-white face, containing a placeholder box for a project image at the top, the fictional client name in medium type, its sector in secondary grey, and a two-digit index number. There are about forty-six fictional clients in the full roster — invent names in the same spirit as "North Pier Bank", "Alder Insurance", "Fernway Rail", "Moss and Co. Bakery", "Harbourlight Museum", "Palefield Clinic" — each with a one-word sector such as banking, insurance, food, culture, health, energy, retail or software, and numbers running 01 to 46. The belt moves at a constant, unhurried pace, pauses its drift while the pointer hovers over it, and can be dragged horizontally with pointer or touch, resuming its drift after release. Cards at the belt's edges are clipped by the page edge, not faded. On hover a card's placeholder tint deepens slightly and its name gains the rolling-label treatment. The belt is decorative navigation: clicking a card opens that client's story overlay (§10). For reduced motion, the belt is static and scrollable by drag or keyboard focus.

## §5 Selected projects

Heading block: a small label "Selected projects" in secondary grey, then a display line, "Good ideas made tangible." Six large project features follow in an asymmetric two-column arrangement on desktop: alternating wide and narrow cards, offset vertically so the columns never align into a rigid grid, with generous white gaps. Each feature is a large placeholder box (labelled, for example "[Placeholder: property app screens on a kitchen table]") above a title row: client name in medium at about 20px, then a one-sentence description in secondary grey, for example "Brand, product and design system for a harbour city's leading home-finding platform." The six fictional features are: a property platform, a relief charity's fundraising campaigns, a supply-chain software identity, a pension provider's unified design system, a hearing-health awareness platform, and a skincare brand for new parents. On hover, the placeholder box scales its inner tint layer up slightly within its clipped frame while the frame itself stays still, and the custom cursor (§11) grows into its labelled state. On phones the six features stack in one column at full width, descriptions below titles, with the same vertical rhythm compressed.

## §6 Client index with filters

Heading block: display line "Our clients." followed by a supporting sentence, "A partner to brands shaping culture and founders building the future." Beneath it, two filter controls sit in a sticky row that stays visible while the index scrolls: "Services" and "Sector", each a text button showing its current value, starting at "All". Opening one reveals a small menu listing the options — services such as Strategy, Brand, Digital and Activation; sectors such as Fintech, Charity, Cosmetics, Insurance, Food and Drink, Energy, Pension, Sport, Property, Software, Health, Consulting, Education, Industry and Consumer Tech. Choosing an option closes the menu, updates the button label, marks the choice with the orange dot, and filters the rows below with a gentle fade of the list. Only one menu is open at a time; Escape closes it and returns focus to its button; arrow keys move within the menu.

The index itself is a long list of hairline-separated rows, one per fictional client, running edge to edge. Each row shows, left to right: the client name at about 20px, its sector in secondary grey, a cluster of small tag-grey pills naming the services delivered (for example "Brand positioning", "Visual identity", "Art direction"), and a right-aligned action label, either "View case" or "Read story". Row numbers renumber after filtering so visible rows always count from 01. Rows are links: "View case" rows open the tag drawer in project mode, "Read story" rows open the story overlay. On hover the row's hairlines darken, the whole row nudges a few pixels right with a springy ease, and the action label rolls. If a filter combination matches nothing, the list is replaced by a quiet message, "No clients match.", with a "Clear filters" button that resets both filters. Initially only the first portion of rows is shown, with a "Load more" text button, rolling-label style, revealing the rest; after filtering, all matches show at once. On phones the pills wrap under the name and the action label drops to its own line, but rows remain hairline-separated and full width.

## §7 Relations and testimonials

A heading, "15 years of relations.", with a supporting sentence about designing to discover what is next through human relationships and long partnerships. Below, three long testimonials are presented one at a time on the dark ink band, in large paper-white type at about 28–36px, each followed by a name and role in secondary grey, for example "Maren Holt, Chief executive, North Pier Bank" and two further fictional founders. Small previous and next arrow buttons sit at the band's lower edge; switching slides the outgoing quote out and the incoming quote in, or cross-fades if that is simpler, but never auto-advances. Quote marks are typographic and part of the text. The band's corners use the 8px radius and it is inset by the page edge, so white page shows around it like a card. A subtle film-grain overlay may sit on the dark band and on large placeholder boxes, shifting position in small steps; it must be faint enough to read as texture, not noise, and it stops entirely under reduced motion. On phones the quote type steps down and the arrows move below the attribution.

## §8 Contact invitation and footer

After the testimonials, a final invitation block on white: a supporting sentence, "Crumb and Signal partners with brands and in-house teams to deliver great solutions, always grounded in a crisp narrative.", then a large rolling-label link, "Let's work together", which opens the contact panel (§9) rather than navigating. Below it, a details grid in small type: an "Office" column with a fictional street address in a fictional harbour district; two people columns, each with a fictional founder name, the role "Founder and design director", an .example email address and a fictional phone number; and a social column with a single text link. The footer closes with the wordmark again, a copyright line, "© All rights reserved", and a Contact link that also opens the panel. A small playful element sits near the footer: a round "hole" disc in ink from which a simple mascot face with two hands peeks up when it scrolls into view, ducks back down after a few seconds, and repeats while visible; moving the pointer near it tilts the face slightly toward the pointer. It is decoration only, hidden from assistive technology, and static under reduced motion.

## §9 Drawers: tag, project and contact panels

Three overlays share one behaviour and one visual language. Each is a panel that slides in from the right over a dimmed veil, inset by 8px from the viewport edges with 8px radius, paper-white, with a close button at its top corner. Opening locks page scroll; closing reverses the slide; Escape and veil clicks close; focus moves into the panel on open and returns to the opener on close.

The tag drawer opens from hero rotating words and from tag pills. It has a heading naming the tag, a short paragraph about the studio's approach to that service or sector, a list of the services included as small pills, and a companion column of matching project cards, each a placeholder thumbnail, client name, sector and one-line summary. On wide screens the text panel and the card column slide in as two adjoining sheets with a slight stagger; below tablet width the card column is hidden and only the text sheet shows, full width. The project drawer, opened from "View case" rows, is the same shell in a different mode: heading "Projects", the two filter controls repeated at its top, and the filtered client rows as compact cards. The contact panel is a single sheet: heading "It takes two to tango." adapted to the fictional studio as "It takes two to make a signal.", a paragraph explaining that clients work directly with the two founders, the office address, and the two founders' contact columns with .example emails and fictional phone numbers, plus the orange arrow beside the primary email. Panel content scrolls internally while the page behind stays still.

## §10 Story overlay

"Read story" rows and belt cards open a story overlay: a sheet that rises over a veil, containing one fictional case study. Structure: a large display title pairing client name with a short line, for example "Alder Insurance — Making cover simple and online."; a wide placeholder hero box; two text sections headed "Challenge" and "Solution" in medium type with two or three short paragraphs each; a horizontal gallery strip of placeholder boxes that scrolls sideways with a row of small progress dots beneath it that shift as the gallery scrolls; and a credits block listing fictional deliverables as pills. The sheet scrolls internally, its close button stays pinned, and opening a story from inside a drawer replaces the drawer rather than stacking two veils. Story content is invented per client but follows this template exactly; six fully written stories are enough, with remaining clients reusing the template with their own names and sectors.

## §11 Custom cursor

On devices with a fine pointer and a wide viewport, the native cursor is replaced by a small ink dot, about 16px, whose edge continuously wobbles through a cycle of irregular blob shapes, like a hand-drawn circle being redrawn — a stepped, boiling outline rather than a smooth morph. Over ordinary links and buttons the dot grows to about 36px. Over project features and story rows it grows to about 96px, turns paper-white with an ink label inside reading "View case" or "Read story" as appropriate, with a tiny plus or eye glyph variant for story links. Over text inputs it disappears and the native text cursor returns. The dot follows the pointer without lag or trailing physics, fades out when the pointer leaves the window, and is entirely absent on touch devices, narrow viewports, and under reduced motion, where the native cursor is used throughout.

## §8A Motion Table

All durations below are measured values; anything not listed here is not recorded and must not be invented. Easing names describe the curve character: "settle" is a strong ease-out that arrives quickly and rests gently, "spring" overshoots slightly, "panel" is a long ease-in-out for large sheets.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load, shortly after first paint | Hero sentence words | Each word rises about 10px and fades in, staggered word by word in reading order | 600ms per word, 35ms stagger, starting about 400ms after load | settle |
| Rotating word change, every dwell beat | Hero sector and service windows | Window width animates to the new word; outgoing word slides up, incoming word rises in | 920ms | spring-like stepped curve |
| Dwell between word changes | Hero rotating words | Ordinary words rest longer; marked fast words rest briefly | 2800ms ordinary, 1300ms fast | not recorded |
| Scroll down / up | Fixed header | Translates up out of view and fades; returns on scroll up | 350ms | ease |
| Hover | Rolling labels in header, links and buttons | Label rolls up, duplicate rolls in from below | not recorded | not recorded |
| Continuous | Client card belt | Constant slow horizontal drift, seamless loop, pauses on hover, draggable | 120000ms per loop | linear |
| Hover | Selected project placeholder | Inner tint layer scales up within its clipped frame | 600ms | settle |
| Hover | Client index row | Row nudges right; hairlines darken | 400ms nudge, 200ms hairlines | spring for nudge, ease for colour |
| Hover | Tag pills | Background fill deepens | 200ms | ease |
| Filter change | Client index list | Whole list fades from transparent to opaque | 400ms | ease-out |
| Click rotating word, pill, or View case | Tag or project drawer | Veil fades in; text sheet slides from right; card column follows with a short delay; close button slides last | 800ms veil and sheet, 1000ms card column and close button with 150ms delay | panel |
| Close drawer or contact panel | Veil, sheets, close button | Reverse slide and fade, slightly quicker in feel | 800ms | panel, reversed curve |
| Click Contact or Let's work together | Contact panel | Veil fades, sheet slides from right, close button follows | 800ms | panel |
| Scroll into view | Section headings and first project image | Rise about 50px and fade in | 800ms | strong ease-in-out |
| Page load | Case sidebar style elements, where present | Slide in about 50px from the right | 2000ms | gentle ease-out |
| Page load, delayed | "More" link on contact card | Rises about 32px and fades in after a pause | 1000ms with 500ms delay | settle |
| Hover over project feature | Placeholder image loop | Cycles through a small set of placeholder tints while hovered | 300ms per step | not recorded |
| Scroll into view, then repeating | Footer mascot peek | Face and hands pop up from the hole, duck down, repeat while visible | 900ms pop with 150ms delay, 750ms duck with 50ms delay, about 4200ms up and 1400ms down | spring |
| Continuous | Grain overlay on dark band and media | Grain position jumps in small steps | 660ms loop | stepped |
| Pointer move and hover state change | Custom cursor dot | Boiling blob outline cycles; dot resizes between rest, link and labelled states; label fades | 640ms boil loop, 200ms resize, 150ms label fade | stepped for boil, ease-out for resize and label |
| Menu open | Mobile-style clip menu, if used | Circular clip reveal from the header corner | 300ms | ease-in-out |

Reduced motion: every row above becomes instant or static; the belt stops, the cursor boil stops, words swap without sliding, and panels appear without travelling.

## Responsive

Two main breakpoints shape the page, with a third for the drawer companion column. Above about 1200px the full layout applies: 24px page edge, 52px display type, two-column selected projects, drawer text sheet plus card column. Between about 810px and 1199px the page edge stays 24px but display type steps down to about 28px, captions to 14px, selected projects keep two columns with tighter gaps, and the drawer card column narrows. Below about 1024px the drawer card column is hidden entirely and sheets run full width. Below about 810px the phone layout applies: 8px page edge, display type about 24px, hero sentence wraps freely with no fixed height, selected projects stack in one column, client rows wrap their pills under the name, filter controls stay sticky in a compact row, testimonials shrink, the details grid stacks, and the custom cursor is disabled. The header never collapses into a hamburger; its three links simply shrink. Nothing on the page may cause horizontal scrolling at any width; the belt and story gallery clip or scroll within their own frames. These behaviours were verified at a wide desktop viewport and a narrow phone viewport; intermediate widths follow the breakpoint rules above but were not individually verified, so treat exact mid-range spacing as flexible as long as the hierarchy and order hold.

## What does not exist

There is no pricing table, no services price list, no blog or news section, no team grid beyond the two founders in the contact details, no awards wall, no client logo strip separate from the card belt, no newsletter signup, no search box, no language switcher, no dark-mode toggle for the whole page, no video hero, no background music, no chat bubble, and no cookie or consent banner. There are no separate pages for Projects, Profile or Contact in this build; those words open drawers, scroll, or rest as anchors. Do not invent any of these to fill space — the white space is the design.

## Build

Build with semantic HTML, one stylesheet, and small vanilla scripts for the rotating words, belt drag, filters, drawers, story overlay, header hide-on-scroll, testimonial switcher, mascot peek and custom cursor. Use CSS custom properties for the seven colours, page edge, radii and display size so breakpoints change values in one place. Split hero words with script at load, preserving the rotating windows as single units and keeping an accessible plain-text version of the sentence for screen readers. Filtering is client-side over the row data attributes; renumber visible rows after each filter. Drawers and the story overlay are dialog-like elements with focus trapping, Escape handling and scroll locking. Placeholder boxes are divs with the surface-grey or tag-grey fill, 4px radius, and their caption label centred in secondary grey at 14px. The belt duplicates its card list once for a seamless loop and translates the track; dragging temporarily overrides the translation. Keep all fictional copy in the markup, not fetched. No external fonts, images, icon libraries or frameworks are required; system grotesque fallbacks in the character described in §1 are acceptable.

## Verify

Check the finished page against this list before calling it done. The hero sentence reads correctly with either rotating word at any moment, the windows resize without reflowing the page height, and clicking a rotating word opens the matching drawer. The belt drifts, pauses on hover, drags, and loops without a visible seam. Selected projects show six features with labelled placeholders and hover scale. The client index filters by service and sector together, renumbers rows, shows the empty message with a working reset, and reveals the remainder with Load more. Testimonials switch with the arrows and never auto-advance. The contact panel, tag drawer, project drawer and story overlay each open, trap focus, close on Escape and veil click, and return focus to their opener. The header hides on scroll down and returns on scroll up, staying legible over the dark band. The custom cursor appears only on wide fine-pointer devices, grows over links, and shows its label over projects. At phone width nothing scrolls horizontally, display type is small, and projects stack. With reduced motion enabled, nothing drifts, boils, slides or staggers. Finally, confirm only the seven listed colours appear, every email ends in .example, every placeholder is labelled, and no banner, modal or extra section has crept in.
