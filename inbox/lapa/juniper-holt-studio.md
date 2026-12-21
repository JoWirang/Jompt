---
title: Juniper Holt Studio — First Versions, Brands and Strategy for Playful Products
sourceUrl: https://www.twohydesign.works/
siteType: Portfolio
author: tole
tags: portfolio, design studio, product design, branding, orange-red
---

# Juniper Holt Studio — First Versions, Brands and Strategy for Playful Products

## Role

You are a senior front-end engineer and visual designer rebuilding a single long portfolio homepage for a fictional independent design practice, Juniper Holt Studio, run by a fictional designer, Ellis Holt. You work from this specification alone. You do not fetch, copy, or imitate any real person's or company's branding, copy, logo, client list, project names, testimonials, email address, or legal text. Every name, person, company, project, quotation, and contact detail in the build is invented for this fictional studio or is a generic placeholder. Where this specification gives a measured value, use that value exactly. Where it says a value was not recorded, do not invent a precise-looking substitute and present it as measured; choose a plain, sensible static treatment instead and keep the honest label in your own notes.

## Goal

Build one self-contained homepage that feels like the personal studio site of a designer who has spent twenty years helping young companies invent their first product, their first brand, and the feeling that connects the two. The page is long and editorial rather than dashboard-like. It opens with a sticky pill navigation, a huge condensed uppercase headline, a short plain-spoken introduction, and a video-player panel. It then slows down for a personal essay about first encountering computers, flanked by a pinned, tilted collage of project imagery and looping background clips. After that comes a short studio introduction, a list of fourteen featured projects that each open an in-page detail view, two ways-of-working lists, three capabilities lists, a twelve-slide testimonial carousel, and a black footer with one large invitation to begin.

The mood is warm, confident, and slightly playful without ever becoming cute. The page is mostly off-white with black text, one loud orange-red accent used for fills and markers, pale panels, a dark slate band in the essay area, and multicolour placeholder imagery standing in for project photography. Headlines are enormous, bold, condensed, and uppercase; body copy is a plain readable sans in sentence case. Motion is quick and decisive: short 200–300ms fades, slides, and colour fills with a strong ease-out curve, scroll-triggered reveals, a pinned collage that fades in piece by piece, project detail views that rise into place, and a testimonial carousel. There is no loader, no gate, and no banner of any kind; the page loads straight into the hero.

## Rules

- Fictionalise everything: the studio is Juniper Holt Studio, the designer is Ellis Holt, and all fourteen projects, sixteen clients, and twelve testimonial authors are invented. Never use a real company, publication, product, or person name as if it belonged to this studio. Generic discipline words such as product design, branding, prototyping, packaging, and design systems are fine.
- One page only: the homepage, including the project detail views that open inside it. Do not build separate project pages, a blog, a contact form, a booking flow, or a newsletter signup. There are no forms anywhere on the page.
- No cookie or consent banner of any kind, in any language. No announcement bar. No intro loader, splash screen, preloader percentage, or enter gate.
- No real photography, logos, screenshots, or video files. Every image area is a labelled placeholder media box: a flat coloured rectangle, optionally tilted where the specification says so, with a short caption inside it describing what would sit there, for example "Placeholder: project photograph". Never hotlink an image. The intro video and the three looping background clips are still placeholder panels with their controls drawn statically.
- All links are inert placeholders pointing at example destinations such as `https://juniperholt.example/` paths or `#` anchors within the page. The only email address shown is `hello@juniperholt.example`, on `.example` domains only.
- Use only the measured hex values listed in §1 for brand colour. Do not invent additional brand hexes; softer neutrals may be derived by opacity over the listed colours, and placeholder imagery may use those same colours at partial opacity in flat blocks to suggest multicolour photography.
- Typography is described by character, not by proprietary family name: a very bold condensed grotesque for display headlines, a bold grotesque for subheads, and a clean neutral sans for body text, all from system or open font stacks. Do not load a proprietary foundry font.
- Motion timings come only from the Motion Table in §8A. Anything marked "not recorded" stays static or uses an obviously generic treatment; do not fabricate millisecond values for it.
- Respect `prefers-reduced-motion`: with it set, scroll reveals, collage fades, detail-view entrances, and carousel sliding are disabled, background clips stay still, and all content is simply visible in its final position.
- Keep the page accessible: semantic landmarks, a logical heading order with a single H1, visible focus states on every link and button, sufficient contrast for body text, alt-style captions on placeholder boxes, real buttons for project entries and carousel controls, a way to close a project detail view with the keyboard, and `aria-expanded` or equivalent state where a control opens a view.
- The build is a single self-contained HTML file with embedded CSS and a small amount of vanilla JavaScript for scroll reveals, the copy-email feedback, project detail views, and the testimonial carousel. No frameworks, no external requests, no analytics, no tracking pixels.

# Replica Specification

## §1 Palette and type

Measured palette — use these values and no other brand hexes:

- Signal orange-red `#eb4f27` — the single loud accent: the filled navigation pill for the hovered or current section, wireframe cube graphics beside the essay, small markers, the play triangle's surrounding accents, and hover fills on carousel buttons. Pair it with off-white text when it is a fill, and use it sparingly enough that it stays loud.
- Black `#000` — body text, headlines, the footer background, and the darkest placeholder blocks.
- Near-black `#111` — secondary dark surfaces and softer black text where pure black would be too harsh, such as captions and list text.
- Off-white `#fafafa` — the page background and the light text colour on black and orange-red fills.
- Dark slate `#4a5464` — the author band in the essay area, muted secondary text, and placeholder panels that need a cool dark tone.
- Warm grey `#888680` — quiet captions, dividers at full strength where needed, and muted placeholder blocks.
- Pale blue-grey `#dcdfe5` — pale panels behind lists and detail views, hairline dividers, and the lightest placeholder blocks. A pale cream feeling for warm panels may be suggested by layering the orange-red at very low opacity over the off-white rather than by adding a new hex.

Colour behaviour: the page reads as off-white paper with black ink and one hot accent. Long stretches are simply black type on off-white; pale panels gather the list-heavy sections; the essay area introduces the dark slate band and orange wireframe cubes; placeholder project imagery supplies the multicolour moments in flat blocks of the palette colours at varying opacity. The footer inverts completely to black with off-white type and an orange-red email pill. Nothing gradients except, at most, a barely perceptible fade behind the hero video panel.

Typography, by character:

- Display headlines: a very bold, condensed, uppercase grotesque with tight letter-spacing and very tight line-height, set so large that the hero headline scales with the viewport width, roughly between 4.5rem and 11rem. Section headings use the same voice at a slightly smaller fluid scale, roughly 3.5rem to 5rem and up. Headlines are black, left-aligned, and broken across short lines so each line lands like a poster.
- Subheads: bold grotesque, sentence case or uppercase depending on context, clearly smaller than section headings but still assertive; project names and list headings live here.
- Eyebrows and section labels: small uppercase labels with generous letter-spacing, sometimes preceded by a small orange-red square or dot.
- Body: a regular-weight neutral sans at about 16–18px with line-height around 1.5, black or near-black, in short plain paragraphs. The essay body may run slightly larger and narrower for a reading column.
- Buttons and pills: semibold sans, sentence case, fully rounded. The navigation links sit inside one long pill; the email control is its own pill.
- Figures such as the video duration and any counts use tabular numerals so they align.

Layout rhythm: a wide content column with generous side margins on desktop, sections separated by large vertical padding, hairline dividers in pale blue-grey between some sections, rounded corners on cards and panels (roughly 16–28px radius), fully rounded pills (99rem radius), and tilted collage pieces rotated a few degrees in alternating directions. Nothing is sharp-cornered except full-bleed bands and the wireframe cube linework.

## §2 Navigation

A sticky navigation bar floats at the top of the page as a single long pill on the off-white background with a hairline border. On the left sits the wordmark: a small animated-feeling logo placeholder box beside the words "Juniper Holt" in bold condensed type; in this build the logo is a static labelled placeholder panel, not an animated image. In the middle or right of the pill are three plain text links: About, Projects, and Testimonials, each an in-page anchor to its section. Each link is itself fully rounded, and the link for the section currently in view is filled solid orange-red with off-white text; hovering another link fills it the same way (see §8A rows 1–2). The fill change is the navigation's whole personality — no underline sweep, no size change.

At the right end of the bar, or immediately beside it, sits a copy-email pill showing `hello@juniperholt.example` with a small copy icon. Clicking it copies the address and swaps the pill's label upward to a short confirmation such as "Copied — talk soon" for a few seconds before swapping back (see §8A row 3); if clipboard access is unavailable, the label still swaps so the feedback is visible. On narrow screens the three links collapse behind a simple menu button that opens a stacked panel of the same three links plus the email pill; the wordmark and menu button remain visible. The bar must not cover section headings when an anchor is followed, so sections carry scroll margin. No announcement bar sits above it.

## §3 Hero

The hero opens on off-white with generous top padding under the sticky pill. A small uppercase eyebrow may introduce the practice, for example "Independent design studio". Below it, the H1 in enormous bold condensed uppercase type across several lines, along the lines of "First versions, brands and strategy for playful products and serious companies." The headline is stored in sentence case and displayed uppercase by styling, so screen readers hear it naturally. One or two words may be picked out in orange-red, but the default is solid black; the size does the shouting.

Under the headline, a short introductory paragraph in plain language presents the studio as a design ally for young companies chasing a spark of magic: help bringing an idea to life from scratch, wherever software, people, and the space between them meet. Keep it to two or three sentences, warm and direct, with no agency jargon.

Below or beside the text sits the intro video panel: a wide rounded rectangle placeholder with a poster-style flat colour composition, a centred triangular play button inside a circle, a duration label reading 01:06, and quiet seek and mute controls drawn along the bottom edge. The panel is a still placeholder in this build — pressing play may toggle the triangle to a pause glyph, but no real video file loads and no external player library is used. Its caption reads "Placeholder: studio introduction film poster". The hero has no loader before it and nothing blocks scrolling; content simply appears, with scroll reveals taking over from the next section down.

## §4 About — pinned collage and personal essay

The About section opens with a pinned collage. As the visitor scrolls into the section, eleven tilted placeholder project images and three looping background clip panels stay pinned in place in a scattered arrangement while the essay column scrolls past them, each piece fading in as it arrives (see §8A row 5). The pieces are rotated a few degrees in alternating directions, overlap slightly, and vary in size, like prints pinned to a studio wall. The three clip panels carry small pause controls in a corner and captions describing their fictional subjects: a vintage operating-system boot screen, a 1990s-style photograph of two people at a computer, and a third short clip of hands sketching an interface. In this build they are still placeholder panels; the pause buttons toggle their own glyph only. Under reduced motion, or if scripting fails, the collage renders as a static scattered grid at full opacity.

The essay itself carries a large uppercase H2 along the lines of "My earliest memory of a machine" and then a long first-person piece, written fresh for this fictional designer in the same spirit: a first computer remembered as a toy, with heavy keys, clunky clicks, and text and boxes lighting the screen; hours spent exploring menus and command trees; learning to program through tedious line-by-line instructions and careful punctuation, and the thrill when the machine briefly became something else at the click of a run command; growing up straddling the offline and online worlds, dialling in and being yanked back when someone picked up the phone, then entering adulthood fluent in technology; buying a first beautifully designed computer and seeing, for the first time, a machine that could move a person emotionally; the conviction that great design grows from grasping how people experience things and is, at its core, emotional, beginning with sensitivity, instinct, curiosity, mystery, and imagination rather than in any design tool; a college startup moment when a colleague kept asking for a mockup and the slow realisation that the job was to draw the interface from the human's point of view, not the computer's; and twenty years of shaping new technologies and human experiences since, in a world where the grey box is gone and people live inside what has been built.

A headshot placeholder panel appears within the essay, captioned "Placeholder: portrait of Ellis Holt", possibly on the dark slate author band with the designer's name and a one-line descriptor. Orange-red wireframe cube graphics — simple isometric line drawings of cubes, drawn with inline SVG strokes in the accent colour — flank the essay at intervals, small and sparse, like marginalia. The essay column is narrower than the full content width for readability, with the collage occupying the remaining space on desktop and stacking above the text on narrow screens.

## §5 Studio introduction

After the essay, a short studio introduction resets the pace. It opens with a brief inviting line, for example "Picture what we could make together", set as a subhead, then a large heading carrying the studio name, "Juniper Holt Studio", and two paragraphs. The first presents the practice as an independent studio and a design partner for young companies: able to work alone, embed directly with a team, or quickly assemble a small crew of specialists suited to the task. The second promises none of the overhead, decks, big reveals, ego, or funny business of an agency — just senior design, close to the work. Keep the copy plain and confident. This section is text-led with plenty of white space; at most one wide placeholder panel of a studio wall sits beneath the paragraphs, captioned "Placeholder: studio wall with printed interface studies".

## §6 Featured projects

A large uppercase H2 along the lines of "Selected work" introduces a list of fourteen featured projects. Each project is a full-width row or large button carrying the invented project name in bold condensed type, a one-line descriptor of the kind of work, and an arrow or plus marker. Rows are separated by hairline dividers; hovering a row may tint it pale or slide its arrow, using the short transitions in §8A. Clicking a row opens a detail view inside the same page — a full-section panel or overlay with a back arrow, a large heading with the project name, two or three placeholder image panels, and a short description. The detail content fades and rises in, its heading slides up from below a clipped edge, and its images fade in (see §8A rows 7–9). The back arrow, the Escape key, and a close control all return to the list, restoring scroll position and focus to the row that opened it. Only one detail view is open at a time. If scripting fails, all fourteen entries render expanded in place with their descriptions visible.

The fourteen invented projects, each with a one-line brief to expand into two or three sentences in the detail view:

1. Lantern Radio — interaction and digital design for a streaming hardware player and its ring-shaped remote.
2. The Morning Ledger — an audio-led front page for a fictional newspaper: narrated articles, short audio pieces, a headlines show, and podcasts, later folded into its core app.
3. Tabletop Arcade — the first game console built for face-to-face play, mixing real pieces with video-game wonder; operating system, experience, brand, website, packaging, and motion.
4. Instant Camera Co. — design advice for a famous-feeling camera maker; the work stays private and the detail view says so gracefully.
5. Crumb & Craft Bakery — a from-scratch redesign of a bakery chain's whole digital experience ahead of its tenth anniversary, keeping its childlike joy while growing up; launch drove a large conversion lift.
6. Northloop Clothing — a young retailer's first mobile experience, from flow diagrams and wireframes to final visuals, followed by a shared design system.
7. Signal Magazine — a reimagined flagship mobile experience for a media brand, researched, prototyped, and tested with real readers into one personalised home.
8. Stillwater Home Gym — the end-to-end experience for an almost invisible interactive home gym: display interface, companion apps, web and commerce, fundraising material, and outdoor advertising.
9. Compost & Co. — mobile interfaces and physical touchpoints for a food recycler that keeps scraps out of landfill and the kitchen smelling pleasant.
10. Ember Ritual — digital and physical interfaces for a flagship wellness device, from early sketches through prototyping to final production designs.
11. Trailhead Parks — native mobile experiences supporting millions of visitors a year across hundreds of parks and sites.
12. Hearthline Kitchen — the digital customer experience for a tech-forward restaurant concept: web, mobile apps, motion, prototypes, and the link with kitchen and operations crews.
13. Good Beginnings — a ground-up redesign turning a parenting product into a flexible learning companion that helps exactly when needed; award-winning and repeatedly featured.
14. Marble Gallery — continuing design and technology work for a celebrated art gallery; the work stays private and cannot be shown.

Two of the fourteen detail views deliberately show no imagery beyond a single muted placeholder panel and a sentence explaining the work is private. That restraint is part of the design and should not be "fixed" with invented screenshots.

## §7 Ways of working

A large uppercase H2 along the lines of "How I work" introduces two lists, presented as two pale panels side by side on desktop and stacked on narrow screens.

The first panel, headed "Design department", lists ten commitments in plain language: serve as founding designer or design lead for a young company's opening year; bring agency-level range as a core team member rather than a vendor; design the first version of the product; design the first version of the brand; locate the feeling at the heart of the product where it meets the brand; help shape the design and product roadmap; find, onboard, direct, and manage specialist contractors; bring in and settle full-time designers once the moment is right; treat the company's hours, budget, and people as if they were one's own; and arrive on time, anticipate what is coming, speak plainly, adopt the client's priorities, and recognise the rare essential moments in an idea's life without spoiling them. A closing line notes that pitch decks are included.

The second panel, headed "Design advisory", lists six: act as an ongoing strategic design counsellor across process, strategy, delivery, and hiring; a regular monthly working session focused on the most pressing design opportunities, ending with a solution rather than talk; a shared agenda so both sides arrive prepared; email any time with urgent questions or feedback on work in progress; support hiring for contract and permanent design roles; and full access to a creative database of freelancers and agencies maintained for over ten years. A closing line notes the advisory is priced quarterly and paid upfront, without inventing a figure.

List items are separated by hairlines or generous spacing, with small orange-red markers. The panels themselves reveal on scroll like other content blocks.

## §8 Capabilities

A large uppercase H2, "Capabilities", introduces three lists in columns on desktop, stacking on narrow screens.

The first list is headed "Select clients" with a subheading "Past and present" and sixteen invented client names set in quiet type: The Morning Ledger, Stillwater, Marble Gallery, Northloop, Tabletop Arcade, Trailhead Parks, Compost & Co., Crumb & Craft, Good Beginnings, Hearthline Kitchen, Signal Magazine, Ember Ritual, Hello Lantern, Doze Mattresses, Pulseband, and Daily Greens. No logos; names only.

The second list, headed along the lines of "What I do myself", names thirteen specialities handled personally: Product Design; Product Strategy; Prototyping; User Research; Human/Computer Interaction; Connected Hardware; Branding; Creative Direction; Art Direction; Web Design; Packaging; Design Systems; Print.

The third list, headed "All the rest", names ten further services delivered through trusted collaborators: Animation / Motion; Photo/Video Production; Frontend Development; Ecommerce; Copywriting; Illustration; 3D; Industrial Design; OOH Advertising; Typography.

Keep this section typographic and calm. It is a credibility footnote, not a showcase, and its restraint makes the testimonial section after it land harder.

## §9 Testimonials

A large uppercase H2 along the lines of "Kind words from generous people" introduces a carousel of twelve testimonial slides with previous and next controls and small circular dot indicators. One slide shows at a time on desktop: a large quotation in bold type, then the invented author's name and role beneath it. The controls are round buttons with arrow glyphs; hovering fills them orange-red (see §8A). The slide change itself is a plain slide or crossfade whose timing was not recorded, so use a simple unobtrusive treatment and do not claim a measured duration. The carousel must work with a keyboard, announce slide changes politely, and never auto-advance. On narrow screens slides may swipe horizontally as well as use the controls. If scripting fails, all twelve testimonials stack statically.

Invent twelve short testimonials, each two or three sentences, in this spirit, attributed to invented people in invented roles: the founder of a parenting-advice company praising impact across the product, crisp communication, strong ideas held loosely, and thought partnership beyond design; the chief executive of a home-fitness and game-console company praising leadership of all product and brand design plus strategy, on-time beautiful work, and head-of-design presence despite part-time hours; a customer-experience chief at a mattress company praising carrying ideas through implementation, business and technology awareness, and systems thinking; the founder of a bakery company praising a collaborative, communicative, nimble partnership without which an online overhaul could not have happened; the founder of a children's-entertainment startup praising a partnership from bare idea through iterations and a fundraise, including hiring a full-time design lead as successor; the founder of a startup studio praising the feeling of a dedicated in-house designer across prototypes, user testing, and a brand built from scratch; a founder at a mattress company and health startup praising range from ambiguous early ideas to meticulous redesigns; a head of product at a national newspaper praising design tied to strategy over a year as a core team member; the founder of a children's video startup praising a concept taken to reality in nine months with creative problem-solving and efficiency; a user-experience director at a media company praising fast ramp-up and moving from big picture to fine detail in one conversation; a product director at a photo-frame company praising complex, customer-centred designs and a partner who feels like a true team member; and a co-founder at a mortgage startup praising creative and analytical thinking that reduced a technical product to simple interfaces, improving engagement and conversion.

## §10 Footer

The footer is a full-bleed black band. It carries one large uppercase heading along the lines of "Ready? Let's begin" in off-white condensed type, the email pill showing `hello@juniperholt.example` with the same copy-and-confirm behaviour as the navigation pill, and a quiet copyright line for the fictional studio with a generic year. A small row of placeholder links — About, Projects, Testimonials, and a "Back to top" anchor — may sit beneath, in muted off-white. Social links, if present at all, are generic labelled placeholder boxes, not real network logos or handles. The footer is deliberately spare: one invitation, one address, nothing else competing.

## §8A Motion Table

Motion is limited to the rows below. Durations and easings are measured values from the reference page's own styles, cross-checked against rendered animation capture (192 desktop events and 53 phone events, which confirmed rows 1–2, 14, 15, and 16 and the footer tooltip in row 3); anything not listed here does not animate, and anything marked "not recorded" must not be given an invented millisecond value. The recurring ease-out curve is cubic-bezier(.075,.82,.165,1): fast start, long gentle settle, no overshoot.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Notes |
|---|---|---|---|---|---|---|---|
| 1 | Navigation link hover fill | Hover on a navigation link | The three navigation links inside the pill | 250ms colour and background-colour | 0ms | cubic-bezier(.075,.82,.165,1) | The hovered link fills solid orange-red with off-white text. No underline, no movement. |
| 2 | Navigation active-section fill | Scrolling so a section becomes current | The three navigation links | 250ms colour and background-colour | 0ms | cubic-bezier(.075,.82,.165,1) | The current section's link carries the same orange-red fill; moving between sections cross-fades the fill from link to link. |
| 3 | Copy-email label swap | Click on the copy-email pill | The two stacked labels inside the pill (address and confirmation) | 250ms transform | 0ms | cubic-bezier(.075,.82,.165,1) | The address label slides up out of the pill while the confirmation label slides up into place; after a few seconds it swaps back. The footer email control uses the same idea as a small tooltip rising 300ms with the same easing. |
| 4 | Scroll content fade and slide-in | Scrolling into view | Headings, paragraphs, list panels, and other content blocks throughout the page | Not recorded | Not recorded | Not recorded | Content fades and slides in as it enters the viewport. The exact timing was not recorded; use a short, plain fade-and-rise in the spirit of the measured rows without presenting any figure as measured. Reveal once; do not re-hide on scroll up. |
| 5 | Pinned collage image fade-in | Scrolling through the About section | The eleven tilted collage pieces in their pinned container | 250ms opacity | 0ms | cubic-bezier(.075,.82,.165,1) | Pieces start transparent and fade in as the pinned collage passes; their tilt does not change. The three background clip panels sit among them as still placeholders with pause toggles. |
| 6 | Testimonial carousel slide change | Click on previous/next control or dot | The twelve testimonial slides | Not recorded | Not recorded | Not recorded | Only the controls' hover fill is measured (row 12). Use a plain slide or crossfade without claiming a measured timing. |
| 7 | Project detail content fade-in | Click on a project row | The detail view's content block | 250ms opacity | 0ms | cubic-bezier(.075,.82,.165,1) | Content starts transparent and shifted down about a fifth of its height, settling into place as it fades in. |
| 8 | Project detail heading slide-up | Click on a project row | The detail view's large heading | 250ms transform | 0ms | cubic-bezier(.075,.82,.165,1) | The heading starts translated well below a clipped edge and slides up into view, poster-like. |
| 9 | Project detail images fade-in | Click on a project row | The detail view's image panels | 200ms opacity (300ms for square-aspect panels) | 0ms | cubic-bezier(.075,.82,.165,1) | Image placeholders fade in just behind the heading; square panels take the slightly longer measured value. |
| 10 | Intro video playback | Click play on the hero video panel | The hero video placeholder | Not recorded | Not recorded | Not recorded | The panel shows a 01:06 duration with play, seek, and mute controls drawn statically. No real playback is built; toggling the play glyph is enough. |
| 11 | Background clip loops | On load | The three looping clip panels in the collage | Not recorded | Not recorded | Not recorded | In this build they are still placeholder panels; each pause button toggles its own glyph only. Nothing autoplays. |
| 12 | Carousel button hover fill | Hover or focus on previous/next controls | The round carousel buttons | 300ms colour and background-colour | 0ms | cubic-bezier(.165,.84,.44,1) | Buttons fill orange-red with off-white arrows on hover and keyboard focus. |
| 13 | Headshot panel reveal | Scrolling into view | The portrait placeholder in the essay | 300ms opacity and transform | 0ms | cubic-bezier(.075,.82,.165,1) | The portrait fades and settles with the same ease-out family as the detail views. |
| 14 | Mobile menu opening | Tap on the menu button | The stacked mobile navigation panel | 250ms transform | 0ms | ease | The panel slides in from below the bar; keep it simple and keyboard-dismissible. Rendered capture confirmed this 250ms ease transform on both desktop and phone viewports. |
| 15 | Email pill bubble and icon hover | Hover on the copy-email pill | A small bubble behind the pill label and its two icon states | 300ms transform | 0ms | cubic-bezier(.785,.135,.15,.86) | On hover the bubble slides sideways behind the label while one icon scales down and the other scales in, a small mechanical shuffle. Rendered capture fired this repeatedly during the hover pass at exactly 300ms with this easing; keep the travel short and the label readable throughout. |
| 16 | Essay document-image settle | Scrolling through the essay (exact trigger not recorded) | Document-style image panels within the essay | 300ms transform and opacity | 0ms | cubic-bezier(.785,.135,.15,.86) | Rendered capture recorded these panels transforming and fading over 300ms with the same mechanical easing as row 15. Apply it as a gentle settle when such a panel enters view; do not invent a more specific trigger. |

General motion character: everything is quick, decisive, and ease-out; nothing bounces, springs, or overshoots. Fills change colour in a quarter of a second, headings slide up like posters being pasted, and images fade in just behind them. There is no parallax beyond the pinned collage, no scroll-jacking, no cursor follower, no animated background, and no marquee. Under `prefers-reduced-motion`, rows 4, 5, 7, 8, 9, and 13 collapse to instant visibility, the carousel changes slides without sliding, and the copy-email label swaps without travelling.

## Responsive

The layout was verified at two sizes only: a desktop viewport of 1440×900 and a phone viewport of 390×844. Design fluidly between and beyond them, but do not claim other sizes were checked. Measured breakpoints in the reference styles cluster at max-widths of 479px, 480px, 767px, 768px, 991px, and 1024px, with the mobile navigation appearing below a container width of about 52rem; use those as sensible engineering guides, not as verified observations of every intermediate state.

- At 1440×900: the sticky pill spans the content column; the hero headline is enormous and multi-line with the video panel wide beneath it; the About collage pins beside the essay column; ways-of-working panels sit side by side; capabilities lists run in three columns; project rows are full-width with large names; one testimonial shows at a time; the black footer heading is poster-sized.
- At 390×844: everything stacks into a single column. The headline scales down with the viewport while keeping its tight line-height and multi-line break. The navigation collapses to wordmark, menu button, and email pill. The collage becomes a static scattered grid above the essay, pieces still tilted but no longer pinned. Project rows remain full-width tap targets at least 44px tall, and detail views open as full-screen panels with the back arrow reachable by thumb. Ways-of-working and capabilities lists stack. Testimonials show one at a time with controls below the quotation. The footer stacks with the email pill full width.
- Between those sizes, use fluid type scaling — the display sizes already scale with viewport width — and collapse multi-column grids below roughly 991px, becoming fully single-column below roughly 767px.
- No horizontal scrollbar at either verified size; tilted collage pieces are clipped by their container. Touch targets on the phone layout are at least 44px tall, and the sticky pill never covers a section heading after an anchor jump.

## What does not exist

- No cookie, consent, or privacy banner, in any language, at any point.
- No announcement bar, availability banner, or promotional ribbon above the navigation.
- No intro loader, splash screen, preloader percentage, or enter gate.
- No separate project pages, blog, contact form, booking flow, newsletter signup, or any form at all.
- No real video files, working video player library, autoplay media, or audio.
- No real logos, photographs, headshots, screenshots, or animated logo image; labelled placeholder media boxes and inline SVG wireframe cubes only.
- No chat widget, support bubble, exit-intent modal, or timed overlay of any kind.
- No parallax beyond the pinned collage, no scroll-jacking, no cursor effects, no marquees, and no animated gradient backgrounds.
- No real person, company, client, publication, or social-network names; no real email addresses, registration numbers, or legal text.
- No external fonts from a proprietary foundry, no icon font, no third-party scripts, analytics, or tracking.

## Build

Deliver one self-contained HTML file. Structure it semantically: a header with the sticky pill navigation, a main element containing the hero, About essay with pinned collage, studio introduction, featured projects with their detail views, ways of working, capabilities, and testimonials as sections with labelled headings, and a black footer. Style with embedded CSS using custom properties for the seven measured hex values from §1 and for the recurring easing curves. Implement scroll reveals with an IntersectionObserver that adds a revealed class once per element; elements must be visible if JavaScript fails, so apply hidden states from script rather than from CSS alone. Implement the pinned collage with CSS sticky positioning inside the About section, fading pieces in over 250ms as they arrive, and disable pinning on narrow screens. Implement project detail views as in-page panels toggled by their row buttons, with the 250ms content fade, 250ms heading slide-up, and 200/300ms image fades from §8A, focus moved into the view on open and restored on close, and Escape closing the view. Implement the testimonial carousel with previous/next buttons, dot indicators, keyboard support, and a polite live region; do not auto-advance. Implement the copy-email pills with the clipboard API where available and the 250ms label swap regardless. All placeholder media boxes are divs with a flat fill from the palette at partial opacity, a hairline border, and a centred caption. Wireframe cubes are inline SVG strokes in the accent colour. All links point to `#` anchors or `https://juniperholt.example/` paths; the only email shown is `hello@juniperholt.example`. No external requests of any kind.

## Verify

Before finishing, check the build against this list:

- The page loads straight into the hero with no loader, banner, or gate; the sticky pill shows About, Projects, Testimonials, and the email pill, and the current section's link fills orange-red over 250ms as you scroll.
- The hero headline is enormous, bold, condensed, and uppercase, scaling with viewport width; the video panel shows a play triangle and a 01:06 duration and loads no real media.
- Scrolling through About pins the eleven tilted collage pieces and three clip panels while the essay passes, each piece fading in over 250ms; on a phone the collage is a static grid above the essay.
- All fourteen project rows open in-page detail views with a back arrow, the heading sliding up over 250ms and images fading over 200ms (300ms for square panels); Escape closes the view and focus returns to the row. Two detail views honestly show private work with no invented imagery.
- Ways of working shows ten design-department items and six advisory items; capabilities shows sixteen invented clients, thirteen specialities, and ten further services.
- The testimonial carousel holds twelve invented testimonials, moves only when asked, works by keyboard, and its buttons fill orange-red over 300ms on hover and focus.
- The copy-email pills swap to their confirmation label over 250ms when clicked, in both the navigation and the black footer.
- With `prefers-reduced-motion` set, all content is simply visible, nothing pins or slides, and no clip pretends to play.
- Only the seven measured hex values from §1 appear as brand colours; orange-red fills always carry off-white text.
- Every image area is a captioned placeholder box; there are no external image, font, script, or stylesheet requests.
- No real brand, person, client, publication, or social names appear anywhere; the fictional studio is Juniper Holt Studio throughout, and contacts use `.example`.
- At 1440×900 the multi-column layouts hold; at 390×844 everything stacks in one column with no horizontal scrolling and touch targets of at least 44px.
- There is no cookie banner, announcement bar, chat widget, pop-up, form, or dropdown mega-menu anywhere in the build.
