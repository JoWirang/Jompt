---
title: Northlight Connected Studio
sourceUrl: https://weareenvoy.com/
siteType: Agency & Studio
author: tole
tags: agency, consultancy, portfolio, editorial, minimal
---

# Northlight Connected Studio

## Role
You are a senior front-end designer-developer building a single-page marketing site for a fictional connected customer-experience consultancy. Work from this specification only. Recreate the layout rhythm, typographic scale, spacing, and motion behaviour described here with entirely fictional brand, client, people, place, and copy content. Do not fetch, copy, or hotlink any real logo, photograph, video, client name, or text from elsewhere.

## Goal
Produce one long, calm, editorial homepage that presents the studio as a trusted innovation partner: a full-viewport video hero, a large positioning statement, a three-phase focus section, a plain services list, a generous featured-work grid mixing still and moving media, a text-led engagements list, three studio locations, and a quiet contact footer. The page should feel spacious, confident, and monochrome, with motion limited to gentle fades, short rises, and one delayed headline entrance.

## Rules
- Everything visible is fictional: the studio name, every client, every project description, every city block, every email address, and every phone-style number in this brief is invented. Keep it that way; do not substitute real brands.
- Use labelled placeholder boxes for all photography and video. Each placeholder states its subject in words, for example "[Placeholder: looping showreel — studio team sketching a retail wall]". Never use stock-photo URLs, external image services, or generated imagery.
- No consent bar, privacy pop-up, newsletter modal, chat widget, or tracking notice of any kind.
- No pricing, no checkout, no login, no search overlay, and no form fields anywhere on the page. Contact is by plain email links only.
- Email links use the fictional domain in the form hello@northlight.example. Never use a real domain.
- Keep the palette to the measured values in §1. Do not add accent colours for buttons, tags, or hover states beyond those values.
- Type is described by character only. Use a neutral grotesque sans stack for everything and a mono companion for small labels; do not load a named proprietary typeface.
- Motion timings come only from the Motion Table in §8A. Where a behaviour is marked "not recorded", build it statically or with an instant state change; do not invent a duration.
- Respect prefers-reduced-motion: with it set, all entrances resolve instantly to their final state and the hero video placeholder stays still.
- Semantic landmarks throughout: header, nav, main, section with labelled headings, footer. Every placeholder box carries an accessible label describing the missing media.

# Replica Specification

## §1 Palette and type
Measured colours, and the only colours to use (seven values maximum):
- Paper white `#fff` — page background, card background, text on dark panels.
- Ink black `#000` — primary text, rules, footer text.
- Near-black plum-charcoal `#1e1d23` — dark section panels and the hero overlay tint.
- Mid grey `#9b9b9b` — secondary text, captions, inactive labels, hairlines on white.
- Deep grey `#555` — body copy where pure black would be too hard, small print.
- Pale grey `#c8c8c8` — placeholder box fill and disabled-looking dividers.
- Oxblood `#61082c` — used sparingly, only as a deep tint inside a few placeholder boxes and one dark work tile; never for text or buttons.

No gradients except a soft dark scrim over the hero placeholder so white hero text stays legible. Borders are 1px hairlines in mid grey at low emphasis or solid black where a section rule is called for. Corner radius is essentially square: media tiles and panels have sharp corners; the only rounded shapes are small circular badges (50% radius) and pill-shaped tag outlines (fully rounded, 999px) used for service tags on work cards.

Type character: a clean, slightly condensed grotesque sans with even stroke weight, tight letter-spacing on large sizes, and generous line-height on body text. A matching mono is used for eyebrow labels, index numbers, and location codes, always uppercase with wide tracking. The root font size is 10px, so rem values below read as tens of pixels. Observed scale: hero and section headlines between 3.8rem and 5rem on desktop, rising to an oversized 11rem for the largest display word; sub-headlines 3rem–3.6rem; card titles 2.2rem–2.4rem; body copy 1.7rem–1.8rem; captions and tags 1.4rem–1.6rem; mono labels about 13px. Headlines are sentence case, never all-caps, with full stops kept as part of the statement. Body copy is left-aligned, ragged right, maximum measure roughly 60 characters.

Layout grid: a wide fluid container with side padding that grows at larger widths, twelve-column thinking on desktop, single column on mobile. Vertical rhythm is airy: sections separated by 120px–200px of white space on desktop, roughly half that on mobile. Nothing is centred except the hero statement block, which sits low-left rather than dead centre.

## §2 Header and navigation
A slim fixed header, white background, hairline bottom border, height about 72px on desktop. Left: the wordmark "Northlight" in the grotesque sans, medium weight, about 2rem, black, followed by a small stacked descriptor in mono grey: "Connected Customer Experience Consultancy" on two lines at 11px. Right: a horizontal nav of five text links — Home, Services, Careers, Insights, Contact — 1.6rem, black, spaced about 36px apart. Links have no underline at rest; on hover the colour shifts to mid grey (timing in §8A). There is no call-to-action button in the header and no search icon.

On mobile the nav collapses behind a plain hamburger toggle at the top right (two or three black bars, no label text, aria-label "Menu"). Opening it reveals a full-width white panel under the header with the five links stacked at 2.4rem, each row separated by a hairline. The panel expansion uses the measured 500ms height/transform behaviour in §8A. The header stays fixed while scrolling; whether it hides or shrinks on scroll was not recorded, so keep it simply fixed and opaque at all times.

## §3 Hero
Full-viewport hero, minimum height 100vh, filled edge to edge with a dark placeholder box labelled "[Placeholder: looping muted showreel — hands assembling a connected retail display, slow push-in]". A dark scrim in the near-black panel colour sits over it. Content is anchored to the lower-left, inside the container padding, bottom offset about 8vh.

Hero copy, top to bottom:
- Eyebrow in mono, white, uppercase, tracked out: "Northlight — Connected Customer Experience Consultancy".
- Display headline in white, 5rem desktop / 3.4rem mobile, tight leading, two lines: "We build connected" then a rotating final word slot. The rotating word is a single inline span that enters with the headline rise described in §8A (450ms, 600ms delay). Fictional rotation words, in order: "brand", "commerce", "web", "product", "environmental" — followed by the fixed word "experiences." on the same line where width allows. Only the entrance of the first word was measured; the interval between word swaps and the exit behaviour beyond the measured slide-out keyframes are not recorded, so if you implement rotation, swap words without adding any new timed animation beyond reusing the measured 450ms rise and its mirror slide-out.
- A short white paragraph, 1.8rem, max-width about 520px: "A trusted innovation partner to established brands and tomorrow's category leaders."
- No buttons in the hero. A small mono scroll hint at the bottom-right corner reads "Scroll" with a thin vertical line beneath it; the line does not animate (not recorded).

The whole hero content wrap fades in once on load with the measured 400ms opacity transition after a 400ms delay (§8A). The video placeholder itself has no controls, no play button, and no poster frame treatment beyond the scrim.

## §4 Positioning statement and focus
Directly under the hero, on white, a large statement block with generous top padding (about 160px desktop). A mono eyebrow reads "What we do". Below it a headline at 3.8rem–4.6rem, black, maximum width about 900px: "Northlight is a full-service digital experience consultancy. We use the power of design, technology and data to create business impact." The words "design", "technology" and "data" may be underlined with a 2px black rule; no colour change.

Next, the focus section. Eyebrow: "Our Focus". Headline: "Connected Customer Experiences." Then a body paragraph at 1.8rem, deep grey, two to three lines: "We help organisations navigate three critical phases in the development of modern companies, and then build exceptional brand and digital experiences that create value across the whole customer journey."

Beneath, three numbered rows, each separated by a black hairline, index in mono grey, title at 2.4rem black, one-line description in deep grey at 1.7rem:
- 01. Brand Innovation — "Positioning, identity systems and launch stories for new offers."
- 02. Digital Transformation — "Platforms, commerce and service design that modernise the core."
- 03. Growth Acceleration — "Campaigns, content and optimisation that compound after launch."
Rows are not links and have no hover fill; any row hover effect is not recorded, so keep them static. Each row reveals on scroll with the standard 400ms fade-and-rise (§8A).

## §5 Services list
A plain two-column services index on white, introduced by the eyebrow "Services". Six service names set large, 3rem desktop, black, one per line in the left column flow, wrapping to two columns at desktop width:
Brand & Strategy; Commerce; B2B & B2C Websites; Digital Products; Digital Environments; Marketing & Media.
Each name is a text link to a fictional in-page anchor (for example #services-brand) with no arrow glyph and no underline at rest. Hover shifts colour to mid grey using the measured colour transition (§8A). There are no icons, no descriptions, and no images in this section — the restraint is the point. On mobile the list is a single column at 2.2rem with 16px row gaps.

## §6 Featured work
Eyebrow: "Featured Work". Headline at 3.8rem: "Defining industries and propelling companies forward." Below, a staggered two-column grid on desktop (columns offset vertically by about 80px for an editorial stagger), single column on mobile, gap about 48px horizontal and 96px vertical. Ten fictional projects. Each card contains, top to bottom: a media placeholder box (aspect ratios alternate between 4:3 and 16:10; roughly every third card is a moving-media placeholder labelled as a muted loop), a client name at 2.4rem black, a one-line outcome description at 1.7rem deep grey, and a row of pill-outline service tags in mono 12px uppercase with mid-grey borders.

Fictional projects, in order:
1. Lumen Audio — "Beautifully simple product and commerce experiences that redefined a listening category." Tags: Brand & Strategy, Commerce, Digital Products, Marketing & Media. Still placeholder: matte speaker on a pale backdrop.
2. Fairway Labs — "Dynamic commerce and mobile app experiences that aid in pushing the game forward." Tags: Brand & Strategy, Commerce, Digital Products. Still placeholder: golfer checking a phone at dawn.
3. Northbeam Connect — "Breakthrough brand and digital experiences that give drivers the ability to go with confidence." Tags: Brand & Strategy, B2B & B2C Websites, Digital Products, Digital Environments, Marketing & Media. Moving placeholder: dashboard glow in a parked van.
4. Burger Barn Group — "Immersive brand and digital experiences that redefine what workspaces can be." Tags: Brand & Strategy, Digital Environments. Still placeholder: bright test-kitchen interior.
5. Alto Home — "Delightful commerce and product experiences that make you feel at home even when you are not." Tags: Brand & Strategy, Commerce, Digital Products, Marketing & Media. Still placeholder: doorbell camera view of a porch.
6. Velvet Spirits — "Original brand and product experiences that connect connoisseurs with culture." Tags: Brand & Strategy. Still placeholder: amber bottle against oxblood backdrop (the one tile allowed the oxblood tint).
7. Kapsule — "Contemporary mobile app and commerce experiences that put comfort at your fingertips." Tags: Brand & Strategy, Commerce, Digital Products, Marketing & Media. Moving placeholder: app screens sliding over a bedroom scene.
8. Summit Athletics — "Bespoke digital experiences that invite global creators to actively test products in style." Tags: Brand & Strategy, Digital Environments. Still placeholder: runner lacing shoes in a studio.
9. Indigo Pantry — "Elevated commerce and product experiences that connect inner wellness with natural beauty." Tags: Brand & Strategy, Commerce, Marketing & Media. Still placeholder: jars and botanicals on stone.
10. Honest Hound — "Authentic brand and commerce experiences that set the standard for human-grade pet food." Tags: Brand & Strategy, Commerce. Moving placeholder: dog waiting by a kitchen counter.

Cards reveal on scroll with the standard 400ms opacity-and-transform reveal. Card hover behaviour (image scale, title underline, cursor change) was not recorded as a timed effect, so keep hover static apart from the link colour shift on the title. Whole card is one link to a fictional anchor such as #work-lumen-audio.

## §7 Featured engagements
Eyebrow: "Featured Engagements". Headline: "Our collaborative approach turns clients into partners and engagements into impact." Then a text-only list of twelve fictional engagements. Each row: client name at 2.2rem black on the left, a mono service label in mid grey beside or beneath it, and a two-to-three-line description at 1.7rem deep grey, maximum width about 640px. Rows separated by hairlines, padding about 40px vertical. No images in this section.

Fictional engagements, in order (name — label — description):
1. Harbor Wireless — Digital Environments — "We partnered with Harbor Wireless, a leading fictional carrier, to build immersive digital experiences that explain how next-generation networks will transform the way we live, work and play."
2. Streamline Pictures — Brand & Strategy / B2B Website — "We partnered with Streamline Pictures, a fictional streaming studio, on numerous engagements including global brand initiatives, partner training platforms and worldwide title releases."
3. PawMart — Brand & Strategy — "We partnered with PawMart, a fictional pet-supply retailer, to develop new private-label brands and products focused on the natural ingredients pet parents desire."
4. Sunrise Coffee — Brand & Strategy — "We partnered with Sunrise Coffee, a fictional coffee chain, to align the executive team, craft a new brand vision and chart a path forward."
5. Magic Parks Studio — Digital Environments — "We partnered with Magic Parks Studio, the fictional research arm of a theme-park company, to imagine and build digital experiences and attractions that create wonder for millions."
6. Hearth Devices — Digital Environments — "We partnered with Hearth Devices, the fictional connected-product division of a technology giant, to reimagine and push the boundaries of what is possible in digital retail experiences."
7. Garden Table — Brand & Strategy / B2C Website — "We partnered with Garden Table, a fictional chef-led restaurant chain, to define the future of the brand and build customer-first digital experiences."
8. Harvest Soup Co. — Brand & Strategy — "We partnered with Harvest Soup Co., a fictional packaged-foods company, to conceive and create a new-to-world brand that was recognised as a category pacesetter."
9. Kindred Snacks — Brand & Strategy — "We partnered with Kindred Snacks, a fictional company on a mission to make the world a little kinder one snack and act at a time, to develop new products and re-establish their leadership in a growing category."
10. Taco Mesa — Brand & Strategy — "We partnered with Taco Mesa, a fictional restaurant group, to work with executives to uncover and unlock a new brand vision capable of uniting over 100,000 employees."
11. GreenGrow — Brand & Strategy / Commerce / Digital Products — "We helped found and build a smart water-controller company that was later acquired by GreenGrow, a fictional leader in lawn and garden care."
12. GrillMaster — Digital Commerce / Digital Products — "We partnered with GrillMaster, a fictional maker of outdoor grills, to design and launch their line of connected products as well as a direct-to-consumer commerce experience."

Each row reveals on scroll with the standard 400ms fade-and-rise. Rows are not links.

## §8 Locations and footer
Locations block on white, eyebrow "Studios". Three columns on desktop, stacked on mobile. Each column: a large mono code at 3rem ("OC", "SD", "CHI" style — use fictional codes "LA", "PDX", "ATX"), city line at 1.8rem black, then address lines in deep grey at 1.6rem:
- LA — Los Angeles, CA — 1200 Fictional Avenue, Suite 100, Los Angeles, CA 90000.
- PDX — Portland, OR — 88 Invented Street, Suite 200, Portland, OR 97000.
- ATX — Austin, TX — 400 Imaginary Road, Suite 2S, Austin, TX 78000.
All addresses are invented; keep the zeroed postcodes so nothing resolves to a real place.

Contact block beside or below the locations, three groups with mono labels:
- New Business — newbusiness@northlight.example — +1 (555) 010-0100.
- General Inquiries — hello@northlight.example — +1 (555) 010-0101.
- Careers — careers@northlight.example — link "View Openings" to #careers.
Email links are black, underlined on hover only, colour transition per §8A.

Footer: hairline top border, small print at 1.4rem mid grey: "© 2026 Northlight Connected Studio" on the left; right side text links "Instagram", "LinkedIn", "Privacy", "Terms" pointing to fictional anchors (#instagram, #linkedin, #privacy, #terms), separated by commas or wide gaps. No social icons, no back-to-top button, no newsletter field.

## §8A Motion Table
All timings below are measured values, reconciled with rendered behaviour taking priority over stylesheet literals. Anything not listed here is not recorded and must not be given an invented duration.

| Trigger | Element | Effect | Duration | Delay | Easing |
|---|---|---|---|---|---|
| Page load | Hero content wrap | Opacity fade-in | 400ms | 400ms | ease |
| Page load | Rotating headline word span | Rises 30px into place while fading in (top 30px → 0, opacity 0 → 1, fill forwards) | 450ms | 600ms | ease |
| Word swap (exit half only) | Rotating headline word span | Slides up 30px while fading out (top 0 → -30px, opacity 1 → 0, fill forwards) | 450ms | 600ms | ease |
| Scroll into view | Section blocks, focus rows, work cards, engagement rows (reveal wrapper) | Opacity 0 → 1 with a short upward transform settle | 400ms | 0ms | ease |
| Scroll into view | Larger component reveal wrapper | Opacity and transform, same settle | 400ms | 0ms | ease |
| Tap / click (mobile) | Menu toggle and panel | Transform and height expansion of the nav panel | 500ms | 0ms | ease |
| Hover | Nav links, service names, email links | Colour shift toward mid grey | 100ms–250ms | 0ms | ease |
| Hover | Generic interactive elements | All-property micro-transition where applied | 200ms | 0ms | ease |
| State change | Overlay-style fade layers (visibility paired with opacity) | Opacity with delayed visibility toggle | 250ms–400ms | 0ms–300ms | ease / ease-in-out |

Notes on reconciliation: the headline rise is the only keyframed animation on the page; its 450ms duration and 600ms delay were confirmed both in the stylesheet and in rendered playback, on desktop. On mobile the same headline entrance was not captured as a started animation, so treat the mobile hero headline as appearing with the hero fade only — do not claim the rise on small screens. The scroll reveal (400ms opacity plus 400ms transform, firing repeatedly as blocks enter) is the dominant motion on both viewports. The mobile menu expansion at 500ms was observed only on the small viewport. Hover colour timings come from stylesheet literals (100ms, 200ms, 250ms variants); no separate hover animation was rendered, so keep hover changes to colour only. Video placeholder playback behaviour, parallax, marquee movement, header hide-on-scroll, card image zoom, and the word-rotation interval are all not recorded.

## Responsive
Breakpoints measured in the stylesheet: 600px, 768px, 992px, 1200px, and 2000px, with hover-capable styles gated behind a hover media query. Behaviour by range:
- Below 768px (mobile, verified at 390×844): single column everywhere; hero headline 3.4rem; nav behind the hamburger toggle with the 500ms panel expansion; work grid single column with 64px vertical gaps; locations and contact stacked; section padding roughly 64px–96px.
- 768px–991px (tablet, breakpoint-inferred, not directly captured): two-column work grid may begin, services list in two columns, locations in two or three columns, hero headline about 4.2rem, nav still collapsed or just switching to inline depending on width — choose inline nav from 992px only, matching the dominant breakpoint.
- 992px and up (desktop, verified at 1440×900): inline nav, staggered two-column work grid, three-column locations, full section padding, hero headline 5rem.
- 1200px and up: container side padding widens; type scale unchanged.
- 2000px and up: container caps and centres; background stays white to the edges.
Tablet behaviour is inferred from breakpoints only and was not rendered; desktop and mobile were both rendered and their motion confirmed separately as noted in §8A. Touch targets on mobile: nav rows and footer links at least 44px tall.

## What does not exist
- No consent banner, and no privacy pop-up of any kind.
- No newsletter signup, email capture field, or contact form.
- No search, no filters, no sorting on the work grid.
- No pricing, plans, or commerce functionality.
- No testimonials carousel, client logo wall, awards strip, or statistics counters.
- No team grid, leadership photos, or office photography beyond labelled placeholders.
- No blog cards or insights feed on the homepage; Insights is a nav link only.
- No chat widget, no back-to-top button, no sticky call-to-action bar.
- No dark-mode toggle; the page is white with one dark hero and oxblood used only inside placeholder art direction.
- No page-transition curtain or preloader; content is present immediately, with only the hero fade and headline rise on load.

## Build
Single static page, semantic HTML, one stylesheet, minimal JavaScript. JavaScript responsibilities, and nothing more: (1) an IntersectionObserver that adds the revealed class to reveal wrappers as they enter the viewport, driving the 400ms opacity/transform transition; (2) the mobile menu toggle that expands and collapses the nav panel with the 500ms height/transform transition and correct aria-expanded state; (3) optionally, the hero word rotation reusing only the measured 450ms rise and slide-out, with the swap interval left as an implementation detail clearly outside the measured spec. No frameworks required; if one is used, output must remain a single page with the same structure. Placeholder boxes are divs with the pale grey fill, a centred mono label describing the missing media, and role="img" with an aria-label. The hero placeholder is a dark panel-colour box with the showreel label in white mono at its lower-right. All links point to in-page fictional anchors or the fictional email domain. Fonts: system grotesque sans stack and system mono stack only; no webfont downloads.

## Verify
- Page loads with hero content fading in over 400ms after a 400ms delay, and on desktop the headline word rising 30px over 450ms after a 600ms delay; on mobile the headline simply appears with the hero fade.
- Scrolling the full page triggers the 400ms fade-and-rise on focus rows, work cards, and engagement rows, each once, with no element left invisible if JavaScript fails (content must be visible by default and only enhanced by the observer, or revealed immediately on load for above-the-fold blocks).
- At 390px wide the hamburger opens the nav panel with a 500ms expansion, links are at least 44px tall, and nothing overlaps the fixed header.
- At 1440px wide the work grid shows two staggered columns, locations show three columns, and the hero fills the viewport with content anchored lower-left.
- Only the seven measured colours appear anywhere, including hover states and placeholder fills; oxblood appears only inside placeholder art direction.
- Every client, address, email, and phone-style number is fictional; emails end in .example; no real brand or place name appears outside the source reference in the file header.
- No consent banner, modal, form, search, or chat element exists in the DOM.
- With prefers-reduced-motion set, all entrances are instant and the page is fully readable.
- Keyboard order follows visual order; focus outlines are visible black 2px outlines; placeholder boxes expose their labels to assistive technology.
