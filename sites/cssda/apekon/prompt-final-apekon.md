# Ridgeline West — Digital Product Studio (1:1 Replica Prompt)

## Role
You are a senior UI designer and front-end developer who rebuilds websites as faithful 1:1 replicas.

## Goal
Rebuild the Ridgeline West site (https://ridgelinewest.example), a black, single-page digital product strategy and engineering studio with a shared 404 page, exactly as specified below. Build only from this specification.

## Rules
1. Copy text verbatim, including casing and punctuation.
2. Service and experience descriptions were not recorded verbatim; show titles and counters only, never invent copy.
3. The cookie banner exists on every page: build it, non-blocking, bottom right.
4. Views: homepage and the 404 page (/pricing, /about, /blog, /careers). /contact jumps to the footer.
5. Replace the WebGL sphere with an inline SVG wireframe sphere; the founder portrait with a CSS placeholder. No video or audio ("Play music" is a label only).
6. Use a geometric sans generic stack.
7. Only animate what §8A lists.

---

# Replica Specification

## §1 Identity
- Name: Ridgeline West; wordmark "ridgelíne". Tab title "Ridgeline West | Digital Product Strategy & Engineering"; 404 tab "Page not found | Ridgeline West".

## §2 Palette and Typography
- Background #121212, text #FAFAFA, greys #333333 / #CCCCCC, dimmed text rgba(250,250,250,.55).
- Geometric sans throughout; container max 1920px.

## §3 Header
- Wordmark "ridgelíne"; vertical nav ABOUT / SERVICES / PRODUCTS / EXPERIENCE / CONTACT; badge "W. Nominee".

## §4 Hero (pinned, sticky top 0)
- Rotating wireframe sphere; H1 "We turn ambitious ideas into scalable digital products through strategy, engineering and research."; sub-copy "From AI that writes like you to interfaces controlled by your thoughts."; "Scroll the page for me"; button "TAKE THE TOUR"; "Play music" · "Accessibility settings".

## §5 Point of view
- Label "POINT OF VIEW", H2 "We see the business behind the technology."; H2 "The thinking. The build. The way forward."; eight numbered services 01–08 with counter "01 / 08" … "08 / 08".

## §6 Selected products
- Label "SELECTED PRODUCTS", H2 "Selected products"; cards: "Ridgeline West Studio" IN DEVELOPMENT, "Templora.example" BETA FREE, "ScribeSpec" IN DEVELOPMENT; schematic visual placeholder.

## §7 Experience
- Label "EXPERIENCE", counter "01/07", H2 "Experience across industries"; seven groups with four items each.

## §8 Founder
- Label "FROM THE FOUNDER", H2 "From the founder"; portrait panel with very large H3 "Andreas Zoravel" overlapping it.

## §9 Footer
- H2 "Get in touch"; giant "hello@ridgelinewest.example" + "Copy email"; "TAKE THE TOUR AGAIN"; INSTAGRAM / LINKEDIN / FACEBOOK; TERMS / PRIVACY / COOKIES; "©2026 Ridgeline West". No phone or address.

## §10 Cookie banner
- "Analytics and marketing cookies stay off unless you allow them." + "Privacy policy" + "Reject all" / "Accept all" / "Customize".

## §11 404
- Giant "404"; H1 "This page doesn’t exist, or it has moved."; label "PAGE NOT FOUND".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Sphere float | 6s infinite | cubic-bezier(.76,0,.24,1) | Verified |
| 2 | Ticker | 9s infinite | linear | Verified |
| 3 | Scroll arrow cycle | 2.6s infinite | cubic-bezier(.76,0,.24,1) | Verified |
| 4 | Header wordmark language swap | 3s | cubic-bezier(.22,1,.36,1) | Verified |
| 5 | Letter roll | .6s, 35ms step | cubic-bezier(.22,1,.36,1) | Verified |
| 6 | Opacity/transform reveal | .5s | cubic-bezier(.22,1,.36,1) | Verified |
| 7 | Loader "Ridgeline West" + % | not recorded | — | Verified (not built) |
| 8 | Hero pinned sticky | — | — | Verified |

## Responsive
- Breakpoints max 767/899/1024px. Only desktop observed.

## What Does Not Exist
- No prices, forms, phone, address, video. Source has no reduced-motion rules (replica adds them).

## Build
- One self-contained index.html, inline CSS/JS, SVG sphere, CSS placeholders, reduced-motion support.

## Verify
- All headings present; counters update; cookie banner buttons dismiss it; Copy email copies the address; 404 view reachable; no external requests.
