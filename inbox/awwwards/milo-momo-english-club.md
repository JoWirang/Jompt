---
title: Milo & Momo English Club
sourceUrl: https://www.orabcs.com/
siteType: Landing Page
author: tole
tags: education, kids, english-school, playful, illustration
---

# Milo & Momo English Club

## Role

You are a front-end builder recreating a single long, playful landing page for a small neighbourhood English conversation school. The school teaches children first, and also runs beginner classes for adults and visiting recreation lessons for care and welfare facilities. The page should feel like a hand-made secret base rather than a corporate academy: warm paper, oversized rounded colour blocks, cat mascots peeking from edges, sticker-like icons, photographs of real lessons, and cheerful English display words mixed with friendly explanatory copy.

Build one self-contained page. Do not build a multi-page site, a booking system, a student portal, or a shop. Every call to action is a visual link or button only.

## Goal

A parent landing on the page should understand within one screen that this is a small, joyful, conversation-first English club for young children, that two trial lessons are free, and that contacting the school is easy. Scrolling should then answer, in order: what the school believes, what daily life there looks like, who teaches, which course fits my child or me, where the school is, what parents usually ask, and how to start. The emotional arc is smile first, information second, invitation last — and the invitation repeats, because parents decide slowly.

## Rules

- Use only the fictional brand, people, places, prices, dates, and copy given in this specification. Do not reuse any real school name, teacher name, address, phone number, social handle, or photograph.
- All media are labelled placeholder boxes: a soft-coloured rectangle with a centred caption such as "Photo: children laughing during a group lesson". Never hotlink stock imagery and never leave an empty grey box without a label.
- Contact details use reserved example addresses only, for example hello@milo-momo.example and https://milo-momo.example/trial. The phone number shown is fictional: 000-0000-0000.
- No cookie banner, consent bar, age gate, newsletter pop-up, chat widget, or app-install prompt anywhere on the page.
- No pricing table. The only commercial claim is the free-trial offer stated in the copy below.
- Motion must follow the measured table in §8A. Where a duration is not listed there, do not invent one; use an instant state change or the nearest listed pattern and keep it subtle.
- Respect reduced-motion preferences: looping decorative animation stops, scroll reveals become instant, and the hero slideshow still advances but without crossfade flourish.
- Keep the page fully usable with a keyboard: the menu button, slideshow dots, course links, FAQ expanders, and contact buttons are real buttons or links with visible focus states.

# Replica Specification

## §1 Palette and type

The palette is warm and primary-school bright, measured from the reference design and limited to seven values in this build:

- Paper white `#fff` — cards, course panels, header surfaces, text on saturated blocks.
- Ink `#242424` — body text, headings, outlines, footer text.
- Warm cream `#f5f4ef` — the page ground behind sections, the full-screen menu, and the FAQ band.
- Marigold orange `#ff8000` — the large "secret base" location block, primary accents, sticker highlights.
- Pale lemon `#fffca9` — the stepped backdrop behind the social-photo band and soft highlight chips.
- Leaf green `#197848` — one course accent, small labels, and success-style details.
- Signal red `#dc271f` — the other course accent, trial badges, and urgent-but-friendly highlights.

A golden-yellow accent also appears in small icons and heading words; describe it in words and reuse the marigold or pale lemon above rather than adding another colour value. Saturated blocks always carry white or ink text with generous padding; never place small ink text directly on orange.

Type character: two voices. The first is a rounded, geometric Latin sans with friendly, slightly squarish letterforms, used in medium to extra-bold weights for English display words such as "Course", "Secret Base", and "Free Trial Lesson", for numerals, and for short labels. The second is a clean humanist sans with even stroke weight and open apertures, used for all explanatory sentences, navigation, and FAQ text. Headings are bold but never condensed; letter-spacing stays near normal, with display words sometimes set very large and tight. Body copy is large for a school site — roughly 15–18px at desktop, line-height around 1.75–1.9 — because parents read it on phones at arm's length. Section eyebrow labels are small, bold, and paired with a sticker icon. The hero wordmark letters are individual spans so they can rise one by one.

Layout rhythm: a centred container about 74% of the viewport on desktop (about 87% on small screens), with some bands breaking wider to about 93%. Sections overlap: rounded colour blocks slide over the previous band with negative top margins, so the page reads as stacked paper sheets. Corner radii are large and fluid — section blocks round at roughly 7vw on desktop and about 15vw on phones, cards at roughly 4vw and 6vw respectively, pills and dots fully round. Photographs carry the same generous rounding as cards. Dashed and dotted rules in cream separate list rows instead of hard borders.

## §2 Header and full-screen menu

At the very top, over the hero, sits a quiet header: on the left a small wordmark lockup (a cat-face mark beside the school name) with a one-line catchphrase under it naming the neighbourhood and "children's English conversation club"; on the right, a round menu button with three horizontal lines. On the home page the header logo and catchphrase start hidden and fade in once the visitor scrolls past the hero into the social band, so the hero artwork owns the first screen. The menu button itself is fixed and always reachable.

Opening the menu fills the viewport with a warm cream overlay. Inside, a white rounded box holds: the wordmark again, the school address and fictional phone number, a two-column list of large navigation links (Home, A greeting from the teacher, Children's course, Adult course, Care & welfare course, Visit us, Questions, Contact, News & blog, and a highlighted link "Questions parents ask us"), and a row of round social icons labelled for a video channel, a photo feed, and a messaging app. A cat mascot illustration peeks from one corner of the box. The three menu lines morph into an X while open. Closing returns focus to the menu button. The overlay scrolls internally on short screens; the page behind it does not scroll.

Above the header on narrow screens, a slim information strip shows the neighbourhood line, the fictional address "12 Lantern Lane, Maple District", and the phone number, stacked and centred. Keep it factual and small; it is a reassurance strip for parents, not a banner advertisement.

## §3 Hero — slideshow, wordmark, and sticker icons

The hero is a full-bleed photographic slideshow of six lesson moments, crossfading automatically every three seconds, with small pagination dots. On desktop the cursor becomes a grab hand over the hero; dragging or swiping horizontally moves to the previous or next slide, and a simple tap on the left or right half steps backward or forward. Autoplay restarts after any manual step and pauses while the tab is hidden. Each slide is a labelled placeholder in this build: "Photo: preschoolers singing with flashcards", "Photo: elementary students acting out a skit", "Photo: teacher reading a picture book aloud", "Photo: children decorating seasonal crafts", "Photo: a student presenting a poster in English", "Photo: the class waving at the camera".

Over the lower part of the hero, the school name appears as oversized individual letters that rise and settle one after another on load, accompanied by six small sticker icons — a flower, a cat face, a speech bubble, a star, a leaf, and a music note — that pop in with a springy scale. After the entrance, some stickers periodically spin a full turn with an elastic ease, while the cat stickers wiggle with a short rotation sequence; these idle loops are staggered so the hero never moves all at once. A cat mascot illustration sits at one edge of the wordmark as if supervising.

Under the hero, a centred message block on cream carries the headline "English is something you learn with a smile." followed by two short lines: the moment a child thinks "I said it in my own words!" and smiles is the signal that English is becoming a favourite. The word "smile" is highlighted in a warm accent. Keep this block airy, with the headline at display size and the supporting lines at large body size.

On desktop only, moving the pointer across the hero occasionally drops a small sticker image at the pointer position once the pointer has travelled a set distance; the sticker pops in elastically, rotates, then falls away downward and fades. This trail is decorative, never blocks clicks, and is disabled for touch and reduced-motion visitors.

## §4 Social band, news, and video

Next comes a stepped pale-lemon backdrop, built from overlapping rectangular steps that descend across the band like stairs, holding a photo-feed strip: a heading row with a camera icon, the word for the photo feed, and the fictional handle @milo.momo.english, followed by a grid of six square photo placeholders with short seasonal captions about a recital rehearsal, a visit to a support facility, and decorating a tree. A "Load more" pill and a "Follow" pill sit under the grid; both are visual only. Sticker cats and icons decorate the corners of the band, slightly rotated. The grid items rise and fade in as a staggered group when the band enters the viewport.

Below, a two-column media row pairs a "Blog — News & journal" list with a video panel. The blog list shows three dated entries with category chips: a December note cheering the children on, a September note answering a child's hard question, and an August note about a visiting lesson at a support facility. Dates are fictional and formatted year.month.day. The video panel is a labelled placeholder, "Video: our official channel — a local TV crew visited the classroom", with a play button and a caption line. On phones the two columns stack, blog first.

## §5 Teacher greeting

A white rounded card introduces the teacher. The eyebrow reads "Hello, I'm Mina" in the display face, beside a portrait placeholder captioned "Photo: Mina, founder and teacher, smiling with the classroom cat". The greeting is set in two languages side by side on desktop — English first, then the same message in the school's local language rendered here as friendly English paraphrase — and stacked on phones. The message, in fictional copy: "What is good English? Perfect grammar is good, of course. But here is what I think: even imperfect English that reaches the other person is good communication. Don't go silent. Use the words you have and try. Look the other person in the eye, listen, and start with something simple — 'Yes.' 'No.' 'I don't know.' That is all it takes to begin." A small cat illustration holds a "translate" speech bubble between the two text columns, and a text link with a round arrow invites visitors to read Mina's full greeting and background. The card overlaps the band above it, continuing the stacked-paper rhythm.

## §6 Courses

A centred heading pairs the display word "Course" with a short line explaining that lessons are group-based and conversation-centred, in a relaxed atmosphere. Three large course cards follow, each with a photograph placeholder, an eyebrow naming the format, age chips, a display title in English, a local-language subtitle, a paragraph of honest explanation, and a pill link "See course details" with a round arrow button.

The first card, accented in signal red, is "Children" for preschool, elementary, and junior-high students, taught in groups. Its copy explains that the aim is not exam preparation but the joy of speaking and the possibilities it opens; some families move to cram schools in the upper elementary years, and that is fine — the conversation confidence built here is what school English alone cannot give. The second card, accented in leaf green, is "Adult" for high-school students, university students, and working adults, taught one-to-one or in small groups for beginners: people who want to speak but feel they cannot, who want everyday conversation, who have relatives abroad, or who love songs in English. It reassures visitors that even those turned away elsewhere can feel themselves speaking here. The third card, accented in marigold, is "Welfare" for care facilities and disability-support facilities, taught as visiting lessons: English recreation at day services, group homes, and senior clubs, where the goal is not language acquisition but the stimulation of touching something new.

Cards stack vertically with generous gaps on all sizes, alternating the photograph side on desktop. Age chips are small outlined pills. The accent colour appears in the eyebrow, chips, and arrow button only; card bodies stay white so the photography carries the colour.

## §7 Free-trial invitation

A full-width invitation band repeats twice on the page, once after the courses and once near the end. It announces "Free Trial Lesson" in large display type with a red badge reading "Up to 2 lessons free!", and a line saying that enquiries alone are welcome. Three contact routes sit side by side as large pill buttons: a messaging-app button labelled "Message us — replies within opening hours", an email button labelled "Email us — replies within opening hours", and a phone button showing 000-0000-0000 with hours "Weekdays 14:00–20:00, weekends 10:00–15:00, closed Mondays and Tuesdays". A cat mascot with a flower decorates the band. On phones the three buttons stack full-width. The email route points to hello@milo-momo.example; the messaging route is a visual button only.

## §8 Secret base — visit us

The location block is the page's boldest moment: a marigold-orange rounded sheet, overlapped over the previous band, headed "Secret Base" in white display type. It explains that the school hides quietly in a residential street like a secret base, and that alongside children's classes there are adult classes for people who feel unsure about English and visiting lessons for care facilities. A collage of five photo placeholders shows the entrance, the classroom, a reading corner, student artwork, and the garden. An address card in white lists "Milo & Momo English Club, 12 Lantern Lane, Maple District" with travel notes: "Maple Station — 10 minutes by car, 15 on foot", "Hillcrest Station — 3 minutes by car, 10 on foot", and "Lantern Lane bus stop — 3 minutes on foot", each with a small transport icon. A pill link "Classroom guide & access" with a round arrow closes the block. Small sticker icons are scattered over the orange, slightly rotated, never covering text.

## §9 Questions parents ask

A cream rounded band headed "FAQ" holds three question cards in a row on desktop, each topped with a gently swaying cat illustration that rocks a few degrees either side of upright on a slow loop, offset per card so they never sway in unison. The questions and answers, in fictional copy: "Are lessons entirely in English?" — No; English and the local language are mixed so children never feel English is something incomprehensible, and as stress drops they relax and gradually receive English naturally. "Do you use textbooks?" — Preschoolers use original and licensed materials without buying a book; elementary students use a textbook and workbook building listening, reading, speaking, and writing, plus seasonal event lessons and crafts; junior-high students also get schoolwork follow-up. "Must parents join the lesson?" — Children attend on their own; parents may wait in the viewing space and watch. A "See more" expander reveals further questions with a smooth height animation, and a separate banner below invites visitors to a page where the classroom cat answers parents' doubts about children's English from a fair point of view, decorated with a question-mark sticker and a pair of eyes that follow the theme. The banner is a visual link only.

## §10 Footer and fixed invitation bar

The footer opens with a wide photographic band captioned "Have fun with English!" in display type, followed by an endless horizontal marquee strip of repeating illustrated tiles sliding slowly leftward in a seamless loop. Below, on cream, the wordmark and address repeat with the fictional phone number, a two-column link list mirroring the menu, round social icons, and three small-print paragraphs listing, in fictional form, the junior-high schools, elementary schools, and kindergartens that current and former students attend — presented as a quiet trust signal for local parents, separated by vertical bars. A privacy-policy link, a note that photographs are used with parental permission and may not be reused, and a copyright line for the fictional school close the page.

Once the visitor scrolls past the hero, a fixed invitation bar docks to the bottom of the viewport: a translucent white, blurred strip with a small cat and flower, the words "Free trial lesson here", and three compact buttons for message, email, and phone. It hides itself while the in-page invitation bands or the footer are on screen, so the invitation never doubles up, and it respects the device safe-area inset. On desktop it is slimmer and centred; on phones it spans the full width with thumb-sized targets.

## §8A Motion Table

Measured motion only. Durations below come from the reference design's styles and scripts; anything not listed is not recorded and must not be invented.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Hover | Links and linked images | Opacity fades to 0.7 | 300ms | ease (default) |
| Scroll past hero | Header logo and catchphrase | Fade and visibility toggle in | 400ms | ease |
| Click | Menu button lines | Lines move and rotate into an X | 300ms | ease |
| Click | Full-screen menu overlay | Opacity and visibility fade in | 300ms | ease |
| Load | Hero wordmark letters | Rise from 60% offset and fade in, 80ms stagger | 500ms | back.out(1.7) |
| Load | Hero sticker icons | Scale from 0 and fade in, 80ms stagger | 500ms | back.out(2) |
| Idle loop | Flower stickers | Full 360-degree spin, random 3–7s rest between spins | 1200ms | elastic.out(1, 0.5) |
| Idle loop | Cat stickers | Wiggle rotation sequence −8, 7, −4, 0 degrees | 120ms / 180ms / 160ms / 200ms | power1.out / power1.inOut |
| Autoplay | Hero slideshow | Advance to next slide every 3000ms; swipe threshold 50px | 3000ms interval | not recorded |
| Pointer travel | Hero sticker trail | Pop in elastically, rotate, fall 120vh and fade | 1000ms | elastic.out(1, 0.3), then back.in(0.4) |
| Scroll into view | Section content batches | Fade up from slight offset and blur, 50ms stagger, starting at 80% viewport height | 500ms | not recorded |
| Scroll into view | Social photo grid items | Fade up, 150ms stagger, starting at 80% viewport height | 600ms | power2.out |
| Idle loop | FAQ cat illustrations | Sway between −2 and 2 degrees, offset per card | 5400ms | cubic-bezier(.3,1.6,.6,1) |
| Idle loop | Footer marquee track | Translate from 0 to −50% for a seamless loop | 30000ms | linear |
| Hover | Rolling text labels | Label rolls up out of its mask | 300ms | cubic-bezier(.18,.89,.63,1) |
| Click | FAQ / voice expander | Height opens or closes; extra items fade up 100ms stagger | 800ms height, 600ms items | power2.out |
| Scroll | Fixed invitation bar | Slides and fades in after the hero, hides over invitation bands and footer | 300ms | ease |

## Responsive

One breakpoint does nearly all the work: at 1000px and above the desktop layout applies; at 999px and below the phone layout applies. There is no separate tablet design — narrow windows simply get the phone layout, which is honest to the reference and keeps type large. The container widens from about 74% to about 87% of the viewport, section corner radii grow from roughly 7vw to roughly 15vw, display type steps down through fluid clamp sizes (hero-scale words from about 60–95px down to phone sizes, section headings around 23–35px, body text holding 14–15px minimum), and multi-column rows — media row, teacher greeting, FAQ cards, contact buttons, footer links — stack into a single column. The header logo grows to about two-thirds of the viewport width on phones, the menu box padding tightens, and the fixed invitation bar becomes full-width with safe-area padding. Hover-only effects (opacity fades, rolling labels, the sticker trail) are gated behind hover-capable pointers; touch visitors get the slideshow swipe, tap halves, and dots instead. This specification was reconciled at a wide desktop width and a small-phone width; intermediate widths follow the single breakpoint rule above rather than a separately verified design.

## What does not exist

There is no pricing or fee table, no online booking calendar, no student login, no e-commerce, no search box, no language switcher that changes the page, no cookie or consent banner, no chat widget, no newsletter form, no testimonial carousel, no map embed (travel notes are text with icons only), and no dark mode. The blog, video, social feed, and course-detail links are visual entries on this single page; they do not open further pages in this build. Do not add any of these.

## Build

Build a single page with semantic landmarks: header with menu button and overlay navigation, main containing hero, message, social band, media row, teacher greeting, courses, invitation, secret base, FAQ, questions banner, and the repeated invitation, then footer and the fixed invitation bar. Use the seven palette values from §1 and no others. Represent every photograph, illustration, icon, and video with a labelled placeholder box in a palette tint, keeping the aspect ratios described (hero wide, social squares, course cards landscape, portrait upright). Implement the slideshow with autoplay, dots, swipe, and tap halves; the menu overlay with focus return; scroll reveals that fire once; the FAQ expander; and the fixed bar that hides over invitation bands and the footer. All copy comes from this specification; contact links use the reserved example addresses given. The page must work without any network requests beyond its own file.

## Verify

Check that the hero advances every three seconds and responds to swipe, tap halves, and dots; that wordmark letters and stickers animate once on load and then idle without moving in unison; that the header logo appears only after the hero; that the menu opens, closes, traps no focus, and returns focus to its button; that course, FAQ, and contact content matches §6, §7, and §9 exactly; that the fixed bar appears after the hero and disappears over both invitation bands and the footer; that at 999px the layout switches cleanly with no horizontal scrolling and no text under 14px; that reduced-motion stops loops and reveals; and that no cookie banner, price, real name, real address, or unlabelled media placeholder appears anywhere.
