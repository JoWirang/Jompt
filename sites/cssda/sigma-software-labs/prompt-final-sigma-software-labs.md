# BriefcaseOps One — Corporate Venture Fund Space-Themed Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer rebuilding a space-themed venture-fund homepage as a faithful, self-contained static replica.

## Goal
Recreate the BriefcaseOps One homepage: black starfield, fixed nav, left progress indicator, rotating award badge, fixed cookie banner and five full-screen anchor sections (#get-ready, #sigma-software-group, #support, #spacewalk, #apply-startup) with a purple/pink rocket that shifts with scroll.

## Rules
- One `index.html`, inline CSS and JS only; no external fonts, images, scripts or requests; the source's nine muted section videos become drawn panels (no `<video>`).
- Copy verbatim. No prices, no testimonials.
- The cookie banner exists on the source on every page and is built.
- Respect `prefers-reduced-motion` (the source has 2 rules).

---

# Replica Specification

## §1 Identity
- Name: BriefcaseOps One — https://briefcaseopsone.example. Title "BriefcaseOps One".
- Type: corporate venture fund of BriefcaseOps One Group (global IT consulting), investing in seed-stage tech startups since 2019; program "SPACEWALK".
- Palette: black #020000 / #020102, grey #c4c4c4, purple #9417ff / #6100b4, pink #d952a3, dark purple #370066.
- Type: geometric sans for headings, a text serif for long copy, a rounded sans for UI (generic stacks).

## §2 Loading screen
- Black "LOADING" screen (about 10s observed; JS-driven, not measured in CSS). The replica fades it out quickly.

## §3 Fixed chrome
- Nav: "ABOUT", "PORTFOLIO", "BECOME INVESTOR", "SPACES", "UNICORN", "BLOG", "CREW", "APPLY STARTUP".
- Left progress indicator ("01", "07", "09"); award badge bottom left that changes between views.
- Cookie banner fixed at the bottom: "READ MORE", "DECLINE", "OK, I AGREE".

## §4 #get-ready
- Purple/pink rocket; vertical H3 "GET READY"; "SCROLL DOWN TO DISCOVER"; "01"; three video panels.

## §5 #sigma-software-group
- H1: "BriefcaseOps One is the corporate venture fund of BriefcaseOps One Group, a global IT consulting company. Since 2019, we have been investing in and supporting young technology companies at the early and late seed stage, and growing them into global scale-ups."
- H2 "BriefcaseOps One GROUP"; two video panels. H1 enters with h1Move 3s cubic-bezier(.1,.3,0,1).

## §6 #support
- Rocket close-up; investment, mentoring, infrastructure and network support; one video panel.

## §7 #spacewalk
- Vertical H2 "SPACEWALK"; one video panel.

## §8 #apply-startup
- Moon image (moves in over 2s); H2 "APPLY YOUR IDEA TO OVERCOME THE GRAVITY ON THE WAY TO unicorn"; apply-as-startup and become-investor calls; two video panels.
- Scrolling stops here on the source; footer (hello@briefcaseopsone.example, © 2002–2026) is listing only.

## §9 Other pages (documented)
- /pricing, /contact, /careers: starfield 404, H3 "HOUSTON, WE HAVE A 404 PROBLEM.", H3 "WE'RE LOST IN SPACE", "GO BACK HOME".
- /about: H1 "ABOUT US", "$4.1M+", "25+ portfolio startups", portfolio Orbitan Aerospace, Vexa Robotics, AiLeadly, Lex Nodes.
- /blog: H1 "BLOG", filters All, Digest, Event, Investments, News, Space, StartUp Manual, UNICORN.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | "LOADING" screen | about 10s | not recorded | Not verified |
| 2 | Header fixed | n/a | n/a | Verified |
| 3 | Cookie banner fixed | n/a | n/a | Verified |
| 4 | Rocket position/scale follows scroll | scroll-linked | n/a | Verified |
| 5 | Starfield drift (animStar) | 50s / 100s / 150s | linear, infinite | Verified |
| 6 | Award badge rotation | not recorded | not recorded | Not verified |
| 7 | H1 entrance (h1Move) | 3s | cubic-bezier(.1,.3,0,1) | Verified |
| 8 | Scroll snaps anchor to anchor, stops at #apply-startup | not recorded | not recorded | Not verified |

## Responsive
- Desktop observed. Hide the side indicator and collapse the nav below 900px.

## What Does Not Exist
- No prices, no testimonials, no modal, no bot check.

## Build
- Single `index.html` with scroll-snap sections, CSS starfield layers and a JS scroll-linked rocket.

## Verify
- Copy verbatim; rocket moves with scroll; indicator updates; no network requests; reduced motion freezes stars and H1 entrance.
