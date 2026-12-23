---
title: Lumenstory — A Creative Technology Studio
sourceUrl: https://method.digital/
siteType: Agency & Studio
author: tole
tags: creative-technology, immersive, portfolio, studio, gradient
---
# Lumenstory — A Creative Technology Studio

## Role
You are a senior front-end builder recreating a single-page studio homepage for a fictional creative technology practice. Build a polished, static, responsive page with semantic HTML, one stylesheet, and a small amount of vanilla JavaScript for the mobile menu, the category filter affordance, and the project-link page transition described below. Do not use a framework, a build step, external fonts, external images, external video, analytics, or a backend. Every visual asset is a labelled placeholder box drawn with CSS.

## Goal
Present Lumenstory as a studio that turns stories into memorable interactive experiences across screens, rooms, and play. Within the first screen a visitor should feel scale and colour: a full-viewport violet gradient field, an enormous uppercase headline, a short plain-spoken promise, and a reel link. Scrolling should move through a confident statement, five practice categories, four selected projects with large imagery, four focus areas, two latest stories, and a warm pale-gradient invitation to start a project together. The page must feel editorial and playful at once — huge tight type, small uppercase labels, pill outlines, tiny coloured category dots, generous side margins, and alternating dark-on-light and light-on-colour bands. Every name, project, date, address, and claim in this specification is fictional and must be used as written or replaced only with equally fictional material.

## Rules
- Build one page only. Navigation items may point to in-page anchors or to fictional `.example` addresses; they must not open a real service.
- Use labelled placeholder boxes for every photograph, video frame, logo mark, icon, cursor-glow blob, and project image. A placeholder is a visible box with a short label such as "Placeholder: hero showreel frame"; never hot-link media and never leave an empty image frame.
- Do not add a cookie banner, consent dialog, chat widget, newsletter pop-up, countdown, fake notification, or social-proof toast. None of those belongs on this page.
- Keep the fictional brand name Lumenstory throughout. Do not introduce real companies, real places presented as the studio's home, real clients, real social networks, or real people.
- Links use `https://lumenstory.example/` paths and email uses addresses at `lumenstory.example`. Project cards link to `https://lumenstory.example/work/` paths with fictional slugs.
- Motion must match the measured timings in §8A. Where a timing is marked "not recorded", do not invent a duration; either omit that motion or make the state change immediate.
- Respect `prefers-reduced-motion`: remove the page-transition expansion, make the mobile menu change immediate, and keep all content visible without scroll-triggered hiding.
- Keep focus visible on every link and button. The mobile menu button must expose its expanded state, close on Escape, and return focus to the button when closed by keyboard.
- Copy must stay short, warm, and confident. Avoid jargon about synergy, disruption, or end-to-end transformation.

# Replica Specification

## §1 Palette and type
Use only these measured colours, plus ordinary black and white described in words where a neutral is unavoidable:
- Near-black ink: `#0d0d11` — body text on light bands, dark headings, outlines, and the footer ground accents.
- Violet field: `#5645f6` — the bright end of the hero gradient and the main accent for links on light ground.
- Deep violet: `#5f59b9` — the darker end of the hero gradient at a 110-degree angle.
- Pale lemon: `#fef299` — the bright end of the closing invitation gradient.
- Soft peach: `#fee1bf` — the warm end of the closing invitation gradient.
- Midnight navy: `#001774` — a deep band colour used sparingly behind one statement area and in gradient transitions.
- Blossom pink: `#fdc0e1` — a soft accent for category dots, small highlights, and the light end of the navy-to-pink gradient band.

Gradients are part of the identity here, unlike a flat corporate page: the hero is a 110-degree linear gradient from the violet field to the deep violet; the closing invitation is a 110-degree linear gradient from pale lemon through a near-white warm midpoint described in words to soft peach; one mid-page band may run from midnight navy toward blossom pink at roughly 130 degrees. Do not add extra hues. Category dots that need variety use the violet, pink, lemon, peach, and navy above rather than new colours. Shadows are rare and soft; separation comes from colour fields, hairline rules, and space.

Typography is by character, not by named family. The main voice is a clean humanist sans with sturdy regular, medium, bold, and extra-bold weights, used for almost everything. A contrasting elegant serif with italic appears only for occasional emphasised words inside large statements, giving a literary flicker against the sans. Display headlines are uppercase, extra-bold, very tight: letter spacing around minus five percent, line height about 0.9, sized in viewport units so the hero wordmark-scale headline spans most of the width — roughly eleven percent of viewport width on desktop, stepping to about ten percent and then to large fixed sizes on small screens. Secondary display lines sit around five percent of viewport width with letter spacing near minus three percent and line height near 1.1. Section labels are uppercase, bold, letter-spaced slightly, around one and a quarter percent of viewport width on desktop and about eighteen pixels on mobile. Lead paragraphs are around one and two-fifths percent of viewport width on desktop, capped near thirty-five characters per line, becoming sixteen to eighteen pixels with about twenty-three pixels line height on mobile. Body and caption text is mainly sixteen pixels, with fourteen to fifteen pixels for dense footer copy. Navigation links are small, uppercase, medium weight, letter spacing about four percent. Buttons are small uppercase text inside pill outlines with wide horizontal padding, roughly sixteen by forty pixels.

Layout rhythm: full-width bands with side padding of about 7.14 percent of viewport width on desktop, narrowing to about two rem and then one rem on small screens. Full-screen sections use a minimum height of one viewport height with top padding around six to twelve rem and bottom padding around six rem. Content often sits low in its band, anchored toward the bottom-left, with the label above and the statement below. Corner radii are mostly extreme or none: pills, dots, and circular buttons are fully rounded at a one-hundred-pixel radius, while image frames and colour bands are square-cornered. Category dots are tiny eight-pixel circles with a small right margin. Hairline rules are one pixel, white on colour and ink on light ground, sometimes thickening visually to a short underline beneath links.

## §2 Header and navigation
A slim header overlays the top of the hero, transparent over the violet field. Left: a placeholder logo box labelled "Placeholder: Lumenstory wordmark" beside the word Lumenstory in white. Right: four uppercase text links — "Work", "About", "Latest", "Contact" — spaced about thirty-two pixels apart, each with a one-pixel underline rule beneath it that is present as a quiet line. Link colour changes over 600 ms with ease on hover and when the header sits over light bands the links turn ink-dark; that colour change is the page's most repeated measured motion, so keep it smooth and unhurried rather than snappy. The header does not need a background bar, a shadow, or a shrink-on-scroll state; none is specified, and any such change is not recorded.

On narrow screens the four links collapse behind a hamburger control at the top-right: three short lines in a compact button. Opening the menu slides the navigation panel in by transform over 400 ms with ease; the panel lists Work, About, Latest, and Contact in large bold type, around twenty-four to thirty-four pixels, left-padded, stacked with generous tap targets. While the menu is open the page behind it does not scroll. Closing reverses the same transform; do not add a separate invented duration for the close. The menu button must be a real button with an accessible name such as "Open menu" that updates to "Close menu", with expanded state announced.

## §3 Hero — violet field and showreel frame
The first screen is a full-viewport band filled with the 110-degree violet gradient, overflow hidden, with side padding matching the global rhythm. Behind or within the gradient sits a large placeholder box labelled "Placeholder: hero showreel frame — moving colour and light", representing an autoplaying muted looping showreel; in this build it is a still labelled box, never an actual video file, and it must not autoplay sound. Five soft blurred glow blobs drift as decoration near the centre of the field, rendered as labelled placeholder discs with blurred edges in the palette colours; their exact drift timing is not recorded, so render them statically or move them only under a clearly decorative, reduced-motion-safe treatment with no invented duration claimed in code comments or copy. They sit behind text and never intercept clicks.

Content anchors low-left. A huge uppercase headline reads "We light up minds" across two lines, white, extra-bold, line height about 0.9, with a small superscript numeral tucked at the end of the first line like a footnote marker reading "35" — treat it as a playful typographic detail, not a statistic. Beneath it, a lead paragraph capped near thirty-five characters per line reads: "We're a creative technology studio turning good stories into experiences people remember." Below that, a pill-outline link in white reads "Watch our reel" and points to `https://lumenstory.example/reel`. The pill's text colour changes over 300 ms on hover; its fill behaviour beyond that is not recorded, so keep any fill change tied to the same 300 ms or omit it.

Entrance motion for hero text is not recorded as a measured duration in the evidence used here. Render hero content visible immediately; do not hide it behind a loader, a fade gate, or a scroll trigger. There is no preloader, spinner, or percentage counter on this page.

## §4 Statement band
After the hero, a light band carries a two-part statement. First, a large display line, ink on white, extra-bold with tight spacing, reads: "We dream, design, build and deliver the unforgettable." One word — "unforgettable" — may be set in the elegant serif italic for contrast. Beneath it, a narrower paragraph reads: "Stories take a million shapes. Lumenstory can bring yours to life as an immersive, memorable experience across screens, spaces, and play." A text link with a one-pixel underline reads "Find out more" and points to `https://lumenstory.example/about`. The band's background colour, if it shifts as sections alternate, transitions over 400 ms with a strong ease-out curve, cubic-bezier(0.23, 1, 0.32, 1); that is the measured section-band timing and should be reused wherever a whole band changes colour.

Keep this band airy: top padding around six rem, the statement occupying roughly the left two-thirds on desktop, and nothing else competing — no logos, no stats row, no testimonial.

## §5 Practice categories row
A row of five category links sits on a light ground, each pairing a tiny eight-pixel coloured dot with an uppercase label: "Digital", "Spaces", "Immersive", "Games", and "Other". Dots use the palette in rotation — violet, blossom pink, pale lemon darkened only by its border if needed for visibility, soft peach, and midnight navy. Each item is a link to a fictional filtered work path such as `https://lumenstory.example/work/digital`. Hover colour behaviour for these specific items is not recorded; either leave them static apart from the global link border-colour change over 600 ms, or omit hover change entirely. Do not invent a dot-grow or label-slide animation.

On mobile the five items wrap into two rows with comfortable gaps; dots stay eight pixels and labels stay uppercase. The row acts as a contents list for the work below, not as a working filter that hides projects — selecting one navigates, it does not toggle the grid in place. Any in-page filtering behaviour is not recorded and must not be added.

## §6 Selected projects
A section label in uppercase bold reads "Selected projects". Below it, four project entries stack in a single column of large entries rather than a tight card grid; each entry is a full-width link block. Each entry contains a wide image placeholder with a minimum height around half the viewport width on desktop, labelled for its fictional project, then a row beneath with the project title in large bold type — around four and a half percent of viewport width on desktop, stepping to about six and two-fifths percent on smaller screens, line height near 1.12 — a one-sentence description in the lead-paragraph size, and a "View project" link label with a hairline underline.

The four fictional projects, in order:
1. "Harbourlight Atlas" — "A ground-breaking online voyage that lets students sail a coastline of stories." Placeholder label: "Placeholder: Harbourlight Atlas — glowing coastline map".
2. "The Paper Aquarium" — "Discover your inner artist inside a tank of folding, floating paper fish." Placeholder label: "Placeholder: The Paper Aquarium — paper fish in blue light".
3. "Lantern Path" — "A walking tour that brings a harbour town's history to life through location-based augmented reality and mixed media." Placeholder label: "Placeholder: Lantern Path — lanterns along a waterfront".
4. "Down to the Deep" — "Journey to the depths of the ocean with a fictional aquarium's night-time explorers." Placeholder label: "Placeholder: Down to the Deep — divers and jellyfish light".

Each entry also carries one or two category dots with labels drawn from the five practices, placed near the title. Image frames are square-cornered and overflow hidden; any image zoom on hover is not recorded, so keep placeholders static on hover. Clicking a project triggers the page transition in §10 before navigation; keyboard activation must work identically, and modified clicks that open a new tab must bypass the transition and behave normally.

After the four entries, a centred invitation block reads "Explore more of our favourite projects" in large display type, again with a small superscript "35" detail, above a pill-outline link reading "Our work" pointing to `https://lumenstory.example/work`. The pill text colour changes over 300 ms on hover, matching the other pills.

## §7 Focus areas
Four focus-area blocks follow, each with a large uppercase heading, a short paragraph, and a "Learn more" underlined link. On desktop they may sit in a two-by-two arrangement or a staggered column with wide gaps; on mobile they stack. Headings use the secondary display size, extra-bold, tight spacing. The four fictional areas:
1. "Digital" — "We create intuitive websites and apps for connected devices, putting your story right at a visitor's fingertips." Link: `https://lumenstory.example/focus/digital`.
2. "Immersive" — "We use augmented and virtual reality to astonish audiences and transport them to new worlds." Link: `https://lumenstory.example/focus/immersive`.
3. "Spaces" — "We use creative technology to transform how people interact with galleries, exhibitions, and public spaces." Link: `https://lumenstory.example/focus/spaces`.
4. "Games" — "We make simple, joyful, beautiful games that help people learn, grow, and relax through play." Link: `https://lumenstory.example/focus/games`.

Each block carries its category dot beside the heading. Paragraphs cap near thirty-five characters per line on desktop. "Learn more" underline border colour changes over 600 ms, matching the global link timing; no arrow-slide is recorded, so do not add one.

## §8 Latest stories
A section label reads "Latest". Two story entries follow, each with an image placeholder of moderate height — around twenty-two percent of viewport width on desktop, taller relative to width on mobile — a small date line, a bold title, and a two-sentence summary. The whole entry is a link to a fictional story path.
1. Date: "March 2026". Title: "The Night Ferry Series Is Coming Soon". Summary: "Lumenstory and a fictional safety charity are bringing back a beloved animated series about kids staying safe online, rebuilt for a new generation of small screens." Placeholder: "Placeholder: Night Ferry characters on a moonlit boat". Link: `https://lumenstory.example/latest/night-ferry`.
2. Date: "September 2025". Title: "A Cat Named Biscuit Shows Off the Magic". Summary: "Bringing Biscuit to life through playful technology: the world's most curious fictional cat responds to your actions with his own, inside a shopping-centre activation." Placeholder: "Placeholder: Biscuit the cat beside a glowing screen". Link: `https://lumenstory.example/latest/biscuit`.

Dates use the caption size; titles use the project-title scale reduced one step. There is no newsletter form, no tag cloud, and no pagination in this section.

## §9 Closing invitation and footer
The closing band is a full-height-feeling section on the pale lemon-to-peach gradient, ink text, content anchored low-left. A huge display headline reads "Let's make something together" with the superscript "35" detail once more. Beneath it, two short paragraphs: "Got a story to tell, a creative problem to solve, or an opportunity to explore?" and "We're already excited, so let's get together and talk." A pill-outline link in ink reads "Get in touch" and points to `https://lumenstory.example/contact`; its text colour changes over 300 ms on hover.

The footer sits on white or ink ground with hairline separation. It contains two contact blocks: "New business" with `hello@lumenstory.example`, and "General enquiries" with `studio@lumenstory.example`. Below, a bottom row reads "© 2026 Lumenstory Studio. All rights reserved." on the left and quiet text links "Cookies" and "Privacy policy" on the right, pointing to `https://lumenstory.example/cookies` and `https://lumenstory.example/privacy`. These are plain links only — they must not open a consent banner or dialog on this page. Footer link colour changes over 600 ms with ease, matching navigation. Social icons, if shown at all, are circular placeholder boxes labelled "Placeholder: social icon" with generic accessible names; their background colour changes over 200 ms on hover. Keep the footer compact, with caption-size text and generous top padding.

## §10 Project-link page transition
When a project entry in §6 is activated with an ordinary click or keyboard Enter, run a short exit transition before navigating to the fictional project path: the header fades to transparent over 100 ms with a power1-out ease, while a centred placeholder panel labelled for the destination project expands from half the viewport width and half the viewport height, starting transparent, over 350 ms with a power2-out ease. Navigation happens when the expansion completes. If the visitor prefers reduced motion, or uses a modifier key, or the destination is an in-page anchor, skip the transition entirely and navigate immediately. The transition must never trap the visitor: if anything fails, navigation proceeds anyway. No other element on the page uses this expansion.

## §8A Motion Table
Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals, then impression. Anything not observed is written as not recorded and must not be given an invented duration.

| Element / trigger | Effect | Duration | Easing | Source |
|---|---|---|---|---|
| Navigation links, hover and band change | Text colour change | 600 ms | ease | Rendered, desktop |
| Navigation links, resting rule | Border colour change | 600 ms | ease | Stylesheet |
| Mobile navigation panel, menu button | Transform slide | 400 ms | ease | Rendered, mobile |
| Section bands, colour alternation | Background colour change | 400 ms | cubic-bezier(0.23, 1, 0.32, 1) | Stylesheet |
| Pill outline links, hover | Text colour change | 300 ms | not recorded | Stylesheet |
| Global text links, hover | Border colour change | 600 ms | not recorded | Stylesheet |
| Circular social placeholders, hover | Background colour change | 200 ms | not recorded | Stylesheet |
| Header, project-link exit | Opacity fade to transparent | 100 ms | power1-out | Script literal |
| Destination placeholder panel, project-link exit | Expand from 50vw by 50vh, fade in | 350 ms | power2-out | Script literal |
| Scroll-reveal initialisation values | Offset 200, delay 0, ease | 500 ms | ease | Script literal; no elements recorded using it, so do not hide content behind it |
| Hero glow blobs, ambient | Drift | not recorded | not recorded | Not observed as a timed effect |
| Project image placeholders, hover | Zoom or pan | not recorded | not recorded | Not observed |
| Category row items, hover | Dot or label movement | not recorded | not recorded | Not observed |
| Hero headline entrance | Fade or rise | not recorded | not recorded | Not observed as a timed effect |
| Focus-area and latest entries, scroll entrance | Fade or rise | not recorded | not recorded | Not observed as a timed effect |

Do not add a loader, spinner, marquee, carousel, parallax layer, or cursor-following effect with an invented duration. The glow blobs in the hero are static decoration in this build.

## Responsive
Measured breakpoints cluster at 991 px, 767 px, and 479 px maximum width, with large-screen adjustments at 1440 px and 1920 px minimum width. Honour that structure. Above 1440 px, keep side padding proportional and let display type keep scaling with viewport width, but cap paragraph measure near thirty-five characters so lines stay readable. At and below 991 px, full-screen sections relax from fixed viewport height to auto height with minimums, project image frames keep a minimum height near half the viewport width, the focus areas move toward a single column, and the latest-story images grow taller relative to width. At and below 767 px, side padding narrows to about two rem, display headlines step to fixed large sizes, lead paragraphs become sixteen to eighteen pixels, the category row wraps, and the navigation collapses behind the hamburger with its 400 ms transform panel. At and below 479 px, side padding narrows to about one rem, project images may bleed to the full viewport width with negative side margins, headings settle near two rem, and footer contact blocks stack. The hero must remain one screen tall on mobile without clipping the headline, paragraph, or reel pill; if space is tight, reduce headline size before reducing tap targets. Tap targets stay at least forty-four pixels tall. Nothing on the page may scroll horizontally at 390 px width.

## What does not exist
There is no cookie or consent banner, no chat widget, no newsletter pop-up, no preloader or spinner, no pricing table, no testimonial carousel, no client logo wall, no statistics counter, no search box, no language switcher, no account or login, no shopping cart, and no embedded real video, map, or social feed. There is no in-page project filter that hides entries, no accordion, no tab set, and no modal dialog. Do not add any of these, even as decoration.

## Build
Build one static page: semantic header, main, section, article, and footer elements; one stylesheet using the palette and type scale in §1; and one small script for the mobile menu toggle with scroll locking, the project-link exit transition in §10, and nothing else. Use CSS custom properties for the seven palette colours. Placeholder boxes are divs with visible labels, dashed or hairline outlines where they sit on light ground, and solid soft fills on colour bands, always with the label readable. Headings follow a single h1 in the hero, h2 for section statements and labels, and h3 for project, focus, and story titles. All links use `.example` addresses. The page must work with JavaScript disabled: content visible, navigation links reachable in a stacked list, project links navigating directly.

## Verify
Check the built page at desktop width near 1440 px and mobile width near 390 px. Confirm: the hero gradient runs violet to deep violet at about 110 degrees and fills the first screen; the headline is uppercase, extra-bold, and tight with the superscript detail; navigation link colour changes over 600 ms; the mobile panel slides by transform over 400 ms and locks background scroll; section band colour changes over 400 ms with the specified curve; pill text colour changes over 300 ms; four projects, four focus areas, five categories, and two latest stories appear in order with fictional names only; the closing gradient runs pale lemon to soft peach; the project-link transition fades the header over 100 ms and expands the destination panel over 350 ms, and is skipped for modified clicks and reduced motion; no cookie banner, loader, or external asset appears anywhere; every link and email uses a `.example` address; focus is visible throughout; and nothing scrolls horizontally on mobile.
