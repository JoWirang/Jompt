---
title: Talmera — Fintech Built for the Long Run
sourceUrl: https://www.adyen.com/
siteType: SaaS
author: tole
tags: fintech, enterprise, payments, dark-hero, stats
---

# Talmera — Fintech Built for the Long Run

## Role

You are a front-end developer building a single-page marketing site for Talmera, a fictional enterprise financial-technology platform. Talmera is invented for this build: every brand name, customer name, statistic, licence claim, office count, currency figure, and testimonial on the page is fictional placeholder copy. The page sells one idea with corporate confidence — a single platform where a large business can accept payments, move money, issue cards, hold accounts, and read its own transaction data, instead of stitching together separate vendors for each job. The tone is calm, assured, and plain-spoken. Nothing on the page is playful, decorative for its own sake, or startup-casual; the design earns trust through restraint, generous white space, a deep ink-navy ground in the opening and closing bands, and one vivid green reserved for actions and positive signals.

Build it as one long scrolling homepage. The visitor path is: a slim announcement strip, a sticky header, a dark hero with an oversized headline and a product visual, a confidence statement with a five-card value gallery, a two-path product split, an industry selector, a global-scale statistics band, a customer-story carousel, a dark closing call to action, and a dense multi-column footer with a newsletter field. Each band is full width, content sits in a centred column with wide side gutters, and sections alternate between white, very light grey, and the deep ink ground so the scroll rhythm reads as dark, light, light, light, dark-leaning, light, dark.

## Goal

The finished page should feel like the homepage of a mature, publicly traded payments company: precise typography, measured motion, real product imagery replaced by labelled placeholder panels, and copy that speaks to chief financial officers and platform teams rather than consumers. A visitor should understand within the first viewport that Talmera is one platform for payments, data, and financial products, should find a single obvious contact action repeated at the top and bottom of the page, and should be able to scan industries, scale figures, and customer stories without any interaction being required to reveal the core message. Interactions — hover states, an industry selector, a story carousel, scroll-triggered reveals — enrich the page but never gate its content.

## Rules

- Fictionalise everything. Talmera, its customers, its figures, and its claims are invented. Do not use any real company name, real customer logo, real licence claim, or real statistic anywhere in the build.
- Use only the seven measured colours listed in §1. Do not introduce additional hex colours; tints and shades must come from opacity over those colours or from the words white and black used sparingly for text on dark and light grounds.
- Type is described by character only. Use a clean humanist sans-serif for everything, with a monospace companion for small labels, figures, and eyebrow text. Do not load or name any proprietary typeface.
- Every photograph, dashboard screenshot, card render, map, and logo is a labelled placeholder box: a flat panel in a palette colour with a short centred caption naming what belongs there, such as "Placeholder: payments dashboard overview". Never hotlink stock imagery and never draw fake customer logos; customer names appear as plain text wordmarks in the fictional names given below.
- All links are inert. Use fragment links or addresses on the .example domain, for example hello@talmera.example and https://talmera.example/contact. Never link to a real site.
- No cookie banner, consent bar, chat widget, pop-up, modal gate, or newsletter overlay exists on this page. The only form is the footer newsletter field, and submitting it does nothing beyond an inline thank-you message.
- Motion must match the Motion Table in §8A. Where the table says "not recorded", use a plain fade or no animation rather than inventing a duration. Respect prefers-reduced-motion by disabling marquee, carousel auto-advance, and reveal transforms.
- The page must remain fully readable with JavaScript disabled: carousel slides stack, industry panels all show, and reveal elements are visible by default and only hidden once scripting confirms it can reveal them.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used exactly as written:

- Ink navy #001222 — hero and closing-band ground, footer ground, primary text on light grounds, header text.
- Signal green #00d16a — primary buttons, active states, progress indicators, positive figures, link hover underlines. Text on signal green is ink navy, never white.
- Mint #64e3a4 — secondary highlights on dark grounds, chart bars, icon accents, the announcement strip text accent.
- Mist grey #f4f5f6 — alternating section ground, card fills on white, placeholder panel fill.
- Slate #2f3e4d — secondary headings and strong body text on light grounds.
- Stone #5c6874 — muted body copy, captions, footer link text on dark grounds lightened by opacity where needed.
- Hairline #d1d5d8 — borders, dividers, card outlines, table rules.

White is the default page ground and the text colour on ink navy; it is used as a word, not an eighth hex value. No gradients except a very subtle darkening at the top of the hero, made by layering ink navy at low opacity over itself. Shadows are soft, large, and low-opacity ink, used only under cards that lift on hover and under the sticky header once the page has scrolled.

Typography character: a neutral humanist sans with open apertures, even stroke, and tabular figures for statistics. Headlines are medium weight, tightly tracked, with line-height near 1.05 to 1.15, set in sentence case — never uppercase, never condensed. Body copy is regular weight at a comfortable reading size with line-height near 1.5. Eyebrow labels and statistic captions use the monospace companion in small uppercase with wide letter-spacing. Measured size steps to reproduce: hero headline fluid between roughly 48px and 72px; section headlines fluid between roughly 40px and 54px; sub-headlines between roughly 32px and 36px; card titles between roughly 20px and 22.5px; body text fluid between 16px and 18px; small text between 12px and 13.5px. Corner radius is restrained: 8px on buttons and cards as the default, 12px on larger media panels, 24px only on the biggest feature panel, and full pill radius only on small tags and carousel dots. Borders are 1px hairlines.

## Announcement strip and header

A thin strip sits above the header on the ink ground, one line high, centred text in small white type with a mint inline link: a fictional seasonal insight report is available, with a "Read the insights" link. It is not dismissible and carries no close button. Below it, the sticky header is white with a hairline bottom border. On the left, the Talmera wordmark in ink, medium weight, with a small green square-dot mark. Centre-left navigation holds four items — Products, Businesses we serve, About, Resources — plus Pricing as a plain item; items with submenus show a small chevron. On the right, a text link "Log in" in slate and a signal-green pill-rectangle button "Contact us" with ink text and 8px radius. On scroll the header stays pinned, gains a soft shadow, and the announcement strip scrolls away. Menu buttons open a wide white dropdown panel under the header with grouped link columns; the panel is a simple opacity-and-rise reveal and closes on Escape or when focus leaves. On narrow screens the navigation collapses behind a two-line hamburger at the right; opening it shows a full-height white slide-over with the same items as large rows and the contact button pinned at the bottom. The hamburger lines morph into an X when open.

## Hero

The hero is a full-width ink-navy band with generous vertical padding, roughly a full viewport tall on desktop without forcing an exact height. Content is left-aligned in the centred column. A small monospace eyebrow in mint reads "ONE PLATFORM · PAYMENTS, DATA, FINANCIAL PRODUCTS". The headline, in white at the largest fluid size, reads "Fintech built for the long run" across two lines, with the words "long run" optionally underlined by a short mint rule that draws in on load. Beneath it, a sub-headline in white at reduced opacity, roughly twenty words: one platform for payments, data, and financial products, built to scale with the world's leading businesses — rewritten in fictional terms for Talmera. A single signal-green button "Talk to our team" sits below, large, with ink text; beside it a quiet text link "Explore the platform" in white with a right-arrow glyph. The right half of the hero, or the lower half on narrow screens, holds a large labelled placeholder panel with 12px radius showing a fictional payments dashboard: the placeholder caption reads "Placeholder: Talmera dashboard — balances, payouts, and conversion in one view", and inside the panel draw simple flat shapes in palette colours — a sidebar block, three stat tiles, a mint bar chart — so the composition reads as product UI without pretending to be a screenshot. Behind the panel, a faint oversized ring or globe wireframe in mint at very low opacity suggests global reach; it is static or rotates extremely slowly only if the Motion Table records it. A row of fictional customer wordmarks in white at low opacity runs along the hero bottom as a slow marquee or a static wrapped row: Northwind Retail, Helios Air, Brightcart, Lumen Media, Fernwood Hotels, Cobalt Health. These are plain text, evenly spaced, never logos.

## Confidence statement and value gallery

The first light section opens with a large statement headline in ink, two to three lines at section-headline size: run your business with confidence, with Talmera delivering the control, reliability, and expertise global enterprises depend on — again in fictional wording. To its right or below, a short paragraph in stone explains the single-stack promise. Underneath, a gallery of five value cards in a row on desktop, wrapping to two columns then one. Each card is white or mist grey with a hairline border, 8px radius, an icon placeholder — a simple geometric glyph in a mint-tinted square — a card title, and two lines of copy. The five fictional propositions: compliance you can trust, backed by fictional banking licences in three regions; enterprise-grade reliability with a fictional uptime figure; one platform for payments, data insights, and financial products; built-in optimisations that improve conversion and reduce fraud; easy integration through one application programming interface. Cards lift slightly and deepen their shadow on hover; the icon square fills with mint on hover. Numbers inside the copy are fictional and labelled as illustrative in a footnote line under the gallery.

## Two-path product split

A section headline reads "Control every aspect of your money. Offer financial products to your customers. All from the same, centralised stack." Below, two large panels side by side, each half the column width, one on mist grey and one on ink navy for contrast. The first panel, "Move money across your entire business", describes optimised payments and automated payouts — accept, settle, and move funds on one platform — with a link "Explore money movement" and a placeholder panel showing payout flows. The second, "Launch payments and financial products under your brand", describes embedded accounts, card issuing, and capital through a single integration, with a link "Explore embedded finance" and a placeholder showing a fictional branded card. Under the panels, a row of four use-case links with arrow glyphs: Accept payments, Send payouts globally, In-person payments, Talmera for Platforms. Each link row has a hairline top border and slides its arrow right on hover. A small tab-like indicator showing "1 / 2" may sit above the panels if the split is implemented as a two-slide switcher on narrow screens; on desktop both panels are simply visible.

## Industry selector

Headline: "Different industries. One standard." with a supporting line that businesses across sectors trust Talmera to keep money moving. The layout is a left rail of six industry names as large text rows — Retail; Travel and hospitality; Digital media and content; Software platforms and marketplaces; Food and beverage; Financial services — and a right content area showing the selected industry: a placeholder image panel with caption, a short paragraph, and a "See more" link. The active row is ink with a green left bar; inactive rows are stone. Selecting a row cross-fades the right panel. Retail copy, as the default, speaks of faster checkouts, stronger security, and better customer experiences across channels; the other five get two fictional sentences each in the same register. On narrow screens the rail becomes a horizontal scrollable chip row above the panel. Keyboard users can arrow through the rail; the selector is a proper tab list with labelled panels.

## Global scale statistics band

A band on ink navy or mist grey — choose ink for rhythm if the industry section is light — headed "Global scale. Local expertise." with a supporting line about fictional transaction data. Five statistics in a row, each a very large numeral in white or ink with a monospace caption beneath: processed annually, a fictional trillion-scale figure; uptime, a fictional percentage with three decimal places; currencies, a fictional count over one hundred; local payment methods, a fictional count over two hundred; global offices, a fictional count under forty. Figures count up when the band first scrolls into view if the Motion Table records a count-up; otherwise they simply appear. A footnote marks all figures as fictional and illustrative. Hairline dividers separate the five columns on desktop; they wrap to two columns on mobile with the fifth spanning full width.

## Customer story carousel

Headline: "When certainty matters, Talmera is the platform of choice." Below, a carousel of seven fictional customer story cards. Each card holds a placeholder image panel, a small monospace label "STORY", a one-sentence fictional outcome headline — for example a subscription business maximising revenue with global payments, a fashion group bringing a human touch to checkout, a wellness platform unlocking instant payouts, a security company lifting conversion by a fictional percentage, a retailer consolidating dozens of systems into one, a social platform delivering secure payments at global scale, a healthcare firm automating reimbursements — and the fictional customer name. Desktop shows roughly three cards with the next peeking at the edge; arrows and a "1 / 7" counter sit above the track; dragging or swiping moves the track; it does not auto-advance faster than a reader can read, and any auto-advance pauses on hover or focus. Cards are white with hairline borders and 12px radius media. On mobile one card shows at a time with dot indicators.

## Closing call to action

A final ink-navy band, centred text: headline "If you're building for scale, there's no alternative" in white at section size, one supporting sentence, and the signal-green "Contact us" button repeated at large size. A faint mint ring motif echoes the hero. Nothing else competes in this band — no form, no secondary links row beyond a quiet "or write to hello@talmera.example" line.

## Footer

The footer is ink navy, dense and orderly. Top area: the Talmera wordmark and a short fictional mission line on the left; link columns headed About, Products, and Resources with five to seven plain links each in white at reduced opacity, brightening on hover; a newsletter block with the heading "Subscribe to our newsletter", an email field with 8px radius, and a green subscribe button that swaps to an inline thank-you on submit. A hairline divider, then a legal row: copyright line with the current year and Talmera, links for Privacy, Cookies, Disclaimer, Terms, and a language selector reading "Global (English)" with a globe glyph. A final small-print paragraph states that Talmera is fictional, figures are illustrative, and no real financial service is offered. The footer never contains a cookie-consent control; the Cookies link is inert text pointing at a .example address.

## §8A Motion Table

Motion is measured, not decorative. Timings below come from rendered observation first, then measured stylesheet values, then script literals; anything not observed is marked not recorded and must not be given an invented duration.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Hero headline block | Fade in while rising 40px, line-height settling | 600ms | cubic-bezier(.33,1,.68,1) |
| Load | Hero supporting copy | Opacity fade, delayed after headline | 1000ms, 400ms delay | ease-in |
| Hover / focus | Buttons, links, cards | Colour, shadow, and transform transitions | 150ms | ease-out |
| Hover | Media panels | Slow zoom settle from scale 1.1 to 1 | 1200ms | cubic-bezier(.425,.005,.105,1) |
| Menu toggle | Hamburger lines | Lines translate and rotate into an X; middle line fades | 300ms lines, 50ms middle with 150ms delay | ease-in |
| Menu toggle | Dropdown / slide-over panel | Scale-and-fade enter and leave | 150ms | ease-in |
| Scroll into view | Chart bars in value gallery | Bars appear, opacity 0 to 1 | 3000ms | not recorded |
| Scroll into view | Circular chart stroke | Stroke dash fill, reversed | 2000ms | not recorded |
| Idle | Customer wordmark row | Marquee translating -100% loop (rendered loop; stylesheet default is shorter) | 36000ms loop | linear |
| Idle | Logo strip | Slide translating -100% loop | not recorded | linear |
| Click | Industry selector panel | Cross-fade of content | not recorded | not recorded |
| Click / drag | Story carousel track | Horizontal slide between cards | not recorded | not recorded |
| Scroll into view | Statistics figures | Count-up to final figure | not recorded | not recorded |
| Scroll | Section reveals generally | Fade-and-rise on entry | not recorded | not recorded |

Rendered observation confirmed the pattern above at both viewports: the dominant reveal is a 600ms translate-and-opacity entrance with a strong ease-out curve, repeated across header, hero, and section elements as they enter; secondary transitions run at 100ms, 150ms, and 200ms for colour and small state changes; a slower 700ms spring-like easing carries larger panel and menu movement; media panels settle over 1200ms; and the wordmark marquee loops at 36000ms linear. Long scripted entrance sequences in the hero run between roughly 2450ms and 3450ms end to end, staggering individual elements rather than moving one block. A small pulsing status dot exists in the rendered page; it is a status indicator, not a loader, and the build should either omit it or keep it as a quiet 2000ms opacity pulse on a single dot. No consent, loader, spinner, or skeleton animation is part of the design.

Reduced-motion: with prefers-reduced-motion, the marquee and logo loops stop, reveals become instant opacity, and the carousel never auto-advances. No loader, preloader, spinner, skeleton shimmer, or progress bar is part of the design; if a placeholder panel needs a loading state it is a flat mist-grey block with its caption, never an animated shimmer.

## Responsive

Breakpoints measured in the stylesheet cluster at 768px and 1224px, with additional steps near 320px, 1024px (64rem), 1280px (80rem), and very wide screens near 1655px and 1992px where the content column simply gains more gutter. Below 1224px the two-path panels and industry layout compress, card galleries drop a column, and the header navigation tightens. Below 768px everything stacks: hero copy above the dashboard placeholder, value cards one per row, industry rail becomes a chip row, statistics wrap two per row, carousel shows one card, footer columns stack with the newsletter first. Touch targets stay at least 44px tall. Both viewports were observed rendered: at 1440 by 900 the page is a long desktop scroll with the full header navigation, multi-column galleries, and side-by-side panels; at 390 by 844 the header collapses to wordmark plus hamburger, sections stack in a single column, and the overall page height shrinks substantially while keeping every band. Intermediate widths between those two points were not separately rendered, so tablet behaviour follows the measured 768px and 1224px breakpoints described above rather than direct observation.

## What does not exist

No pricing table, no product detail pages, no documentation, no blog index, no search, no login form, no sign-up flow, no checkout, no chat widget, no cookie or consent banner, no pop-up or exit-intent modal, no video player, no interactive map, no real customer logos, no real statistics, and no outbound links to real websites. The header menus, industry selector, and carousel are the only interactive systems; everything else is a link, a button, or the footer newsletter field.

## Build

Build as a single static page with semantic landmarks: header, nav, main with one section per band, footer. Use CSS custom properties for the seven palette colours, the radius steps, and the 150ms default transition. Fluid type with clamp between the measured steps. The industry selector is a tab list with arrow-key support; the carousel is a scroll-snapping track with buttons that scroll it programmatically, so it works with touch, wheel, and keyboard and degrades to a stacked list without scripting. Reveal-on-scroll uses an intersection observer adding a class; elements are visible by default and only offset once scripting runs, so no-JS and reduced-motion visitors see complete content. Placeholder panels are figures with captions. All fictional figures carry the illustrative footnote. Contact and newsletter actions are inert or inline-only, using .example addresses.

## Verify

Check that: the hero headline, eyebrow, and single primary button are visible in the first desktop viewport; only the seven palette hex values appear anywhere in the stylesheet; no real brand, customer, or statistic survives in copy, alt text, or metadata; every image is a labelled placeholder; the industry selector changes panel content by mouse, touch, and keyboard; the carousel counter updates and never traps focus; the statistics band footnote marks figures fictional; the page is complete and readable at 390px wide with no horizontal scroll, at 1440px wide with the centred column, and with JavaScript disabled; reduced-motion stops the marquee and reveals; and no cookie banner, pop-up, or chat widget appears at any point.
