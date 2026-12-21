---
title: Irisglint — Private Image Descriptions, Written on Your Own Computer
sourceUrl: https://eyedrop.ai/
siteType: Technology
author: tole
tags: alt text, on-device ai, privacy, desktop app, pastel
---

# Irisglint — Private Image Descriptions, Written on Your Own Computer

## Role

You are a senior front-end engineer and visual designer rebuilding a single marketing homepage for a fictional desktop application called Irisglint. The application writes alt text and captions for images entirely on the user's own computer. You work from this specification alone. You do not fetch, copy, or imitate any real company's branding, product name, logo, wordmark, author name, platform name, marketplace name, copy, screenshots, videos, or legal text. Every name, person, requirement, quotation, and contact detail in the build is invented for this fictional brand or is a generic placeholder. Where this specification gives a measured value, use that value exactly. Where it says a value was not recorded, do not invent a precise-looking substitute and present it as measured; choose a sensible static treatment instead and leave the timing unclaimed.

## Goal

Build one self-contained homepage that feels warm, quiet, and a little playful: a cream and warm off-white page washed with soft lavender, blue, and pink, dark navy text, large elegant serif headings, small clean sans-serif body copy, black pill buttons, and a large illustrated eye in the hero whose iris gently follows the visitor's pointer. The page has no top navigation bar. It opens with the eye, then a centred wordmark, a headline, two download buttons, and a system-requirements line. It continues with a short three-beat demonstration section built around a rounded video panel, three privacy feature cards, an interactive orbit of five smaller features around a circular video area, a seven-question FAQ accordion, a closing download section that repeats the wordmark and buttons, and a small footer. The mood is private and reassuring rather than technical: nothing is uploaded, nothing is tracked, and the whole page should feel like a well-made independent tool. Motion is soft and slow — a staggered fade-and-rise on load, a barely visible film grain, floating orbit buttons, gentle crossfades, and slow colour changes on hover — never bouncy, never a loader, never a gate.

## Rules

- Fictionalise everything: the brand is Irisglint. Do not name any real operating system, chip family, app marketplace, website platform, plug-in, company, author, or country of origin as if it belonged to this product. Generic words such as "desktop computer", "modern silicon processor", "app marketplace", "publishing platform", "clipboard", and common image-format abbreviations (JPG, PNG, HEIC, TIFF, WEBP, GIF, PDF, PSD) are fine.
- One page only: the product homepage. Do not build a privacy-policy page, a download endpoint, a sign-up flow, an account area, or a working caption generator. The download buttons are inert placeholders; clicking them must not download anything or leave the page.
- No cookie or consent banner of any kind, in any language. No announcement bar. No intro loader, splash screen, percentage counter, or enter gate: the page loads straight into the eye hero.
- No real photography, logos, screenshots, badge artwork, or video files. Every image or video area is a labelled placeholder media box: a flat coloured panel, or simple concentric shapes for the eye, with a short caption describing what would sit there (for example "Placeholder: demonstration video"). Never hotlink an image and never embed an external video.
- All links are inert placeholders pointing at example destinations such as `https://irisglint.example/` paths or `#` anchors within the page. Contact details use `.example` domains only, for example `hello@irisglint.example`.
- Use only the measured hex values listed in §1 for brand colour. Do not invent additional brand hexes; soft washes, shadows, and secondary tones may be derived by opacity over the listed colours or described in words.
- Typography is described by character, not by proprietary family name: an elegant high-contrast serif for headings and a clean, humanist sans for body text, both from system or open font stacks.
- Motion timings come only from the Motion Table in §8A. Anything marked "not recorded" stays static or uses an obviously generic treatment; do not fabricate millisecond values for it.
- Respect `prefers-reduced-motion`: with it set, the load fade, the grain, the floating orbit buttons, and the pointer-following eye are all disabled and content is simply visible and still.
- Keep the page accessible: semantic landmarks, a logical heading order, visible focus states, sufficient contrast for body text on cream, alt-style captions on placeholder boxes, real buttons for the FAQ and orbit controls, and an eye illustration that is decorative and hidden from assistive technology.
- The build is a single self-contained HTML file with embedded CSS and a small amount of vanilla JavaScript for the eye, the orbit switcher, and the FAQ. No frameworks, no external requests, no analytics, no tracking pixels.

# Replica Specification

## §1 Palette and type

Measured palette — use these values and no other brand hexes:

- Deep navy `#181d4a` — headline and body text on the cream page, the darkest ink on the page, and the colour the eye's pupil shadow leans toward.
- Vivid violet `#8c34ea` — the primary accent: the active orbit button, small highlights, focus rings, and the strongest wash in the pastel background. Used in small doses, never as a large flat field behind body text.
- Orchid pink `#da82eb` — the softer companion accent: gradient washes, the glare and iris layers of the eye illustration, and gentle hover tints derived at low opacity.
- Pale grey `#e5e7eb` — hairline dividers, card borders, and the quiet edge of placeholder panels.
- Mid grey `#9ca3af` — secondary labels, captions, and muted footer text where navy at full strength would be too heavy.
- Charcoal `#333` — near-black text in small interface labels and the darkest neutral where pure black would feel harsh.
- White `#fff` — feature cards, orbit buttons at rest, and text on black or violet buttons.

Colour behaviour: the page itself is a warm off-white and cream described in words, with very soft pastel lavender, blue, and pink washes drifting behind the hero and section headings; build those washes from the violet and orchid above at low opacity rather than adding new hexes. Buttons are black with white text at rest and warm toward a pale purple tint on hover. Feature cards are white with a faint grain; on hover a coloured panel fades in behind the text and the text turns white. Nothing on the page is saturated except the violet accent and the eye.

Typography, by character:

- Headings: a large, elegant serif with noticeable stroke contrast, regular weight rather than bold, tight line-height, and generous size — the main headline and section headings should feel editorial, almost like a book cover, set in deep navy and centred in most sections. Measured text sizes on the page run from small labels up to a display size near 5.6rem, with section headings in the region of 2.8rem to 3.5rem; scale fluidly between phone and desktop.
- Wordmark: the name "Irisglint" set as large serif letterforms, treated as a piece of artwork rather than a navigation logo. It appears twice, once in the intro and once near the end, centred both times.
- Body: a clean, small sans-serif at a comfortable reading size, line-height around 1.5, navy at full or slightly reduced opacity. Sentences are short and plain.
- Labels and buttons: small uppercase labels with letter-spacing for eyebrows and requirements; pill buttons in medium-weight sentence-case sans. Orbit feature buttons are medium-weight sans inside white pills with a soft shadow.
- FAQ questions are set larger than body text, in the serif or a semibold sans, with answers in the small sans.

Layout rhythm: a centred content column with wide side margins on desktop, sections separated by large vertical padding, and everything aligned to the centre except the FAQ rows and the insides of cards. Corners are very round: pill buttons, circular orbit and chevron shapes, video frames with a wide corner radius, and feature cards with a squircle-like corner treatment. A soft shadow band sits beneath the hero eye, as if the eye were hovering over the page.

## §2 Hero — the watching eye

The page opens with no header and no navigation. The first thing on screen is a large illustrated eye, centred, occupying most of the first viewport's height on the cream background with its pastel washes. Build the eye from layered placeholder shapes, not images: an outer almond or circular field in a pale wash, three concentric iris layers moving from orchid pink through violet to deep navy, a dark pupil with a soft shadow offset beneath it, and a small white glare highlight near the top of the pupil. A caption inside or beneath the panel reads "Placeholder: layered eye illustration". Beneath the eye, a soft, wide shadow band grounds it.

The eye is alive in a restrained way. On load it fades in while rising into place (see §8A), and after a short pause its iris, pupil, and glare begin to follow the visitor's pointer with a smooth lag, as if glancing toward wherever the pointer rests. The movement is small — a glance, not a stare that chases the pointer off the page — and it pauses when the hero is scrolled out of view. When the pointer hovers one of the download buttons below, the eye reacts subtly: it enlarges very slightly and its layers shift, as if paying attention. On touch devices, where there is no pointer to follow, the eye simply rests centred. Under reduced motion the eye is still from the start.

A fixed, full-screen film-grain overlay sits above the whole page at very low opacity, its texture jumping between positions in small steps (see §8A). It must never intercept clicks, never obscure text, and it disappears entirely under reduced motion. If the grain cannot be built without an external image, generate it with an inline SVG noise filter or a repeating radial-gradient pattern; do not hotlink a texture.

## §3 Intro — wordmark, headline, downloads

Directly beneath the eye, a centred intro block in three staggered groups that fade and rise on load (see §8A):

1. The wordmark "Irisglint" in large serif letterforms.
2. A headline in the elegant serif, along the lines of "Automatic image descriptions — private, instant, on your own computer." Keep it to one or two centred lines at desktop width.
3. Two download buttons side by side, centred, followed by a small system-requirements line.

The first button is a black pill with white text labelled along the lines of "Download the free trial". The second is a black pill containing a placeholder marketplace badge: a small labelled box reading "Placeholder: app marketplace badge" with a line such as "Get it on the app marketplace" beside it. Both buttons are inert placeholders pointing at `#` or an `.example` path; neither downloads anything. On hover, a button's black background warms slowly toward a pale purple tint (see §8A); the change is slow enough to feel like a glow rather than a flash.

Under the buttons, a quiet requirements line in small sans, for example: "Needs a modern silicon desktop computer, a recent operating system, and about 2 GB of free storage." Keep the figures generic and fictional; do not name real platforms or versions.

## §4 Demonstration — three beats and a video panel

A centred section on cream. The heading is three short beats in large serif, along the lines of "Drop. Describe. Done." Beneath it, two short sub-lines in the small sans: the first saying, in paraphrase, that the tedious describing step is finished for you; the second explaining that the app writes alt text and captions for the images you drop onto it. Keep both lines to a single sentence each and narrower than the heading.

Below the text sits the demonstration video panel: a wide, rounded-corner placeholder box, roughly sixteen-by-nine, filled with a soft violet-to-orchid wash at low opacity, a centred play-shaped marker drawn with CSS, and the caption "Placeholder: demonstration video — an image dropped in, a description appearing". A faint grain frame overlays the panel, echoing the page grain. The panel is a still image in this build; it does not play, does not load a video file, and clicking it does nothing. There is no separate step-by-step section and no screenshots; the three-beat heading and the panel carry the whole explanation.

## §5 Privacy features — three cards

A centred heading in large serif along the lines of "Your pictures never leave this machine", a one-sentence subtitle explaining that every description is generated on the device itself, and a short tagline in the spirit of "No cloud. No tracking. No limits." Then three white feature cards in a row on desktop, stacking on narrow screens. Each card has a small circular icon placeholder at the top, a title, and two or three sentences of paraphrased copy:

1. **Completely private** — images are read, described, and forgotten on the spot; nothing is uploaded, stored on a server, or shared with anyone.
2. **Powered by your processor** — the describing model runs locally on the computer's own silicon, so results arrive quickly and work with no connection at all.
3. **Pay once, keep it** — a single purchase with no subscription, no account, and no per-image fees; the trial is free and fully featured.

Cards have the squircle-like corner treatment, a hairline pale-grey border, and a faint grain. On hover, a coloured background panel fades in behind the card's text, the icon disc and its glyph change colour, and the title and description turn white (see §8A). The hover is a reward, not a requirement: all copy is fully readable at rest, and on touch devices the cards simply sit still.

## §6 Bonus features — the orbit

A centred heading in large serif, "Small extras, thoughtfully added" or similar, with a one-sentence subtitle about the little details that make the tool pleasant to live with. Below it, the orbit: on desktop, a large circular video area in the centre — a round placeholder panel with a soft wash and the caption "Placeholder: feature clip" — ringed by five white pill buttons floating at different positions around the circle. A one- or two-sentence description line sits beneath the circle. On narrow screens the circle shrinks or becomes a rounded rectangle, and the five buttons wrap in a row beneath it, with the description below them.

The five features, with invented labels and paraphrased descriptions:

1. **Copy on drop** — the finished description is placed on the clipboard automatically, ready to paste wherever it is needed.
2. **Rename by content** — files can be renamed from what they show, so a folder of camera exports becomes readable at a glance.
3. **Gentle compression** — images can be made smaller while keeping their visible quality, handy before uploading.
4. **Any-length descriptions** — choose a terse one-liner or a fuller paragraph; the length follows the setting, not a fixed template.
5. **Shelf drop** — drop images onto the app's shelf icon and descriptions are written without opening a window first.

The first feature is active on load: its button is violet with white text and slightly enlarged, the others white with charcoal text and a soft shadow. The desktop buttons float gently up and down, each on its own slow cycle (see §8A), so the ring feels alive without distracting. Clicking a button crossfades the circular panel and fades the description out and back in with the new feature's text (see §8A); the newly chosen button takes the violet active state. Buttons are real buttons, reachable by keyboard, with the active one announced. No real clips play: the panel stays a captioned placeholder whose caption may name the selected feature.

## §7 FAQ — seven questions

A centred heading in large serif, "Questions, answered" or similar, above a single-column list of seven accordion items. Each row shows the question, a round chevron disc at the right, and a hairline divider. All items start closed. Clicking a question opens that item — its answer area grows smoothly to full height, the chevron rotates half a turn, and the answer fades in — and closes whichever item was open before (see §8A). The accordion works with a keyboard and announces its expanded state.

The seven topics, with paraphrased answers written for this fictional product:

1. **Which image formats can it describe?** — the common ones: JPG, JPEG, PNG, HEIC, TIFF, WEBP, and GIF, plus PDF and PSD documents.
2. **Is anything sent anywhere?** — no; describing happens entirely on the computer, with no account, no upload, and no usage reporting.
3. **How do descriptions reach my website?** — an optional feature embeds the alt text into the file's own metadata, so a publishing platform can pick it up on upload; a free companion add-on is mentioned generically, with an inert `.example` link.
4. **Will it run on older processors?** — it needs a modern silicon processor; older machines are not supported, and the requirements line in the intro says so plainly.
5. **How accurate are the captions?** — good enough to publish after a quick read; the app aims for clear, literal descriptions and the user always has the final edit.
6. **What is planned next?** — smarter file renaming, additional describing models, and wider language support, in that spirit.
7. **How do I report a problem or suggest a feature?** — by email to `hello@irisglint.example`; a person reads every message.

## §8 Closing download and footer

The closing section mirrors the intro: a centred call-to-action heading in large serif along the lines of "Try it on your own pictures today", the "Irisglint" wordmark again, and the same two inert download buttons — the black trial pill and the placeholder marketplace badge — with the same slow hover warming. There is no form, no email capture, and no pricing table.

The footer is small and quiet: a credit line naming an invented maker, for example "Made by Rowan Ellis", a playful one-line note about the app being made slowly and carefully in a small studio, and a copyright line for the fictional brand with the current year. A privacy link and a contact link may sit beside the credit, both pointing at `.example` destinations, their colour easing gently on hover (see §8A). No social-network logos, handles, or badges appear.

## §8A Motion Table

Motion is limited to the rows below. Durations and easings are measured values; anything not listed here does not animate, and anything marked "not recorded" must not be given an invented millisecond value.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Notes |
|---|---|---|---|---|---|---|---|
| 1 | Intro fade-and-rise | Page load | Three intro groups: wordmark, headline, buttons with requirements | 1000ms each | 200ms, 400ms, 600ms in that order | cubic-bezier(.25,.46,.45,.94), fill forwards | Each group starts transparent and 30px below its place and settles into position. No loader precedes it. Disabled under reduced motion. |
| 2 | Eye entrance | Page load | The layered eye illustration | 1000ms | 500ms | cubic-bezier(.25,.46,.45,.94) | The eye starts hidden and about 120px below its place, fading and rising in. Pointer tracking begins after 1500ms from load. |
| 3 | Eye pointer-follow | Pointer movement | Iris, pupil, and glare layers | Not recorded | Not recorded | Not recorded | The layers ease toward the pointer with a small per-frame lag (a lerp factor of 0.1 per animation frame); there is no millisecond duration to claim. Pauses while the hero is off-screen; still on touch devices and under reduced motion. Hovering a download button enlarges the eye slightly — that reaction's timing is likewise not recorded. |
| 4 | Film-grain jump | Continuous, from load | Fixed page overlay and the demonstration panel's grain frame | 200ms per step cycle, infinite | 0ms | steps(3, jump-none) | The grain texture jumps between background positions at very low opacity (about 0.047). Removed entirely under reduced motion. |
| 5 | Orbit button float | Continuous, from load | The five desktop orbit buttons | 4687.5ms, 5468.75ms, 6250ms, 7031.25ms, 7812.5ms, infinite | 0ms, 200ms, 400ms, 600ms, 800ms in button order | ease-in-out | Each button drifts about 10px up and back on its own cycle, keeping its centred position around the circle. Still under reduced motion. |
| 6 | Orbit feature crossfade | Click on a feature button | Circular panel and description line | 500ms | 0ms | cubic-bezier(.4,0,.2,1) | The panel crossfades and the description fades out, swaps text, and fades back in. The active button takes the violet state. |
| 7 | Orbit button state change | Hover, focus, or becoming active | Orbit buttons | 500ms on desktop; 300ms for the wrapped row on narrow screens | 0ms | ease-out on desktop; not recorded for the narrow row | Covers background, colour, shadow, and the slight enlargement of the active or hovered button. |
| 8 | FAQ expand and collapse | Click on a question | Answer area, chevron disc, answer text, item shadow | 300ms | 0ms | ease | Height grows to the answer's full height, the chevron rotates 180 degrees, the answer fades in, and any other open item closes. |
| 9 | Download button hover warming | Hover or focus | Both download buttons, intro and closing | 1000ms | 0ms | ease | The black background warms slowly toward a pale purple tint derived from the orchid accent. Deliberately slow; do not shorten. |
| 10 | Feature card hover reveal | Hover | The three privacy cards: background panel, icon disc, icon glyph, title, description | 300ms for the panel, glyph, title, and description; 1000ms for the icon disc background | 0ms | ease | The coloured panel fades in behind the text and the text turns white. Copy remains readable without hover. |
| 11 | Footer link colour | Hover or focus | Footer credit, privacy, and contact links | 300ms | 0ms | ease-in-out | A quiet colour shift only; no underline sweep. |
| 12 | Demonstration and orbit clips | Autoplay in the reference | Video panels | Not recorded | Not recorded | Not recorded | No clip plays in this build; both panels are still, captioned placeholders. Do not invent a loop duration. |
| 13 | Scroll reveals | Scrolling into view | Sections below the intro | Not recorded | Not recorded | Not recorded | No scroll-triggered reveal timing was measured; sections below the intro are simply visible. Do not add a claimed reveal duration. |

General motion character: everything is slow and soft. The load sequence takes a full second per group with gentle stagger; hovers warm over a full second; the orbit buttons drift on cycles of roughly five to eight seconds. Nothing bounces, nothing overshoots, there is no parallax, no scroll-jacking, no pinned sequence, and no marquee. The only continuous motions are the grain, the floating buttons, and the eye's glance.

## Responsive

The layout was verified at two sizes only: a desktop viewport of 1440×900 and a phone viewport of 390×844. Design fluidly between and beyond them, but do not claim other sizes were checked.

- At 1440×900: the eye is large and centred with its shadow band; the intro, demonstration, features, orbit, FAQ, and closing sections share a centred column with wide margins; the three feature cards sit in a row; the orbit is a circle ringed by five floating buttons with the description beneath; the FAQ is a comfortable single column.
- At 390×844: everything stacks in one column. The eye shrinks to fit the width and rests centred; the headline and section headings scale down while keeping their serif character; the two download buttons stack or wrap full-width; the demonstration panel keeps its wide ratio; the feature cards stack one per row; the orbit circle shrinks or becomes a rounded panel with the five buttons wrapping in a row beneath it and the description below them; FAQ rows keep their chevron discs at a touch-friendly size.
- Between those sizes, use fluid type scaling and sensible breakpoints — roughly, the card row and orbit ring simplify below about 768px — but treat those intermediate behaviours as engineering choices, not verified observations.
- Touch targets on the phone layout are at least 44px tall. No horizontal scrollbar at either verified size; the grain overlay and pastel washes are clipped by the page.

## What does not exist

- No cookie, consent, or privacy banner, in any language, at any point.
- No header, navigation bar, menu, or announcement bar.
- No intro loader, splash screen, preloader percentage, or enter gate.
- No working download, trial installer, marketplace listing, sign-up, account, or caption generator.
- No real logos, wordmark artwork, badge artwork, photographs, screenshots, or video files; placeholder media boxes and drawn shapes only.
- No trust strip, logo wall, testimonial carousel, pricing table, or scrolling marquee.
- No chat widget, support bubble, newsletter pop-up, exit-intent modal, or timed overlay of any kind.
- No parallax, scroll-jacking, pinned scroll sequences, or animated gradient backgrounds beyond the soft static washes and the grain.
- No real company, platform, marketplace, author, or country names; no real legal text or privacy policy.
- No external fonts from a proprietary foundry, no icon font, no third-party scripts, analytics, or tracking.

## Build

Deliver one self-contained HTML file. Structure it semantically: a main element containing the eye hero, intro, demonstration, privacy features, orbit, FAQ, and closing download as sections with labelled headings, followed by a footer. Style with embedded CSS using custom properties for the seven measured hex values from §1. Build the eye from layered, absolutely positioned shapes inside a relatively positioned hero panel, marked decorative for assistive technology, with a caption naming it as a placeholder. Implement the load sequence with CSS keyframes (fade plus rise, 1000ms, the stagger delays from the Motion Table, fill forwards) and the eye entrance likewise; disable both under `prefers-reduced-motion`, where content is simply visible. Implement the grain as a fixed, pointer-transparent overlay using an inline SVG noise filter or repeating gradient, stepping its background position over 200ms, and remove it under reduced motion. Implement the eye's glance with a small script: after 1500ms, ease the iris layers toward the pointer each animation frame with a 0.1 lerp, pause while the hero is off-screen using an IntersectionObserver, and skip entirely on touch-only devices and under reduced motion. Implement the orbit switcher and FAQ with small vanilla JavaScript, real buttons, and `aria-expanded` or pressed state where appropriate; the orbit crossfade uses the measured 500ms timing and the FAQ the measured 300ms. All placeholder media boxes are divs with a flat fill from the palette at low opacity, a hairline border, and a centred caption. All links point to `#` anchors or `https://irisglint.example/` paths; the only email shown is `hello@irisglint.example`. No external requests of any kind.

## Verify

Before finishing, check the build against this list:

- The page loads straight into the eye with no loader, banner, gate, or navigation bar; the eye fades and rises in over 1000ms after a 500ms delay, and the three intro groups follow at 200ms, 400ms, and 600ms.
- After about 1500ms the eye's layers glance toward the pointer with a smooth lag, pause off-screen, and rest still on touch devices and under reduced motion.
- The grain overlay is barely visible, never blocks clicks, and disappears under reduced motion.
- Download buttons warm from black toward pale purple over 1000ms on hover and download nothing.
- The three feature cards reveal a coloured panel and white text on hover over the measured timings, and read perfectly without hover.
- The five orbit buttons float on their five measured cycles, the active one is violet, and clicking another crossfades the panel and description over 500ms.
- The FAQ opens one answer at a time over 300ms with a rotating chevron, works by keyboard, and announces its state.
- Only the seven measured hex values from §1 appear as brand colours; washes and tints are opacity derivations of them.
- Headings are large elegant serif in deep navy; body copy is small clean sans; the wordmark appears twice, centred.
- Every image or video area is a captioned placeholder box or drawn shape; there are no external image, font, script, or stylesheet requests.
- No real brand, platform, marketplace, author, or country names appear anywhere; the fictional brand is Irisglint throughout, and contacts use `.example`.
- At 1440×900 the card row and orbit ring hold; at 390×844 everything stacks in one column with no horizontal scrolling and touch targets of at least 44px.
- There is no cookie banner, announcement bar, chat widget, pop-up, marquee, or form anywhere in the build.
