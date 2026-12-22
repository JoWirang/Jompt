---
title: Glint Journal
sourceUrl: https://doubletakeideas.com
siteType: Editorial & Blog
author: tole
tags: editorial, curation, archive, daily, design
---
# Glint Journal

## Role
You are a senior front-end engineer building a single, self-contained homepage for a fictional daily design-curation journal. Work only from this specification. Every brand, person, product, place, price and piece of copy below is invented for this build; do not substitute real-world names, logos, photographs or articles.

## Goal
Recreate the feel of a warm, editorial, idea-a-day homepage: a cream paper background, near-black ink, one loud orange-red accent and one sunny yellow highlight, elegant serif display headlines mixed with a clean grotesque sans and small monospace labels. The page opens with an oversized headline and live-feeling statistics, presents one featured idea of the day with a short "why it works" explanation and a playful guessing quiz, then a rail of previous days, a browser-extension promotion with scrolling word marquees, a filterable archive grid of idea cards with cleverness scores, a paid-tier upsell, a phone-app promotion, a weekly newsletter block and a dense footer. Motion is soft, slow and confident: long expo-eased rises, blur-to-sharp reveals, gentle image zooms on hover and endless marquee drift. Nothing should feel like a generic SaaS landing page; it should feel like a printed magazine that happens to move.

## Rules
- Build one homepage only. Do not build article pages, account pages, checkout, search results or any linked destination; links may point to in-page anchors or clearly fictional paths.
- Use only the seven measured colours in §1. Do not introduce additional hex colours anywhere, including shadows, borders and placeholder art; use opacity variations of the listed colours instead.
- Type is described by character only. Choose freely licensed or system fonts that match the described character; never embed or name a proprietary typeface.
- All imagery is labelled placeholder boxes with a short caption describing the intended picture. Do not hotlink, generate or fetch real photographs.
- Emails and external links, where needed, use the `.example` suffix only.
- Do not replicate any cookie or consent banner.
- Respect `prefers-reduced-motion`: disable marquees, rises and zooms, and show final states immediately.
- Keep every interactive control keyboard reachable with a visible focus ring in the accent colour.

# Replica Specification

## §1 Palette and type
Measured palette (seven colours, used exactly as written):
- Paper cream `#f3efe6` — page background, card text on dark blocks.
- Soft surface `#fbf9f4` — raised panels, cards, input fields.
- Ink `#0b0b0d` — primary text, dark sections, footer.
- Soft black `#111114` — secondary dark surfaces, hairlines at low opacity, gentler black text on cream.
- Accent orange-red `#ff4a1c` — primary buttons, active filters, scores, focus rings, small markers.
- Highlight yellow `#ffd23f` — badges, the idea-of-the-day ribbon, marquee words on dark, hover fills.
- Success mint `#3ddc97` — "saved" confirmations, availability dots, tiny positive ticks only.

A dark theme variant exists in spirit: ink and paper swap roles while accent, yellow and mint stay constant. If you implement a theme toggle, drive it entirely from these seven values.

Typography by character:
- Display: a high-contrast, slightly old-style serif with elegant italics, used at very large sizes for the hero headline, section headlines and card titles. Tight letter-spacing, line-height near 1.0–1.1, sentence case, occasional italicised word for emphasis.
- Text/UI: a neutral grotesque sans with open apertures, regular and medium weights, used for body copy, navigation and buttons. Body text around 16–18px with generous line-height.
- Labels: a monospace face, uppercase, letter-spaced, 11–12px, used for kickers, dates, categories, scores, statistics and footer headings. This mono labelling is a signature of the design; use it consistently.
- Numerals in statistics and scores use the mono face so they feel like printed issue data.

Shape language: generous corner radii (cards roughly 20–28px, panels up to 28px, pill buttons fully rounded), 1px hairline borders in ink at roughly 10% opacity, soft shadows only on floating elements such as the phone mock and quiz card. Layout sits in a wide centred column with comfortable side gutters; sections breathe with large vertical padding.

## Header and navigation
A slim sticky header on the cream background with a hairline bottom border. Left: the wordmark "glint journal" in lowercase serif, with a small accent asterisk-like spark before it. Centre or right: text links Today, Explore, Play, Saved and Pro, in the sans at small size, with the current page underlined by a 2px accent rule. Far right: a pill-shaped search button showing a magnifier glyph, the word "Search" and a mono keyboard hint "⌘K", followed by a compact language selector labelled "EN". On narrow screens the links collapse behind a menu button; opening it reveals a full-screen ink overlay whose circular clip expands from the top-right corner (see §8A), with large serif links staggering in. A skip-to-content link is present for keyboard users and appears on focus.

## Hero
The hero is a two-column editorial spread on cream, decorated with very soft radial washes of yellow (top-right) and accent (bottom-left) at low opacity. Above the headline, a mono kicker reads "ISSUE NO. 041 · UPDATED TODAY" with a small pulsing mint dot. The headline, in huge serif across two or three lines, reads "Clever ideas, explained before your coffee cools." with the word "Clever" italicised. Beneath it, one sans paragraph: "The sharpest posters, logos, packaging and campaigns we can find, gathered daily in one place, with the trick behind each one spelled out." Two buttons follow: a solid accent pill "See today's idea" and an outlined pill "Explore the archive"; both carry a small arrow that nudges right on hover. The right column (or below on mobile) holds a row of three mono statistics separated by hairlines: "214 ideas in the archive", "26 sources watched", "1 pick a day", the numerals large in serif, the captions mono uppercase. Headline lines rise from behind a mask with a slight rotation; supporting elements fade and rise in sequence (see §8A).

## Idea of the day
A large soft-surface panel with 28px radius and hairline border. Its header row shows a yellow pill badge "IDEA OF THE DAY", the date in mono ("THURSDAY, 12 MARCH"), and on the right a mono countdown labelled "NEXT IDEA IN" with a ticking time. Inside, a two-column layout: left, a tall placeholder image box (portrait-ish, 4:5) captioned "[Placeholder image: a lighthouse whose beam bends around a corner to light a tiny reading nook]"; right, a mono meta line "POSTERS · HARBOURLIGHT STUDIO · CLEVERNESS 81", a serif headline "A lighthouse poster that bends its own beam around the corner", and two short paragraphs explaining the piece. Below, a tinted sub-panel headed "Why it works" in mono, containing three sentences of analysis, followed by two small outlined tag chips: "Visual metaphor" and "Hidden detail". A row of actions follows: "Save" (toggles to a mint-ticked "Saved"), "Take a closer look" and a quiet "Source" link. Underneath sits the quiz card: the question "Which trick makes this work?" with three option buttons — "Wordplay", "Visual metaphor", "Exaggeration" — plus a text button "Just show me". Choosing correctly fills the option mint and shows a one-line congratulation; choosing wrongly shakes gently and invites another try. A reminder line with a small bell glyph reads "One idea a day on your screen. No spam, no addictive algorithms." beside a pill button "Remind me every day at 9:00".

## Previous days rail
A section headed in mono "PREVIOUS DAYS" with a right-aligned link "Daily archive →". Below, a horizontally scrollable rail of fourteen compact rows or cards, each showing a mono date ("11 MAR") and a one-line serif headline, for example "A bakery receipt that unfolds into a paper croissant", "The city map redrawn as a single knitted scarf", "A chess club whose pieces are carved from retired pencils", "Sparkling water labelled by the weather it was bottled in", "A library card that doubles as a bookmark and a ruler", "The tram stop poster that only reads correctly in the rain", "A seed packet printed with the flower's own portrait", "Museum tickets shaped like the keys to each gallery", "A soup tin whose label peels away like steam", "The orchestra programme folded into a paper violin", "A bicycle bell tuned to the town's church chime", "Postcards that complete themselves when held to the light", "A hotel key card engraved with a tiny treasure map" and "The marathon medal that is also a bottle opener". Rows highlight with a soft surface fill and an accent date on hover; the rail scrolls with snap points and hides its scrollbar.

## Browser extension promotion and marquees
A dark ink section with cream text. Mono kicker "GLINT FOR YOUR BROWSER", serif headline "Open a tab. Meet an idea.", and a paragraph explaining that the idea of the day appears on every new tab with its trick hidden until the reader is ready, keeping their usual search box and shortcuts if they wish. Buttons: a yellow pill "Add to browser" with ink text, and a quiet underlined link "How it works". A mono reassurance line reads "FREE · NO ADS · NO TRACKING". Beside the copy sits a browser-window mock: a rounded rectangle with three small window dots (accent, yellow, mint), an address bar reading "New tab", and inside it a miniature idea card with a placeholder image box, the headline repeated in small serif, and a yellow pill button "Got it? Reveal the trick" that, when clicked, flips the card's lower half to show the explanation. Behind or beneath the mock, two endless marquee bands drift in opposite directions: one repeating category words "POSTERS · LOGOS · PACKAGING · OUTDOOR · ACTIVATIONS · TYPOGRAPHY" and one repeating technique words "VISUAL METAPHOR · NEGATIVE SPACE · WORDPLAY · EXAGGERATION · HIDDEN DETAIL · HUMOUR", in outlined or low-opacity cream serif, pausing under reduced motion.

## The archive
Section header: mono kicker "THE ARCHIVE", serif headline "Every idea we have kept, in one drawer.", and a paragraph: "Filter by category, sort by cleverness and save whatever makes you pause." A filter bar follows: pill buttons for All (with a mono count, e.g. "ALL 214"), Posters, Logos, Packaging, Outdoor, Activations, Campaigns, Branding, Typography, Product design and Illustration, each with its own small count; the active pill is solid ink with cream text. To the right, a segmented sort control: Latest, Cleverest, Popular. Below, a responsive card grid (three columns on wide screens, two on medium, one on small). Each card is a soft-surface panel with 20px radius: a 4:3 placeholder image box with a caption describing the invented artwork, a mono meta row with category left and "CLEVERNESS 72" right in accent, a serif title of one or two lines, and a mono source line such as "VIA PAPERLANTERN REVIEW". Some cards carry a small yellow "IDEA OF THE DAY" ribbon. Invent at least twelve cards, for example: "A tea brand prints the steeping time as a tiny sundial" (Packaging, 74), "The ferry timetable folds into a paper boat" (Posters, 69), "A chess app whose logo is mid-checkmate" (Logos, 63), "Bus shelters wrapped as giant gift boxes for the winter fair" (Outdoor, 71), "A jam jar lid that hums when the seal breaks" (Product design, 66), "The bookshop window arranged as a single sentence" (Activations, 78), "A typeface built entirely from coat-hanger wire" (Typography, 62), "Seed library envelopes addressed to future gardeners" (Branding, 70), "A weather app that draws storms as embroidery" (Illustration, 67), "The night train menu printed like a star chart" (Campaigns, 73), "A soap wrapper that dissolves into wildflower seeds" (Packaging, 80) and "Street lamps that project poems onto the pavement" (Outdoor, 76). Hovering a card lifts it slightly, zooms its placeholder art a touch, and slides a small accent arrow into the corner. Filtering animates the grid with a soft fade; sorting reorders without a page reload. A centred outlined button "Load more ideas" sits below the grid.

## Paid tier upsell
A warm panel with a soft yellow-to-cream gradient wash and 28px radius. Mono kicker "GLINT PLUS", serif headline "More ideas, less noise.", and copy aimed at people who work with references daily: no ads, no limits, collections that export as tidy moodboard documents for the next meeting. A solid accent pill button reads "Try it free for 7 days", with mono small print "FROM €4.10/MONTH, BILLED YEARLY". A two-column checklist with mint ticks lists: "No ads, anywhere", "Unlimited saves and collections", "Search by colour and advanced filters", "Moodboards exported as documents", "Alerts for the topics you choose" and "Private or team-shared collections".

## Phone app promotion
A two-column section: copy left, phone mock right. Mono kicker "THE APP", serif headline "A new idea in your pocket, every day.", paragraph explaining the idea arrives at a chosen time, can be swiped through, saved in seconds, with the trick explained behind each one. Two outlined store buttons labelled "Coming soon to the App Store" and "Coming soon to Google Play" (text only, no real store badges), plus the reminder pill "Remind me every day at 9:00". The phone mock is a tall rounded rectangle with a soft shadow, showing a lock-screen style notification: mono time "9:00", the journal name, "Today's idea" and one serif headline, above a small placeholder image box. A yellow circular badge with a mono numeral overlaps the phone's corner.

## Weekly newsletter
A centred block on cream. Mono kicker "THE WEEKLY GLINT", serif headline "Seven ideas. Every Monday.", and a paragraph: "The ideas of the day from the past week, each with the trick explained. Free, in your inbox." An email form follows: a pill-shaped input with placeholder "Your email" and an accent pill submit button "Subscribe", plus a quiet link "See past issues". Small print: "We only use your email to send The Weekly Glint. More in the privacy policy." Submitting a valid-looking address swaps the form for a mint-ticked confirmation line; an invalid one shows an inline accent error message. The form must not actually send anything.

## Footer
An ink footer with cream text. Top area: the wordmark in serif with a one-line description "A new idea every day. Sometimes more." and a paragraph explaining the journal gathers the best posters, logos and design from many sources, explains why each works and picks one idea a day, followed by "Follow us" links labelled RSS and Newsletter. Link columns headed in mono: Explore (Posters, Outdoor, Activations, Campaigns, Logos, Branding, Packaging), Journal (Idea of the day, Glint Plus, Creative techniques, Newsletter, Submit your work, About and curation), Get it (Browser extension, App) and Legal (Terms, Privacy, Cookies, Content removal). A bottom hairline row carries "© 2026 Glint Journal · Works © their respective authors", "Made with care in a small studio" and the language selector "EN". Footer links brighten from muted cream to full cream on hover.

## §8A Motion Table
Measured rows only. "Rendered" rows were observed running in a real browser at desktop (1440×900) and mobile (390×844) viewports; "CSS" rows are measured from the homepage stylesheet; "JS-literal" rows are measured from the homepage scripts. Anything not listed here was not recorded — do not invent durations for it. The signature easing is an expo curve, cubic-bezier(0.16, 1, 0.3, 1); a quart curve, cubic-bezier(0.76, 0, 0.24, 1), is reserved for curtains and overlays.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Intro curtain panel | Clip-path wipes upward and hides after a 1100ms delay | 900ms | cubic-bezier(0.76, 0, 0.24, 1) | Rendered |
| Page load | Intro counter | Counts a numeric custom property from 0 to 100 | 900ms | cubic-bezier(0.2, 0.7, 0.2, 1) | Rendered |
| Page load | Intro wordmark block | Opens from scaleY 0.05 and transparent to full | 700ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered |
| Page load | Hero headline lines (3) | Rise from translateY(108%) rotate(3deg) behind a mask, staggered by about 90ms per line | 1250ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered |
| Page load | Hero supporting blocks | Fade in while rising 24px, staggered | 1000ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered |
| Scroll into view | Section panels and cards | Rise 48px from opacity 0 and scale 0.97 to rest | 1100ms | cubic-bezier(0.16, 1, 0.3, 1) | JS-literal |
| Scroll into view | Featured image panel | Blur 16px to sharp while fading in, 350ms delay | 1200ms | cubic-bezier(0.16, 1, 0.3, 1) | JS-literal |
| Scroll into view | Generic reveal blocks | Opacity 0.01, blur 6px, translateY(24px) to rest | 800ms | cubic-bezier(0.16, 1, 0.3, 1) | CSS |
| Scroll into view | Focus panels | Blur 12px and scale 0.965 to rest | 1000ms | cubic-bezier(0.16, 1, 0.3, 1) | CSS |
| Continuous | Category / technique marquee bands | TranslateX 0 to -50%, seamless loop | 48000ms and 56000ms | linear | Rendered |
| Continuous | Vertical word columns | TranslateY 0 to -50%, seamless loop | 70000ms, 88000ms and 106000ms | linear | Rendered |
| Continuous | Film-grain overlay | Small stepped translate jumps, mix-blend overlay | 7000ms | steps(8) | Rendered |
| Continuous | "Updated today" dot | Opacity 1 to 0.35 and scale 1 to 0.7 and back | 1800ms | ease-in-out | Rendered |
| Hover | Archive card artwork | Scale to about 1.045 | 500ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered |
| Hover | Links, pills and footer links | Colour and border-colour cross-fade | 150ms–300ms | ease | Rendered |
| Hover | Card corner arrow / meta block | Margin, width and height ease open | 450ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered |
| Click | Mobile menu overlay | Circular clip-path expands from the top-right corner | 800ms | cubic-bezier(0.76, 0, 0.24, 1) | JS-literal |
| Click | Mobile menu links | Rise 60px and fade in, staggered 60ms per link after a 250ms delay | 700ms | cubic-bezier(0.16, 1, 0.3, 1) | JS-literal |
| Click | Theme toggle | Circular view-transition wipe from the toggle point | 700ms | cubic-bezier(0.76, 0, 0.24, 1) | JS-literal |
| Filter change | Archive grid | Whole grid fades to 35% opacity and back while entries swap | 350ms | ease | JS-literal |
| Save / status change | Toast or status line | Rise 12px and fade in | 600ms | cubic-bezier(0.16, 1, 0.3, 1) | JS-literal |
| Hover | Buttons with sliding label | Label width and opacity open | 450ms | cubic-bezier(0.16, 1, 0.3, 1) | JS-literal |

Notes: a loading shimmer (1600ms linear) and small spinner rotations (1000ms linear) were observed and are deliberately excluded from the design motion above; do not build a decorative loader beyond a brief intro curtain. Quiz shake, countdown ticking and rail snap physics were not recorded with measured durations.

## Responsive
Breakpoints measured in the stylesheet sit at 40rem, 48rem, 64rem and 80rem (roughly 640px, 768px, 1024px and 1280px), with additional hover-capable and reduced-motion media queries. Below 64rem the hero, idea-of-the-day, extension and app sections stack into a single column, the archive grid drops to two then one column, the header links collapse behind the menu button, and the previous-days rail remains horizontally scrollable. Headline sizes step down through the serif scale rather than shrinking fluidly without limit. Touch targets stay at least 44px. Honest limit: motion was captured at desktop and mobile viewports only, so intermediate widths are specified from the breakpoint structure rather than observed frame by frame.

## What does not exist
There is no account system, login, checkout or payment flow on this homepage; the paid tier is described and linked only. There are no article pages, no working search index (the search button may open a decorative overlay), no comments, no social feed, no video player, no map and no cookie or consent banner. Store buttons are announcements, not download links. The countdown, counts and scores are presentational data, not live services.

## Build
Build as a single static page with semantic landmarks (header, main, section, footer), one `h1`, and section headings in order. Drive colours from CSS custom properties holding exactly the seven §1 values. Implement the quiz, save toggle, archive filtering/sorting, menu overlay, reveal-the-trick card and newsletter validation in vanilla JavaScript or a small framework; no backend. Placeholder art is a labelled box with a subtle diagonal pattern made from the palette at low opacity and a centred caption. Marquees duplicate their word list once for a seamless loop. Keep total motion in the spirit of §8A: slow expo rises, no bouncing, no parallax beyond the gentle hero washes.

## Verify
Check that: only the seven §1 hex values appear anywhere in the code; the quiz accepts the correct answer and rejects wrong ones; filtering and sorting update the grid without reload; the menu overlay opens and closes by keyboard with focus trapped sensibly; the newsletter validates inline and sends nothing; reduced-motion disables marquees and reveals; the layout holds at 390px, 768px, 1024px and 1440px widths without horizontal scrolling; and every image area is a labelled placeholder with no external requests.
