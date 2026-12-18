# Studio Vesper Works — Creative Developer Portfolio (1:1 Replica Prompt)

## Role
You are a senior creative front-end developer who builds dark, WebGL-flavoured personal portfolios with pixel loaders, live clocks, scrambled text and playful toggles.

## Goal
Build a 1:1 replica of the Studio Vesper Works home page ("Studio Vesper Works - Code, Interactive Design") — a fictional creative developer / interactive designer based in Tokyo. One `index.html` that reproduces the loader, the fixed full-screen hero, the bottom bar and their behaviour. Copy verbatim.

## Rules
- Do not build real WebGL. The source's 3D scenes (giant cat head, 3D road) become an honestly drawn CSS/SVG panel with simple CSS animation.
- The home page is one fixed viewport: nothing scrolls.
- No footer, no link list, no copyright, no cookie banner, no pop-up, no modal, no form, no video, no carousel, no marquee, no prices.
- The nav "Contact" is a button that does nothing when clicked (verified three times).
- Colours (visual estimate + measured tokens): black page #080808, off-white text #f0ede8, grey #585551 / #9ca3af, blue #30b8ff, red #dc2626 (road barriers).
- Fonts: bold condensed grotesque for titles, geometric display sans for messages, monospace for clock and labels — generic stacks only.
- Sub-pages (/about/, /projects/, /projects/marvale/, /playground/, 404) are documented in §7 for reference; build only the home page.

---

# Replica Specification

## §1 Identity
Name "Studio Vesper Works". Tab title "Studio Vesper Works - Code, Interactive Design". Screen-reader H1 "Studio Vesper Works — Creative Developer / Interactive Design" (sometimes visible mid-scramble as "Studio Vesper Works"). Logo: white cat/dog head ("Home").

## §2 Loader
Black screen, white "MEOW MEOW" centred, a pixel-art cat that zooms in, a counter at the right edge counting up (seen "043", "064"). Exits with a clip-path 0.3s cubic-bezier(.7,0,.84,0). Observed lasting ~6–10 s (build: ~3 s).

## §3 Header
Left: "PROJECTS", "ABOUT". Centre: logo "Home" (white cat head). Right: "PLAYGROUND", "Contact" (button, no action). Nav labels scramble/decode on hover.

## §4 Hero (full screen)
Black WebGL scene: a giant halftone/wireframe cat head with a blue nose that slowly rotates and flips between halftone and wireframe, then turns into a 3D road with red-and-white barriers and light streaks. No visible headline.

## §5 Bottom-left: Tokyo clock
"10:13 PM TOKYO" (live Asia/Tokyo time, colon blinks 1s step-start infinite) and "...".

## §6 Bottom-right: rotating messages + bottom bar
Two-line messages that rotate with a scramble/decode effect: "IF IT CAN WAIT / LET IT WAIT", "BRAIN IS OFFLINE / BE BACK LATER", "I'M SLEEPY / BC OF THE GAME". Bottom centre toggle "SHIFT + CLICK TO TOGGLE LIGHTS OUT" ("Toggle signal", labels "LIGHTSOUT" / "SHIFT") — fades the hero visual out to black and back (opacity 0.6s cubic-bezier(.16,1,.3,1)). Bottom right: "X", "Instagram".

## §7 Sub-pages (reference only)
- /about/: H1 "Studio Vesper Works"; no readable copy; WebGL camera moves on scroll (giant blue pixel character, game controller, cat whiskers).
- /projects/: H1 "Projects — Studio Vesper Works"; infinite scroll loop: "01 MARVALE", "02 GLACIERA ICE CREAM FACTORY TOUR", "03 RONIN PIZZA", "04 MIND-CYCLE", "05 AIKO COLLECTION PARIS", "06 FLASKWORK LABS"; vertical thumbnail strip on the right.
- /projects/marvale/: H1 "MARVALE"; "2022", "FRONTEND DEVELOPMENT", "SCROLL", "PROJECT OVERVIEW", "ROLE" / "Frontend development", "YEAR" / "2022", "AWARDS" / "WDX - WDX OF THE DAY", "NOTE" / "English + Japanese", "LAUNCH WEBSITE ↗", "NEXT PROJECT" / "02 / 06 GLACIERA ICE CREAM FACTORY TOUR".
- /playground/: "ELAPSED" timer counting each second, "SWITCHES" counter rising as grid cells toggle images.
- 404: "404", "/ ERROR 404", "Page Not Found", "お探しのページは見つかりませんでした。", "← BACK TO HOME".

## §8A Motion Table
| # | Motion | Trigger | Duration / easing | Status |
|---|---|---|---|---|
| 1 | Loader counter + pixel cat zoom, clip-path exit | load | 0.3s cubic-bezier(.7,0,.84,0) exit | verified |
| 2 | Text scramble/decode (messages, nav labels) | transition / hover | not recorded | verified |
| 3 | Cat head halftone ↔ wireframe, rotation, road scene | auto | not recorded | verified |
| 4 | Tokyo clock colon blink, minute tick | auto | 1s step-start infinite | verified |
| 5 | Rotating hero messages | auto | not recorded (build: 4s) | verified |
| 6 | LIGHTS OUT toggle | click | 0.6s cubic-bezier(.16,1,.3,1) | verified |
| 7 | Contact button does nothing | click | — | verified |
| 8 | General transitions | hover | 0.2–0.7s cubic-bezier(.16,1,.3,1) | verified |
Under `prefers-reduced-motion`: no loader zoom, no rotation, no scramble (text swaps instantly).

## Responsive
Only desktop was observed; source breakpoint max-width 980px. Below 980px: nav tightens, messages move above the bottom bar.

## What Does Not Exist
Footer, copyright, scrolling sections on home, video, cookie banner, pop-up, modal, form, carousel, marquee, prices.

## Build
Single self-contained `index.html`, inline CSS/JS, CSS/SVG imagery, no external resources, generic fonts, `prefers-reduced-motion` respected.

## Verify
Loader runs then exits; Tokyo clock is live; messages rotate with scramble; LIGHTS OUT toggles; Contact does nothing; no external URLs.
