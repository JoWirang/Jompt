---
title: Shelf Circle — Private Founder Community for Consumer Brands
sourceUrl: https://cpgfasttrack.com/
siteType: Business & Services
author: tole
tags: community, membership, coaching, consumer brands, landing page
---

# Shelf Circle — Private Founder Community for Consumer Brands

## Role

You are a senior front-end engineer and visual designer rebuilding the homepage of Shelf Circle, a fictional private, application-only community and coaching platform for founders and operators of consumer packaged goods brands. You work from this specification alone. You do not fetch, copy or imitate any real community, coach, founder, brand, retailer, publication, logo, photograph or piece of copy. Every name in the build — the platform, the seven coaches, the member brands, the guest speakers, the retailers, the member stories and the statistics — is invented for this fictional page or is a generic placeholder. Where this specification gives a measured value, use that value exactly. Where it says a value was not recorded, do not invent a precise-looking substitute and present it as measured; choose a sensible static treatment and leave the timing unclaimed.

## Goal

Build one long, bright, confident marketing page that sells belonging to a small room of peers who have already done the hard part. The page opens with a simple top navigation, then a centred hero on a pale lavender-to-cream gradient: a very large bold headline, one supporting line, a lime application button, a drifting row of invented brand wordmarks, and a strip of seven portrait cards at staggered heights. Below that, a deep-green section names the lonely moment after a first big order, followed by five tabbed benefits with mock product panels, a guest-speaker wordmark row with three large statistics, five member story cards, two membership tiers, a coach carousel, a retailer wordmark row, an audience section, a cloud of topic chips, an email signup panel and a plain footer. The mood is warm, peer-to-peer and practical rather than corporate: white and very pale lavender grounds, deep green text and panels, bright lime buttons and tags, lavender shapes behind black-and-white portrait placeholders, bold rounded headlines and clean body text. Everything is rounded — pill buttons, large-radius cards, circular arrows and avatars — and the page scrolls as one document.

## Rules

- Fictionalise everything: the platform is Shelf Circle. Do not name any real person, coach, brand, retailer, publication, company or place as if it belonged to this page. Generic words such as "founder", "coach", "brand", "retail", "shelf" and "community" are fine.
- One page only. Do not build a coaches page, a professionals page, a newsletter page, a dinners page, member dashboards or application forms. Every link and button is an inert placeholder that must not navigate away, submit anything or open a real form.
- No cookie, consent or privacy banner or dialog of any kind, in any language. No newsletter modal, promo popup, announcement bar, intro loader, splash screen, percentage counter or enter gate: the page loads straight into the navigation and hero. A signup panel near the bottom is part of the page layout; a popup that appears after scrolling is not built.
- No real photography, logos, screenshots or artwork. Every image area is a labelled placeholder media box: a flat coloured panel with a short caption such as "Placeholder: coach portrait". Brand and retailer marks are plain invented wordmarks in text, never drawn logos. Never hotlink an image and never include a video or audio element.
- All links are inert placeholders pointing at example destinations such as `https://shelf-circle.example/` paths or `#` anchors. Contact details, if any appear, use `.example` domains only, for example `hello@shelf-circle.example`.
- Use only the measured hex values listed in §1 for colour, at most seven. Panel and placeholder tones beyond those are described in words only; do not invent extra hexes and present them as measured. Secondary tones may be derived by opacity over the listed colours.
- Typography is described by character, not by proprietary family name: a bold, slightly rounded geometric sans for headlines, and a clean humanist sans for body text, labels and cards.
- Motion timings come only from the Motion Table in §8A. Anything marked "not recorded" stays static or changes instantly; do not fabricate millisecond values for it.
- Respect `prefers-reduced-motion`: with it set, the logo drift, the live-dot pulse and all scroll reveals stop, and all content is simply visible and still in its final state.
- Keep the page accessible: one `main` landmark, a logical heading order, visible focus states, real buttons where a control is a button, aria-labels on the carousels and wordmark rows, and captions on placeholder boxes.
- The build is a single self-contained HTML file with embedded CSS and, at most, a small amount of vanilla JavaScript for scroll reveals, the benefit tabs and the carousel arrows. No frameworks, no external requests, no analytics, no web fonts.

# Replica Specification

## §1 Palette and type

Measured palette — use these seven values and no other hexes:

- Deep green `#004534` — primary text colour, the dark offer panel, dark tier card and footer accents.
- Bright lime `#d4ff62` — primary buttons, tags, badges and small highlights, always with deep-green text on top.
- Lavender `#cacafc` — portrait-card backings, soft shapes and gradient starts.
- Pale lavender `#d4d4f7` — quieter lavender fills and secondary shapes.
- Pale green cream `#e8f5d8` — gradient bands and gentle panel fills.
- Warm cream `#f1f7e5` — the lightest gradient ground behind the hero and signup panels.
- Muted green-grey `#4a6155` — secondary text, captions and supporting lines.

White is used as the plain page ground and card surface, described in words; do not add a white hex to the palette. Described in words only, with no measured hex claimed: black-and-white portrait placeholders, soft grey hairlines, and the pastel placeholder panels behind invented wordmarks, which range across misty rose, pale steel blue, peach and thistle tones derived by opacity from the palette above. Gradients run from pale lavender to cream in the hero and signup panels, and from pale green to cream in the benefit mock panels; build them from the listed values only.

Typography by character: headlines use a bold, slightly rounded geometric sans, tight and confident; body text, navigation, labels and card text use a clean humanist sans at 17px with a 1.6 line height. The hero headline is very large and fluid, scaling with the viewport between about 2.6rem and 5rem. Section headings scale between about 1.8rem and 2.6rem, with a few larger variants reaching about 3.2rem. Hero supporting text is about 22px. Navigation links are about 14px; buttons about 15px, large buttons about 17px; hero card names about 13px and their role lines about 11px. Topic tags are small, uppercase and letter-spaced. Corner radii are generous: pill shapes at a fully round radius for buttons, chips and tags, large radii around 32–40px on hero and section panels, about 20px on cards, about 16px on inner panels, and fully round avatars, status dots and carousel arrows. Content sits in a centred column about 1160px wide at most; the navigation bar is about 72px tall. Cards carry soft, diffuse shadows; hairlines separate quiet rows.

## §2 Page structure at a glance

The page is one long scrolling document:

1. Navigation — wordmark, six links, application button, mobile menu toggle.
2. Hero — centred headline, supporting line, application button, drifting brand wordmark row, seven staggered portrait cards.
3. Offer — deep-green panel, heading, introduction, three explanation cards, members wordmark row.
4. Benefits — heading above five selectable tabs, each with a mock product panel.
5. Guest speakers and statistics — static wordmark row, heading, three large statistics.
6. Member stories — five story cards in a sideways carousel with two arrows.
7. Memberships — two tier cards with prices and feature lists, then a guarantee banner.
8. Coaches — seven coach cards in a sideways carousel with two arrows.
9. Retailers — a small label above a retailer wordmark row.
10. Audience — three audience cards and an application button.
11. Topics — eleven topic chips and a closing chip.
12. Email signup — pale gradient panel with an email field and submit button.
13. Footer — wordmark, two page links, legal links and a copyright line.

There is no second page in the build. The coaches, professionals, newsletter and dinners destinations exist only as inert navigation labels.

## §3 Navigation and hero

The navigation is a plain top bar, not sticky in spirit: the invented wordmark "Shelf Circle" at the left as text, then six links in this invented spirit — "For Founders", "For Professionals", "Newsletter", "Supper Club", "Coaches" — and a lime pill application button labelled in the spirit of "Apply to join" with a small arrow. A hamburger toggle appears at narrow widths; in the build the links may wrap into a row instead of opening a dropdown, but the toggle button itself is present and labelled. Navigation links ease their colour and opacity on hover on the timing in §8A.

The hero sits on a pale lavender-to-cream gradient panel with generous rounded corners. Centred inside: a very large headline in this invented spirit — "Everyone here has already made the shelf." — one supporting line explaining that membership is private and by application and that most members run brands in the one-to-fifty-million range, and a large lime application button. Beneath, a small label in the spirit of "Where our coaches and members have worked" sits above a row of six invented brand wordmarks — for example "Petal Pantry", "Northloop Drinks", "Fern & Field", "Daily Crumb", "Sober Sunday" and "Atlas Provisions" — rendered as plain text wordmarks on transparent ground. The row drifts sideways continuously and pauses on hover, on the captured timing in §8A; the track content is duplicated so the loop is seamless, and the duplicate half is aria-hidden.

Below the wordmarks, seven portrait cards stand in columns at staggered vertical offsets — neighbouring columns sit higher or lower, with no rotation. Each card holds a black-and-white portrait placeholder panel over a lavender shape, a name, a role line and one small lime topic tag. The seven invented people, in order, in this spirit: a co-founder of a children's food brand tagged Strategy; a drinks founder tagged Leadership; a former marketing chief of a mushroom-coffee brand tagged E-commerce; a non-alcoholic drinks founder tagged Social; a magazine editor tagged Media; a retail agency partner tagged Retail; and a media-network co-founder tagged Leadership. Cards lift on hover with a deepening shadow, on the captured timing in §8A.

## §4 Offer, benefits, speakers and statistics

The offer section is a deep-green panel with cream text. Its heading is invented in this spirit: "The big order landed. Who do you call now?" One introductory paragraph explains the loneliness of the role — the team works for you, investors judge you, friends outside the industry cannot help with manufacturing questions — and that the platform puts founders carrying the same weight into one small room. Three explanation cards follow, invented in this spirit: coaches who have actually founded brands, with a line about raised capital and buyer negotiations; a programme built around how brands really grow, with sessions shaped by shelf and scale problems; and warm introductions that matter, to vetted buyers, investors and manufacturers. Under the cards, a small label in the spirit of "Brands our members come from" sits above a second drifting wordmark row, slower than the hero row, on its captured timing in §8A, also pausing on hover.

The benefits section carries a heading in the spirit of "What membership includes" above five selectable tabs. Each tab has a title, a paragraph and a mock product panel; selecting a tab expands its panel while the others rest collapsed, on the measured timings in §8A. The five invented benefits, in order: facilitated peer circles, with a mock session list showing a numbered circle, eight member avatar placeholders and a next-session line; a vetted founder community, with mock community posts carrying comment and reaction counts; live fireside sessions, with mock session cards carrying dates and a live badge; one-to-one expert coaching, with a mock coaching-session card; and warm introductions, with a mock introduction message card. Mock names, dates and figures are invented and generic — weekday and time labels, small counts — never real people or events. Two of the five live badges are an "upcoming" variant that does not pulse; the other three carry a small pulsing dot on the captured cycle in §8A. The build may render all five panels expanded if tab behaviour is omitted, but it must not invent a different expansion timing.

The guest-speaker block opens with a small label in the spirit of "Speakers have joined us from" above a static wordmark row — this row does not drift. About fifteen invented wordmarks sit here, mixing brand-like and person-like names in plain text. Below, a heading in the spirit of "Operators who have built, grown and sold real brands", a supporting line about founders sharing their mistakes, and three large statistics with captions, invented in this spirit: "+28 yrs" of combined operating experience, "+$90M" in funding raised, and "+250M" customers reached. The figures count up when scrolled into view on the measured script timing in §8A; with reduced motion or no script, the final figures simply show.

## §5 Stories, memberships and coaches

Member stories: a heading in the spirit of "Member results, in numbers" above five story cards in a sideways carousel with round previous/next arrows. Each card carries a headline, two supporting lines, a role line and a topic tag, all invented, in this spirit: four hundred stores in fourteen weeks without a broker; a first-time founder past seven figures in two months; subscriptions grown from nothing to seven figures; paid social spend scaled profitably into six figures; and the manufacturing deal she walked away from. Supporting lines credit the peer group, coaching and introductions behind each result. Cards lift on hover on the measured timing in §8A. The arrows smooth-scroll the row by one card width; that scroll carries no measured millisecond value, so it is listed as not recorded in §8A and the build claims no duration for it.

Memberships: a heading in the spirit of "Membership" and a supporting line about two levels of support matched to where a brand is now, above two tier cards. The first tier is the popular one and carries a small badge in the spirit of "Most chosen"; it is the dark deep-green card. Each tier carries a name, a starting price, a billing note, a description, an audience line, an application button and a feature list, all invented in this spirit: a "Growth" tier starting at $329 per month billed quarterly for six-to-seven-figure brands, and a "Coaching" tier starting at $529 per month billed quarterly for seven-to-eight-figure brands. A guarantee banner follows, invented in the spirit of a ninety-day money-back promise on both tiers. Prices are fictional display text; nothing is purchasable and the buttons are inert.

Coaches: a heading in the spirit of "Meet your coaches" and a supporting line that each coach has built a real consumer brand and to find the one who fits your stage, above a sideways carousel of seven coach cards with round arrows. Each card carries a portrait placeholder over a lavender shape, a name, a role line, two or three topic tags and one credential line, all invented, reusing the seven people introduced in the hero in a slightly shuffled order. Cards lift on hover on the measured timing in §8A; the arrows behave like the story arrows, with no recorded duration.

## §6 Retailers, audience, topics, signup and footer

Retailers: a small label in the spirit of "Our members sell through" above a static row of five invented retailer wordmarks in plain text — grocery, big-box, natural-foods, pharmacy and marketplace names, all fictional.

Audience: a heading in the spirit of "Who gets in" and a supporting line, above three audience cards invented for founders with traction, scaling operators and multi-brand operators, each with two or three sentences, then a centred application button.

Topics: a heading in the spirit of "What we talk about" and a supporting line, above eleven pill topic chips — invented subjects such as retail buyers, co-manufacturers, fundraising, hiring, pricing, subscriptions, paid social, packaging, cash flow, exits and leadership — plus one closing chip in the spirit of "and whatever is keeping you up at night". Chips ease their background and border on hover on the measured timing in §8A and are otherwise inert.

Email signup: a pale gradient panel with a heading in the spirit of "Hear the sessions, free", a supporting line, one email field and a lime submit button labelled in the spirit of "Send me the recordings", a success line shown as a static note, and a small trust line about no spam. The field and button are rendered statically and inertly; submitting does nothing and no address is collected.

Footer: the wordmark, a newsletter link, two legal links in the spirit of "Terms" and "Privacy", and a copyright line with the current year and the fictional platform name. Footer links ease colour and opacity on hover on the measured timing in §8A. There is no sitemap, social row or address block.

## §7 Scroll reveal and small controls

Sections reveal as they scroll into view: reveal elements start transparent and shifted down by about 28px, then fade and rise to their natural position once roughly a tenth of the element is visible, with small stagger delays by element. The timing is captured in §8A. With reduced motion or no script, every section shows in its final state immediately. Buttons fade slightly and lift on hover, and the lime variant darkens; navigation and footer links, topic chips, carousel arrows and wordmark rows each carry their own short hover fades, all listed in §8A. The mobile menu toggle's bars ease on their measured timing; whether the menu opens as a dropdown or the links simply wrap is a structural choice, and no open/close duration beyond the bar transition is claimed.

## §8A Motion Table

Evidence key: "captured" means the animation was started in a rendered capture of the reference page at desktop (1440×900) and/or phone (390×844) width; "measured" means the value was read from the reference stylesheet or its own script for an element present on the page. Anything else is not recorded and must stay static or instant.

| # | Motion | Trigger | Element | Duration | Delay | Easing | Evidence |
|---|---|---|---|---|---|---|---|
| 1 | Sections fade and rise into view | Scrolling a section into view | Reveal elements across the page: headers, cards, tabs block, statistics, tiers, banner, chips, signup panel | 650ms | 0ms, 100ms, 200ms or 300ms by element | cubic-bezier(0.22, 1, 0.36, 1) | Captured on desktop and mobile; opacity and transform transition together from transparent and shifted down |
| 2 | Hero wordmark row drifts sideways | Page load, continuous | Hero brand wordmark track, looping | 28000ms per loop | 0ms | linear, infinite iterations | Captured on desktop and mobile; still running at final snapshot |
| 3 | Members wordmark row drifts sideways | Page load, continuous | Offer-section members wordmark track, looping | 32000ms per loop | 0ms | linear, infinite iterations | Captured on desktop and mobile; still running at final snapshot |
| 4 | Wordmark rows pause on hover | Hover on a drifting row | Hero and members wordmark tracks | Not recorded | Not recorded | Not recorded | Measured in stylesheet as a play-state pause; no duration applies |
| 5 | Live-session dot pulses | Page load, continuous | Live badge dots in the benefit mock panels, three of five; the two upcoming badges do not pulse | 1400ms | 0ms | ease per keyframe, infinite iterations | Captured on desktop |
| 6 | Hero portrait cards lift on hover | Hover on a hero portrait card | Seven hero portrait cards, transform and shadow | 300ms | 0ms | cubic-bezier(0.22, 1, 0.36, 1) | Captured on mobile; measured in stylesheet |
| 7 | Coach cards lift on hover | Hover on a coach card | Seven coach carousel cards, transform and shadow | 250ms | 0ms | cubic-bezier(0.22, 1, 0.36, 1) | Measured in stylesheet |
| 8 | Member story cards lift on hover | Hover on a story card | Five member story cards, transform and shadow | 220ms | 0ms | cubic-bezier(0.22, 1, 0.36, 1) | Measured in stylesheet |
| 9 | Buttons fade and lift on hover | Hover on a button | Application and signup buttons, opacity and transform; lime variant also darkens | 150ms | 0ms | Not recorded | Measured in stylesheet |
| 10 | Benefit tab panels expand | Click on a benefit tab | Tab body height, then opacity; gradient panel fades behind | 500ms expansion; 400ms opacity; 800ms gradient | 0ms | cubic-bezier(0.22, 1, 0.36, 1) expansion and gradient; ease opacity | Measured in stylesheet; tabs activate on click only |
| 11 | Benefit tab title colour | Hover or select a tab | Tab titles | 250ms | 0ms | Not recorded | Measured in stylesheet |
| 12 | Statistic figures count up | Scrolling the statistics into view | Three statistic counters | About 1400ms total, in 16ms steps | 0ms | Not recorded | Measured in script |
| 13 | Topic chips hover | Hover on a topic chip | Chip background and border | 200ms | 0ms | Not recorded | Measured in stylesheet |
| 14 | Carousel arrows hover | Hover on a carousel arrow | Arrow background, border and colour | 150ms | 0ms | Not recorded | Measured in stylesheet |
| 15 | Navigation and footer link hover | Hover on a nav or footer link | Link colour and opacity | 150ms | 0ms | Not recorded | Measured in stylesheet |
| 16 | Wordmark and member pill opacity | Hover on a wordmark or pill | Wordmarks and member pills | 200ms | 0ms | Not recorded | Measured in stylesheet |
| 17 | Mobile menu toggle bars | Toggle the menu | Hamburger bars | 200ms | 0ms | Not recorded | Measured in stylesheet |
| 18 | Story and coach carousel scroll | Click on a carousel arrow | Story row and coach row, smooth-scrolling by one card width | Not recorded | Not recorded | Not recorded | Script-driven smooth scroll; no measured millisecond value, so the build claims no duration |
| 19 | Guest-speaker and retailer rows | None | Guest-speaker wordmark row and retailer row | Static | — | — | Captured still; these rows do not drift |

Motion rules: the two wordmark drifts and the live-dot pulse are the only infinite loops. Reveals happen once per element and never repeat on scroll back. Hover lifts are short and quiet; nothing bounces or overshoots. Under `prefers-reduced-motion`, the drifts and pulse stop, reveals are instant, and all content rests in its final state.

## Responsive

Honest account: the reference was captured rendered at desktop width (1440×900) and phone width (390×844), and its stylesheet carries measured maximum-width breakpoints at 960px, 900px, 640px, 600px and 560px. At narrow widths the navigation collapses behind the menu toggle, hero and section grids stack into one column, later hero portrait-card columns are hidden rather than squeezed, coach cards narrow inside their carousel, the two tier cards stack, and the signup form stacks its field above its button. The build follows that structure: one centred column of sections at every width, cards wrapping or scrolling sideways inside their rows, the wordmark drifts continuing at phone width, and labels never shrinking below legibility. Intermediate widths between the two captured viewports were not separately verified; the build makes the structural choice above rather than claiming a checked reproduction at every size. Text sizes stay as specified in §1; the hero and section headlines alone scale fluidly.

## What does not exist

- No second page: no coaches page, professionals page, newsletter page or dinners page; those words appear only as inert navigation labels.
- No cookie, consent or privacy banner or dialog, in any language.
- No newsletter modal or promo popup appearing after scrolling, and no announcement bar.
- No intro loader, splash screen, percentage counter or enter gate.
- No working application form, login, member dashboard, checkout or payment flow; prices are display text only.
- No playing video or audio, no canvas scene and no embedded frame.
- No real names, logos, photographs, retailer marks or external links; every destination is an example placeholder.
- No search box, cart, sitemap or social-media row in the footer.

## Build

Single self-contained HTML file with embedded CSS and a small amount of vanilla JavaScript. Structure: one `header` navigation, one `main` containing the hero, offer, benefits, speakers and statistics, stories, memberships, coaches, retailers, audience, topics and signup sections in the order specified, and one `footer`. The hero holds the headline, supporting line, application button, the drifting wordmark track with its aria-hidden duplicate half, and seven staggered portrait cards. The offer panel holds its heading, introduction, three cards and the slower drifting members track. Benefits hold five tabs with mock panels, three pulsing live dots and two still upcoming badges. Statistics show their final invented figures, counting up only if script runs. Stories and coaches are sideways-scrolling rows with round arrow buttons and aria-labels. Memberships hold the dark popular tier, the light tier and the guarantee banner. Topics hold eleven chips plus the closing chip. The signup panel holds one inert email field and button with the success line as a static note. JavaScript, if used, covers only scroll reveals, tab selection, carousel arrow scrolling and the statistic count-up, using exactly the §8A timings; the page must remain complete and readable with JavaScript disabled, every section visible in its final state. No external requests of any kind: no fonts, images, scripts, stylesheets, embeds or trackers. Colours come only from the seven measured hexes in §1, with white as the described ground and all other tones derived by opacity. Type uses generic sans-serif stacks described by character. All links point at `.example` destinations or `#` anchors and do nothing.

## Verify

- The page shows navigation, hero, offer, benefits, speakers and statistics, stories, memberships, coaches, retailers, audience, topics, signup and footer in order, as one scrolling document.
- Seven hero portrait cards sit at staggered heights with no rotation; seven coach cards and five story cards sit in their carousels.
- The hero wordmark row loops over 28000ms and the members row over 32000ms, both linear and pausing on hover; the guest-speaker and retailer rows stay still.
- Three live dots pulse on a 1400ms cycle; the two upcoming badges do not pulse.
- Sections fade and rise over 650ms with 0–300ms stagger delays as they enter view; under reduced motion everything is simply visible.
- Hero cards lift over 300ms, coach cards over 250ms, story cards over 220ms and buttons over 150ms, all on hover.
- Benefit tabs expand over 500ms with the 400ms opacity and 800ms gradient fades, or all five panels rest expanded with no invented timing.
- The three statistics count up over about 1400ms when scrolled into view, or show their final figures statically.
- At 390px wide the navigation collapses, grids stack, later hero card columns hide, tiers stack and the signup form stacks, with nothing overlapping.
- No cookie or consent dialog, no newsletter popup, no video or audio, and no link leaves the page; no real name, logo or photograph appears anywhere.
- Only the seven hexes from §1 appear in the CSS; all other colour is white ground, opacity over those values, or words-described placeholder tones.
