# Solstice Works 65 — iOS onboarding "About you" select screen (1:1 Replica Prompt)

## Role
You are a front-end builder who recreates a single mobile app screen pixel-for-pixel as a static web page.

## Goal
Build one self-contained index.html showing the Solstice Works 65 iOS "About you" onboarding select screen inside an iPhone-sized frame (390px wide, rounded corners) centred on a white page. All English UI text must appear verbatim.

## Rules
- Only the screen content is built; Mobbin page chrome (title, breadcrumb "Explore > Mobile > Screens", "Save"/"Copy" buttons, tags, the "See similar" pill, "Explore similar screens") is NOT built.
- No external resources of any kind: no fonts, images, scripts or stylesheets from the network. Use a generic system sans-serif stack (system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif).
- 0 `<video>`, 0 `<img>`, 0 `<iframe>`; all pictures, logos and icons are drawn with CSS shapes or inline SVG.
- Buttons and links with no real target carry `data-dead` and do nothing.
- Colours below are estimated from the screenshot, not measured from source files.
- No screen motion was observed; every animation in §8A is marked unverified. Include a `prefers-reduced-motion` rule.
- Source inspection note: the downloaded CSS (5 files) belongs to the Mobbin page, not to this screen (font "saans", Mobbin animations such as slide-down/up .3s, shimmer 2.5s, pulse 1.5s, spinner .8s); none of it is used for this screen.
- One H1 only: "About you".
- The logo is a CSS shape (orange circle with a white mascot face and a small orange antenna dot); no wordmark text.
- Do NOT build: checkmarks, radio circles or checkboxes on any option; a home indicator; back or close buttons; a progress indicator or step counter; a "Prefer not to say" option; text fields; a tab bar.

---

# Replica Specification

## §1 Screen structure
- Tall portrait iPhone screenshot, plain white (#FFFFFF) background throughout. Logo at the top, heading, two-line subtitle, question label, three pill options, large empty white space, divider line, bottom button row.

## §2 Status bar
- "9:41" in bold black at top left. Top right: cellular signal (four rising bars), Wi-Fi fan, battery icon almost full. No notch or Dynamic Island; no carrier name or other status icons. No app header, no tab bar, no home indicator.

## §3 Logo and heading
- Logo centred below the status bar: orange circle (~48px) with a white mascot face, small orange antenna dot at the top right.
- H1 (large, bold, black, centred, sans-serif): "About you".
- Subtitle (grey, centred, two lines, break after "your"): "Tell us about yourself to improve your" / "experience on Solstice Works 65".
- Question label (smaller grey, centred): "How do you identify?".

## §4 Options
- Three full-round pills stacked vertically, each ~85% of screen width and ~44px tall, centred text:
  1. "Woman" — white fill, thin light-grey border, dark text.
  2. "Man" — pale blue-grey fill (selected state), thin light-grey border, dark text. The only option that looks selected.
  3. "Non-binary" — white fill, thin light-grey border, dark text.
- Large empty white space (~bottom half of the screen) between "Non-binary" and the bottom row.

## §5 Bottom row
- Thin light-grey horizontal divider above the row.
- Two side-by-side full-round pills (~45% width each, ~44px tall, gap between): "Skip" (white fill, thin light-grey border, medium-grey text) and "Continue" (solid peach/salmon orange fill, white text — the only coloured button).
- A short strip of white below, then the rounded bottom corners.

## §6 Text in reading order
- "9:41", "About you", "Tell us about yourself to improve your experience on Solstice Works 65", "How do you identify?", "Woman", "Man", "Non-binary", "Skip", "Continue". No prices, no forms beyond the buttons, no testimonials.

## §7 Notes
- Mobbin page title: "Solstice Works 65 iOS Select Screen"; tags "Select", "Account Setup", "Tile", "Creating Account", "Onboarding" — not built.
- Whether the missing notch reflects the original device capture or Mobbin cropping cannot be determined.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Status bar "9:41" (static) | none | Unverified | not recorded |
| 2 | Logo (static) | none | Unverified | not recorded |
| 3 | Heading "About you" + subtitle (static) | none | Unverified | not recorded |
| 4 | Label "How do you identify?" (static) | none | Unverified | not recorded |
| 5 | Three option pills (static; "Man" selected) | none | Unverified | not recorded |
| 6 | Bottom buttons "Skip"/"Continue" (static) | none | Unverified | not recorded |
| 7 | Transition between screens (single screen; not observed) | none | Unverified | not recorded |
| 8 | 0 `<video>` in the built HTML (no video on screen) | n/a | Verified | n/a |
| 9 | prefers-reduced-motion rule in the replica (present; no animation to reduce) | n/a | Verified | n/a |
| 10 | Loader (no loader on screen) | n/a | Verified | n/a |

§8A counts: V=3, B=7, X=0.

## Responsive
- The phone frame is 390px wide with rounded corners, centred on a neutral page; below 430px viewport width the frame fills the width and drops its outer shadow and radius.
