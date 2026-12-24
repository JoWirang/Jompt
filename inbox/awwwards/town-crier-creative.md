---
title: Town Crier Creative — The Agency That Makes Brands Impossible to Ignore
sourceUrl: https://worstkeptsecret.com/
siteType: Agency & Studio
author: tole
tags: agency, desktop-os, playful, marquee, windows
---

# Town Crier Creative — The Agency That Makes Brands Impossible to Ignore

## Role

You are a senior front-end engineer and interaction designer rebuilding a
fictional integrated creative agency homepage as a single self-contained web
page. The reference experience is not a conventional scrolling marketing page
on desktop: it is a playful fake operating system. The agency presents itself
through a desktop with icons, draggable-feeling windows, a taskbar, a start
menu, a notification centre, a search popover, a video-chat window, a team
chat window, and a light / dark / wild appearance-mode switch. On a phone the
same content collapses into a long scrolling page with a wallpaper header, a
menu button, and a bottom dock.

Build the fictional version only. Every brand, person, client, project,
address, and line of copy below is invented for this replica. Do not import
real logos, real photography, real client names, or real campaign titles.

## Goal

Recreate the feeling of opening a cheerful, slightly mischievous agency
computer: a login-flavoured intro, a desktop you can poke at, windows that
open over one another, a home window that carries the agency pitch, the
featured work, an endlessly scrolling client-logo marquee, a newsfeed, and a
final call to action — plus About, Work, Team, and Contact windows reachable
from the desktop icons, the taskbar, and the start menu. The page must read
clearly as an agency that helps quiet brands become known and chosen through
strategy, creative, media, and digital experiences, while behaving like a
toy operating system rather than a brochure.

## Rules

- Fictionalise everything: agency name, people, clients, projects, prices,
  addresses, and copy are the invented ones in this specification.
- Media is labelled placeholder boxes only. Every image, video, logo, map,
  portrait, and wallpaper is a box with a short text label describing what
  would sit there, for example `[Placeholder: duotone campaign still]`.
- Emails and links use the `.example` suffix only, for example
  `hello@towncrier.example`. Never use a real domain for a fictional link.
- Do not build any cookie, consent, privacy, or tracking banner, dialog, or
  preferences panel, in any language, even as decoration.
- Colours come only from the measured palette in §1. Do not add extra hues.
  Tints and shades are made with opacity over those colours, not new hexes.
- Type is described by character, never by a proprietary font name. Use a
  clean geometric-humanist sans for display and UI text and a plain
  monospace for labels, eyebrows, counts, and system chrome.
- Motion timings come only from the §8A Motion Table. Anything marked
  "not recorded" must be implemented without a claimed measured duration:
  keep it instant, or use a plainly generic transition and do not present it
  as measured. Never invent milliseconds.
- Respect `prefers-reduced-motion`: the marquee and looping pulses stop, and
  window and mode transitions become instant fades or no-ops.
- The desktop is a fixed full-viewport stage with no page scroll. The mobile
  layout is a normal scrolling document. Both must expose the same content
  and the same four destinations: About, Work, Team, Contact.
- Keep an accessible text equivalent of the whole experience: a skip link, a
  visually hidden heading and navigation list, labelled buttons for every
  icon, and focus states that are always visible.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used exactly as written:

- `#000` — ink black: text on light surfaces, dark-mode background, icon
  silhouettes, window borders in light mode.
- `#fff` — paper white: light-mode background, text on dark and violet
  surfaces, window fills.
- `#d1fa17` — acid chartreuse: the loud accent. Active states, highlights,
  the wild-mode texture colour, focus ring in dark mode, sticker-like tags.
- `#432cc2` — deep violet: primary brand surface, dark-mode tertiary
  background, folder backs, duotone shadow colour, selected states.
- `#5e3dd8` — brighter violet: primary buttons, theme colour, focus ring in
  light mode, links and interactive fills.
- `#00f2ff` — electric cyan: call-to-action duotone highlight, small
  interactive sparks, video-chat accents. Use sparingly.
- `#dadada` — light grey: hairlines, inactive chrome, placeholder fills,
  secondary borders on white.

Everything else is opacity: glass bars are black or white at low opacity
with backdrop blur; inactive window overlays are a translucent wash; shadows
are soft black at low opacity. The three appearance modes remap the same
palette rather than adding colours: light mode is white paper with black ink
and violet accents; dark mode is black ground, white ink, chartreuse
tertiary text and icons, violet tertiary surfaces; wild mode pushes the
chartreuse and cyan forward as textured, duotone-treated surfaces while
keeping black and white for legibility. Campaign imagery is duotone-treated:
shadows mapped toward deep violet, highlights toward white in dark mode;
shadows toward black, highlights toward chartreuse in light mode; and a
cyan-to-white treatment for call-to-action imagery. Placeholder boxes should
show that duotone idea with a two-stop gradient built only from the palette.

Type character: a friendly, slightly rounded geometric sans with tight
display leading for headlines, paired with a utilitarian monospace for
eyebrows, file labels, counts, timestamps, and taskbar text. Measured size
steps to honour: 10px and 12px mono micro-labels, 14px UI text, 16px body,
20px and 24px subheads, 30px and 36px section heads, 48px and 60px display,
with an 80px display step reserved for the largest hero moment. Headlines
are sentence case, bold, and compact; eyebrows are uppercase mono with
generous letter spacing. Corner radii are small and system-like: 2px and 4px
for chips and buttons, 8px and 12px for cards, 16px for window frames, 24px
and 40px for large panels, and fully round 999px pills for the mode switch,
tags, and dock.

## §2 Login-flavoured intro

The experience opens with the joke of a computer login screen. A centred
avatar placeholder, the agency wordmark, and a password field with the
placeholder "Enter any password" and a "Show password hint" toggle. The hint,
when revealed, reads: "It is exactly what you think it is." Any input, or
pressing Enter with the field empty, dismisses the intro and reveals the
desktop; the password is theatre, never a real gate, and nothing is stored
or sent. Keep a plainly visible "Skip intro" text button for anyone who does
not want to play. The exact intro dismissal timing is not recorded, so make
it a simple fade with no claimed duration. Screen-reader and no-script
visitors bypass the intro entirely and land on the accessible heading,
navigation, and featured-work list.

## §3 Desktop shell, taskbar, and start menu

Desktop, at roughly 1440×900, is a fixed stage exactly one viewport tall
with no document scroll. A wallpaper layer sits behind everything: a
labelled placeholder box reading `[Placeholder: agency wallpaper artwork]`,
duotone-treated, with a subtle grain or texture wash in wild mode. A slim
glass system bar runs across the top or bottom edge as taskbar chrome: on
the left a "Start" button with a small pixel-block logo mark, in the middle
or right a mono clock, a search button, a notification bell with a pulsing
indicator dot, and the appearance-mode pill. The taskbar surface is
translucent black or white glass with backdrop blur, a hairline border, and
small 14px UI text.

Clicking Start opens a start menu panel above the taskbar: a rounded 16px
window-like card listing Home, Work, About, Team, Contact, Careers, Pics,
Crier TV, and Archive, each with a tiny placeholder icon, plus a footer row
with the fictional signed-in user "Pat Crier" and a power-style "Log out"
item that simply returns to the intro joke. Clicking a destination opens or
focuses that window and closes the menu. The search button opens a centred
search popover with a large input ("Search the agency…"), a short list of
suggested destinations, and keyboard dismissal with Escape. The bell opens
the notification centre: a stacked panel of playful system notices such as
"New work just dropped", "Someone is typing in Team Chat", and "Your brand
could be louder", each with a mono timestamp. Notices fade and slide away
on their own after a few seconds; the measured fade-out is in §8A.

The mode pill is a fully round segmented control with three stops: Light,
Dark, Wild. Switching modes re-themes the entire desktop — wallpaper,
windows, taskbar, icons, duotone treatment — behind a circular mask wipe
centred on the pill, with a large pixel-block logo briefly centred on
screen during the wipe, and the pill itself lifting and scaling as it
travels. The choice persists for the visit only. Timings are in §8A.

## §4 Desktop icons and folders

Down the left side of the desktop sits a grid of desktop icons in two
columns, each a button with a placeholder icon image above a 12px label:
Home (shown active on arrival), Work, About, and Team in the first block,
with Contact, Careers, Pics, Crier TV, and Archive available through the
start menu and dock. Icons are generous click targets, roughly 100px apart
horizontally and 120px vertically, with labels on a translucent chip so they
stay legible over the wallpaper. The active icon carries a chartreuse or
violet highlight chip. Folder-style icons are drawn as little folders with
paper sheets tucked inside; on hover or focus the paper sheets fan upward
and outward in a small staggered-feeling spread — the measured transform
timing is in §8A — and settle back when the pointer leaves. Double-click is
not required: a single click opens or focuses the matching window, because
this is a website wearing a desktop costume, not a real file manager.

## §5 Window frame behaviour

Every destination opens inside a window frame: a 16px-radius card with a
title bar carrying a small icon, the window title in 14px semibold, and
traffic-light-style minimise, maximise, and close buttons on one side.
Windows overlap; the focused window is fully opaque with a stronger shadow,
while unfocused windows sit under a translucent inactive overlay that fades
in and out as focus changes — measured in §8A. A brief tab-flash highlight
runs across the title bar when a window is summoned from the taskbar or
start menu. Windows can be closed back to the desktop and reopened from
their icon; minimising collapses a window to a taskbar chip. Dragging
windows by their title bars is welcome polish, but its timing is not
recorded, so keep dragging direct and one-to-one with the pointer, with no
inertia or claimed easing. Window content scrolls internally; the desktop
behind it never scrolls. On smaller laptop widths the home window simply
takes more of the stage, and secondary windows open nearly full-stage.

## §6 Home window: hero, work, clients, newsfeed, final call

The home window is open on arrival and carries the whole pitch. At the top,
a hero block: a mono eyebrow "TOWN CRIER CREATIVE — EST. FOR LOUD BRANDS",
then the display headline "The integrated agency that makes quiet brands
impossible to ignore", a supporting line about strategy, creative, media,
and digital experiences that get brands known and chosen, and two pill
buttons, "See the work" in brighter violet and "Start a conversation" as an
outlined pill. Beside or below the headline sits a hero media placeholder,
`[Placeholder: showreel still, duotone violet]`, with a play affordance
labelled "Watch the film". A short-path strip under the hero offers three
quick doors — "I need a rebrand", "I need a campaign", "I need a website" —
each opening the contact window with that topic preselected.

Next, "The Work": a section head with a mono count, then six featured case
studies as large thumbnail rows or cards. Each card has a duotone
placeholder thumbnail, a bold project title, a mono client label, and two or
three service tags. The six fictional cases are: "Hold the River Line" for
the Bluewater Alliance; "Carved in Granite" for Stonebridge Caverns; "A
Home of One's Own" for Harborlight Credit Union; "City in Motion" for
Capital City Transit; "Play More Weekends" for the Fairhaven Sports
Commission; and "Skies, Simplified" for Skyforge Robotics. Hovering a card
lifts or scales its thumbnail link with the long, soft ease measured on
mobile in §8A, and the title gains a chartreuse underline swipe. Clicking a
card opens the Work window scrolled to that case; full case-study pages are
out of scope for this replica.

Then the clients marquee: an endless horizontal ribbon of client logo
placeholders, each in a roughly 96px square slot with wide spacing, rendered
as monochrome silhouettes that invert with the mode. The track loops
seamlessly, translating from 0 to −100% over the long linear duration in
§8A, duplicated enough times that no gap ever shows. It pauses under
reduced-motion settings. Below it, a newsfeed section: a mono-dated list of
agency notices and press mentions with invented headlines such as "Town
Crier named agency of record for Harborlight", "Six trophies, one very
loud shelf", and "Travel has a trust problem; we brought a megaphone", each
row a link-styled item with a date, a source label, and an arrow. The home
window ends with a final call-to-action panel on deep violet: "Tired of
being the quietest brand in your category?" with a chartreuse pill button
"Send us a note" opening the contact window, and a small mono line with the
fictional address "1200 Bell Tower Way, Suite 400, Fairhaven" and
`hello@towncrier.example`.

## §7 Work, About, Team, and Contact windows

The Work window lists the same six cases plus a filter row of mono tag
chips — All, Associations and Nonprofits, Travel and Hospitality, Finance,
Public Sector, Sport, Technology — that filter the grid in place with a
simple show/hide and no claimed measured timing. Each entry repeats the
thumbnail placeholder, title, client, service tags, and a one-line result
such as "Membership enquiries doubled in a quarter" — invented, plausible,
and clearly part of the fiction. An empty state reads "Nothing here yet.
Try another filter." in mono.

The About window tells the agency story in a plain-page layout: a large
headline, two or three short paragraphs about an integrated team of
strategists, designers, writers, media planners, and developers, a benefits
grid of six small cards (hybrid studio, summer Fridays, learning budget,
snack drawer of legend, dog-friendly Tuesdays, annual loudness awards), and
a gallery strip of labelled placeholder photos. The Team window is the
playful one: it imitates a group chat and video call. A chat column shows
message bubbles from fictional teammates — Maya Bell, Jonah Park, Priya
Nair, and Sam Whitaker — arriving with the small pop measured in §8A, a
typing indicator with blinking dots, emoji-style reaction chips that pop in
when a message is hovered, and a camera-on tile row with placeholder
portraits, name tags, a waveform bar animation on the speaking tile, and
mute and camera buttons that toggle their own state only. Nothing connects
to a real call or chat service.

The Contact window holds a form: name, company (optional), email, a topic
select matching the three quick doors, and a message field with the
placeholder "Write your message here". Submitting shows an inline success
note, "Thanks — your message is on its way.", or, if required fields are
empty, "That did not send. Try again in a moment." beside the form. A
static map placeholder, `[Placeholder: map of the Fairhaven studio]`, sits
beside the form with the fictional address and a "Get directions" link to
`https://maps.towncrier.example/`. A careers strip inside the About or
start-menu destination lists two fictional openings, "Senior Art Director"
and "Media Planner", in an accordion; applying is a mailto-style link to
`careers@towncrier.example` and nothing more.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values,
then script literals. "Not recorded" means the motion exists or is expected
but no trustworthy duration was observed; do not invent one.

| Trigger | Element | Effect | Duration / easing | Evidence |
| --- | --- | --- | --- | --- |
| Page load, continuous | Clients marquee track | Translates 0 to −100%, seamless loop, infinite | 30000 ms, linear | Rendered capture + stylesheet |
| Hover / focus on folder icon | Paper sheets inside folder icon | Sheets fan up and outward, transform only | 360 ms, ease-in-out | Rendered capture |
| Notification auto-dismiss | Notification centre panel | Fades out while sliding, opacity + transform | 300 ms, ease | Rendered capture |
| Window focus change | Inactive window overlay | Translucent wash fades in/out, opacity | 200 ms, ease | Rendered capture |
| Hover / scroll into view, mobile | Work thumbnail link | Thumbnail transform lift/scale | 600 ms, cubic-bezier(0.22, 1, 0.36, 1) | Rendered capture |
| Mode switch | Full-screen theme wipe | Circular mask wipe from the mode pill, logo centred | 900 ms, linear | Stylesheet |
| Mode switch | Mode pill | Lifts, scales to about 1.35, dips in opacity mid-travel | 650 ms, cubic-bezier(0.65, 0, 0.35, 1) | Stylesheet |
| Hover on sprite-masked icon | Icon mask | Stepped mask-position sprite sweep | 260 ms, steps(14, end) | Stylesheet |
| Hover on wide sprite element | Element mask | Stepped mask-position sprite sweep | 300 ms, steps(69, end) | Stylesheet |
| Hover on buttons and links | Button / link surface | Background-colour and colour shifts | 150–200 ms, ease | Stylesheet |
| Hover on cards and chips | Card / chip | Opacity + transform nudge | 180 ms, ease | Stylesheet |
| Open search | Search popover | Pop-in scale and fade | 500 ms, cubic-bezier(0.33, 1, 0.68, 1) | Stylesheet |
| Window summoned | Window title bar | Tab-flash highlight sweep | 1200 ms, ease-out | Stylesheet |
| Continuous | Notification indicator dot | Soft ping pulse, infinite | 3200 ms, ease-out | Stylesheet |
| Chat message arrives | Team chat bubble | Message slides/pops in | 280 ms, ease-out | Stylesheet |
| Teammate typing | Typing indicator dots | Blink loop, infinite | 1200 ms, ease-in-out | Stylesheet |
| Camera tile joins | Video tile | Camera-on pop | 450 ms, ease-out | Stylesheet |
| Alert appears | Team window alert | Alert slides in | 180 ms, ease-out | Stylesheet |
| Reaction added | Reaction chip | Reaction pop, backwards fill | 250 ms, ease-out | Stylesheet |
| Speaking on video tile | Waveform bars | Bars wave, infinite | 900 ms, ease-in-out | Stylesheet |
| Scripted UI tweens generally | Various | Short power-eased tweens; element mapping not recorded | 200–450 ms, power2.out family | Script literals |
| Intro dismissal | Login screen | Fade to desktop | not recorded | — |
| Window open / close / minimise | Window frame | Appear, collapse to taskbar | not recorded | — |
| Window dragging | Window frame | Follows pointer | not recorded | — |
| Start menu / dock open | Menu panels | Panel appears above taskbar/dock | not recorded | — |
| Work filter change | Work grid | Items show/hide | not recorded | — |
| Hero media playback | Showreel placeholder | Play state only; no real video | not recorded | — |

Loader and pulse placeholders, if used while window content settles, are
plain skeleton blocks; their pulse timing is not part of the genuine motion
above and must not be presented as a feature. Under
`prefers-reduced-motion`, the marquee, ping, typing blink, and waveform stop,
and all other transitions collapse to instant state changes.

## Responsive

Desktop at 1440×900 is the reference stage: fixed, non-scrolling, icons in
two left columns, taskbar pinned to the edge, home window open and centred
with room for the wallpaper to show around it. As width shrinks toward
laptop sizes, windows open larger relative to the stage, the icon grid
tightens, and the home window's work cards move from multi-column rows to a
single column inside the window's own scroll area. Coarse-pointer and
narrow layouts abandon the fake desktop: at phone width, around 390×844,
the page becomes a normal scrolling document roughly five thousand pixels
tall with a wallpaper header band, logo at top left, a menu button at top
right, a "Watch Video" ribbon button, then the hero, the six work cards
stacked full-width with their tags, the clients marquee, the newsfeed, and
the final call to action in order. A bottom dock panel, reachable from a
persistent dock bar, lists Home, Work, About, Team, Contact, Careers, Pics,
Crier TV, and Archive as large touch targets, and the menu button opens the
same destinations as a full-screen list. The mode pill remains available on
mobile and re-themes the scrolling page the same way. Hover-only effects
(paper fan, thumbnail lift) become focus and active states on touch, and
nothing essential may depend on hover. Both viewports were captured
successfully, desktop as the fixed stage and mobile as the long scroll, so
neither layout is speculative; intermediate tablet widths follow the mobile
scrolling model with wider margins, which is an honest extrapolation rather
than a separately verified layout.

## What does not exist

- No real password, account, login, or stored credential of any kind; the
  intro accepts anything and remembers nothing.
- No cookie, consent, privacy, or tracking banner, dialog, or settings
  panel, in any language.
- No real client logos, photography, video, map tiles, or portraits; every
  visual is a labelled placeholder box.
- No working chat, video call, search index, form backend, or careers
  application system; those windows are interactive theatre with local
  state only.
- No separate case-study, news-article, or legal pages; cards and news rows
  open windows or scroll within this single page.
- No e-commerce, pricing, checkout, or account area.
- No sound, autoplay audio, or autoplaying video with audio.
- No extra hues beyond the seven measured colours, and no proprietary font
  names anywhere in the build.

## Build

Build one self-contained page with semantic landmarks: a skip link, a
visually hidden heading, navigation, and featured-work list for assistive
technology, then the visual desktop stage and the mobile scrolling layout
sharing the same content components. Implement the window manager with a
small state model — open windows, focused window, minimised windows — and
render windows from that state so icons, taskbar chips, start menu, and dock
all stay in agreement. Theme through CSS custom properties remapped by a
mode attribute on the root element, with the circular mask wipe and pill
lift from §8A on switch. Use the measured palette and type scale from §1,
placeholder boxes with descriptive labels for all media, `.example` links
only, and the exact motion timings in §8A, leaving "not recorded" motions
instant or plainly generic. Keep everything keyboard operable: icons,
taskbar, menus, windows, and form controls reachable in a sensible order,
Escape closes popovers and menus, and focus is visibly ringed in brighter
violet on light surfaces and chartreuse on dark ones.

## Verify

Check the finished page against this list before calling it done. Desktop
opens on the intro joke, accepts any password or the skip button, and lands
on a non-scrolling desktop with Home active, the home window open, icons in
two left columns, and a taskbar with Start, search, notifications, clock,
and the three-stop mode pill. Folder papers fan on hover at the §8A timing;
the clients marquee loops seamlessly at its long linear duration; notices
fade out on schedule; unfocused windows wash translucent; mode switches
wipe from the pill and re-theme everything including duotone placeholders.
Work, About, Team, and Contact open as windows from icons, start menu, and
taskbar chips, and close or minimise back without losing the desktop. The
six fictional cases, filter chips, chat bubbles, typing dots, video tiles,
contact form success and error notes, and fictional address and
`.example` contacts all appear exactly as specified, with no real brand,
client, person, or domain anywhere. At phone width the page scrolls as one
document with wallpaper header, menu button, Watch Video ribbon, stacked
work cards, marquee, newsfeed, final call to action, and a bottom dock
listing all nine destinations. Reduced-motion stops every loop, no consent
or cookie UI exists at any width, the palette contains only the seven
measured colours, and every duration in the code either matches §8A or
belongs to a motion §8A honestly marks not recorded.
