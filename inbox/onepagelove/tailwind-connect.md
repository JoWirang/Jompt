---
title: Quillhaven Assembly 2027 — One Evening for Interface Makers
sourceUrl: https://connect.tailwindcss.com/
siteType: Tech & SaaS
author: agot
tags: event, dark, developer, landing, ticket
---
# Quillhaven Assembly 2027 — One Evening for Interface Makers

## Role
You are a senior front-end engineer rebuilding a single-page event site for a fictional design-engineering tool. Everything named on the page is invented: the tool, the event, the venue, the town, the speakers, the price in words, and every line of copy. Build one self-contained page with no external images, no external fonts fetched at runtime beyond system stacks, and no network calls. Media is drawn with CSS gradients, borders, shadows, and labelled placeholder boxes only.

## Goal
Recreate the feel of a dark, narrow, ticket-like invitation: a centred column about 576px wide at desktop, near-black blue-grey surfaces, one sky-blue accent, mono-spaced metadata chips, a glowing concentric-ring hero, an event-details list, a three-item schedule, and a five-question FAQ. The page must read as a printed pass that happens to glow. Motion is quiet: a slow fade-and-rise on load, three expanding rings behind the hero, and a ten-second beam pulse. Nothing bounces, nothing scrubs with scroll.

## Rules
- Invent all copy. Never reuse a real brand, person, place, venue, product, or price figure from any reference.
- Write the ticket price in words, for example fifty credits per person. Use no currency symbols and no currency codes anywhere.
- Email and links use the reserved example domain, for example hello@quillhaven.example followed by more words in the same sentence, never ending a sentence on that domain.
- Exact values only: every size in px, every colour as a hex value, every timing in ms with its easing named.
- Decorative layers are aria-hidden. Interactive elements keep a visible focus ring of 2px solid #38BDF8 with 2px offset.
- Respect prefers-reduced-motion: ambient loops stop, entrances land on their final state.

# Replica Specification

## §1 Palette and type
Palette, measured from the rendered page and its stylesheet:
- Page void: #09090B
- Card surface: #09090B at 97 percent opacity over the void, with a radial highlight rgba(255,255,255,0.10) at top centre fading to transparent at 78.73 percent
- Panel border: rgba(255,255,255,0.06); inset top highlight rgba(153,253,255,0.10)
- Primary text: #FFFFFF
- Secondary text: #A1A1AA
- Muted text: #71717A
- Faint text: #52525B
- Accent sky: #38BDF8; accent text light sky: #7DD3FC; deep accent for fills: #0EA5E9
- Ring fill: rgba(14,165,233,0.08) with shadow 0 8px 16px rgba(0,0,0,0.40)
- Divider: rgba(255,255,255,0.08)
- Sold-out rose accent for one small dot only: #F43F5E
Type stacks (system only, named after the measured families without fetching them): display sans for eyebrows, a neutral grotesque sans for body, and a mono stack ui-monospace, SFMono-Regular, Menlo, Consolas, monospace for metadata. Body is 16px with 24px line height. Eyebrows are 12px, weight 600, uppercase, letter-spacing 2.4px, colour #7DD3FC. Small text is 14px with 24px line height. Metadata chips are 12px mono, uppercase, letter-spacing 1.2px. Headings inside cards are 14px, weight 600, #FFFFFF. The visually hidden main heading still exists for assistive technology at 1px by 1px, clipped.

## §2 Page shell and frame
The body background is #09090B. A framed shell sits inset 16px from the left and right edges on desktop, full height, with 40px corner radius, left and right 1px borders in rgba(255,255,255,0.06), a vertical gradient from rgba(0,0,0,0.40) to transparent, backdrop blur 2px, and layered shadows: inset 0 1px 0 rgba(255,255,255,0.08), 0 -20px 28px rgba(0,0,0,0.10), 0 -30px 48px rgba(0,0,0,0.10), 0 -40px 96px rgba(0,0,0,0.10). Inside, the content column is 576px wide, centred, with 16px side padding on small screens and 0px once the viewport passes 640px. Total page height at 1440px wide is about 2791px. The shell fades in over 1500ms ease-in-out; the inner card rises 32px and scales from 0.96 over the same 1500ms. Below 640px the side frame is hidden entirely.

## §3 Hero ticket
Top spacing is 96px on desktop, 64px on mobile. A small wordmark row shows a 28px square logo placeholder box labelled with the fictional initial Q, next to the word Quillhaven in 16px weight 600. Below it, a mono metadata strip wraps four chips separated by 12px gaps: the date line, the start time, the fictional town, and the seat count of one hundred and fifty guests. Each chip is 12px mono uppercase in #A1A1AA with a 6px sky dot before the first chip. The hero headline is set as a large wordmark placeholder: two lines, Assembly in 64px display sans weight 600 letter-spacing -1.28px, and 2027 in the same size coloured #38BDF8. Behind the headline, three concentric rings of 180px diameter, border-radius 50 percent, fill rgba(14,165,233,0.08), expand from scale 0 at delays 1500ms, 3500ms, and 5500ms, each 6000ms linear, looping. A beam overlay with mix-blend-mode screen pulses opacity 1 to 0.5 to 1 over 10000ms linear infinite. One canvas element may draw faint diagonal light streaks at 6 percent white; label it decorative and pause it under reduced motion. Under the headline, venue lines in 14px #A1A1AA: the fictional hall name, then a fictional street line, then In-person and one hundred and fifty guests as two inline facts separated by a 4px dot. The invitation sentence is 18px, line height 28px, #E4E4E7, maximum width 480px: an invented sentence inviting interface makers to spend one evening seeing what the fictional team has been building. The call to action is a disabled-looking pill, height 44px, padding 0 20px, radius 999px, background #18181B, border 1px solid rgba(255,255,255,0.10), text 14px weight 600 #FFFFFF, reading that the assembly is fully booked, with a 8px rose dot #F43F5E before the text. It is not a link and takes no focus.

## §4 Introduction block
Eyebrow: ASSEMBLY 2027 in the 12px sky style. Two paragraphs, 16px, line height 28px, #A1A1AA, gap 24px between them, maximum width 576px. First paragraph invites the reader to be part of the first official gathering for the fictional tool, with over one hundred and fifty fellow developers and designers, drinks, and a preview of unreleased work. Second paragraph names the fictional hall and hometown, calls the evening a celebration for anyone who has spent five years making a cheerful mess of their markup, and keeps the tone warm. Inline emphasis words are #FFFFFF weight 500. No images in this block; a 1px divider rgba(255,255,255,0.08) closes it, margin 48px above and below.

## §5 Event details
A definition list with three rows, each row padded 20px 0, separated by 1px dividers rgba(255,255,255,0.08). Row label column is 160px wide, 12px mono uppercase #71717A; value column is 14px #E4E4E7 line height 24px. Rows: Location with the fictional hall and a fictional street address written without a real postal code; Date and time with a weekday, month, day, year, and a time range from half past five to eleven in the evening; Admission with the price written in words, fifty credits per person, plus a second line that registration is limited to one hundred and fifty guests. On mobile the label stacks above the value with 4px gap. A visually hidden heading names this section for assistive technology.

## §6 Schedule
Three schedule entries in a vertical list, gap 0px, each entry padded 24px 0 with a top divider. Each entry has a mono time range in 12px #38BDF8, for example 5:30 PM - 6:30 PM written with plain digits, a title in 14px weight 600 #FFFFFF with 8px top margin, and a description in 14px #A1A1AA line height 24px, maximum width 548px. Entries: an opening reception for settling in, collecting a fictional keepsake, and a drink before the keynote; a keynote presentation plus live demos from two invented speakers with invented names; an evening social for meeting other attendees over small plates and refreshments until eleven. A left rail of 28px holds a 8px sky dot aligned to each title, joined by a 1px vertical line rgba(255,255,255,0.08). Times are decorative duplicates of the text range and are aria-hidden where repeated.

## §7 FAQ
Eyebrow FAQS in the sky style, then five question blocks, gap 32px, each question 14px weight 600 #FFFFFF, each answer 14px #A1A1AA line height 24px with 4px top margin. Questions cover: whether the event is online (no, in person only, no online component); whether it will be streamed (no stream, recordings published the week after); recommended places to stay (two invented lodging names, one beside the venue, one a fifteen minute walk); whether tickets are refundable (no, purchases are final); and who to contact with a ticket question, answered with hello@quillhaven.example as the address to write to for help. Links inside answers are #FFFFFF with underline on hover over 150ms cubic-bezier(0.4,0,0.2,1). There is no accordion behaviour; every answer is visible at once. Footer spacing after the FAQ is 96px, with a centred 12px mono line in #52525B naming the fictional tool and year.

## §8 Decorative systems
Three systems only. First, the expanding rings described in §3. Second, the beam overlay: a full-width gradient band, mix-blend-mode screen, mask fading at both ends, opacity pulsing 1 to 0.5 over 10000ms linear infinite. Third, a faint grid or streak canvas at 6 percent white, static after first paint except for the beam pulse. A perspective badge near the ticket edge starts at rotateX(70deg) inside a 1000px perspective wrapper and settles flat during the 1500ms shell entrance. A ticket stub edge slides from translateY(100%) to translateY(0) with a 500ms transition. No parallax, no scroll-linked transforms, no cursor follower.

## §8A Motion Table
| # | Trigger | Element / property | From → to | Duration / delay / stagger (ms) | Easing | Scroll behaviour | Library + free alternative | Reduced-motion fallback | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Hero wordmark wrapper, opacity and translateY | opacity 0, translateY(-25%) → opacity 1, translateY(0) | 3000 / 1000 / 0 | ease-out | None; plays once on load | Web Animations API; free alternative: plain CSS keyframes | Set final state immediately, no travel | CDP |
| 2 | Page load | Framed page shell, opacity | opacity 0 → 1 | 1500 / 0 / 0 | ease-in-out | None | Web Animations API; free alternative: CSS transition on a mounted class | Show at full opacity at once | CDP |
| 3 | Page load | Inner card surface, opacity and scale | opacity 0, scale(0.96), translateY(32px) → opacity 1, scale(1), translateY(0) | 1500 / 0 / 0 | ease-in-out | None | Web Animations API; free alternative: CSS keyframes | Final state only | CDP |
| 4 | Page load | Isolated hero column, opacity and translateY | opacity 0, translateY(16px) → opacity 1, translateY(0) | 1500 / 0 / 0 | ease-in-out | None | Web Animations API; free alternative: IntersectionObserver plus CSS class | Final state only | CDP |
| 5 | Page load, looping | Three concentric glow rings, 180px diameter, scale and opacity | scale(0) opacity 0 → scale(1) opacity 1, centred with translate(-50%,-50%) | 6000 / 1500, 3500, 5500 / 2000 stagger | linear | None; infinite ambient loop behind hero | Web Animations API; free alternative: CSS keyframes with animation-delay | Remove rings or hold one static ring at 8 percent opacity | CDP |
| 6 | Scroll into view | Section blocks, opacity and translateY | opacity 0, translateY(16px) → opacity 1, translateY(0) | Measured shell values 1500 / 0 / 0; block start offsets 16px and 32px recorded in markup | ease-in-out | Trigger once when block enters viewport; no scrubbing, no parallax | Web Animations API; free alternative: IntersectionObserver plus CSS transition | Reveal instantly | CSS |
| 7 | Hover / focus | Text links, underline and colour | no underline → underline; colour stays #FFFFFF | 150 / 0 / 0 | cubic-bezier(0.4,0,0.2,1) | None | CSS transition utility; free alternative: hand-written transition property | Underline appears instantly; keep focus outline visible | CSS |
| 8 | Hover | Primary pill button, background and shadow | sky fill → lighter sky fill with soft glow shadow | 150 / 0 / 0 | cubic-bezier(0.4,0,0.2,1) | None | CSS transition utility; free alternative: hand-written transition | Instant colour swap | CSS |
| 9 | Ambient loop | Light beam overlay, opacity | opacity 1 → 0.5 → 1 | 10000 / 0 / 0, infinite | linear | None; fixed decorative layer | CSS keyframes; free alternative: Web Animations API | Hold opacity at 0.75, no pulsing | CSS |
| 10 | Loading state only | Spinner glyph, rotate | rotate(0deg) → rotate(360deg) | 1000 / 0 / 0, infinite | linear | None | CSS keyframes; free alternative: SVG SMIL | Replace with static text label | CSS |
| 11 | Page load | Ticket stub edge, translateY | translateY(100%) → translateY(0) | 500 / 0 / 0 (transition-duration utility) | cubic-bezier(0.4,0,0.2,1) | None | CSS transition utility; free alternative: hand-written transition | Stub shown in place | CSS |
| 12 | Page load | Perspective badge, rotateX | rotateX(70deg) with 1000px perspective → rotateX(0deg) | 1500 / 0 / 0 shell timing | ease-in-out | None | Web Animations API; free alternative: CSS transform keyframes | Badge flat and visible | CSS |

Rendered-versus-declared note: the stylesheet declares only two keyframe animations (the 10000ms beam pulse and the 1000ms spinner) plus 150ms and 500ms transition utilities at cubic-bezier(0.4,0,0.2,1). The entrance and ring motion is not in the stylesheet at all; it is created at runtime through the Web Animations API, which is why the table labels those rows CDP. Trust the rendered values: 1500ms ease-in-out shell, 3000ms ease-out wordmark at 1000ms delay, 6000ms linear rings staggered by 2000ms. Scroll-triggered block reveals share the shell timing; their 16px and 32px start offsets are recorded in the markup, so those rows are labelled CSS.

## §9 Layout measurements and accessibility
Measured geometry at a 1440px by 1000px viewport: the content column starts at x 432px and ends at x 1008px, exactly 576px wide, centred with 432px of void on each side inside the frame. The introduction eyebrow sits 24px above its first paragraph; paragraph measure is the full 576px with 28px line height, giving roughly 72 characters per line at 16px. Schedule titles measure 548px wide because the 28px dot rail is subtracted from the 576px column. FAQ questions and answers use the full 576px. The whole document measures about 2791px tall at this viewport, so the page scrolls roughly 2.8 viewport heights; reveals therefore matter for the schedule and FAQ blocks, which start below the fold. Heading order is one hidden main heading, then visible eyebrow headings for the introduction and FAQ, hidden headings for details and schedule, and 14px card headings beneath them; never skip a level for visual effect. Colour contrast: #FFFFFF on #09090B exceeds 15 to 1; #A1A1AA on #09090B is about 7.5 to 1; #71717A on #09090B is about 4.6 to 1 and is used only for labels at 12px uppercase with letter-spacing, never for body copy; #7DD3FC on #09090B is about 10 to 1. The rose dot #F43F5E is decorative beside text that already states the booked-out status in words, so colour is never the only signal. The metadata chips are a list, the details are a definition list, the schedule is an ordered list, and the FAQ uses heading plus paragraph pairs rather than a disclosure widget, matching the always-visible answers. Decorative rings, beam, canvas, and rail dots are aria-hidden and pointer-events none. The booked-out pill is a paragraph styled as a pill, not a disabled button, so it never traps keyboard focus. Link text is descriptive in context; the contact answer writes the full example-domain address as visible text so it can be copied without activating anything. Zoom to 200 percent must keep the column readable with no horizontal scrolling: the 576px column simply fills the viewport and the frame borders disappear below the 640px breakpoint equivalent. Print styles: white background, ink text #09090B, rings and beam removed, column full width, FAQ answers kept with their questions.

## Responsive
Breakpoints measured in the stylesheet: 640px, 768px, 1024px, 1280px, and 1536px, with the layout changing mainly at 640px and 768px. Below 640px the side frame disappears, side padding becomes 16px, hero top spacing drops to 64px, the headline drops to 44px, metadata chips wrap to two per row, and schedule descriptions use the full width. At 390px wide the rendered page shows no horizontal overflow and the hidden heading measures 16px. Between 768px and 1024px the column stays 576px; wider viewports only add void around the frame. Tap targets stay at least 44px tall. The rings shrink to 128px diameter below 640px and keep their 2000ms stagger.

## What does not exist
No navigation bar, no menu, no search, no form, no checkout, no seat picker, no countdown timer, no speaker photos, no sponsor logos, no map embed, no video, no accordion, no modal, no cookie banner, no footer link columns, and no second page. The booked-out pill does nothing. Do not add any of these.

## Build
One HTML file, one style block, one small script. Structure: frame shell, main column, hero ticket, introduction, details list, schedule list, FAQ, footer line. The script creates the entrance and ring animations with element.animate using the exact durations, delays, and easings in §8A, guards them behind a reduced-motion check, and draws the optional streak canvas once. All copy is invented in the file. Placeholder boxes carry visible labels such as Logo placeholder and Wordmark placeholder at 11px mono #52525B. No external requests of any kind.

## Verify
Check at 1440px and 390px widths: no horizontal overflow; column 576px at desktop; shell fade 1500ms; rings start at 1500ms, 3500ms, 5500ms and loop at 6000ms; beam pulse 10000ms; hover underline 150ms; price written in words with no currency symbol or code; the example-domain address never ends a sentence; reduced-motion shows the final state with no loops; focus ring visible on every link; headings in order with the hidden main heading present.
