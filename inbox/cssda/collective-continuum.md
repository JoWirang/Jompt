---
title: Meridian Commons
sourceUrl: https://collectivecontinuum.com
siteType: Business & Services
author: tole
tags: venture-ecosystem, dark-editorial, count-up-stats, three-pillars, logo-wall
---

# Meridian Commons — Values-Led Venture Ecosystem Homepage

## Role

You are a senior front-end developer and motion designer rebuilding a single-page marketing homepage for a fictional values-based venture ecosystem. The page recruits faith-inspired founders into a community that connects them with purpose, peers, and capital. Build it as one self-contained page with semantic sections, placeholder media, and scroll-triggered reveal motion.

## Goal

Recreate the structure, visual rhythm, and measured motion of the reference homepage: a dark, near-black editorial page with huge tight-tracked headlines, a fixed top navigation, a hero built around one bold ambition statement, an about block with count-up statistics, a three-pillar ecosystem section, an awards band, a collaborator logo wall, a large join call-to-action, and a multi-column footer. All copy, names, logos, and imagery are fictional placeholders; only the layout, palette, typography scale, and animation timings follow the reference.

## Rules

- One page only; navigation links point to in-page anchors or `https://placeholder.example/...` placeholder routes.
- Any email address shown must use the `.example` domain, for example `hello@meridiancommons.example`.
- Every image and video is a clearly labelled placeholder block (for example "Placeholder: founder portrait video"), never a hotlinked asset.
- Do not add a cookie banner, consent dialog, newsletter popup, or chat widget; none of those belong to this design.
- Keep the page near-black and white with one restrained sky-blue accent; do not introduce extra brand colours.
- Respect `prefers-reduced-motion`: reveals become instant and the logo marquee stops.
- Interactive elements need visible focus states and descriptive labels.

# Replica Specification

## §1 Palette and type

Measured palette (homepage styles only, seven values): page background near-black `#050505`; primary text and light surfaces white `#ffffff`; pure black `#000000` for deepest panels and text on white; soft sky accent `#87d4e6` used sparingly for highlights and the awards band glow; link blue `#0080ff` reserved for inline links; muted grey `#747373` for secondary copy and captions; raised panel charcoal `#121212` for cards sitting on the near-black background. Hairline dividers are white at very low opacity, and radial white glows fade from the top edge of dark sections.

Typography is a clean grotesque sans in the Inter family style: a display cut for headlines and a text cut for body copy, with a pixel-grid display face reserved for tiny eyebrow labels and numerals if available, otherwise the same sans in uppercase. Headlines are very large (around 56px and up on desktop), tight letter-spacing between -0.02em and -0.01em, sentence case for statements and lowercase for section eyebrows. Body copy sits around 16–20px, captions and nav labels around 12–13px, and stat numerals around 34–56px. Corners are mostly square; cards and media frames use small radii of about 8–15px.

## §2 Fixed navigation

A slim fixed header spans the top: a small symbol-plus-wordmark logo placeholder on the left, centred text links (Commons, Ecosystem, About, a hashtag-style campaign link, and a pill-shaped "Join the Commons" button), all in small white type over a transparent-to-black backdrop. On mobile the links collapse behind a menu button while the logo and join action stay visible. The header remains pinned for the whole scroll.

## §3 Hero

The hero fills the first viewport on near-black. A short eyebrow line introduces the organisation, then a giant two-line ambition statement in white, along the lines of "1,000 values-led ventures by 2030." Beneath it, one supporting sentence explains that the community connects faith-based founders to purpose, community, and capital, followed by a white pill button labelled "Join the Commons". A muted looping placeholder video or a soft radial glow sits behind or below the text; keep the text dominant and left-aligned within a wide container. Hero lines reveal on load with the staggered rise described in §8A.

## §4 Who we are and statistics

A lowercase eyebrow "who we are" opens the section. A large paragraph states that the organisation is a values-based venture philanthropy building an interconnected ecosystem across three dimensions: spiritual, worldly, and geographical. Below, three statistics sit in a row divided by hairlines: ventures supported, funds routed (shown as a dollar figure with an "M+" suffix), and venture network size. Each numeral counts up from zero when the row enters the viewport, with its label set in spaced lowercase letters underneath. Use fictional placeholder figures.

## §5 Ecosystem — three pillars

An oversized lowercase heading "ecosystem" anchors the section, followed by the statement "Three dimensions. One ecosystem." Three large linked rows or cards follow, each with a symbol placeholder, a pillar name, and a one-line description: a spiritual pillar teaching seven universal values one at a time; a worldly pillar following every supported venture stage by stage on a progress card; and a geographical pillar mapping every gathering that matters, whoever organises it. Rows brighten and their symbol shifts slightly on hover; the whole row is one link to a placeholder route.

## §6 Awards band

A contrasting band introduces an awards programme: a large heading such as "Meridian Awards", the statement "Strong ventures, made visible.", and a short paragraph explaining that the programme recognises ventures in set categories with one tier per growth stage, making strong ventures visible and connecting them to support. A placeholder video or image panel accompanies the text, and a text link leads to the awards placeholder route.

## §7 Collaborators, join call-to-action, and footer

A lowercase "our collaborators" heading and the line "Our ecosystem is made possible by:" introduce a wall of fictional partner logo placeholders, arranged as a slow horizontally scrolling marquee on desktop that loops seamlessly (timing in §8A) and pauses under reduced-motion settings. Next, a "join us" eyebrow precedes a very large "Join the Commons." statement with a prominent pill button. The footer closes the page with the logo placeholder, columns of links (Home, Join the Commons, Ecosystem, About, Awards, Contact, Terms, Privacy), social icon placeholders, and a copyright line with the current year. Footer links use placeholder routes only.

## §8A Motion Table

Timings below are measured from live animation events on desktop (1440×900) and mobile (390×844); easing is baked into dense keyframes, so implement with a smooth ease-out curve unless a row says linear. Anything not observed is marked not recorded rather than estimated.

| Trigger | Element | Effect | Duration | Delay / stagger | Easing |
| --- | --- | --- | --- | --- | --- |
| Page load | Hero eyebrow, headline lines, subcopy, button | Fade in while rising about 10px from near-zero opacity | 1000 ms | Staggered in 50 ms steps | Ease-out (baked keyframes) |
| Scroll into view | Section eyebrows and headings | Fade-and-rise reveal, some blocks rising about 25px | 1500 ms | 0–250 ms by position | Ease-out (baked keyframes) |
| Scroll into view | Large statement blocks and media panels | Slower fade-and-rise, panels travelling further | 2500 ms | Staggered up to about 1600 ms across a group | Ease-out (baked keyframes) |
| Scroll into view | Statistic numerals | Count up from zero while fading in | 3500 ms | Small stagger between the three stats | Ease-out |
| Scroll into view | Small labels, captions, link underlines | Quick fade or slide | 400 ms | 0 ms | Ease-out |
| Ambient | Collaborator logo marquee | Continuous horizontal loop, linear | 44667 ms per loop on desktop; 22333 ms on mobile | 0 ms, infinite iterations | Linear |
| Ambient | Slow background glow / hero media drift | Very slow opacity or position drift | 10000 ms | 0 ms | Linear |
| Hover | Nav links, pillar rows, buttons | Colour or opacity shift | not recorded | not recorded | not recorded |
| Click | Menu button (mobile) | Panel opens | not recorded | not recorded | not recorded |

Initial hidden states use opacity near zero with a 10px vertical offset for text and up to 200px for large panels before they settle; content must still be readable if scripts fail, so apply hidden states from script rather than markup.

## Responsive

Breakpoints follow the reference: wide desktop at 1200px and above, tablet between 810px and 1199px, and mobile below 810px. On tablet the three pillars and statistics tighten but stay in rows where space allows. On mobile (390px wide) everything stacks in one column: the hero statement wraps to three or four lines, statistics become full-width rows with hairline separators, pillar cards stack symbol-over-text, the logo marquee keeps looping at its faster mobile period, and the footer columns collapse into a single list. Page height is roughly 6100–6200px at both reference viewports, so keep section spacing generous rather than compressing the page. Touch targets stay at least 44px tall.

## What does not exist

- No cookie or consent banner, and no popup of any kind.
- No pricing table, checkout, or donation form on this page.
- No blog feed, news list, or testimonial carousel.
- No search box, language switcher, or dark/light mode toggle.
- No real partner logos, founder photos, or video files — placeholders only.
- No chat widget, sticky bottom bar, or back-to-top button.

## Build

Build a single static page with semantic landmarks (`header`, `main`, `section`, `footer`), one `h1` in the hero, and section headings in order. Implement reveals with an intersection observer that adds a visible class once per element, count-up numerals with requestAnimationFrame over the measured duration, and the marquee by duplicating the logo list and translating the track by half its width per loop. Placeholder media are labelled `div` blocks with descriptive text and the charcoal panel colour; the hero placeholder may be a muted autoplaying video element with a poster placeholder, but no external media URL. Keep all fictional copy in the spirit of the sections above without copying any real organisation's name, programme names, or partner identities.

## Verify

- At 1440×900 and 390×844 the page shows, in order: fixed nav, hero statement with join button, who-we-are paragraph, three count-up stats, ecosystem heading with three pillars, awards band, collaborators marquee, join statement, footer.
- Hero elements finish their staggered 1000 ms reveal shortly after load; scrolling triggers 1500 ms heading reveals and 2500 ms panel reveals exactly once per element.
- Statistic numerals animate from zero to their placeholder values over about 3500 ms.
- The logo marquee loops continuously and seamlessly, slower on desktop than on mobile, and stops with reduced motion enabled.
- No cookie banner or popup appears at any point; every link is an anchor or an `placeholder.example` placeholder, and any email uses `.example`.
- Keyboard focus is visible on all links and buttons, and text contrast on the near-black background meets WCAG AA.
