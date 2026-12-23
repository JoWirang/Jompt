---
title: Kestrel PocketDeck — A Tribute to the Smallest Rectangle
sourceUrl: https://sonywalkman.aiziza.com/
siteType: Music Film & Entertainment
author: tole
tags: tribute, retro-audio, 3d, scrollytelling, bilingual
---

# Kestrel PocketDeck — A Tribute to the Smallest Rectangle

## Role

You are a front-end developer and interaction designer rebuilding a fan-made tribute microsite for a fictional portable cassette player, the Kestrel PocketDeck. The page is an editorial, bilingual (English with Japanese display copy), scroll-driven celebration of one small blue-and-silver rectangle and the four fictional people who argued it into existence. Treat it as a museum exhibit that happens to live in a browser: archival advertising imagery, a real-time 3D model you can look around, a 37-model timeline you can step through, and long-form storytelling set in oversized type. Nothing is for sale. There is no shop, no price, and no account system; the only conversion is a small newsletter form in the footer.

## Goal

Recreate the feeling of holding the device for the first time: warm cream paper, hot orange and crimson accents, film grain over everything, Japanese vertical text running beside English headlines, and motion that is slow, weighted, and mechanical — like a cassette mechanism, not a SaaS landing page. A visitor should be able to (1) watch a full-bleed slideshow of period advertisements in the hero and pause it, (2) look around a 3D model of the player and open a 3D television that plays old adverts, (3) read a bilingual manifesto and essay, (4) flip through five archival photographs, (5) step through 37 models from 1979 to 2004 in a spatial slider with rolling year digits, (6) expand four founder profiles, and (7) reach a footer with navigation, community links, credits, and an email signup. Every number, name, model code, and sentence in this specification is fictionalised; invent equivalent copy in the same register rather than copying any real brand material.

## Rules

- Fictional brand throughout: the company is **Kestrel**, the product is the **PocketDeck**. No real electronics brand, product line, model code, or founder name may appear anywhere in the build, in alt text, or in metadata.
- Bilingual by design: English carries the argument; Japanese display lines (vertical where noted) carry the mood. Every Japanese line is decorative support for an adjacent English line, never the sole carrier of essential information.
- Media is placeholder-first: every photograph, advertisement, and 3D model is a clearly labelled placeholder box describing what belongs there (for example, "[Placeholder: archival advert — commuter with orange headphones, city street, 1979]"). Do not hotlink real archive imagery.
- No cookie or consent banner is replicated. No loader percentage, spinner, or gate may block content for longer than the brief intro described below, and the page must remain readable if animation is disabled.
- Respect `prefers-reduced-motion`: reveals resolve instantly to their final state, the grain and slideshow stop, and the spatial slider steps without travel.
- Keyboard access is mandatory: the 3D viewer responds to arrow keys, sliders have labelled Previous/Next buttons, founder cards expand by keyboard, and focus states are visible against cream and dark surfaces alike.
- Emails and links use `.example` domains only (for example `hello@kestrel.example`). Social links are inert placeholders.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as listed:

- Cream paper `#fffde4` — page background, light text on dark, button faces.
- Near-black warm ink `#171413` — body text, dark sections, borders.
- Signal yellow `#fdc64f` — highlights, the in-between layer of retro buttons, year digits.
- Hot orange `#ff865d` — primary accent, hover fills, headphone-orange moments.
- Soft peach `#f6b49e` — secondary button faces, card washes, founder-card hover.
- Deep crimson `#a3231f` — sparing emphasis: rules, stamps, the record-dot motif.
- Dark cocoa brown `#431d15` — text on orange/yellow fills, footer depth.

A brighter vermilion and a tangerine appear in small details (button in-between layers, focus rings); describe them in words and derive them from the orange family rather than adding more swatches. The overall grade is warm and slightly faded, like a 1980s magazine page left in the sun: cream first, ink second, orange and yellow as punctuation, crimson almost never.

Type is set in three voices, described by character only. Display headlines use a high-contrast old-style serif with calligraphic stress — elegant, slightly literary, set tight with large sizes and short lines. Japanese display copy uses a Mincho-style serif with visible brush terminals, set vertically (top-to-bottom, right-to-left columns) beside headlines and horizontally in smaller supporting lines. Interface labels, navigation, counters, and model codes use a clean neo-grotesque sans in medium weight, often uppercase with modest tracking for eyebrows and buttons. Body copy returns to the serif at a comfortable reading size with generous line height. Numerals in the year roller and counters are tabular so digits roll without shifting layout.

Layout rhythm: full-viewport hero, then alternating cream and ink chapters, each chapter opening with an eyebrow label and a bilingual headline pair. Content width is wide but text measure stays narrow (roughly 60–70 characters). Rounded corners are generous on cards and pill-shaped on buttons; borders are hairline ink. A fine animated film-grain overlay sits above backgrounds but below interactive elements, at low opacity, across the whole page.

## §2 Loader and intro

On first load a brief cream loader covers the viewport: a small line-drawn cassette player bobs gently while a percentage counter counts to 100 in large tabular numerals, with a short Japanese line beneath. The loader resolves into the hero rather than cutting: the counter and device rise and fade as the hero imagery settles. Keep the whole intro under roughly two seconds of perceived time, never block scrolling after it lifts, and skip it entirely for reduced-motion visitors. This is atmosphere, not a gate — no "enter" click is required.

## §3 Header and navigation

A slim fixed header carries the wordmark "Kestrel PocketDeck" at the left and two navigation links at the right: **Story** and **Gallery**, each paired with its Japanese equivalent. On hover, a link's label performs a scramble/roll exchange: the current word rolls up and out while its translation rolls in from below, character by character with a slight stagger, then settles. An underline draws in beneath the active or hovered link using a masked wipe rather than a simple width change. The header is transparent over the hero and gains a cream wash once the visitor scrolls into the chapters; the logo may hide during certain pinned sequences so the imagery owns the frame. Gallery leads to a separate gallery route (out of scope for this page; link it as a placeholder), Story anchors to the top of this page.

## §4 Hero — advertisement slideshow

The hero is a full-viewport slideshow of period advertisements: full-bleed placeholder frames such as a commuter in headphones crossing a city street, a navy-and-silver player on a bookshelf beside orange headphones, a woman walking past an oversized yellow player, and a hand holding the device against a bright sky. Frames crossfade and drift slowly; a small **Pause background slideshow** button sits in a corner and toggles to Resume, honouring its label for assistive technology. Over the imagery, the headline reads in large serif: "A tribute to the greatest rectangle ever made!" with a vertical Japanese line beside it translating the sentiment about progress appearing in size and sound, a weight note ("just 280 grams"), and a line about metal tapes. A hint line invites the visitor to use the arrow keys to look around, foreshadowing the 3D section. A scroll cue sits at the bottom edge. Text over imagery carries a soft shadow or scrim so it stays legible on every frame.

## §5 The device in 3D, and the television

Below the hero, the player itself appears as a real-time 3D model on a cream stage: navy body, silver faceplate, orange headphone cable, labelled placeholder geometry if a model is unavailable ("[Placeholder: 3D model — navy and silver cassette player, orbit with arrow keys]"). Arrow keys (and drag, where supported) look around the model with eased, damped movement; it idles with a very slow rotation that stops on interaction. Beside or below it, a second invitation opens a 3D colour television with wooden side panels showing old PocketDeck advertisements on its screen. The television opens in a focused overlay with its own controls — Mute, Previous advert, Pause, Next advert, and Close — each labelled, each keyboard reachable, and Close returns focus to the element that opened it. Advert frames inside the television are placeholder boxes with captions. Neither 3D scene may trap scroll, and both must degrade to a static labelled image when WebGL is unavailable.

## §6 Details — the manifesto chapter

An ink-dark chapter states the thesis. Eyebrow: "Details". Headline pair: the product name in large serif, then the origin in one breath — one tape deck, two AA batteries, and a stubborn co-founder who only wanted to hear opera on a plane; forty-plus models, three decades, and three hundred variations later, it never really stopped. The same paragraph repeats in Japanese beside it, set in Mincho, slightly smaller, as a visual echo. A pull-quote follows in oversized italic serif: a fictional commuter from the 1990s saying they did not just own a PocketDeck, they owned the only quiet thirty minutes of their day. Then a staccato bilingual litany, each phrase on its own line, alternating languages: no streaming, no app, no wireless — just a spinning reel of tape. The chapter closes on the claim that a sound this personal rewired how the whole world listens. Lines reveal on scroll by rising from behind a mask, line by line; the Japanese echo reveals a beat after the English.

## §7 Content — essay and photograph slider

A cream chapter carries the long-form essay in two movements. First movement: the PocketDeck did not improve on an idea, it invented one — before 1979, personal music meant a boombox on your shoulder or nothing; the first model changed the terms with full stereo, headphones instead of speakers, and a body small enough to clip to a belt. Second movement: it is why "put your headphones in" is a normal sentence today; every later pocket player and phone music app runs on a blueprint drawn here; by 1986 the product's name had entered the national dictionary, a brand word that graduated into language itself; it powered the aerobics boom. Japanese summary lines run alongside each movement in vertical columns. Between or after the movements sits a photograph slider: five archival placeholder photographs with Previous/Next buttons, a counter reading "Photo 01 / of 05", dot or thumbnail indicators labelled "1 of 5" through "5 of 5", and captions describing each frame. Slides move with a masked horizontal wipe; the counter digits roll. The slider never auto-advances.

## §8 Model timeline — the spatial slider

The centrepiece interaction: a spatial slider of 37 models spanning 1979 to 2004. Each model is a placeholder product shot on a soft radial backdrop, arranged along a shallow arc so neighbours peek in at reduced scale and opacity, giving a shelf-like depth. Fictional model codes follow a consistent pattern — for example KPD-01 (1979), KPD-02 (1981), KPD-05 (1982), KPD-10 (1983), KPD-50 (1985), KPD-101 (1985), KPD-505 (1988), KPD-701 (1989), KPD-909 (1992), KPD-EX1 (1994), KPD-WE7 (1997), KPD-651 (2004) — invent the full set of 37 in the same register, one per year-slot, each labelled with code and year for assistive technology ("KPD-01 (1979), 1 of 37"). Previous/Next pill buttons step the shelf; the active model centres, scales up, and its label rises beneath it. Above the shelf, the year displays as four large tabular digits in individual roller columns: when the year changes, each digit column rolls vertically to its new value, columns staggered so the year appears to click into place like a mechanical counter. Dragging or swiping the shelf also steps it, snapping to the nearest model. The section heading is minimal — the year is the headline.

## §9 Founders — four people, no marketing department

A chapter opens with the statement, in large serif with a Japanese echo: the PocketDeck was not a boardroom strategy; it was four people, none of them in marketing, who refused to let a good idea stay theoretical. Four expandable profile cards follow, each with an archival placeholder portrait, a name, a one-line summary, and a longer story revealed on expansion:

- **Daichi Mori**, the co-founder who complained: tired of hauling a hardback-book-sized recorder onto long flights just to hear opera, he handed the problem to an engineer instead of commissioning a study. His whole contribution was a complaint and a request — sometimes the most important role in a product's history is being annoyed enough to ask for something better.
- **Ren Kuroda**, the engineer with the hands: known inside the company by a nickname honouring the product years before the name existed, he gutted a dictation recorder, stripped the speaker and recording head, wired in a stereo amplifier, and had a working prototype in days. He had already built the country's first tape recorder and helped create its first transistor radio.
- **Shohei Tanabe**, the one who made it real: running the tape-recorder division just after a reorganisation had gutted it, he turned a one-off prototype into something the company could build at scale — dual headphone jacks, a talk-through button, and a brutal four-month deadline.
- **Masato Fujiwara**, the president who forced it through: he tested the prototype with his golf partner, overruled his own marketing department, ordered 30,000 units against a forecast of 5,000 a month, staked his job on it, and demonstrated the device to commuters himself.

Cards expand in place: the card grows, its label fades and shifts, and the long text rises in. Only one card needs to be open at a time; expanding another closes the first. A small disclaimer line near the chapter notes a photosensitivity warning and that this is an unofficial fan tribute.

## §10 Footer — navigation, community, credits, signup

The footer is ink-dark and generous. Three columns: **Navigation** (Hero, Details, Content, Founders — anchor links with the same scramble-hover treatment as the header), **Community** (Instagram, LinkedIn, X, and Email us, as inert `.example` placeholders opening in a new tab where applicable), and **Credits** (a fictional design studio for design and development, a fictional 3D studio for the models). Beneath, the product name returns in very large serif with the closing line: a tribute site for the greatest small rectangle ever made, the original proof that something small can change everything. A newsletter block invites visitors to keep up to date with new tribute sites, free resources, and project discounts, with Full name and Email fields, a consent checkbox referencing a privacy policy, a hidden honeypot field that must stay invisible and unfocusable, and a Submit pill button. Submission shows a "Thank you!" state in place; no data leaves the page in this rebuild. Legal links (Privacy Policy, Cookie Policy) and a closing line — built by fans, for fans, not affiliated with the original maker, copyright year, all rights reserved — finish the page. No consent banner is built; the legal links are plain anchors.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals; anything not observed is marked not recorded and must not be invented during the build.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Film grain overlay, continuous | Background-position jumps in five steps, looping | 600 ms, infinite | steps(1, end) | Rendered + stylesheet |
| Header link translation swap, hover | Opacity and visibility crossfade of the swapped label | 150 ms | not recorded | Rendered |
| Header/footer underline, hover | Mask-size wipe of the underline layer, staggered delays of 0 / 100 / 300 ms across layers | 500 ms | not recorded | Rendered |
| Founder card, expand/hover | Background colour, bottom padding, and label opacity transition together | 300 ms | not recorded | Rendered |
| Retro pill button, hover/press | Colour and scale respond on press; a clip-path layer wipes across on hover with 50–200 ms delays; focus ring shadow settles | 150 ms press, 300–375 ms wipe, 300 ms focus | Overshooting cubic-bezier for hover wipe, soft-out cubic-bezier for colour, swift-out for exit | Stylesheet |
| Chapter headline lines, scroll into view | Lines rise from 130% below a mask, staggered per line, once only, starting when the block is near the viewport bottom | 800 ms, 60 ms stagger | expo.out | Script literal |
| Word-by-word headline reveal, load/scroll | Words rise from 130% below a mask, staggered | 600 ms, 60 ms stagger | expo.out | Script literal |
| Model shelf step, Previous/Next or swipe | Shelf translates one model width with spatial easing; reduced-motion steps instantly | 1000 ms | Custom "spatial" ease | Script literal |
| Model shelf intro, first view | Progress value eases in, then a slower settle; controls fade and rise 1em | 1200 ms, then 2600 ms | power3.out, then power4.out | Script literal |
| Scramble label exchange, hover | Outgoing characters roll to −130%, incoming roll from 130%, offset start | 350 ms out, 600 ms in, 50–60 ms stagger, 300 ms offset | power2.in out, expo.out in | Script literal |
| Overlay/menu open and close | Fade with a 1em rise on open; fade and sink on close | 600 ms open, 300 ms close | power3.out open, power2.inOut close | Script literal |
| Parallax layers, scroll | Scrubbed translation tied to scroll position with slight smoothing | Scrub 0.3 | Linear (scrubbed) | Script literal |
| Smooth scrolling, whole page | Eased scroll with anchor support; pinned sequences respect it | not recorded | not recorded | Script literal (presence only) |
| Hero slideshow crossfade interval | Frames crossfade and drift; pause button halts it | not recorded | not recorded | Observed control; timing not recorded |
| 3D model idle rotation and arrow-key look-around | Slow idle turn, damped look-around | not recorded | not recorded | Observed control; timing not recorded |
| Year digit rollers, model change | Four digit columns roll to the new year, staggered | not recorded | not recorded | Observed structure; timing not recorded |
| Photograph slider wipe | Masked horizontal slide change, counter rolls | not recorded | not recorded | Observed control; timing not recorded |

Loader animations (a 700 ms rise-in and a 1200 ms bob) exist but are intro dressing, excluded from the genuine motion counts and optional in the rebuild. Under `prefers-reduced-motion`, every reveal above resolves to its final state immediately.

## Responsive

At desktop widths the page is cinematic: full-bleed hero, vertical Japanese columns in the margins, the model shelf showing several neighbours at once, and founder cards in a row that expands the chosen one. At small widths (around 390 px) the same chapters stack: headlines shrink but stay serif and tight, Japanese vertical lines move above or beside their English partners rather than disappearing, the hero slideshow remains full-viewport with the pause control reachable by thumb, the model shelf shows the active model with only slivers of neighbours, year digits scale down proportionally, founder cards become a single column of expandable rows, and the footer columns stack with the signup form full-width. Touch swipe steps both sliders. Honest limits: this specification is grounded in a desktop render and the page's own responsive structure; exact intermediate breakpoints, the mobile header treatment, and small-screen 3D performance were not fully verified, so choose breakpoints that preserve the hierarchy above rather than treating any specific pixel value as canonical. The page is long — many viewport heights — so anchor navigation and the fixed header matter more, not less, on mobile.

## What does not exist

- No shop, prices, cart, checkout, or product purchase path of any kind.
- No user accounts, login, comments, or community posting; community links are outbound placeholders only.
- No audio playback of music; the television's adverts are visual placeholders with a mute control for form's sake.
- No cookie or consent banner, and no tracking or analytics behaviour.
- No search, filtering, or sorting; the model timeline is stepped, not queried.
- No gallery page content in this specification — the Gallery link is a placeholder route.
- No real brand names, model codes, founder names, archive photographs, or advertisement artwork; everything is fictionalised or a labelled placeholder.
- No auto-advancing photograph slider and no unpausable motion; the hero slideshow always offers its pause control.

## Build

Build as a single-page site with componentised chapters: Loader, Header, HeroSlideshow, DeviceStage (3D player plus television overlay), Manifesto, Essay with PhotoSlider, ModelShelf, Founders, and Footer with SignupForm. Use a component framework with a scroll-triggered animation library for masked line/word reveals, a smooth-scroll layer integrated with the scroll triggers, and a WebGL renderer for the two 3D scenes with static labelled fallbacks. Keep the palette to the seven measured values, set type by the three voices described, and implement the grain overlay as a stepped background animation. All copy is written fresh in the register described; all media slots are labelled placeholder boxes with descriptive captions and alt text. Form submission is handled client-side with an in-place thank-you state and an invisible honeypot. Anchor ids match the footer navigation: hero, details, content, founders.

## Verify

- Hero slideshow advances on its own, pauses and resumes from its labelled button, and headline text stays legible on every frame.
- Arrow keys look around the 3D player; the television overlay opens, its five controls work by keyboard, and Close returns focus correctly; with WebGL disabled both scenes show labelled static fallbacks.
- Header and footer links perform the translation scramble on hover and the underline wipe, and anchors land on the correct chapters under the fixed header.
- Manifesto and essay lines reveal once, masked, with the Japanese echo a beat behind; reduced-motion shows everything immediately.
- Photograph slider steps through exactly five frames with a correct "Photo 0X / of 05" counter and never auto-advances.
- Model shelf steps through exactly 37 models from 1979 to 2004, neighbours peek at reduced scale, year digits roll and settle on the correct year, and swipe snaps to a model.
- Each founder card expands and collapses by mouse and keyboard, with only one open at a time.
- Signup validates name and email, requires the consent checkbox, keeps the honeypot invisible, and shows the thank-you state without navigation.
- Grain animates in steps at low opacity and stops under reduced motion; no consent banner appears anywhere.
- At a small mobile width every chapter stacks without horizontal scrolling, sliders remain swipeable, and tap targets stay comfortable.
