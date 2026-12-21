---
title: Batchframe
sourceUrl: https://picmal.app
siteType: Tech & SaaS
author: agot
tags: desktop app, media converter, offline tools, pricing, landing page
---

# Batchframe

## Role

You are a senior front-end engineer building a homepage for a fictional desktop media utility. Reproduce layout, motion, and interaction behaviour faithfully from this specification, using only the fictional brand, copy, and placeholder media defined here.

## Goal

Build a single-page homepage for Batchframe, a desktop app that converts, compresses, and edits images, video, audio, and PDFs locally, offline, no account, no subscription: interactive app-window mockup with tool-switching sidebar, eight-card feature grid animating on scroll, reviews wall, pay-once pricing with computer-count selector, FAQ, closing call to action, large footer with formats modal.

## Rules

- Fictional brand only: the product is Batchframe. Never use any other product, company, reviewer, or person name. Generic platform words such as desktop, Finder-style file manager, and operating system are allowed; competitor names are not.
- No photographs of people. Reviewer avatars and any portrait slots are labelled placeholder tiles with initials-free gradient fills and the caption "Reviewer avatar placeholder". Never generate or embed a face.
- Money amounts are written in words, for example "twenty-nine, once" and "twenty point three zero during the sale". No currency symbols and no currency codes anywhere.
- Links that would leave the page point to paths on batchframe.example written mid-sentence, for example "the full format list lives at batchframe.example/formats for reference", never as the final token of a sentence.
- Motion values in section 8A are rendered or measured values, each labelled with its source. Implement them as written; do not substitute generic smooth defaults.
- Honesty labels: this specification was captured from served HTML, CSS, and JavaScript plus a headless-browser animation capture. No live visual observation was available, so anything marked "not observed" must be built to the stated fallback rather than invented detail.
- Capture outcome: succeeded on the second attempt via a domcontentloaded variant, recording one hundred fourteen rendered events (hero reveal and feature-grid scroll animations). Reviews, pricing, cookie, and modal rows rest on measured CSS and JavaScript literals, as those states were not triggered during capture.

# Replica Specification

## §1 Palette and type

The design supports light and dark schemes through CSS light-dark() values; both schemes are specified and the build must honour the visitor's colour-scheme preference, with a manual dark-mode toggle in the footer.

Palette, measured from the served CSS custom properties:

- Accent: #1b5bff in light scheme, #3b82f6 in dark scheme. Accent dark: #1450e0 light, #2563eb dark. Brand blue: #1450e0. On-brand text: #f1f6ff.
- Background: #fbfbfb light, #0a0a0a dark. Subtle background: #f3f3f3 light, #141414 dark. Surface: #ffffff light, #131313 dark.
- Text: #252525 light, #f5f5f5 dark. Secondary text: #646464 light, #8c8c8c dark. Quiet text: #8a8a8a light, #737373 dark.
- Border: #e6e6e6 light, #262626 dark. Control fill: #ededed light, #262626 dark. Control hover: #e3e3e3 light, #2f2f2f dark.
- Action button: #0b0b12 light, #e5e5e5 dark, with on-action text #fbfbfb light and #0a0a0a dark. Ink field: #0b0b12.
- Success #065f46 and #34d399, warning #92400e and #fbbf24, danger #991b1b and #fca5a5, each on a tinted surface in both schemes (success #d8f1e9 and #213a32, warning #faedd7 and #433620, danger #f9e0e0 and #422929).
- App-window palette: background #ffffff light and #1e1e1e dark; title bar #f6f6f6 and #2a2a2a; text #1d1d1f and #f5f5f7; dim #86868b and #98989d; separator black or white at eight percent; alternating row at two and a half or three and a half percent; fill #e5e5ea and #3a3a3c; system accent #007aff and #0a84ff, accent fill #0066cc; green #28cd41 and #32d74b.

Type, measured:

- Sans stack: ui-sans-serif, -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Helvetica Neue", "Segoe UI", system-ui, sans-serif. Mono stack: ui-monospace, "SF Mono", "JetBrains Mono", Menlo, Monaco, Consolas, monospace. File names and sizes inside the app mockup use the mono stack.
- A handwriting accent face (measured as Grape Nuts) is used for small handwritten-style annotations; a free substitute is Caveat. Confine it to annotation labels, never body copy.
- Display size token: clamp(2.125rem, 5vw, 4rem). Title token: clamp(1.5rem, 1.38rem plus 0.5vw, 1.75rem). Lead token: clamp(1.125rem, 1.07rem plus 0.25vw, 1.25rem). Body token: 1.0625rem. Small token: clamp(0.875rem, 0.815rem plus 0.24vw, 0.9375rem).
- H1 uses the display token at line-height 1.04, letter-spacing minus 0.035em, weight 500. H2 uses the title token at line-height 1.15, letter-spacing minus 0.02em, weight 500. H3 uses the lead token at line-height 1.35, letter-spacing minus 0.01em, weight 500. Body text line-height 1.6, letter-spacing minus 0.011em. Small text line-height 1.55.
- The mobile capture measured the H1 at 34px in a 390 by 844 viewport with no horizontal overflow, consistent with the display clamp minimum.
- Radii: small 4px, medium 6px, large 8px, extra-large 12px, double-extra-large 16px; pills fully rounded. The app window uses the larger radii with a soft layered shadow.

## §2 Sale banner, cookie prompt, and navigation

- A sale banner sits above the navigation: "New Year. Batchframe is thirty percent off until the tenth of January." with a "See prices" link. Banner steps enter with a rise animation: opacity 0 and translateY(6px) to rest, 360ms, cubic-bezier(0.23, 1, 0.32, 1), both fill, with the second step delayed 60ms. Banner links transition transform 150ms cubic-bezier(0.23, 1, 0.32, 1) and background colour 150ms ease; pressing scales the link down slightly (exact press scale not observed; use 0.97 as the stated fallback).
- A cookie prompt card asks "Can this site use a cookie?" with the explanation "An affiliate cookie, to credit whoever sent you. Nothing else on the site sets one, and the app uses none." and three actions: Details, No, Yes. The card enters with a rise: opacity 0 and translateY(8px) to rest, 240ms, cubic-bezier(0.23, 1, 0.32, 1), both fill. Its buttons transition background colour and scale over 150ms ease-out. Whether the prompt appears on first visit only was not observed; show it once per session and remember the choice in local storage as the stated fallback. The prompt was not triggered during capture, so these values are CSS-measured.
- Navigation: product wordmark on the left; links Help and Changelog; a "Try free" action; and a buy button reading "Buy for twenty-nine" with the sale price "twenty point three zero" shown alongside during the sale, the regular amount struck through. A menu button labelled "Open main menu" appears on small screens and reveals Help, Changelog, and the buy button. Menu open and close motion was not measured; use the generic 150ms cubic-bezier(0.4, 0, 0.2, 1) transition on opacity and transform as the stated fallback.
- Generic links transition colour and text-decoration colour over 200ms. Generic controls use the measured default transition of 150ms cubic-bezier(0.4, 0, 0.2, 1), with duration utility steps of 150ms, 200ms, and 300ms present in the stylesheet.

## §3 Hero and interactive app window

- H1, two sentences: "All your media tools in one desktop app. Nothing gets uploaded."
- Sub-line: "Convert, compress, cut out backgrounds, transcribe recordings, merge PDFs. Hundreds of files at a time, without a browser tab."
- Actions: a primary "Try free for seven days" button and the buy button with both amounts in words. Trust line: "Trusted by seven hundred seventy plus desktop users" beside a row of avatar placeholders. Fine print: "Pay once, fourteen-day refund. Requires the current desktop operating system or later." (The captured copy named a specific operating-system version; keep the fictional version generic but equivalent in meaning.)
- Hero entrance, rendered: six elements, opacity 0 to 1 and translateY(8px) to 0, 600ms, delays 80, 120, 160, 200, 240, 320ms, fill both. Declared easing cubic-bezier(0.23, 1, 0.32, 1); capture reported linear — implement the declared curve and record the discrepancy in a code comment. Delays are per-element custom properties: gaps of 40ms four times, then 80ms.
- Below the hero copy sits the interactive app-window mockup, built entirely with HTML and CSS. A sidebar lists tools grouped under headings. Top group: Convert, Compress, Crop, Transcribe. Image group: Remove Background, Upscale, Vectorize, App Icons. Video group: Combine Videos, Slideshow, Download Video. Audio group: Merge Audio, Split by Chapter. PDF group: Combine PDFs, Split PDF, Organize Pages, Images to PDF.
- Clicking a sidebar tool swaps the main pane to that tool's file table and updates a hint line under the window; the default hint reads "Click a tool in the sidebar to see it." and the drop pane hint reads "Drop your files here" with "Choose files" and a keyboard-shortcut note. Tools without a dedicated pane fall back to the drop pane. Sidebar items carry aria-pressed state, and item hover transitions run at 120ms (measured on the window item class; easing not stated, use ease).
- Each pane is a nineteen-row file table with tool-specific columns. Convert: Name, From, To, Size, Status; photo files HEIC to JPEG, sizes about one to three and a half megabytes, all Done, footer "Done, nineteen files converted" with a "Show in file manager" action. Compress: Name, Quality, Size, Saving, Status; mixed media, Balanced quality, savings about sixty to ninety-five percent, Ready, footer "Nineteen files ready. Drag more files to add them." Crop: screenshots 2880 by 1800 becoming 2652 by 1574, "Auto-trim borders, five percent". Transcribe: recordings with language, length, Done or Waiting, footer "Five transcripts saved next to their files", High Quality, TXT, SRT, VTT choices, Cancel action. Remaining panes follow the same pattern: nineteen rows, mono file names, summary footer, one primary action. Invent neutral file names; generic camera patterns such as IMG_4821.heic may be kept.
- Window scaling, measured in JavaScript: the window content is designed at 1040px wide and scaled by a custom property equal to the smaller of 1 and the available content width divided by 1040; when the content width falls below 560px the scale is fixed at 0.62 and the window is marked cropped, hiding the right portion rather than shrinking further. Recompute on resize. This keeps table text at desktop size on phones, cropped, instead of microscopic.

## §4 Feature grid

Heading: "One app instead of six websites", with the line "And none of them sees your files." A short review quote sits above the grid: a sentence praising the simplicity and speed of batch conversion and compression, attributed generically to "a desktop-software review site" with a placeholder logo tile; do not name a real publication.

Eight cards in a two-column grid on desktop, one column on small screens. Each card has an H3, one supporting sentence, and a miniature animated interface scene. Scroll behaviour, measured in JavaScript: an IntersectionObserver with threshold 0.45 watches each card; when a card first intersects it is marked in view, its scene transitions from the offset state to rest, any count-up number inside runs, and the card is unobserved so the animation plays once. The animation-ready attribute is only set when the visitor has not requested reduced motion and IntersectionObserver exists; without it, scenes render in their final state. All scene transitions share the easing cubic-bezier(0.22, 1, 0.36, 1), confirmed by the rendered capture.

The cards, in order:

1. "A whole folder in one drop." — "Drop four hundred phone photos, get JPGs. The originals stay where they were." Scene: folder arriving from translate(40px, -70px), rotate(-8deg), opacity 0 over 700ms; dashed drop zone settling over 400ms after 450ms; progress bar filling over 1100ms after 600ms; count-up 0 to 214 of 400 over 1100ms ease-out-cubic. Labels: "Holiday 2026, four hundred photos, HEIC", "Converting to JPEG", live count.
2. "The files other apps refuse." — "Save them as the ones they take." with a "See the list" action that opens the formats modal. Scene: rows of refused-to-accepted format pairs (for example MKV to MP4, HEIC to JPG, WebP to PNG, camera RAW to JPG, FLAC to MP3, PSD to PNG) rising in sequence, each row translating and fading over 500ms with delay equal to its index times 90ms plus 150ms; a large "one hundred plus formats it opens" figure.
3. "See the saving before you press." — "Every file shows its estimated size." Scene: four saving bars labelled by file type with percentages near ninety-three, seventy-two, eighty-five, and sixty percent and resulting sizes in megabytes; each bar width animates over 1100ms after a 150ms delay from full width down to its saved proportion. The capture recorded eight such width transitions at 1100ms with 150ms delay, the most frequent event group.
4. "Cut out, upscale, trace." — "Clean PNGs, bigger photos, SVG logos." Scene: plant placeholder revealed by a clip-path wipe over 1200ms after 250ms, chips "Remove Background", "Upscale two times", "plant.png, Transparent". Labelled placeholder, not a photograph.
5. "Transcribe, join, split." — "Recordings to text, clips to one video, audiobooks by chapter." Scene: a transcript card with timestamped lines at four, seven, eleven, fifteen, and nineteen seconds forming a short fictional dialogue about a bakery, a saved subtitle file note, and an SRT chip; rows rise over 550ms with delay equal to index times 90ms plus 100ms.
6. "Merge, split and reorder PDFs." — "Drag the pages into order." Scene: six page thumbnails numbered one to six, one lifted and rotated as if being dragged: the lifted element transitions translate and rotate over 600ms after a 250ms delay, settling at translateY(-12px) and rotate(4deg) in its resting highlighted state. A file label reads "scans-october.pdf, twenty-four pages" with a Save action. Write the file name generically as "scans.pdf" to avoid reusing captured naming.
7. "Lives where you already work." — "Right-click a file, run a Shortcut, or watch a folder." Scene: a context-menu mockup listing Open, Open With, Get Info, Quick Look, then two product entries "Batchframe, Convert" and "Batchframe, Compress"; chips for the file manager, Shortcuts, and a launcher extension. Rows rise with the 500ms, index-times-90ms-plus-150ms pattern.
8. "Works with the Wi-Fi off." — "No server, no account. Only downloads need the internet." Scene: control-centre card, Wi-Fi Off and Bluetooth Off tiles; Wi-Fi tile background over 400ms after 300ms; slash stroke-dashoffset over 450ms after 650ms; status "Converting thirty-eight files", then "Thirty-eight files converted", then "Nothing left your computer".

Card links transition over 200ms. Under reduced motion, card link transitions are removed, the lifted page rests at its highlighted offset without animating, and no scene starts from an offset state.

## §5 Reviews wall

- Heading: "From the people who use it", set across two lines on desktop.
- A masonry wall of review cards: short quote, avatar placeholder, fictional reviewer label. Write a dozen or more distinct quotes in the captured spirit (daily video-to-audio conversion, batch images for websites, folder watching, clipboard optimisation, one-time purchase, speed with large video files, saving over one and a half terabytes in words) without copying any captured quote or name.
- Layout, measured in JavaScript: three columns at 64rem and above, two at 48rem and above, one below; overflow cards go to the shortest column. Collapsed shows picked reviews only (three on one column; six on wider layouts as fallback, exact count not observed) in a viewport transitioning height over 600ms cubic-bezier(0.22, 1, 0.36, 1). Toggle reads "Show twenty-five more reviews" with live count, "Show fewer" when expanded.
- Expanding, measured in JavaScript: the viewport height animates from its current height to the full grid height through the same 600ms transition, overflow is clipped during the animation and released on transition end, and each newly revealed card animates with the Web Animations API from opacity 0 and translateY(12px) to rest over 450ms with cubic-bezier(0.22, 1, 0.36, 1), delay equal to its position among revealed cards capped at eight, times 40ms, fill backwards. Collapsing reverses the height, marks hidden cards inert, and if the wall top is above a 96px offset it smooth-scrolls back to 96px from the top. Under reduced motion the height change and card animations are skipped and scrolling is instant.
- The wall was not expanded during capture, so these values are JavaScript-literal and CSS-measured, not rendered.

## §6 Pricing

- Heading: "Pay once, keep every tool". Line: "Pick how many computers, the app is the same." The captured copy counted desktop machines of one platform; the fictional version says computers throughout.
- A segmented selector labelled "How many computers?" with options one, two, five, and ten. The price display shows the regular amount twenty-nine struck through and the sale amount twenty point three zero, with the note "Thirty percent off until the tenth of January." A ladder line explains the next tier, for example "Two computers is seven more" during the sale and "Two computers is ten more" at regular price; both strings were measured in the captured markup.
- Buy button: "Buy for twenty point three zero" during the sale, updating with the selected tier. A "Try free for seven days" secondary action. Reassurance lines: "Not for you? Email me within fourteen days and I refund it, no questions." and "Requires the current desktop operating system or later."
- "What you get" list: convert and compress images, video, audio, and PDFs, hundreds at a time; cut out backgrounds, upscale photos, transcribe recordings, merge and split PDFs; everything runs on your computer, nothing gets uploaded; use it on the selected number of computers (this line updates with the selector); command line tool, Shortcuts, launcher extension, and watched folders; free updates forever, no subscription.
- Below: "More than ten computers? Email me." and "Upgrades, new computers, and discounts are in the FAQ." Contact address written mid-sentence, for example "write to support at batchframe.example for help" — if an address-like string is used it must not end a sentence.
- Selector motion, measured in JavaScript: on tier change, price elements animate with the Web Animations API from opacity 0.4 and translateY(2px) to opacity 1 and no transform over 180ms with cubic-bezier(0.22, 1, 0.36, 1); the animation is skipped entirely under reduced motion. The selector was not operated during capture, so this row is a JavaScript literal.
- Tier prices beyond the one-computer tier were not present in the captured text; the upgrade differences in the FAQ (section 7) imply the ladder. State the one-computer amounts exactly as above and compute other tiers only from the FAQ differences, labelled as derived, or show the ladder line without absolute amounts for higher tiers. Do not invent absolute tier prices.

## §7 FAQ, closing call to action, footer, and formats modal

- Heading: "Frequently asked questions", with the line "Something not covered here?" and a support contact written mid-sentence.
- Twelve questions, in order, answers fictionalised preserving captured meaning: free trial (seven days, every tool, no card or account; automation needs a licence; fourteen-day refund); licence (pay once, move between computers, tax at checkout, unnamed payment provider); upgrade (pay only the difference: one to two ten more, two to five fifty more, five to ten sixty more, in words; same key covers more computers); new computer (deactivate old, activate new, about ten seconds); student or country discounts (forty percent off with school-email verification; checkout adjusts by country; email for a code); other operating systems (one desktop platform only, generic wording); supported formats (over one hundred, with examples); where files are processed (on your computer; online only for trial, licence, updates, one-time transcription model, Download Video links); why not the built-in viewer or a free website (fine for a photo or two; Batchframe is for hundreds and repeat jobs; websites receive files); compress without converting (yes; result discarded if not smaller); remove metadata (all, or only location and serial numbers); supported versions (current major version or later, native on current chips, fine on older).
- FAQ items are native disclosure elements; measured motion is an opacity transition of 150ms ease on the details content, with content-visibility allowed to transition discretely. Under reduced motion that opacity transition is the only motion retained.
- Closing section: H2 "Bring the folder you've been putting off", a line "Seven-day free trial, pay once, fourteen-day refund", the buy button with amounts in words, and a "Try free for seven days" action.
- Footer: newsletter block ("Join here and I will send you occasional updates about Batchframe and other things I make.", email field, Subscribe button, no real submission), then link columns Convert and Compress, More in Batchframe, Free tools, Alternatives (generic entries such as "Online converter alternative", never real products), and product links (Features, Pricing, FAQ, About, Contact, Blog, Changelog, Press kit, Download, Earn thirty percent as affiliate, Educational discount, Team licences). Base line: copyright, Dark Mode toggle, Terms of use, Privacy policy, Cookie settings, Open source, Supported formats (opens the modal).
- Formats modal, measured in CSS: a backdrop fades in over 200ms ease-out; the panel pops from opacity 0, translateY(8px), and scale(0.98) over 240ms with cubic-bezier(0.16, 1, 0.3, 1); inner sections rise from opacity 0 and translateY(6px) over 320ms with the same easing, delays 80ms, 140ms, and 200ms for the first three sections. A second, compress-formats modal uses identical values. Modal content lists input and output formats grouped under Images, Audio, and Video with counts, for example images at sixty-four input and forty-five output formats; list the common format names (JPEG, PNG, GIF, BMP, TIFF, WebP, AVIF, HEIC, HEIF, ICO, PSD, SVG, PDF, and camera RAW extensions for images; MP4, MOV, AVI, MKV, WebM for video; MP3, WAV, AAC, FLAC, OGG, OPUS for audio) and state the counts without enumerating every obscure extension. The modal was not opened during capture; values are CSS-measured. Close on backdrop click and Escape, return focus to the opener, and trap focus while open.

## §8A Motion Table

Reconciliation order applied throughout: rendered capture values first, then measured CSS, then JavaScript literals, then unobserved fallbacks. The capture recorded one hundred fourteen rendered events: six hero-reveal animations and one hundred eight feature-grid transitions (each scene transition counted twice in the capture log, consistent with the scroll pass crossing cards in both directions or duplicated listeners; the per-element values below are the rendered ones).

| # | Element and trigger | Property, from to | Duration, delay, stagger | Easing | Source |
| --- | --- | --- | --- | --- | --- |
| 1 | Hero elements, page load | opacity 0 to 1, translateY(8px) to translateY(0) | 600ms, delays 80ms, 120ms, 160ms, 200ms, 240ms, 320ms, fill both | cubic-bezier(0.23, 1, 0.32, 1) declared; capture reported linear, discrepancy recorded in section 3 | CDP rendered, 6 events, plus CSS measured |
| 2 | Hero elements, reduced motion | opacity 0 to 1 only, no translation | 300ms, same delays | not stated; use ease | CSS measured |
| 3 | Sale banner steps, page load | opacity 0 and translateY(6px) to rest | 360ms, second step delay 60ms | cubic-bezier(0.23, 1, 0.32, 1) | CSS measured; not in capture log |
| 4 | Cookie prompt card, appearance | opacity 0 and translateY(8px) to rest | 240ms | cubic-bezier(0.23, 1, 0.32, 1) | CSS measured; prompt not triggered in capture |
| 5 | Cookie prompt buttons, hover and press | background colour and scale | 150ms | ease-out | CSS measured |
| 6 | Feature card folder, card scrolls into view at threshold 0.45 | translate(40px, -70px), rotate(-8deg), opacity 0 to rest | 700ms, no delay | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered and CSS measured |
| 7 | Feature drop zone, card in view | border colour and background colour from highlighted dashed state to rest | 400ms, delay 450ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered and CSS measured |
| 8 | Batch progress bar, card in view | width 0 to filled proportion | 1100ms, delay 600ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered and CSS measured |
| 9 | Count-up number, card in view | text value 0 to target (214 in the folder card) | 1100ms, requestAnimationFrame driven | ease-out cubic, one minus the cube of one minus progress | JS literal; count itself not a capture event |
| 10 | Saving bars, card in view | width from 100 percent down to saved proportion | 1100ms, delay 150ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered, 8 events, and CSS measured |
| 11 | Background-removal wipe, card in view | clip-path from inset(0 0 0 0) to revealed cut-out | 1200ms, delay 250ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered and CSS measured |
| 12 | Scene rows and pills, card in view | translate and opacity from offset to rest | 500ms, delay index times 90ms plus 150ms; rendered delays included 150ms, 240ms, 330ms, 420ms, 510ms, 600ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered and CSS measured |
| 13 | Scene rise items and chips, card in view | translate and opacity from offset to rest | 550ms, delay index times 90ms plus 100ms; rendered delays included 0ms, 100ms, 190ms, 280ms, 370ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered and CSS measured |
| 14 | Lifted PDF page, card in view | translate and rotate to translateY(-12px) and rotate(4deg) highlight | 600ms, delay 250ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered and CSS measured |
| 15 | Wi-Fi tile, card in view | background colour to off state | 400ms, delay 300ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered and CSS measured |
| 16 | Wi-Fi slash, card in view | stroke-dashoffset drawing the slash | 450ms, delay 650ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered and CSS measured |
| 17 | Reviews wall viewport, expand and collapse | height between collapsed and full grid height | 600ms | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured and JS literal; not operated in capture |
| 18 | Revealed review cards, expand | opacity 0 and translateY(12px) to rest | 450ms, delay position capped at 8 times 40ms, fill backwards | cubic-bezier(0.22, 1, 0.36, 1) | JS literal |
| 19 | Pricing amounts, tier change | opacity 0.4 and translateY(2px) to opacity 1 and no transform | 180ms | cubic-bezier(0.22, 1, 0.36, 1) | JS literal; selector not operated in capture |
| 20 | Formats modal backdrop, open | opacity 0 to 1 | 200ms | ease-out | CSS measured; modal not opened in capture |
| 21 | Formats modal panel, open | opacity 0, translateY(8px), scale(0.98) to rest | 240ms | cubic-bezier(0.16, 1, 0.3, 1) | CSS measured |
| 22 | Formats modal sections, open | opacity 0 and translateY(6px) to rest | 320ms, delays 80ms, 140ms, 200ms | cubic-bezier(0.16, 1, 0.3, 1) | CSS measured |
| 23 | FAQ disclosure content, open | opacity | 150ms | ease | CSS measured |
| 24 | App-window sidebar items, hover | background and colour | 120ms | not stated; use ease | CSS measured |
| 25 | Links and card links, hover | colour, text-decoration colour, and card link properties | 200ms | not stated; use ease | CSS measured |
| 26 | Generic controls, hover and press | background, border, colour, scale, translate as applicable | 150ms default; 200ms and 300ms utility steps | cubic-bezier(0.4, 0, 0.2, 1) | CSS measured |

Library note: no animation library verified. Vanilla scripts only: IntersectionObserver, Web Animations API, requestAnimationFrame, CSS transitions and keyframes. Build the same way, no animation dependency. No scroll-smoothing, slider, canvas, or WebGL.

Scroll behaviour summary: the page scrolls natively with smooth anchor scrolling in normal play (disabled under reduced motion). Feature cards animate once when forty-five percent visible. A footer observer marks the document edge state when the footer enters view; its visual effect was not observed, so implement the state hook with no visual change and note it in a comment. There is no parallax, no sticky scene, and no scroll-linked transform beyond the one-shot card reveals.

Reduced motion, measured (ten reduce blocks): hero becomes 300ms opacity-only fade, same delays. Feature grid never gets its animation-ready attribute; scenes render final, no count-up. Card-link, cookie, and press transitions removed; lifted page rests at highlight; reviews height transition, card animations, and smooth scroll skipped; pricing swap skipped; banner press transform removed; FAQ opacity transition retained. Implement all of these.

Video check: the served homepage contains no video element. Moving-image file extensions appear only as fictional file names inside the app-window mockup tables, which is content, not media. Build no video element, no canvas, and no iframe. No source maps were referenced by the downloaded scripts; one third-party analytics beacon script failed to download completely and is irrelevant to the build — include no analytics.

## Responsive

Breakpoints measured: 40rem, 48rem, 64rem, 80rem, 96rem min-width, plus max-width near 640px, 900px, 63.99rem. Mobile capture at 390 by 844: H1 34px, no horizontal overflow.

- Below 48rem: navigation collapses behind the menu button; hero actions stack; the app window scales by the measured rule (design width 1040, cropped at scale 0.62 below 560px content width) so its sidebar and first table columns remain readable and the right side is cropped rather than shrunk; feature cards stack in one column; the reviews wall uses one column showing three picked reviews; pricing selector and price stack; footer columns wrap two per row, then one.
- From 48rem to 64rem: reviews wall uses two columns; feature grid may use two columns where width allows (exact switch point not observed; use 48rem as the stated fallback).
- At and above 64rem: full navigation, two-column feature grid, three-column reviews wall, side-by-side pricing selector and summary.
- The formats modal is a centred panel with a maximum width and internal scrolling on small screens; exact panel width was not observed, so use 720px maximum with 16px viewport margins as the stated fallback.
- Touch targets for sidebar tools, selector segments, and FAQ summaries stay at least 44px tall on small screens.

## What does not exist

- No video element, no canvas, no WebGL scene, and no iframe on the homepage.
- No working download, checkout, licence activation, account system, or newsletter backend; buttons and the form are presentational in this build.
- No real reviewer names, publication names, competitor names, payment-provider names, or photographs of people.
- No blog, changelog, help, or per-format landing page content; those links are inert.
- No parallax, marquee, autoplay carousel, or scroll-jacking; motion is one-shot reveals and state transitions only.
- No search field or language switcher. A dark-mode toggle exists in the footer; no other theme controls.
- No absolute prices for the two, five, and ten computer tiers beyond the FAQ differences; do not invent them.
- No analytics or tracking scripts.

## Build

Single static page (HTML, CSS, small vanilla scripts), sections 2 to 7 in order, semantic landmarks, one H1. App window in HTML and CSS: sidebar buttons with aria-pressed, panes toggled by hidden, updating hint, measured scaling with 560px crop threshold and 0.62 floor. Feature scenes animated by CSS transitions from an IntersectionObserver at threshold 0.45, gated on reduced motion, count-up via requestAnimationFrame. Reviews wall in one, two, or three columns with measured expand behaviour. Pricing segmented control updating price, ladder, count line, and buy button with the 180ms swap. Native disclosure FAQ. Focus-trapping modal. Measured light-dark() palette with footer toggle. Fictional copy only, amounts in words, batchframe.example paths mid-sentence only.

## Verify

- Header check: title, sourceUrl, siteType, author, and a single comma-separated tags line with at most five tags are present between the fences.
- Brand check: searching the built page for any real product, company, reviewer, publication, competitor, or payment-provider name returns nothing; only Batchframe appears.
- Media check: no photograph of a person is embedded; avatars and the plant scene are labelled placeholders; there is no video, canvas, or iframe element.
- Money check: every amount is written in words, including sale, ladder, upgrade, and affiliate figures; no currency symbol or code appears anywhere.
- Motion check: hero 600ms at delays 80, 120, 160, 200, 240, 320ms; cards once at forty-five percent visibility with folder 700ms, drop zone 400ms after 450ms, bars 1100ms, wipe 1200ms after 250ms, rows 500ms index-times-90-plus-150, rise 550ms, lifted page 600ms after 250ms, Wi-Fi 400ms after 300ms and slash 450ms after 650ms, all cubic-bezier(0.22, 1, 0.36, 1); count-up 1100ms ease-out-cubic; reviews height 600ms, cards 450ms capped 40ms stagger; pricing swap 180ms; modal 200, 240, 320ms with stated easings.
- Capture honesty check: the specification states the capture outcome and its one hundred fourteen rendered events, labels CSS-measured and JavaScript-literal rows as such, and records the hero easing discrepancy instead of hiding it.
- Responsive check: at 390 by 844 the H1 measures about 34px, nothing overflows horizontally, navigation collapses, the app window crops at 0.62 scale below 560px content width, feature cards and reviews stack in one column; at desktop width the feature grid and reviews wall use two and three columns respectively.
- Reduced-motion check: with prefers-reduced-motion set to reduce, the hero fades without translation over 300ms, feature scenes render final with no count-up, cookie and card-link transitions stop, reviews and pricing animations are skipped, smooth scrolling is instant, and only the FAQ opacity transition remains.
- Accessibility check: one H1, logical heading order, visible focus states, aria-pressed on sidebar tools, aria-expanded on the reviews toggle and menu button, inert hidden review cards when collapsed, focus trap and Escape handling in the modal, and WCAG AA contrast in both colour schemes.
