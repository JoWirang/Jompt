---
title: Nori Vale Terminal Portfolio
sourceUrl: https://zui.ooo/
siteType: Portfolio
author: tole
tags: terminal, portfolio, monospace, dark, case-studies
---

# Nori Vale Terminal Portfolio

## Role

You are a senior front-end engineer and interaction designer rebuilding a single-page, terminal-styled personal portfolio for a fictional product designer named Nori Vale. The whole experience pretends to be a small operating system running in the browser: a boot screen, a system header, pages that open like files printed to a terminal, a command bar at the bottom, a module selector, and nine long case studies that live inside the same document rather than on separate routes. Your job is to reproduce that fiction faithfully — the density, the monospace voice, the hairline borders, the tiny type, the scanline-and-vignette atmosphere, and the feeling that every screen is output from a command the visitor just ran — while writing every word, name, project, metric, and address as invented material for Nori Vale.

Treat the page as an application shell, not a scrolling marketing page. The outer document does not scroll; an inner output region scrolls. Navigation swaps which "page" is active inside that region. A visitor should be able to move from home to a work index, into any case study, back to the index, across to about, contact, and a resume, using clicks, arrow keys plus Enter, or typed commands, without the chrome around the output ever changing its identity.

## Goal

Build one self-contained page that contains: a brief boot sequence; a persistent system header; a home screen with an ASCII-art wordmark, a one-line thesis, and featured project cards; a work index grouped into three families with a name / description / role / awards table; nine fictional case-study screens that share one template (file header, metadata grid, problem–approach–outcome summary, narrative sections, an interactive-prototype placeholder, a design-system section, and recognition / what-I-built closers); an about screen; a contact screen; a resume screen; a command input with a response line; a bottom module selector; an image lightbox with zoom controls; and a small draggable pixel-skater easter egg that can be summoned from the header or a keyboard shortcut.

The finished build should read, at a glance, as a dark green-black terminal with pale grey-green text, one bright green accent, and almost no decoration that is not text, a rule line, or a labelled placeholder box. Inside individual case studies, the palette may open up — a lime-on-court-green coaching app, a paper-and-serif vocabulary app, an indigo chat product, a blue identity browser, a riso-ink drawing instrument — but those worlds are always framed as specimens inside the terminal, introduced by a command prompt line, never allowed to take over the shell.

## Rules

- Fictionalise everything. The designer is Nori Vale. Projects, employers, schools, awards, metrics, handles, and addresses are invented. Contact details use `.example` addresses only, for example `hello@nori-vale.example` and `https://nori-vale.example/work`. Never use a real person's name, a real product name, or a real domain anywhere in the build.
- The shell is monospace throughout: a clean grotesque-flavoured mono for almost everything, with a typewriter-flavoured mono as fallback. Case-study specimens may introduce a geometric humanist sans for app UI, a light-weight humanist sans for big numbers, a book serif for vocabulary cards, and a casual handwriting face for one wordmark — described by character only, chosen from freely available equivalents.
- Type is small and dense. Body text sits around 14px with roughly 1.6 line height in the shell, and most labels, table cells, and metadata run between 8px and 13px. Hierarchy comes from case, spacing, rules, and colour dimming, not from large display type — the only truly large elements are the ASCII wordmark and the numbers inside app specimens.
- Colour in the shell is restrained: near-black green background, a slightly lifted panel tone, pale grey-green primary text, a muted sage for secondary text, one bright green accent for prompts, links, active states, and status, and a dark hairline border colour. A signal lime appears inside one case study's app specimen. No other shell colours; warning and error states are expressed with dimmed text and wording, not with new hues.
- Every screen is introduced as terminal output: a `$` prompt followed by a command such as `whoami`, `ls ./featured`, `ls -la /work/`, or `cat COURT_SENSE.imu`, set in the accent or in dimmed text with the command itself brighter. Keep that ritual on every page transition.
- Media is represented by clearly labelled placeholder boxes: a bordered rectangle with a centred caption naming what belongs there, such as `[Placeholder: phone prototype — pairing flow]`, `[Placeholder: launch film still]`, or `[Placeholder: hardware render, three colourways]`. Do not hotlink imagery, do not invent image URLs, and do not leave empty grey boxes without labels.
- No cookie banner, consent dialog, newsletter popup, chat widget, or marketing overlay of any kind. The only overlays are the image lightbox and the command response line.
- Motion is quick, functional, and mostly opacity or colour. Page changes fade in fast; hovers recolour borders and text; a few status dots pulse slowly; prototype specimens may breathe or pulse at their own tempo. Nothing slides in from off-screen, nothing parallaxes, and there is no scroll-triggered reveal choreography in the shell. Honour reduced-motion preferences by removing pulses and fades while keeping every state change legible.
- The command bar must actually work for a small vocabulary of commands (home, work, about, contact, resume, help, clear, and each project file name), and unknown input must produce a polite terminal-style error line rather than silence. Arrow keys plus Enter in the module selector must work, and every clickable row must also be reachable and operable by keyboard with a visible focus outline in the accent colour.
- Keep the scanline texture and vignette subtle and non-interactive: they sit above the background, below nothing that needs reading at small sizes, and never intercept pointer events. Text contrast must remain readable at 11px.
- Responsive behaviour is a compression, not a redesign: the same terminal, narrower, with tables collapsing into stacked rows, featured cards stacking, and the bottom selector becoming a horizontally scrollable strip. Nothing essential may be hidden on mobile.

# Replica Specification

## §1 Palette and type

Shell palette, measured values only:

- Background, near-black green: `#0f1210`
- Panel / surface, lifted green-black: `#161a15`
- Primary text, pale grey-green: `#d4d8d0`
- Secondary text, muted sage: `#8a9088`
- Accent, bright terminal green: `#4ade80`
- Hairline border, dark moss grey: `#2a2e28`
- Specimen signal lime, used only inside the coaching-app case study: `#dfff57`

That is the complete measured set for this build. Everything else is derived by opacity: dimmed text is primary text at reduced opacity or the sage tone; card surfaces inside specimens are pale text at roughly six percent over their local background; coach-card surfaces are lime at roughly ten percent with a stronger lime border. Other case-study worlds are described in words rather than new hex values: the vocabulary app is warm paper with ink text, rose and sage decision colours, and brush-stroke underlines; the trading-chat specimen is deep indigo-violet with soft lavender text, a green for gains and a muted coral for losses; the identity-browser specimen is clean blue on near-white with neutral greys; the drawing instrument is flat matte panels with four riso inks — blue, yellow, orange, pink — that multiply where they overlap; the kiln archive is bone, ink, mustard, and terracotta floating over a field of glaze colours. Keep those worlds inside their specimen frames.

Typography by character:

- Shell voice: a modern mono with slightly grotesque letterforms, weights from light to semibold, used for the header, prompts, tables, body copy, and the command bar. Fallback is a classic typewriter mono.
- Specimen app sans: a geometric-humanist sans in five weights, big numbers set light so scale carries hierarchy and weight is reserved for micro-labels and buttons.
- Specimen product sans: a rounded-geometric sans for the chat product's titles, widgets, and labels, with wide-tracked uppercase micro-labels.
- Specimen book serif: an old-style serif with italic, giving single vocabulary words the most room on paper cards.
- Specimen handwriting: a casual marker hand for one wordmark and short annotations only.
- Specimen neutral sans: a plain humanist sans, including an extra-light weight for tiny labels, inside the identity-browser design system.

Sizes: shell base 14px / 1.6. Metadata labels, table headers, and captions cluster at 8–11px, often uppercase with letter-spacing. Table body and narrative copy run 11–13px. Section commands and project titles in case studies step up modestly, and specimen hero numbers may reach the high twenties of pixels and beyond inside phone frames. Do not introduce a display headline scale in the shell; the ASCII wordmark is the headline.

Layout constants: the app fills the viewport height with overflow hidden on the document; the header is a fixed-height strip; the output region scrolls internally; the command bar and module selector are pinned at the bottom. Content inside the output region is left-aligned in a comfortable measure with generous left padding, like terminal output, rather than centred in a marketing column. Borders are 1px hairlines everywhere; corner radius is essentially zero in the shell and generous (around 20px cards, pill-shaped controls) only inside app specimens.

## §2 Boot screen and system header

On load, show a boot page first: a short sequence of system lines in mono — system name, version, status code, node, location, focus, contact — arranged as a labelled manifest with dotted or spaced alignment, for example:

```text
SYS.NAME  :  NORI_OS v1.0.0
STATUS    :  200
SYS.NODE  :  nori-vale.example
LOCATION  :  PNW -- NYC
FOCUS     :  Agentic UX -- AI Interface -- Data Viz
CONTACT   :  hello@nori-vale.example
```

The system name in the header is a button; activating it summons or dismisses the pixel skater described later, and it underlines on hover with an offset. After a brief moment the boot page is replaced by the home page with a fast fade. The boot must never trap the visitor: any click, key press, or the natural end of the sequence moves to home, and the header, command bar, and selector are present throughout so the fiction is continuous.

The persistent header sits above the output region: left side carries the system-name button and status readouts; right side carries a contact link. Keep it one line tall on desktop, hairline-separated from the output below. The whole viewport carries two atmosphere layers: fine horizontal scanlines at very low opacity, and a radial vignette darkening the corners. Both are fixed, pointer-transparent, and subtle enough that 11px text stays crisp.

## §3 Home — whoami and featured work

The home page opens with the ASCII-art wordmark: the designer's initials or short name rendered in blocky ASCII letterforms, several lines tall, in primary text, inside a preformatted block that scales down on narrow screens rather than wrapping. Beneath it, a prompt line `$ whoami`, then the thesis as the largest prose on the page, in the spirit of: "What does an interface feel like when the AI is the actor?" Follow with a compact biography paragraph: a product designer who builds what they design, several years as a startup co-founder shipping consumer apps and agentic interfaces, plus instruments that play a drawing, the weather, and a fired pot. Close the intro with one line of credentials — a statistics degree and a data-visualisation masters, both from fictional institutions — in dimmed text.

Next, a second prompt: `$ ls ./featured`, with a note that more projects live in the work index, linking the path text. Below it, a grid of featured cards, two columns on desktop. Each card is a hairline-bordered rectangle containing a file-style project name with an extension that hints at its medium — for example `AGENT_LEDGER.app`, `PROMPT_FUNDS.plt`, `WORD_KEEPER.mcp`, `COURT_SENSE.imu` — a one-sentence description in secondary text, and nothing else: no thumbnail, no button chrome. The whole card is the link. On hover, the card border recolours to the accent and the file name brightens; that recolour is the entire hover effect. A fifth, quieter line under the grid names three further projects and points to the work index, so the home page promises depth without listing everything.

Featured descriptions should each carry the project's hook in one breath: an agent that manages positions while chat carries intent and widgets carry state; funds run by an agent rather than a manager, with a fictional assets figure for its first month; saving words from a chat assistant and reviewing them as a paper card stack; a hardware-plus-app coach with a trio of fictional design awards. Invent the numbers; keep them plausible and clearly part of the fiction.

## §4 Work index — the file listing

The work page is introduced by `$ ls -la /work/` and presented as a table with column headers NAME, DESCRIPTION, ROLE, AWARDS in dimmed uppercase. Projects are grouped under three directory rows, each a dimmed path with a short gloss: `./agentic/` for interfaces where the AI is the actor, `./data/` for data you can play, and `./social/` for your profile, online and in person. Under each directory, one row per project: file-style name, one-to-two-sentence description, the designer's role, and awards or an em-dash where there are none.

Nine projects total, distributed across the groups. Agentic: a trading companion and a prompt-configured fund platform. Data: a sensor-based sports coach, a weather instrument, a kiln-collection archive with two instruments, and a draw-to-sound pad instrument. Social: an identity browser that went through three product shapes, and a tap-to-profile wristband for events. A ninth slot belongs to the vocabulary keeper, filed wherever fits the fiction best. Each row is clickable through to its case study, brightens on hover, and shows a focus outline for keyboard users. Award cells list short fictional honours stacked on separate lines. On narrow screens the table becomes stacked blocks: name first, description below, role and awards as dimmed lines, directory rows still separating the groups.

At the top of every case study, a `back /work/` link returns to this index, and the same link repeats at the foot of each case study. The index is the hub; home features are shortcuts into it.

## §5 Case-study template

All nine case studies share one skeleton, and the consistency is part of the design. Each opens with `back /work/`, the file name, a prompt line `$ cat FILE_NAME.ext`, a position counter such as `04 / 09`, and the project title in spaced capitals with a one-line subtitle. A metadata grid follows: ROLE, YEAR, PLATFORM or STACK, STATUS, and AWARDS or METRICS, label in dimmed uppercase, value in primary text, laid out in two or more columns on desktop and stacked on mobile.

Then a summary block headed TL;DR with three labelled paragraphs — PROBLEM, APPROACH, OUTCOME — each a few sentences, the labels dimmed and the text primary. This block must be genuinely informative: a reader who stops here understands what was made and why.

The body is a sequence of narrative sections, each headed by a comment-style line such as `// the design problem`, `// key design tensions`, `// design decision -- widgets + chat`, in dimmed or accent text. Prose is plain, first-person, and specific, in short paragraphs at the shell's small size. Tensions are often presented as bolded lead-ins followed by explanation. At least one section per case study is an interactive-prototype placeholder: a labelled box with a caption line beginning with a down-arrow and the word "clickable", describing what the prototype lets you do, plus placeholder phone or browser frames inside it. At least one section is a design-system specimen: colour swatches as labelled chips (described in words, or using the measured palette where it belongs), type specimens at several sizes, button states, chips, cards, and component anatomy, all inside a bordered specimen frame so the product's world is visibly contained.

Case studies close with some combination of recognition (award lines), what-I-built (an honest scope statement, including what was concept-only or never manufactured), a launch-film placeholder with play / time / mute controls drawn as text, and the returning `back /work/` link. Video placeholders show `PLAY`, `0:00 / 0:00`, and `MUTE` as mono labels over a bordered box; they do not autoplay and make no sound.

## §6 The nine projects, fictionalised

Write each of these as a full case study in the template above. Names, numbers, and outcomes are invented for Nori Vale.

1. **Agent Ledger** (`AGENT_LEDGER.app`) — an assistant that trades on your behalf. The argument: chat carries intent, in-chat widgets carry state, because pure chat buries facts in scrollback and a pure dashboard loses the agent's reasoning. Include confirm widgets, execution receipts with limit-usage bars, a journal calendar, hard daily limits shown as numbers with headroom, and a design-system specimen in indigo-violet. Outcome: built for release, then discontinued as the market moved.
2. **Prompt Funds** (`PROMPT_FUNDS.plt`) — funds run by an agent, not a manager. Strategy is described in plain language; the system extracts risk band, allocation limits, and rebalance triggers, each with a confidence score the user verifies before capital moves. Three prototype placeholders: creation flow, runtime performance with a decision log, and an onboarding animation. Invent a first-month assets figure and a yield range.
3. **Word Keeper** (`WORD_KEEPER.mcp`) — save vocabulary from a chat assistant, review it as a paper card stack on a phone. Swipes are decisions: right means known, left means still learning, undo brings the last card back. One library, several decks; an archive that searches everything. The specimen is warm paper, book serif, brush underlines, rose and sage decision colours, and a binder that gathers the stack when opened.
4. **Court Sense** (`COURT_SENSE.imu`) — a racket-sport coach split across a dampener that reads contact, a wristband that reads the body, and an app that turns both into one next drill. This is the deepest case study: a fourteen-chart data-visualisation strip with previous/next controls and a progress fill, a design system in court green with the measured signal lime, stat tiles, a floating pill tab bar, hardware light language (ready pulse, battery fill, sync sweep), and an industrial-design section about hiding sensors inside objects players already carry. The coach speaks in short second-person sentences; equipment warnings get their own voice and colour, described in words.
5. **Breeze Ring** (`BREEZE_RING.viz`) — type a city and live wind plays a ring of tuned tines: speed sets tempo, direction picks the note, fourteen regional scales mapped by coordinates. Include the signal-chain diagram as text blocks with arrows, the rotation-speed formula with worked examples, a table of scales by region, city examples with scale / root / timbre, and chord-voicing rules by climate. Placeholder for the generative shader backdrop.
6. **Kiln Archive** (`KILN_ARCHIVE.met`) — two instruments over a museum's open fired-clay collection: a hue-sorted lookbook laying out tens of thousands of glaze crops as one colour field, and a step sequencer where nine materials sound like their fired bodies struck, from dead unfired clay to ringing porcelain. Include the material table — what is struck, with what, how it sounds, how long it rings — and the note that a saved beat packs into a short shareable link.
7. **Sketch Pad** (`SKETCH_PAD.pad`) — draw a mark in one of four riso inks and its colour, height, length, speed, and jaggedness compile into a generated sound on a pad, then play the pads live into a looping beat. Geometry maps to pitch, duration, flutter, and grit; the compiled prompt line is shown on the panel. Pad art pixelates the real sketch into a coarse grid so each pad is a low-resolution portrait of its drawing.
8. **Identity Browser** (`IDENTITY_BROWSER.app`) — one thesis, three product shapes: an identity extension, a social passport, and an information browser, each pivot killing the form and keeping the thesis. Include a before/after specimen contrasting a raw explorer table with a human-readable feed, an action-icon system where shape plus colour encode meaning, and honest metrics for users and traffic.
9. **Tap Profile** (`TAP_PROFILE.nfc`) — a wristband tap that pulls up a social profile at events, with endorsements climbing a live leaderboard. The argument is physical: a badge code is a transaction, an event app is friction, a wristband is a handshake. Invent guest counts across two fictional events.

Each case study needs enough prose to feel like the real thing — several narrative sections, not a stub — but every sentence is newly written for Nori Vale. Do not reuse distinctive phrasing from any existing portfolio; paraphrase ideas at the level of structure only.

## §7 About, contact, resume

About opens with `$ cat about.md` and a short essay: the most interesting design problem right now is the one nobody has a pattern for — what an interface feels like when the AI is the actor — followed by background (statistics, data visualisation, building what they design) and a plain statement of working method: see the problem, build the thing. A recognition block follows under `$ cat recognition.txt`, listing fictional awards per project and a jury role. Contact is `$ cat contact.txt` with the `.example` email as a large-ish link and two fictional social handles. Resume is `$ cat resume.txt`: experience entries with year ranges, role titles, and dash-led accomplishment lines; education; skills grouped as design / build / AI / other; languages. All three screens keep the shell's small mono type and hairline separators between entries, and each is reachable from the selector, the command bar, and typed commands.

## §8 Command bar, module selector, skater, lightbox

Pinned at the bottom, above the selector, is the command bar: a prompt showing something like `nori@portfolio:~$`, a text input with a blinking block caret feel, and a response line that appears above it for errors, help output, or confirmations. Typing `help` lists the vocabulary; typing a page name or project file name navigates; `clear` empties the response; unknown input answers with a courteous not-found line suggesting `help`. Submitting a command echoes it into the output history feel of the page — at minimum, the destination page's own `$` command line reflects what was typed.

Below it, the module selector: a label in the spirit of `SELECT MODULE [↑↓ arrows + ENTER or click]`, then a row of module names — home, work, about, contact, resume, and the project files — with the active module in accent and neighbours dimmed, one neighbour given a "peek" treatment suggesting the strip can move. Arrow keys move the highlight, Enter opens, click opens directly. On mobile the strip scrolls horizontally and the active item stays visible.

The skater is a small pixel-art figure, roughly 48px square, absolutely positioned over the app, draggable with pointer or touch, with a grab cursor that becomes grabbing while held, a dashed accent focus outline, and a hint button reading `SKATE [press S]` in a bottom corner. Pressing S, or activating the system-name button in the header, toggles it. It idles with a gentle bob or roll driven by animation frames; exact timing is not recorded, so keep it slow and subtle. It hides while the lightbox is open. It is decoration with a keyboard path, never a gate to content.

Clicking a specimen image placeholder that represents a screenshot opens the lightbox: a full-viewport dim overlay, the placeholder enlarged and centred with a title and subtitle, zoom-out / reset / zoom-in controls labelled `[-]`, `[100%]`, `[+]`, a `[close]` control, and a hint line: use +/- to zoom, drag or scroll to pan, press Esc to close. Esc and the close control both dismiss it and return focus to the element that opened it.

## §8A Motion Table

Only measured values are listed with numbers. Anything not observed is marked not recorded and must be implemented conservatively or left still.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page becomes active (boot, then home) | Active page container | Fade in | 150ms | ease | Rendered capture, both viewports |
| Hover on featured card | Card border, all four sides | Border colour to accent | 100ms | not recorded | Rendered capture, both viewports |
| Hover on selector / nav item | Nav item text | Colour change | 100ms | not recorded | Rendered capture, both viewports |
| Expand / collapse specimen detail | Detail region | Max-height and opacity | 250ms / 200ms | ease | Measured stylesheet |
| Opacity state changes in specimens | Specimen layers | Fade | 400ms | ease | Measured stylesheet |
| Small opacity toggles | Inline controls | Fade | 150ms | not recorded | Measured stylesheet |
| Background / border / text hover in specimens | Specimen controls | Colour change | 100ms | not recorded | Measured stylesheet |
| Progress fill in chart strip | Fill bar width | Width change | 250ms | ease | Measured stylesheet |
| Status dot | Pulse indicator | Opacity / scale pulse, infinite | 1800ms | ease-in-out | Measured stylesheet |
| Secondary pulse indicator | Dot in data specimen | Pulse, infinite | 2200ms | ease-in-out | Measured stylesheet |
| Breathing specimen element | Ambient shape | Slow breath, infinite | 2400ms | ease-in-out | Measured stylesheet |
| Skater idle and drag | Pixel figure | Frame-driven bob / roll | not recorded | not recorded | Script uses animation frames; no duration literal |
| Boot sequence pacing | Boot lines to home | Timed handover | not recorded | not recorded | Observed as a short pause only |
| Command response appearance | Response line | Fade or instant | not recorded | not recorded | Not observed with timing |
| Lightbox open / zoom / pan | Overlay and image | Scale and translate | not recorded | not recorded | Controls observed; timing not measured |
| Chart strip previous / next | Chart panels | Swap or slide | not recorded | not recorded | Controls observed; timing not measured |
| Scroll inside output region | Output container | Native scroll | not recorded | not recorded | No scroll-jacking observed |

Rules for implementation: page fades stay at the measured 150ms; hovers stay at 100ms colour-only; pulses loop at their measured periods and stop under reduced-motion; nothing else moves unless the table says so. Do not add entrance staggers, parallax, magnetic hovers, or scroll reveals — their absence is part of the design.

## Responsive

Breakpoints cluster around 900px, 760px, 600px, and 480px. Above them: two-column featured grid, full work table, multi-column metadata, selector as a single row. Below roughly 760px: featured cards stack to one column, the work table becomes stacked blocks, metadata stacks, specimen phone frames centre at a capped width, and narrative measure fills the screen with tighter padding. Below roughly 480px: header readouts trim to the essentials, the ASCII wordmark scales down to fit without wrapping, table descriptions remain fully visible, and the command prompt shortens so the input keeps usable width. The selector strip scrolls horizontally with the active module kept in view, and touch targets for rows, cards, and selector items stay at least 40px tall. The skater remains draggable by touch and must not block scrolling of the output region; if it would, it rests in a corner until summoned. Capture at both desktop and mobile sizes completed without errors, and the same fade, border, and colour timings were observed in both, so motion does not change across breakpoints.

## What does not exist

- No separate routes or page loads per project; everything is one document with swapped active pages.
- No hero image, portrait photograph, or logo beyond the ASCII wordmark and text.
- No light mode toggle in the shell; dark is the only shell theme, and light surfaces exist only inside specimens.
- No blog, newsletter form, comment system, analytics dashboard, or social feed embed.
- No cookie or consent banner, no marketing popup, no chat bubble.
- No pricing, checkout, cart, or account system.
- No scroll-triggered animations, parallax, or pinned scroll sequences in the shell.
- No real external links: every address is a `.example` placeholder, and project "open" links point to `.example` subdomains.
- No sound on load; audio exists only as described behaviour inside two case studies and as labelled play placeholders.
- No footer sitemap; the command bar and selector are the footer.

## Build

Build as a single page with semantic landmarks: header, main output region, command form, and navigation selector. Represent pages as sections toggled by an active class, with the URL hash reflecting the current page so back/forward and deep links work. Keep all state in memory: current page, selector highlight, command history, skater visibility and position, lightbox zoom. Use CSS custom properties for the seven measured colours and derive every other tone by opacity. Implement the scanlines and vignette as fixed pseudo-elements with pointer-events none. Featured cards and work rows are real links or buttons with visible focus. The command input is a real text input with an associated label, and its response line is an aria-live region. The selector is a listbox-like control with arrow-key handling and aria-activedescendant or roving tabindex. Placeholder boxes are figures with captions. The skater is a button-like draggable element with keyboard toggle and arrow-key nudging when focused. Respect prefers-reduced-motion by disabling pulses, the skater idle, and fades. No external fonts are required beyond freely available mono, sans, serif, and handwriting equivalents chosen by character; no external images, scripts, or trackers.

## Verify

- Load the page: boot manifest appears, then home fades in quickly; header, command bar, and selector never move.
- Read home top to bottom: ASCII wordmark, `$ whoami`, thesis, biography, credentials, `$ ls ./featured`, four cards, and the pointer to the work index.
- Hover a featured card and a selector item: only border and text colour change, fast, with no movement.
- Open the work index: three directory groups, nine project rows, name / description / role / awards all legible, rows clickable and keyboard-operable.
- Open each case study: back link, file name, `$ cat ...` prompt, counter, metadata grid, TL;DR with problem / approach / outcome, comment-headed narrative sections, a labelled prototype placeholder, a design-system specimen, and a closing back link.
- Type `help`, a project file name, and a nonsense command in the command bar: help lists vocabulary, the file name navigates, nonsense returns a polite not-found line.
- Use arrow keys plus Enter in the selector; confirm the active module is accent-coloured and stays visible on a narrow screen.
- Press S and drag the skater; press S again to dismiss it; confirm it never blocks reading or scrolling.
- Open a specimen placeholder in the lightbox, zoom with the controls, pan, and close with Esc; focus returns to the opener.
- Resize through desktop, tablet, and phone widths: cards stack, the table becomes blocks, the wordmark fits, and nothing essential disappears.
- Enable reduced motion: pulses and idle movement stop, fades are removed, and every state change is still clear.
- Search the build for real names, real domains, and non-`.example` addresses: there must be none. Confirm there is no consent banner, popup, or autoplay sound anywhere.
