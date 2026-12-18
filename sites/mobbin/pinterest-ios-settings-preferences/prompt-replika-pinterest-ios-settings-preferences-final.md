# OrbitQuest Studio — iOS Settings & Preferences (Edit profile) screen (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding one captured mobile app screen from the Mobbin gallery as a faithful static replica.

## Goal
Build one self-contained `index.html` that shows a single iPhone portrait screen (390px wide, rounded frame) centred on a plain white page: the OrbitQuest Studio iOS screen filed under "Settings & Preferences", which is actually an "Edit profile" form. All UI text is English and must be copied verbatim. Record it as captured; do not turn it into a settings list.

## Rules
- Build only this one screen. Do not build the full app, a public homepage, /pricing, /about, /blog, /contact or /careers pages, or any Mobbin gallery chrome.
- Copy text verbatim, do not change numbers, do not invent unobserved content. Add no sections, pages, text, buttons, forms, popups, cookie banners or decoration beyond this spec.
- Copyrighted photos are replaced by a labelled panel and noted as a difference.
- 0 `<video>`, 0 `<img>`, no external resources; draw icons with CSS / inline SVG.
- Colours (visual estimates): white screen background; near-black main text and phone bezel; mid grey secondary text; light grey field borders and "Edit" pill.
- Font: one iOS-like system sans-serif stack (-apple-system, system-ui, sans-serif); bold for headings and field labels, regular for values, smaller grey for secondary text. Rounded phone frame and fields; fully rounded pills.
- Links and buttons have no destination: mark them `data-dead` and make them do nothing.
- No motion was observed inside the screen; mark every motion as unverified or absent. Include a `prefers-reduced-motion` rule.
- Not present: video, audio, map, 3D, embeds, cookie banner, popup, modal, loader, pagination, website navigation/footer.

---

# Replica Specification

## §1 Identity
- Product: OrbitQuest Studio — iOS app. Screen: iOS Settings & Preferences. Mobbin page title and heading: "OrbitQuest Studio Screen". Breadcrumb: "Explore > Mobile > Screens". Tags: "Settings & Preferences", "Edit", "Editing Profile", "Uploading & Downloading".
- Observed 26 Nov 2026; screen language English; no login or paywall.
- The captured screen is an "Edit profile" form, not a settings list — recorded as is.

## §2 Layout
- One portrait phone screen, content in a single vertical column. iOS status bar inside the capture: "9:41" top left; signal, Wi-Fi and battery top right.

## §3 Sections (top to bottom)
1. Status bar: "9:41" left; signal, Wi-Fi, battery right.
2. Header: "✕" (close) left, "Save" right, heading "Edit profile" centred.
3. Privacy note (observation summary, not verbatim): details added here are visible to anyone who can view the profile. Show the summary and mark it as such.
4. Circular profile photo (a person in blue holding yellow flowers), replaced by a labelled panel, with a grey pill "Edit" below.
5. Field "Name" — "Alex Smith".
6. Field "Username" — "alexsmithmobbin4".
7. Row "About" — placeholder "Tell your story" with chevron ">".
8. Field "Website" — "Add a link to drive traffic to your site".
9. Label "Pronouns" at the very bottom edge with no visible value — the capture ends there; show the label only.
- No prices, balances, numbers or currency symbols anywhere.

## §4 Mobbin context (not part of the app screen; not built)
- Header "MCP", "Customers", "Pricing", "Log in", "Join for free"; breadcrumb "Explore / Mobile / Screens"; "Save", "Copy", "See similar"; footer note "© Mobbin 2018–2026."; "Explore similar screens" listing other apps' edit-profile screens.

## §5 Components and states
- All components are static in the captured image; taps were not tested. Empty, loading, error, hover and disabled states were not observed. Implied flow (edit fields, tap "Save") is not built as a working flow.

## §6 Measured page CSS (Mobbin platform only, not the app)
- Font "saans"; token colours #141414, #212121, #717171/#747474, #D0D0D0/#E0E0E0/#E7E7E7, #F0F0F0/#F4F4F4/#F5F5F5, accent #FFE500. Default transition 150ms cubic-bezier(.4,0,.2,1); enter/exit 100ms ease-out; slide 300ms cubic-bezier(.87,0,.13,1); fade-out 300ms ease-out; spinner 800ms linear; shimmer 2.5s ease-in-out; pulse 1.5s ease-in-out; navbar 200ms linear; dot loader 750ms; flash 1s ease-in-out; spin 5s linear. Screen frame max 420px; breakpoints 720/840/1024/1280/1536/1920px; prefers-reduced-motion present. These belong to Mobbin's page, not the captured screen.

## §7 Uncertain
- Value under "Pronouns" is cropped and not invented. Privacy note text is a summary, not verbatim. Exact keyframes cannot be read; all §8A durations are "not recorded".

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Click "See similar" | Click | Unverified | not recorded |
| 2 | Click "Save" / "Copy" | Click | Unverified | not recorded |
| 3 | Click an "Explore similar screens" card | Click | Unverified | not recorded |
| 4 | Click Mobbin header links ("MCP", "Customers", "Pricing", "Log in", "Join for free") | Click | Unverified | not recorded |
| 5 | Tap "Save", "Edit", the "About" row and the "Pronouns" field | Tap | Unverified | not recorded |
| 6 | Tap the "Name", "Username" and "Website" fields | Tap | Unverified | not recorded |
| 7 | Hover effect (Mobbin page elements only) | Hover | Unverified | 150ms cubic-bezier(.4,0,.2,1) |
| 8 | Mobbin page mobile layout | Resize | Unverified | not recorded |
| 9 | Loader / preloader | Page load | Absent | — |
| 10 | Video / autoplay player | Page load | Absent | — |
| 11 | Pop-up | Page load | Absent | — |
| 12 | Modal | Page load | Absent | — |
| 13 | Marquee | Page load | Absent | — |
| 14 | Animated counter | Scroll | Absent | — |
| 15 | Typing effect | Page load | Absent | — |
| 16 | Carousel | Page load | Absent | — |
| 17 | Card / number entrance animation | Page load | Absent | — |
| 18 | Autoplay | Page load | Absent | — |

## Responsive
- Observed only as one portrait iOS screen; no desktop or tablet version. Build at 390px phone width inside a phone frame; on narrow viewports the frame scales to the viewport width.
