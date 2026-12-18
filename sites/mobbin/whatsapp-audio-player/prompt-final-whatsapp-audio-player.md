# GridRunner 99 — Messaging App Voice Message Player Screen (1:1 Replica Prompt)

## Role
Rebuild one mobile chat screen of the GridRunner 99 messaging app, focused on its voice-message player bubble, as a self-contained, accessible replica of a static gallery capture. This is a reference reconstruction, not a redesign.

## Goal
Show a single tall portrait phone screen (390px wide, rounded corners) centred on a plain white page: status bar, chat header for `Alex Smith`, a pale cream chat background with a faint doodle pattern, the recorded sequence of message bubbles, call-log bubbles and the voice-message player bubble, then the message input bar with a green microphone button and a home indicator.

## Rules
- Copy text verbatim, including timestamps, apostrophes as recorded (`Let's go!`, `I'm free tonight`) and the eyes emoji in `Hey Alex, are you free tonight?👀`.
- No H1: `Alex Smith` is a contact name, not a heading.
- `0:04` is the displayed audio length, not an animation duration. The waveform is static dotted bars.
- Avatars, icons and the waveform are CSS shapes or inline SVG. No video, audio, image files, external fonts, scripts or requests. System sans-serif only.
- Do not build gallery chrome (page title, breadcrumb, Save/Copy, tags, "See similar", "Explore similar screens").
- Do not add a bottom tab bar, keyboard, typed draft, send button, unread badges, search, contact status line, online or typing indicator.
- Support narrow screens and `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
GridRunner 99 (`gridrunner99.example`), messaging app, English chat screen. Captured as one static screen in a design gallery. The gallery page's own CSS was measured but belongs to the gallery, not this screen; no screen animation values were recorded.

Palette (visual): status bar and header cream-white `#F7F5F0`; chat background very pale cream `#EFEAE2` with faint grey doodles; outgoing bubbles pale mint `#D9FDD3`; incoming bubbles white `#FFFFFF` with a very light grey outline/shadow; date pill light grey `#E9EDEF` with dark grey text; header avatar teal `#25A88E`; audio avatar pink/red `#E8577A`; call icon dark green `#1F7A5A`; missed-call icon red `#E5484D`; microphone button green `#1DAA61`; read ticks blue `#53BDEB`; text and icons black/dark grey `#111B21` / `#667781`.

## §2 Status bar
`9:41` in bold black at far left; signal (four rising bars), Wi-Fi and battery outline icons in black at far right. Flat top edge: no notch or camera cutout visible.

## §3 Chat header
Dark back chevron `<`; solid teal circle avatar with a white person silhouette; bold black `Alex Smith`, left-aligned; on the right a dark video-camera icon then a phone-handset icon. No other header text.

## §4 Message bubbles (top to bottom)
Outgoing = pale green, right-aligned; incoming = white, left-aligned; all with small pointed tails. Timestamps bottom-right inside each bubble.
1. Outgoing: `Hey Alex, what are you doing tonight?` — `4:37 PM` + double tick.
2. Incoming: `Let's go!` — `4:37 PM`.
3. Incoming: `I'm free tonight` — `4:37 PM`.
4. Centred grey date pill: `Today`.
5. Outgoing call log: dark handset in a small dark-green circle; `Voice call` / smaller `32 sec` — `9:00 AM` + double tick.
6. Incoming call log: red handset in a small red circle; `Missed voice call` / smaller `Tap to call back` — `9:01 AM`.
7. Outgoing: `Hey Alex, are you free tonight?👀` — `9:03 AM` + double tick.
8. Incoming: `I'm busy tonight` — `9:03 AM`.
9. Incoming, wider, wraps to two lines (`What about tomorrow? I'm free the` / `whole day!`): `What about tomorrow? I'm free the whole day!` — `9:15 AM`.

## §5 Voice message player bubble
Outgoing, green, wider than the other bubbles; the subject of the screen. Left: solid pink/red circle avatar with a white silhouette, overlapped bottom-right by a small dark circle holding a white microphone. Then a dark right-pointing play triangle. Then a horizontal dotted waveform in dark grey/black with a small solid black progress dot at its left end. Below the waveform, left-aligned: `0:04`. Below in smaller dark text: `Want to read this message with a transcript?`, then on the next line in bolder text `Get started`. Bottom-right: `9:25 AM` + small blue double tick.

## §6 Input bar and home indicator
White rounded input bar: small grey keyboard icon on the left, empty middle, sticker icon and camera icon on the right. To the right of the bar, a round green microphone button. Below, a short thin dark-grey home indicator centred at the bottom edge. No app footer.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Status bar `9:41` | not recorded | not recorded | Unverified |
| 2 | Chat header `Alex Smith` | not recorded | not recorded | Unverified |
| 3 | Text message bubbles | not recorded | not recorded | Unverified |
| 4 | Voice player bubble + waveform (`0:04` is audio length) | not recorded | not recorded | Unverified |
| 5 | Message input bar | not recorded | not recorded | Unverified |
| 6 | Doodle chat background | not recorded | not recorded | Unverified |
| 7 | Screen-to-screen transition (single screen only) | not recorded | not recorded | Unverified |
| 8 | Video | n/a (none on screen) | n/a | Verified |
| 9 | Reduced motion rule present (nothing animates) | n/a | n/a | Verified |
| 10 | Loader (none on screen) | n/a | n/a | Verified |

Counts: verified 3, unverified 7.

## Responsive
The capture is a single phone screen. Keep the 390px phone centred on wide screens; below about 430px let the screen fill the viewport width. Bubbles keep their alignment and wrap naturally.

## What Does Not Exist
No price (no `USD`), testimonials, video, audio playback, iframe, images, H1, bottom tab bar (Chats / Calls / Communities / Settings), keyboard, draft text, send button, unread badge, search, online/typing indicator, loader or cookie banner. The eyes emoji, exact tick colour and battery level are best-effort readings.

## Build
One self-contained `index.html` with inline CSS (inline JavaScript optional; none needed). Doodle background via repeating CSS gradients. All icons inline SVG. The play button is visual only and plays nothing.

## Verify
Check every string and timestamp in order, bubble directions and colours, the player bubble layout, the empty input bar, no H1, and narrow-screen fit. Scan the HTML for external URLs and media tags.
