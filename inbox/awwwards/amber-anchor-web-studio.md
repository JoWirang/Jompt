---
title: Amber Anchor Web Studio
sourceUrl: https://www.siteclub.co
siteType: Business & Services
author: tole
tags: website-membership, subscription-design, small-business, portfolio-grid, pricing
---

# Amber Anchor Web Studio

## Role

You are a front-end developer building a one-page marketing site, with a portfolio index as its final section, for Amber Anchor Web Studio, a fictional subscription website service based in the invented town of Alder Falls. The studio designs, builds, hosts, and maintains websites for small businesses for one monthly membership fee, and the page has to sell that single decision: a top bar, a hero beside three example site cards, a pain-point section, a solution introduction, three service pillars, a portfolio row, membership pricing with add-ons, six testimonials, a thirteen-question FAQ list, a three-person team, a philosophy block with a signature, a final call to action, a footer, and then the portfolio index with filter chips and nineteen project cards. Add nothing beyond this specification: no blog, no case-study pages, no booking calendar, no chat widget, no newsletter form, and no separate contact page.

## Goal

One self-contained page that feels like handing a heavy job to a calm, capable neighbour: a near-black charcoal ground, warm amber accents, large bold rounded headlines, and generous rounded cards that make a technical service feel friendly rather than intimidating. Every example site, portfolio thumbnail, testimonial portrait, and team photograph is a labelled placeholder panel, because no real imagery is embedded. Motion is restrained and honest: the one clearly measured interaction is a link underline colour shift on hover at 300 ms, and a short 100 ms opacity transition was recorded in rendered capture without its element being resolved. Section reveals, a sideways portfolio drift, and FAQ expansion were observed in earlier reading but carry no recorded duration, so those parts of the page rest in their final readable state. Load nothing external and play no audio.

## Rules

- Use only the fictional studio name, project names, people, places, and copy written in this prompt.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, placeholder fills, and star ratings. Tonal variety inside placeholder panels comes from those colours at partial opacity and from the label text.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for section reveals, for the portfolio drift, or for FAQ expansion, and never assign the unresolved 100 ms opacity transition to a named element it was not resolved to.
- Respect reduced-motion preferences: when reduced motion is requested, remove the link underline transition and show every section settled and sharp at once.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@amber-anchor.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: homepage design for a family bakery, warm photography and a large headline".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- The FAQ is a static list of questions. Do not build an accordion, because the expansion timing was not recorded.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Charcoal #222: the page ground and the deepest section fields.
- Warm grey #605e5e: secondary panels, muted body text on light cards, and quiet dividing lines; this was the most frequent measured colour in the source styles.
- Amber #fb0: the primary accent — call-to-action buttons, the wordmark highlight, star rows, and active filter chips.
- Deep amber #ffbc00: a second warm accent for hover states, price emphasis, and alternating placeholder panels.
- White #fff: headline text on the charcoal ground and the pricing card field.
- Cream #efebe4: warm off-white card fields and soft section bands that break up the dark ground.
- Mid grey #999999: secondary captions, footer text, and resting link underlines.

Placeholder panels for example sites and client work may alternate charcoal, warm grey, amber, deep amber, and cream fields at partial opacity so the grids read as varied website screenshots, but each panel's label must describe the imagined screenshot in words; do not paint detailed fake interfaces, browser chrome, or readable miniature copy inside them.

Typography by character only, never by name. Headlines are set in a bold, rounded, friendly sans-serif with tight leading, large enough to carry each section on their own. Body text is a smaller, clean, plain sans-serif with comfortable line height. Buttons and navigation labels use the same clean sans in a semibold weight. There is no serif and no monospace anywhere. Corners are generously rounded: example, portfolio, testimonial, and pricing cards use a radius of about twenty pixels, buttons and filter chips are fully rounded pills, and section bands themselves stay square so the dark ground reads as one continuous field.

## Header

A top bar spans the full width on the charcoal ground. At the left sits the wordmark "Amber Anchor" in bold rounded type, with the word "Anchor" or a small anchor-like dot picked out in amber. At the right sit three text controls in a row: "Our Work", which anchors to the portfolio index at the foot of the page; "Book a Call", a plain text link; and "Become a Member", which may sit inside an amber pill so the join action is the most visible thing in the bar. Links rest with a mid-grey underline and shift that underline toward a light colour on hover at the measured 300 ms ease-in-out timing. Nothing else stands in the header: no search, no social icons, no phone number, and no announcement strip above it.

## Hero

The hero opens with a large bold headline promising a professional website for the visitor's business without the usual burden of managing a web project — write it in that spirit, for example "A professional website, handled for you from start to finish." A short supporting paragraph explains that one membership covers design, build, hosting, and ongoing care, so the owner can stay focused on running the business. Beneath it sit two pill buttons side by side: a solid amber "Book a Call" and a quieter outlined or warm-grey "See Membership", the second anchoring down to the pricing section. Below or beside the copy stand three example site cards in a row, each a rounded placeholder panel labelled with an imagined client homepage: a family bakery with warm photography, a landscape gardener with green fields described in words, and a physiotherapy clinic with a calm booking panel. Under the cards runs a simple strip of the three pillar headings in bold type, separated by generous space: "Design That Earns Attention", "A Calm, Guided Process", and "Updates That Keep Improving". The hero cards were observed fading and sliding in on load, but no duration was recorded, so build them settled at full opacity.

## Pain point and solution

The next section names the problem in a bold heading: starting a website project should not feel like taking on a second occupation. A paragraph describes how quotes, timelines, revisions, logins, and technical decisions pile up when a busy owner manages a build alone, and how sites launched with good intentions quietly go stale. Directly after it, a solution introduction answers with its own heading about one decision taking the whole project off the visitor's plate, a paragraph explaining that membership brings a dedicated specialist who designs, builds, and keeps improving the site as the business grows, and a single amber "Book a Call" pill. Keep these two blocks as plain stacked text on the dark ground with generous spacing; no icons, no statistics row, and no comparison table.

## Three pillars

A pillars section repeats the three headings from the hero strip as a three-column row, each column with its heading in bold amber or white and a short paragraph beneath. "Design That Earns Attention" covers professional design paired with clear structure and messaging that supports the business's goals. "A Calm, Guided Process" covers a guided route from first conversation to launch that keeps the owner informed without burying them in meetings or technical choices. "Updates That Keep Improving" covers requesting changes whenever they are needed, from small edits and new photos to bigger improvements, so the site never freezes at launch day. The columns sit directly on the ground or on warm-grey cards; either way, keep the three columns equal and the text short.

## Portfolio row

A portfolio section follows, headed by a bold line about recent client sites built and maintained for members. Beneath it runs a single horizontal row of eight rounded placeholder panels, each labelled with a fictional client name and a one-line description of the imagined site:

1. "Hearthside Bakery" — family bakery homepage with warm photography.
2. "Northfield Landscapes" — gardener portfolio with large project images.
3. "Calm Water Physiotherapy" — clinic site with a simple booking panel.
4. "The Friday Table" — supper-club page with menus and dates.
5. "Harbourlight Rentals" — holiday-let listings with availability notes.
6. "Brightpath Tutoring" — tutoring service with subject cards.
7. "Fernwood Interiors" — interior studio gallery with project stories.
8. "Summit Gear Hire" — outdoor equipment rental catalogue.

The row was observed drifting sideways continuously while on screen, but its speed was not recorded, so build a static row that may scroll horizontally within itself on narrow screens; it must never widen the page. Panels carry no links and open nothing.

## Pricing

The pricing section is headed by a bold line about membership covering the whole website, with a short paragraph about adding a dedicated website specialist to the team for one monthly fee. The centrepiece is one large cream or white rounded card for the single membership plan. It names the plan "Amber Anchor Membership", shows the price large as "$480 /mo.", and lists what is included in plain bullets: a seven-page website; design, process, and ongoing updates included; a dedicated specialist who knows the business; domain and hosting covered; and future redesigns included as the business evolves. An amber "Become a Member" pill sits inside or directly beneath the card. Beside or below the card, an "Optional extras" list names add-on services in words — extra pages beyond the included seven, online course setup, e-commerce, on-site search optimisation, and business email setup — with a note that extras are priced per month, with smaller extras from $30/month and larger ones around $100/month; the exact price of each individual extra was not recorded, so do not attach a specific price to a specific extra. There is no second pricing tier, no annual toggle, and no comparison table.

## Testimonials

A testimonials section, headed by a bold line about what members say, holds six rounded cards in a grid. Each card shows a row of five amber stars, a short paraphrased quote, and a fictional name with a role or business. Use these six, in order:

1. "The site looks after itself and already brings in steady enquiries every month." — Marta Ellison, Hearthside Bakery.
2. "The finished site fits our brand perfectly and earns constant compliments." — June Calloway, Fernwood Interiors.
3. "After decades of wrestling with websites elsewhere, nothing compares with this team." — Albert Mensah, community hall trustee.
4. "From the first meeting to launch, they kept our success first." — Daniel Okafor, Brightpath Tutoring.
5. "The membership model changed how our organisation handles its website." — Priya Raman, valley conservation charity.
6. "Talented, kind, and the obvious choice for a small-business website." — Ellen Barnes, marketing consultant.

No portrait photographs; if a card needs a visual element, use a small initial disc in amber or warm grey. Cards rest settled; no carousel and no auto-rotation.

## FAQ

Under the heading "Questions, answered plainly", a static list of thirteen questions, each on its own line in larger white text with generous spacing, and no answers expanded beneath them:

1. How long until the first version of my site launches?
2. What do I need to supply before we begin?
3. How do I ask for changes to the site?
4. How does the unlimited request queue work?
5. How quickly are typical requests finished?
6. What is covered by the monthly membership?
7. Can the site grow beyond the included pages?
8. Who writes and organises the content?
9. What happens if I need e-commerce later?
10. Can I pause or cancel the membership?
11. Who owns the domain and the finished site?
12. How are redesigns handled over time?
13. How do we get started?

Expansion on click was observed but its timing was not recorded, so the questions stay a plain readable list; do not build an accordion and do not invent answers.

## Team and philosophy

A team section, headed by a bold line about meeting the people behind the website, shows three rounded placeholder portrait panels with a fictional name and role under each: "Rowan Hart — Head of Design", "Theo Lindqvist — Website Strategy", and "Paige Mercer — Client Experience". Each panel is labelled as a placeholder portrait described in words, for example "Placeholder: studio portrait, smiling designer against a warm grey backdrop". Below the team, a philosophy block carries a bold heading about a good website keeping on evolving, two short paragraphs arguing that a site should grow with the business rather than sit frozen after launch and that the studio exists so member sites keep improving instead of going stale, and a signature line naming Rowan Hart, Head of Design. No social links under the team members and no biography paragraphs.

## Final call to action and footer

A final call-to-action block closes the main page: a large bold heading inviting the visitor to start their site today, with the amber "Book a Call" pill and the quieter "Become a Member" pill side by side beneath it, mirroring the hero. The footer follows on a warm-grey or deeper charcoal field. It carries the "Amber Anchor" wordmark, a fictional address line "14 Millrace Lane, Suite 202, Alder Falls", the contact address hello@amber-anchor.example, and a copyright line with the year 2026. A row of quiet footer links follows: "Privacy", "Links", "Referrals", "Careers", and "Contact", each with the same measured underline hover as the header links and each pointing to an in-page anchor or a .example address. No social icons, no newsletter field, and no sitemap columns.

## Portfolio index

The page ends with the portfolio index as its own section, repeating the spirit of a separate work page inside the single file. It opens with the bold heading "Our Work" and one introductory line about a selection of recent website projects for clients in many industries. Beneath it sits a row of static filter chips — pill outlines labelled "All", "Design", and "Redesign", with "All" shown active in amber; the chips are labels only and filter nothing. Below, a grid of nineteen project cards, each a rounded placeholder panel with a fictional project name, a short category line, and a quiet "Read the Story" label that opens nothing:

1. "Hearthside Bakery" — family bakery website, new design.
2. "Northfield Landscapes" — gardener portfolio, redesign.
3. "Calm Water Physiotherapy" — clinic website with booking.
4. "The Friday Table" — supper-club page, new design.
5. "Harbourlight Rentals" — holiday-let listings, redesign.
6. "Brightpath Tutoring" — tutoring service website.
7. "Fernwood Interiors" — interior studio gallery, redesign.
8. "Summit Gear Hire" — equipment rental catalogue.
9. "Alder Falls Dental" — dental practice website.
10. "Paper Crane Stationery" — stationery shop, e-commerce add-on.
11. "Valley Conservation Trust" — charity website, redesign.
12. "Orchard Row Café" — café menus and opening hours.
13. "Keystone Accounting" — accounting firm website, redesign.
14. "Little Acorns Nursery" — nursery admissions pages.
15. "Copperline Brewing" — brewery taproom page, new design.
16. "Meridian Legal" — solicitors' practice website.
17. "Wildflower Weddings" — wedding planner gallery, redesign.
18. "Atlas Driving School" — lesson booking website.
19. "The Corner Bookshop" — bookshop events and staff picks.

A hover lift for loaded work-grid items was measured in the source stylesheet at 300 ms, but the loaded state and the hover itself were not separately observed, so cards rest plainly with no hover movement built.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. The desktop rendered capture at 1440 by 900 recorded three started transitions — two opacity transitions at 100 ms and one colour transition at 0 ms — but the page load timed out during capture, the elements behind those transitions could not be resolved, and no hover, scroll, or click targets were reached; the mobile capture at 390 by 844 recorded no started animations and also timed out on load. An approval card for the capture went unanswered, so no second capture was attempted. The honest consequence is that rendered evidence confirms only that short opacity transitions exist somewhere on load; everything else below rests on measured stylesheet values or stays unrecorded. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Hover | Text links in header, sections, and footer | Link underline colour shifts from mid grey toward a light colour; measured stylesheet value | 300 ms | ease-in-out |
| Load | Unresolved elements | Two opacity transitions recorded in desktop rendered capture; their elements could not be resolved, so build no named effect from them and keep all content settled | 100 ms | linear |
| Load | Unresolved element | One colour transition recorded at zero duration in desktop rendered capture; element unresolved, build nothing from it | 0 ms | linear |
| Load / scroll | Hero cards and page sections | Cards and sections were observed fading and sliding in on load and scroll in earlier reading; no duration recorded, so build them settled at full opacity | not recorded | not recorded |
| Continuous | Portfolio row | Row was observed drifting sideways while on screen; speed not recorded, so build a static row | not recorded | not recorded |
| Click | FAQ questions | Items were observed expanding on click; timing not recorded, so build a static question list with no accordion | not recorded | not recorded |
| Hover | Portfolio index cards | A stylesheet rule lifts loaded work-grid items about 5 px and fades them slightly, but the loaded state was absent from the served markup and the hover was not separately observed; build no hover movement | 300 ms | ease |
| Hover | Amber pill buttons | No button hover change was recorded; keep the resting appearance | not recorded | not recorded |
| Auto | Testimonials | No carousel, rotation, or looping animation recorded; all six cards rest in the grid | not recorded | not recorded |

## Responsive

Rendered capture reached a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, but both loads timed out, so narrow behaviour is only partly verified and must be described honestly rather than presented as measured. The source stylesheet carries width boundaries at 640 px, 768 px, and 1200 px, and the layout grid chiefly switches around 767 to 768 px. Build one wide layout with a conservative stacking fallback: below roughly 768 px the hero cards, pillar columns, testimonial grid, team panels, and portfolio grid collapse to a single column, the header keeps the wordmark left and its three controls right with comfortably tappable targets, headline sizes step down so nothing overflows, and the portfolio row scrolls horizontally within itself. The pricing card takes the full width on narrow screens with the extras list beneath it. Exact per-element behaviour at each boundary was not recorded; choose breakpoints that preserve the hierarchy, keep every control reachable by keyboard, and never rely on hover alone to reveal content.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, newsletter prompt, award badge, or chat widget anywhere.
- No real photography, video, audio, logos, or external media; labelled placeholder panels and text only.
- No FAQ accordion and no invented answers beneath the thirteen questions.
- No sideways portfolio drift, section reveal animation, or testimonial carousel built from unrecorded timings.
- No second pricing tier, annual toggle, comparison table, or specific price attached to a specific add-on extra.
- No blog, case-study pages, booking calendar, contact form, or separate contact page; the portfolio index is the final section of the single page.
- No social icons, search, announcement strip, statistics row, or client logo wall.
- No hover movement on portfolio index cards and no hover change invented for the amber pill buttons.
- No named effect built from the unresolved 100 ms opacity or 0 ms colour transitions.
- No real studio, client, person, or place names, and no real address or phone number.

## Build

One self-contained page with semantic landmarks: a header holding the wordmark and three controls, a main element holding the hero, pain-point and solution blocks, pillars, portfolio row, pricing, testimonials, FAQ list, team, philosophy, and final call to action in that order, the portfolio index as its own closing section, and a footer. Custom properties for the seven measured colours, the link underline transition at exactly 300 ms ease-in-out as the only built motion, and every other element resting in its final readable state. Placeholder panels carry text alternatives describing the imagined imagery, every control is keyboard reachable with a visible focus outline, filter chips and "Read the Story" labels are plain text rather than dead controls where they do nothing, and the page remains fully readable with scripting disabled because no content depends on a reveal, drift, or expansion to become visible.

## Verify

Check the finished page against this prompt: header with the "Amber Anchor" wordmark left and "Our Work", "Book a Call", and "Become a Member" right, link underlines shifting at 300 ms ease-in-out on hover; a hero headline about a professional website handled for the visitor, two pill buttons, three labelled example cards, and the three pillar headings as a strip; pain-point and solution blocks with a single call pill; three pillar columns with the specified headings and short paragraphs; a static portfolio row of the eight named fictional clients; one membership card at $480 /mo. with the five included bullets and an extras list noting $30/month and $100/month levels without pinning prices to individual extras; six testimonial cards with five amber stars each and the specified fictional names; thirteen FAQ questions as a static list with no accordion and no answers; three team panels and a philosophy block signed by Rowan Hart; a final call to action mirroring the hero buttons; a footer with the fictional Alder Falls address, hello@amber-anchor.example, the 2026 copyright line, and five quiet links; a portfolio index with "Our Work", three filter chips, and nineteen named project cards each carrying a category line and "Read the Story" label; only the seven measured hex values anywhere; no external media, no real names, no addresses other than .example; and reduced-motion mode showing everything settled with no underline transition.
