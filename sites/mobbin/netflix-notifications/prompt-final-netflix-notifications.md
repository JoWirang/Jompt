# Bramble Labs 63 — Notifications screen (1:1 Replica Prompt)

## Role
You are a front-end developer who rebuilds a single mobile app screen exactly 1:1 from a static Mobbin capture, adding and changing nothing.

## Goal
Build one self-contained `index.html`: a phone frame (390px wide, rounded corners) centred on a white page, showing the Bramble Labs 63 iOS notifications screen in black. All UI text is English and copied verbatim.

## Rules
- Build only the phone screen: Mobbin chrome (page title, breadcrumb "Explore > Mobile > Screens", "Save"/"Copy" buttons, tag chips, "See similar" pill, "Explore similar screens") is NOT screen content and is not built.
- Copy every UI string verbatim (spelling, case and punctuation as shown).
- No `<img>`, `<video>`, `<audio>`, `<iframe>`; no external resources of any kind. Icons, artwork and illustrations are drawn with inline SVG or CSS shapes.
- Links and buttons have no verified target: give them `data-dead` so they do nothing.
- Use a generic system sans-serif font stack; no web fonts.
- No motion was observed on the static capture; add no animation. Include a `prefers-reduced-motion` rule anyway.
- Source note: the CSS downloaded from the Mobbin page belongs to Mobbin (font "saans", page animations such as slide-down/up .3s, shimmer 2.5s, pulse 1.5s, spin 5s), not to this screen, and is not used for the motion table.
- H1 is "Bramble Labs 63" (the large screen heading).
- Thumbnails are artwork: build them as CSS colour blocks with title text, no images.
- The "My Bramble Labs 63" tab is selected, with a small red dot under its label and no badge number.
- The middle tab icon (two overlapping squares) is an approximation from the report.
- Do not add a search field, bell, settings icon, filters, "Mark all as read", "Play"/"Remind me" buttons, other notification sections ("Earlier", "This week"), a fifth notification, a home indicator, keyboard, popups, banners or toasts.
- Colours in words: black screen; white primary text; light grey secondary text; mid grey dates; grey "New" label; dark charcoal tab bar lighter than the content; grey unselected tabs; bright blue selected avatar with a white face, white label and red dot.

---

# Replica Specification

## §1 Screen structure
Tall portrait screenshot: black status bar with a camera pill at the top; black header "Bramble Labs 63"; large white heading "Bramble Labs 63" plus the label "New"; four notification rows grouped tightly near the top; a large empty black gap; a three-tab bar fixed at the bottom.

## §2 Status bar, header and tab bar
- Status bar: black. Left: white "9:41". Centre: black pill-shaped camera pill. Right, white: cellular bars, Wi-Fi fan and an almost full battery. No carrier name, no other icons.
- App header: black. Left: white back chevron "<". Centre, medium-weight white text: "Bramble Labs 63". Nothing on the right.
- Bottom tab bar: dark charcoal bar across the screen with three evenly spaced tabs, icon above a small label: left, grey outlined house icon, "Home" (grey); middle, small grey outline of two overlapping squares, "New & Hot" (grey); right, bright blue square with a white smiling face, "My Bramble Labs 63" (white, selected) with a small red dot right under the label. No badge number. No white home indicator bar at the very bottom.

## §3 Content
- Heading below the header, left aligned, large bold white: "Bramble Labs 63" (H1). Directly below, small grey text: "New" (the only visible section label).
- Notification list — 4 items, each a row with a square thumbnail on the left (about a quarter of the width) and three text lines on the right. No dividers, buttons or action controls:
  1. Thumbnail: bright pink/magenta gradient with white lowercase "what i love about june" ("about" in a script/handwritten style). Text: "Coming 11 February" (white, bold) / "Play the trailer" (light grey) / "Today" (smaller, mid grey).
  2. Thumbnail: red-to-black gradient, a white "S" logo on top and large white capitals "SLAM". Text: "Now available" / "Live episode" / "Today".
  3. Thumbnail: dark/black with stacked white text "THE HARBOR COUNSEL". Text: "Top 10 TV Series: United States" / "See what's popular." / "Yesterday".
  4. Thumbnail: white background, small red "B" top left, a black line calendar/notepad icon in the middle and a small red sparkle/star. Text: "Bramble Labs 63 Lookahead" / "Explore what's coming soon." / "Feb 07".
- After the fourth item, roughly the lower half of the screen is plain empty black space.

## §4 Text inventory
"9:41", "Bramble Labs 63" (header), "Bramble Labs 63" (H1), "New", "what i love about june", "Coming 11 February", "Play the trailer", "Today", "SLAM", "Now available", "Live episode", "Today", "THE HARBOR COUNSEL", "Top 10 TV Series: United States", "See what's popular.", "Yesterday", "Bramble Labs 63 Lookahead", "Explore what's coming soon.", "Feb 07", "Home", "New & Hot", "My Bramble Labs 63". No other words appear on the phone screen.

## §5 Notes
- Mobbin labels (not built): title "Bramble Labs 63 iOS Bramble Labs 63 Screen", breadcrumb "Explore > Mobile > Screens", tag "Date & Time".
- The only interactive-looking elements are the back chevron and the three bottom tabs.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|--------|---------|--------|----------|
| 1 | Status bar "9:41" and camera pill | none (static) | Not verified | not recorded |
| 2 | Header "Bramble Labs 63" | none (static) | Not verified | not recorded |
| 3 | Heading "Bramble Labs 63" and label "New" | none (static) | Not verified | not recorded |
| 4 | Notification rows 1–2 | none (static) | Not verified | not recorded |
| 5 | Notification rows 3–4 | none (static) | Not verified | not recorded |
| 6 | Empty black lower area | none (static) | Not verified | not recorded |
| 7 | Screen-to-screen transition (one screen only) | not observed | Not verified | not recorded |
| 8 | Video (0 `<video>` in the build; none on screen) | n/a | Verified | n/a |
| 9 | prefers-reduced-motion rule present (nothing to reduce) | n/a | Verified | n/a |
| 10 | Loader (none on screen) | n/a | Verified | n/a |

## Responsive
Single phone screen. Below 420px viewport width the frame fills the width; the screen layout itself does not change.
