# Nolan Reyes Group — Personal Designer & Developer Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds calm, illustrated one-page portfolios with layered night-sky scenes and gentle ambient motion.

## Goal
Build a 1:1 replica of the Nolan Reyes Group portfolio homepage, a fictional designer and developer, as one self-contained `index.html` (inline CSS and JS, no external assets, no `<video>` or `<audio>`). Copy text verbatim from the specification below; do not add sections, forms, banners or decoration that are not listed.

## Rules
- Colours (visual estimates): night-sky navy `#0C101C` / `#0B1026`, off-white text `#FAFAFA`, muted blue-grey `#73859F` and `#90A8CB`, pale moon yellow `#F7F7B6`, warm balloon/fire yellow `#F5C542`, blush `#F5DDD6`.
- Type: a light serif display stack for the large hero lines, a geometric sans stack for labels and body. Generic font stacks only.
- All imagery (hot-air balloon, moon, stars, mountains, campfire) is CSS or inline SVG.
- The audio control "MUTE" is shown but never plays sound; no autoplay.
- No loader, no video, no cookie banner, no pop-up, no carousel, no marquee, no form.
- Respect `prefers-reduced-motion` (stop twinkle, float, flicker and parallax).

---

# Replica Specification

## §1 Identity
Site "Nolan Reyes Group", a personal designer and developer portfolio (third portfolio edition). Page title "Designer Developer Nolan Reyes | Nolan Reyes Group". Single long page plus a separate blog that was not rebuilt.

## §2 Header
Hamburger icon at the top left, grid icon at the top right. Below them a small audio control "MUTE" with the track label "Hot Air Balloon (Feat. Lumi & Drift)" / "MoonMoon". The hamburger opens a full-screen navigation overlay with "Intro", "Skills", "About", "Projects", "Contact".

## §3 Hero
Full-viewport night sky: deep navy gradient, about 99 twinkling stars, an occasional shooting star, a pale moon, a floating hot-air balloon and dark mountain silhouettes. Visible title "Nolan Reyes" with the lines "DESIGNER & DEVELOPER", "3RD PORTFOLIO", "CREATIVE". No hero button.

## §4 Intro
Heading "INTRODUCTION". Copy: "Hello, I'm Nolan Reyes.", "I'M A DESIGNER & DEVELOPER", "A creator who does both design and development."

## §5 Skills
Heading "MY SKILLS", sub-line "A developer who turns design into code." Twelve bars with percentages that count up when scrolled into view: "DevOps" 80%, "Design" 70%, "Illustration" 50%, "HTML / CSS" 50%, "Javascript / jQuery" 90%, "NodeJS" 40%, "ReactJS" 80%, "React Native" 80%, "PHP" 60%, "AWS" 80%, "PhotoShop" 50%, "Sketch" 60%.

## §6 About
Heading "ABOUT". "Nolan Reyes", "Designer & Developer", "I dream of being a designer who can do everything from design to development; for now I am a designer who only designs. I will keep working hard at development too!"
Education: "Studying at Northmere Cyber University (Design)", "Graduated from Harbour Media Academy (UI/UX Design Course)".
Work: "Brightcart (freelance) 2019. 10 ~ 2020. 01", "Brightcart 2019. 02 ~ 2019. 10", "Cloudspan 2018. 10 ~ 2019. 01", "Gentle Brothers 2016. 09 ~ 2018. 09", "Dealwave 2014. 09 ~ 2016. 08".
Awards: "Design Gallery WOTD", "Design Gallery WOTY", "Design Gallery WOTD", "Web Awards Honorable Mention", "Site Of The Day", "2019.01 Best Website".

## §7 Projects
Heading "MY PORTFOLIO". List: "Othetak", "Aros", "Streamly", "The Little Gift", "Stripeline", "Aroma", "LUMINA", "Canvas Web Design", "Sketch Guide". Detail panels were not observed; show names only.

## §8 Contact and Footer
Heading "CONTACT": "Got a question?", "Get in touch any time." Footer: "Nolan Reyes", "© NOLAN REYES 2019, 2026", email "hello@nolanreyesgroup.example", phone "000-0000-0000", two social icons (link to `#`). Footer scene: dark hills with a flickering campfire.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Duration / easing |
|---|---|---|---|---|
| 1 | Balloon float | Auto | Balloon drifts up and down | 2s infinite alternate |
| 2 | Star twinkle | Auto | Stars fade in and out | 0.9s–10.3s, random delays, infinite alternate |
| 3 | Shooting star | Auto | Short diagonal streak | 0.6–1s forwards |
| 4 | Campfire flicker | Auto | Flames scale and fade | natural value, not measured |
| 5 | Skill counters | Scroll into view | Bars fill and numbers count up | natural value |
| 6 | Parallax | Scroll | Background layers move slower than content | — |
| 7 | Menu overlay | Click hamburger | Full-screen overlay opens | 200ms cubic-bezier(.25,.46,.45,.94) |
| 8 | MUTE button | Click | Toggles label only, no sound | 200ms cubic-bezier(.645,.045,.355,1) |

## Responsive
Observed on desktop only. Stack columns under 800px; keep the hero full height.

## What Does Not Exist
No hero button, no homepage form, no loader, no video, no cookie banner, pop-up or modal, no carousel, no marquee, no pricing, careers or about pages.

## Build
One `index.html`; JS handles the menu overlay, star generation, skill counters (IntersectionObserver), parallax and the MUTE label toggle.

## Verify
- Twelve skill bars with the exact percentages; counters start at 0 and count up once.
- Hamburger opens the five-item overlay; MUTE never plays audio.
- No `<video>`, `<audio>` or external requests; reduced motion stops all ambient animation.
