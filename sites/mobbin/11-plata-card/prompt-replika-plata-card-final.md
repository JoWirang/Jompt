# SignalBoard Collective — Mobile fintech home/dashboard screen (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer (visual hierarchy, design systems, accessibility). You rebuild one mobile app screen of SignalBoard Collective exactly 1:1: layout, copy, numbers, colours, components and behaviour, without adding, changing or "improving" anything.

## Goal
Rebuild the SignalBoard Collective "Updated Dashboard" screen (credit card / fintech app, captured in the ScreenVault gallery, observed 22 Nov 2026) as one self-contained portrait HTML page at phone width (~390 px), without a phone frame. All numbers are a snapshot of 22 Nov 2026.

## Rules
- Copy text verbatim, keep all-caps as all-caps. Keep the original "TO GET CASHBACK>" exactly.
- Do not change numbers: "$3,470", "$70 Spent in June", "109 partners", "Invite $200".
- Add nothing: no sections, buttons, forms, popups, cookie banners, badges, tickers or arrows beyond the spec.
- The screen is static: no working carousel, accordion or tab navigation.
- One portrait screen stays one screen; no long web page.
- Keep positions: "Nothing due" right of "$3,470"; "Show" in the "Payment dates" row; the sparkle button floats above the centre of the tab bar.
- Headline bold (not heavy); "$3,470" large bold.
- Replace the avatar photo and real card art with generated stand-ins (gradient silhouette, gradient cards).
- Replicate the English app capture, not the brand's Spanish-language live website.
- When unsure, pick the version closest to the capture and do not invent.

---
# Replica Specification

## §1 Identity
SignalBoard Collective — mobile Updated Dashboard. Gallery description: "Dashboard update with transaction details and cashback partners." Screen language English, except "SignalBoard Collective Crédito". No video, audio, maps or 3D.

## §2 Palette and Type
Screen background pale grey-blue #EDF1F5; white cards #FFFFFF with soft thin shadow; ink #111111; secondary grey #8A8F98; "SignalBoard Collective" pill bright orange #FF6A00 with white text; headline gradient #FF7A00 → #FF4D8D → #8B5CF6; orb gradient #3B82F6 → #EF4444; card network thumbnail 1 grey #9AA0A6, thumbnail 2 mint → pale pink #C8F0E0 → #FADCE8; "Show" link purple #7C3AED; active tab orange #FF6A00; "+" badge #FF6A00 → #FF4D8D; "Payment dates" row #F4F6F8. Bold, tight, uppercase sans-serif headline; regular sans labels; large rounded corners.

## §3 Status Bar
Left "9:41"; centre small orange pill "SignalBoard Collective" (white caps). No other status icons recorded.

## §4 Greeting Row
Round avatar (stand-in silhouette); user name blurred in the capture, shown as a blurred grey bar; small orange/pink "+" badge near the name; text "Welcome to SignalBoard Collective".

## §5 Headline
Two lines, bold, tight, uppercase: line 1 black "USE YOUR CARD"; line 2 orange-pink-purple gradient "TO GET CASHBACK>". Nothing else.

## §6 Two Small Tiles
Left tile: gradient word "Cashback" with small multicolour icons below: percent, plane, music note, cutlery. Right tile: "MSI" with "109 partners". White, rounded, side by side.

## §7 Transactions Card
Label "Transactions"; content "$70 Spent in June"; blue-red gradient orb on the right. No individual transaction rows.

## §8 Credit Card Panel
Large bold "$3,470" left; "Nothing due" aligned right. Below: "Available in SignalBoard Collective Crédito". Then two card thumbnails (grey; mint/pink gradient) and a "+" add-card tile. Bottom row on a pale background: "Payment dates" left, purple link "Show" right. No card numbers or due dates.

## §9 Bottom Tab Bar
Five labels: "Home" (orange, active), "Payments", "Invest", "Support", "Invite $200". A round white sparkle/asterisk button floats above the centre.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Text scramble | load | None observed | Not observed |
| 2 | Number count-up ("$3,470", "$70") | load | Static values | Not observed |
| 3 | Gradient animation (headline, orb) | load | Static gradients | Not observed |
| 4 | Tab bar switching | tap | "Home" active; navigation unverified | Not verified |
| 5 | Floating sparkle button | tap | Behaviour unverified | Not verified |
| 6 | Hover | hover | Not applicable on touch | Not observed |
Source was a single static capture: build no animation from this table.

## Responsive
Observed only as one mobile portrait capture. Build phone width only; no desktop or tablet layout. Whether the screen scrolls past the tab bar is unverified.

## What Does Not Exist
No loader; no web header, menu or CTA button; no forms, search, cart, checkout or prices; no transaction rows; no card numbers or due dates; no popups, modals, cookie banners, newsletter or back-to-top; no video, audio, maps, 3D or embeds; no pagination, load-more, filter or sort.

## Build
One self-contained HTML file (inline CSS and JS), portrait phone width, no phone frame. Stand-in gradients for the avatar and card art. Snapshot numbers as listed. System fonts only, no external requests.

## Verify
Compare replica and capture side by side from top to bottom. Report: No. | Screen | Section | Original | Replica | Fix needed | Priority (Critical/High/Medium/Low). Order by damage: architecture, typography and interaction model; missing or invented elements; paraphrased text or changed numbers; small spacing, punctuation and accent-colour details.
