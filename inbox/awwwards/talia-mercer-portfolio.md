---
title: Talia Mercer — Product Designer
sourceUrl: https://aidils.com
siteType: Portfolio
author: tole
tags: portfolio, product-design, case-studies, logo-marquee, sticky-cards
---

# Talia Mercer — Product Designer

## Role

You are a front-end developer building a one-page portfolio for Talia Mercer, a fictional multidisciplinary product designer based in the invented coastal city of Port Sable. The page is one long scrolling document: a minimal fixed top bar with a green availability dot, a local-time readout, the city name, and a round "More" button; a hero with an enormous two-line name-and-role heading, a portrait panel, and an introduction; a Work Experience list of seven roles; five Featured Works case studies, each with Challenge, User Research Approach, and Result notes; a "Previously Worked With." client-logo marquee that scrolls continuously and pauses on hover or focus; a design-tool plugins section with three cards and an export feature; and a dark footer repeating the edition, local time, and city with social links. Add nothing beyond this specification: no services grid, no pricing, no testimonial carousel, no contact form, no newsletter block, and no second page.

## Goal

One self-contained page that feels like a senior designer's working archive rather than a sales pitch: a pale warm-grey ground, near-black text, dark navy project panels with bright blue and green accents, very large heavy condensed-feeling sans headings, plain readable body text, large rounded cards that stick and slide over one another as the visitor scrolls, and a calm, confident rhythm of reveals. Every photograph, screenshot, logo, and illustration is a labelled placeholder panel described in words, because no real media is embedded. Motion is exact where it was measured in rendered capture: the logo marquee loops at 45000 ms linear, section and card reveals fade and slide at 600 ms with staggered delays up to 1500 ms, one wide panel reveal runs 1200 ms, the hero heading settles at 600 ms, plugin cards scale on hover at 300 ms, and the mobile hero lines drift under scroll with roughly 478–535 ms transitions. Where a duration was not recorded — a loading percentage counter, the footer darkening, the clock tick — the element rests in its final readable state and no timing is invented. Load nothing external and play no audio.

## Rules

- Use only the fictional person, companies, projects, products, places, dates, figures, and copy written in this prompt. No real brand, employer, client, platform, or tool names anywhere.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Soft green, peach, purple, and light-blue tints inside mockup panels are described in words and mixed from the measured colours at partial opacity, or carried by the label text alone.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for a loading counter, the footer darkening, the clock tick, or a hover change on the "View Project" labels.
- Respect reduced-motion preferences: when reduced motion is requested, the marquee stands still as a static row, every reveal is settled and fully opaque at once, sticky overlap becomes plain document order, and the mobile hero drift does not run.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@talia-mercer.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: portrait of the designer against a pale studio wall".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- The page has no form, no search box, and no inputs. The only controls are the "More" button, the "View Project" labels, and the footer social links.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Off-white #fcfcfc: the page ground and the fixed top bar field.
- White #fff: card fields, mockup panels, plugin cards, and text on dark panels.
- Near-black #0a0a0a: primary text on the pale ground.
- Dark navy #1a2433: the hero heading, dark project panels, and the footer field.
- Pale blue #d5e0f2: quiet panel fills, mockup washes, and placeholder fields.
- Bright blue #1c68db: links, active accents, and the brightest project-panel highlights.
- Green #14c069: the availability status dot and small positive accents.

Secondary text is dark navy at partial opacity rather than a separate grey hex. Soft peach, purple, mint, and sky tints that appear inside the embedded interface mockups are photographic or illustrative colour: describe them in words on the placeholder labels and mix them from the seven measured colours at partial opacity so the panels still read as distinct washes. Do not introduce peach, purple, or additional blue hex values to paint them.

Typography by character only, never by name. One grotesque sans family in several weights carries everything: headings and body alike, with no serif and no script anywhere. The hero heading is the largest type on the page — very large, heavy, tight-tracked, and condensed in feel, set over two lines at roughly 100–150 px on desktop and clamping between about 70 px and 120 px on narrow screens. Section headings are mid-sized and bold; project titles are large and heavy; body text is small and plain at about 14–16 px with calm line height; labels such as "VERSION", "LOCAL TIME", and "CITY" are small, bold, and uppercase with open tracking. Corners are generous: project and plugin cards round at about 24–32 px, mockup panels at about 16–20 px, buttons are fully rounded pills, and the status dot is a perfect circle.

## Top bar

A minimal bar is fixed across the top of the page on the off-white ground. At the left sits a small green circular status dot — the availability indicator, shown as a dot only with no accompanying text — followed by a local-time readout and the city name "Port Sable". At the right sits a fixed round "More" button, about 48 px across, carrying the accessible label "More". The exact menu behind that button was not recorded, so activating it opens a small plain panel of in-page anchor links — Work Experience, Featured Works, Plugins, Contact — appearing with no invented timing, closing on Escape or on choosing a link, and returning focus to the button. On narrow screens the time and city drop away, leaving the button alone; in the captured mobile layout that button rests fixed near the bottom-right corner instead of the top. The clock value itself may be rendered as a static stand-in such as "11:42" with the city beside it; its ticking interval was not recorded, so claim no tick timing. Nothing else stands in the bar: no logo lockup, no navigation row, no social icons, no search.

## Hero

Below the top bar, the hero pairs an enormous two-line heading with a portrait panel. The first line reads "Talia's" and the second "Product Designer", both in dark navy, heavy and tight, the words breaking cleanly at the line boundary. Beside or overlapping the heading sits a tall portrait placeholder panel labelled "Placeholder: portrait of the designer against a pale studio wall", with softly rounded corners. Under or beside the heading, an introduction paragraph in plain body text reads, in substance: for more than eleven years the designer has worked across several disciplines; the work pairs strong visuals with interfaces that are easy to use, so an idea becomes a product people genuinely enjoy; and a rough concept can be shaped into something real and useful. Keep that meaning in fresh wording close to this summary; do not add client counts, awards, or a call-to-action button, because none stands in the hero. The heading and portrait settle in at the measured 600 ms ease timing on load; there is no loading percentage counter in this build, because its timing was not recorded — the hero simply appears.

## Work Experience

A section headed "Work Experience" opens with a short introduction line to the effect of: a look back at the teams and studios where the designer has worked. Below it, seven entries follow in order, each giving a company name and role, a date range and location, a one-line description of the company, and a longer paragraph. A small placeholder panel labelled with the company name accompanies each entry. The seven entries, all fictional:

1. **Northhaven Mutual — Senior Manager, 2020–Present, Port Sable.** A mutual insurer selling cover designed to simplify life for policyholders. The designer headed the move away from paper-based processes toward digital ones, and together with designers and engineers put together a stronger shared component library for the apps and the website; she also ran a small team that made paying premiums and agent transactions smoother.
2. **Loopwire Messenger — Lead UI/UX Designer, 2018–2020, Port Sable.** After the messaging app was acquired it became part of a larger media group. The designer created its Discover area, bringing in outside services for shopping and jobs, and coached the partner teams so their screens matched the messenger's look.
3. **Fernline Trust — Digital Consultant, 2017–2020, Port Sable.** A conservation programme protecting forests and wetlands. The designer made its online home — a site that is solid, easy to navigate, and open to everyone — where people can follow programme news, fed by gathered field data turned into useful findings.
4. **Hart & Vale Studio — UI/UX Designer, 2018–2019, Calder Bay.** The designer shaped visual direction for varied clients — a parcel-tracking startup, a vitamin subscription brand, and a youth football academy — sketching layouts, mocking up screens, and preparing campaign artwork, always on schedule and matched to what each client asked for.
5. **Wanderlens — Senior UI/UX Designer, 2017–2018, Port Sable.** A platform pairing holidaymakers with local photographers in cities around the world. The designer came on board when the team took product work in-house: reviewed every screen and flow, then rebuilt the experience from scratch — the public site, the dashboards used by sales staff and photographers, and the apps on both phone platforms.
6. **Streamfield — Senior UI/UX Designer, 2016–2017, Port Sable.** The designer switched from digital creative work into product design. The first job was the phone app for one platform, then the other, bringing the two into line so they behaved the same way; afterwards she built the television app as well.
7. **Brightline Agency — Freelance, 2013–2014, Port Sable.** Freelance work for a handful of advertising agencies on web builds and live-event digital work for big household names in drinks, snacks, and motoring.

Entries reveal on scroll at the measured 600 ms timing with staggered delays; they do not expand, filter, or link anywhere.

## Featured Works

Five project cards follow, each a large rounded panel — several on the dark navy field with bright blue accents — carrying a project title, three headed notes in order ("Challenge", "User Research Approach", "Result"), placeholder panels for the project imagery, and, on four of the five, a pill label reading "View Project". The in-car assistant card carries no "View Project" label. The labels are inert in-page anchors; no case-study page stands behind any card, and no hover change was recorded for the labels, so they keep their resting appearance under the pointer. As the visitor scrolls, the hero and the work cards overlap, stick, and slide over one another — sticky positioning with no duration of its own — so each card briefly holds while the next travels over it. The five projects, all fictional:

### Lumen Grid Design System

Challenge: one company can own several products that look nothing alike; the task was to give them a shared visual backbone that still lets each brand keep its own character, without starting every screen and style over again. User Research Approach: to a user, two products from the same company should feel like siblings, not strangers, so the aim was a shared set of patterns and flows — Product A and Product B behaving the same way — with a steady visual thread across brands so people recognise them and find them easy to use. Result: a system of adjustable tokens covering colour, shape, and size; with one click a designer can swap a whole brand identity, keep the same screens and flows, and still let each brand speak in its own colours and type, put into practice with organised variables plus a bespoke generator so anyone on the design team can pick it up.

This card also carries embedded interface mockups built as small static panels rather than images. Build three: a flight-booking panel with a traveller profile card for "Rowan Ellis, UI/UX Designer" and a "Follow" pill, one-way and return tabs, a search from Port Sable to Coral Bay with fictional dates "Apr 12, 2027" and "Jun 03, 2027", passengers "3 Adults, 1 Child", and a "Search Flights" button; a settings panel for an account named "Mira Solace" at mira.solace@example with plain menu rows for a professional plan, activity, integrations, settings, adding an account, and logging out; and a dashboard panel naming a premium plan "Aurora Plus Premium", a short scrambled placeholder paragraph, an event card for the "Coral Bay Experimental Dance Festival" on "24 Feb" with a share count of "2.1k" and a "Share" label, and three identical scheduled-event toasts reading "Saturday, November 14, 2026 at 9:00 AM", each with an "Undo" label. The mockup panels use the pale blue, soft green, and peach washes described in words in the palette section. A "View Project" label stands on this card.

### Wayfare In-Car Assistant

Challenge: three hard parts — a brief with no fixed shape, car screens that come in many sizes, and navigation that had to stay dead simple. User Research Approach: touching the screen should be rare; everything had to be plain at a glance and usable while driving, with nothing new to learn. Result: an interface you can see clearly and talk to; a quiet cue tells you the assistant is listening — speak a greeting or press the assistant control and it starts; spoken requests handle directions, places to eat, music, and news while your eyes stay on the road; and each launch can be shaped to the driver — the look, the name it uses, and the preferences saved. Placeholder panels show the dashboard display in dark navy with a bright listening cue. This card carries no "View Project" label.

### Northhaven Member App

Challenge: the old app was tangled and hard to follow, so it needed a full rebuild; there was no user data to work from, no portraits of typical users, no record of how people behaved, and the back-end could only do so much; the aim was to give long-time users something fresh and better without breaking the habits they already had. User Research Approach: the designer spoke with the sales team about what kept going wrong for customers, read what people said on social channels and in store reviews to spot the sore points, then redrew the flows and wireframes and tested each new version with real users, round after round. Result: the new screens look current and work far better, even though the back-end still set the boundaries; once it went live, the team heard much clearer feedback from users and could finally describe who those users really were, and long-time members were eased onto the new way of doing things step by step. A "View Project" label stands on this card.

### Wanderlens Booking Platform

Challenge: the platform was already live — a public site plus a dashboard where photographers handle bookings from clients all over the world; every flow had to be checked for snags and the whole look and feel rebuilt on every surface, starting with the web and then moving to the apps on both phone platforms. User Research Approach: the work centred on a better experience for the people using it, not on what was already there. Result: the rebuilt experience guides people more naturally, with clearer paths and a fresh, current look that still feels like the same brand; it works the same way on every device, and the groundwork is laid for apps that can grow on both phone platforms. A "View Project" label stands on this card.

### Skylark Travel Search

Challenge: the first version was a flight-booking product built on a short brief; the designer worked side by side with the back-end team to learn what their services could do and where the limits lay. User Research Approach: the market was crowded with booking sites and agents, so the job was to find where this product could stand out; the designer studied rivals and watched how people actually choose and book — on a computer or on a phone — and shaped the paths around that. Result: a tidy booking tool that puts finding the right flight first; prices sit side by side for easy comparison, deals and offers have their own clear spots inside search, and the whole trip from search to booking runs smoothly even though the first brief asked for very little. A "View Project" label stands on this card.

## Previously Worked With.

A section headed "Previously Worked With." — full stop included — stands above a single row of client-logo placeholder panels, each labelled "Placeholder: client logo" with no invented client names, because the actual logos were not recorded. The row scrolls sideways continuously as a seamless loop at the measured 45000 ms linear timing, the track translating from its start to one full copy-width so the loop never jumps, and it pauses while hovered or while focus is inside it. Duplicate the row content once for the seamless wrap and hide the duplicate from assistive technology. Under reduced motion the row stands still and may be scrolled manually within itself; it never widens the page.

## Design-Tool Plugins

A section headed "Design-Tool Plugins" introduces the designer's add-ons for a design tool, with an introduction headed "Raise Your Design Practice with Lumen Grid." and a paragraph in substance: work quicker, keep everything in step, and grow a design system without strain; these add-ons give designers a smoother way to build interfaces they can trust. Three white plugin cards follow, each with a placeholder illustration panel, a title, and a short line; the cards scale slightly on hover and focus at the measured 300 ms timing, the exact scale factor not recorded, so keep the change barely perceptible. The cards:

1. **Type Scale Builder** — "Your type ramp, automated." Style and variable links happen in one action.
2. **Colour Ramp Studio** — a colour algorithm built for real design systems rather than a compromise, generating shades and tints with assisted optimisation.
3. **Palette Link Manager** — "Edit. Regenerate. Stay connected." Links stay connected without manual re-linking work.

Below or beside the cards, a fourth feature block headed "Export variables to code" carries the line "Every platform speaks a different language." and a sentence in substance: the add-on converts design variables for each platform. The plugin cards are inert anchors to .example addresses; no marketplace page, price, rating, or install button stands on them.

## Footer

A dark navy footer closes the page. It carries three labelled facts in a row or stacked: "VERSION" over "2026 © Edition", "LOCAL TIME" over the same static time stand-in used in the top bar, and "CITY" over "Port Sable". Beneath or beside them stand five social links with generic labels — Professional profile, Portfolio network, Writing journal, Design community, Photo feed — each pointing to an .example address, plus the email address hello@talia-mercer.example and a "Home" link returning to the top of the page. The footer rests at its final dark state; a darkening on scroll into view was observed in the reference but its timing was not recorded, so build no timed darkening. No footer columns, sitemap, legal line beyond the edition, or back-to-top button appears.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. The desktop rendered capture at 1440 by 900 recorded 379 started animations on a page 9365 px tall, and the mobile capture at 390 by 844 recorded 256 started animations on a page 14352 px tall, with no errors in either. The headline findings give this page a clear motion signature the older static reading could not: the client-logo marquee genuinely loops at 45000 ms linear and pauses on hover and focus; reveals across the hero, work entries, project cards, and plugin cards fade and slide at 600 ms under a strong ease-out curve with delays staggered through 0, 300, 600, 900, 1000, 1200, and 1500 ms; one wide panel reveal runs a slower 1200 ms; the hero heading settles at 600 ms ease; plugin cards scale at 300 ms; and on mobile the two hero lines and a blurred panel drift under scroll with transitions of about 478, 479, and 535 ms. Many further started events were fractional-duration restarts of those same 600 ms transitions, interrupted and retriggered as the capture scrolled up and down; they are not separate effects and must not be built as such. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Continuous | Client-logo marquee row | Row translates sideways one full copy-width and loops seamlessly, indefinitely | 45000 ms | linear |
| Hover / focus within | Client-logo marquee row | Scrolling pauses while hovered or while focus is inside, then resumes | not recorded | not recorded |
| Load | Hero heading lines and portrait panel | Heading and portrait fade and settle into place; a large hero panel variant carries a 500 ms delay | 600 ms | ease |
| Scroll into view | Work entries, project cards, plugin cards, section panels | Fade and slide-in reveal, delays staggered per element through 0 / 300 / 600 / 900 / 1000 / 1200 / 1500 ms | 600 ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Scroll into view | One wide project panel | Slower fade and slide-in reveal | 1200 ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Hover / focus | Plugin cards | Card scales slightly; exact factor not recorded, keep it barely perceptible | 300 ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Scroll (mobile) | Hero heading lines | Lines drift under scroll, transition retriggered at each scroll step | 478–479 ms | cubic-bezier(0.2, 0.7, 0.3, 1) |
| Scroll (mobile) | Blurred hero panel | Panel drifts under scroll alongside the heading lines | 535 ms | cubic-bezier(0.2, 0.7, 0.3, 1) |
| Scroll | Hero and featured-work cards | Cards stick, overlap, and slide over one another; sticky positioning carries no duration | not recorded | not recorded |
| Load | Loading percentage counter | Observed in the reference, no timing recorded; build no counter, hero appears directly | not recorded | not recorded |
| Scroll into view | Footer | Darkening observed in the reference, no timing recorded; footer rests at its final dark state | not recorded | not recorded |
| Continuous | Local-time readout | Ticking observed in the reference, interval not recorded; static stand-in is acceptable | not recorded | not recorded |
| Click | "More" button panel | Panel appears and disappears plainly; exact menu and timing not recorded | not recorded | not recorded |
| Hover | "View Project" labels | No hover change recorded; keep the resting appearance | not recorded | not recorded |
| Hover | "More" button | No visible hover change recorded; keep the resting appearance | not recorded | not recorded |

## Responsive

Both a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844 were rendered and measured; the page is long at both sizes, roughly 9365 px tall on desktop and 14352 px on mobile, and the content is identical in each. The reference layout was authored in three breakpoint copies at about 375, 800, and 1280 px wide; choose conservative breakpoints near those widths that preserve the hierarchy, and do not present any other breakpoint as measured. On wide screens the hero heading runs at its largest sizes with the portrait panel beside it, work entries and project cards use their full width with generous side margins, and the footer facts sit in a row. On narrow screens the hero heading clamps between about 70 px and 120 px and centres, the portrait stacks with the heading, the top bar drops its time and city leaving the round "More" button fixed near the bottom-right, cards stack in a single column with their sticky overlap preserved where it does not trap content, the mockup panels stack inside the first project card, the marquee keeps looping within its own overflow, plugin cards stack, and the footer facts stack. Nothing may scroll horizontally except the marquee track inside its clipped container, every control stays reachable by keyboard with a visible focus outline, and the marquee pause and plugin-card scale respond to focus as well as hover.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, newsletter prompt, award badge, or chat widget anywhere.
- No real photography, screenshots, logos, video, audio, or external media; labelled placeholder panels and text only.
- No loading percentage counter, splash screen, or intro gate; the hero appears directly.
- No contact form, search box, input, accordion, carousel, or dropdown beyond the plain "More" anchor panel.
- No case-study pages behind the project cards, and no "View Project" label on the in-car assistant card.
- No invented client names in the logo marquee; its panels stay unnamed placeholders.
- No prices, ratings, install buttons, or marketplace links on the plugin cards.
- No second page; every link is an in-page anchor or an .example address.
- No timed footer darkening, clock tick, or hover effect invented where the table says not recorded.
- No services grid, pricing table, testimonial block, team page, or news section.

## Build

One self-contained page with semantic landmarks: a fixed header for the top bar, a main element holding the hero, Work Experience, Featured Works with one article per project, the marquee section, and the plugins section, and a footer. Custom properties for the seven measured colours; transform and opacity for all animation; the measured durations, delays, and easings from the motion table applied exactly. Reveals start from a faded, slightly offset state and settle once when scrolled into view, with the staggered delays assigned per element so groups cascade rather than arriving together; content must remain fully readable with scripting disabled, so the settled state is the default and any hidden initial state is applied only when scripting can also reveal it. Project cards use sticky positioning so each holds while the next slides over it, without trapping keyboard focus or covering the fixed bar. The marquee track holds two copies of the logo row, translates one copy-width over 45000 ms linear infinitely, pauses on hover and focus-within, and hides its duplicate from assistive technology. The "More" button toggles its anchor panel plainly, closes on Escape, and returns focus to itself. Every placeholder panel carries a text alternative, heading order is logical from the hero heading down, and reduced-motion mode stills the marquee, settles every reveal, removes the sticky overlap and mobile drift, and shows the page complete at once.

## Verify

Check the finished page against this prompt: a fixed top bar with a green status dot, time readout, "Port Sable", and a round 48 px "More" button that opens a plain anchor panel, the button resting near the bottom-right on narrow screens; a hero with "Talia's" over "Product Designer" at very large heavy sizes, a labelled portrait placeholder, and the eleven-years introduction, settling at 600 ms ease with no loading counter; seven Work Experience entries in the specified order with their fictional companies, roles, dates, and paragraphs, revealing at 600 ms with staggered delays; five Featured Works cards each with Challenge, User Research Approach, and Result notes in the specified order, "View Project" labels on all but the in-car assistant card, the three embedded mockup panels inside the first card with their fictional traveller, account, event, and toast details, and sticky overlap as cards slide over one another; a "Previously Worked With." marquee of unnamed logo placeholders looping at 45000 ms linear and pausing on hover and focus; a plugins section with the three named cards scaling at 300 ms on hover and focus plus the export-variables feature; a dark footer with VERSION 2026 © Edition, LOCAL TIME, CITY Port Sable, five generic social links, the .example email address, and a Home link, resting dark with no timed darkening; only the seven measured hex values anywhere, with mockup tints carried by words and partial-opacity mixes; no external media, no real person, company, platform, or place names, and no addresses other than .example; the page long and single-column-stacking at 390 by 844 with the hero heading clamping near 70–120 px, and full-width at 1440 by 900; and reduced-motion mode showing everything settled with a still marquee and no drift or overlap.
