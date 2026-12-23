---
title: Pageforge — Professional Platform for Your Website
sourceUrl: https://flexbe.com/
siteType: Tech & SaaS
author: agot
tags: website builder, two editors, ecommerce, quiz builder, infrastructure
---

# Pageforge — Professional Platform for Your Website

## Role

You are a senior front-end designer and creative developer building a complete, polished one-page marketing site for a fictional website-building platform. You care about near-black ink on warm off-white paper, one confident blue, generous white space, editor screenshots treated as labelled placeholders, and entrance motion that settles rather than bounces. Every company, product, statistic, and contact detail in this specification is fictional placeholder content. Build the experience described here as a self-contained page; do not copy any real company identity, product photography, film, or copy from elsewhere.

## Goal

Create a long scrolling homepage that opens with a floating header and a large centred hero, shows a looping editor film placeholder, explains two editors in one platform, walks through commerce and quiz features, proves the infrastructure and page-speed story, and closes with a dark trial call to action and footer. Dropdown menus, a mobile burger menu, underlined nav links, hover-fill buttons, image zoom cards, and staggered scroll entrances must all work. Motion should feel like one system: a single soft arrival curve carries almost every entrance, short ease feedback handles controls, and nothing loops except the muted editor film placeholder and a small loading spinner state.

## Rules

- Use only the fictional brand, products, and contact details written in this prompt.
- Treat every screenshot, photograph, logo, and film as a labelled media placeholder with a descriptive caption, an aspect ratio, and a tasteful gradient or pattern fill; never hotlink real product imagery.
- Write all copy in English, in a calm professional voice, with quantities written as words where they read as claims.
- Keep the signature easing curve consistent across entrance motion unless a row in the motion table names a different curve.
- Make every interactive element keyboard reachable with a visible focus state, an accessible name, and a logical tab order.
- Respect reduced-motion preferences for every animation, including staggered entrances, image zoom, dropdown slides, and the looping film placeholder, which must pause and show its poster.
- Do not add a shop checkout, a blog index, a pricing table, a map, live chat, a cookie banner, a geo-location suggestion toast, or a social feed; none of those belong on this page.
- Contact actions may use the fictional address hello@pageforge.example inside a sentence or button label, and that address must never be the final token of a sentence.
- The finished page must work as one self-contained build with no external accounts, keys, or private assets.

# Replica Specification

## §1 Palette and type

Use these exact colours as design tokens. Ink is #060607, paper is #FBFAFB, soft panel grey is #F6F5F5, primary blue is #4773FF, lighter blue is #6485EE, deep slate is #3B4664, dark panel ink is #1F2024, muted grey is #8E8E8E, and mid grey is #969696. Pure white #FFFFFF and pure black #000000 appear only inside media placeholders, the dark closing panel, and inverted text. The page ground is paper, feature bands alternate paper and soft panel grey, and the closing call to action and footer invert to dark panel ink with white text. Primary blue is reserved for the main call to action, active nav underlines, links on hover, and small feature accents; it never carries long body text. Social icon colours are not part of the palette: render social marks as monochrome ink placeholders.

Typography pairs a clean geometric grotesque for display and body with a neutral humanist sans for small interface text. A free pairing in the same spirit is a geometric sans with a plain system sans fallback; choose licensed or freely available fonts and do not embed proprietary files. The hero heading is 80px on desktop and 50px on mobile, section titles are 64px dropping to 34px on mobile, card titles run 36px dropping to 24px, lead paragraphs are 24px, body copy is 18px dropping to 16px, and small text and navigation are 14px to 16px. Headings use a line height near 115 percent, descriptions near 130 percent, and body text keeps open, readable leading. Layout is a centred column with wide side margins on desktop, so screenshots and feature grids read as one calm sheet.

One easing curve carries the system. The signature arrival curve is cubic-bezier(0.21, 0.67, 0.58, 1) for scroll entrances, header settling, link underlines, and menu fades. A sharper exit curve, cubic-bezier(0.42, 0, 0.79, 0.33), drives elements leaving view. Plain ease handles most colour, background, and opacity feedback on controls, and one long image-zoom hover uses cubic-bezier(0.45, 0.16, 0, 0.57). Rendered capture reports the link underline sweep and the entrance fades on the signature curve exactly as declared, so preserve those values.

## §2 Floating header, dropdown menus, and burger

The header floats at the top of the viewport, full width, transparent over the hero, with a background layer behind it that changes background colour, visibility, and opacity over 150ms with ease once the visitor scrolls. The header wrapper itself settles on load with a transform transition of 400ms and an opacity transition of 180ms, both on the signature curve. On the left sits a simple wordmark for the fictional platform; in the centre, navigation links labelled Features, Free Section, Quiz Builder, AI Website Builder, and Resources, with the first and last opening dropdowns; on the right, Pricing, a quiet Log In button, and a filled blue Get Started button.

Navigation root items change colour and opacity over 300ms with ease. Underlined links draw their rule with transform and opacity over 300ms with ease, and a progress-style variant moves its rule with left, right, and width over 300ms with ease, collapsing to 100ms when a sibling item is active. Body text links animate an underline line in and out over 350ms; the stylesheet declares ease for that sweep but the rendered capture measures it as linear, so build the sweep at the rendered linear timing. A small arrow icon beside an animated link plays its nudge after a 150ms delay.

Each dropdown is a floating white card under its link. Opening it plays two animations together: a slide-down over 550ms with ease and a fade-in over 350ms on the signature curve. Dropdown items change all properties over 200ms, their background wash fades over 200ms on the signature curve, and a nested submenu fades with opacity and visibility over 300ms on the signature curve. Folder arrows rotate with a transform over 300ms with ease. Menus open on hover and on keyboard focus, close on escape and on focus leaving, and never trap the pointer.

On smaller screens the centre navigation collapses behind a burger button. The burger lines transition transform and opacity over 400ms with ease after a 400ms delay at rest; when active they move over 300ms with ease and no delay, while the cross stroke follows over 450ms with ease after a 350ms delay. The mobile menu panel transitions all properties over 250ms with ease, and its items arrive over 450ms on the signature curve after a 150ms delay, staggered in reading order. The burger is a real button with an expanded state, and the open menu keeps focus inside until closed.

## §3 Hero and editor film placeholder

The hero fills the first viewport on paper. A centred display heading at 80px reads Professional Platform for Your Website, followed by one lead line reading Chosen by entrepreneurs and professionals to create exceptional websites, and a filled blue button labelled Start free trial. Buttons across the page share one behaviour: their text and icon transition over 200ms to 350ms depending on the band, hover fills sweep in with a clip-path over the same duration on cubic-bezier(0.51, 0.27, 0.47, 0.74), and a fade-fill variant cross-fades its two layers at sixty-five percent and thirty-five percent offsets of the base duration. Keep button labels readable at every point of the fill.

Under the hero copy sits a wide editor film placeholder in a sixteen-by-nine frame with rounded corners and a soft shadow. Label it as a muted looping walkthrough of the fictional editor, with a poster gradient in paper, soft grey, and blue. The film autoplays muted, loops, and plays inline only while visible; it pauses when the tab hides, when it leaves the viewport, and under reduced motion, where the poster and a play button remain. Its preview layer fades with opacity and visibility over 300ms on the signature curve, and the play button ring transitions all properties over 300ms on the same curve. Never autoplay with sound and never add a download control.

Hero elements enter as a staggered group: opacity over 500ms on the signature curve with delays stepping by roughly eighty milliseconds per element, while two large editor panels also travel with a transform over 1000ms on the same curve. Nothing in the hero loops, parallaxes, or follows the pointer.

## §4 Two editors in one

A section headed Two editors in one explains the platform split. The first half, Flexible standard sections, describes ready-made sections whose content aligns to a grid and adapts to devices, with three feature rows: five hundred sections with pre-made layouts, versatile customisation of layout with columns, cards, tabs, and sliders, and elements with absolute positioning inside standard sections. Each row pairs a short paragraph with a labelled editor screenshot placeholder. The second half, Free sections, describes removing every constraint, with rows for total control over design in a graphics editor, a full set of more than thirty elements such as forms, maps, sliders, tables, and spoilers, and professional tools such as guides, snapping, distance indication, and keyboard shortcuts. A text link labelled Learn more about free sections closes the section, using the 350ms underline sweep.

Feature rows enter on scroll as staggered groups. Each element fades with opacity over 500ms on the signature curve, delays computed from its position in the group so a row of five steps through delays near 0ms, 200ms, 400ms, 600ms, and 800ms, and a row of seven steps in finer increments near 71ms. Large screenshot panels pair that fade with a transform over 1000ms on the same curve, rising into place. Entrances trigger once per element when its section first enters view; scrolling back up never replays them.

Where a screenshot card uses the zoom treatment, its image rests with a transform transition of 500ms with ease, and on hover the image scales slowly over 1350ms on cubic-bezier(0.45, 0.16, 0, 0.57). On hover the card caption layers follow: a scroll hint fades over 350ms with ease after a 150ms delay, the title moves over 300ms with ease after a 150ms delay, and the description moves over 350ms with ease after a 150ms delay. Touch devices show the caption without hover, and reduced motion removes the zoom entirely.

## §5 Commerce and quizzes

A section headed Ecommerce describes a handy catalogue, compelling product cards with options, and secure online payments for local, single-brand, or small businesses. Four feature rows follow: product variants shown in the card for comparison, discounts and promo codes with configurable conditions, automatic order confirmation emails, and reservation and inventory management. Product cards are labelled placeholders with a gradient product area, a name, an option row, and a price written as words, such as twenty-four dollars, never as a currency symbol. A small add-to-cart button state exists for demonstration: its confirmation icon arrives with opacity and visibility over 450ms and a transform over 300ms on cubic-bezier(0.25, 1, 0.1, 3), while submitting and success icons fade over 300ms with ease. No real cart, checkout, or payment form belongs on this page.

A section headed Quizzes describes interactive branching experiences with customisable answers that hold attention and lift conversion, closing with a link to the fictional quiz builder. Show one branching question card placeholder with three answer pills and a progress rule; selecting a pill highlights it with the standard 200ms button feedback and advances the progress rule, but the demo never submits anything. Both sections reuse the staggered 500ms opacity entrance, and their headings use the 64px section title size.

## §6 Infrastructure and page speed

A section headed Infrastructure presents the platform as a complete system with the hosting already handled. Four rows cover fault tolerance across a worldwide network of data centres, protection from distributed denial-of-service attacks, domain registration configured automatically, and transport-layer security certificates included for every site. A wide world-map placeholder with soft blue node dots illustrates the network; the dots are static, with no pulsing or travelling animation.

A section headed Lightning-fast page load time argues that loading speed is the priority. Rows cover high scores in independent page-speed audits, automatic conversion of uploaded images into modern formats that can cut load time by up to half, optimised and minified code with modern compression, and data centres positioned close to visitors on two continents. Audit scores appear as labelled placeholder dials with the score written as a word, such as ninety-eight, never as a borrowed badge. These sections stay visually quiet: soft panel grey bands, ink text, blue accents only on links and small markers, and the same staggered entrances.

## §7 Closing call to action and footer

The closing panel inverts to dark panel ink. A white heading at the hero size reads Get Started Now, followed by a line explaining that fourteen days free is ample time to create a website, explore the builder, and decide whether the platform can bring an idea to life, and a filled blue Start free trial button. The panel enters with the standard staggered fade, and its button uses the 350ms hover fill.

The footer continues the dark ground. Columns link to Pricing, Quiz builder, AI website builder, and brand guidelines; to Help and API documentation; and to Contacts, Cookie Policy, Terms of Service, and Privacy Policy. Social marks for two fictional channels sit as monochrome placeholders whose font size transitions over 300ms on the signature curve on hover. A copyright line names the fictional company with a year range written in words, and a small made-on line credits the fictional platform itself. Footer links use the progress-style underline at 300ms with ease.

A circular loading spinner state exists for buttons and panels that wait on the fictional service: a ring rotating over 1500ms with ease-in-out, infinite, in reverse. It appears only during a genuine waiting state, never as decoration, and reduced motion replaces it with a static ring and a text label.

## §8A Motion Table

| Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced-motion fallback | Source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Page load | Header wrapper transform | Lowered to resting | 400ms | cubic-bezier(0.21, 0.67, 0.58, 1) | None | CSS transition, or WAAPI | Instant placement | CDP rendered |
| Page load | Header wrapper opacity | Transparent to full | 180ms | cubic-bezier(0.21, 0.67, 0.58, 1) | None | CSS transition, or WAAPI | Instant show | CDP rendered |
| Page scroll | Floating header background, visibility, opacity | Transparent to paper | 150ms | ease | Reacts to scroll position | CSS transition, or WAAPI | Instant change | CDP rendered |
| Section enters view | Element opacity, staggered group | Transparent to full | 500ms, delays stepping near 71ms to 200ms by group size, up to about 933ms | cubic-bezier(0.21, 0.67, 0.58, 1) | Once per element on entry | IntersectionObserver plus CSS, or WAAPI | Instant show, no stagger | CDP rendered |
| Section enters view | Large panel transform | Lowered to resting | 1000ms | cubic-bezier(0.21, 0.67, 0.58, 1) | Once per panel on entry | IntersectionObserver plus CSS, or WAAPI | Instant placement | CDP rendered |
| Section enters view | Background image transform and opacity | Scaled and transparent to resting | 1000ms transform, 500ms opacity | cubic-bezier(0.21, 0.67, 0.58, 1) transform, cubic-bezier(0.42, 0, 0.79, 0.33) opacity | Once per section on entry | IntersectionObserver plus CSS, or WAAPI | Instant show | CSS-measured |
| Link hover or focus | Underline line sweep in and out | Hidden to drawn and back | 350ms | linear as rendered, ease as declared | None | CSS keyframes, or WAAPI | Instant underline | CDP rendered |
| Link hover or focus | Animated link arrow icon | Resting to nudged | 350ms after 150ms delay | ease | None | CSS keyframes, or WAAPI | No nudge | CSS-measured |
| Nav item hover or focus | Root item colour and opacity | Resting to highlighted | 300ms | ease | None | CSS transition, or WAAPI | Instant change | CSS-measured |
| Nav item hover or focus | Underline rule transform and opacity | Hidden to drawn | 300ms | ease | None | CSS transition, or WAAPI | Instant underline | CSS-measured |
| Dropdown open | Dropdown card slide-down | Raised to resting | 550ms | ease | None | CSS keyframes, or WAAPI | Instant show | CSS-measured |
| Dropdown open | Dropdown card fade-in | Transparent to full | 350ms | cubic-bezier(0.21, 0.67, 0.58, 1) | None | CSS keyframes, or WAAPI | Instant show | CSS-measured |
| Dropdown item hover | Item background wash opacity | Transparent to washed | 200ms | cubic-bezier(0.21, 0.67, 0.58, 1) | None | CSS transition, or WAAPI | Instant change | CSS-measured |
| Nested submenu open | Submenu opacity and visibility | Hidden to visible | 300ms | cubic-bezier(0.21, 0.67, 0.58, 1) | None | CSS transition, or WAAPI | Instant show | CSS-measured |
| Folder arrow toggle | Arrow transform | Level to rotated | 300ms | ease | None | CSS transition, or WAAPI | Instant rotate | CSS-measured |
| Burger toggle | Burger lines transform and opacity | Resting to cross | 300ms, cross stroke 450ms after 350ms delay | ease | None | CSS transition, or WAAPI | Instant swap | CSS-measured |
| Mobile menu open | Menu panel all properties | Hidden to open | 250ms | ease | None | CSS transition, or WAAPI | Instant show | CSS-measured |
| Mobile menu open | Menu items arrival | Transparent and lowered to resting | 450ms after 150ms delay, staggered | cubic-bezier(0.21, 0.67, 0.58, 1) | None | CSS transition, or WAAPI | Instant show | CSS-measured |
| Button hover or focus | Button text and icon | Resting to hover state | 200ms to 350ms by band | ease | None | CSS transition, or WAAPI | Instant change | CSS-measured |
| Button hover or focus | Hover fill clip-path sweep | Clipped to full | Matches button duration, 200ms to 350ms | cubic-bezier(0.51, 0.27, 0.47, 0.74) | None | CSS transition, or WAAPI | Instant fill | CSS-measured |
| Screenshot card hover | Image transform zoom | Resting scale to enlarged | 1350ms in, 500ms out | cubic-bezier(0.45, 0.16, 0, 0.57) in, ease out | None | CSS transition, or WAAPI | No zoom | CSS-measured |
| Screenshot card hover | Caption hint, title, description | Hidden and lowered to visible | 350ms, 300ms, 350ms, each after 150ms delay | ease | None | CSS transition, or WAAPI | Caption always visible | CSS-measured |
| Film placeholder state change | Preview layer opacity and visibility | Poster to film and back | 300ms | cubic-bezier(0.21, 0.67, 0.58, 1) | Plays only while visible | CSS transition, or WAAPI | Poster with play button | CSS-measured |
| Tab switch inside a feature demo | Tab panel fade-in | Transparent to full | 850ms | ease | None | CSS keyframes, or WAAPI | Instant swap | CSS-measured |
| Add-to-cart demo | Confirmation icon opacity, visibility, transform | Hidden to shown | 450ms opacity and visibility, 300ms transform | cubic-bezier(0.25, 1, 0.1, 3) transform | None | CSS transition, or WAAPI | Instant show | CSS-measured |
| Footer social hover | Social mark font size | Resting to enlarged | 300ms | cubic-bezier(0.21, 0.67, 0.58, 1) | None | CSS transition, or WAAPI | No enlargement | CDP rendered |
| Waiting state | Circular spinner ring rotation | Full turn, reverse | 1500ms, infinite | ease-in-out | None | CSS keyframes, or WAAPI | Static ring with label | CSS-measured |
| Script-driven panel swap | Panel transition timing literal | Outgoing to incoming | 250ms | Not stated in script | None | Script plus CSS, or WAAPI | Instant swap | JS-literal |

Rendered capture is the authority where it disagrees with the stylesheet: the link underline sweep is declared with ease but renders linear at 350ms, and entrance fades render at exactly 500ms opacity with a 1000ms transform on large panels, matching the declared wait-animation values. Stagger delays are computed per group, so exact delay values vary with group size; preserve the stepping behaviour rather than any single delay number. A geo-location suggestion fade was observed in capture and is deliberately excluded from this build.

## Responsive

At desktop widths the hero heading is 80px, section titles are 64px, and feature rows sit in two columns with screenshot placeholders beside text. Between tablet and small laptop widths the columns narrow but keep their order, and the centre navigation remains visible until space runs out. On mobile the hero heading drops to 50px, section titles to 34px, card titles to 24px, and body copy to 16px; feature rows stack with the placeholder above the text, the navigation collapses behind the burger, and the closing panel and footer columns stack in reading order. The rendered mobile pass at a 390px viewport shows the 50px hero heading with no horizontal overflow, and the page remains a single scrolling column. Tap targets stay at least 44px tall, dropdown content becomes accordion rows inside the mobile menu, and the film placeholder keeps its sixteen-by-nine frame at every width.

## What does not exist

There is no pricing table, no checkout, no real cart, no account dashboard, no blog index, no map, no live chat, no cookie banner, no geo-location suggestion toast, no testimonial carousel, no logo marquee, no parallax scrolling, no pointer-following effect, and no dark-mode toggle. The commerce and quiz sections are feature explanations with small non-submitting demos, not working store or quiz tools. Social marks are monochrome placeholders, not links to real channels. The only looping motion is the muted editor film placeholder while visible and the waiting-state spinner while a genuine wait is in progress.

## Build

Build one self-contained page with semantic landmarks: a header with navigation and dropdowns, a main column of sections in the order hero, film placeholder, two editors, commerce, quizzes, infrastructure, page speed, and closing call to action, then a footer. Define the palette and the signature easing curve as design tokens and reuse them everywhere. Implement entrances with an intersection observer that adds a visible class once per element, computing stagger delays from each element position inside its group. Implement dropdowns and the mobile menu with real buttons, expanded states, escape to close, and focus return. Use labelled placeholder blocks with aspect ratios and gradient fills for every screenshot, product card, map, and film poster. Keep all copy fictional, write quantities as words, and keep the fictional contact address hello@pageforge.example out of sentence-final position wherever it appears.

## Verify

Check that the header background settles over 150ms on scroll, dropdowns slide over 550ms while fading over 350ms, and the burger cross stroke follows after its 350ms delay. Scroll the full page and confirm entrances fade over 500ms on the signature curve with group stagger, large panels travel over 1000ms, and nothing replays on the way back up. Hover a zoom card and confirm the slow 1350ms zoom with caption layers after their 150ms delays. Confirm the film placeholder is muted, loops only while visible, and rests on its poster under reduced motion. Resize to a 390px viewport and confirm the 50px hero heading, stacked rows, burger navigation, and no horizontal overflow. Finally, sweep the page for any real brand name, currency symbol, sentence-final example address, or unlabelled media, and confirm every interactive element is reachable and visibly focused by keyboard.
