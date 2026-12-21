---
title: Marin Solace Portfolio
sourceUrl: https://gabadilla.com/
siteType: Portfolio
author: tole
tags: design-director, selected-work, case-studies, availability, references
---

# Marin Solace Portfolio

## Role

You are a front-end developer building a one-page portfolio for Marin Solace, a fictional design director with more than two decades of practice. The page is text-led and calm: a slim absolute header carrying the designer's name over a role line on the left and a dark email pill on the right, a very large hero statement, a full-width dark autoplaying slideshow panel with a small corner control, six selected-work case studies each on its own full-bleed ground colour, and then a closing area of overview, skillset, experience, references, and a connect row. Every person, client, partner, brand, place, address, and line of copy in this prompt is invented for this build. Add nothing beyond this specification: no portrait photograph, no back-to-top control, no blog, no pricing, no contact form, no newsletter field, no navigation menu, and no banner of any kind.

## Goal

One self-contained page on a white ground where colour arrives almost entirely through the case-study bands and the placeholder imagery inside them. The reading rhythm alternates between generous white space around large type and dense, confident blocks of work: statement, moving panel, six cases, then the quieter documentary sections that establish biography, capabilities, sectors, and endorsements before a simple connect row closes the page. Motion is restrained and purposeful — content rises into place as it scrolls into view, links and pills fade between colour states on hover, the hero panel plays on its own and can be paused, and a small availability dot breathes. Timings in this specification come first from rendered capture at desktop and mobile sizes, then from measured stylesheet values, then from script literals; anything not observed or measured is marked not recorded and must change state plainly or stay still. All portfolio imagery and logos are labelled placeholder panels or text names. Nothing external is loaded except through placeholder addresses ending in .example, no audio plays, and no real person, client, product, or place is referenced anywhere.

## Rules

- Use only the fictional name, clients, partners, brands, referees, place, and copy written in this prompt. Never substitute a real designer, company, product, or social profile, and never link anywhere except the placeholder addresses given here.
- Keep the palette to the seven measured colours in the palette section. Do not add further hex values anywhere, including gradients, shadows, borders, placeholder fills, hover fills, or inline styles. Tones outside that list — the off-white band, the dark grey secondary text, the pale hairlines — are described in words only and mixed from the measured colours at partial opacity.
- Motion must follow the motion table exactly. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep the element in its final readable state or change state plainly with no invented timing.
- Respect reduced-motion preferences: when the visitor prefers reduced motion, show every block settled in place, stop the hero slideshow on a still panel, hold the availability dot at full opacity, and remove hover transitions while keeping every state change legible.
- The header is absolutely positioned over the top of the page; it is never sticky or fixed, and it never gains a background, shadow, or border on scroll.
- There is exactly one page. The only actions are email pills and two profile links in the connect row; there is no menu, no search, no form, and no second page to navigate to.
- Placeholder media must be labelled panels with descriptive text, never broken image icons, never external stock, and never a real logo. Brand and case names in logo positions are set as styled text.
- Keep the copy exactly as written in this prompt, including the counts: six case studies, thirty brand names, eighteen skillset items, eighteen experience items, and three references. Do not trim lists to make the page shorter.

# Replica Specification

## §1 Palette and type

Measured colours, and the only hex values allowed anywhere in the build:

- `#000` — primary text on light grounds, the email pill fill, and the darkest placeholder panels.
- `#fff` — the page ground, text on dark bands, and the inverted pill fill on hover.
- `#0A0A0B` — the near-black ground of the first and darkest case-study band.
- `#E8E6E3` — the warm grey ground of the mid-sequence case-study band.
- `#0C121D` — the deep navy ground of the later case-study band.
- `#161618` — the dark ground of the hero slideshow panel and its corner control.
- `#0CAB8C` — the small green availability dot, and nothing else; green appears nowhere else on the page.

Everything else is mixed from these at partial opacity or described in words: the off-white case band is white warmed very slightly toward the warm grey; secondary role and source lines are black at roughly two-thirds opacity; hairlines under the service lists are black or white at low opacity depending on the ground; placeholder panels inside each band are the band colour lightened or darkened by mixing toward white or black, with their labels set in the band's text colour at reduced opacity. Do not introduce a link colour, an accent colour, or a focus colour from outside the list; focus rings use the current text colour.

Type is one clean, bold, rounded sans-serif family throughout, in a medium body weight, with no second family for display, mono, or labels. Describe it by character only — rounded terminals, generous apertures, even stroke, confident bold weights — and use a generic rounded sans stack. The hero statement is very large, around three and a half times body size, semibold, tightly leaded, and set across most of the content width so it breaks into three or four lines on desktop. The overview heading is around two and a half times body size. Case descriptions, biography paragraphs, and list items sit slightly above body size. Section labels are small, bold, and sentence case, never letterspaced capitals. The header name is bold at body size; the role line beneath it is regular weight in the secondary grey. Reference quotes are set larger than body copy with the source name bold beneath. Nothing is italic except, optionally, nothing at all — keep the whole page upright.

Shape and spacing: the content container is three quarters of the viewport width on desktop, centred, and the case-study image column is wider at nine tenths. Email pills are fully rounded. Image panels are square-cornered rectangles with no radius, no border, and no shadow. Vertical padding is very generous: the hero statement breathes with large space above and below, each case band carries deep padding top and bottom, and the closing sections are separated by long quiet gaps rather than rules. The availability dot is a small fully round disc. The header sits about forty pixels from the top of the page, aligned to the content container edges.

## §2 Header

An absolute header spans the content container at the top of the page. On the left, two stacked lines: "Marin Solace" in bold, and beneath it "Design Director" in regular secondary grey. On the right, vertically centred against the two lines, a dark pill button labelled "Email" with white text, linking to hello@marinsolace.example. On hover the pill inverts to a white fill with dark text and a hairline outline so it stays visible against the white ground, fading at the measured hover timing in the motion table. There is no logo mark, no menu, no navigation list, and no other header element. The header does not follow the scroll.

## §3 Hero statement and slideshow panel

Below the header, inside the content container, the hero statement in very large semibold type: "I help ambitious teams turn complicated products into clear, confident brands and interfaces people remember." The statement is left-aligned, breaks naturally across the container width, and carries generous padding above — clearing the absolute header with room to spare — and below before the media panel. No subheading, no call-to-action button, and no scroll indicator accompany it; the statement stands alone.

Immediately beneath, a full-width dark panel on the `#161618` ground, edge to edge beyond the content container, holding the autoplaying slideshow. In this build the panel shows a sequence of labelled placeholder frames — "Slideshow frame — brand identity", "Slideshow frame — product interface", "Slideshow frame — campaign artwork", "Slideshow frame — packaging" — crossfading or cutting between them only as far as the motion table allows; where no timing is recorded, show one still labelled frame rather than inventing a slideshow rhythm. The panel is muted by definition: no audio control, no volume, no captions. In its bottom-right corner sits a small round control, dark with a light icon, toggling between a pause glyph while playing and a play glyph while paused; the icon swap is instant, with no timed transition. The control is reachable by keyboard, labelled for assistive technology as pausing or playing the slideshow, and its state is announced. Nothing else overlays the panel: no headline, no logo, no progress bar, no frame counter.

## §4 Selected work — six case studies

Six case-study bands follow in sequence, each full-bleed with its own ground, each internally laid out the same way: inside the content container, the client name set as a styled text logo at the top of the band; below it a two-column row pairing, on the left, a description paragraph and a smaller credit line, and on the right a two-column list of role tags; below that, a centred image column at nine tenths of the viewport width holding a stack of large placeholder panels with even gaps, each panel labelled with what it represents. Text colour flips with the ground: light text on dark bands, dark text on light bands, secondary lines always at reduced opacity of the band's text colour. Role tags are plain text list items, never pills, chips, or bordered badges. Panel counts below are the desktop counts; do not add or remove panels.

### §4.1 Case one — dark band

Ground `#0A0A0B`, light text. Client name as text logo: "Northbeam Fitness". Description: "A connected strength platform that needed to feel as considered as the hardware it controls. I led the brand refresh and the companion app redesign, simplifying workout setup into a single calm flow and giving coaches a clearer way to programme, review, and encourage." Credit line: "In collaboration with Studio Fernlight". Role tags, eight across two columns: Brand Identity; Art Direction; Product Design; Mobile App; Design System; Motion Direction; Web Design; Creative Direction. Five placeholder panels: "Connected trainer in a bright studio", "Companion app home screen", "Workout setup flow", "Coach dashboard", "Brand guidelines spread".

### §4.2 Case two — off-white band

Ground off-white mixed from white toward the warm grey, dark text. Client name: "Velocity Athletics". Description: "A global footwear launch built around one idea: speed you can feel before you can measure it. I directed the campaign identity, the launch site, and a retail toolkit that let regional teams localise the work without losing its nerve." Credit line: "In collaboration with Harrow and Pine". Role tags: Campaign Identity; Art Direction; Web Design; Retail Toolkit; Typography; Motion Direction; Social Templates; Creative Direction. Five panels: "Launch key visual", "Product detail photography", "Launch site hero", "Retail window display", "Social campaign frames".

### §4.3 Case three — warm grey band

Ground `#E8E6E3`, dark text. Client name: "Hearthwell Nutrition". Description: "A personalised nutrition service whose science was strong and whose story was not. I rebuilt the brand around warmth and evidence in equal measure, then designed an onboarding journey that explains a complex assessment in plain, encouraging language." Credit line: "In collaboration with Fieldnotes Studio". Role tags: Brand Strategy; Brand Identity; Packaging; Web Design; Onboarding Flow; Illustration Direction; Email Design; Creative Direction. Four panels: "Packaging family", "Onboarding assessment screens", "Personalised results report", "Brand illustration set".

### §4.4 Case four — white band

Ground `#fff`, dark text, separated from neighbouring bands by its own generous padding rather than borders. Client name: "Alder Capital". Description: "An early-stage investment firm that wanted to look as patient and precise as its partners. I designed a restrained identity and a publishing platform where long-form research reads beautifully and portfolio companies are presented without noise." Credit line: "In collaboration with Quiet Machines". Role tags: Brand Identity; Editorial Design; Web Design; Design System; Typography; Data Visualisation; Art Direction; Creative Direction. Four panels: "Identity stationery suite", "Research article layout", "Portfolio index", "Annual letter spread".

### §4.5 Case five — deep navy band

Ground `#0C121D`, light text. Client name: "Maison Verre". Description: "A luxury footwear house moving from wholesale to direct relationships with its customers. I led the e-commerce redesign and the seasonal campaign system, keeping the experience quiet, tactile, and unmistakably theirs at every size." Credit line: "In collaboration with Atelier Brume". Role tags: E-commerce Design; Art Direction; Campaign System; Web Design; Email Design; Packaging; Motion Direction; Creative Direction. Five panels: "Seasonal campaign image", "Product page detail", "Checkout flow", "Packaging and unboxing", "Email campaign frames".

### §4.6 Case six — near-black band

Ground `#161618`, light text. Client name: "Summit Ventures". Description: "A venture studio launching several companies a year, each needing a credible brand in weeks rather than months. I built a flexible identity framework and a shared design system that lets each new company look distinct while shipping fast." Credit line: "In collaboration with Northlight Partners". Role tags: Brand Framework; Design System; Web Design; Pitch Materials; Art Direction; Naming Support; Template Library; Creative Direction. Five panels: "Identity framework overview", "Portfolio company sites", "Pitch deck templates", "Design system components", "Launch campaign artwork".

## §5 Overview and brand grid

The closing area begins on the white ground. Each closing block pairs a narrow left label column with a wide content column. The first block's label reads "Overview". Its content opens with a large heading, around two and a half times body size: "Design leadership for products, brands, and the teams behind them." Beneath it, two biography paragraphs: "I am a design director based in the fictional coastal city of Port Ellery, with more than twenty years spent helping companies find the clearest version of themselves. My work sits where brand and product meet: identities that survive contact with real interfaces, and interfaces that still feel like the brand on its best day." And: "I partner directly with founders and product leaders, usually as the senior design voice in the room. That means setting direction, doing the work alongside the team, and leaving behind systems other people can run with confidence long after the engagement ends." There is no portrait photograph in this block or anywhere on the page.

Below the biography, a contact row: a dark email pill labelled "Email", identical in style and hover behaviour to the header pill and linking to the same placeholder address, beside an availability line reading "I'm available for new projects" preceded by the small green dot on `#0CAB8C`. The dot pulses gently as described in the motion table; the text itself is static, regular weight, dark.

Beneath the contact row, a six-column grid of thirty brand names set as styled text logos in muted dark grey, evenly spaced in five rows, no boxes, no borders, no hover effect recorded: Northbeam Fitness; Velocity Athletics; Hearthwell Nutrition; Alder Capital; Maison Verre; Summit Ventures; Fernlight Hotels; Copperline Bank; Atlas Mobility; Wildroot Foods; Paperplane Health; Golden Hour Media; Strand and Co; Little Observatory; Beacon Insurance; Marigold Skincare; Ironwood Outdoors; Fieldnotes Press; Quiet Machines; Atelier Brume; Harrow and Pine; Northlight Partners; Studio Fernlight; Port Ellery Museum; Cadence Music; Brightpath Learning; Solstice Energy; Fernway Travel; Understory Books; Highline Athletics. On narrow screens the grid reduces its column count as described in the responsive section; the names never become images.

## §6 Skillset and experience

Two further label-and-content blocks follow, labels "Skillset" and "Experience", each content column holding a three-column list of eighteen items in slightly-above-body type, dark on white, with hairline rules between rows at low opacity. No icons, no proficiency bars, no percentages.

Skillset, eighteen items: Brand Identity; Art Direction; Creative Direction; Product Design; Web Design; Mobile App Design; Design Systems; Typography; Editorial Design; Packaging; Campaign Design; Motion Direction; E-commerce Design; Data Visualisation; Illustration Direction; Naming; Design Leadership; Team Mentoring.

Experience, eighteen sector items: Consumer Technology; Fitness and Wellness; Sportswear; Nutrition; Financial Services; Luxury Fashion; Venture Capital; Hospitality; Banking; Mobility; Food and Beverage; Media; Healthcare; Insurance; Beauty; Outdoor Retail; Publishing; Education.

## §7 References and connect

The references block, label "References", holds three endorsements stacked in the content column with generous space between them. Each quote is set larger than body copy, followed by the source name in bold and a secondary line with role and organisation in grey. The three, exactly as written here: "Marin is the rare design leader who makes the work better and the room calmer. Every review ended with a clearer product and a team that understood why." — Priya Nandakumar, Vice President of Product, Northbeam Fitness. "We brought Marin in for a brand refresh and ended up with a design system our whole company runs on. The clarity of the thinking matched the quality of the craft." — Daniel Okafor, Co-founder, Alder Capital. "Season after season, the work stayed unmistakably ours while never repeating itself. Marin protects the idea and sweats the details in equal measure." — Claire Beaumont, Chief Marketing Officer, Maison Verre. No star ratings, no headshots, no company logos beside the quotes.

The final block, label "Connect", holds a single row of contact links in the content column: "Email" linking to hello@marinsolace.example, "Professional profile" linking to https://profiles.example/in/marinsolace, and "Freelance profile" linking to https://freelance.example/marinsolace. The links are plain dark text at slightly-above-body size, spaced evenly, fading to grey on hover at the measured hover timing. There is no footer beyond this row: no copyright line, no back-to-top control, no address block, no social icon row. The page ends with generous white padding below the connect row.

## §8A Motion Table

Rendered capture at desktop and mobile sizes recorded the availability-dot pulse and the link hover transitions directly; the scroll reveal timing comes from the measured script literal in the specification, and the hero slideshow carries no measured timing. Rows marked not recorded must stay still or change state plainly.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Availability dot pulses, fading to quarter opacity at its midpoint and back | Page load, repeating | Small green dot beside the availability line | 2000ms, infinite iterations | 0ms | linear overall with ease at the midpoint keyframe | Rendered capture, both viewports: one running CSS animation on the dot, sampled opacity between 0.25 and 1 |
| 2 | Email pills invert between dark and light fills, text and outline following | Hover, and reverse on hover out | Header and overview email pills | 300ms | 0ms | ease-out | Rendered capture, both viewports: background-colour, colour, and outline-width transitions started on hover |
| 3 | Connect links fade from dark toward grey | Hover, and reverse on hover out | The three connect-row links | 300ms | 0ms | ease-out | Rendered capture, both viewports: colour and outline-width transitions started on hover |
| 4 | Content rises into place from fifty pixels below as it enters view, settling at full scale | Scrolling, when each block's top reaches ninety-five percent of the viewport height | Headings, descriptions, image panels, and list blocks throughout | 400ms | not recorded | power1.out | Measured script literal in the specification; not separately isolated in rendered capture, so build it exactly at these values and play it once per block |
| 5 | Hero slideshow plays automatically on a muted loop | Page load | Full-width dark hero panel | not recorded | not recorded | not recorded | Observed autoplaying panel with a pause control; no playback or frame timing is measured, so show one still labelled frame or cycle frames only without inventing a rhythm |
| 6 | Pause control icon swaps between pause and play glyphs | Click or keyboard activation of the corner control | Small round control in the panel's bottom-right corner | not recorded | not recorded | not recorded | Instant class-toggle swap with no timed transition declared; change state plainly |

Nothing else moves. Brand names, role tags, skillset and experience items, reference quotes, and placeholder panels have no hover effect, no entrance beyond the shared scroll reveal, and no looping animation. There is no marquee, no parallax, no cursor follower, and no page-transition effect.

## Responsive

Responsive behaviour is taken from measured stylesheet breakpoints and rendered capture where available; anything not verified at a given size is stated honestly rather than assumed. The content container is three quarters of the viewport width on desktop and widens to ninety percent on mobile. The header offsets shrink on small screens, but the name, role line, and email pill keep their left-right arrangement without collapsing into a menu. The hero statement scales down so it still breaks into a readable stack of lines, and its vertical padding reduces. In each case study, the description-and-tags row stacks: description and credit first, then the role tags below, and the two-column tag list collapses so tags flow inline, separated by spacing rather than columns. The image column stays wide relative to the viewport and panels stack in a single column at every size. In the closing area, the narrow label column moves above its content column on narrow screens. The brand grid reduces from six columns toward three and then two as width shrinks; the skillset and experience lists reduce from three columns toward two and then one. The connect row wraps if needed rather than shrinking its text. Case-study imagery in the original design swaps between desktop and mobile variants by viewport width; in this build the labelled placeholder panels simply scale, keeping the desktop panel counts. No horizontal scrolling occurs at any width, and no element is hidden on mobile that is visible on desktop, apart from nothing at all — the full content inventory is present at every size.

## What does not exist

- No cookie banner, consent dialog, or privacy notice of any kind.
- No navigation menu, hamburger control, search field, or breadcrumb.
- No portrait photograph of the designer, in the overview or anywhere else.
- No back-to-top control, sticky header, or fixed element of any kind.
- No contact form, newsletter signup, booking widget, or input field.
- No blog, journal, news list, or article index; there is no second page.
- No pricing table, services packages, or rate card.
- No testimonials carousel, star ratings, or referee headshots.
- No social icon row; the only profile links are the two text links in the connect row.
- No footer beyond the connect row: no copyright line, no address, no legal links.
- No audio, no volume control, and no captions on the hero panel.
- No loading screen, intro animation gate, or age verification.
- No real person, client, brand, partner, referee, place, or address; every name here is fictional and every link ends in .example.

## Build

Build one self-contained page with semantic landmarks: a header, a main element containing the hero, the six case-study bands as articles, and the closing blocks as sections with their labels as headings. Use a single top-level heading for the hero statement, second-level headings for the overview heading and closing labels, and third-level headings for case client names. Style with one embedded stylesheet using only the seven measured hex values, mixing at partial opacity for every other tone. Set type in a generic rounded sans stack, medium body weight, bold labels and names. Lay out the content container at seventy-five percent width centred, the image columns at ninety percent, and the closing blocks as a narrow label column beside a wide content column using grid. Implement the scroll reveal, hover fades, hero panel toggle, and availability dot exactly as the motion table states, honouring reduced-motion preferences. Placeholder panels are styled blocks with centred descriptive labels and an appropriate role and label for assistive technology; brand and client names in logo positions are styled text. All links point only to the placeholder addresses in this prompt. No external fonts, scripts, images, or stylesheets are loaded; the page works opened directly from disk.

## Verify

- Count the case studies: exactly six bands, in order, on near-black, off-white, warm grey, white, deep navy, and near-black grounds, with five, five, four, four, five, and five placeholder panels respectively.
- Count the lists: eight role tags per case, thirty brand names in the grid, eighteen skillset items, eighteen experience items, three references, three connect links.
- Search the finished file for hex values: only the seven measured colours appear, and green appears only on the availability dot.
- Search for real-world names and addresses: the fictional designer, clients, partners, brands, referees, and city are the only names present, and every link ends in .example.
- Scroll the full page: blocks rise into place once as they enter view at the table's timing, nothing replays on scroll back up, and with reduced motion enabled everything is simply present.
- Hover every pill and link: pills invert, connect links fade to grey, both at the measured hover timing, with visible keyboard focus states.
- Operate the hero panel control by mouse and keyboard: the icon swaps instantly between pause and play, the state is announced, and no audio ever plays.
- Resize from wide desktop to a narrow phone width: the container widens to ninety percent, columns stack, tag lists flow inline, grids reduce columns, the header keeps its arrangement, and nothing scrolls horizontally or disappears.
- Confirm the absences: no banner, no menu, no portrait, no form, no footer beyond the connect row, and no second page.
