---
title: Tamsin Vale — Design Systems That Make Sense
sourceUrl: https://www.manulcosta.com/
siteType: Portfolio
author: agot
tags: portfolio, design-system, theme-playground, tokens, editorial
---

# Tamsin Vale — Design Systems That Make Sense

## Role

You are a senior front-end engineer and motion designer rebuilding a single-page portfolio for a fictional lead product designer who specialises in design systems and machine-assisted product work. The fictional designer is Tamsin Vale, based in the fictional city of Brindleford and open to senior and lead engagements. The page itself is the argument: it behaves like a living design system, with a component playground above the fold, a theme composer that restyles the whole page from a written prompt, token-driven colour and radius values, and case-study sections written in plain language. Every photograph, logo and client mark is a labelled placeholder box; no real person, company, product or place is reproduced.

Evidence note: motion rows labelled CDP were captured from the rendered page in a headless browser at 1920 by 1000 pixels with hovering, clicking and scrolling, plus a 390 by 844 pixel mobile pass. Rows labelled CSS or JS were measured in the served stylesheet and script bundles but were not all triggered during capture. The rendered capture reported several reveal animations with a zero-millisecond duration alongside their real stagger delays; those zero values are treated as a capture artefact and the measured script durations are used instead, as recorded in the motion table. No separate live visual inspection was available, so untriggered states are described from measured code values only.

## Goal

Build one self-contained page that proves its own thesis. Within one screen the visitor should understand three things: this designer works on tokens, components, templates and documentation; the portfolio can be re-themed live from a sentence; and the evidence is three recent enterprise engagements with real numbers. Scrolling is the primary interaction, but the playground is the hook: a dense, working panel of buttons, cards, menus, a calendar, a slider, a dialog and a toast, all restyling together when a theme changes. The page ends with six working principles, a large invitation and a quiet footer.

## Rules

- Fictional person, clients, city and copy throughout. The designer is Tamsin Vale of Brindleford. The three fictional clients are a model-platform company, a messaging-platform company and a learning-publishing group; never name a real company, product, tool vendor or city.
- No currency symbols or currency codes anywhere. Scale is expressed in years, counts and percentages only.
- Media are labelled placeholder boxes with subject and aspect ratio printed inside. The client logo strip uses fictional wordmarks drawn as text, never a real logo. No video element exists on the page; do not add one.
- Contact details use reserved example addresses only, for example hello@tamsinvale.example in running text, never placed at the end of a sentence before a full stop.
- Colour, radius and type are token-driven. Changing a theme changes custom properties, never component markup. Components must survive sharp corners, pill corners, a dark ground, a display serif, a handwriting face and a monospace face without layout breakage.
- Motion must honour reduced-motion preferences: durations collapse to 0.01 milliseconds, iteration counts collapse to one, smooth scrolling becomes automatic, and the logo marquee stops entirely.
- Keyboard access is mandatory: a skip link first, visible focus rings, escape closes menus, dialogs and the theme composer, and every playground control is a real button, input or slider.
- The theme composer never sends text to a real service in this replica. It matches the prompt against a local table of example themes and applies the nearest one, with an honest unavailable message when nothing matches.

## Replica Specification

One page: a sticky navigation bar, a hero split between statement and playground, a statistics band, selected work with three case rows, an experiences list, an approach section with six principles, a closing invitation and a footer. Page padding is 30 pixels horizontally on desktop sections and 16 pixels in the mobile navigation. Section vertical padding is 90 pixels for work, experiences and approach, 80 pixels for the footer and 40 pixels for the statistics band. The playground panel is 460 pixels tall on small screens and 520 pixels tall from the 640 pixel breakpoint upward. The rendered page height measured 4332 pixels at 1920 by 1000 and 6130 pixels at 390 by 844, with no horizontal overflow at either width.

The narrative order is fixed: navigation, hero with playground, statistics, selected work, experiences, approach, invitation, footer. Anchor links scroll to work, experiences, approach and contact, with an 8rem scroll margin so section heads clear the sticky bar.

## §1 Palette and type

Palette, measured from the served stylesheet custom properties. The default theme is near-monochrome; colour arrives only through themes and brand swatches.

- Background #FAFAFA in the light theme and #0A0A0A in the dark theme.
- Foreground #000000 light, #FFFFFF dark. Secondary foreground #8F8F8F light, #999999 dark.
- Border #292929 in both themes, used at 40 to 50 percent alpha for hairlines.
- Icon grey #A1A1A1. Card background #F0F0F0 light, #161616 dark.
- Control border #727272 light, #999999 dark. Selection inverts foreground and background exactly.
- Accent equals foreground in the default theme, so primary buttons are black on white or white on black until a theme supplies a brand accent.
- Playground brand swatches measured inline: black #000000, ember #E85D3A, indigo #5B6BF0, lime #AAFF00, amber #FFD000 and plum #B04A9B.
- The theme transition token is 180 milliseconds ease-out, applied to background colour, text colour, button background and button shadow whenever a theme changes.

Type is a humanist sans for both display and body in the default theme, with a large library of alternative faces loaded for themes: a rounded sans, a handwriting face, a display serif, a blackletter face, a condensed poster face, a script face, a comic display face, a high-contrast serif, a monospace face and several novelty display faces. Substitute free equivalents with similar proportions; the point is that one token swaps the whole voice of the page. A Georgia serif stack and a system monospace stack are the theme fallbacks.

- Hero headline clamp(42px, 7vw, 88px), weight 700, line-height 0.98, tracking minus 0.03em. It rendered at 88 pixels on desktop and 42 pixels on the 390 pixel mobile pass.
- Section headline clamp(32px, 5vw, 56px), weight 700, line-height 1.05, tracking minus 0.02em. The experiences headline is clamp(36px, 4vw, 48px), weight 600, tracking minus 0.03em.
- Case title clamp(22px, 3vw, 32px), weight 600, line-height 1.15. Principle title 20 pixels, weight 600, line-height 1.25.
- Statistic numeral 42 pixels, line-height 1, tracking minus 0.04em.
- Body and interface text runs 9 to 16 pixels in the playground and 14 to 16 pixels in editorial sections, with 11 and 12 pixel uppercase labels at 0.04 to 0.08em tracking. Line-height is 1.5 for body copy and 1.35 for list entries.
- The second hero line is outlined text: transparent fill with a 1.5 pixel text stroke in the foreground colour.

Breakpoints measured in the stylesheet: 640, 768, 1024, 1280 and 1536 pixels, plus hover-capable, reduced-transparency and reduced-motion queries. Radius tokens vary by theme: button radius 0, 6 or 22 pixels across measured themes, card radius 14, 20 or 22 pixels, control radius 10 or 12 pixels or a full pill at 9999 pixels, and a playground radius fallback of 20 pixels.

## §2 Navigation

A sticky bar at the top, full width, background in the page colour with a glass treatment in themed states. Left: a monogram block reading TV beside the name Tamsin Vale. Centre or right: four links, Work, Experiences, Approach and Contact, each 14 pixel display type. Right: a braces icon button that opens the token inspector and a pill button labelled Theme studio that opens the theme composer. On mobile the links collapse behind a three-line menu trigger whose lines morph into a close mark; the middle line fades out while the outer lines rotate into an X over 240 milliseconds. Hovering a navigation link drops its opacity, measured as a 150 millisecond opacity transition in the rendered capture. The bar keeps 30 pixels of horizontal padding and 30 pixels of top padding on desktop, 16 pixels on mobile.

## §3 Hero and component playground

The hero opens with an eyebrow label: Lead product designer, design systems, machine-assisted workflows. The headline reads, in two stacked lines, I make complex products, then make sense in outlined type. Under it, two sentences: I work on the parts of a product most people never see: tokens, components, templates and the documentation that explains them. When those are clear, teams build faster and automated tools stop guessing. Two actions follow: a primary pill, Explore selected work, scrolling to the work section, and a quiet professional-network link rendered as a placeholder label.

Beside or above the statement sits the component playground, introduced by the line: This portfolio is a living design system. Try creating a theme with a prompt. A prompt card shows an example request in full: Imagine a new theme. Make this portfolio feel like a retro arcade. Use a dark background, electric lime, a monospace face, sharp corners and a subtle grid. A button labelled Try in theme studio carries that prompt into the composer. A pause-motion toggle sits in the playground chrome and freezes its ambient animation.

Inside the panel, a dense collage of working components proves the system: a primary button with an edit-props popover showing an auto-layout toggle set to On and a spacing value of 62; a component card with an image placeholder and Details and Add actions; a tab row reading Overview, Specs and Docs; a publish dialog titled Publish component with the line Review before shipping to the library, a slot area, and Cancel and Confirm buttons; a toast reading Changes saved, design tokens updated successfully, with a close mark; a token card marked DS listing colour, spacing and radius; a month calendar for August 2026 with weekday initials and days 1 to 31; a context menu for a button offering Edit props, Duplicate, Rename, Copy as code, Inspect tokens and Delete, each with a keyboard shortcut hint; a slider filled to 62 percent; and brand swatches in the six measured colours. Every control restyles when the theme changes, because every control reads the same tokens.

## §4 Theme composer and token inspector

The theme composer is a chat-like panel. It offers example themes as selectable prompts, a text field labelled Describe your theme, and a conversation area. Choosing an example or submitting a matching prompt applies the theme to the whole page: background, foreground, accent, radius and typeface change together over the 180 millisecond theme transition, and a confirmation names what changed. A prompt that matches nothing returns an honest message that the theme chat is unavailable and suggests choosing an example; a failed connection returns a check-your-connection message. A brand selector offers light, dark and brand modes, and switching brand colour asks, in the playground copy, whether the button follows the new brand, answered by using the brand action colour with its matching text token.

The token inspector, opened from the braces button, lists the live custom properties: background, foreground, secondary foreground, border, card background, accent, control border, radius tokens and font tokens, with their current values. It is a read-only audit surface; editing happens through themes, not by typing values.

## §5 Statistics band

A bordered band with three statistics in a row on desktop, stacking on mobile: 20 years shaping digital products; 5+ years focused on design systems; 3 recent enterprise engagements. Numerals are 42 pixels with the label beneath in secondary foreground. The band has a top and bottom hairline at 40 percent border alpha and 40 pixels of vertical padding. Each statistic rises 12 pixels and fades in on first view, staggered by 80 milliseconds per item over 450 milliseconds.

## §6 Selected work

Section head: a label reading Selected work, the headline Three recent projects, and a lead line explaining that some details stay vague because of confidentiality agreements, but the numbers are real. Three case rows follow, each a full-width link card with a top hairline, 32 pixels of top padding and a two-column grid on desktop at a 0.9 to 1.1 ratio. Each row carries the fictional client type, year, an uppercase category, a large index numeral 01, 02 or 03, an uppercase discipline line, a case title, a two-sentence summary, four tag chips, and two links: Read the approach and View full case. A fictional wordmark strip runs as a slow marquee beneath or beside the rows.

1. Model-platform company, 2026, machine-native workflows. Discipline: design systems, design-tool and code parity, tooling. Title: Making the design file match the code. Summary: auditing component libraries against production, fixing what had drifted, and building a plugin and interactive playgrounds so the checks could be repeated. Tags: component architecture, design-code alignment, library audits, playgrounds and plugins.
2. Messaging-platform company, 2025 to 2026, two mobile platforms. Discipline: architecture, templates, machine readiness. Title: Getting a design system ready for automated builders. Summary: reorganising every template library, fixing both mobile platforms against code and rewriting the documentation, so the same prompts stopped inventing components that already existed. Tags: template libraries, platform audit, documentation template, evaluation suites.
3. Learning-publishing group, 2025, global rebrand. Discipline: foundations, multibrand, governance. Title: One rebrand, six product systems. Summary: a new brand had to reach six product systems at very different stages, so the work designed shared tokens and three ways to adopt them, and no team had to migrate all at once. Tags: token architecture, variables, component hierarchy, documentation.

Case rows rise 24 pixels and fade in on first view, staggered by 60 milliseconds per row over 500 milliseconds, triggered when the row is 60 pixels inside the viewport edge, once only.

## §7 Experiences and approach

Experiences is a list under a 48 pixel headline: five rows, each with a year, a role and a fictional employer type. 2026, design system consultant, model-platform company. 2025, design system consultant, messaging-platform company. 2023, lead designer for design systems, mapping-software company. 2023, senior design system designer, connected-vehicle company. 2022, senior design system designer, fitness-apparel company. Rows sit in a grid of up to four columns with 56 pixel row gaps; each rises 14 pixels and fades in, staggered by 40 milliseconds over 400 milliseconds.

Approach opens with the label How I work, the headline What I do on every project, and a lead line about habits that held up across very different teams. Six principles follow in a two-column grid on medium screens and three columns on extra-large, each with an index, a slash separator, a category, a 20 pixel title and a short paragraph:

1. Naming. Name things by what they are for. Surface and on-surface still work after a rebrand; a colour name does not. Names are cheap to get right early and expensive to fix later.
2. Structure. Make it obvious where things belong. Foundation, component, pattern or template: if a team cannot tell which one they are looking at, they will build their own.
3. Adoption. Give teams more than one way in. Some products can take the full toolkit and some can only update their colours; both count as progress.
4. Accessibility. Put accessibility in the tokens. When contrast pairs are defined at token level, many accessibility problems never get built in the first place.
5. Code. Check production before changing the design file. Look at how a component really behaves first; often the design file is the thing that is out of date.
6. Machine readiness. Write documentation an automated builder can follow. The same prompts give better results once the docs say when to use a component and when not to; people benefit too.

Principle cards rise 18 pixels and fade in, staggered by 50 milliseconds over 450 milliseconds. A closing statement card follows, filled with the brand accent: More and more, the design system is what automated tools build with. So it has to be written clearly enough for a model to follow, and reviewed by people who know what good looks like. It rises 16 pixels over 500 milliseconds.

## §8 Invitation and footer

The footer doubles as the contact section, separated by a top hairline with 80 pixels of vertical padding. Headline: Working on a design system? Two links follow, a professional-network placeholder and an email link using the reserved example address given in the rules. Beneath, the name Tamsin Vale and the line: Based in Brindleford. Open to senior and lead work. The whole footer block rises 16 pixels and fades in over 500 milliseconds on first view.

## §8A Motion Table

Trust order is CDP rendered first, then CSS measured, then JS literal. Library means the measured implementation approach; every row also names a free alternative with the same values. Reduced-motion fallback for every row is the global rule: durations and delays collapse to 0.01 milliseconds, iterations to one, smooth scrolling off, marquee stopped, and content visible in its final state without any reveal.

| # | Element and trigger | From to | Duration, delay, stagger | Easing | Scroll behaviour | Source | Library and free alternative |
|---|---|---|---|---|---|---|---|
| 1 | Navigation link hover, pointer enters link | Opacity 1 to 0.7 and back on leave | 150ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) | None; bar is sticky | CDP, 2 rendered events | CSS transition; free alternative is the same CSS transition |
| 2 | Theme swatch selection ring, click on a brand swatch | Scale 0.8 to 1, opacity 0 to 1; exit reverses | Spring, rendered at 580ms, delay 0ms | Spring stiffness 400, damping 25; rendered easing reported linear | None | CDP 1 event, JS spring values | Motion-style spring; free alternative is a WAAPI keyframe pair with the same spring approximated by cubic-bezier(0.22, 1, 0.36, 1) over 400ms |
| 3 | Statistic items, first scroll into view | TranslateY 12px to 0, opacity 0 to 1 | 450ms, stagger 80ms per item, delays 0, 80, 160ms | Ease-out, rendered as ease-out | Once only, viewport margin minus 40px | CDP delays with JS duration; CDP duration reported 0ms as an artefact | Motion while-in-view; free alternative is IntersectionObserver plus CSS transition with identical values |
| 4 | Case rows, first scroll into view | TranslateY 24px to 0, opacity 0 to 1 | 500ms, stagger 60ms per row | Ease-out | Once only, viewport margin minus 60px | CDP delays 60, 120ms with JS duration; 0ms duration treated as artefact | Motion while-in-view; free alternative is IntersectionObserver plus CSS transition |
| 5 | Experience rows, first scroll into view | TranslateY 14px to 0, opacity 0 to 1 | 400ms, stagger 40ms, delays 40 to 160ms | Ease-out | Once only, viewport margin minus 40px | CDP delays with JS duration; 0ms duration treated as artefact | Motion while-in-view; free alternative is IntersectionObserver plus CSS transition |
| 6 | Principle cards, first scroll into view | TranslateY 18px to 0, opacity 0 to 1 | 450ms, stagger 50ms, delays 50 to 250ms | Ease-out | Once only, viewport margin minus 40px | CDP delays with JS duration; 0ms duration treated as artefact | Motion while-in-view; free alternative is IntersectionObserver plus CSS transition |
| 7 | Statement card and footer block, first scroll into view | TranslateY 16px to 0, opacity 0 to 1 | 500ms, delay 0ms | Ease-out | Once only | JS literal; not separately captured | Motion while-in-view; free alternative is IntersectionObserver plus CSS transition |
| 8 | Theme change, composer applies a theme | Background, text, button background and shadow cross-fade between token values | 180ms, delay 0ms | ease-out | None | CSS token --theme-transition | CSS transition on custom-property consumers; free alternative is the same CSS |
| 9 | Generic interface transitions, hover and state change | Colour, background, border, opacity, transform, shadow and filter between states | 150ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) | None | CSS utility classes for all, colours, opacity and transform variants | CSS transition; free alternative is the same CSS |
| 10 | Slow interface transition variant | Same properties as row 9 | 500ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) | None | CSS duration utility | CSS transition; free alternative is the same CSS |
| 11 | Mobile menu trigger, tap | Three lines morph to a close mark; middle line opacity 1 to 0, outer lines rotate | 240ms, delay 0ms | cubic-bezier(0.22, 1, 0.36, 1) | None | CSS path transition and JS path animation with the same values | Motion path animation; free alternative is CSS transform on three spans with identical timing |
| 12 | Light and dark toggle icon, click | Rotate minus 45 degrees to 0 entering, 0 to 45 degrees leaving, opacity 0 to 1 | 200ms, delay 0ms | Default ease-out | None | JS literal | Motion; free alternative is a CSS transition on the icon wrapper |
| 13 | Client wordmark marquee, ambient loop | TranslateX 0 to minus 50 percent of track width, then loop | 32000ms per loop, delay 0ms, infinite | linear | Pauses on hover; stops under reduced motion | CSS keyframes logo-marquee | CSS animation; free alternative is the same CSS animation |
| 14 | Loading pulse, ambient | Opacity 1 to 0.5 at the midpoint and back | 2000ms, delay 0ms, infinite | cubic-bezier(0.4, 0, 0.6, 1) | None | CSS keyframes pulse | CSS animation; free alternative is the same CSS animation |
| 15 | Playground ambient motion, pause toggle | Ambient component motion freezes and resumes | Not measured as a single duration | Not applicable | None | JS behaviour; toggle observed in rendered text | A paused class that sets animation-play-state paused; free alternative is the same class |
| 16 | Anchor scrolling, navigation click | Page scrolls to section with 8rem scroll margin | Browser smooth-scroll duration, not measured | Browser default | Smooth unless reduced motion, then automatic | CSS scroll margin and reduced-motion rule | Native anchor scrolling; free alternative is the same native behaviour |

Filled rows: 14 of 16 carry a measured or rendered duration. Rows 15 and 16 describe real behaviour without a measured duration and are recorded honestly as unmeasured. One rendered event with a zero-millisecond duration and a linear easing ramp had no identifiable node and is excluded as a capture artefact.

## Responsive

At 390 by 844 the page measured 6130 pixels tall with no horizontal overflow and the hero headline at its 42 pixel floor. Navigation padding drops to 16 pixels and links collapse behind the menu trigger. The playground is 460 pixels tall on small screens and 520 pixels from 640 pixels upward. Statistics, case rows, experiences and principles stack to one column, then widen at 640, 768, 1024 and 1280 pixels: principles reach two columns at 768 and three at 1280, experiences reach four columns at 640, and case rows split 0.9 to 1.1 at 1024. Section padding stays 30 pixels horizontally and 90 pixels vertically even on mobile, so the editorial rhythm does not compress; only the navigation and grids adapt. Hover-only affordances, including the marquee pause and link opacity, must have tap and focus equivalents.

## What does not exist

- No video, canvas or WebGL anywhere on the page. The playground is DOM components, not a rendered scene.
- No real theme service in this replica: no network call, no account, no saved theme on a server. Prompt matching is local and finite.
- No blog, no case-study sub-pages, no contact form, no newsletter field and no footer sitemap. Case links point to placeholder destinations.
- No pricing, no availability calendar widget for visitors and no booking flow. The calendar inside the playground is a component specimen, not a scheduler.
- No dark-mode operating-system sync claim beyond the light, dark and brand modes in the composer; the default theme is light and near-monochrome.
- No search field, no filtering of the work list and no pagination. Three cases are the whole archive.

## Build

Build as a single page with token-driven CSS custom properties at the root: background, foreground, secondary foreground, border, icon, card background, accent, on-accent, control border, selection pair, three radius tokens, font tokens and the 180 millisecond theme transition token. Themes are data objects that set those properties plus a typeface choice; example themes include a retro arcade theme with dark ground, lime accent, monospace type, sharp corners and a subtle grid, and a soft rounded theme with pill controls. Components consume tokens only, so a theme change is one property swap followed by the measured cross-fade.

Structure the markup as sticky navigation, main with hero, statistics, work, experiences and approach sections, and a footer contact section, with a skip link first. The playground is a labelled region containing the prompt card, pause toggle and the component collage; each specimen is a real control with its own popover, dialog, menu or toast behaviour, and escape closes the topmost layer. The theme composer and token inspector are dialogs with focus trapping and return focus to their triggers.

Implement reveals with an intersection observer at a minus 40 pixel root margin, minus 60 pixels for case rows, firing once, applying the measured translate and opacity values with per-item stagger delays. Implement the marquee as a duplicated track translating to minus 50 percent over 32000 milliseconds linear infinite, pausing on hover. Honour reduced motion with the global collapse rule and by rendering reveal targets in their final state immediately.

## Verify

- Header check: fictional title, exact source address, official site type, author and five tags on one line.
- Sanitisation sweep: no real person, company, product, tool vendor or city name outside the source address; fictional names only; reserved example address never ends a sentence.
- Token check: switching light, dark, brand and example themes changes background, foreground, accent, radius and typeface together over 180 milliseconds, and no component keeps a hard-coded colour.
- Motion check: navigation hover at 150 milliseconds, swatch ring spring near 580 milliseconds, reveals at 400 to 500 milliseconds with 40 to 80 millisecond staggers, menu morph at 240 milliseconds, marquee loop at 32000 milliseconds pausing on hover.
- Reduced-motion check: durations collapse to 0.01 milliseconds, marquee stops, reveals show final states, anchor scrolling is automatic.
- Responsive check: 390 pixel width has no horizontal overflow, hero at 42 pixels, playground 460 pixels tall; 1920 pixel width has hero at 88 pixels and playground 520 pixels tall.
- Keyboard check: skip link first, every playground control reachable, escape closes menu, dialog, composer and inspector in stack order.
- Honesty check: unmeasured rows stay labelled unmeasured, the zero-millisecond capture artefact is not presented as a real duration, and no video or network theme service is claimed.
