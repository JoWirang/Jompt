---
title: Burrowlight Motion
sourceUrl: https://restlessrabbitcreative.com
siteType: Agency & Studio
author: tole
tags: film-studio, motion-design, dark-portfolio, showreel, creative-agency
---

# Burrowlight Motion

## Role

You are a front-end developer building the website of Burrowlight Motion, a fictional creative, film and motion studio. The build is a dark, playful, editorial studio site with two views in one self-contained page: a long homepage and a journal index view reached from the navigation. The homepage runs, in order: a black intro panel with a small hopping mascot mark and a wordmark line; a fixed translucent header with a logo, two dropdown menus, journal and contact links, a centred pair of blinking eyes that opens a slide-in menu, and a burger on narrow screens; a full-screen showreel hero with a small top label, a bottom headline block and a sound toggle; a centred studio statement with two rotating roll graphics bleeding off the left edge; an animation reel section with heading, explainer line, vertical label, a wide media frame and a long strikethrough word strip drifting sideways; a selected-work section with a horizontal drag scroller of fifteen project cards; a marketing section with six service cards; a capabilities section with a five-group accordion; a team section with eleven member cards; an on-set section with two photo rows drifting in opposite directions; a slogan band; a contact invitation with location and contact meta and two decorative canvas-style panels; and a detailed footer. A media lightbox and a back-to-top control complete the homepage. The journal view repeats the header, slide-in menu and footer around a hero block, one featured case-study card, a two-card grid of further case studies and a newsletter panel.

Add nothing beyond this specification: no shop, no checkout, no account area, no search, no chat widget, no pricing page and no third view. Every project, article and contact control is an inert placeholder link unless this prompt says otherwise. The newsletter panel is static and inert, with no working form and nothing that can be submitted.

## Goal

One self-contained page that feels like a late-night edit suite with a sense of humour: black and charcoal grounds, cream and white type, muted grey secondary text and one vivid green accent used for tags, links, highlights and hover states, with colourful film-still placeholder panels supplying the remaining colour. Headlines are bold, tight display lettering; body copy is a clean sans-serif; small labels are uppercase monospaced text with wide letter-spacing. The studio mascot is a small burrow-dwelling creature suggested through blinking eyes, hopping letters and roll graphics, never through copied artwork. Motion is brisk and springy: a sliding intro, a drifting word strip, scroll reveals that fade and rise, hopping capability letters and photo rows that drift. Where a duration was not recorded, do not invent one: keep that element settled or moving plainly with no invented timing. All photography, film stills and clips are labelled placeholder panels, never embedded media. Load nothing external and play no audio.

## Rules

- Use only the fictional brand, people, projects, figures and copy written in this prompt. Do not substitute real names, real clients or real contact details anywhere.
- Keep the palette to the seven measured hex values in the palette section, plus the lighter green hover companion described in words there. Do not add further hex values anywhere, including shadows, gradients, borders and placeholder fills.
- Type is described by character only. Do not name or load any proprietary font; use a generic bold grotesque sans-serif stack for display and body text and a generic monospaced stack for labels.
- Motion must follow the measured values in the motion table. Rendered capture timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or move it plainly with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, suppress the intro slide, blinking, marquee, hopping letters, reveals and drifting rows, and show everything settled and fully opaque at once.
- All links point to in-page anchors or to addresses ending in .example. The studio address is hello@burrowlight-motion.example and the journal address is journal@burrowlight-motion.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: muted looping showreel frame, a dancer crossing a neon-lit warehouse".
- No banner, popup, newsletter prompt, award badge or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind.
- Counts are fixed: fifteen work cards, six marketing cards, five capability groups, eleven team members, two on-set rows, three journal articles. Keep them consistent everywhere they repeat.
- The page must stay fully readable with scripting disabled: the intro panel must never trap the content behind it, and reveals must never leave text hidden.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Black #000: the intro panel, the deepest page ground and the hero frame behind the showreel placeholder.
- Charcoal #242424: the main section ground, header bar tint and card grounds.
- Lifted charcoal #2c2c2c: slightly lighter panels, dropdown and slide-in menu grounds, and placeholder panel fills.
- Cream #dbd8d5: primary type on dark grounds, headline text and the wordmark.
- White #fff: the brightest type, hero headline text and text on green highlights.
- Vivid green #4cc988: tags, links, eyebrow labels, highlights, the blinking eyes and every hover state.
- Mid grey #909090: secondary text, captions, meta lines and quieter footer links.

One further colour is described in words only and never written as hex: a lighter, brighter mint green used only as the hover companion to the vivid green on links and the contact invitation. Colourful film stills and photography are represented by placeholder panels in the charcoal and lifted-charcoal tones with green or cream labels; do not introduce extra hues for them. Borders are thin hairlines in lifted charcoal or mid grey at low emphasis. Corner rounding is modest on cards and media frames; the header is a translucent dark bar with a backdrop blur.

Typography by character: headlines use a bold, tight grotesque sans-serif with slightly condensed proportions and very tight leading, set huge in the hero and stepping down through section headings. Body copy uses the same family at a regular weight with generous line height. Small labels, eyebrows, tags and the vertical reel label use an uppercase monospaced face with wide letter-spacing at a small size. Buttons and navigation links are semibold sans-serif. Numerals in dates and counts are tabular so meta lines align.

Layout character: full-bleed dark sections with a wide centred column, fluid viewport-scaled type and spacing, and large vertical rhythm between sections. The hero and intro are full-screen. Work, team and on-set content runs in horizontal rows that overflow the column edge. Marketing cards form a three-column grid on wide screens. The capabilities accordion is a single left-aligned column of large rows. The footer spreads four link columns across the width.

## Intro panel

A full-screen black panel covering the page on load. Centred in it, a small canvas-style placeholder panel labelled "Placeholder: frame-by-frame hop sequence of the studio mascot crossing the screen", drawn as a simple green hopping arc with a dot if scripting is available, and beneath it a small wordmark line in cream monospaced capitals: "BURROWLIGHT MOTION — FILM, ANIMATION, MISCHIEF". The panel slides upward and away shortly after load, following the motion table, revealing the hero beneath. It appears once, never returns, and with scripting disabled or reduced motion requested it is absent entirely so the hero is immediately readable. There is no skip button and no progress percentage.

## Header and slide-in menu

A fixed header bar across the top: translucent charcoal with a backdrop blur and a hairline bottom border. On the left, the wordmark "Burrowlight" in bold cream display type with a small green dot after it. Next, two dropdown triggers labelled "Services" and "Industries", each with a small caret; hovering or focusing a trigger opens a lifted-charcoal dropdown panel beneath it listing grouped links, and the caret rotates. Then plain links "Journal" and "Contact". In the exact centre of the bar sits the menu toggle: two small cream eye shapes with green pupils that blink on the measured cycle in the motion table, the second eye delayed slightly behind the first. Header labels turn vivid green and brighten on hover at the measured timing. On narrow screens the inline navigation and the eyes hide and a burger button takes over at the right edge.

Activating the eyes or the burger slides in a full-height menu panel from the right at the measured timing. Inside: very large display links — "Work", "Studio", "Services", "Journal", "Contact" — followed by two grouped columns of smaller service and industry links, a decorative placeholder panel labelled "Placeholder: looping mascot hop sequence", and a foot line with the studio email, a fictional phone number and the city line "Unit 4, Lantern Yard, Northbridge". Menu links turn green on hover. A close control returns the panel off-screen. The dropdowns and menu are the only layered navigation; there is no separate mobile drawer design.

## Hero

A full-screen hero on black. The background is a labelled placeholder panel filling the viewport: "Placeholder: muted looping showreel, fast cuts of animation, live action and title design". Near the top, a small monospaced eyebrow in green capitals: "CREATIVE, FILM AND MOTION". At the bottom left, the headline block: a huge bold cream headline over two or three lines reading "We make brands impossible to scroll past", with the word "impossible" in vivid green, and beneath it a short supporting line in mid grey: "A small studio with a big back catalogue of launches, title sequences and social films that people actually finish." At the bottom right, a small circular sound toggle button with a speaker glyph and the label "Sound off"; it is inert in the build and no audio ever plays. A thin scroll hint line sits at the very bottom centre. In the live character of the page the showreel plays muted and loops from load; its loop length is not recorded, so the placeholder rests still.

## Studio statement

A centred statement section on charcoal. A green monospaced eyebrow reads "THE STUDIO". Beneath it, a large cream statement paragraph, centred and limited to a comfortable measure, paraphrasing the studio position: a compact team of directors, animators and editors who plan, shoot and finish under one roof, so nothing gets lost between departments. Two rotating roll graphics — simple circular placeholder discs labelled "Placeholder: rotating burrow-roll graphic" — bleed off the left edge of the section, one near the top and one lower, partly cropped by the viewport. They hide entirely on narrower screens. Beneath the statement, a short line of three plain statistics in monospaced type: "14 YEARS", "320+ FILMS DELIVERED", "9 COUNTRIES SHOT IN". These figures are fictional and static; nothing counts up.

## Animation reel and word strip

A section headed, in bold cream display type, "Animation and motion graphics", with a green eyebrow above it reading "SHOWREEL 01". An explainer line in mid grey follows: "Ninety seconds of characters, type in motion and things that should not be able to move, moving." A vertical monospaced label runs down the left edge of the section reading "ANIMATION REEL" bottom to top. The centrepiece is a wide 16:9 placeholder panel with modest corner rounding, labelled "Placeholder: muted looping animation reel with drawn playback controls", carrying a drawn play triangle in a green disc and a thin progress bar. It does not autoplay behind its controls in the build.

Beneath the reel, a full-bleed word strip on black: a single long line of large cream words separated by green dots, drifting sideways in an endless loop at the measured marquee timing. The words are a playful list of things the studio refuses to make, each struck through with a green line: "BORING", "GENERIC", "SAFE", "STOCKY", "FORGETTABLE", "BEIGE", "SLOW", "MEH". The strip is duplicated so the loop is seamless, and it pauses under reduced-motion preferences.

## Selected work

A section with a green eyebrow "SELECTED PROJECTS" and a bold cream heading "Fresh out of the burrow". Beneath, a horizontal drag scroller of fifteen project cards overflowing the right edge of the column; cards alternate between standard and taller portrait proportions. Each card carries: a placeholder media panel labelled with the project subject, a small green monospaced tag naming the discipline, a bold cream project title, a one-line descriptor in mid grey, and a two-line summary. Some cards carry a small "Watch the film" link in green. In the live character of the page the card media plays while visible and some cards open a lightbox; in the build the panels rest still and the lightbox is a simple overlay panel with a close control and a larger placeholder.

The fifteen fictional projects, in order, with their tags: "Lantern Parade" (Title Sequence), "Paper Planes Over Portside" (Brand Film), "The Night Bakery" (Stop Motion), "Velocity Club" (Social Campaign), "Moss and Machine" (Product Film), "Half-Light" (Music Video), "Captain Crumb" (Character Animation), "Northbridge Nights" (Tourism Film), "The Quiet Launch" (Product Teaser), "Signal and Noise" (Broadcast Package), "Garden Leave" (Short Film), "Pocket Weather" (App Launch Film), "The Last Projectionist" (Documentary Trailer), "Bubble Economy" (Explainer Series) and "Starling Season" (Brand Film). Summaries are invented one-liners in the same voice; no real client, brand or campaign is named anywhere.

## Marketing offer

A section with a green eyebrow "MARKETING" and a bold cream heading "A full marketing team, without the payroll". A lead paragraph in mid grey explains the offer: strategy, creative, production and distribution handled by one embedded crew for brands that publish weekly. Beneath, six service cards in a three-column grid on wide screens, stepping to two and then one column as width falls. Each card has a placeholder image panel, a bold cream heading, two lines of mid-grey text and a small green link. The six fictional services: "Always-on social", "Launch campaigns", "Short-form series", "Creator partnerships", "Paid social cutdowns" and "Content retainers". Card media zooms gently on hover at the measured timing.

## Capabilities accordion

A section with a green eyebrow "CAPABILITIES" and a bold cream heading "Jack of every trade in the burrow". A lead paragraph in mid grey invites the reader to open a group. Beneath, a five-group accordion of large rows separated by hairlines. Each row header is a large cream word whose letters hop in sequence when the row is revealed or opened, following the measured letter timing; a plus marker at the right rotates when open. Opening a row expands its body at the measured timing to reveal a list of capability names in two columns and a small green "Start a project" link. Only one group needs to be open at a time, and the first group may start open. The five fictional groups and their flavour: "Film" (direction, cinematography, editing, grade), "Animation" (2D, 3D, stop motion, character design), "Design" (identity, title design, motion systems, illustration), "Social" (short-form, live capture, community edits, cutdowns) and "Sound" (composition, sound design, mix, voice casting). Capability names are plain text, never logos.

## Team

A section with a green eyebrow "THE TEAM" and a bold cream heading "Meet the burrow". A lead paragraph in mid grey introduces a small crew with strong opinions about frame rates. Beneath, a horizontal row of eleven member cards that drag-scrolls on wide screens and stacks on narrow ones. Each card carries a portrait placeholder panel, a bold cream name, a playful role line in green, a formal title in mid grey and a one-line biography detail. In the live character of the page portraits flip through frames and a selected card expands; in the build the portraits rest as single labelled placeholders and selection simply highlights the card border in green. The eleven fictional members: Mara Ellison (Chief Burrower — Creative Director), Tom Okafor (Frame Whisperer — Head of Animation), Priya Nair (Cutting-Room Captain — Senior Editor), Jonas Lindqvist (Light Borrower — Director of Photography), Bea Kowalski (Pixel Gardener — 3D Lead), Sam Whitfield (Noise Merchant — Sound Designer), Ines Duarte (Story Cartographer — Producer), Felix Grant (Type Wrangler — Motion Designer), Rosa Mendez (Set Mother — Production Manager), Kit Harrow (Stop-Motion Mechanic — Animator) and June Park (Social Sprinter — Short-Form Lead). Biography details are invented single lines; no real person is referenced.

## On set

A section with a green eyebrow "BEHIND THE SCENES" and a bold cream heading "Out on set". A lead line in mid grey notes that most of the studio's favourite frames happen between takes. Beneath, two full-bleed photo rows of placeholder panels in mixed landscape and portrait proportions, each panel labelled with an on-set subject such as "Placeholder: crew resetting a miniature street between takes". The rows drift sideways in opposite directions in the live character of the page; the drift is a fixed step per frame rather than a fixed duration, so no duration is claimed and the build rows may drift plainly or rest still, but they must not jump. Panels are slightly desaturated at rest and return to full colour on hover at the measured filter timing. Each row is duplicated so the drift loops without a visible seam.

## Slogan band and contact

A slogan band on black: one very large cream line centred across the width, "Small crew. Loud films." with "Loud" in vivid green, and beneath it a smaller line of words that hop in one at a time in the live character of the page, following the measured word timing, spelling out "directed, animated, edited and finished in-house". In the build the line may simply be present in full.

The contact section follows on charcoal. A green eyebrow reads "START A PROJECT". A huge cream invitation link dominates the section: "Let's get it moving" with a green arrow that shifts on hover at the measured timing; the link points to hello@burrowlight-motion.example. Beneath, a meta row in monospaced type: the city line "Unit 4, Lantern Yard, Northbridge", the email address and a fictional phone number "+44 20 7946 0318". Two decorative placeholder panels flank the section edges, labelled "Placeholder: looping mascot hop sequence" and "Placeholder: rotating burrow-roll graphic". There is no contact form.

## Footer

A footer on black with a hairline top border. A summary line in cream display type: "Burrowlight Motion — films with a pulse." Beneath, four link columns: "Services" (Film, Animation, Design, Social, Sound), "Industries" (Entertainment, Sport, Food and Drink, Technology, Culture), "Studios" (Northbridge, Portside, Remote crew) and "Follow" (three plain text social links pointing to .example addresses, no icons copied from real platforms). A contact line repeats the email and phone number. The bottom bar carries the copyright line "© 2026 Burrowlight Motion. All frames reserved." on the left and "Privacy" and "Terms" links on the right, both inert anchors. Footer links turn green on hover at the measured timing. A circular back-to-top button appears after scrolling and fades in at the measured timing; activating it returns to the top.

## Journal view

The journal view replaces the homepage body while keeping the header, slide-in menu and footer. A hero block carries a green eyebrow "THE JOURNAL", a huge cream headline "Ideas worth chasing down the burrow" and an introductory paragraph in mid grey about process notes, breakdowns and lessons from set. Beneath, one featured case-study card spanning the column: a wide placeholder cover panel, a green monospaced category label "CASE STUDY", a date and reading time in mid grey ("12 November 2026 · 6 min read"), a bold cream title "How a miniature street carried a whole launch", a two-line summary and a green "Read the story" link. Then a two-card grid of further case studies with the same structure: "Cutting ninety seconds down to nine" (28 October 2026 · 4 min read) and "What stop motion taught us about patience" (9 October 2026 · 5 min read). Card media zooms gently on hover and card links turn green, both at the measured timings. Finally a newsletter panel on lifted charcoal: a bold cream heading "One useful email a month", a supporting line, an inert email field drawn as static text reading "you@studio.example" and a green "Subscribe" pill. The panel is static; nothing can be typed or submitted.

## §8A Motion Table

Motion is specified exactly where it was measured, and honestly marked not recorded where it was not. Rendered capture timings take priority, then measured stylesheet values, then script literals. Media playback itself is native behaviour: the hero and work panels play muted and loop in the live character of the page, but no loop length is stated anywhere, so loop duration is not recorded and placeholder panels rest still.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Intro panel slides up and away | Page load | Full-screen black intro panel | 900 ms | 600 ms after load | cubic-bezier(0.16, 1, 0.3, 1) | Rendered capture measured the transform transition at 900 ms; the 600 ms start delay is a measured script literal, with a later fallback exit if loading stalls. The panel is removed after exiting and never returns. |
| 2 | Header eyes blink | Automatic, repeating | Two eye shapes in the header toggle | 5000 ms | 0 ms and 120 ms across the two eyes | linear cycle with a quick close-and-open segment | Rendered capture measured both eyes at 5000 ms infinite, the second delayed 120 ms. Opening the menu settles the eyes. |
| 3 | Word strip marquee | Automatic, repeating | Strikethrough word strip track | 80000 ms | 0 ms | linear | Rendered capture measured the track at 80000 ms linear infinite at both viewports; the track is duplicated for a seamless loop. |
| 4 | Scroll reveal fade and rise | Scrolling into view | Headings, eyebrows, paragraphs, reel frame and cards | 800 ms | 0 ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered capture measured opacity and transform together at 800 ms, rising from a small downward offset to rest, on both viewports. Content ends fully opaque; with scripting disabled it is simply present. |
| 5 | Header and link hover | Hover | Navigation links, dropdown triggers, footer and card links | 220 ms | 0 ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered capture measured colour and opacity transitions at 220 ms; labels turn vivid green and brighten. |
| 6 | Dropdown panel open | Hover or focus on a header trigger | Dropdown menu and its caret | 220 ms | 0 ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered capture measured opacity, transform and visibility at 220 ms, the panel rising a few pixels into place; the caret rotates on the same timing. |
| 7 | Slide-in menu | Activating the eyes toggle or burger | Full-height menu panel | 550 ms | 0 ms | cubic-bezier(0.16, 1, 0.3, 1) | Measured stylesheet transform value; rendered capture showed the panel travelling the full viewport width into place. Closing reverses on the same timing. |
| 8 | Capability heading letters hop | Row revealed or opened | Individual letter spans in accordion headers | 550 ms | 45 ms per letter, increasing across the word | linear cycle, springy hop curve per keyframe | Rendered capture measured letters at 550 ms with delays stepping by 45 ms. Letters end back on the baseline, fully opaque. |
| 9 | Slogan words hop in | Scrolling into view | Word spans in the slogan sub-line | 500 ms | words appended every 300 ms | linear cycle, hop curve per keyframe | Rendered capture measured each word at 500 ms; the 300 ms append interval is a measured script literal. The finished line stays put. |
| 10 | Card media zoom | Hover | Work-card and marketing-card media panels | 600 ms | 0 ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered capture measured the transform transition at 600 ms on both viewports; media scales up slightly inside its frame. |
| 11 | Accordion body expand | Activating a capability row | Accordion body panel | 500 ms | 0 ms | cubic-bezier(0.16, 1, 0.3, 1) | Measured stylesheet value; the row word and its inquire link shift colour at 220 ms on the same curve. |
| 12 | Team card emphasis | Selection or hover | Team card frame and portrait panel | 350 ms | 0 ms | cubic-bezier(0.16, 1, 0.3, 1) | Measured stylesheet width and filter values. Portrait frame-flipping every 700 ms is a script literal; placeholder portraits may rest on one frame. |
| 13 | On-set rows drift | Automatic while visible | Two on-set photo rows | not recorded | not recorded | not recorded | The rows advance by a fixed pixel step per animation frame in opposite directions rather than over a fixed duration, so no duration is claimed. Drift plainly or rest still; never jump. |
| 14 | On-set image colour return | Hover | On-set placeholder panels | 220 ms | 0 ms | cubic-bezier(0.16, 1, 0.3, 1) | Measured stylesheet filter value; panels move from slightly desaturated to full colour. |
| 15 | Back-to-top fade | Scrolling past the hero | Circular back-to-top button | 220 ms | 0 ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered capture measured the opacity transition at 220 ms as the button appears and disappears with scroll position. |
| 16 | Contact arrow shift | Hover | Arrow beside the contact invitation | 220 ms | 0 ms | cubic-bezier(0.16, 1, 0.3, 1) | Measured stylesheet value; the invitation link colour shifts on the same timing toward the lighter mint green described in words. |
| 17 | Hero and work media playback | Page load and scroll into view | Hero showreel panel and work-card media | not recorded | not recorded | not recorded | Muted, looping, no controls on these panels. Loop lengths are not recorded; placeholders rest still and no audio plays. |
| 18 | Roll graphics rotate | Automatic | Statement and contact roll discs | not recorded | not recorded | not recorded | The discs turn slowly in place; no rotation period was measured, so rotate plainly or rest still rather than inventing a period. |

No other motion exists. There is no parallax, no scroll-jacking, no counting-up statistics, no page-transition effect and no cursor follower. Anything not listed above rests in its final state from the moment the page loads.

## Responsive

The layout is verified at two captured viewports: a desktop viewport of 1440 × 900 and a mobile viewport of 390 × 844. Only behaviour at those sizes is claimed as captured; the measured stylesheet breakpoints at 1024 px, 860 px, 768 px, 760 px, 640 px and 560 px govern the widths between, with fluid viewport-scaled type and spacing throughout.

At desktop width: the fixed header shows logo, both dropdown triggers, journal and contact links and the centred blinking eyes on one line; the hero headline sits bottom-left over the full-screen panel; the statement roll graphics bleed off the left edge; the work scroller shows several cards with the next peeking in; marketing cards sit three across; the capabilities accordion spans the column; team cards run in a horizontal row; on-set rows run full-bleed; footer columns spread across the width; the journal featured card spans the column with two cards beneath it side by side.

At mobile width: the inline header navigation and the eyes hide below 640 px and the burger takes over, opening the same slide-in menu; display type steps down so headlines wrap without overflowing; the statement roll graphics hide below 860 px; the word strip keeps drifting at a readable size; work and team rows still scroll horizontally with one card dominant; marketing cards step from three columns to two and then one; capability rows stack their capability lists into one column; on-set rows keep drifting with smaller panels; the contact invitation wraps to two or three lines; footer columns stack; journal cards stack in one column. Nothing scrolls horizontally except the intended work, team and on-set rows, and tap targets stay comfortably large.

## What does not exist

- No consent or cookie banner of any kind, and no popup, modal promotion, toast or newsletter prompt beyond the static journal panel.
- No shop, checkout, account, login, search or booking interface.
- No working form, file input or submit button; the newsletter panel and every call to action are inert.
- No embedded video, audio, map or social feed; all media are labelled placeholder panels and no sound ever plays.
- No pricing table, rate card or client logo wall; project cards carry fictional titles and tags only.
- No real brand names, real people, real clients or real contact details anywhere; every name, figure and address is the fictional one given in this prompt, and every address ends in .example.
- No parallax, scroll-jacking, counting-up numbers, cursor follower or page-transition effect.
- No light mode; the site is black and charcoal at all times.
- No third page beyond the homepage and journal views, and no article body pages behind the journal cards.

## Build

Build one self-contained page with embedded styles and a small amount of embedded script for the intro exit, dropdowns, slide-in menu, accordion, reveals, hopping letters and drifting rows. Load no external fonts, images, scripts or stylesheets. Use a generic bold grotesque sans-serif stack for display and body text and a generic monospaced stack for labels. Use only the seven measured hex values plus the lighter mint green described in words; never write that companion colour as hex. Render every film still, photograph, portrait, mascot sequence and roll graphic as a labelled placeholder panel or simple drawn shapes in the specified colours. Keep all copy, counts, dates and addresses exactly as written in this prompt, including the fifteen work cards, six marketing cards, five capability groups and eleven team members. Implement the motion table at its exact measured durations and delays; where a value is not recorded, do not invent one. Honour reduced-motion preferences by settling everything immediately. Make sure the page is fully readable and correctly laid out even with scripting disabled: the intro must not block the hero and reveals must never leave content hidden.

## Verify

Check the finished page against this list before calling it done:

- The intro panel slides away over 900 ms after a 600 ms delay, or is absent with scripting disabled or reduced motion requested, and never returns.
- The fixed header shows the wordmark, Services and Industries dropdowns, Journal and Contact links and the centred blinking eyes; eyes blink on a 5000 ms cycle with the second eye delayed 120 ms; header hovers turn green over 220 ms; dropdowns open over 220 ms; the slide-in menu travels in over 550 ms.
- The hero is full-screen with the green eyebrow, the headline with "impossible" in green, the supporting line and the inert sound toggle, over a labelled showreel placeholder.
- The statement, three static figures and two left-edge roll graphics appear, the rolls hiding on narrow screens.
- The animation reel section shows heading, explainer, vertical label and wide placeholder frame, followed by the strikethrough word strip drifting on an 80000 ms linear loop.
- Fifteen work cards with the exact fictional titles and tags run in a horizontal scroller; six marketing cards sit three across on desktop; five capability groups expand over 500 ms with letters hopping at 550 ms and 45 ms steps; eleven team cards carry the exact fictional names and roles; two on-set rows drift in opposite directions with no invented duration.
- The slogan band and contact section show "Small crew. Loud films.", the hopping sub-line, the huge invitation link with its 220 ms arrow shift, the meta row and both decorative panels, with no contact form.
- The footer shows the summary line, Services, Industries, Studios and Follow columns, the contact line and the copyright bar; the back-to-top button fades over 220 ms.
- The journal view shows the hero block, the featured case-study card, two further cards with the exact fictional titles, dates and reading times, and the static newsletter panel with nothing submittable.
- Scroll reveals fade and rise over 800 ms; card media zooms over 600 ms on hover; on-set panels return to colour over 220 ms; nothing else moves, and reduced-motion preferences settle everything at once.
- At 1440 × 900 and at 390 × 844 the layout matches the responsive section, with the burger replacing navigation and eyes below 640 px and no unintended horizontal scrolling.
- No banner, popup, chat widget, working form, embedded media or external request exists anywhere on the page, and every address ends in .example.
