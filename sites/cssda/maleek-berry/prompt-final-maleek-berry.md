# Alder Systems 62 — Music Artist Official Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds dark, poster-led music artist sites with a fixed centred wordmark, edge-pinned navigation and a tour modal.

## Goal
Build a 1:1 replica of the Alder Systems 62 official site (aldersystems62.example), page title "Alder Systems 62 | Official Website", a fictional recording artist. One `index.html` with the home view and a Contact view (`#/contact`). English copy verbatim.

## Rules
- The home view has no H1. No cookie banner, sign-in wall or bot check.
- The tour modal appears after the first scroll, is fixed in the centre and is never closed in the observation (keep a "×" control that works in the build).
- Colours: background #111, text #f2f2f2, accent orange #ea580c, teal #0f766e (album gradient). Icons in the style of Material Icons (draw with inline SVG); body font inherits a generic sans.
- The background video is built as a labelled gradient panel, never a `<video>` tag. Playlist entries are links with placeholder thumbnails.
- No testimonials, products, prices.

---

# Replica Specification

## §1 Identity
Alder Systems 62 — "ALDER ROOM". A splash reading "ALDER ROOM" shows on black before the dark home view.

## §2 Fixed chrome
Wordmark "Alder Systems 62" top centre. Nav "BIO", "NEWS", "EVENTS", "JOIN VIP", "CONTACT" — horizontal top right at first, vertical stack on the right after scrolling. Bottom left "KONNECT" / "MUSIC" + a "volume_off" icon. Bottom right "VIDEOS". An up arrow bottom centre (back to top).

## §3 Hero background
Dark and empty on first load; after scrolling it becomes a blurred portrait; after reload a blurred teal/orange gradient.

## §4 Tour modal
"Alder Systems 62 LIVE" / "One Night Special" with "×". Dates: "22 NOV" "THE LANTERN ROOM NORTHPORT"; "25 NOV" "HALCYON HALL EASTBRIDGE"; "27 NOV" "AMBER LUX WESTFIELD"; "20 DEC" "SUNFIELD FEST KORALI"; "TBA MARENO TBA".

## §5 Album panel (reload variant)
Cover reading "Alder Systems 62" / "Where the Tide Holds", figure in a fur coat on an orange background, over the blurred teal/orange gradient.

## §6 Playlist
H2 "PLAYLIST" (with playlist icon), 17 titles: "Quiet Hours", "Northbound (Audio Video)", "Coastline (cover)", "Distant", "Glass Room (Official Visualiser)", "Brightside", "Hold On Longer", "Give Me Light", "Sola Marina", "On My Mind Again", "On My Mind Again (Audio Visual)", "Tell Me Soon", "Been Waiting", "Harbour Nights", "4 You", "Kontrolla", "For The Crew".

## §7 Footer
"SOCIALS": "TWITTER", "INSTAGRAM", "FACEBOOK", "YOUTUBE". "LISTEN": "MUSIC STORE", "HIFI STREAM", "PLAY STORE", "STREAM APP". "© 2026 Alder Systems 62's Room." "Built by Two Lanes Studio".

## §8 Contact view
H1 "CONTACT". "Bookings: UK/EU" hello@aldersystems62.example; "US/CA" hello@aldersystems62.example; "General Enquiries:" hello@aldersystems62.example. Under it the unrendered shortcode shown as plain text: [form-plugin id="441" title="Enquiry Form"].

## §9 404
Other paths: H1 "404 / PAGE NOT FOUND." + "This page is not available, use the navigation links or click here to continue." (not built).

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Tour modal fixed centre | not recorded | — | unverified |
| 2 | Background video loop | autoplay loop muted | — | verified (built as panel) |
| 3 | Splash → dark home | not recorded | — | unverified |
| 4 | Nav horizontal → vertical | not recorded | — | unverified |
| 5 | Background dark → portrait → gradient | not recorded | — | unverified |
| 6 | Content image show | 0.4s | — | verified |
| 7 | Opacity transition | 0.2s | ease | verified |

## Responsive
Not verified; on narrow screens the nav collapses to a vertical list on the right and the modal fills the width.

## What Does Not Exist
H1 on home, testimonials, products, prices, working contact form, video element.

## Build
One `index.html`, inline CSS/JS, splash, modal shown after first scroll, nav switches to vertical on scroll, `#/contact` view, prefers-reduced-motion support.

## Verify
- No H1 on home; the tour modal lists five dates verbatim.
- Playlist has 17 titles; footer lines are verbatim.
- No external requests or media tags.
