# ArcadeNine Press — iOS Subscription Paywall (1:1 Replica Prompt)

## Role
You are a senior UI designer and front-end developer who rebuilds a single mobile app screen faithfully, without adding or "improving" anything.

## Goal
Rebuild ONE iOS screen of ArcadeNine Press, a fictional journaling app: a full-screen subscription paywall overlay shown during onboarding, with a segmented plan control, headline, three AI feature rows, a price block and a gradient CTA. Output one self-contained portrait `index.html` (phone-width, no device frame, inline CSS and JS only). Prices are a snapshot from 22 Nov 2026.

## Rules
- Copy text verbatim, sentence case (not all caps). The third feature description is truncated: "Get personalized notifications based on your…" — never complete it.
- Do not change prices: "$99.99 annually ($8.33/month)".
- The CTA label was cut off in the capture: render the purple gradient button WITHOUT a label; it does not navigate anywhere.
- The segmented control only switches the visual selection; prices never change (the plan without AI has no recorded price).
- No logo, text or extra elements in the top bar; no fourth feature row; no other prices.
- The live site could not be verified; do not add website content.
- Generic font stacks only. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
ArcadeNine Press iOS app, subscription paywall. Description: "ArcadeNine Press subscription screen with a free trial and feature highlights." Tags: Subscription & Paywall, Segmented Control, Full-Screen Overlay, Onboarding, Scheduling, Subscribing & Upgrading.

## §2 Palette and Type
Off-white background `#F6F6F4`; faint abstract grey shapes `#EAEAE8`; text `#151515`; secondary grey `#909090`; white feature card with dividers `#E5E5E3`; purple gradient `#7C5CFF → #9B7BFF` for the selected pill, "36% off", "AI" badges and the CTA; white sparkle button. One modern sans family: bold large left-aligned headline, regular small grey subtext, medium feature titles. Pill segmented control, ~18 px card radius, rounded CTA, side padding 20–24 px.

## §3 Top Bar
Pill segmented control: "ArcadeNine Press" | "ArcadeNine Press + AI" (selected: purple gradient pill, white text). Close button "X".

## §4 Headline
"Be more productive with ArcadeNine Press" (bold, large, left). Subtext: "with 36% off on ArcadeNine Press's ArcadeNine Press features." with "36% off" in purple. A large faint abstract shape sits behind the headline.

## §5 Feature Card
One white card, three rows, all visible at once, each with a left icon, title, description and a small purple "AI" pill:
1. Pen icon — "Personalized Reflections" — "Get custom prompts based on your focuses by Seneca, Marcus Aurelius, and more"
2. Bulb icon — "Reflective Analysis" — "Use AI to analyze your entries, uncover patterns and get follow-up prompts"
3. Bell icon — "Smart Notifications" — "Get personalized notifications based on your…"

## §6 Price Block
"Yearly + AI" / "$99.99 annually ($8.33/month)" / "Cancel anytime".

## §7 CTA
Full-width rounded purple gradient button, no label. A small white circular sparkle button overlaps its top edge.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Segmented switch | tap | Visual selection only, prices unchanged | Spec only |
| 2 | Close X | tap | Closes the overlay; what follows not observed | Not observed |
| 3 | CTA | tap | No destination | Not observed |
| 4 | Sparkle button | tap | Function not recorded | Not observed |
| 5 | Entrance animation | load | None observed | Not observed |

## Responsive
Observed only as one portrait phone screen. On wider viewports centre a phone-width column (max ~430 px).

## What Does Not Exist
No menu, footer, logo, extra price tiers, fourth feature, CTA label, video, audio, map, cookie banner or dark mode.

## Build
One portrait HTML file from this specification only, with the label-less CTA and verbatim truncation.

## Verify
Compare with the captured screen top to bottom and report: No. | Screen | Block | Source | Replica | Fix | Priority, ordered by impact (structure and interaction first, then missing/invented elements, then text and prices, then spacing).
