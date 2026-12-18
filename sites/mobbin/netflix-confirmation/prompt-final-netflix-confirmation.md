# Bramble Labs 19 — Cancel membership screen (1:1 Replica Prompt)

## Role
You are a front-end developer who rebuilds a single mobile app screen exactly 1:1 from a static Mobbin capture, adding and changing nothing.

## Goal
Build one self-contained `index.html`: a tall phone frame (390px wide, rounded top corners only, dark bezel; the bottom of the capture is cut off) centred on a white page, showing the Bramble Labs 19 iOS "Cancel" screen. All UI text is English and copied verbatim.

## Rules
- Build only the phone screen: Mobbin chrome (page title, breadcrumb "Explore > Mobile > Screens", "Save"/"Copy" buttons, tag chips, "See similar" pill, "Explore similar screens") is NOT screen content and is not built.
- Copy every UI string verbatim (spelling, case and punctuation as shown).
- No `<img>`, `<video>`, `<audio>`, `<iframe>`; no external resources of any kind. Icons, artwork and illustrations are drawn with inline SVG or CSS shapes.
- Links and buttons have no verified target: give them `data-dead` so they do nothing.
- Use a generic system sans-serif font stack; no web fonts.
- No motion was observed on the static capture; add no animation. Include a `prefers-reduced-motion` rule anyway.
- Source note: the CSS downloaded from the Mobbin page belongs to Mobbin (font "saans", page animations such as slide-down/up .3s, shimmer 2.5s, pulse 1.5s, spin 5s), not to this screen, and is not used for the motion table.
- H1 is "Cancel" (the main screen title).
- This is NOT a success screen: do not add a checkmark, confirmation message, confirmation number, account name, email, price or end date.
- Posters are photos in the source: build them as CSS colour blocks with their titles as text.
- The third poster row is cut off in the source image: build it cut off as is; do not complete it.
- No home indicator, no bottom navigation, no tab bar, search field or profile icon.
- Colours in words: black status bar, header and "Finish Cancellation" button; red uppercase wordmark and red "New Season" labels; white cards; white status text/icons and poster titles; very light grey page background; light grey "Return to watching" button; black headings and button text; dark grey body text.

---

# Replica Specification

## §1 Screen structure
Tall portrait screenshot: black status bar and Bramble Labs 19 header at the top; the cancellation card in the upper middle; the "What to watch before you leave" card below it filling the rest of the visible screen, with heading, button and poster grid stacked and centred. The image bottom has no rounded corners, no home indicator and no bottom navigation; it ends in the middle of the posters.

## §2 Status bar and header
- Status bar (black background, white text/icons): "9:41" top left; cellular bars, Wi-Fi and battery top right.
- App header (black): white left-pointing back chevron on the left; "Bramble Labs 19" in red capitals, centred; on the right a white "X" inside a dark grey circular button.
- No app footer.

## §3 Content
- Background below the header: very light grey / off-white.
- Card 1 — white, rounded, thin light grey border, generous padding:
  - Bold black heading, left aligned: "Cancel" (H1).
  - Top right of the same card: a small dark horizontal dash/minus (collapse control).
  - Regular dark grey body text: "Cancelling your membership means losing access to personalised recommendations."
  - Full-width black rounded button with white text: "Finish Cancellation".
- Gap, then Card 2 — white, rounded, thin light grey border:
  - Bold black centred heading: "What to watch before you leave".
  - Light grey rounded button with black text, inset from the card edges: "Return to watching".
  - Three-column grid of portrait poster thumbnails with small gaps:
    - Row 1 left: photo of a man in a police uniform; "Harbor Precinct", then red "New Season", then white/light grey "Coming Soon".
    - Row 1 middle: anime-style poster of a girl; "Starlit Oath", then white "Recently Added".
    - Row 1 right: woman in period dress; "Ashworth Hall", then red "New Season".
    - Row 2 left: robot-like figure; white "Gears + Ghosts".
    - Row 2 middle: dark poster; white "Dark Glass".
    - Row 2 right: two young people; white "Turned Around", then white "Recently Added".
    - Row 3 (cut off) left: young man outdoors; white "HOW TO RAISE A WYVERN" at the top.
    - Row 3 middle: two smiling people; partly readable white "brick…" (title "brick-ish").
    - Row 3 right: two people in green/yellow shirts; white "Somebody" below.
- No logo or illustration other than the wordmark and the poster photos.

## §4 Text inventory
"9:41", "Bramble Labs 19", "Cancel", "Cancelling your membership means losing access to personalised recommendations.", "Finish Cancellation", "What to watch before you leave", "Return to watching", "Harbor Precinct", "New Season", "Coming Soon", "Starlit Oath", "Recently Added", "Ashworth Hall", "New Season", "Gears + Ghosts", "Dark Glass", "Turned Around", "Recently Added", "HOW TO RAISE A WYVERN", "brick…" (partial), "Somebody". No other words appear on the phone screen.

## §5 Notes
- Mobbin labels (not built): title "Bramble Labs 19 iOS Bramble Labs 19 Screen", breadcrumb "Explore > Mobile > Screens", tags "Bramble Labs 19", "Cancel", "Canceling Subscription".
- Only roughly the top half to two thirds of the third poster row is visible; the image ends abruptly on a straight edge, so whatever follows on the real screen is unknown and is not completed.
- The middle bottom poster is only partly readable ("brick…"); its full title and any label below cannot be read with certainty.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|--------|---------|--------|----------|
| 1 | Status bar "9:41" | none (static) | Not verified | not recorded |
| 2 | Header "Bramble Labs 19" | none (static) | Not verified | not recorded |
| 3 | "Cancel" card and "Finish Cancellation" button | none (static) | Not verified | not recorded |
| 4 | "What to watch before you leave" card | none (static) | Not verified | not recorded |
| 5 | Poster grid rows 1–2 | none (static) | Not verified | not recorded |
| 6 | Poster grid row 3 (cut off in source) | none (static) | Not verified | not recorded |
| 7 | Screen-to-screen transition (one screen only) | not observed | Not verified | not recorded |
| 8 | Video (0 `<video>` in the build; none on screen) | n/a | Verified | n/a |
| 9 | prefers-reduced-motion rule present (nothing to reduce) | n/a | Verified | n/a |
| 10 | Loader (none on screen) | n/a | Verified | n/a |

## Responsive
Single phone screen. Below 420px viewport width the frame fills the width; the screen layout itself does not change.
