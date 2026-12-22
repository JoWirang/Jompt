---
title: Sorrelbyte Studio — Research-Led Digital Design
sourceUrl: https://dashdigital.studio/
siteType: Agency & Studio
author: agot
tags: digital studio, editorial type, work grid, client accordion, awards
---
# Sorrelbyte Studio — Research-Led Digital Design

## Role
You are a senior front-end engineer and motion designer building a long editorial studio homepage. You care about exact timing values, exact colours, viewport-relative type, and honest fallbacks. You build with semantic HTML, modern CSS, and a small amount of JavaScript. You do not invent extra pages or extra sections beyond this specification.

## Goal
Build the homepage of Sorrelbyte Studio, a fictional international digital design studio. The page opens with a brief preloader, then a fixed 56px navigation bar, a huge uppercase headline with an italic serif counter-voice, a full-width hero film, a featured-work grid of four projects, an about block with a showreel, featured-client cards, an expandable client list of twelve, an image slider, awards, latest articles, and a full-viewport footer that points to the next page. The visual language is warm paper, near-black ink, stone beige, hairline rules, and slow masked rises: almost everything enters by sliding up inside an overflow-hidden mask over 1500ms.

## Rules
- Use only the fictional brand, fictional client names, fictional project names, and fictional copy given here. Never use a real studio name, a real client, a real person, a real place, or a real award body.
- Every image and film is a labelled placeholder. Write the placeholder label into the markup as visible text or an accessible name, for example "Placeholder film: showreel, studio process montage". Do not hotlink stock media and do not reproduce any real photograph or film.
- No currency symbols and no currency codes anywhere. If a value ever needs an amount, write the amount in words.
- Contact details use the reserved example domain and never end a sentence, for example hello@sorrelbyte.example inside a link whose sentence continues after it. No real telephone numbers; if a number is needed, write it as words or omit it.
- Motion values are given in milliseconds with named easings and per-element delays. Implement them as written; the long delays are the design, not a bug.
- Honesty note for the builder: this specification was assembled from rendered-motion capture plus source inspection, with no live interactive browsing session. States that could not be triggered during capture are labelled "untriggered" in the motion table. Build those states from the measured values given.
- Respect reduced-motion preferences everywhere, as specified per row in the motion table, even where the reference design itself is silent.
- The page must remain readable with JavaScript disabled: no headline word, card, or accordion row may stay hidden or clipped without script.

# Replica Specification

## §1 Palette and type
Palette, exact values:
- Ink, primary text and dark surfaces: #2a2a2a.
- Paper, primary background and light text on dark: #fafafa.
- Stone beige, secondary surfaces, button under-layer, cream navigation state: #ccc4b9.
- Near-black, deepest surface and active pill: #0f0f0f.
- Pale grey, light text on dark buttons: #f0f0f0.
- Mid grey, muted text: #949494.
- Preloader ground, warm grey: #bcbcb4.
- Dark grey, borders and deep panels: #161616.
- Hairline grey: #d6d6d6, and a slightly deeper hairline #cecece for the view toggle border.
- Soft grey text: #a4a4a4. Progress track accent: #a8acaa. Muted green-grey, sparing accent: #65756b. Deep grey: #3c3c3c and #757575 for quiet labels.

Type:
- Primary family: a grotesque sans with tight spacing, Arial and generic sans-serif fallbacks. Body weight 400, line height 1, geometric-precision text rendering, antialiased.
- Secondary family: an editorial serif used only for italic counter-words inside headings, generic serif fallback. Italic words are set smaller than their sans neighbours, roughly three quarters of the sans size.
- All display text is uppercase, weight 400, letter spacing -0.03em with a matching -0.03em left margin so the first glyph aligns optically; small text uses -0.02em.
- Size scale, viewport-relative on desktop: extra-large 7vw with italic at 5.44vw, line height 0.8; large 4.8vw, italic 3.8vw, line height 0.8; medium-large 3.8vw, line height 0.85; medium 2.78vw, italic 2.18vw; small 1.48vw, line height 0.9; extra-small 14px; extra-extra-small 12px. At a 390px phone the main headline rendered at 42.9px.
- Page margin is 2vw on each side. Grid column gap is 2vw everywhere. Navigation height is 56px and content top padding is 55px.
- Scrollbar hidden on the root element; overscroll behaviour none.

## §2 Preloader
A fixed overlay, inset 0, z-index 999, background #bcbcb4, flex centred, clip-path inset(0 0 0 0). Centre row: the wordmark at 22px with letter spacing -0.4px inside a 106px by 25px box, a progress track 64px wide and 1px tall with 2px top margin and 12px side margins, background #2a2a2a, holding a 1px fill in #a8acaa, and a percentage readout 44px wide, 16px tall, 16px type, overflow hidden. When loading completes the overlay clips away upward to inset(0 0 100 percent 0) over 750ms. The preloader must never trap the page: if scripting fails, it is absent, and a hard timeout removes it regardless of asset state.

## §3 Fixed navigation and menu
The navigation bar is fixed, top 0, height 56px, padding 0 2vw, z-index 5, colour #2a2a2a, with three colour states: ink on paper, paper #fafafa over dark sections, and stone #ccc4b9 over mid-tone sections; link underlines follow the current colour. Inside, a four-column grid, gap 2vw, areas for logo, tagline, menu links, and actions. The logo is 16px, line height 1, letter spacing -0.03em, inside an overflow-hidden wrap with 4px vertical padding; a small separator element beside it starts at width 0 with 4px side margins and expands when the full name reveals, the name itself starting at translateY(120 percent) inside its mask. Desktop link labels are 14px uppercase with a 1px underline that scales from 0 to 1, origin flipping from bottom right at rest to bottom left on hover, over 300ms. The menu button label sits in a 14px tall overflow-hidden wrap; the word itself starts at translateY(120 percent) and the open state shifts it to translateY(-100 percent) to reveal the close word. Opening the menu reveals a full overlay with large links, two feature panels described in section 4, and contact actions. The bar hides by translating up 370px when scrolling down through certain sections and returns on scroll up, over 1000ms. Mobile navigation replaces the link row with the menu button; labels use the desktop-only rise variant so they do not animate on small screens.

## §4 Menu feature panels
Inside the open menu, two editorial panels. First panel heading: "Studio Notes", with the sentence "A hub for fresh perspectives on creating impactful user experiences and digital strategies." and an Explore pill button. Second panel heading split over three lines: "Behind", "The", "Design", with the sentence "Interview-style conversations with founders, creatives, and artists, uncovering their paths and behind-the-scenes perspectives." and an Explore pill button. Each panel carries a labelled placeholder image. These panels are part of the menu overlay only; they do not appear in the page flow. Their exact open and close choreography was not triggered during capture and is labelled untriggered in the motion table.

## §5 Hero
Top padding from the navigation, then an intro grid: padding 6vw top, 4vw bottom, eight columns, gap 2vw, areas placing the headline across the full width, a two-line sub-heading in columns one and two, and a description in columns five to seven. The sub-heading lines read "Made to engage" and "Built to belong", each inside its own overflow-hidden mask, 14px uppercase. The headline is extra-large uppercase with italic serif counter-words, split into per-word masked spans: "A digital design studio driven by research and strategy", with "digital", "driven", and "strategy" as the italic words, width 86 percent for the shorter measure variant. The description block holds a small heading at 95 percent width, margin bottom 1vw: "We reimagine how people connect with brands, through research, strategy, design, and development." Below the intro, a large film area 45vw tall, overflow hidden, inner width 96 percent centred, holding a muted looping placeholder film with a centred loading progress hairline while it buffers. Hero words rise with delays beginning around 750ms and stepping by 50ms per word into the 2200ms range, as measured in capture.

## §6 Featured work
Section header grid: four columns, gap 2vw, title in column one, filter in column three, view toggle in column four, margin bottom 0.4vw. Title "Featured Work" at medium-large size, margin top -0.3vw, with a small count beside it, margin top 0.3vw, margin left 0.8vw, colour #2a2a2a. The view toggle is a pill with 4px padding, 1px solid #cecece border, radius 10vw, options padded 8px vertical and 18px horizontal, and a sliding near-black #0f0f0f thumb behind the active option, height calc(100 percent minus 8px), radius 10vw. The work grid holds four project blocks. Each block: padding 1vw sides, 1vw top, 0 bottom; a visual wrap width 100 percent, height 34vw, overflow hidden, flex centred; a still placeholder image filling the wrap; a muted placeholder film layered absolute inset 0 at opacity 0 that fades to opacity 1 on hover over 100ms linear, with a contained variant at 80 percent width for portrait work; an info wrap margin 1.2vw top, 3vw bottom; an info row space-between; a tag list flex wrap with small uppercase tags that rise in with staggered delays; the project name at large size in a masked wrap; and a hairline border under the block that fills width from 0 to 100 percent over 1000ms. A vertical hairline between columns fills height from 0 to 100 percent over 6000ms. The four fictional projects, in order, with tags:
1. Field Notes in Stone — Brand Identity, Creative Direction, Strategy, Concept Design.
2. Kestrel Plains Lodge — Digital Design, Web Development.
3. Harborline Gallery — Creative Direction, Digital Design, Web Development.
4. Frameforge — Web Development, Digital Design, Brand Identity.
Anchor offsets inside blocks sit at top -58px so in-page links clear the fixed bar.

## §7 About and showreel
An about block: eyebrow "About", then a medium heading "An international digital design studio reimagining how people connect with brands." and a paragraph: "We are a small team of curious humans who create work we are proud of, for people and brands we believe in. Collaboration sits at the heart of every project: we identify the skills required, then bring the best people together to create something extraordinary." A pill button reads "Get to know us". Beside or below it, a showreel film area with a "Play reel" label in uppercase and a muted looping placeholder film; the full-screen player state was not triggered during capture and is labelled untriggered. The reel film carries a loading progress hairline identical to the hero film treatment.

## §8 Featured clients
Section margin 4vw top, 8vw bottom. Header margin left 2vw: eyebrow "Featured Clients". A horizontal card slider, viewport padding 0 2vw, slides 22.5vw wide with 2vw right margin, flex column, stretch. Each card: a logo placeholder wrap 64 percent wide, margin bottom 1vw; a paragraph margin bottom 2vw; and a pill button. Four fictional featured clients:
1. Northwind Athletics — "A new design system and a full overhaul of the digital experience, combining robust user experience with seamless purchasing journeys." Button: "Read the story".
2. Rolling Stock Tyres — "A refresh of the primary digital properties with a focus on commerce for tyres, wheels, and batteries bought online." Button: "Read the story".
3. Alto Motors — "A best-in-class commerce experience underpinned by an in-depth research study into user experience principles." Button: "Explore the work".
4. Stonefield Cement — "An elevated digital experience reflecting an innovative, performance-oriented brand, with a seamless journey from first visit to order." Button: "Explore the work".
The slider is draggable with grab and grabbing cursors, wheel-drag supported, arrows on mobile only, disabled arrows at opacity 0.2.

## §9 Client accordion
Below the cards, a list with margin 2vw, headed "Brands we have worked with". Twelve rows. Each row head: client name at small size in a masked wrap, a tag line of disciplines in grey, and a More or Less toggle at the right, the two words swapping with the expanded state. Each row body is an accordion inner, overflow hidden, height and opacity transitioning over 600ms, holding one paragraph. Under each row, a 1px line mask: a light line #d6d6d6 with a dark line #2a2a2a translated 100 percent across, sliding to 0 when the row is open. The twelve fictional rows, name, disciplines, and one-line summary:
1. Harrowgate Stores — Research, Strategy — "Primary and secondary research plus user testing inside a sprint framework, resulting in a tested, validated saving journey."
2. Solecare Lab — Design — "A simple, clean, frictionless online experience for shoe care products, built around the service attributes customers value."
3. Brightline Group — Research, Strategy, Design, Development — "Ongoing design, development, and optimisation for hospitality and education brands since two thousand eighteen."
4. Lumen and Lark — Design — "Redesigns of four household brand websites, from wireframes to high-fidelity delivery."
5. Savanna Stays — Research, Strategy, Design, Development — "Brand identity and digital presence promoting travel and tourism across a continent."
6. Mailshield — Strategy, Design, Development — "A clean yet striking experience explaining protection against impersonation and phishing."
7. Breathwork Co — Research, Strategy, Design, Development — "Identity and an app promoting meditative breath work, rooted in the concept of stillness."
8. Fairway Journeys — Design, Development — "A slick, simple presence appealing to a young, jet-setting audience."
9. Ledgerly — Research, Strategy, Design, Development — "A reinvigorated platform improving brand consistency and trust in financial decisions."
10. Canvas Post — Research, Design — "A rebrand from a print factory feel to a premium, intelligent online brand."
11. Mira Solace Studio — Design, Development — "Identity and site for a fashion consulting and styling practice."
12. And Tomorrow Films — Strategy, Design, Development — "A repositioned production agency focused on sport, refreshed for a new chapter."
Only one row needs to be open at a time; toggling is labelled untriggered for exact choreography beyond the measured 600ms inner transition.

## §10 Image slider, awards, and latest articles
Image slider: section margin top 8vw, viewport height 24vw, padding 0 2vw, overflow hidden, container flex with margin left -2vw, slides height 100 percent, width auto, margin right 2vw, first slide padding left 2vw, images height 100 percent, width auto, object-fit cover. Seven labelled placeholder slides of studio life and work in progress. On mobile the viewport becomes 44vw tall with 4vw padding and margins.
Awards: section margin 2vw sides, eyebrow "Awards and Recognitions", paragraph "Our passion for technology drives us to excel in research, strategy, branding, interface design, and development. While we do not chase awards, recognition is always welcome." Four award groups with counts written as numerals and words, using fictional bodies: "The Interface Annual — one studio of the year nomination, two commerce of the year nominations, one site of the month, thirteen sites of the day, twelve developer awards, twenty-one honourable mentions." "The Motion Index — ten features of the day." "The Craft Awards — one website of the year nomination, one website of the month, eleven websites of the day, fifteen innovation, fifteen interface, fifteen user experience honours." "The Web Honours — one nomination."
Latest articles: eyebrow "Latest news", a "View all" pill button, and two article cards. Each card: a placeholder image that fades and rotates in, a details row with the word Article, a bullet, and a date, then a large split-word title. Article one, dated the third of February: "Why strong brand identity matters in web design". Article two, dated the third of March: "The benefits of aligning your team with your business objectives". Card image delay steps by 100ms per index from a 1100ms base; details rows delay from 1450ms stepping 50ms.

## §11 Footer
A full-viewport footer, height 100vh, overflow hidden, background #fafafa, colour #2a2a2a. Top row height 56px with a four-column grid: logo, then menu links in columns three and four, space-between. Inner height calc(100vh minus 4vw), flex column justify centre. A next-page block: small label "Next page", the word "Work" at extra-large size, and a count with margin top 0.45vw, margin left 0.6vw. A contact block: heading margin bottom 2vw reading "We would love to hear from you. Let us work together." with a "Get in touch" pill button. Two contact columns: "Business enquiries" with hello@sorrelbyte.example as a link inside a sentence that continues, and "Open positions" with careers@sorrelbyte.example likewise. Footer links use the same 1px underline scale hover as the navigation. The footer wordmark and links rise with the standard masked animation when the footer enters.

## §12 Pill buttons
The signature button is a two-layer pill: an under-layer in stone #ccc4b9 and a top layer in ink #2a2a2a with pale text #f0f0f0, each a mask with padding 4px vertical, 12px horizontal, radius 999px, the under-layer offset with 24px left padding, and a hidden sizer copy keeping layout stable. Text is 12px, line height 14px, uppercase, nowrap; on larger screens padding becomes 8px vertical, 16px horizontal, under-layer left padding 28px, text 14px. A dark variant swaps the layers: under-layer ink with stone text, top layer stone with ink text. On hover the top layer slides to reveal the under-layer; the exact slide distance was not triggered during capture, so build a full-height vertical slide over 750ms with cubic-bezier(0.4, 0.4, 0.1, 1) and label it untriggered in your notes. Buttons are inline-block, user-select none, line height 14px.

## §8A Motion Table
Source labels: CDP means measured in rendered-motion capture, CSS means measured in the stylesheet, JS means measured in script literals. Trust order is CDP first, then CSS, then JS. Delay values are per-element custom properties measured in markup and capture. Every row names trigger, element and property, from-to values, duration, delay, stagger, easing, scroll behaviour, library plus a free alternative, and the reduced-motion fallback.

| # | Trigger | Element / property | From → To | Duration / delay / stagger (ms) | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load, ready state added | Masked words and lines, transform translateY | 120 percent → 0 | 1500 / per-element delay 150 to 2200 / stagger 50 per word | cubic-bezier(0.075, 0.82, 0.165, 1) | None on load; scroll-triggered groups use the same values when entering | Plain CSS transitions with a ready class; free alternative is the same technique, no library needed | Words at rest immediately | CDP |
| 2 | Page load | Navigation logo and labels, transform translateY, desktop variant | 120 percent → 0 | 1500 / logo delay 650, labels delay 700 stepping 50 to 950 / stagger 50 | cubic-bezier(0.075, 0.82, 0.165, 1) | None | Plain CSS | At rest immediately | CDP |
| 3 | Page load | Hero sub-heading lines, transform translateY | 120 percent → 0 | 1500 / delays 1150 and 1250 / stagger 100 | cubic-bezier(0.075, 0.82, 0.165, 1) | None | Plain CSS | At rest immediately | CDP |
| 4 | Page load and scroll into view | Work tags, transform translateY | 120 percent → 0 | 1500 / delay 1400 plus 100 per project index plus 100 per tag / stagger 100 | cubic-bezier(0.075, 0.82, 0.165, 1) | First four projects animate on load timing; later groups on entry | Plain CSS with IntersectionObserver; no library needed | At rest immediately | CDP |
| 5 | Page load and scroll into view | Work and article images, opacity and transform scale and rotate | Opacity 0, scale 1.3, rotate 8deg → opacity 1, scale 1, rotate 0deg | Opacity 1000, transform 1500 / delay 1100 plus 100 per index / stagger 100 | Opacity cubic-bezier(0.075, 0, 0.165, 0); transform cubic-bezier(0.075, 0.82, 0.165, 1) | Entry-triggered below the fold | Plain CSS | Image at rest, no rotation | CDP |
| 6 | Page load | Work block hairline, width | 0 → 100 percent | 1000 / delay 1600 / none | cubic-bezier(0.3, 0.3, 0, 1) | None | Plain CSS | Full width immediately | CDP |
| 7 | Page load | Vertical grid hairline, height | 0 → 100 percent | 6000 / delay 1100 / none | cubic-bezier(0.3, 0.3, 0, 1) | None; slow draw is intentional | Plain CSS | Full height immediately | CDP |
| 8 | Loading complete | Preloader overlay, clip-path inset | inset(0 0 0 0) → inset(0 0 100 percent 0) | 750 / 0 / none | cubic-bezier(0.645, 0.045, 0.355, 1) | Locks scroll until hidden, with hard timeout | Plain CSS | Instant removal | CDP, excluded from genuine count as a loader artefact |
| 9 | Scroll direction change | Navigation bar, transform translateY | 0 → -370px hidden, and back | 1000 / 0 / none | cubic-bezier(0.215, 0.61, 0.355, 1) | Direction-aware hide and show | Plain CSS class toggle; free alternative is the same | Bar always visible | CDP |
| 10 | Hover on a text link | Underline, transform scaleX, origin flips | 0 origin bottom right → 1 origin bottom left | 300 / 0 / none | Default ease as written; transition lists transform 300ms only | None | Plain CSS | Instant underline | CSS |
| 11 | Hover on a work visual | Project film opacity | 0 → 1 | 100 / 0 / none | linear | None | Plain CSS plus play call | Still image only | CSS |
| 12 | Accordion row toggle | Row inner height and opacity | Closed height 0 opacity 0 → open height auto opacity 1 | 600 / 0 / none | cubic-bezier(0.165, 0.84, 0.44, 1) | None; page reflows | Plain CSS with measured height in script; free alternative is grid-template-rows animation | Instant open and close | CSS, toggle untriggered |
| 13 | Accordion row open | Dark hairline, transform translateX | 100 percent → 0 | Duration not separately measured; use 600 to match the inner, labelled | Use cubic-bezier(0.165, 0.84, 0.44, 1), labelled | None | Plain CSS | Line at rest | CSS, untriggered |
| 14 | Hover on a pill button | Top pill layer, transform translateY | Covering → slid away revealing under-layer | 750 as a labelled build value / 0 / none | cubic-bezier(0.4, 0.4, 0.1, 1) | None | Plain CSS | Instant swap | CSS family, untriggered |
| 15 | Menu button activation | Menu overlay and link labels, transform translateY | Labels 120 percent → 0; button word 120 percent → -100 percent | 1500 for labels as a labelled build value / stagger 50 | cubic-bezier(0.075, 0.82, 0.165, 1) | Scroll locked while open | Plain CSS classes; free alternative is the same | Instant open, labels at rest | CSS, untriggered |
| 16 | View toggle activation | Sliding thumb, transform and width; option colour | Thumb under first option → under second; colour ink to pale | 200 / 0 / none | cubic-bezier(0.645, 0.045, 0.355, 1) | None | Plain CSS | Instant move | CSS, untriggered |
| 17 | Film buffering | Loading progress hairline | Empty → filling loop | 2000, linear, infinite, forwards | linear | None | Plain CSS keyframes | Static hairline or none | CDP, excluded from genuine count as a player artefact |
| 18 | Scroll into view | Fade-up blocks, opacity and transform translateY | Opacity 0, translateY 80 percent → opacity 1, translateY 0 | Opacity 1000, transform 1500 / per-element delay / stagger 50 | Opacity cubic-bezier(0.075, 0, 0.165, 0); transform cubic-bezier(0.075, 0.82, 0.165, 1) | Entry-triggered | Plain CSS with IntersectionObserver | At rest immediately | CSS |
| 19 | Scroll into view | Move-down elements, transform translateY | -120 percent → 0 | 1500 / per-element delay / stagger 50 | cubic-bezier(0.075, 0.82, 0.165, 1) | Entry-triggered | Plain CSS | At rest immediately | CSS |
| 20 | Drag on sliders | Slider container, transform translateX | Follows pointer, grab to grabbing cursor, wheel-drag supported | Continuous; release easing not measured, use 750 cubic-bezier(0.4, 0.4, 0.1, 1) labelled | As labelled | Horizontal only; vertical page scroll preserved | A small drag script; free alternative is native overflow scrolling with snap | Native scrolling | CSS, untriggered |

## Responsive
- 1921px and above, and 1441px and above: type caps and spacing steps apply so viewport-relative sizes do not grow without bound; keep the same proportions.
- 1281px and above: desktop grid refinements; 1280px and below: the corresponding compact steps.
- 992px and below: work grid and header grids collapse toward single-column flow.
- 769px and above: desktop navigation and desktop-only rises active. 481px to 768px: tablet steps for type and grids, navigation condensed.
- 480px and below: mobile layout throughout. Hero headline renders 42.9px at 390px wide; page height about 6858px at 390 by 844; no horizontal overflow. Image slider viewport 44vw tall, padding 4vw, slide margins 4vw. Client cards widen toward full width. Accordion rows keep name, disciplines, and toggle on one line where possible, wrapping disciplines under the name when needed. Footer remains 100vh with the contact columns stacking.
- Touch: work films do not rely on hover; show the still, and play the film when the block is centred in view if motion is allowed. Sliders use native-feeling drag with arrows visible.

## What does not exist
- No pricing, no packages, no booking form, no newsletter signup, and no chat widget on this homepage.
- No testimonials carousel, no statistics counters, and no partner logo wall beyond the featured-client cards and accordion.
- No dark-mode toggle; colour states change by section, not by user preference.
- No breadcrumb, no sidebar, and no pagination.
- No real client work, no real award bodies, no real names, no real contact details, and no platform logos.
- No currency amounts anywhere in the copy.

## Build
Build one long page with semantic sections in this order: preloader overlay, fixed navigation with menu overlay, hero intro and film, featured work, about and showreel, featured clients slider, client accordion, image slider, awards, latest articles, footer. Split headline and article titles into per-word masked spans with script, assigning delays by the formulas in the motion table: hero words from 750ms stepping 50ms, navigation labels from 700ms stepping 50ms, work tags at 1400ms plus 100ms per project plus 100ms per tag, images at 1100ms plus 100ms per index. Add the ready class only after fonts and first paint so rises are seen, and add entry-triggered ready classes with an IntersectionObserver for below-fold groups. Implement the accordion with button elements, aria-expanded, and the More and Less swap. Implement sliders with pointer drag, grab cursors, and mobile arrows. Keep every placeholder labelled, keep contact addresses on the example domain mid-sentence, and keep the page readable without scripting.

## Verify
- Load at 1920 by 1000: preloader clips up over 750ms, navigation labels rise from 650ms, hero words rise over 1500ms each with 50ms stagger, work images settle from scale 1.3 and rotate 8deg, hairlines fill, the vertical hairline draws over 6000ms.
- Hover a work visual: film fades in over 100ms linear. Hover a text link: underline scales in over 300ms with the origin flip. Hover a pill button: the top layer slides away revealing the stone under-layer.
- Scroll down: the navigation hides up 370px over 1000ms; scroll up and it returns; its colour adapts over dark and stone sections.
- Open the menu: labels rise, feature panels appear, scroll locks; close and everything reverses.
- Toggle accordion rows: inner height and opacity animate over 600ms, the dark hairline slides in, More becomes Less.
- Drag both sliders: grab and grabbing cursors, smooth follow, arrows on mobile, disabled arrow at opacity 0.2.
- Resize to 390 by 844: headline 42.9px, no horizontal overflow, slider viewport 44vw, footer still one viewport tall.
- Enable reduced motion: no rises, no rotation, no preloader animation, stills instead of films, navigation always visible, accordion instant.
- Disable JavaScript: all copy, cards, and accordion content readable; nothing clipped or hidden.
- Search the finished page for real names, real places, currency symbols, real telephone numbers, and unlabelled media; there must be none.
