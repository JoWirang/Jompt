---
title: Warmgroove Collective
sourceUrl: https://analoguefoundation.com/
siteType: Nonprofit
author: tole
tags: music collective, listening bar, vinyl, editorial, dark sections
---
# Warmgroove Collective

## Role
You are a front-end builder recreating a single long, editorial homepage for a fictional music collective that preserves physical, hands-on ways of making and hearing sound. Build one self-contained page with semantic HTML, one stylesheet, and a small script for menu, reveal-on-scroll, sliders, hover states, and an audio-player bar. Every brand, person, place, release, event, and sentence on the page is invented for this build; do not copy any real organisation, artist, venue, or publication.

## Goal
The finished page should feel like a quiet, confident listening room translated into a website: a warm off-white ground, near-black ink, enormous serif display lines that break across the viewport, numbered chapters, full-bleed near-black interludes, and slow, soft motion everywhere. A visitor should understand within one screen that this collective runs listening events, releases records and tapes, interviews makers, and operates a listening bar with an adjoining studio. The page is a homepage only; inner pages are represented by links and buttons that do not need to resolve.

## Rules
- Invent all copy. Never use a real brand, artist, engineer, venue, label, city venue name, or publication name anywhere on the page.
- Use only the measured colours listed in §1. Do not introduce accent colours, gradients, or coloured shadows.
- Describe type by character only; do not name or load a proprietary typeface. Use local system serif and sans stacks that approximate the described character.
- Every photograph, cover, and portrait is a labelled placeholder box with a short caption describing the intended image, its crop, and its tonal treatment. Do not hotlink or generate imagery.
- Links that would leave the page point to addresses ending in .example, and any email address ends in .example. Never use a real domain.
- Do not build a cookie banner, consent bar, newsletter pop-up, age gate, or loading spinner.
- Motion must use the measured durations and easing in §8A. Where §8A says "not recorded", either omit the animation or keep it static; never invent a millisecond value.
- Keep the layout usable with JavaScript disabled: all copy and placeholder boxes remain visible, and reveal states must not hide content permanently.
- Respect reduced-motion preferences by disabling parallax, marquee-like movement, and long reveals while keeping content in place.

# Replica Specification

## §1 Palette and type
Measured palette, seven colours maximum, used exactly as written:
- Warm paper, the page ground and light text on dark sections: #fffcf9
- Soft black ink, body text, dark section ground, and rules: #1b1b1b
- Deeper black, reserved for the darkest full-bleed panels and overlay veils: #0e0e0e
- Pale warm grey, hairlines, slider dots, borders, and dividers: #d1cfcd
- Mid warm grey, secondary captions and muted metadata on light ground: #494847
- Light warm grey, muted metadata on dark ground and inactive labels: #8d8b8a
- Faint warm wash, very subtle panel fill behind lists and form fields: #f1efed

No other colour appears. Photographic placeholders are described as warm monochrome or softly desaturated colour, so they never introduce a new hue. Buttons invert between paper and ink rather than changing hue. Focus rings use ink on light ground and paper on dark ground, offset so they remain visible.

Type character, in three voices:
1. Display serif: a high-contrast, elegant serif with fine hairlines, bracketed serifs, and a slightly condensed feel, used at enormous sizes for chapter headlines, the hero manifesto, names in the interview list, and footer catch-lines. Set it tight, line-height near 1.0 to 1.1, with negative letter-spacing on the largest lines and occasional italic or script-like accent words woven into the same line. Uppercase display lines are common, with words split across lines and indented irregularly rather than left-aligned in a neat block.
2. Grotesque sans: a neutral, slightly narrow humanist sans for navigation, labels, buttons, metadata, prices, dates, and body copy. Labels are small (roughly 10–13px), uppercase, and letterspaced; body copy is roughly 14–16px with generous line-height near 1.5 to 1.8. Numbered chapter markers such as (01) use this sans.
3. Script accent: a flowing handwritten script used sparingly for single words inside display headlines and for the tape-of-the-month title, creating a deliberate contrast against the formal serif. Keep it to one or two words per headline.

Responsive type is fluid: the largest display lines scale with viewport width (roughly 9–12vw on small screens, capped on very wide screens), section headlines sit around 40–72px on desktop, interview names around 30–54px, and body text stays in the 14–16px band. Hairline rules are 1px. Corners are square almost everywhere; the only round shapes are circular play buttons, slider dots, and a pill-shaped cursor badge. There are no drop shadows; separation comes from hairlines, tonal inversion, and whitespace.

## §2 Fixed header and full-screen menu
A fixed header floats over the page with mix-blend difference so it inverts against light and dark sections. On the left sits the wordmark "Warmgroove Collective" in two stacked lines of the display serif at modest size. On desktop, a horizontal navigation sits at the right with four items — About, Gatherings, Listen, Voices — each preceded by a small index number, plus a language toggle reading "EN / JP" and small social links labelled Instagram and YouTube pointing to .example addresses. A menu button with two horizontal hairlines sits at the far right on all sizes.

The header hides when the visitor scrolls down and returns when they scroll up, translating vertically out of view; the measured timing for that show/hide movement is in §8A. The wordmark and navigation use a split-text hover: each label is duplicated in a masked two-line stack, and on hover the visible line rolls upward while its copy rolls in from below, with the outgoing and incoming lines also fading. The exact measured timing is in §8A; the effect must feel like a quiet mechanical roll, not a bounce.

Activating the menu button opens a full-screen overlay in soft black ink. The overlay is not a simple fade: a dark panel scales vertically from the top edge to cover the viewport, the wordmark fades in after a short delay, and the four chapter links appear as enormous display-serif lines, each with its number — (01) About, (02) Gatherings, (03) Listen, (04) Voices — with letters spaced widely and words broken across two lines for the longer labels. Below the links sit two venue cards side by side on desktop: "The Listening Room", a fictional listening bar inspired by quiet café culture where every record is played from vinyl, and "Northlight Studio", a fictional recording studio built around a large collection of tape machines and outboard gear. Each card carries a short paragraph, a "Website — opens in a new tab" link to a .example address, and a labelled placeholder box for a moody interior photograph. Social links and a copyright line close the overlay, and a "close menu" control with an × sits at the top. Closing reverses the panel scale toward the bottom edge. Menu links are large tap targets; the overlay traps focus while open and returns focus to the menu button on close.

## §3 Hero manifesto
The hero occupies at least one full viewport height on warm paper. Before the headline settles, a short intro sequence plays once on load: four portrait placeholder boxes, centred and overlapping slightly, reveal one after another with a clip-path wipe from the bottom, each offset by a measured stagger, while the headline block and the rest of the page translate up into place after a longer delay. The measured timings are in §8A. If reduced motion is preferred, show the final state immediately.

The headline is a manifesto in the display serif, uppercase, broken into four staggered lines with irregular left indents, for example:
"PHYSICAL SOUND
IS HUMAN,
LIMITLESS,
EMOTIONAL."
One word in the second line is set in the script accent at a slightly larger optical size, and individual letters within lines may be nudged vertically by a few pixels to create a hand-set, letterpress irregularity; keep the text selectable and readable by assistive technology as one sentence. Above or beside the headline, a small sans label reads "Warmgroove Collective — a creative collective preserving hands-on ways of making and hearing music." A "scroll for the journey" cue sits at the lower edge on desktop, in small uppercase sans with a thin vertical line beneath it, and fades out once scrolling begins. A circular pill-shaped cursor badge labelled "Play" or "View" may follow the pointer over interactive media areas on fine-pointer devices only; it never appears on touch devices and never replaces the native cursor.

## §4 About chapter
The first numbered chapter opens with a small sans eyebrow "(01) — About" and a short lead paragraph: the collective is committed to preserving the legacy of physical artforms. Then a very large display-serif catch-line, broken across several indented lines, states that physical artforms engage all of our senses and connect us to one another as human beings. Individual words or letter groups in this catch-line reveal with a masked slide-up as the section enters the viewport, staggered line by line.

Beneath the catch-line, a two-column area pairs a labelled placeholder box (a wide, warm monochrome photograph of hands cueing a record, described in its caption) with body copy explaining, in invented terms, that the collective was founded in 2016 by a fictional engineer-producer, a fictional sonic-arts platform, and a fictional audio company, later joined by a fictional studio engineer. Names must be invented and clearly fictional, for example "Mara Ellison", "the Fieldtone Collective", and "Harbour Audio". A short pull-line in display serif reads "The future is physical." A text button labelled "Read more" with an animated underline (see §8A) closes the chapter. A featured-news strip follows: a small "featured News" eyebrow, a large headline announcing that the listening bar and studio are open, a paragraph describing the fictional opening in an invented neighbourhood, and another "Read more" button. The featured strip may repeat its headline in a masked rolling stack on hover, echoing the navigation treatment.

## §5 Gatherings chapter with dark slide panels
The second chapter, "(02) — Gatherings", opens on paper with the headline "Warmgroove Gatherings" in display serif and a lead paragraph explaining that the collective holds listening events around the world, intending to create sound experiences that resonate in memory and in culture. The chapter then shifts into a sequence of three full-bleed near-black panels, one per event. Each panel is at least a viewport tall on desktop, with centred content: a small numbered label such as (01), an event title in large uppercase display serif (invented, for example "Slow Sundays at the Canal Hall with The Paper Cranes"), a place and date line in muted grey uppercase sans (invented place and date), and a "View more" text button. Two or three labelled placeholder boxes per panel show described photographs — a crowd in low light, a turntable close-up, a room with speakers — positioned asymmetrically, some bleeding off the panel edges, with a gentle parallax drift as the panel scrolls through the viewport. Panels stack vertically; as each new panel arrives it appears to slide over the previous one. On small screens the placeholder boxes shrink, stack above the text, and the panel height becomes content-driven rather than viewport-driven. Text on these panels is paper white with muted grey metadata, and buttons invert on hover.

## §6 Listen chapter: records, tapes, and player
The third chapter, "(03) — Listen", returns to warm paper. Its headline pairs display serif with a script accent, for example "Vinyl and Tape" with "Tape" in script. A lead paragraph explains that the collective releases music on vinyl and puts out mixtapes, and that physical formats are tangible: pulling out liner notes and cueing a record make listening an immersive ritual. Below, a release grid shows two featured releases as large cards with labelled cover-art placeholder boxes (square, described artwork), an uppercase title, an invented artist name, and a price in euros, for example "First Light — €38" by "June Okafor" and "All the Rivers Bend — €145" by "the Fieldtone Collective". Cards sit at unequal widths and vertical offsets for an editorial, off-grid rhythm; on hover, the cover placeholder scales very slightly and rotates a fraction of a degree inside its mask, or its clip inset tightens, using the measured hover timing in §8A. A "View all" button follows.

Next, a "Mixtape of the month" block sits on a near-black panel: script-accent title, an invented selector name in large uppercase serif, a circular play button with a thin paper outline that fills on hover, a line listing invented featured artists, and a date. Activating play opens a fixed player bar at the bottom of the viewport, 51px tall, with a hairline top border: elapsed time, a progress line, total time, ten-seconds-back, play/pause, ten-seconds-forward, volume, and close controls, all as text or simple geometric icons with accessible labels. The bar slides up from below the viewport edge and slides back down on close, using the measured timing in §8A. The player is a visual replica only; it may simulate progress with a timer but must not load real audio. While the player is open, page content gains bottom padding so nothing is hidden behind it.

## §7 Voices chapter: interview index
The fourth chapter, "(04) — Voices", asks in display serif, with a script accent word, "What does 'physical' mean to you?" A lead paragraph introduces a series of interviews with invented musicians and engineers exploring the qualities and possibilities of hands-on sound. The interview index is a list of five rows separated by hairlines. Each row contains a number in sans such as (01), the interviewee's invented name in large uppercase display serif, a one-sentence pull-quote in smaller serif, a short biography line in muted grey, a labelled portrait placeholder box, and a small circular arrow icon. Rows alternate alignment: some names start at the left margin, others are indented or right-weighted, and portrait boxes vary in width, so the list feels composed rather than tabular.

On desktop, hovering a row highlights it: a 2px ink rule draws across the top of the row from the left, the name darkens from muted grey to full ink, the portrait placeholder scales slightly inside its mask, and the arrow icon fades or shifts. The measured timings are in §8A. Only one row is emphasised at a time. A "next item" control may cycle emphasis through the rows for keyboard users. A "Read all" button closes the chapter. On small screens each row stacks: number and name first, then portrait, quote, and biography, with hairlines preserved.

## §8 Latest stories and footer
A "latest News" chapter headed "Our Stories" in display serif lists two story rows: a date in sans such as "AUG. 1 ’25", a category in parentheses such as "( NEW RELEASE )" or "( GATHERINGS )", and a headline in serif describing an invented release or event. Rows are separated by hairlines and use the same rolling-text or underline hover as other links. A "Read all" button follows.

The footer is a large closing composition on paper, or inverted to ink if that better balances the page, containing: the wordmark, four chapter links (Home, About, Gatherings, Listen, Voices), social links to .example addresses, a language toggle "EN / JP", and a newsletter block headed "Join our community" with the catch-line "Let's stay in touch" in display serif, a short sentence promising early news, an email input with a .example placeholder address such as hello@warmgroove.example, and a submit button. The form validates the address format in the browser and shows an inline thank-you message on submit; it sends nothing anywhere. The manifesto catch-line repeats at display size near the bottom, followed by a "Privacy Policy — opens in a new tab" link to a .example address and a copyright line with the fictional collective name and current year. Footer display lines reveal with the same masked slide-up as other headlines.

## §8A Motion Table
Evidence order used for this table: rendered capture first, then measured stylesheet values, then script literals, then live impression. Durations below are measured values; anything not observed is written as "not recorded" and must not be invented. Consent, loader, spinner, and skeleton artefacts are excluded from the genuine motion count and are not replicated.

| Trigger | Element | Effect | Duration | Easing / notes |
|---|---|---|---|---|
| Page load | Four hero portrait placeholders | Clip-path wipe revealing each box from the bottom, staggered | 1200ms each | cubic-bezier(.16,1,.3,1); delays 500ms, 750ms, 1000ms, 1250ms |
| Page load | Hero headline block and page below | Translate up into place after intro | 1000ms | cubic-bezier(.8,0,.2,1); delay 1200ms |
| Scroll into view | Headline lines, catch-lines, footer lines | Masked slide-up of each line (translate from 100% + 0.25em to 0) | 1400ms | cubic-bezier(.16,1,.3,1); per-line stagger delays from 120ms upward |
| Scroll into view | General reveal items | Fade and rise 40px | 1200ms | cubic-bezier(.16,1,.3,1); fill both |
| Scroll into view | Hairline rules | Line draws in from the left (translate -100% to 0) | 1600ms | ease |
| Scroll into view | Image placeholders | Clip-path reveal from top or left | 1200ms | cubic-bezier(.16,1,.3,1) |
| Scroll | Header | Hide on scroll down, show on scroll up (vertical translate) | 600ms | cubic-bezier(.19,1,.22,1) |
| Click menu button | Full-screen menu overlay panel | Scale vertically from top edge to full cover; reverse toward bottom on close | 600ms | cubic-bezier(.8,0,.15,1); close delay 200ms |
| Menu opens | Overlay wordmark | Fade in | 600ms | cubic-bezier(.16,1,.3,1); delay 550ms |
| Hover (fine pointer, ≥769px) | Card cover / portrait placeholder | Scale to 1.05 with 0.1deg rotation inside mask, or clip inset tightens to 3% | 800ms | cubic-bezier(.16,1,.3,1) |
| Hover | Navigation and link labels | Split-text roll: line rolls up, duplicate rolls in, both fade | 800ms | cubic-bezier(.16,1,.3,1); per-letter stagger 0–80ms in 10ms steps |
| Hover | Text button underline | One rule scales out, second rule scales in after delay | 800ms | cubic-bezier(.16,1,.3,1); second rule delay 200ms |
| Hover | Interview row | Top rule draws across, name colour darkens, arrow shifts | 800ms | cubic-bezier(.16,1,.3,1) |
| Hover | Circular play button | Background fill and icon colour invert | 800ms | cubic-bezier(.16,1,.3,1) |
| Click play | Fixed player bar | Slide up from below viewport; slide down on close | 800ms | cubic-bezier(.16,1,.3,1) |
| Slider autoplay | Pagination progress circle | Stroke dashoffset sweep for active dot | 5000ms | linear |
| Slider change | Pagination progress circle | Stroke dashoffset completes | 600ms | cubic-bezier(.19,.82,.27,1) |
| Slider / card change | Active card content | Fade and translate, incoming delayed | 800ms | cubic-bezier(.16,1,.3,1); incoming delay 200ms |
| Pointer move | Cursor badge over media | Fade/scale in and out; follows pointer | 400ms | cubic-bezier(.47,.16,.24,1) for visibility/opacity |
| Modal open (if used) | Overlay veil and content | Veil scales in; content fades after delay | 600ms | cubic-bezier(.8,0,.15,1) veil; content delay 200ms |
| Modal close (if used) | Overlay veil and content | Fade and scale out | 500ms | cubic-bezier(.16,1,.3,1) |
| Select / dropdown | Option list | Fade in/out | 300ms | default ease; not recorded beyond duration |
| Link label swap | Main/sub label stack | Opacity and transform swap | 300ms | default ease |
| Scroll | Dark panel placeholder boxes | Parallax drift | not recorded | Keep subtle; disable under reduced motion |
| Scroll | Smooth-scroll inertia | Eased page scrolling | not recorded | Optional; must not hijack keyboard or find-in-page |
| Hover | Social and language links | Opacity fade | 800ms | cubic-bezier(.16,1,.3,1) |

Stagger utility delays measured in the stylesheet run from 120ms to 2200ms in steps (120, 240, 360, 480, 500, 600, 720, 750, 1000, 1200, 1250, 2100, 2200ms); use the smallest values for line reveals and reserve the longest for the hero intro only. The dominant easing across the site is cubic-bezier(.16,1,.3,1) paired with 800ms for interactive transitions and 1200ms for entrances; that pairing is the site's motion signature and should be preserved even where a specific element is not listed.

## Responsive
Breakpoints measured in the stylesheet are 769px, 1024px, and 1441px, with a hover-capable fine-pointer query combined with the 769px breakpoint for hover effects. Below 769px: the horizontal navigation and scroll cue are hidden, the menu button remains, display headlines scale by viewport width (roughly 9–13vw), release and interview rows stack into one column with unequal widths preserved where possible, dark gathering panels become content-height with placeholders above text, and the player bar keeps all controls but shrinks its time labels. Between 769px and 1024px the layout is the desktop composition with tighter side margins and smaller display sizes; this tablet range is breakpoint-inferred from the stylesheet rather than separately art-directed. At 1441px and above, side margins and display sizes cap so lines do not stretch indefinitely. Side margins are fluid, roughly 4.8vw on small screens. Nothing may scroll horizontally at 390px width; placeholder boxes that bleed off dark panels are clipped by their panel. Tap targets are at least 44px tall on touch devices, and hover-only emphasis in the interview list also responds to focus and tap.

## What does not exist
There is no shopping cart, checkout, account system, search, comment section, or embedded social feed. There is no real audio playback, no video, and no map. Inner pages (About, Gatherings, Listen, Voices, individual stories and interviews) are linked but not built; only this homepage is in scope. There is no cookie banner, consent bar, pop-up, or loading screen. There are no coloured accents, gradients, shadows, rounded cards, or icon fonts; icons are simple geometric shapes or text labels. No real organisation, person, venue, release, or publication is named anywhere.

## Build
Build a single page with semantic landmarks: header, nav, main with one section per chapter, and footer. Use CSS custom properties for the seven colours and for the dominant easing and durations so the motion signature stays consistent. Implement reveal-on-scroll with an intersection observer adding a class that triggers the measured keyframe animations; elements start visible if scripting is unavailable. Implement the menu overlay, header hide/show, split-text hover, interview row emphasis, release-card hover, slider pagination progress, and the simulated player bar in vanilla script. Placeholder boxes are figure elements with a tonal fill from the palette, a centred label such as "Photograph: hands cueing a record, warm monochrome, 4:5 crop", and a figcaption. Keep all invented copy in the markup, not injected by script. Ensure heading order is logical, focus is visible, the menu and player are operable by keyboard, and aria labels describe icon-only controls.

## Verify
Check the page at 1440×900 and 390×844: hero manifesto fits without horizontal scrolling, the intro sequence completes and leaves all content visible, the menu opens and closes with focus trapped and returned, the header hides and returns on scroll, each chapter reveals once with the measured timings, dark gathering panels stack cleanly, release cards hover without layout shift, the player bar opens, simulates progress, and closes, interview rows emphasise on hover, focus, and tap, and the newsletter form validates and thanks inline without sending data. Confirm only the seven listed colours appear, no proprietary font is named or loaded, every external link and email ends in .example, every image is a labelled placeholder, no cookie or consent UI exists, reduced-motion disables parallax and long reveals, and no real brand, person, venue, or publication name appears anywhere in the build.
