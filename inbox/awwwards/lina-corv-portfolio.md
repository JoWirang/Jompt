---
title: Lina Corv Portfolio
sourceUrl: https://www.get-daffed.com/
siteType: Portfolio
author: tole
tags: portfolio, chrome, red-accent, playful, egg-floater
---

# Lina Corv Portfolio

## Role

You are a front-end developer building a single-page portfolio homepage for Lina Corv, a fictional brand designer and marketer, with a second About view presented as a clearly separated section below the homepage. The experience is confident, playful, and typographic: an off-white ground, enormous tightly tracked headings, one bright red accent used sparingly, a giant chrome smiley badge in the hero, a small chrome star turning slowly in the wordmark, a wandering egg character that appears after the hero, a fixed resume tab on the right edge, seven selected-work cards in a mixed grid, a black footer, and then the About view with a portrait placeholder and a roles list. Build only what is specified here. Add no shop, blog, pricing table, testimonial carousel, client logo wall, newsletter form, or chat widget.

## Goal

One self-contained page that reads instantly as a personal portfolio with a sense of humour. The first viewport must show who this is, what year the portfolio belongs to, and one memorable object: the chrome badge. Scrolling should feel staged rather than static — headings and cards rise and fade in once as they enter, the badge shrinks and drifts away as the hero leaves, the header gains a ground and a hairline once scrolled, and the egg floater wanders the viewport edges without ever blocking reading. All imagery is labelled placeholder boxes or labelled chrome panels; load nothing external, embed no video, and play no audio. The one playful exception is a silent music-player style popup and a resume dialog, both described below with placeholder content only.

## Rules

- Use only the fictional person, projects, employers, copy, and contact details written in this prompt.
- Keep the palette to the six measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, and placeholder fills. Chrome shading is described in words and mixed from those six colours only.
- Motion must follow the measured values in the motion table. Rendered timings outrank stylesheet values, which outrank script literals. Where a duration is marked not recorded, keep that element still or use a plain state change with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, do not mount the chrome badge animation at all, show every reveal already settled, keep the egg floater parked and still, stop the wordmark star and the scroll nudge, and open dialogs without entrance motion.
- All links point to in-page anchors or to addresses ending in .example. The one contact address is hello@lina-corv.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: wide brand campaign key visual".
- The egg floater and the resume tab are enhancements, never the only route to anything: the resume dialog must also be reachable from a plainly labelled button in the About view, and nothing essential may hide inside the egg interactions.
- No banner, popup announcement, newsletter prompt, or chat widget appears anywhere on the page. The only overlays are the Work dropdown, the egg music popup, the egg toast, and the resume dialog, each opened by an explicit visitor action.

# Replica Specification

## §1 Palette and type

Measured colours, and only these six hex values:

- Off-white #f8f8f6: the page ground, the header ground once scrolled, and text on the black footer.
- Near-black #111: body text, headings, the footer ground, and the badge lettering.
- Signal red #e10600: the single accent — the asterisk in the wordmark, the square full stop after the hero name, the wavy underline, and the active navigation underline. Use it nowhere else.
- Tissue grey #e4e4e0: quiet panels, card grounds before imagery loads, and hairline dividers on the off-white ground.
- White #fff: the dropdown panel, the egg character body, dialog surfaces, and text on red.
- Chrome grey #c3c8ce: the smiley badge body, the wordmark star, and muted secondary text.

Shade the chrome badge as a polished metal disc, lighter toward its upper left and darker below, mixing only chrome grey, white, and near-black in words. Card and portrait placeholders are labelled tissue-grey panels with near-black label text; project cards may tint their placeholder ground by mixing tissue grey with off-white or chrome grey, still using only the six colours.

Typography by character only, never by name. Headings are a very bold, tightly tracked grotesque sans, set huge and tight, with the hero name and the Selected work heading large enough to dominate their sections. Body copy is a plain, neutral sans at a comfortable reading size. Navigation, labels, and the vertical hero text are small sans, some uppercase with modest letter spacing. Section spacing is generous and fluid, roughly clamp(48px, 6vw, 96px) between sections and clamp(28px, 3.6vw, 56px) below section headings. Corners are mostly square; cards and dialogs are gently rounded; the egg, the badge, and the star are round or star-shaped by construction. The red full stop after the hero name is a small square, not a round dot.

## Header

A slim header sits over the off-white ground in three parts. On the left, the wordmark "Get Corv*d" in bold sans, with the asterisk in signal red and a small chrome star beside it that turns continuously and slowly at the measured loop timing in the motion table; the star is decorative and carries no label. In the centre, the navigation "Work / How I work / About / Contact" in small sans. On the right, the word "MENU" in small uppercase sans, a labelled control whose panel content is not part of this build, so it behaves as a plain in-page anchor and opens nothing invented.

Hovering or focusing "Work" opens a white dropdown panel below it revealing one item, "Side quests". The panel fades and shifts in at the measured timing, and on close it fades out with its visibility held for the same measured delay so it never pops. The header itself starts transparent over the hero; once the page scrolls, it gains the off-white ground and a hairline bottom border, both easing at the measured timing. On narrow screens the centre navigation may compress or wrap beneath the wordmark, but the wordmark, its star, and the MENU label must remain on the first line and never overlap.

## Hero

The hero fills the first viewport on the off-white ground. Its centrepiece is a giant chrome smiley-face badge: a polished metal disc with a simple smiling face and the letters "LIN" across it, labelled for assistive technology as "Placeholder: giant chrome smiley badge". It is a shaded panel in this build, not a loaded model or image. Beside or below it, the huge headline "Lina C." in very bold tightly tracked sans, ending with a small red square full stop. Along the right edge runs vertical small text reading "Portfolio 2026". At the bottom right sits the scroll cue "Scroll" with a downward arrow that nudges gently and continuously at the measured loop timing on desktop; on the narrow rendered viewport that nudge did not run, so treat it as a wide-screen enhancement and keep the cue still on small screens.

As the visitor scrolls through the hero, the badge is scroll-linked rather than timed: it shrinks, drifts right and slightly up, and fades out, following the measured proportions in the motion table — on desktop it ends near fifty-eight percent of its starting scale, shifted about a fifth of the viewport width right and a twentieth of the viewport height up, fully faded before the hero has fully left; on mobile the shrink and drift are much smaller and it drifts slightly down instead. The motion is smoothed, lagging the scroll a little and easing with progress, never snapping. Whether the badge also rotates on its own or follows the pointer was not recorded, so do not add either behaviour: no idle rotation, no cursor tracking, only the scroll-linked shrink, drift, and fade. Under reduced motion the badge is a still labelled panel and simply scrolls away with the page.

## Statement and Now

Below the hero, a large statement heading reads "Designer by training. Marketer by trade. Builder by habit." It reveals once on entry, rising and fading at the measured reveal timing. Under it, a "Now." section: the heading "Now." with the same reveal, then two short fictional lines of body copy — "Head of brand at a small harbour-city studio since January, shaping identity systems for food, culture, and neighbourhood retail." and "Previously freelance across packaging, social campaigns, and small web tools; still happiest where a poster, a feed, and a landing page have to agree with each other." The intro copy reveals with the same rise and fade but a short measured delay after the heading, so the section assembles in two beats. Inside the copy sits a button reading "very little French" with a red wavy underline. Activating it pops a small tip above the button reading "un petit peu, vraiment" with the measured springy bounce; the tip is decorative, dismisses on the next activation or on Escape, and is never required reading. Exact tip wording beyond that short phrase is not part of this build.

## Selected work

A huge heading "Selected work" introduces seven project cards in a mixed grid: the first card spans wide, the following cards alternate tall and standard proportions so the grid feels editorial rather than uniform. Each card is a labelled placeholder panel with its title and discipline line beneath or overlaid, using this fictional set in this order: "Alder and Rye — brand and digital", "North Pier Ferries — marketing and design", "Harbour Lights Festival 2025 — brand, design and illustration", "Everything in the local language — social media", "Design Week by the Sea 2025 — social media", "Orchard Press — brand, packaging and social", and "The Future of Small Leadership — brand". Placeholder labels name the missing imagery, for example "Placeholder: wide festival identity poster wall".

Cards reveal once on entry with the measured rise-and-fade timing, wide and tall cards alike. On desktop, hovering a card moves an overlay layer on the card at the measured hover timing — a quiet slide of the card's top layer, with no colour change, no scaling of the whole card, and no text swap; earlier casual observation missed this, but rendered capture shows it firing repeatedly on hover, so include it. On touch screens there is no hover layer movement; cards are plain tap targets pointing to in-page anchors, and no project detail pages are invented behind them. A small white left-arrow sits at the left edge of the card row as a quiet carousel hint; its behaviour was not recorded, so in this build it is a labelled decorative control that moves nothing — do not invent paging, looping, or drag behaviour for it.

## Contact and footer

The contact section opens with the line "Open to conversations about brand, design, marketing and web tools." followed by two plain links, "Email me" pointing to hello@lina-corv.example and "Professional profile ↗" pointing to an in-page anchor. Below, a teaser line in smaller type: "Off the clock: a sticker character all over the harbour city, a kinetic type film and a poster series about circles. Side quests →" — the trailing words are a link to the same Side quests anchor as the dropdown item, and the line reveals with the standard measured timing.

The footer is near-black with off-white text in columns. "Elsewhere" lists Professional profile, Photo feed, Harbour market notes, and Reading list, all in-page anchors. "Index" lists Home, Work, How I work, About, Contact, and Side quests. "Based in" reads "A small harbour city, Europe". The footer closes with "© 2026 Lina Corv" and "Designed and art directed by me." No address block, form, or social icons appear; the columns are text only.

## About view

Below the footer, clearly separated, sits the About view — in the reference experience this is its own page; here it is a second section so the whole build stays one file, and the About navigation item anchors to it. Its header row repeats the navigation with "About" underlined in signal red to mark it active. The heading reads "Lina Corv." with the red square full stop. On the left, a portrait placeholder panel labelled "Placeholder: studio portrait beside a wall of poster proofs". On the right, a roles list with these fictional lines: "Brand, design and marketing · Harbour city", "Brand designer · North Pier Studio · 2024—now", "Marketing executive · Ferry and leisure group · 2022—24", "Marketing and design · Freelance · 2016—now", "Marketing lead · Ferry and leisure group · 2021—22", "Marketing executive · Ferry and leisure group · 2019—21", "Marketing intern · Business services · 2017—19".

The roles list is a quiet rotator: the active role is emphasised while the portrait and its caption crossfade at the measured timings, and list items ease their colour, border, and background at the measured timing as emphasis moves. The rotation interval itself was not recorded, so either advance emphasis only when a visitor selects a role, or keep the first role emphasised statically — never invent an auto-advance period. Below the list sit, in order: a short heading "In short" with two sentences of fictional summary; a playful line "Totally optional, maybe" with an eyes symbol; a button "Click for something different: a cover letter made of film lines" whose outcome content is not part of this build, so it behaves as a labelled control that opens nothing invented; "Education" and "Certifications" headings each with two short fictional lines; a button "Psst. Click for a surprise" whose outcome was not recorded, kept as a labelled control with no invented surprise behind it; a "Print my resume" button that opens the resume dialog described below; a closing block "Let's have a chat" with "Email me" and "Professional profile ↗" links; and finally the line "You can stop scrolling now." in small muted type.

## Egg floater and resume tab

Once the hero has scrolled away, a small white egg character fades and scales in at the measured timing and begins to wander the viewport: it drifts continuously at the measured gentle speed, bouncing off the viewport edges, never rising into the header zone, tilting slightly as it travels within the measured rotation range. It pauses while hovered or focused, dims and turns shy near links and dense text, hides again while the hero is in view, and tucks itself toward the edge near the footer. Every so often it nudges for attention — first shortly after load, then at long irregular intervals, each nudge lasting the measured two seconds — with a small giggle wiggle and a whispered "psst" label that slides and fades at the measured timings. The exact wander path is procedural and was not recorded frame by frame; any gentle edge-bouncing drift at the measured speed and tilt range is faithful. It must never cover body text for more than a passing moment, must be keyboard reachable, and under reduced motion it parks still at the right edge.

Activating the egg opens the playful layer: a brief rain of small egg shapes falls across the viewport at the measured fall timing — more eggs on wide screens, fewer on narrow — clearing itself after the measured few seconds, alongside a small toast reading "You found me." that dismisses itself at the measured duration. A second toast wording, "Go touch grass.", exists in the reference experience at its own measured duration; which activation shows which toast was not fully recorded, so alternate them or show the first only. The egg also opens a silent music-player style popup: a sleeve panel slides in, a disc rolls out and spins continuously at the measured timings, the whole popup wiggles once on entry, and small music notes float upward and fade, the first few arriving staggered at the measured interval. The popup shows a fictional playlist title, "Harbour City Mornings", with placeholder track rows; it plays no audio, loads no artwork, and closes on Escape or its close control, returning focus to the egg.

Separately, a fixed "CV" tab rides the right edge of the viewport. Near the footer it tucks partly off-edge, sliding and fading at the measured timings, and returns when scrolling back up. Activating it — or the "Print my resume" button in the About view — opens a resume dialog: the dialog and its backdrop fade and settle in at the measured timing, a small printer-stage panel inside fades in and pulses gently at the measured timings, and a plain "Print" button plus a close control are offered. The dialog contains a short fictional resume summary and the contact address hello@lina-corv.example; actual printing behaviour beyond opening the browser print flow was not recorded, so do not invent a generated document.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. Delays are part of the effect where listed. Anything marked not recorded must stay still or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Auto | Wordmark chrome star | Small star beside the wordmark turns continuously; rendered on both desktop and mobile | 14000 ms loop | linear |
| Auto | Scroll cue arrow | Arrow nudges gently and continuously; rendered on desktop, absent on mobile | 2400 ms loop | cubic-bezier(0.65, 0, 0.35, 1) |
| Scroll | Chrome smiley badge | Scroll-linked shrink, drift, and fade through the hero; desktop scale 1 to 0.58, drift +19vw and -5vh; mobile scale 1 to 0.84, drift +6vw and +4vh; fade completes early in the scroll; smoothed with a slight lag | scroll-linked, no fixed duration | progress eased as 1 - (1-p) squared |
| Scroll | Header | Gains off-white ground and hairline bottom border once scrolled | 400 ms background and border | cubic-bezier(0.16, 1, 0.3, 1) |
| Hover / focus | Work dropdown panel | White panel fades and shifts in below Work; closing fades out with visibility held | 220 ms fade and shift, visibility delay 220 ms on close | cubic-bezier(0.16, 1, 0.3, 1) |
| Reveal | Statement, Now heading, side-quests teaser | Rise and fade in once on entry | 1100 ms transform, 900 ms opacity | cubic-bezier(0.16, 1, 0.3, 1) |
| Reveal | Now intro copy | Rise and fade in once, shortly after its heading | 1100 ms transform, 900 ms opacity, delay 80 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Reveal | Work cards, wide and tall | Rise and fade in once on entry | 1100 ms transform, 900 ms opacity | cubic-bezier(0.16, 1, 0.3, 1) |
| Hover | Work card overlay layer | Overlay layer slides on the card; desktop only, no colour or scale change | 450 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Click | Very little French tip | Small tip pops above the button with a springy bounce | 550 ms | cubic-bezier(0.3, 1.6, 0.5, 1) |
| Scroll | Egg floater entrance | Fades and scales in once the hero leaves; hides while the hero is in view | 600 ms opacity, 700 ms scale, visibility delay 700 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Auto | Egg floater wander | Drifts and bounces off viewport edges, tilting between -13 and +9 degrees, pausing on hover or focus, dimming near links and text, tucking near the footer | continuous at 46 px per second | not recorded |
| Auto | Egg floater nudge | Attention nudge, first 6 to 8 s after load, then every 15 to 25 s; nudge state clears after 2000 ms | 2000 ms per nudge | not recorded |
| Auto | Egg giggle and whisper | Giggle wiggle; whispered label pops, then slides and fades | 900 ms giggle, 500 ms whisper pop, 350 ms whisper slide, 250 ms whisper fade | cubic-bezier(0.3, 1.4, 0.5, 1) giggle, cubic-bezier(0.3, 1.6, 0.5, 1) whisper |
| Click egg | Egg rain | Small eggs fall across the viewport, 46 on wide screens and 26 below 700 px, clearing after 5000 ms | 2200 to 4000 ms fall, delay 0 to 900 ms | cubic-bezier(0.3, 0.1, 0.6, 1) |
| Click egg | Egg toast | Small toast shows, then dismisses itself | 2200 ms first wording, 2400 ms second wording | not recorded |
| Open | Music popup sleeve and disc | Sleeve slides in; disc rolls out, then spins continuously, with a counter-rotating highlight | 800 ms sleeve, delay 50 ms; 1200 ms disc roll, delay 250 ms; 2200 ms spin loop | cubic-bezier(0.3, 1.5, 0.5, 1) sleeve, cubic-bezier(0.2, 0.9, 0.3, 1.1) roll, linear spin |
| Open | Music popup body and notes | Popup wiggles once; notes float up and fade, first 4 at 500 ms with 180 ms stagger, then at 650 ms intervals, clearing after 3400 ms | 900 ms wiggle, 2000 to 3200 ms note float | cubic-bezier(0.3, 1.5, 0.5, 1) wiggle, cubic-bezier(0.3, 0.6, 0.4, 1) notes |
| Scroll | Resume tab tuck | Tab slides partly off the right edge and fades near the footer | 500 ms slide, 300 ms opacity | cubic-bezier(0.2, 0.8, 0.2, 1) slide |
| Click | Resume dialog | Dialog and backdrop fade and settle in; rendered on both viewports | 450 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Open | Resume printer stage | Stage panel fades in, then pulses gently | 1100 ms fade, 900 ms pulse loop | cubic-bezier(0.16, 1, 0.3, 1) fade, ease-in-out pulse |
| State change | About portrait and caption | Portrait fades in as emphasis moves; caption fades out and back | 550 ms portrait, 350 ms caption | cubic-bezier(0.16, 1, 0.3, 1) |
| State change | About role list items | Colour, border, and background ease as emphasis moves | 350 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Auto | Badge idle rotation or pointer follow | Not observed; do not add | not recorded | not recorded |
| State change | Role rotator auto-advance interval | Not observed; advance on selection only or stay static | not recorded | not recorded |
| Click | Surprise and film-lines buttons | Outcomes not recorded; labelled controls only | not recorded | not recorded |

## Responsive

The layout was rendered and measured at a desktop viewport of 1440 by 900, where the page ran about 4331 px tall, and at a mobile viewport of 390 by 844, where it ran about 5130 px tall. The stylesheet carries measured breakpoints at 760 px, 860 px, and 960 px. At the mobile size the reveal system, dropdown timing, egg entrance, giggle and whisper, resume dialog, and wordmark star all still run with the same measured values; the scroll-cue nudge and the card overlay hover do not occur, confirming both as wide-screen enhancements. The badge's scroll-linked shrink and drift use the smaller mobile proportions in the motion table. Preserve the hierarchy at every width: wordmark and MENU on the first line, hero name and badge dominant, vertical portfolio text only where it does not crowd the name, work cards stacking to a single column below about 760 px with the wide card first, footer columns wrapping, and the About portrait above the roles list on narrow screens. The egg floater keeps wandering on mobile but must stay clear of tap targets, and the resume tab remains reachable at the right edge. Exact small-screen spacing beyond those rendered observations was not verified; make conservative choices that keep the order and hierarchy above, avoid horizontal scrolling at 390 px wide, and do not claim pixel-level small-screen fidelity.

## What does not exist

- No project detail pages, case-study text, or client names beyond the seven fictional card titles.
- No services or pricing list; "How I work" is a navigation label only, with no invented process page behind it.
- No Side quests page content; it is a dropdown and teaser link only.
- No real photography, logos, video, audio, or external media; labelled placeholders and chrome panels only, and the music popup is silent.
- No invented badge rotation, pointer tracking, role-rotator interval, carousel behaviour, surprise outcome, or film-lines cover letter.
- No contact form, newsletter signup, address block, or social icons; text links and one .example address only.
- No banner, announcement popup, or chat widget.
- No additional people, projects, roles, or sections beyond the fictional set above.

## Build

One self-contained page with semantic landmarks: a header, a main region holding hero, statement, Now, selected work, and contact, a footer, and the About view as a labelled section after it. Custom properties for the six measured colours, fluid section spacing, and transform and opacity for all animation. Reveals fire once on entry and settle fully; content is visible and readable with scripting disabled, with the badge as a still labelled panel, the egg parked at the right edge, and dialogs presented as plain sections. The dropdown, tip, music popup, and resume dialog are keyboard reachable, close on Escape, and return focus to their opener. The egg floater pauses on hover and focus and never traps the pointer. Every placeholder carries a text alternative, and reduced-motion mode shows everything settled with no wandering, spinning, nudging, or raining.

## Verify

Check the finished page against this prompt: off-white ground with near-black text and signal red used only for the asterisk, square full stops, wavy underline, and active About underline; wordmark star turning at 14000 ms; header gaining its ground over 400 ms on scroll; Work dropdown fading in over 220 ms with the held visibility on close; hero badge shrinking, drifting, and fading with scroll at the desktop and mobile proportions, with no idle rotation or pointer follow; scroll cue nudging at 2400 ms on desktop only; statement, Now, teaser, and cards revealing at 1100 ms transform and 900 ms opacity, intro copy delayed 80 ms; card overlay sliding at 450 ms on desktop hover only; French tip bouncing at 550 ms; egg entering at 600 and 700 ms, wandering at 46 px per second within its tilt range, nudging on the measured schedule, giggling at 900 ms and whispering at 500, 350, and 250 ms; egg rain, toasts, music popup, and notes at their measured timings with no audio; resume tab tucking at 500 and 300 ms and its dialog opening at 450 ms on both viewports; About portrait, caption, and role items easing at 550 and 350 ms with no invented rotation interval; only the six measured hex values anywhere; no external media, no real brand or people names, no addresses other than .example; reduced-motion mode fully settled and still; and a 390 px wide layout with no horizontal scrolling and every control tappable.
