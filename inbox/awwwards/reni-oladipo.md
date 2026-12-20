---
title: Reni Oladipo
sourceUrl: https://www.teminiyi.com/
siteType: Portfolio
author: tole
tags: portfolio, product-design, blue-gradient, case-studies, personal-site
---

# Reni Oladipo

## Role

You are a front-end developer building the personal portfolio website of Reni Oladipo, a product, UX and growth leader. The site has two views in one page. The homepage is a white page that opens with a tall dark hero: a black upper area holding a portrait panel, a vivid bright-blue gradient rising from the bottom of the hero, and a very large white headline set at the bottom-left, with a small handwritten-style signature nearby. Below the hero, a white intro section carries four small yellow-highlighted category labels, a note about taking on new projects, a statement of role and location, two pill buttons, and a row of three outcome statistics. Then comes "My Work.", a two-column grid of six large project cards, each with an image panel, a title, a category and a year. After that, "Three Things On My Desk." splits into three columns, a wide playground band scattered with orange-red confetti-like dots invites a peek at side experiments, and "Lately I've Been Turning These Over" presents three article cards in a three-column grid. A large footer closes the homepage with an invitation line, the navigation words stacked very large, a location, the owner's name, a copyright line and four social labels. The second view is an About page: the same header, a large portrait panel on the left with "Designed In The Real World" text on the right above a giant black "Hello", then story, capabilities, experience, what-I-do and tools sections, a "Let's work together" call to action, and a footer variant showing a different city and a static clock reading. The "ABOUT" navigation label switches to the About view and the "reni." wordmark switches back to the homepage. Every other control is inert, because where it leads was never verified. No real photography or video is loaded anywhere: every image area is a labelled placeholder panel, and the project cards carry still panels only, never moving media.

## Goal

The site should feel confident, editorial and quietly playful, like the calling card of someone who has shipped products at scale and still enjoys the work. White space and black text carry most of the page, so the few colour moments land hard: the electric blue gradient flooding up through the dark hero, the small acid-yellow highlights behind the category labels, and the confetti dots sprinkled across the playground band. Typography does the heavy lifting. A very large, bold, clean sans-serif carries the hero headline and the giant "Hello"; the same plain sans-serif family, small and uppercase with generous spacing, carries navigation, labels and metadata; one small script signature adds the only handwritten note. Motion is soft and unhurried rather than showy: the hero headline spans fade and settle from oversized on a spring curve in a 50 ms stagger, section blocks fade and sharpen into place over 700 ms as they scroll into view, a white pill button appears over a project card on hover, and navigation labels hint at a rolling swap that is never quite confirmed. Everything settles into a calm, sharp, fully readable final state, and nothing loops, pulses or demands attention once it has arrived.

## Rules

- Use only the fictional person, projects, employers, articles, statistics and copy in this prompt. Invent no further projects, employers, claims, dates or contact details.
- Keep the palette to the seven measured hex values below. Add no further hex anywhere, including shadows, gradients, borders and placeholder fills; every other colour is black, white, or a colour described in words, such as the orange-red of the confetti dots.
- Motion must follow the motion table. Rendered capture timings come first, then measured stylesheet values. Where a duration is not recorded, keep the element settled in its final state or change it instantly, with no invented timing.
- The hero portrait area and every project and article image are labelled placeholder panels. Load no real photograph, portrait, logo, icon font, video or audio file.
- The project cards never play video and show no play button, progress bar or error message; they are still panels with a hover pill.
- Navigation labels render once each. "ABOUT" and the "reni." wordmark are the only working controls; "WORK", "DESIGNLAB", "TEMPLATES", "PLAYGROUND", "CONTACT", both intro pill buttons, "View all", "VIEW PLAYGROUND" and the four social labels are inert.
- No cookie or consent banner, modal, newsletter pop-up or chat widget is built.
- Article cards show titles only. No article body copy, reading time, date or author line is invented.
- The About story section shows its heading and one short line only, and the capabilities section shows its heading with an empty tag shell; invent no biography paragraphs and no capability tags.
- The About footer clock is a static text reading. It does not tick, update or read the visitor's real time.
- The only contact-style text allowed is the placeholder address given in the footer, on an `.example` domain.

# Replica Specification

## §1 Palette and type

Seven measured colours, and no others:

- `#002bba` — deep saturated blue. The darkest, richest end of the hero gradient where it meets the black upper area.
- `#0d3479` — dark navy blue. Gradient depth, shadowed blue panels, and the darkest blue text alternative.
- `#213ade` — vivid royal blue. The main body of the hero gradient rising from the bottom.
- `#3b8ff6` — bright sky blue. The lightest, most electric edge of the hero gradient and small blue accents.
- `#f2ff01` — acid yellow. The highlighter wash behind the four category labels in the intro.
- `#ffea00` — warm signal yellow. Small highlights, marker strokes and the signature's underline accent.
- `#3ddc84` — fresh green. A single sparing accent, used only where a small positive marker is needed, such as beside the availability note.

White is the page ground and the hero headline colour; black is the main text colour, the hero's upper area, the giant "Hello", and the footer navigation words. The playground band's confetti dots are orange-red described in words only; add no orange or red hex for them. Project, article and portrait placeholder panels use flat fills drawn from the blues above, black, white, or a neutral grey described in words.

Type has three characters. Headlines use a clean, plain, neutral sans-serif set very large and bold with tight line-height: the hero statement, section headings such as "My Work.", and the giant "Hello" all share this voice. Body copy, navigation, labels, buttons and metadata use the same plain sans-serif family at reading size, with navigation and labels small, uppercase and letter-spaced. One small script or handwritten-style face appears exactly once, for the signature "Reni" in the hero. No proprietary font name is specified; choose freely available faces with those characters, keeping the contrast between the huge bold statements, the quiet uppercase labels and the single handwritten touch.

## Header and navigation

A slim header sits at the top of both views on white. On the left, the wordmark "reni." in bold lowercase sans-serif, full stop included. On the right, six navigation labels in small uppercase letter-spaced sans-serif, in this order: "WORK", "DESIGNLAB", "TEMPLATES", "PLAYGROUND", "ABOUT", "CONTACT". The header is quiet: no background bar, no border drama, no search icon, no call-to-action button. "ABOUT" switches to the About view. The "reni." wordmark switches back to the homepage view from the About page, and does nothing harmful on the homepage itself. The other five labels are inert: they are real, focusable controls that lead nowhere. The labels render once each; no duplicated rolling label stack is built, even though a roll was hinted at and never confirmed. On a narrow screen the labels wrap or stack beneath the wordmark in the same order, still fully legible, with "ABOUT" remaining the one working label.

## Hero

The hero is a tall, dark, full-width panel. Its upper area is black and holds the portrait area, rendered here as a dark placeholder panel labelled "Portrait photograph" so the composition reads even without imagery. From the bottom of the hero, a vivid bright-blue gradient rises upward, moving through the measured blues from the brightest sky tone at its crest down to the deep saturated blue, flooding the lower portion of the panel. Set at the bottom-left over the gradient, in very large bold white sans-serif, is the headline: "Building products, designing interfaces, and asking who technology actually serves." The headline wraps across several lines, left-aligned, occupying the lower-left of the hero with generous margin from the edges. Near the headline sits the small script signature "Reni" in white. On load, the headline arrives as staggered inline spans: each span fades in while scaling down from roughly double size over 450 ms on a spring curve with a slight overshoot, delays stepping by 50 ms up to 450 ms across the headline in reading order. The blue gradient area itself appears to rise and fill from the bottom on load, but no exact duration was recorded for it, so the gradient renders in its final risen state rather than guessing a number. There is no hero button, no scroll indicator, no badge and no subheading inside the hero. The hero's job is scale and colour: black above, electric blue below, one big white sentence.

## Intro

Directly below the hero, on white, the intro section opens with four small category labels, each washed with the acid-yellow highlighter colour behind black uppercase text: "PRODUCT LEADERSHIP", "COMMERCIAL STRATEGY", "PRODUCT DESIGN" and "DIGITAL TRANSFORMATION". They sit in a loose row, small and confident, like marker-pen annotations. Nearby, a short availability note reads "TAKING ON 2 NEW PROJECTS THIS MONTH", with the small green accent marker beside it. The main statement follows in large bold sans-serif: "Product, UX & Growth Leader Based In London". Beneath it, one supporting line in regular sans-serif: "Twelve+ years of product leadership across marketplaces, media groups, and early-stage startups." Two pill buttons sit below: "VIEW CASE STUDIES" and "VISIT DESIGNLAB", both uppercase, both inert. The section closes with a statistics row of three outcomes in bold: "+50% CLIENT ACQUISITION", "+20% LEAD CONVERSION" and "18+ PRODUCTS BUILT". The statistics are plain text figures, not animated counters; they render at their final values and never count up. Nothing in this section links anywhere, submits anything or opens an overlay.

## My Work.

The work section opens with the heading "My Work." in large bold sans-serif, full stop included. A small label reads "Case Study", a supporting line reads "A deep dive into the problems, process, and outcomes behind my work.", and a quiet "View all" link sits at the section's edge, inert. Below, six large project cards form a two-column grid with generous gutters. Each card is a large image panel — a labelled placeholder in a flat measured blue, black or neutral tone naming the project it stands for — with the project title in bold beneath or over it, its category in smaller text, and its year. The six projects, in order, are: "Ledgerly AI", category "SaaS", year "2025"; "BasketRun", category "Marketplace", year "2025"; "MarketSquare Group", category "Marketplace", years "2010 - 2014"; "ClassBridge", category "Edtech", year "2020"; "AlumniLoop", category "FinTech, Marketplace, SaaS", years "2025 - 2026"; and "HirePath", category "Recruitment Technology", years "2019 - 2020". Hovering a card reveals a white pill button labelled "View project" centred over the image panel; it appears quickly, well under half a second, and disappears on mouse-leave. The pill is decorative: clicking a card or its pill goes nowhere, because no case-study page was ever verified. The cards show still panels only — no video, no autoplay, no play affordance, and no error message of any kind. On a narrow screen the grid becomes one column, each card full width, title, category and year stacked beneath its panel, and the hover pill simply never appears on touch.

## Three Things On My Desk.

A section headed "Three Things On My Desk." in large bold sans-serif splits into three equal columns on white. Each column has a small uppercase label and one larger line beneath it. The columns read: "DAY WORK" over "Till & Go"; "FOUNDING" over "Elevenfold AI"; and "THINK OUT LOUD" over "Product thinking for the long way round". The columns are plain text: no icons, no images, no links, no cards or borders. The pleasure of the section is its brevity — three labels, three answers, plenty of white space. On a narrow screen the three columns stack vertically in the same order, label above line, with comfortable spacing between each pair.

## Playground band

A wide band stretches across the page, its ground white or very pale, scattered all over with small orange-red confetti-like dots, described in words and given no hex value. Centred in the band, in very large bold uppercase sans-serif, is the heading "TAKE A PEEK INTO MY CREATIVE PLAYGROUND", wrapping across lines as needed. Beneath it sits one pill button labelled "VIEW PLAYGROUND", inert. The dots are static decoration: they do not fall, drift, twinkle or react to the cursor, and the heading renders sharp in its final state once it has arrived, however it entered. Nothing else lives in the band — no thumbnails, no marquee, no list of experiments. On a narrow screen the heading wraps to more lines at a smaller size, the dots keep their scattered density, and the button stays centred beneath.

## Lately I've Been Turning These Over

The writing section opens with the heading "Lately I've Been Turning These Over" in large bold sans-serif. A small label reads "Thinking About" and a supporting line reads "Short thoughts and longer pieces." Below, three article cards form a three-column grid. Each card holds an image placeholder panel in a flat measured tone and the article title in bold beneath it. The three titles, in order, are: "Product Management's New Rules in an AI-First World"; "The Useful Power of a Little Self-Delusion"; and "Why the Next Big Open-World Game Still Has No Real Rival". The cards show titles only: no excerpt, no date, no reading time, no author line, and clicking a card goes nowhere, because no article page was ever verified. On a narrow screen the three cards stack into one column, panel above title, in the same order.

## Footer

The homepage closes with a large footer on white. An invitation line in large bold sans-serif reads "Let's build something." with a quieter line beneath: "Always up for a conversation." and the placeholder contact address "hello@reni-oladipo.example" in small text. The six navigation words — "WORK", "DESIGNLAB", "TEMPLATES", "PLAYGROUND", "ABOUT", "CONTACT" — are stacked one per line in very large bold black sans-serif, dominating the footer like a poster. They are inert text, not links. A location line reads "London". The owner's name appears as "reni oladipo" in lowercase, the copyright line reads "©2026 RENI OLADIPO", and four social labels sit in a row in small uppercase: "LINKEDIN", "YOUTUBE", "X" and "INSTAGRAM", all inert. There are no link columns, no address, no phone number, no newsletter field and no back-to-top button. On a narrow screen the stacked words shrink to fit the width, one per line, and the social labels wrap beneath the copyright line.

## About view — hero and story

Switching to the About view keeps the same header, wordmark left and six labels right. The About hero splits in two: on the left, a large portrait placeholder panel labelled "Portrait photograph"; on the right, the heading "Designed In The Real World" in large bold sans-serif, followed by the paragraph: "Working across product strategy, product design, and digital transformation. Helping businesses turn customer problems into digital products, journeys and growth systems that move the numbers." Below this split, spanning the width, the single word "Hello" is set in giant bold black sans-serif, far larger than any other text on the site, its baseline anchoring the hero. The view renders in its final visible state when switched to; no blank-then-appear delay is reproduced. Beneath the hero, the story section carries the heading "My Story" and the single line "Built through years of work", and nothing more: no biography paragraphs are invented to fill it. An education line reads "MBA — NORTHBRIDGE BUSINESS SCHOOL" in small uppercase. On a narrow screen the portrait panel stacks above the heading and paragraph, and "Hello" shrinks to fit the width on one line.

## About view — capabilities and experience

The capabilities section carries the heading "Capabilities" and an empty tag shell beneath it: the space where a cloud of skill tags would sit, left deliberately empty because the tag contents were never verified. Invent no tags, chips or skill names to fill it. The experience section follows, headed "Experience", as a clean list of six roles. Each row gives the organisation in bold, the role beside or beneath it, and the years at the row's edge, separated by hairline dividers. The rows, in order, are: "TillGo" — "Head Of Product" — "From 2025"; "Harbourline" — "Digital Product Manager" — "2021 — 2025"; "Studio Maro" — "Co Founder & Head Of Product" — "2020 — 2024"; "Meridian Leasing" — "Product Manager (Consultant)" — "2020 — 2024"; "JobsQuarter" — "Head Of Marketing & Product" — "2014 — 2019"; and "MarketSquare" — "Category Manager / Product Lead" — "2010 — 2014". The rows are plain text: they do not expand, link or reveal descriptions on hover or click. On a narrow screen each row stacks organisation, role and years in that order.

## About view — what I do, tools and closing

The "What I Do" section presents five items in a grid, each a short bold phrase: "Product Strategy", "UX & Product Design", "Digital Transformation", "CRM & Customer Experience" and "Marketplace & Growth". No descriptions sit beneath them. Next, "Some Tools Powering My Work" groups twenty-three tool names as plain text labels, in this order: "ChatGPT", "v0 by Vercel", "Gemini", "Claude", "Perplexity", "Jira", "Trello", "Notion", "Google Analytics", "Slack", "Hotjar", "Hubspot", "Zapier", "Github", "Miro", "Figma", "Adobe Photoshop", "Adobe Lightroom", "Canva", "Framer", "Shopify", "CapCut" and "Adobe Premiere Pro". They render as text only, with no logos, icons or links. A closing call to action reads "Let's work together" in large bold sans-serif; it is inert. The About footer mirrors the homepage footer — "Let's build something.", "Always up for a conversation.", the placeholder contact address, the stacked navigation words, "reni oladipo", "©2026 RENI OLADIPO", and "LINKEDIN", "YOUTUBE", "X", "INSTAGRAM" — with two differences: the location reads "Accra" instead of "London", and a clock reading "1:45 AM" sits in the footer as static text that never ticks or updates.

## §8A Motion Table

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Staggered text-span entrance | Load | Inline text spans in the hero headline and large headings | Spans fade in while scaling down from roughly double size to natural size, in staggered pairs; sampled opacity runs from near zero to full with a slight overshoot past the resting state | 450 ms | 0–450 ms in 50 ms steps | Spring curve supplied as a sampled linear() easing, overshooting to about 1.028 before settling | Opacity and scale, two keyframes |
| Scroll reveal | Scroll into view | Section blocks, headings and image panels | Blocks fade in from transparent with a slight horizontal settle, sharpening into their final state as they enter view; recorded on the phone-width pass during scrolling | 700 ms | 0 ms | cubic-bezier(0.12, 0.23, 0.5, 1) | Opacity and transform, two keyframes |
| Late soft fade | Scroll / ambient | Two unidentified blocks late in the page on the phone-width pass | A gentle fade from mostly opaque to full with a barely perceptible scale settle; recorded for honesty and not built as a separate effect | 900 ms | 0 ms | Spring curve supplied as a sampled linear() easing | Opacity and scale, two keyframes |
| Hero gradient rise | Load | Hero blue gradient area | Appears to rise and fill from the bottom of the hero on load | not recorded | not recorded | not recorded | not recorded |
| Project card hover reveal | Hover / focus | White "View project" pill over a project card panel | Pill appears over the panel, fast, well under half a second, and leaves on mouse-leave | not recorded | not recorded | not recorded | not recorded |
| Navigation label roll | Hover | Header navigation labels | Labels exist in duplicated pairs, suggesting a rolling vertical swap, but no roll timing was captured; labels are built once | not recorded | not recorded | not recorded | not recorded |
| About view entrance | View switch | About view content | Appears in its final visible state; no blank-then-appear delay is built | not recorded | not recorded | not recorded | not recorded |
| Footer clock | Ambient | About footer clock reading "1:45 AM" | Static text; ticking was not verified and none is built | not recorded | not recorded | not recorded | not recorded |

Notes on the table: the 450 ms staggered span entrance and the 700 ms scroll reveal are rendered timings captured from the live page at desktop and phone widths; the span entrance fired identically at both widths, while the 700 ms reveal was recorded during the phone-width scroll pass and is applied at both widths as the one recorded reveal value. The exact span-by-span mapping inside each heading was not resolved, so the build applies the stagger across the hero headline and large section headings in reading order. The 900 ms late fade could not be tied to a named element and is recorded only. Everything marked not recorded stays settled or changes instantly; no duration is invented for it.

## Responsive

Two widths were exercised: a desktop width of 1,440 by 900 and a phone width of 390 by 844. The 450 ms staggered text-span entrance, with its 50 ms delay steps and spring overshoot, fired identically at both widths, and the 700 ms scroll reveal was recorded on the phone-width pass as sections entered view; the build keeps both timings the same at every width. On the phone, the header keeps the wordmark and labels legible by wrapping or stacking the labels beneath it, the hero headline wraps to more lines at a smaller size over the same rising blue gradient, the intro labels wrap into two rows, the project grid and article grid each become one column, the three desk columns stack, the playground heading wraps smaller inside its confetti band, the About hero stacks portrait above text with "Hello" shrunk to fit one line, experience rows stack organisation, role and years, and the stacked footer words scale down to the screen width. No exact breakpoint values were recorded; choose breakpoints that achieve those layouts, keep the two-column project grid and three-column article grid on wide screens, and never let the giant words overflow horizontally. The hover pill simply never appears on touch screens, and every reveal still ends sharp and fully visible.

## What does not exist

- No cookie or consent banner, privacy prompt, modal or chat widget of any kind.
- No real photography, portrait, logo file, icon font, video or audio; every image area is a labelled placeholder panel and project cards never play media.
- No case-study pages, article pages or playground page; project cards, article cards, "View all" and "VIEW PLAYGROUND" go nowhere.
- No working navigation beyond "ABOUT" and the "reni." wordmark; "WORK", "DESIGNLAB", "TEMPLATES", "PLAYGROUND" and "CONTACT" are inert in the header and pure text in the footer.
- No intro button destinations; "VIEW CASE STUDIES" and "VISIT DESIGNLAB" are inert.
- No social destinations; "LINKEDIN", "YOUTUBE", "X" and "INSTAGRAM" are inert labels.
- No article excerpts, dates, reading times or body copy; titles only.
- No biography paragraphs under "My Story" and no capability tags under "Capabilities"; both sections keep their verified shells only.
- No animated counters; the three statistics render at their final values.
- No falling or drifting confetti; the playground dots are static decoration.
- No ticking clock; the About footer time is a static "1:45 AM" reading.
- No newsletter signup, contact form, search or account area.
- No contact details beyond the single `.example` placeholder address in the footer.
- No colours beyond the seven measured hex values, black, white, and colours described in words.

## Build

Build one self-contained page with two views switched by plain scripting and no page reload: the homepage view and the About view. "ABOUT" opens the About view; the "reni." wordmark returns to the homepage; switching scrolls to the top and plays no page transition. Keep the header identical in both views. Implement the hero as a tall dark panel with the portrait placeholder in its upper area, the measured-blue gradient rising from the bottom, the white headline at the bottom-left and the script signature nearby. Build the project grid as six still placeholder panels with the white "View project" pill revealed on hover and keyboard focus, and make every inert control a real, focusable element with a visible focus state that simply does nothing when activated. Follow the motion table exactly: recorded rendered timings where they exist, settled final states where a duration is not recorded, and no invented numbers anywhere. Honour reduced-motion preferences by presenting every element in its final state immediately. Use semantic landmarks, one top-level heading per view, caption text for every placeholder panel, and keep the seven hex values as the only hex in the stylesheet. The stacked footer words, the giant "Hello" and the hero headline should scale fluidly with viewport width so they never overflow or clip.

## Verify

- The header shows "reni." and the six labels "WORK", "DESIGNLAB", "TEMPLATES", "PLAYGROUND", "ABOUT", "CONTACT"; only "ABOUT" and the wordmark switch views, and the labels render once each.
- The hero is tall and dark with a portrait placeholder above, the blue gradient rising from the bottom through the measured blues, the white headline "Building products, designing interfaces, and asking who technology actually serves." at the bottom-left, and the script signature "Reni".
- The intro shows the four yellow-highlighted labels, "TAKING ON 2 NEW PROJECTS THIS MONTH", "Product, UX & Growth Leader Based In London", the supporting line, both inert pill buttons, and the three statistics at their final values.
- "My Work." shows its label, supporting line, inert "View all", and the six project cards in order with correct titles, categories and years; hovering a card reveals the white "View project" pill and clicking goes nowhere; no card plays video.
- "Three Things On My Desk." shows its three label-and-line columns; the playground band shows its confetti dots, heading and inert button; the writing section shows its three article titles and nothing more.
- The footer shows "Let's build something.", "Always up for a conversation.", the `.example` address, the six stacked navigation words, "London", "reni oladipo", "©2026 RENI OLADIPO" and the four inert social labels.
- The About view shows the portrait placeholder, "Designed In The Real World" with its paragraph, the giant "Hello", "My Story" with its single line, the education line, "Capabilities" with its empty shell, the six experience rows in order, the five "What I Do" items, the twenty-three tool names as text, "Let's work together", and the footer variant with "Accra" and the static "1:45 AM" clock.
- Motion matches the motion table exactly, with no invented durations, and everything ends sharp, settled and readable.
- At a phone width the grids stack to one column, the About hero stacks, "Hello" and the stacked footer words fit without overflow, and all copy remains legible.
- No banner, modal, form, video, real media, extra colour or extra copy appears anywhere, and the only hex values in the build are the seven measured ones.
