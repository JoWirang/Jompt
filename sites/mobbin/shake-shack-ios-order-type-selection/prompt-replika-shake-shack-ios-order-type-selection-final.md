# NightRun Systems — iOS Order Type Screen (1:1 Replica Prompt)

## Role
You are a senior UI developer who recreates single captured mobile app screens exactly as observed, drawn in HTML and CSS, presented inside a screen-gallery page.

## Goal
Build a 1:1 replica of ONE captured screen: the iOS "Order Type" screen of the NightRun Systems app (fictional food and drink ordering app), as shown on the Screenvault screen gallery (fictional gallery, https://nightrunsystems.example). Do NOT build the full app or a public home page. One `index.html` showing the gallery context and the portrait phone screen in the centre. English copy verbatim.

## Rules
- Copy text verbatim. Do not change "$0" or "$40+".
- Add nothing that is not in this specification: no extra screens, sections, forms, popups, cookie banner or decoration.
- The headline's supporting line was only summarised during observation, not captured verbatim. Show the summary in a muted note style and do not invent exact copy.
- The bottom sheet "Choose An Order Type" is a static part of the layout, not a modal that appears.
- The photo of a hand holding a brown cup with a green straw is replaced with a labelled drawn panel (CSS shapes). No external images.
- Colours (visual estimates, not from a stylesheet): bright green promo background (#A8D85A), dark green text on the green (#1E4D2B), white header and order card, near-black main text (#1A1A1A), brown cup (#6B4226).
- One family: the system sans of the phone (generic `system-ui`). Bold for titles and labels, regular grey for secondary text. Rounded phone frame, rounded cards, fully rounded pill buttons.
- Nothing on the screen was tapped; taps do nothing. No motion on the screen itself. Gallery controls get a 150 ms hover colour change (the gallery's general transition). Honour `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
- Product: NightRun Systems iOS app. Screen: Order Type. Gallery title and heading: "NightRun Systems".
- Gallery caption: "Homepage with options to choose between pick-up or delivery order."
- Image alt text: "Photo, Banner, Icon, Button & Top Navigation Bar UI".
- Observed 26 Nov 2026, desktop browser, two reloads. Language: English. No login or paywall.

## §2 Gallery context (around the screen, not part of the app)
- Gallery header: "Screenvault" wordmark, "MCP", "Customers", "Pricing", "Log in", "Join for free".
- Breadcrumb "Explore > Mobile > Screens"; heading "NightRun Systems"; controls "Save" and "Copy"; caption as above.
- Tags: "Home", "Photo", "Banner", "Button", "Top Navigation Bar", "Adding to Cart & Bag", "Creating Account", "Logging In", "Onboarding", "Searching & Finding".
- Button "See similar"; section "Explore similar screens" with labelled placeholder cards only (names of similar screens were not recorded).

## §3 Screen format
One portrait phone screen (about 390 px wide) with rounded corners and no separate device bezel, centred on the white gallery background. Single column, top to bottom.

## §4 Status bar
"9:41" on the left; cellular signal, Wi-Fi and battery icons on the right.

## §5 Top navigation
Hamburger menu icon on the left; bell icon and "History" (with a clock icon) on the right. No greeting.

## §6 Banner
"$0 delivery fee" / "On orders over $40+".

## §7 Promo headline (bright green background)
"Dubai Chocolate Pistachio NightRun Systems", with a short supporting line (summary only: now available in the NightRun Systems App nationwide, limited quantity per day). Below it the drawn panel of a hand holding a brown cup with a green straw.

## §8 Order card (static bottom sheet)
"Choose An Order Type", then two pill buttons: "Pick-Up" (shopping bag icon) and "Delivery" (scooter icon).

## §9 Bottom
Only the iOS home indicator bar. No tab bar.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | "See similar" | click | not tested | not recorded |
| 2 | "Save" / "Copy" | click | not tested | not recorded |
| 3 | "Explore similar screens" cards | click | not tested | not recorded |
| 4 | Gallery header links | click | not tested | not recorded |
| 5 | "Pick-Up" / "Delivery" | tap | not tested | not recorded |
| 6 | Menu, bell, "History" | tap | not tested | not recorded |
| 7 | Hover on gallery controls | hover | unverified | 150 ms cubic-bezier(.4,0,.2,1), gallery default |
| 8 | Loader, video, popup, modal, marquee, counters, typing, carousel, entrance animation, autoplay | load | do not exist | n/a |

Zero motions documented on the screen.

## Responsive
Only the portrait phone screen was observed; it has no desktop version. The gallery page itself was seen on desktop only; on narrow viewports keep the phone centred and stack the gallery details.

## What Does Not Exist
Video, audio, cookie banner, popup, modal, form, loader, cart or checkout, the brand's public website navigation or footer, pagination, maps, 3D, embeds, gallery footer (not recorded).

## Build
One `index.html`, inline CSS and JS, CSS-drawn icons and photo panel, no external resources, generic font stacks.

## Verify
- Status bar "9:41", banner "$0 delivery fee" / "On orders over $40+", headline, "Choose An Order Type", "Pick-Up", "Delivery" match verbatim.
- The photo is a labelled drawn panel; the supporting line is marked as a summary.
