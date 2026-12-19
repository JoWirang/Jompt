---
title: Cathodeglow Collective
sourceUrl: https://pesselev-collective.com/
siteType: Portfolio
author: agot
tags: retro television, portfolio, desktop metaphor, arcade, interactive
---

# Cathodeglow Collective

## Role

You are a front-end developer and interaction designer rebuilding a playful retro-television portfolio as a single-page interactive experience. Recreate the layout, visual character, panel behaviour, games, and measured motion described below, while using only the fictional person, projects, campaigns, contact details, and copy supplied in this specification.

## Goal

Build one fixed, non-scrolling viewport containing a stack of seven clickable vintage televisions, a wall telephone, a television remote, an award tab, and help controls. Every substantial piece of portfolio content lives inside an overlay, window, or panel opened from those objects. The result should feel like a small invented operating system wrapped inside a living-room television wall: warm, tactile, slightly theatrical, and immediately explorable without a conventional navigation bar, hero button row, scrolling article, or footer.

## Rules

- Use only fictional names, organisations, products, places, statistics, songs, and contact details from this specification.
- Render every photograph, animation still, magazine cover, resume page, postcard, and artwork as a clearly labelled placeholder box with a descriptive caption inside it. Do not fetch stock imagery and do not imitate a real person.
- Keep the homepage to one viewport. The page itself must not scroll; long panel content scrolls inside its own panel.
- Preserve the empty top-level heading described in the specification. Visible headlines belong to television screens and opened panels.
- Do not add a shop, cart, checkout, booking calendar, newsletter form, cookie banner, conventional footer, or social feed.
- Contact actions must use the fictional addresses in this specification, for example hello@cathodeglow.example in a mail link, and must never submit data to a real service.
- Motion values labelled as measured or rendered must be reproduced exactly. Movements labelled not recorded must not be given invented durations in the finished experience; use an instant state change or the nearest measured panel transition only where this specification explicitly says so.
- Every clickable television, icon, game control, and window control needs a visible keyboard focus state, an accessible name, and Escape-to-close behaviour where a panel or game is open.
- Respect reduced-motion preferences even though the captured stylesheet contained no reduced-motion rule: panel entrances become instant, decorative pulsing stops, and game motion remains user-controlled.

# Replica Specification

## §1 Palette and type

Use a warm dark-room palette built around near-black brown `#0A0604`, deep umber `#2A1A08`, walnut `#5A3A18`, antique gold `#C8A96E`, amber `#C87800`, cream `#FFFBF2`, parchment `#F5ECD9`, muted taupe `#9A8060`, signal green `#44FF88`, arcade pink `#FF4488`, warning red `#C0392B`, and television grey `#7F8C8D`. Silver television casing uses layered greys around `#CFD1CB`, `#D5D6CF`, `#AEB0A8`, and `#8F9188`. The gold set is the visual anchor: dark bronze casing, a glowing amber screen, cream lettering, and a soft halo. The orange, red, grey, brown, and beige sets each need a distinct casing colour so the stack reads as a collected set rather than seven copies.

Typography pairs a rounded humanist sans for interface copy, in the spirit of Manrope, with a monospace face in the spirit of IBM Plex Mono for operating-system labels, counters, fax text, arcade scores, and telephone prompts. Television screen headlines are uppercase, tightly tracked, and centred. Panel headings can be large and editorial, but window chrome, menu labels, and status text stay small and monospaced. Body copy inside panels is 16 to 18 pixels with a line height near 1.55. Small labels are 11 to 13 pixels, uppercase, with letter spacing between 0.08em and 0.16em. The empty homepage heading must not create visible space.

Corners are mostly modest: television casings use 18 to 28 pixel radii, screens use 14 to 22 pixel radii with an inner shadow to suggest curved glass, windows use 10 to 14 pixel radii, and pills or round help buttons use fully rounded corners. Shadows are deep and warm rather than blue-grey: a large soft shadow under the whole stack, smaller contact shadows where sets overlap, and an inset vignette on every screen.

## §2 Fixed stage and introduction overlay

The stage fills the viewport with a dark warm background and a subtle room-like gradient, darkest at the edges and faintly amber behind the television stack. There is no page scroll at desktop size. A single empty heading element sits in the document for structural fidelity and renders no text.

On first load, and again after every reload, show a centred introduction dialog over a dimmed stage. Completion is not remembered between reloads. The dialog has four progress dots, although only three screens were reached during observation, so build three reachable screens and keep the fourth dot as a visual quirk rather than inventing a fourth lesson. Screen one welcomes the visitor to the collective and asks them to press Next. Screen two explains that every television becomes clickable once powered on and lists the colour code: silver for Now, gold for the desktop, orange for Campaigns, red for Resume, grey for Arcade, brown for Influences, and beige for Contact. Screen three points to the wall telephone and invites the visitor to pick it up. The final button reads Start Exploring and closes the dialog. A round question-mark button at the lower right and a separate How to use this site button reopen the introduction at screen one. The introduction entrance timing was not recorded; do not claim a measured duration for it.

## §3 Television stack

Arrange seven vintage televisions as an overlapping sculptural stack occupying the centre and left of the stage. A small silver set sits at the top and carries the screen text Looking for a Job when powered. The large gold set dominates the centre and displays Welcome, To CathodeOS, and a play-triangle prompt reading Click to Enter. Orange and red sets sit to the right of the gold set. Grey, brown, and beige sets form the lower row. Each set has chunky casing, a slightly convex screen, speaker grille or control knobs, and a small label identifying its destination. In the powered-off state the screens show still static-noise placeholder panels; that static does not animate. Hovering the silver and gold sets produced no visible tooltip or highlight during observation, so do not add a hover lift, glow, or label reveal to the televisions themselves. The cursor may change to a pointer, and keyboard focus may show an outline, because those are accessibility affordances rather than observed decoration.

Clicking a television opens its destination panel. Silver opens Now. Gold opens the CathodeOS desktop. Orange opens Campaigns. Red opens the fax resume. Grey opens Arcade. Brown opens an Influences panel styled like a postcard rack. Beige opens the answering machine. Back and Close controls work in every panel, and closing returns focus to the television that opened it.

## §4 Remote, wall telephone, and edge controls

Place a black wall telephone on the right side of the stage with a pink tag reading Pick up. Clicking it opens the telephone board described later. Near the lower right, place a black remote control labelled TV Remote with Off and On states, channel and volume markings, and a Turn on or Turn off action. Turning the remote on powers every television and replaces static with labelled animated-content placeholder panels. Turning it off returns every screen to still static. The remote does not change channels in any observed way, so channel and volume markings are decorative unless they are needed for keyboard parity.

A teal award tab clings to the right edge and reads W. Nominee in stacked form. It is a decorative outbound-style tab in this replica; point it to https://awards.cathodeglow.example as a fictional destination and open it only as a normal link. The round question-mark button and How to use this site button remain visible above the stage furniture.

## §5 Now panel

The silver television opens a panel whose own heading is Now. Its opening line is an uppercase kicker, What I am up to right now, followed by a short statement about Wren Calloway, a fictional creative strategist who turns odd corners of the internet into ideas brands want to borrow. A Working on section introduces Loombyte, a fictional assistant-guided website builder. An Inside section, marked In Progress, introduces Lantern Index, an invitation-only fictional fashion-intelligence platform for stylists. Keep the tone confident and compact. The panel content scrolls internally when it exceeds the available height; the stage behind it stays fixed.

## §6 CathodeOS desktop

The gold television opens a full-stage desktop called CathodeOS. A menu bar across the top reads CathodeOS, Menu, View, and Help on the left, with a live clock and a Power Off control on the right. The clock updates every second and shows hours, minutes, and seconds in the morning or afternoon format. Power Off returns to the television stage, and Escape does the same. Desktop icons are labelled About note, Resume app, Writing collection, Web Design collection, Contact message, and Settings. A Camera Roll entry sits at the upper right. A dock along the bottom contains Guide, Hangman, and Settings. Windows open above the desktop, can be dragged by their title bars, and contain their own heading where specified below. Dragging behaviour was described in the guide; its exact physics, inertia, and bounds were not recorded, so use direct pointer tracking with no invented spring.

The About window heading is the fictional name written as one word, WrenCalloway. Its copy introduces Wren as a creative strategist, writer, and designer based in the fictional harbour city of Port Sable, building brands, campaigns, and digital experiences people remember. A Currently line lists Founder of Loombyte and Co-founder of Bramblewire Studio. Links read Professional profile and Get in touch; the mail link uses hello@cathodeglow.example inside the sentence so the address is clearly fictional.

The Resume window uses a second-level heading, Resume, and one sentence promising a quick look at past work, built work, and next steps. An Open full document button opens a labelled placeholder document panel rather than a real downloadable resume. Do not invent employment history beyond the fictional roles already named.

The Writing window heading is Writing Portfolio. Its introduction says writing is where Wren started and remains the favourite part of the work. Two fictional entries follow: The Lantern Report, about an unlikely coalition of investment firms challenging a tobacco company, and The Art of the Fight, about lessons famous boxers offer business leaders. Each entry is a card with a labelled placeholder image area and a fictional outbound link such as https://writing.cathodeglow.example in the link target.

The Web Design window heading is Web Design Projects. One card presents Loombyte as an assistant-guided website builder, marked In Development, with a fictional technology list. A second card presents Cathodeglow itself as this portfolio. Opening Loombyte shows a detail window headed Loombyte, an assistant-guided website builder, with tags for in development, artificial intelligence, web builder, and design tool. Its copy invites a visitor to describe a site as they would to a friend and watch it take shape in real time. The outbound address is https://loombyte.cathodeglow.example as a fictional destination.

The Contact window heading is Open Channel. It invites interesting projects, collaborations, and conversations. Show Email, Professional profile, and Phone rows. The email row uses wren@cathodeglow.example as its fictional address, the profile row uses a fictional profile address, and the phone row shows the clearly fictional number 555 010 0142. Do not wire the phone row to a real call.

Settings offers Light and Dark theme choices and wallpaper choices named Cream Default, Alpacas, Cats, Monkeys, and Sheep. Each wallpaper is a labelled placeholder pattern panel, not a photograph. A note says settings reset when the operating system closes, and the implementation must honour that reset. The dark theme appearance was not separately verified during observation, so keep it as a simple inversion of the desktop surface and window chrome rather than a separately art-directed mode.

Camera Roll opens a photo-magazine window with second-level headings Camera Roll and Cathodeglow Quarterly. The cover block reads Volume 01, Spring 2026, Issue Number 01, and a cover price written in words as zero dollars. Three features are listed: Do You Want a Coffee, photographed at the fictional Port Sable Public Library; High Altitude, photographed at the fictional Mount Alder; and Portraits After Hours. Every photograph is a labelled placeholder box. Do not reproduce a real magazine cover or a real person.

Hangman opens a window headed Hangman with a Wrong counter starting at zero of six, seven blanks, the hint you are in it, letter buttons from A to Z, and a New Word button. Guessing a correct letter reveals every matching blank; guessing S in the observed pattern revealed the first and last positions while the wrong count stayed at zero. Keep the word list fictional and family-friendly. Letter reveal timing was not recorded.

The Guide window heading is Portfolio Guide. It welcomes the visitor to CathodeOS version 01 and lists four instructions: Escape or Power Off leaves, windows can be dragged, Camera Roll is at the upper right, and other televisions open different things.

## §7 Campaigns panel

The orange television opens a panel headed Campaigns I Love. A kicker reads The Orange Channel, followed by copy explaining that three campaigns keep drawing Wren back because they were brave rather than merely large. Three fictional cards follow: a language-app mascot stunt called The Death of Pico from 2025, a chocolate-bar tracker stunt called The Stolen Crumb Tracker from 2025, and a sparkling-water stunt called Mondays Light from 2024. Card artwork is labelled placeholder boxes.

Opening The Death of Pico shows a case panel with that heading, fictional statistics written without currency symbols, and a note that traditional advertising spend was zero dollars. A Why it worked section has four numbered points beginning with the setup, the audience reaction, the timing, and the follow-through. A My Take section ends with the thought that the campaign sold a feeling rather than a language lesson. The other two cases may use the same template with short fictional summaries; their detailed original content was not opened during observation, so do not present invented detail as captured fact.

## §8 Fax resume panel

The red television opens a fax-machine panel with a second-level heading, Fax Machine. It first shows Receiving fax, please wait, with a progress bar. It then shows Transmission complete and Resume received. The received page appears as a narrow striped placeholder strip rather than readable resume text. An Open full button opens the same labelled placeholder document used by the Resume window. Progress duration, stripe animation, and completion timing were not recorded; if a progress animation is needed for usability, keep it short, label it as an implementation choice in code comments, and make it instant under reduced motion. Do not fabricate a full curriculum vitae.

## §9 Arcade panel

The grey television opens a panel headed Arcade with the kicker Insert Coin and copy saying the arcade is open and inviting the visitor to pick a game. Offer Snake, Pong, and Doodle Pad, plus an Escape to Exit note. Snake opens a grid game with Score, High, and Playing status in monospace type; the snake is green, the food is pink, and arrow keys or on-screen controls move it. Pong and Doodle Pad were listed but not opened during observation, so build them as simple functional placeholders: a two-paddle ball game and a drawing canvas with clear and colour controls. Their exact original rules, speeds, and scoring were not recorded. Game frame timing is implementation behaviour, not captured motion, and must pause when the panel closes.

## §10 Influences postcard rack

The brown television opens an Influences panel styled as a postcard rack for Bramblewire Studio, a fictional studio whose tagline promises digital experiences designed to be explored, enjoyed, and remembered. A small navigation row reads Projects, About, Services, Contact, and Client login, but those items stay inside the panel as inert or placeholder destinations. The rack shows Side 1 of 3 with four labelled postcard placeholders for fictional clients in invented places. A forward control advances to Side 2 of 3 and reveals postcard backs, one reading Where your site could be. A back control returns. Carousel transition timing was not recorded. Client login must not collect credentials; if activated, show a short fictional notice that the demo has no accounts.

## §11 Answering machine and telephone board

The beige television opens an answering-machine panel with a second-level heading, Cathode-Matic 3000. Its greeting says the visitor has reached Wren and may leave a message after the beep or press a number. Four numbered options follow. Option one, Email, shows wren@cathodeglow.example as the fastest route. Option two, Professional profile, shows a fictional profile address. Option three, Phone, shows 555 010 0142 and says call or text anytime, without wiring a real call. Option four, Message, reveals a form with Name, Email, and Message fields and a Send button. The form was viewed but never submitted during observation; in this replica it validates locally and shows a fictional received state without sending anything.

The wall telephone opens a corkboard panel. It contains a Text me note with the fictional name and number, a wax-seal message placeholder, a contact card marked Established 2004 with the fictional email and profile address, and a pink music player labelled Click my player. Opening the player shows a fifteen-track fictional playlist with invented song titles and invented performers, numbered from 01 to 15. Do not play audio and do not list real recordings. The first click on the player appeared to do nothing until a message overlay was closed, so keep the board layers simple: the message placeholder can be dismissed, after which the player opens reliably.

## §8A Motion Table

Trust order for every row is rendered capture first, then measured stylesheet values, then script literals, then live impression. The rendered capture for this site recorded zero animation events while loading and scrolling, sampled 853 frames, kept scroll position at zero throughout, and found the heading and buttons at stable opacity with no transform in the sampled frames. That confirms the powered-off stage is still and the page does not scroll. It does not prove panels lack transitions, because the capture did not click through every television.

| Movement | Trigger | Element and property | From to values | Duration, delay, stagger | Easing | Scroll behaviour | Source |
|---|---|---|---|---|---|---|---|
| Panel or window open | Click a television, desktop icon, or dock item | Panel opacity and transform through the enter keyframes | Hidden state to fully visible resting state; exact keyframe offsets not recorded | 150 milliseconds, no delay, no stagger | cubic-bezier(0.4, 0, 0.2, 1) | Stage stays fixed; panel content may scroll internally | CSS measured, movement observed live |
| Panel or window close | Back, Close, Escape, or Power Off | Panel opacity and transform through the exit keyframes | Visible resting state to hidden state; exact keyframe offsets not recorded | 150 milliseconds, no delay, no stagger | cubic-bezier(0.4, 0, 0.2, 1) | Stage stays fixed | CSS measured, movement observed live |
| Powered-off stage stillness | Load, wait, attempt to scroll | Whole stage, heading, and buttons | Opacity stays at 1 and transform stays none in sampled frames | No animation event during the capture window | Not applicable | Scroll position remains 0 | CDP rendered |
| Television power on and off | Remote Turn on or Turn off | Screen content swap from static placeholder to animated-content placeholder and back | Still static to content placeholder; reverse on power off | Not recorded | Not recorded | No page scroll | Live |
| Introduction steps | Next, Start Exploring, help button | Dialog screen content and progress dots | Screen one to two to three to closed; help reopens at screen one | Not recorded | Not recorded | No page scroll | Live |
| Hover on silver and gold televisions | Pointer hover | Television casing and screen | No visible change | Not recorded | Not recorded | No page scroll | Live |
| Desktop clock | Time passing while desktop is open | Menu-bar clock text | Second value advances once per second | 1000 millisecond update interval as a functional clock, not a visual transition | Not applicable | No page scroll | Live |
| Window dragging | Pointer drag on a window title bar | Window position | Follows the pointer; bounds and inertia not recorded | Not recorded | Not recorded | No page scroll | Live guide text |
| Accordion open and close | No accordion exists in the observed experience | Accordion height keyframes exist in the stylesheet only | Closed to open and reverse in the unused keyframes | 200 milliseconds each, no delay | ease-out | Not applicable | CSS measured, not observed, do not build an accordion for this |
| Pulsing element | No pulsing element was observed on the still stage | Opacity pulse keyframes exist in the stylesheet only | Opacity cycle defined but not seen running | 2000 milliseconds, infinite, if ever used | cubic-bezier(0.4, 0, 0.6, 1) | No page scroll | CSS measured, not observed |
| Generic colour, opacity, transform, and size transitions | Unmapped interactive states | Utility transition properties in the stylesheet | State values depend on the element | 150 milliseconds baseline, with 200, 300, 500, and 1000 millisecond duration modifiers present | cubic-bezier(0.4, 0, 0.2, 1) for the main utilities | No page scroll | CSS measured, specific movement not observed |
| Fax progress | Open the red television | Progress bar fill and status text | Receiving to transmission complete | Not recorded | Not recorded | Panel only | Live |
| Postcard rack advance | Forward or back control | Rack side indicator and card faces | Side 1 of 3 to Side 2 of 3, fronts to backs | Not recorded | Not recorded | Panel only | Live |
| Snake movement | Arrow keys or on-screen controls while playing | Snake segments and food on a grid | Cell to adjacent cell; eating food grows the snake and raises the score | Not recorded | Not recorded | Panel only | Live |

Script inspection found no mapped duration, easing array, stagger, stiffness, damping, or spring value for the portfolio interactions. Library-like toast defaults inside the bundle were not connected to any observed movement and must not be presented as portfolio motion. A free implementation route is plain CSS transitions for the 150 millisecond panel enter and exit, plus vanilla pointer events for dragging and games. If a component library is preferred, use its dialog primitives only for focus management and keep the measured timing values unchanged. Under reduced motion, panel enter and exit become instant, the unused pulse stays off, fax progress jumps to complete, and games still move only in response to player input.

## Responsive

The captured mobile pass reported an inner width of 720 pixels, no horizontal overflow, a heading size of 48 pixels, and a body height of 844 pixels, so treat that pass as a narrow-stage check rather than a true small-phone layout proof. Stylesheet breakpoints were present at 640, 768, 1024, and 1280 pixels. Below 1024 pixels, shrink the television stack as one composed group, move the wall telephone to a smaller position at the right edge, and keep the remote reachable without covering the gold set. Below 768 pixels, allow the stage furniture to scale down further, enlarge tap targets to at least 44 pixels, and make panels nearly full-screen with internal scrolling. Below 640 pixels, stack the answering-machine options and contact rows in one column, keep the desktop icons in a compact grid, and let windows occupy the full desktop area. Never introduce page scrolling to solve a small viewport; scale the stage and scroll inside panels instead.

## What does not exist

There is no footer, copyright line, postal address, booking link, shop, cart, checkout, price list, cookie banner, conventional top navigation, scrolling article, comment system, account system, or second social network in the observed experience. There is no visible homepage headline and no text inside the homepage heading. There is no accordion or tab set; windows and panels do that work. The resume document contents, two campaign case details, Pong, Doodle Pad, menu-bar dropdown contents, wallpaper artwork, and a possible fourth introduction screen were not verified, so this specification replaces them with labelled placeholders or simple fictional equivalents and does not claim them as captured detail. No audio was played, no form was submitted, and no real call, message, or login was attempted.

## Build

Build a single-page application or a static page with small interactive modules for the introduction, television stack, remote power state, panels, desktop windows, answering machine, telephone board, and games. Keep state explicit: introduction step, powered state, active panel, active desktop window, theme, wallpaper, answering-machine option, postcard side, and game state. Reset introduction and power state on reload. Reset desktop settings when the desktop closes. Use semantic buttons for televisions and icons, dialog semantics for panels, labelled form fields, and visible focus rings in signal green or cream. Placeholder boxes need dashed or inset borders, a centred caption, and enough contrast to read as intentional artwork substitutes. The live clock must clean up its timer when the desktop closes. Games must pause or unmount when their panel closes so keyboard input never leaks into the stage.

## Verify

Verify that the page does not scroll at desktop size, that reload replays the introduction with televisions off, that the remote powers all seven sets on and off, and that each television opens the correct panel. Check that panel open and close use 150 milliseconds with cubic-bezier(0.4, 0, 0.2, 1), that hover adds no television lift or tooltip, that Escape closes panels and games, and that focus returns to the invoking control. Confirm the empty homepage heading, the absence of a footer and cookie banner, the fictional contact details, the zero-dollar wording, and the labelled placeholder treatment for every image-like area. Test keyboard-only completion of the introduction, desktop icons, answering-machine options, Hangman letters, and Snake controls. Finally, enable reduced motion and confirm that panels appear instantly, no decorative pulse runs, and the experience remains fully usable.
