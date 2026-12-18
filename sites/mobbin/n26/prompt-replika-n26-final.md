# OrbitQuest House — iOS acknowledgement & success screen, "Mindful" fund (1:1 Replica Prompt)

## Role
You are a UI designer and front-end engineer who rebuilds mobile app screens pixel-perfect from a verified specification (live Mobbin observation, 26 Nov 2026, each page loaded twice). You do not guess, add or "improve" anything that is not in the specification.

## Goal
Produce ONE self-contained `index.html` (inline CSS and JS, no external assets) that replicates the OrbitQuest House iOS "Acknowledgement & Success" screen shown on Mobbin — 1:1, all text verbatim in English, colours described in words, and every unobserved animation marked as unverified.

## Rules
- Exact replica, not a redesign. Text verbatim, including demo data.
- Colours: use descriptive colour names in CSS (e.g. pale mint green, light grey, black); never invent hex codes.
- Fonts: generic family only (sans-serif); never invent a font name. The measured Mobbin font ("Saans") belongs to Mobbin's page, not to the app — do not use it.
- One self-contained index.html: inline CSS and JS, no external assets, no images.
- One portrait phone frame centred on a neutral page background. Replicate ONLY the app screen inside the frame — not Mobbin's page chrome (header, breadcrumb "Explore > Mobile > Screens", "Save"/"Copy" buttons, tag pills, "Explore similar screens", footer, floating round white button, "See similar" pill).
- The frame is taller than a normal phone ratio because the screen is tall (the page was scrolled to read the bottom navigation): use about 390 wide with a 390/1010 ratio.
- Animations: replicate only verified ones (there are none); all §8A rows are unverified with duration "not recorded". Any transition duration in the build is a placeholder. Respect prefers-reduced-motion.
- Do not add, remove or fix elements: do not complete the disclaimer sentence cut at "…deducting the OrbitQuest House platform", and do not add a home-indicator bar (none is clearly visible).
- All UI text stays English.
- Every link/button whose target was not observed ("Choose this fund", the five bottom-navigation tabs) gets `data-dead` and goes nowhere.
- The hero illustration is an image: replace it with a descriptive coloured placeholder block (pale green sky with dark green rolling hills).

---

# Replica Specification

## §1 Identity
- App: OrbitQuest House. Mobbin title: "OrbitQuest House iOS Acknowledgement & Success Screen". Mobbin tags: Acknowledgement & Success, Toast, Selecting & Choosing, Setting Up.
- One screen (not a website). Screens after "Choose this fund" and other tabs were not opened and are not built.

## §2 Palette (described, no hex published)
- Whole screen background white. Toast: white card with soft shadow. Hero illustration: stylised green landscape, dark green rolling hills under a pale green sky.
- "Mindful" title black bold; "Ready-made fund" grey; paragraph small grey/dark.
- Estimate card: thin light-grey border, rounded corners. "2.1%" pill pale mint green.
- Columns: "Unfavorable" gold / light brown; "Average" dark teal (bold, larger); "Favorable" teal. Segmented bar below in gold, dark teal, teal (same left-to-right order).
- Disclaimer small grey. "Choose this fund" button teal / dark green with white text. Bottom navigation white bar, active "Investments" teal, other labels black/grey.

## §3 Section order
1. Status bar ("9:41" + status icons)
2. Toast banner
3. Hero illustration
4. Title "Mindful"
5. Subtitle "Ready-made fund"
6. Paragraph
7. "Estimated returns" card
8. Disclaimer (cut)
9. "Choose this fund" button
10. Bottom navigation

## §4 Status bar
- Left "9:41" (the captured time, not live). Right: cellular signal bars, Wi-Fi icon, battery icon.

## §5 Toast banner
- Rounded white card with soft shadow overlapping the top of the hero image.
- Line 1, bold black: "Congrats, you're all set!"
- Line 2, smaller, dark: "Your portfolio is ready. Invest in hundreds of stocks and ETFs from as little as €1."
- Static banner; whether it auto-dismisses is unobserved.

## §6 Hero, title, subtitle, paragraph
- Hero: green landscape placeholder below the toast.
- Title, left-aligned, bold black, large: "Mindful".
- Subtitle, small grey: "Ready-made fund".
- Paragraph, small grey/dark: "This could be a good choice if you're not looking to take a lot of risk, and happy with less potential returns. It's great for those looking to invest towards a mid-term goal, such as saving up for an important purchase."
- Left margin aligned with the card below.

## §7 "Estimated returns" card
- Header: left bold black "Estimated returns"; right "2.1%" in a pale mint pill.
- Small grey text: "If you invest 10.000€ now, in 5 years your returns would be up to:"
- Three columns side by side: "Unfavorable" / "€9,810.00" (gold); "Average" / "€11,100.00" (dark teal, bold, larger); "Favorable" / "€12,740.00" (teal).
- Below: one horizontal segmented bar in gold, dark teal and teal.

## §8 Disclaimer (cut)
- Small grey, verbatim up to the cut: "These returns are before fees, based on moderate market conditions over a 5 year period and aren't a reliable indicator of future performance. You can calculate the net returns by deducting the OrbitQuest House platform" — hidden behind the button below; do not complete it.

## §9 Button
- Full width with side margins, fully rounded, teal / dark green, centred white text: "Choose this fund".

## §10 Bottom navigation
- White bar, five items, small icon above label: "Home" (list/stack icon), "Finances" (bar-chart icon), "Investments" (chart icon, teal, active), "Benefits" (stacked-cards icon), "Cards" (card icon). No home indicator.

## §11 Components and interaction
- No input fields, toggles or checkboxes. No interaction was tested during observation.

## §8A Motion Table

| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Toast "Congrats, you're all set!" appears / auto-dismisses | screen load, toast above hero | Unverified | not recorded |
| 2 | Tap feedback on "Choose this fund" | tap, teal button below disclaimer | Unverified | not recorded |
| 3 | Bottom-navigation tab change | tap, bottom tab bar | Unverified | not recorded |
| 4 | Entrance of the "Estimated returns" card / segmented bar | screen load, estimate card | Unverified | not recorded |
| 5 | Fade-in of the "Mindful" title and paragraph | screen load, content area | Unverified | not recorded |

Verified: 0. Unverified: 5.

## Notes
- Terminal inspection (27 Nov 2026, Mobbin page 453,819 bytes, 5 CSS files) measured only Mobbin's page CSS (default transition 150ms, Saans font, neutral tokens such as #fff, #f0f0f0, #111). The app screen is a static image, so none of these values belong to the app and none fill §8A.
- Not observed: the rest of the disclaimer, toast auto-dismiss, the screen after "Choose this fund", other tab contents, exact hero shape, exact frame and element sizes.

## Responsive
- Only the phone capture was observed. The frame stays centred and shrinks to the viewport width on narrow screens (min(390px, 94vw)); tablet and desktop are not verified.
