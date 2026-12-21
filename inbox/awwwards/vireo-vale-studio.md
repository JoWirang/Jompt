---
title: Vireo Vale Studio — Logo, Brand and Website Design Studio
sourceUrl: https://www.skydesigner.me/
siteType: Agency & Studio
author: tole
tags: design studio, logo design, brand identity, web design, marketplace studio
---

# Vireo Vale Studio — Logo, Brand and Website Design Studio

## Role

You are a senior front-end engineer and visual designer rebuilding a single long marketing page for a fictional design studio called Vireo Vale Studio. The studio sells logo design, brand identity, and website design and development, with every order placed through a fictional freelance marketplace called Craftlane. It leads with its marketplace track record — a 4.8 rating, more than 18,200 reviews, and a fourteen-person in-house team — then walks through a priced service menu, selected work, a process outline, client reviews, buyer guides, an FAQ, and an about section with a story timeline and the full team. You work from this specification alone. You do not fetch, copy, or imitate any real company's branding, name, logo, wordmark, client list, marketplace, platform, copy, photography, or legal text. Every brand, person, client, price, figure, place, and quotation in the build is invented for this fictional studio or is a generic placeholder. Where this specification gives a measured value, use that value exactly. Where it says a value was not recorded, do not invent a precise-looking substitute and present it as measured; choose a sensible static treatment instead and leave the timing unclaimed.

## Goal

Build one self-contained page that feels bright, orderly, and commercially confident: a pale green-white page with deep teal-ink text, a sticky top bar with four mega-menu triggers, a hero with badge pills, a large headline, two buttons, a data strip, and a trophy photograph panel, then a row of seven client logos, a short studio introduction, nine priced service cards, four numbered reasons to buy through the marketplace with a profile card and a chat mockup, three tabbed work panels, a four-step process, three review cards, four buyer-guide cards, three article cards, an eight-question FAQ accordion, a closing call to action, an about block with a facts table, timeline, and fourteen-person team grid, and a five-column footer. A vivid lime accent and a violet secondary accent punctuate the pale ground; cards are flat with hairline borders and modest rounding; type is a clean geometric-leaning sans with a monospace for labels and figures. Motion is a consistent reveal system — headings rise word by word, paragraphs rise line by line, cards and boxes fade up as they enter — plus fast 200ms hover transitions in the navigation and a 600ms arrow nudge on links. Nothing gates the page, nothing autoplays, and the only controls are the menus, the work tabs, and the FAQ accordion.

## Rules

- Fictionalise everything: the studio is Vireo Vale Studio, the marketplace is Craftlane, and the founder is Marta Ilves. Do not name any real studio, marketplace, website builder, content-management system, shop platform, design tool, client, reviewer, or team member. Generic descriptions such as "visual site builder", "open-source CMS", "shop platform", and "interface design tool" are fine.
- One page only: the homepage in full, followed by the about sections, then the shared footer, all in a single document. Do not build separate service, guide, article, work, or legal pages; those links are inert placeholders.
- No cookie or consent banner of any kind, in any language, and no announcement bar, intro loader, splash screen, percentage counter, or enter gate. The page loads straight into the top bar and hero.
- No real photography, logos, or wordmark artwork. The studio wordmark is set as text. Every image — the trophy photograph, client logos, work panels, team portraits, article thumbnails, badges — is a labelled placeholder media box in a flat palette colour with a short caption naming what it stands in for. Never hotlink an image and never embed an external video; there is no video, canvas, or iframe anywhere on the page, and no form.
- All links are inert placeholders pointing at example destinations such as `https://vireovale.example/` paths or `#` anchors within the page. Contact details use `.example` domains only, for example `hello@vireovale.example`.
- Use only the seven measured hex values listed in §1 for brand colour. Do not invent additional brand hexes and present them as measured; secondary tones may be derived by opacity over the listed colours.
- Typography is described by character, not by proprietary family name: a clean, slightly geometric sans for headings and body, and a monospace for eyebrows, badges, prices, and figures, both from system or open font stacks.
- Motion timings come only from the Motion Table in §8A. Anything marked "not recorded" stays static or uses an obviously generic treatment; do not fabricate millisecond values for it.
- Respect `prefers-reduced-motion`: with it set, every reveal, wipe, and hover animation is disabled, transitions are removed, and all content is simply visible and still.
- Keep the page accessible: semantic landmarks, a logical heading order, visible focus states, real buttons for the menu triggers, tabs, and FAQ questions with correct expanded and selected states, sufficient contrast for body text on the pale ground and on the deep ink panels, and placeholder panels that announce what they stand in for.
- The build is a single self-contained HTML file with embedded CSS and a small amount of vanilla JavaScript for the mega menus, work tabs, FAQ accordion, and scroll reveals. No frameworks, no external requests, no analytics, no tracking pixels.

# Replica Specification

## §1 Palette and type

Measured palette — use these seven values and no other brand hexes:

- Deep teal-ink `#00262b` — the main ink: headings, body text, the footer ground, and dark panels. It is a very dark green-teal rather than a neutral black, and it carries the pale text on dark sections.
- Pale green-white `#f7f9f2` — the page background, a barely-green off-white that keeps the deep ink from feeling stark.
- White `#fff` — card surfaces, the top bar, menu panels, and text on the violet accent.
- Vivid lime `#b7fe02` — the primary accent: the main call-to-action buttons, badge highlights, active tab and link states, and small graphic marks. It always carries deep teal-ink text, never white.
- Pale sage `#e6ecd6` — tinted section bands, card hover fills, and quiet panel backgrounds behind the profile card and chat mockup.
- Violet `#6d5df5` — the secondary accent, used sparingly for links, guide and article markers, and one or two graphic details; it carries white text when used as a fill.
- Mid grey `#595959` — secondary text, captions, prices' qualifiers, and footer small print on light ground.

Panels are flat colour with hairline borders in a diluted ink or sage tone, modest corner rounding, and no heavy shadows; menu panels and cards lift only by a soft, shallow shadow. The lime is bright enough to read as a signal colour, so it is rationed to actions and highlights rather than large fields, while the sage and pale green-white do the quiet work of separating sections.

Typography, by character:

- Headings: a clean, slightly geometric sans at medium-to-bold weight, tight line-height, sentence case. The hero headline is the largest text on the page, set across several lines; section headings are large but calmer, each preceded by a small eyebrow label.
- Body: the same sans at a comfortable reading size with line-height around 1.5, deep ink or mid grey depending on emphasis. Sentences are short, direct, and sales-plain.
- Eyebrows, badges, and labels: small monospace, some capitalised with letter-spacing — section eyebrows, the badge pills in the hero, tab labels, and footer column headings.
- Figures and prices: the monospace or tabular figures in the sans, so the data strip, starting prices, counters, and the facts table align cleanly.
- Buttons: medium-weight sans, sentence case, with a small arrow glyph that animates on hover (see §8A).

Layout rhythm: a wide content column with modest side margins, sections separated by generous vertical padding and alternating pale and sage grounds, a strong left-aligned grid, three-column card rows on desktop, and full-bleed tinted bands for the "why" and closing sections. The top bar sticks to the top of the viewport.

## §2 Top bar and mega menus

A sticky top bar on white with a hairline bottom border. On the left, the wordmark "Vireo Vale Studio" set as text in the bold sans, with a small lime square or dot as the only graphic mark. In the centre, four navigation triggers — Services, Hire on Craftlane, Learn, and Tools — each a real button with a small chevron that rotates as its panel opens. On the right, a lime "Hire us on Craftlane" button and, beside or beneath it, a quiet star-rating line along the lines of "4.8 rating · 18,200+ reviews" in small grey type.

Each trigger opens a wide mega-menu panel beneath the bar: a white panel with grouped link columns, a short descriptive line per group, and arrow glyphs on the links. The Services panel groups logo and brand work (logo design, branding, logo vectorisation, logo animation, logo redesign), web design (web design, landing page design, website redesign, website migration), development (visual-builder development, design-to-builder conversion, CMS development, design-to-CMS conversion, shop development), and a small industries group (roofing, plumbing, and heating-and-cooling websites). The Tools panel pitches a free raster-to-vector converter, lists converter variants (photo file to vector, print-craft cut file, generated logo to vector), and notes a hand-redraw service from $38. The Learn panel groups buyer guides, logo-file guides, and platform guides. The Hire panel summarises the marketplace vetting, studio hours, typical reply time, and a link to reviews.

Panels open on hover on desktop and on tap or click elsewhere; only one is open at a time, Escape closes the open panel, and clicking outside closes it. The open and close motion is a measured 200ms fade with a small upward settle, the chevron rotates over the same 200ms, link backgrounds shift over 200ms, and the small arrow beside each menu link fades and slides over 200ms (see §8A). On narrow screens the triggers collapse behind a hamburger toggle whose three lines morph into a close mark over 200ms, and the panels become a full-width stacked list.

## §3 Hero

Beneath the top bar, the hero on the pale green-white ground. First, a row of three small badge pills in monospace along the lines of "Vetted Pro", "Top Rated", and "Since 2016", outlined or sage-filled with deep ink text. Then the page's single top-level heading, large and tight, along the lines of "The design studio behind 18,200+ Craftlane reviews". Below it, an intro paragraph paraphrased to say that a fourteen-strong in-house crew designs logos, complete brand systems, and websites across a visual site builder, an open-source CMS, and a shop platform, with ordering and payment handled safely through the marketplace. Then two buttons: a lime primary along the lines of "Hire us on Craftlane" and a white secondary with a hairline border along the lines of "Read client reviews", the secondary scrolling to the reviews section.

Under the buttons, a data strip of four figures separated by hairlines: the 4.8 rating, 18,200+ reviews, the vetted-pro status, and the fourteen-person team, each with a small monospace label. Beside or below the text block sits a large placeholder media box captioned "Placeholder: marketplace trophy photograph", in sage or deep ink with a lime detail. On load, the headline rises word by word, the intro paragraph rises line by line, and the photograph panel is revealed by a clip-path wipe from the bottom edge upward (see §8A for all three timings). Below the hero, a quiet eyebrow line paraphrased to say that client work spans the marketplace itself, funded startups, and creators followed by more than twelve million people, with a small "Featured" link noting that the studio's mark is the main sample inside the marketplace's logo-maker tool.

## §4 Trusted logos and studio introduction

A static row of seven client logo placeholders, each a flat white or pale panel captioned "Placeholder: client logo" with an invented client name set as plain text beneath or inside it — for example Northbeam Meals, Corvid Collective, Harborline Brothers, Lumen Cart, Fernway Digital, a creator's name, and the marketplace's own wordmark rendered as text. The logos sit in a seven-across row on desktop, wrapping to four and then two columns as the viewport narrows. Whether the row drifts sideways continuously was observed but no measured duration exists, so in the build it is static (see §8A); do not invent a marquee timing for it.

Beneath the logos, a short introduction block: a section heading along the lines of "Who is Vireo Vale Studio" and one paragraph paraphrased to say that the studio was founded by Marta Ilves in 2016 in a small northern city, is a vetted-pro outfit on the marketplace, and that its fourteen-person in-house crew covers logos, brand systems, site design, and builds, holding a 4.8 score across more than 18,200 reviews. The paragraph reveals line by line on scroll like the other body text.

## §5 Services

An eyebrow reading "Services", a section heading along the lines of "Everything your brand needs, from one studio", and a short instruction line paraphrased to invite the visitor to choose a service to see packages, workflow, and real examples. Then nine service cards in a three-column grid. Each card is a white panel with a hairline border, a small placeholder thumbnail or icon panel at the top, the service name as a heading, a one-or-two-sentence description, and a starting price in monospace along the lines of "From $95". The whole card is a link; on hover its background shifts over a measured 200ms and its thumbnail scales slowly (see §8A).

The nine services, with invented prices in the same spirit and paraphrased descriptions:

1. **Logo design** — bespoke concepts delivered with every file type within three days. From $95.
2. **Branding** — a logo plus palette, type choices, and a usage guide. From $170.
3. **Logo vectorisation** — a fuzzy mark traced by hand into a crisp vector file. From $38.
4. **Logo animation** — your mark moving for video openings, adverts, and the web. From $150.
5. **Web design** — bespoke site layouts drawn in an interface design tool for desktop and phones. From $320.
6. **Landing page design** — a single page made to turn paid visits into enquiries. From $320.
7. **Visual-builder development** — exact builds with a content system you can edit. From $690.
8. **CMS development** — bespoke sites you can run yourself. From $1,180.
9. **Shop development** — shops drawn and built to move product. From $2,150.

Cards reveal in a staggered fade-up as the grid enters the viewport (see §8A). Prices are starting prices only; no package tables, checkout, or order form exists on the page.

## §6 Why buy through the marketplace

A tinted sage band. An eyebrow along the lines of "Why Vireo Vale", a section heading along the lines of "Why buy through Craftlane with us", and four numbered reasons, each with a number in monospace, a heading, and a short paragraph:

1. **Money held until you approve** — the marketplace keeps the payment until the buyer signs off the delivery, shown with a small two-outcome flow diagram: approved, and the money goes to the studio; not approved, and a free revision round continues the work. A figure notes 18.2k+ buyers.
2. **Checked by the pro programme** — assessed for logo, site, and landing-page work. Beside the text, a profile-card placeholder showing the founder's invented name, a vetted-pro badge, a 4.8 star rating with 18.2k reviews, a top-rated badge, and a handle and city; a short vetting list names landing page design, logo design, website design, and website development.
3. **Quick replies** — replies land in around four hours on average, illustrated by a chat mockup placeholder in which a buyer asks about a logo and website redesign and the studio answers with its approach, captioned with a "Replied in ~4h" note.
4. **A whole crew, not a lone freelancer** — fourteen in-house staff keep each job moving, with a figure row: average rating 4.8; marketplace customers 26,400+; five-star reviews 18,900+; selling since 2016; in-house team 14.

The reasons stack in a two-column or single-column rhythm with the profile card and chat mockup as flat white panels on the sage ground. Everything reveals with the standard staggered fade-up; the flow diagram and mockups are static graphics, not interactive widgets.

## §7 Selected work

An eyebrow reading "Selected work", a section heading along the lines of "Brands and websites we built", and a tab bar with three tabs, previous and next arrow buttons, and a monospace counter reading "01 / 03". Each tab selects one work panel: a large placeholder media box with the project name, a category line, a short description, and a text link with an arrow glyph.

The three invented projects:

1. **Craftlane Logo Maker** — marketplace tool, featured logo and launch imagery. The studio's mark became the lead sample in the marketplace's logo-maker tool, the first artwork buyers meet when they open it. Link along the lines of "See it on Craftlane".
2. **Northmesh** — cloud networking, website. A site that makes automated cloud networking plain for enterprise and computing-cluster teams. Link along the lines of "Website design service".
3. **Roadsense** — vehicle perception software, website. A site that shows driver-assistance vision software plainly to vehicle makers and top-tier suppliers. Link along the lines of "Website design service".

Only the selected panel is shown; the arrows move between panels and update the counter, wrapping at the ends, and the arrow buttons take a disabled appearance at the bounds if wrapping is not used — choose one behaviour and keep the counter truthful. Tab and arrow colour and border transitions run at a measured 200ms; the panel swap itself has no measured animation duration, so it changes instantly or with the standard box fade, unclaimed (see §8A). Tabs carry correct selected states and are keyboard operable.


## §8 Process, reviews, guides, and articles

**Process.** An eyebrow reading "Process", a heading along the lines of "How we work", and four numbered steps in a row, each with a monospace number, a one-word heading, and one sentence: Discover — your firm, its audience, and its aims before a single pixel. Define — a direction, a structure, and the creative base. Design — the brand, the layout, and finished screens. Deliver — finished files or a live site, plus a guided tour. Hairlines separate the steps; they reveal in stagger.

**Reviews.** A heading carrying the rating and count, along the lines of "4.8 out of 18,200+ Craftlane reviews", and three review cards. Each card holds a short invented quotation, a pair of initials in a sage or lime disc, an invented username, a country, and the service bought — for example a logo-design buyer in Germany whose first idea became a polished, current mark; a website buyer in the United Kingdom praising deep experience with workable, good-looking sites; and a landing-page buyer in Germany whose page beat every expectation they brought to it. A text link along the lines of "Read all reviews" sits beneath the row. The cards are static; no carousel, no star-rating widget beyond the printed figures.

**Buyer guides.** An eyebrow along the lines of "Craftlane buyer guides", a heading along the lines of "First time buying on Craftlane?", an intro line noting that the studio has sold on the marketplace since 2016 and that its guides answer what first-time buyers ask most, and four guide cards with invented titles and one-line descriptions: whether the marketplace can be trusted; writing a brief a designer can use; choosing a visual-builder designer; and the marketplace against its main rival. Each card carries a "Read guide" link label and shifts its background over a measured 200ms on hover.

**Learn.** A heading along the lines of "Guides from the studio" and three article cards, each with a placeholder thumbnail, an invented title — turning a logo into a vector; visual builder against open-source CMS; logo file types explained — a reading time of eight, seven, and six minutes respectively, and an "Article" label. The thumbnail scales on hover over a measured 400ms (see §8A). No article page is built.

## §9 FAQ and closing call to action

A heading along the lines of "Questions buyers ask first" and an accordion of eight questions. The first item starts open and the rest closed; opening one closes the others. Each question is a real button with an expanded state and a small icon that rotates as the item opens; the answer region expands over a measured 300ms. The eight invented questions and their paraphrased answers:

1. Does the studio sell on the marketplace? — Yes; every order runs through Craftlane, where the studio holds vetted-pro and top-rated status.
2. What does a logo cost here? — Logo work starts at $95; the final figure rests on the chosen package, the concept count, and extras such as a brand guide.
3. How fast is a logo delivered? — First concepts land within seventy-two hours; revisions and extras add time by package.
4. Are the source files included? — Yes; each logo ships with its source files and every format needed for print and the web.
5. Can the studio both design and build a site? — Yes; layouts are drawn in an interface design tool and built on a visual builder, an open-source CMS, or a shop platform by the same in-house crew.
6. How many revision rounds come with a package? — Each package states its revision count; if a detail is off, it is fixed before the buyer accepts the delivery.
7. What happens if the result disappoints? — Payment stays with the marketplace until the buyer accepts; ask for a fix first, and if it cannot be fixed, the marketplace handles cancellation and refunds.
8. Can I request a tailored quote rather than a package? — Yes; send a brief through the marketplace and expect a tailored quote in about four hours.

Then a closing call-to-action band, deep teal-ink or sage, with a heading along the lines of "Kick off your project on Craftlane", one line inviting the visitor to drop a brief through the marketplace and expect an answer within roughly four hours, and a lime "Hire us on Craftlane" button. A placeholder background panel may sit behind the band, captioned as such.

## §10 About sections

After the closing band, an about block in the same document, introduced by its own large heading along the lines of "A fourteen-person studio that grew up on Craftlane" and an intro paragraph paraphrased to say that Marta Ilves opened her first marketplace job in 2016 — a five-dollar logo vectorisation — and that a decade and more than 18,200 reviews later the studio is a fourteen-person in-house team.

A facts table under a heading along the lines of "Vireo Vale at a glance", set as label-and-value rows with hairlines: founded 2016; founder Marta Ilves; address 14 Linden Yard, invented postcode and city; studio hours Monday to Friday, 08:00 to 15:00; team of fourteen in-house; marketplace status vetted pro and top-rated seller; vetted for logo design, website design, landing page design, and website development; rating 4.8 from 18,200+ reviews; languages English and two invented others; marketplace profile as an example link.

A story timeline under a heading along the lines of "From a single gig to a studio", with three milestones: 2016, one designer and one gig, learning design independently and opening with logo vectorisation; becoming a studio, as growing demand for brands and sites brought an in-house crew for design, development, and motion; and the pro programme, vetted for logo, website, and landing-page design and featured in a marketplace community story. Two quiet text links accompany the timeline.

A team section under a heading along the lines of "The fourteen people behind each order", an intro line saying the same in-house crew works on every order from opening brief to finished files, and a grid of fourteen invented people, each a placeholder portrait panel with a name and role: one founder and lead interface designer; three brand designers, one of them art director; four interface and motion designers; four developers across full-stack, front-end, and visual-builder work; one project manager; and one sales lead. Names are invented throughout and portraits are labelled placeholders, never real photographs.

Three short items under a heading along the lines of "Working with buyers on Craftlane": protected payment, since all orders go through the marketplace and the studio is paid only once the buyer approves; a single project manager as one point of contact with a clear schedule inside the order; and speedy replies averaging around four hours. Then a founder block headed with the founder's invented name, a subline describing her as founder, vetted-pro designer, and certified visual-builder developer, a short paragraph, and two text links. The about block closes with its own call to action along the lines of "Bring the studio on board via Craftlane" and the lime hire button.

## §11 Footer

A deep teal-ink footer with pale text. At the top, a summary paragraph paraphrased to restate the studio, its founder, its founding year, its fourteen-person crew, and its 4.8 rating across 18,200+ reviews; a small affiliate disclosure noting that marketplace links may earn the studio a fee when someone joins through them and that the studio also sells its own work there; and a badge row repeating the vetted-pro and top-rated pills. Below, five link columns with monospace headings: Services (the nine services plus a design-to-CMS conversion entry), Industries (roofing, plumbing, and heating-and-cooling websites), Hire on Craftlane (trust, fees, refunds, best logo designers, marketplace comparison, pro programme review), Company (about, founder, reviews, work, blog, free converter, terms, privacy, refund policy), and Studio (the invented address, country, working hours, response time, and an example profile link, plus `hello@vireovale.example`). Footer links shift colour over a measured 200ms on hover, and small social placeholder discs shift background over the same 200ms. A copyright line with the current year and the studio name closes the page. There is no newsletter form and no consent control of any kind in the footer.

## §8A Motion Table

Timings below come from rendered capture at desktop and phone widths where stated, and otherwise from measured values in the reference's own styles and scripts. The script-driven reveal system does not surface as discrete animation events in capture, so its rows rest on the measured script values and are labelled as such; do not present them as capture-observed. Anything not listed here, or marked "not recorded", stays static.

| # | Animation | Trigger | Element | Duration | Delay / stagger | Easing | Evidence |
|---|---|---|---|---|---|---|---|
| 1 | Heading word rise | Load, then scroll into view | Headings, split word by word, rising from below a clipped line | 800ms | 40ms stagger per word | Strong ease-out | Measured script values |
| 2 | Paragraph line rise | Load, then scroll into view | Body paragraphs, split line by line, rising from below a clipped line | 800ms | 80ms stagger per line | Strong ease-out | Measured script values |
| 3 | Hero image clip wipe | Page load | Hero photograph panel and other large images, revealed by a clip-path inset opening from the bottom | 1200ms | 100ms delay | Ease-in-out | Measured script values |
| 4 | Section block fade-up | Scroll into view | Cards, list items, FAQ items, review cards, section blocks, fading in while rising a short distance | 800ms | 100ms delay, 80ms stagger | Strong ease-out | Measured script values |
| 5 | Section box fade-in | Scroll into view | Elements with a background, border, or background image, fading in without travel | 700ms | 150ms delay, 80ms stagger | Ease-out | Measured script values |
| 6 | Filter and load-more reveal | Filter change | Filtered cards entering the grid | 600ms | 50ms stagger | Strong ease-out | Measured script values |
| 7 | Mega-menu open and close | Hover, tap, Escape, outside click | Menu panel opacity and small vertical settle; chevron rotation | 200ms | Close begins 150ms after the pointer leaves | Ease | Rendered capture, desktop |
| 8 | Menu link and arrow hover | Hover | Menu link background; small arrow fading and sliding beside the link | 200ms | None | Ease | Rendered capture, desktop |
| 9 | Link arrow nudge | Hover | Arrow glyph inside buttons and text links, sliding and fading through its travel | 600ms | None | cubic-bezier(0.7, 0, 0.2, 1) | Rendered capture, desktop |
| 10 | Card and button hover shift | Hover | Service cards, guide cards, buttons, footer links and social discs: background and colour | 200ms | None | Ease | Rendered capture, phone width |
| 11 | Article thumbnail scale | Hover | Learn-section card image scaling up slightly | 400ms | None | Ease | Rendered capture, phone width |
| 12 | Hamburger toggle morph | Tap | Three toggle lines rotating and fading into a close mark | 200ms | None | Ease | Rendered capture, phone width |
| 13 | Work arrow hover | Hover | Previous and next arrow buttons: colour and border colour | 200ms | None | Ease | Rendered capture, both widths |
| 14 | FAQ accordion expand | Click or tap | Answer region height, icon rotation, question colour | 300ms | None | Ease | Measured style values |
| 15 | Button text roll | Hover | Button label rolling upward to a duplicate line | 550ms | None | cubic-bezier(0.7, 0, 0.2, 1) | Measured style values |
| 16 | Link-card lift and image zoom | Hover | Card rising slightly; its image scaling | 500ms lift, 900ms zoom | None | cubic-bezier(0.2, 0.7, 0.2, 1) | Measured style values |
| 17 | Text-link underline draw | Hover | Underline growing across the link text | 450ms | None | cubic-bezier(0.7, 0, 0.2, 1) | Measured style values |
| 18 | Tag and social hover | Hover | Small tags and social discs translating, scaling, or rotating slightly | 350ms | None | cubic-bezier(0.2, 0.7, 0.2, 1) | Measured style values |
| 19 | Client logo row drift | Continuous | Trusted-logo row moving sideways | not recorded | not recorded | not recorded | Observed in the reference; no measured duration exists, so the build keeps the row static |
| 20 | Work panel swap | Tab or arrow activation | Selected work panel changing | not recorded | not recorded | not recorded | No measured duration; swap instantly or with the row-5 fade, unclaimed |

Reveals run once per element and do not replay on scroll-back. Under `prefers-reduced-motion`, rows 1–6 and 9 do not run, transitions are removed, and every element is visible in its resting state from the start.

## Responsive

The page was captured and verified at a desktop viewport of 1440×900 and a phone viewport of 390×844; behaviour between and beyond those widths follows the measured breakpoints and is otherwise unclaimed. Measured layout breakpoints sit at 991px, 767px, and 479px, with type scaling up on very wide screens. At desktop width the service, guide, review, and article grids run three or four across, the process steps sit in one row, the team grid runs several across, and the mega menus open as wide multi-column panels. At and below the largest breakpoint the top bar collapses behind the hamburger toggle, mega menus become full-width stacked lists, the trusted-logo row drops to four columns and then two at the next breakpoint, the service grid drops to two columns and then one, work panels stack with the media above the text, the process steps and review cards stack, the facts table keeps its two-column label-and-value rhythm with narrower labels, and the footer columns wrap into two and then one. The hero headline scales fluidly and never overflows; the data strip wraps to two-by-two on the phone; buttons remain full-width or comfortably tappable. Nothing is hidden on the phone that exists on desktop: the same sections, cards, questions, and team members appear in the same order.

## What does not exist

- No cookie or consent banner, settings dialog, or consent control of any kind, in any language.
- No announcement bar, intro loader, splash screen, percentage counter, scroll prompt, or enter gate.
- No form of any kind: no contact form, newsletter signup, search field, quote calculator, or checkout. Ordering happens on the fictional marketplace, off-page.
- No video, canvas, iframe, embedded map, chat widget, or social feed. The chat mockup in §6 is a static graphic.
- No real photography, real logos, real client names, real reviewer names, or real team portraits; every image is a labelled placeholder panel and every name is invented.
- No pricing tables beyond the starting prices on the service cards, no package comparison, and no currency switcher.
- No blog index, article page, service detail page, work case-study page, or legal page; those links are inert example placeholders.
- No carousel: reviews, guides, and articles are static grids, and the work section is a three-tab switcher, not an auto-advancing slider. Nothing on the page autoplays or loops except, potentially, the unmeasured logo drift, which the build omits.
- No dark-mode toggle, language switcher, or account sign-in.

## Build

Build a single self-contained HTML file with embedded CSS and a small amount of vanilla JavaScript. Structure the document in order: sticky top bar with wordmark, four mega-menu triggers and panels, hire button, and rating line; hero with badges, headline, intro, two buttons, data strip, trophy placeholder, and the featured line; trusted-logo row; studio introduction; services grid of nine priced cards; the four-reason band with profile card, chat mockup, and figures; selected work with tab bar, counter, arrows, and three panels; four-step process; three review cards; four buyer-guide cards; three article cards; eight-question FAQ accordion with the first item open; closing call to action; about block with facts table, timeline, fourteen-person team grid, working-with-buyers items, founder block, and second call to action; five-column footer with disclosure, badges, and copyright line. Implement the reveal system with an intersection observer and the exact durations, delays, and staggers in §8A, splitting headings by word and paragraphs by line inside clipped wrappers; implement the hero clip wipe, mega menus with hover, tap, Escape, and outside-click behaviour, the work tabs with a truthful counter, and the single-open FAQ accordion. Use only the seven measured hex values for brand colour, type described by character from system or open stacks, labelled placeholder panels for all media, example links and `.example` contact details only, and no external requests of any kind.

## Verify

- The header block is present with the fictional title, the exact source URL, the canonical site type, the author, and no more than five tags; the only real URL in the file is that source URL, and every other link or contact uses an example destination.
- No real studio, marketplace, platform, client, reviewer, or team-member name appears anywhere; the studio, marketplace, founder, clients, projects, prices, figures, and quotations are all invented.
- Exactly the seven measured hex values from §1 appear as brand colours, and no proprietary font family is named.
- The page contains, in order: top bar with four working mega menus, hero with badges, headline, two buttons, data strip, and trophy placeholder, seven client logos, studio introduction, nine priced service cards, four numbered reasons with profile card and chat mockup, three tabbed work panels with counter and arrows, four process steps, three review cards, four guide cards, three article cards, eight FAQ items with the first open, closing call to action, about block with facts table, timeline, and fourteen team members, and a five-column footer.
- Motion matches §8A exactly: heading words 800ms with 40ms stagger, paragraph lines 800ms with 80ms stagger, hero clip wipe 1200ms after 100ms, block fade-up 800ms, box fade-in 700ms, mega menus and hovers 200ms, link arrow 600ms, article thumbnail 400ms, FAQ expand 300ms; the logo row is static and the work-panel swap claims no timing.
- With `prefers-reduced-motion` set, all content is visible and still, menus and the accordion still work, and no reveal leaves anything hidden.
- At 1440×900 and 390×844 the layout holds without overlap or horizontal scrolling: grids collapse as described, the hamburger toggle replaces the nav triggers on the phone, and the data strip and footer wrap cleanly.
- Keyboard operation works throughout: menu triggers, tabs, arrows, FAQ questions, and links are reachable in a logical order with visible focus, correct expanded and selected states, and Escape closes an open menu.
- No consent banner, form, video, canvas, iframe, external request, or tracking code exists anywhere in the file.
