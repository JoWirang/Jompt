# ArcadeNine Craft — iOS Song & Podcast Detail (1:1 Replica Prompt)

## Role
You are a UI designer and front-end engineer expert at recreating mobile app screens pixel-perfect. You rebuild an iOS app screen from a detailed specification verified by live observation on Mobbin (26 Nov 2026, source: arcadeninecraft.example). You do not guess, add or "fix" anything that is not in the specification.

## Goal
Produce ONE self-contained `index.html` (inline CSS & JS, no external assets) replicating the "ArcadeNine Craft" iOS Song & Podcast Detail screen shown on Mobbin — 1:1, ALL text verbatim in English, ALL colours described in words, and every unobserved animation marked UNOBSERVED.

## Rules
- Exact replica, not a redesign.
- Verbatim text, including demo data, reproduced exactly as placeholder/demo content.
- Colours: use descriptive colour names in CSS (e.g. salmon, light grey, black); never invent hex codes.
- Fonts: generic families only (sans-serif); never invent font names.
- One self-contained index.html: inline CSS & JS, no external assets, no images, no previews.
- One portrait phone frame centred on a neutral (light grey) page; replicate ONLY the app screen inside the frame — do NOT replicate Mobbin's page chrome (header, breadcrumb, Save/Copy buttons, tag pills, footer, floating white round button, "See similar" pill).
- Animation: replicate only verified motion; unobserved motion is marked UNOBSERVED with duration "not recorded".
- Do not add, remove or "fix" elements — no extra buttons, fields, or home-indicator bar (no clear home indicator is visible in this capture).
- Transition durations in the build are placeholders and must be recorded as placeholders in the difference report.
- Links/buttons whose target is unobserved (close "×", "Start listening") get the `data-dead` attribute and navigate nowhere.
- Be honest about what is unverified: open questions in the spec must not be resolved by invention.
- Static capture: every animation whose movement is not visible is UNOBSERVED.
- Include a `prefers-reduced-motion` rule.
- Measured CSS on the Mobbin page (its font, colour tokens, durations) belongs to Mobbin's chrome, NOT to the app — do not use it.

---

# Replica Specification

## §1 Identity
- App name: ArcadeNine Craft. Type: iOS app screen — song & podcast detail (one screen).
- Mobbin title: "ArcadeNine Craft iOS Song & Podcast Detail Screen". Mobbin tags: Song & Podcast Detail, Illustration, Listening to Audio.
- Other screens (e.g. the audio player after tapping "Start listening") were not opened — UNOBSERVED. No login is needed.

## §2 Palette (described, no hex published)
- Top illustration: coral red / salmon background with an abstract dark red / burgundy building in the centre.
- Close button "×": white rounded square with a black "×".
- Background below the illustration: white.
- Label "HISTORY • 11m": grey, uppercase.
- Title: black, bold. Body: black / dark grey, regular.
- "Start listening" button: bright purple, white text.
- Status bar icons: black over the illustration.

## §3 Typography (described, no font names published)
- Clean modern sans-serif. Label small, grey, all caps. Title bold, black, large, two lines. Body regular, left-aligned. Button text white, centred. Font weights are not guessed.

## §4 Layout
- Portrait phone frame with rounded corners, centred on the page.
- Status bar at the very top over the illustration.
- Full-bleed illustration filling roughly the top half of the phone.
- White close button "×" at the top right of the illustration, below the status bar.
- Below the illustration: white background with label, title and body with generous left/right margins.
- Full-width, very rounded "Start listening" button near the bottom, with white space below it to the rounded frame edge.
- No clearly visible home-indicator bar. Exact frame and element sizes were not measured.

## §5 Status bar
- Left: "9:41" (the time in the screenshot, not live). Right: cellular signal bars, Wi-Fi icon, battery — black.

## §6 Top illustration
- Full-bleed, about the top half. Coral red / salmon background; abstract dark red / burgundy building in the centre with columns and round arches. Built as a descriptive coloured placeholder block, not an image.
- Close button: small white rounded square with a black "×", top right, below the status bar.

## §7 Content
- Label: "HISTORY • 11m"
- Title (two lines): "How do empires collapse from within?"
- Body: "Empires project power. But history shows they often fall from within. This piece explores three major empires — Rome, the Qing Dynasty, and the Soviet Union — and explains how debt, governance breakdown, and internal disillusionment made collapse inevitable."
- Button: "Start listening"
- No other buttons, fields, toggles or links on the screen.

## §8 Components & interaction
- Close "×": looks tappable; target not seen — UNOBSERVED.
- "Start listening": looks tappable; the next screen (audio player) was not opened — UNOBSERVED.
- No interaction was tested during observation. Scrolling: no extra content visible — UNOBSERVED.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
| --- | --- | --- | --- | --- |
| 1 | Tap feedback on "Start listening" | Tap — purple button near bottom | UNOBSERVED | not recorded |
| 2 | Tap feedback on close "×" | Tap — top right of illustration | UNOBSERVED | not recorded |
| 3 | Transition to the audio player after "Start listening" | Tap — next screen | UNOBSERVED | not recorded |
| 4 | Building illustration movement (if any) | Screen load — top illustration | UNOBSERVED | not recorded |
| 5 | Appear / fade-in of label, title and body on load | Screen load — white content area | UNOBSERVED | not recorded |

Documented: 0 motions. Unobserved: 5.

## §9 Not present
- No home-indicator bar; no buttons, fields, toggles, checkboxes or links other than "×" and "Start listening"; no Mobbin chrome inside the replica; no audio player screen.

## Responsive
- Only the portrait phone capture was observed; frame size was not measured. Tablet and desktop: not verified. The page must stay tidy at different widths, with the phone frame portrait and centred.
