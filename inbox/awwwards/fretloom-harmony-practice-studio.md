---
title: Fretloom Harmony Practice
sourceUrl: https://chord.instinctor.com/
siteType: Education
author: tole
tags: music practice, fretboard, song player, metronome, education
---

# Fretloom Harmony Practice

## Role

You are a front-end developer building a single-page, browser-based guitar practice studio. The page is a working tool, not a marketing landing page: a learner types or pastes a sequence of harmony symbols, sees every finger shape drawn on a full guitar neck, reads the shapes inside a song sheet with lyrics, and plays the sequence back with a beat, a tempo control, and a choice of instrument voices. Build it as one self-contained page with inline styles and scripts, no build step, and no external images. Every visual element — the neck, strings, frets, position markers, finger dots, and small shape diagrams — is drawn with inline SVG or CSS.

## Goal

Recreate a dense, dark, instrument-panel interface that a guitarist can use within seconds of opening it. The first screen must already show a playable example progression, a large neck diagram with the current shape highlighted, a row of selectable shape cards, playback transport, and sound options. Secondary tools — finding a song, pasting a song sheet, a saved library, an explanation drawer, a tuner, and an upgrade panel — open as overlays or panels without leaving the page. The fictional brand is Fretloom; all names, songs, artists, prices, and copy in this specification are invented for the replica and must stay invented in the build.

## Rules

- Use only the measured palette in section 1. Do not introduce extra hues; derive tints by opacity over the dark background instead.
- Do not use photographs or stock imagery. Where a visual is needed, draw it (SVG neck, dots, diagrams) or use a labelled placeholder box.
- Never show a cookie or consent banner.
- Keep the tool usable with a keyboard: space toggles play and stop, the letter T taps the tempo, arrow keys step between shapes, and the letter W opens the explanation drawer. Show these shortcuts in the footer.
- All example songs, artist names, and prices are fictional. Contact addresses use the .example suffix only, for example hello@fretloom.example.
- Text sizes stay small and utilitarian (mostly 12–15px). This is a control surface, not an editorial page; avoid hero-scale typography, oversized headlines, and decorative whitespace.
- Respect reduced-motion preferences: when the visitor prefers reduced motion, the finger-dot glow transition is removed.
- Sound is optional and off-switchable; when sound is off, pressing play still advances and scrolls the shapes silently, and the interface says so.

# Replica Specification

## §1 Palette and type

Measured colours (use exactly these seven):

- Page background, near-black blue-grey: #121417
- Panel surface, slightly lifted charcoal: #1a1d22
- Primary text, warm off-white: #ece8df
- Secondary text, cool mid-grey: #9aa1aa
- Accent, warm amber used for the brand word, the play button, root notes, and active states: #f0a03c
- Outside-the-key marker, soft coral red: #e66e5c
- Neck wood, very dark warm brown: #33241d

Panel borders are a muted blue-grey hairline, one pixel, drawn between the panel surface and the background in value. The neck sits on a subtle vertical gradient from a slightly lighter charcoal at the top to a darker charcoal at the bottom. Finger dots for ordinary shape tones are pale warm discs; the root dot is amber; a ghost dot previewing the next shape is a hollow, lower-opacity ring; notes outside the key are coral. Text on the amber play button is a very dark brown, almost black.

Type is described by character, not by name. Display text (brand word, play label, mode names, shape symbols) uses a condensed, uppercase, grotesque sans with slight letter-spacing (about 0.06–0.08em), in semibold and bold weights. Body and control text uses a humanist sans at 15px with a 1.45 line height. Numbers, tempo readouts, fret numbers, and small data labels use a monospace face at 12–13px. The brand lockup pairs a small muted uppercase word at 15px with a larger amber uppercase word at 26px on the same baseline. Shape symbols on cards are large condensed type; supporting labels under them are 12–13px grey. Section hints are 13px grey. The footer is 12px grey.

Corner radii are measured and consistent: panels 12px, the neck board container 14px, shape cards and diagrams 10px, small buttons and inputs 6–8px, pills and the play button fully rounded (999px), dots circular. Spacing is tight: the page column has a 14px gap between major blocks, panels pad 12px by 14px, control groups gap 8–10px, and the page itself pads 18px at the top with side padding that scales between 16px and 32px. Content is centred with a maximum width of about 1320px on ordinary screens, widening on very large displays.

## §2 Top bar and entry points

The top bar is a wrapping flex row, items aligned on their centres, with generous horizontal gaps. On the left sits the brand lockup: a small muted word such as "FRETLOOM" followed by a larger amber word such as "HARMONY", both condensed uppercase. Next to it, a segmented control switches the interface level between three fictional labels equivalent to Beginner, Full, and Studio, rendered as a row of small pill segments inside a bordered track, the active segment filled. On the right side of the bar sit three quiet entry buttons: "Paste a song", "Library", and a menu button. The menu opens a small popover panel with grouped items: an about line, a settings group, and an upgrade entry with a small pill badge. Buttons in this bar are panel-coloured with hairline borders and 8px radii; hovering lifts the border colour toward the accent.

Directly under the top bar, a controls panel holds the progression input. Its first row contains a labelled text field for a harmony progression, prefilled with a fictional four-symbol example such as "Am F C G", plus a "Find a song" button with a small magnifier glyph drawn inline. The field is dark inset with a hairline border, mono or body text at 15px, and a visible focus ring in amber. Changing the progression re-renders the cards, the neck, and the sheet below.

## §3 Shape cards and mode row

Below the controls, a row of shape cards shows one card per symbol in the progression. Each card is a panel with a 10px radius, at least about 86px wide, padding 8px by 12px, containing the symbol in large condensed type and a smaller grey line naming the shape quality or position (for example "open position" or "barre, fret 5"). The current card is marked with an amber underline inset along its bottom edge and brighter text; the next card may show a faint ghost marker. Cards wrap onto multiple lines when the progression is long. Clicking a card jumps playback to that shape.

Under the cards, a mode row is a four-column grid of selectable practice modes with fictional labels equivalent to "Shapes", "Scale map", "Solo boxes", and "Power grips". Each mode cell shows a name in condensed uppercase and a one-line grey hint describing what the neck will display. The active mode cell has an amber-tinted border. On narrow screens the grid collapses to two columns. A short grey hint line under the mode row explains the current mode in one sentence, for example which dots are root notes and which are shape tones.

## §4 The neck board

The centrepiece is a wide board container with a 14px radius, hairline border, and the charcoal gradient described above, holding a full-width SVG guitar neck. The neck itself is drawn as dark wood with a slightly darker edge, six horizontal strings as pale lines of varying thickness, vertical fret wires in a pale warm grey, a thicker pale nut at the left, and round inlay markers in a pale bone tone at the customary fret positions. Fret numbers in small mono grey sit under the board. String names in small mono labels sit at the left edge. A capo marker, when a capo is set, is a vertical amber-tinted band across the neck at the capo fret with a small label.

Finger positions for the current shape are dots centred on string-and-fret intersections: amber for the root, pale for other shape tones, coral for tones outside the key, and a hollow ghost ring for where the next shape will land when the "show next shape" option is on. Muted strings show a small cross at the nut; open strings show a small hollow circle. In scale mode, additional smaller dots mark scale tones across the whole neck, and a segmented control switches between showing the whole neck and one position box at a time. A legend row under the board explains each dot colour with a tiny swatch and label: root, shape tone, next shape, outside the key. The board scrolls horizontally on narrow screens rather than shrinking the neck below legibility; the SVG keeps a minimum width of about 860px inside a scrollable wrapper. Hovering a dot shows a small light tooltip with the note name and its role, fading in as described in the motion table.

Beside or below the board, small shape diagrams appear for the current progression: miniature vertical neck grids with a nut line, fret lines, string lines, filled dots, open-string circles, and mute crosses, each captioned with its symbol. Diagram tiles are panel-coloured with 10px radii and a border that warms toward amber on hover.

## §5 Transport and sound panel

A transport panel (12px radius, panel surface) holds playback controls in a wrapping row. The dominant element is a fully rounded amber play button, at least 96px wide, with condensed uppercase dark text at about 18px; while playing it reads as a stop control. Previous and next buttons step through shapes. A tempo group shows the label "Tempo", a range slider, a mono numeric readout with the unit BPM, and a "Tap" button that sets tempo from repeated clicks or the T key. The default tempo is a moderate fictional value in the high eighties.

A sound group offers a voice selector with fictional instrument labels equivalent to "Steel acoustic", "Nylon", "Clean electric", and "Overdrive", a strumming-pattern selector (for example a down-up pattern written in letters, whole notes, arpeggio, and eighth notes), a beat toggle for a drum pattern under the shapes, a count-in toggle for one bar of clicks before playback, and a toggle for hearing the guitar versus only the beat. Toggles are small switch controls with labels; selectors are dark dropdowns or segmented rows. A status line in grey reports state, for example that samples are loading, or that sound is off and play will only scroll the shapes. Keep every control labelled; several carry tooltip text explaining their purpose, such as tapping along with the beat to set tempo.

## §6 Song sheet, finder, paste, and library

When a song is loaded, a sheet panel shows the song as sections with lyrics and harmony symbols positioned above the words. Section headings (verse, chorus, bridge — fictional song, fictional lyrics written for this replica) are small condensed uppercase labels; symbols above the lyric line are amber condensed type; the currently playing symbol is highlighted with a filled amber background and dark text, and the sheet auto-scrolls to keep it in view. Controls above the sheet adjust text size smaller and larger, transpose the key down and up by semitone with a mono key readout, show the capo position, and offer Edit and Close song actions. A view switcher changes the sheet between lyric view, bars view, and a compact symbol strip. Repeated sections can collapse behind a repeat marker button that expands them.

The "Find a song" overlay is a centred panel with a search field for a song or artist, a search button, a row of fictional example searches as small pill buttons, and a results list. Each result row shows a fictional title, artist, a small tag for difficulty or version count, and a versions expander listing alternative fictional arrangements with notes such as "easiest" or a barre warning. A message area reports searching and empty states in grey text. The "Paste a song" overlay contains an optional song-name field and a large textarea inviting the visitor to paste a sheet with symbols over lyrics, with "Use song" and "Cancel" actions; pasted text is parsed into the sheet view locally. The "Library" overlay lists saved fictional songs with title and metadata, open and delete actions (delete asks for confirmation inline with Delete and Keep choices), an empty state reading that nothing is saved yet, a name field, and a "Save current" action. All three overlays share a dark panel style, 12–16px radii, a soft large shadow, a close button, and a dimmed backdrop.

## §7 Explanation drawer, tuner, upgrade, and footer

A "Why this shape?" button opens an explanation drawer fixed to the right edge: width the smaller of 420px or 92 percent of the viewport, full height, panel surface, a 3px amber left border, and a deep side shadow. Inside, a heading, a legend of dot meanings, and grouped explanation sections describe each shape's role in the key in plain language — home, tension that pulls back home, colour from outside the key — with small diagram tiles and level-appropriate detail. The drawer slides in and out as described in the motion table and closes with its close button or the W key toggle.

A tuner panel can open inline: six string rows with note names, a horizontal meter with a centre mark and a moving indicator, a status line, and a start button; when idle it shows a hint to play a string. Draw the meter with CSS; any needle movement beyond the measured transitions is not recorded, so keep it simple and honest.

An upgrade panel presents a fictional one-time price (for example a single payment in the low tens of dollars, invented for this replica), contrasts it with a fictional yearly subscription price, lists benefits such as unlimited songs and a library synced across devices, and offers an email field with a primary action plus a secondary "already bought, email me a sign-in link" action. A support line gives a .example contact address. A referral line may mention a fictional credit per upgrade. None of these actions need a real backend; submitting shows a confirmation state.

The footer is a wrapping grey 12px row separated by a hairline top border: a line crediting the fictional maker, a note that instrument samples come from a fictional sample library under a share-alike licence, links labelled Help, Compare, For teachers, and Song charts (all pointing to .example destinations or in-page anchors), and the keyboard shortcut summary. On small screens the shortcut summary hides.

## §8A Motion Table

| Element / trigger | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- |
| Explanation drawer opening | Slides from off-canvas right (translated fully right, hidden) to rest, becoming visible immediately | 280ms | ease-in-out | Measured in the stylesheet |
| Explanation drawer closing | Slides back off-canvas right; visibility flips only after the slide completes | 280ms slide, visibility delayed 280ms | ease-in-out, linear for the visibility step | Measured in the stylesheet |
| Dot tooltip appearing | Fades from transparent to opaque | 180ms | ease-in-out | Rendered capture on the phone viewport (two starts) and measured keyframes in the stylesheet |
| Finger dot highlight change | Glow filter cross-fades when the active shape changes; removed under reduced-motion preference | 120ms | not recorded (no easing declared) | Measured in the stylesheet |
| Tap-tempo button hover | Border and text colour warm toward the accent | 150ms | ease-in-out | Measured in the stylesheet |
| Example-search pill hover | Border colour warms | 200ms | ease-in-out | Measured in the stylesheet |
| Diagram tile and list-button hover | Border colour warms; some also shift text colour | 200ms | ease-in-out | Measured in the stylesheet |
| Sheet section / repeat button hover | Background and text colour shift | 200ms | ease-in-out | Measured in the stylesheet |
| Playback advance, sheet auto-scroll, metronome pulse, tuner needle | Behaviour exists in the tool, but no measured duration was captured for these | not recorded | not recorded | Not observed with a measured value; do not invent one |
| Page load entrance | No entrance animation was measured | not recorded | not recorded | Not observed; build without a staged intro |

Do not add entrance choreography, parallax, or scroll-triggered reveals; none were measured. The interface is a tool whose motion is limited to the drawer slide, tooltip fade, dot glow, and small colour transitions above, plus the functional advance of playback highlighting.

## Responsive

Measured breakpoints cluster at about 1100px, 900px, 767px, 720px, and 600px, with a coarse-pointer adjustment for touch targets. Below roughly 1100px the layout tightens and the neck board relies on horizontal scrolling inside its wrapper. Below about 900px explanation grids collapse to one column. Below about 720px the mode grid becomes two columns. At 600px and under: the top bar compresses with smaller gaps and reordered level and menu controls, shape cards become a four-column grid with smaller padding (and may hide entirely in the most compact song view), the transport wraps with the play button taking a flexible share of the row, the footer shortcut line hides, and the app column becomes a full-height scrolling surface with safe-area bottom padding. A combined small-width and short-height query further compacts vertical spacing. Touch pointers get larger hit areas on board positions and small buttons. The explanation drawer never exceeds 92 percent of the viewport width. Verify the build at a desktop width around 1440px and a phone width around 390px; beyond those widths and the measured breakpoints, exact intermediate behaviour is a judgement call, not a measured fact.

## What does not exist

- No marketing hero, headline, or call-to-action banner; the tool itself is the first screen.
- No photographs, artist imagery, album art, or video anywhere.
- No cookie or consent banner, and no newsletter pop-up.
- No account wall before use; the free tool works immediately, and the upgrade panel is optional.
- No comments, social feed, follower counts, or sharing widgets beyond a plain referral line in the upgrade panel.
- No light theme; the interface is dark throughout.
- No entrance animation, parallax, or scroll-jacking.
- No real song catalogue, real artist names, or real prices; everything is fictional in the replica.

## Build

Build one self-contained HTML file. Structure it as: top bar (brand, level segments, paste/library/menu), controls panel (progression field, find button), shape cards, mode grid with hint line, neck board with legend and diagrams, transport and sound panel, song sheet panel, footer, then the overlays (finder, paste, library, upgrade) and the explanation drawer. Draw the neck and diagrams as inline SVG generated from a small data model: parse the progression field into symbols, map each symbol to a fictional fingering table for common shapes, and render dots, ghost preview, and legend from that model so changing the progression, mode, capo, or transpose updates every view consistently. Playback uses a timer derived from the tempo value to advance the current shape, highlight the card, dot set, and sheet symbol together, and scroll the sheet; audio may be simple oscillator plucks or omitted behind the sound toggle, but the visual advance must work silently. Implement tap tempo from click timestamps, keyboard shortcuts, overlay open and close with backdrop click and Escape, drawer slide with the measured timing, and local persistence of the library list in memory or local storage. Keep all copy fictional, all addresses on .example, and all colours within the seven measured values.

## Verify

- Open the file at desktop and phone widths: the first screen shows the brand bar, progression field, shape cards, mode grid, neck board with dots and legend, transport with amber play button, and footer, with no hero and no banner.
- Type a new four-symbol progression and confirm cards, neck dots, diagrams, and sheet symbols all update together.
- Press play with sound off: the highlight advances shape by shape at the set tempo and the sheet scrolls; space stops it; arrow keys step manually; T taps a new tempo; W opens and closes the drawer with a smooth slide.
- Open finder, paste, library, menu, and upgrade overlays; each closes by its close button, backdrop, and Escape; paste a fictional sheet and confirm it renders with symbols above lyrics.
- Check the palette: only the seven measured colours appear as solid fills, text is off-white or grey on near-black, and amber is reserved for brand, play, root dots, and active states.
- Enable reduced-motion in the operating system and confirm the dot glow transition disappears while everything else still works.
- Search the file for any real brand names, real song titles, or non-.example addresses; there must be none.
