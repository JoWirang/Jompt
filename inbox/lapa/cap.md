---
title: Reelmark
sourceUrl: https://cap.so/
siteType: Tech & SaaS
author: agot
tags: screen recorder, open source, video sharing, editor, meeting notes
---

# Reelmark

## Role

You are a front-end builder recreating a long product homepage for a fictional open-source screen recorder. Reproduce the layout, section order, animated sky hero, product demonstration panel, feature grids, pricing behaviour, and measured motion as closely as possible while using only the fictional brand, people, products, platforms, prices, and copy supplied in this specification. Do not copy any real product name, competitor name, company name, testimonial author, handle, or operating-system brand from outside this document.

## Goal

Build one self-contained homepage for Reelmark, a fictional free and open-source screen recorder with three modes: instant link sharing, a polished studio editor, and designed screenshots. The page opens under a slowly drifting animated sky behind a demonstration window, then walks through each mode, an intelligence layer, meeting notes with no bot in the call, storage ownership, platform downloads, developer and agent tooling, testimonials, three-tier pricing with a monthly and annual toggle, questions, a migration offer, and a large footer. Every price is written in words, with no currency symbol or code anywhere.

## Rules

- Use only fictional content from this specification. The brand is Reelmark everywhere: wordmark, headings, footer, demonstration window, and command examples.
- Write every amount in words, for example "twelve per user, per month" rather than digits with a symbol. Never use a currency symbol or a three-letter currency code. Plain counts such as minutes, links, languages, and tools may stay as words too, to keep the page free of stray price-like numerals.
- Use labelled placeholder panels for all product imagery and avatars. Never reproduce a photograph of a person, a real application screenshot, or a real logo. The demonstration window is drawn with boxes, lines, and labels.
- Keep the page self-contained in a single document with inline styles and inline script. No external fonts, images, libraries, or network requests.
- Motion values in the motion table are measured or rendered values. Use them exactly; where a row says "not verified", do not invent a duration for that behaviour.
- Respect reduced-motion preferences: the reference page carries strong reduced-motion coverage, so under that preference the sky, entrance rises, caret blink, nudge, and demonstration loop must all stop and final states must show immediately.
- Interactive elements must be keyboard reachable, with visible focus rings, correct expanded and pressed states on menus, tabs, accordions, and the pricing toggle.
- Contact details are fictional. Write to hello@reelmark.example for support, and place that address mid-sentence exactly in that style wherever it appears.
- Do not build sign-in, account creation, checkout, real downloads, or an actual recorder. Download buttons are links to page anchors with a pressed state only.

# Replica Specification

## §1 Palette and type

Measured palette, used as the design tokens for the whole page:

- Ink `#111111` for primary text, the dark download button, and the demonstration window frame.
- Near-black `#050506` and deep slate `#111827` for footer text and dark panels.
- Paper white `#ffffff` for cards, the demonstration window, and most section backgrounds.
- Sky wash `#f6f8fb` deepening to `#edf1f6` for the hero gradient, with a pale panel tint `#e8ecf4` for feature tiles.
- Sun gold `#f6d365` for the hero sun disc and warm highlights, with amber `#f59e0b` for the small live-dot pulse.
- Accent blue `#3d77c2` for links, selected tabs, and focus accents, with pale blue `#e1effe` for selected chip backgrounds.
- Muted grey `#9ca3af` for secondary text, notes under tiles, and footer small print.
- Hairline grey `#e5e7eb` for card borders, dividers, and the pricing table rules.
- Success green `#16a34a` for the link-copied confirmation and system-status dot.
- Recording red `#dc2626` for the small recording indicator in the demonstration window.

Type system: one clean grotesque sans stack (system sans) carries almost everything, with a light serif stack (Georgia, serif) reserved for the hero supporting line and large editorial sub-headings, giving the page its soft contrast. The main heading is sans, medium weight, tightly tracked at about minus three percent, line-height near zero point nine eight, fluid between thirty-four pixels on phones and sixty pixels on desktop. Section headings are sans, thirty-six to forty-eight pixels, medium weight, tight tracking. Eyebrow labels are uppercase sans at eleven to twelve pixels with wide letter spacing in accent blue or muted grey. Body copy is fifteen to seventeen pixels, line-height near one point five five, in ink at roughly sixty-four to seventy-eight percent opacity for supporting paragraphs. Buttons are fourteen to fifteen pixels, medium weight, with ten-pixel radius on primary actions and fully rounded pills for navigation chips.

Layout rhythm: content max width near one thousand two hundred pixels, side padding twenty-four pixels on small screens and forty to sixty-four on desktop. The header is a floating rounded bar, white at ninety percent opacity with backdrop blur, radius near eighteen pixels. Sections use ninety-six to one hundred forty pixels of vertical padding. Feature grids run three columns on desktop, two on tablet, one on phones, with hairline-bordered cards of fourteen to eighteen pixel radius.

## §2 Header and navigation

The floating header bar contains the Reelmark wordmark at left, drawn as a small rounded square with a play triangle beside the name in medium sans. Centre navigation: "Product" with a chevron, "Agents", "Changelog", "Blog", "Pricing", and a code-host link showing a star count written in words, "twenty-six point eight thousand". Right side: "Log in" as a text link, "Sign up" as a quiet button, and "Download" as the dark solid button. Below the bar, inside the hero, a small pill announcement reads "Introducing Reelmark Desktop, version two" with an arrow.

Hovering or focusing "Product" opens a wide dropdown sheet with two groups. Left group, product modes: "Instant Mode — quick recordings with instant shareable links", "Studio Mode — professional recordings with advanced editing", and "Reelmark Notes — meeting notes with no bot in the call". Right group: "Download app", "Migrate from your old recorder", "Open source", "Self-host Reelmark", "Join the community", and "Free tools". A second menu, reachable from the same bar on wider layouts, groups "Agents", "Infrastructure", "Testimonials", "Help", "Documentation", "Questions", "Changelog", and "About". Menus open on hover for pointer users and on click or Enter for keyboard users, close with the dismiss key, and return focus to the trigger. The navigation pill highlight slides between items with the measured five hundred millisecond spring-like easing in the table; the dropdown sheet itself fades and settles with the generic measured timings, and no extra invented timing is added.

On phones the centre navigation collapses into a menu button opening a full-width sheet with the same links stacked, the download button full width at the bottom, and the measured header transform timing.

## §3 Animated sky hero and demonstration window

The hero sits inside an animated sky scene that fills the first viewport: a pale gradient wash, a soft sun disc upper right with two layers of light rays fanning from it, eight white clouds at varied heights and opacities drifting very slowly sideways, a low mist band, a gentle ground shadow at the base, and a vignette that deepens toward the edges. The scene is decorative, hidden from assistive technology, and pointer-transparent. Its motion is the signature of the page and every value is in the motion table: cloud drift between one hundred seventy-five and three hundred seconds per cloud with large negative delays so the sky is already populated on load, mist breathing over forty-four seconds, sun pulsing over nine seconds, far rays breathing over ten seconds and swaying over sixteen, near rays breathing over thirteen seconds with a negative six second delay and swaying over twenty-one seconds with a negative four second delay, the light layer fading in over two point eight seconds after a four hundred fifty millisecond delay, the cloud layer arriving over two point two seconds, and the wash settling over one second.

Centred hero copy, in order: the announcement pill; the single main heading, "The open source screen recorder for everyone." with the final word sitting in a rotating slot that can swap to other audience words, its width animating over five hundred sixty milliseconds while its colour change is effectively instant at one millisecond and must not be treated as motion; a serif supporting line, "Reelmark has three recording modes: Instant, Studio, and Screenshot. Record your screen, then share it as a link the moment you stop, or polish it in the built-in editor."; a trust line, "Trusted by more than one hundred thousand teams and creators, and free to start."; an email field with the label "Send the link to your computer" and a button "Email me the download link"; a dark primary button "Download free for your desktop"; a quiet link "See how Reelmark works"; and a migration line, "Switching from another recorder? Import your library", with a secondary link "See the other desktop versions". Entrance choreography is staggered rises of seven hundred milliseconds with delays stepping through eighty, one hundred sixty, two hundred, two hundred forty, and two hundred eighty milliseconds, while the heading itself uses the softer eight hundred millisecond rise delayed by one hundred milliseconds. A small typed nudge chip near the demonstration window appears with the measured nudge timings and a blinking caret of one second, and a floating hint bobs on a three point two second loop delayed by three hundred sixty milliseconds.

Below the copy sits the demonstration window: a drawn desktop window with traffic-light dots, a menu row reading "File, Edit, View, Window, Help", a clock label, and a recording panel. Inside, a left rail lists "Recordings, Library, Members, Settings, Spaces"; the centre shows a video placeholder panel labelled "Share your idea" with a play triangle, a recording-red dot pulsing over two seconds, and a microphone meter animating over one point six seconds; the right share panel shows "Reelmark link", "Public", and "Anyone can view", with a green confirmation chip "Link copied" that pops in over five hundred twenty milliseconds. A small pointer glyph drifts across the panel on a five second loop. Under the window, three mode tabs — "Instant", "Studio", "Screenshot" — switch the detail line beneath: instant shares a link the moment recording stops, studio records then edits then shares, screenshot turns a quick clip into a designed still. Tab switching uses the generic measured fade timings; the tabs were read but not operated in live observation, so their exact switch timing is not separately verified.

## §4 How it works and the three modes in depth

Overview section: eyebrow "How Reelmark works", heading "Instant Mode, Studio Mode, and the editor", three large cards. Instant: "Share your screen in seconds — hit record and Reelmark uploads as you go; the moment you stop, a share link is on your clipboard." Studio: "Full quality, edited before you share — record locally in high resolution with separate screen, camera, and microphone tracks." Screenshot: "Screenshots that look designed — grab any window with a hotkey, beautify it with one click, and copy it straight to your clipboard." Each card ends with a "Learn more" link. A fourth wide card covers sharing: "Every mode, one link does the rest — comments, reactions, transcript, and chapters on one page, watched in the browser with no download and no account."

Instant deep dive: heading "Stop recording. The link is already copied." A grid of eight feature tiles: instant share links live the moment recording starts; link copied when you stop; watch in any browser with no account; screen, window, or area recording; microphone and system audio together; password-protected links with organisation-only or public options; viewer analytics by country, city, browser, and device; and custom domains on the paid plan, shown with a fictional example address written mid-sentence as recordings at reelmark.example for your team. An embed tile notes that recordings drop into documents and help centres with one embed code.

Studio deep dive: heading "Polish it before anyone sees it." Tiles for automatic magnification that follows clicks with spring physics; camera layouts switching between bubble, split screen, camera only, and screen only; automatic subtitles in nineteen languages generated on your own machine; blur and pixelate for hiding emails, passwords, and faces; backgrounds and padding with rounded corners and shadow; animated text and titles that fade, slide, pop, or type in; pointer smoothing with click effects and motion blur; three-dimensional camera tilt, rotate, and pan; colour grading presets with exposure, contrast, saturation, and vignette; trimming, splitting, speed changes, and a music library; high-resolution export at sixty frames per second; camera background blur; separate screen, camera, and microphone tracks; and crop presets for wide, square, and vertical sharing. A call to action under the grid reads "Try it on your next recording — Reelmark is free to download. Record locally, and share when you choose."

Screenshot deep dive: heading "Screenshots that look designed." Tiles for backgrounds with padding and shadow, annotation tools, one-keystroke copy or save or share, and grabbing a display, window, or drawn region from a single hotkey.

## §5 Intelligence layer and meeting notes

Intelligence section: eyebrow "Reelmark intelligence", heading "Every recording, understood", copy explaining that titles, summaries, chapters, and a transcript arrive with every recording on the share page. Tiles: automatic titles and summaries written when recording stops; clickable chapters on the timeline; searchable, timestamped transcripts that follow playback and double as subtitles; no prompts needed because it runs automatically; editing of transcript and summary on the share page; subtitles viewers can switch on; timestamped comments beside the transcript; transcripts readable by your own agents as structured data; and imported recordings from other tools receiving the same treatment.

Meeting notes section: eyebrow "Reelmark Notes", heading "Meeting notes, with no bot in the call", copy explaining that nothing joins the call, the app records microphone and computer audio locally, shows a live transcript, and writes up decisions and action items when the call ends. Tiles: live transcript with labelled speakers; notes written for you with every point linked to its moment; asking questions about any meeting with answers linked to the transcript; no bot in the guest list for any meeting app; automatic call detection across about thirty apps with optional auto-start and auto-stop; calendar awareness naming each note after its event; ten templates such as stand-up, sales discovery, and interview; your own typed notes kept and never overwritten; free offline transcription on your own computer; speaker renaming and custom spelling terms; search, folders, and export as documents or audio; recovery if the app quits mid-meeting; and availability on all three desktop systems, with intelligence features included in the paid plan and free for the first three meetings on every free account.

## §6 Storage ownership, platforms, developers, and agents

Storage section: eyebrow "Storage you own", heading "Your recordings. Actually yours." Copy: the project is open source and every recording goes exactly where you say. Tiles: hosted cloud with zero setup and encryption; your own object-storage bucket in any region; your own cloud drive folder; self-hosting the whole platform on your infrastructure; open source code anyone can audit or fork; independently audited security controls; health-data readiness with signed agreements for organisations that need them; and no vendor lock-in because recordings are plain video files. Keep compliance wording generic and fictional.

Platforms section: heading "Native on all three desktop systems", copy noting a real desktop app on each, plus a browser extension and a command-line tool. Three download cards, one per system, each with a version note written in words, such as "version thirteen point one or newer" for the first, "version ten or newer" for the second, and "available as an installable package" for the third, plus a browser-extension card for recording a tab without leaving the browser. System names are fictionalised as "Desktop system one", "two", and "three" with geometric icons, never real logos.

Developers and agents: heading "Built for developers", copy about recording, exporting, and publishing from the terminal, an interface, or a local tool server. A dark code panel shows three fictional command lines using the Reelmark name, one to start a studio recording for thirty seconds, one to export at high quality, and one to upload with structured output; the example file name inside the upload command is a plain recording file name and is not a media asset. Agent section: heading "Your agent can record, share, and read recordings", tiles for one-prompt setup, structured output on every command with live events, a local tool server with seventy-six tools where secrets never pass through the model, and permission prompts before anything records, uploads, or costs money. A link reads "Explore Reelmark for Agents".

## §7 Testimonials and pricing

Testimonials: heading "Loved by builders, trusted by teams", copy "Join the thousands who made Reelmark their daily driver for showing work instead of writing about it." Eight fictional quote cards with five-star rows, short original quotes praising polish, open source code, self-hosted video, easy magnification editing, fast sharing, and fair pricing, each attributed to a fictional first name and a fictional handle written without any real platform styling: Mara, Tomas, June, Priya, Ellis, Noor, Felix, and Ana. Avatar placeholders are initials in coloured discs. A text link reads "Read more testimonials".

Pricing: heading "Simple, honest pricing", copy "Start free, upgrade when you need more. Early adopter pricing locked in forever." A pill toggle switches between "Annual" and "Monthly", with Annual selected first in the layout order and the sliding pill using the measured five hundred millisecond spring-like easing. A trust line reads "Trusted by more than one hundred thousand users". Three cards. Free: "The full recorder and editor for personal use, with shareable links included", price "zero, for personal use", note "No card needed", button "Download free", features including the studio editor, high-resolution export, twenty-five shareable links a month up to five minutes each, meeting notes, and apps for all three desktop systems. Desktop Licence: "A commercial licence for the desktop app, with unlimited local recording and editing", price "fifty-eight, one time", note "Or twenty-nine a year if you would rather pay as you go", button "Get the desktop licence", features including commercial usage rights, unlimited local recordings, the full editor, meeting notes, twenty-five cloud links a month, export to any format, and community support. Reelmark Pro, marked "Best value": "Everything in Desktop plus unlimited cloud features for sharing and collaboration", price on monthly billing "twelve per user, per month", note "Billed monthly. Switch to annual for eight point sixteen a month", button "Get started", features including unlimited links of any length, unlimited cloud storage and bandwidth, automatic titles, summaries, chapters, and transcripts, meeting intelligence, audited security controls, custom domain, password-protected shares, viewer analytics, team workspaces, an importer for other recorders, your own storage support, and priority support. Toggling to Annual changes the Pro price to "eight point sixteen per user, per month" with a note that it is billed annually and saves thirty-two percent; toggling back restores twelve. The price swap itself is a script state change with no separately measured duration, so animate it only with the generic fade timing and do not claim a measured price-change duration.

## §8 Questions, migration, final call, and footer

Questions: heading "Questions? We have answers." with the support sentence "Still stuck? Write to hello@reelmark.example and a human answers." placed so the address sits mid-sentence. Ten expandable items covering the difference between Pro and the desktop licence, whether a free version exists, free recording length limits, how the intelligence layer works, the meeting note taker, how Reelmark differs from other recorders, what happens to recordings after cancelling, team plans and volume discounts for teams over ten, supported platforms, commercial use rights, data security, and compliance in generic terms. Answers are short, fictional, and consistent with the pricing cards. Accordion behaviour matches the other expandable lists, with the measured generic timings.

Migration band: heading "Bring your whole library with you", copy about pasting a link or uploading a list so recordings are re-hosted with titles, transcripts, and chapters into storage you own, a button "Import your library", and a badge "Twenty percent off Pro with a migration code" without printing a real-looking code. Final call band on ink black with white text: heading "Ready to upgrade how you communicate?", copy "All of the work around screen recordings, handled in one place. Record, polish, and share without the busywork.", buttons "Upgrade to Reelmark Pro" and "Download for free", and a closing line "The open source alternative for screen recording. Lightweight, powerful, and cross-platform — record and share in seconds."

Footer: five link columns headed "Product", "Open source", "Additional links", "Use cases", and "Tools", filled with fictionalised generic links such as blog, changelog, documentation, agents, pricing, download, community, importer, migration, free recorder, recorder for each desktop system, browser recorder, team collaboration, employee onboarding, daily standups, online classrooms, agencies, format converters, video compressor, speed controller, and trim tool. A company column carries "About", "Testimonials", "Questions", "Self-hosting", "Support", "Email support", "Trust centre", "Chat support", and "System status" with a green dot and the words "All systems normal". Bottom row: three generic compliance badges drawn as outlined shields with fictional labels, a copyright line naming only Reelmark and the current year written in words if a year is shown at all, and links for terms, privacy, and data processing. No real company name, address, or telephone number appears anywhere.

## §8A Motion Table

| # | Trigger | Element/property | From → to | Duration/delay/stagger ms | Easing | Source label |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Page load | Heading soft rise, opacity and transform | Lowered and faded → resting and visible | 800, delayed 100 | cubic-bezier(.16,1,.3,1) | Rendered, stylesheet-measured |
| 2 | Page load | Hero copy rises, opacity and transform | Lowered and faded → resting | 700, delays 80, 160, 200, 240, 280 stagger | cubic-bezier(.16,1,.3,1) | Rendered, stylesheet-measured |
| 3 | Page load | Sky wash opacity | Transparent → pale gradient visible | 1000 | cubic-bezier(.4,0,.2,1) | Rendered, stylesheet-measured |
| 4 | Page load | Cloud layer arrival, opacity and transform | Faded and offset → settled | 2200 | cubic-bezier(.4,0,.2,1) | Rendered, stylesheet-measured |
| 5 | Page load | Sun light layer fade-in opacity | Transparent → glowing | 2800, delayed 450 | cubic-bezier(.4,0,.2,1) | Rendered, stylesheet-measured |
| 6 | Ambient loop | Eight clouds drifting sideways | One side of the sky → the other, looping | 175000, 185000, 210000, 220000, 230000, 250000, 280000, 300000; negative delays minus 30000 to minus 210000 | linear | Rendered, stylesheet-measured |
| 7 | Ambient loop | Mist band opacity and drift | Thin → thick and back, alternating | 44000, infinite alternate | ease-in-out | Rendered, stylesheet-measured |
| 8 | Ambient loop | Sun disc scale and glow | Resting → gently larger and back | 9000, infinite alternate | ease-in-out | Rendered, stylesheet-measured |
| 9 | Ambient loop | Far light rays breathing and swaying | Resting → expanded and rotated slightly, alternating | 10000 breathe, 16000 sway, infinite alternate | ease-in-out | Rendered, stylesheet-measured |
| 10 | Ambient loop | Near light rays breathing and swaying | Resting → expanded and rotated slightly, alternating | 13000 breathe delayed minus 6000, 21000 sway delayed minus 4000, infinite alternate | ease-in-out | Rendered, stylesheet-measured |
| 11 | Typed hint appears | Nudge panel opacity and transform | Hidden and offset → visible and resting | 260 opacity, 340 transform | ease for opacity, cubic-bezier(.18,.9,.22,1) for transform | Rendered, stylesheet-measured |
| 12 | Typed hint completes | Nudge chip opacity | Transparent → visible | 170 | ease | Rendered, stylesheet-measured |
| 13 | Ambient loop | Floating hint bobbing transform | Resting → lifted and back | 3200, delayed 360, infinite | ease-in-out | Rendered, stylesheet-measured |
| 14 | Ambient loop | Typing caret opacity blink | Visible → hidden, stepping | 1000, infinite | steps(1, end) | Rendered, stylesheet-measured |
| 15 | Heading word swap | Rotating word slot width | Narrow word width → wide word width | 560; colour change 1 and not motion | cubic-bezier(.22,.9,.24,1) for width, linear for colour | Stylesheet-measured |
| 16 | Demonstration loop | Pointer glyph drift transform | Start point → wandering path, looping | 5000, infinite | ease-in-out | Rendered, stylesheet-measured |
| 17 | Demonstration loop | Microphone meter scale | Low → high and back | 1600, infinite | ease-in-out | Rendered |
| 18 | Demonstration state | Link-copied chip and panel pop-in, scale and opacity | Small and faded → full size | 520 | cubic-bezier(.34,1.56,.64,1) family, recorded as pop-in | Rendered, stylesheet-measured |
| 19 | Demonstration state | Small fade-in labels, opacity | Transparent → visible | 400 | ease-out family | Rendered, stylesheet-measured |
| 20 | Ambient loop | Live dot ping, scale and opacity | Tight ring → expanding faded ring | 1000, infinite | cubic-bezier(0,0,.2,1) | Rendered, stylesheet-measured |
| 21 | Ambient loop | Recording dot pulse, opacity | Full → dim and back | 2000, infinite | cubic-bezier(.4,0,.6,1) | Rendered, stylesheet-measured |
| 22 | Subtitle line appears | Subtitle chip rise and fade | Lowered and faded → resting | 200 and 300 variants, wiggle variant 400 | ease-out | Stylesheet-measured |
| 23 | Navigation hover | Sliding pill highlight width and transform | Under previous item → under hovered item | 500 | cubic-bezier(.34,1.4,.5,1) | Rendered, stylesheet-measured |
| 24 | Header scroll state | Floating header bar transform | Raised → docked with shadow | 560 | cubic-bezier(.22,1,.36,1) | Rendered |
| 25 | Scroll and hover states | Panel opacity fades | Transparent → visible | 500 | cubic-bezier(.4,0,.2,1) | Rendered, stylesheet-measured |
| 26 | Hover and focus | Buttons and links, colour and background | Resting → highlighted | 150 generic, 200 primary buttons, 300 navigation | cubic-bezier(.4,0,.2,1) | Rendered, stylesheet-measured |
| 27 | Hover on cards | Card backdrop scale and opacity | Shrunk and hidden → full and visible | 200 | cubic-bezier(.22,1,.36,1) | Rendered, stylesheet-measured |
| 28 | Pricing toggle | Sliding toggle pill width and transform | Monthly side → annual side | 500 | cubic-bezier(.34,1.4,.5,1) | Rendered pattern, toggle live-observed |
| 29 | Pricing toggle | Pro price text swap | Twelve → eight point sixteen and back | Not recorded as a separate duration | Not recorded | Live-observed script state |
| 30 | Product menu hover | Dropdown sheet open | Hidden → visible | Not recorded beyond generic fades | Not recorded | Live-observed |
| 31 | Mode tab switch | Mode detail line change | Previous mode → selected mode | Not recorded | Not recorded | Read live, not operated, not verified |
| 32 | Theme or page transition | View transition groups and icon wipe | Old view → new view | 700 group, 320 fade, 500 icon, 700 wipe | cubic-bezier(.4,0,.2,1) | Stylesheet-measured, trigger not operated |
| 33 | Download button flourish | Ink-draw underline and spark | Undrawn → drawn | 850 draw delayed 450, 220 spark, 700 underline delayed 1350 | cubic-bezier(.55,.1,.25,1) | Stylesheet-measured, element absent from homepage shell |
| 34 | Tooltip show | Tooltip slide from each side | Offset and faded → resting | 200 | ease-out | Stylesheet-measured, element absent |
| 35 | Loading state | Spinner rotation | Start → full turn, looping | 800 to 1000 variants, infinite | linear | Stylesheet-measured, loading only |

Rendered recording logged seventy-six animation events on this page, including the heading rise, staggered hero rises, sky layers, cloud drift with negative delays, nudge, pop-in chips, ping and pulse dots, pointer drift, microphone meter, navigation pill, and header transform, with a phone-width check showing a thirty-four pixel main heading and no horizontal overflow. Where rendered output reported a plain linear timing for named animations, the stylesheet easing in the table governs, because duration and delay came from the rendered events while easing curves come from the measured styles. Reduced-motion coverage is strong and measured: the whole sky system, rises, caret, nudge, slot, player, skeletons, and ink-draw are disabled under that preference, and the build must match.

## Responsive

Measured breakpoints are four hundred eighty, six hundred forty, seven hundred sixty-eight, one thousand twenty-four, one thousand two hundred eighty, and one thousand five hundred thirty-six pixels, with dark-scheme and reduced-motion variants also present in the styles. Below one thousand twenty-four pixels, feature grids drop to two columns, the demonstration window stacks its share panel under the centre panel, and the header centre navigation collapses into a menu button. Below six hundred forty pixels, grids become one column, pricing cards stack with the Pro card first or clearly marked, the email field and button stack full width, mode tabs remain three across with smaller labels, and the sky keeps drifting but with fewer visible clouds so copy stays readable. The main heading fluid size reaches thirty-four pixels at phone width with no horizontal overflow, confirmed by the rendered phone check. Hover-only pill sliding and card backdrops must not hide content on touch devices; menus and tabs work by tap with the same states. Test at three hundred ninety by eight hundred forty-four and at a wide desktop width.

## What does not exist

- No hero video or playable media anywhere on the homepage; the only recording file name found is inside a command example, not a media asset, so build no video element.
- No real application screenshot, real logo wall, or named customer companies; the demonstration window and trust line are drawn and written generically.
- No carousel, testimonial slider, or next and previous controls.
- No sign-in form, account dashboard, checkout, payment fields, or real download files.
- No real email address, telephone number, street address, company registration, or legal operator name beyond the fictional brand.
- No named operating systems, browsers, meeting apps, cloud providers, code hosts, audit frameworks, or competitor products; all are generic or fictionalised.
- No dark-mode toggle recreation, even though view-transition and dark-scheme styles exist; that trigger was not operated.
- No live chat widget, cookie banner recreation, or toast system.
- No pricing in digits and no currency symbol or code, even in the toggle, badges, or footer.

## Build

Build a single self-contained page with semantic landmarks: floating header with disclosure navigation, main with one section per heading above in order, and footer. Draw the sky with layered gradient panels, blurred discs for sun and clouds, and keyframe animations using the exact durations, delays, and easings in the motion table; mark the whole scene decorative and pointer-transparent. Draw the demonstration window with nested boxes and labels, including the mode tabs with proper tab semantics. Implement menus, tabs, accordions, the pricing toggle with its price swap in words, the email field with a harmless confirmation message, and scroll-triggered fades with a small amount of vanilla script and an intersection observer; content must remain visible if script fails, so hidden starting states are applied only when script runs. Entrance rises use the staggered delays from the table and run once. Under reduced motion, remove sky, caret, nudge, pointer, meter, ping, and pulse animation entirely and show final states. Keep all copy fictional, all amounts in words, and check that no currency symbol or code slips in through formatting helpers.

## Verify

- Confirm exactly one main heading, the open-source recorder line, with the rotating final word slot behaving as specified.
- Confirm the section order matches this specification from header to footer, with three mode cards, three pricing cards, eight testimonials, and ten question items.
- Operate the product menu, mode tabs, pricing toggle both ways, accordions, and email field by keyboard and pointer; check focus visibility, expanded and pressed states, and the dismiss key.
- Check every motion value against the motion table, especially cloud drift durations with negative delays, the staggered hero rises, and the five hundred millisecond pill easing; confirm not-verified rows carry no invented duration in visible copy.
- Search the finished page for any currency symbol, any three-letter currency code, any real brand, platform, competitor, or person name, and any digit-formatted price; all searches must return nothing.
- Test at phone and desktop widths for horizontal overflow, header collapse, and grid stacking, and test with reduced motion enabled to confirm the sky and demonstration loop are stilled.
- Confirm no video element, no external request, and no photograph is present, and that every placeholder panel and avatar carries a clear label.
