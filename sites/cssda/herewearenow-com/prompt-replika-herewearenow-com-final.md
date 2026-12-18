# Broadsheet Plus — Storytelling Campaign Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds bold campaign microsites: deep violet hero, heavy rounded display headings, a looping sizzle reel beside the headline, profile stories below and a calm peach About page with word-by-word reveals.

## Goal
Build a 1:1 replica of Broadsheet Plus (broadsheetplus.example), a fictional national storytelling campaign sharing real stories of transgender people, run by the fictional Clearlight Alliance with Lanternhouse Media. One `index.html` with three views: home, the menu panel and About (`#/about`). English copy verbatim.

## Rules
- Copy text verbatim, including "71%" and "June 1, 2024". No added sections, banners or forms; the source has no cookie banner, strip or modal.
- Palette (measured): brand violet #2c1b3c, main/button indigo #170057, link/button-hover blue #518fe0, peach #f4cfa5 (About background), highlight yellow #ffd64f, deep teal #0a4d71 / #1c445c, ink #111, rules #ddd, muted #666.
- Type: heavy rounded geometric sans for display (condensed cut for big headings), a variable grotesk for body (generic stacks). Sizes: h1 7.8542rem, h2 3.25rem, h3 2.625rem, h4 1.9167rem, base 1rem, large 1.5rem, small .8rem; hero h1 4.5rem / line-height .85 (3rem mobile); About h1 2.2rem / line-height 1.
- Radius .75rem for cards/media, pill 1000px for buttons. Containers 48rem / 64rem.
- Easing cubic-bezier(.23,1,.32,1) for reveals; general transitions all .2s–.5s.
- The hero video is replaced by 5 CSS-drawn frames cycling over the measured 17.8s loop (3.56s per frame). Photos are labelled CSS placeholders.
- The menu is closed on load; "About" is only reachable from inside the menu panel.

---

# Replica Specification

## §1 Identity
Broadsheet Plus — a national storytelling campaign about transgender people (Clearlight Alliance / Lanternhouse Media). English. No login or age gate, no cookie banner. Observed 29 Nov 2026 on desktop (home loaded 2×, scrolled, hovered, About opened).

## §2 Header
Logo "Broadsheet Plus" with a sunburst mark on the left, hamburger button on the right (menu closed on load). Hover on the hamburger shows no effect.

## §3 Hero (deep violet, white text)
Kicker "Real stories of transgender people"; H1 "71% of Americans say they have never met a transgender person"; "Broadsheet Plus."; link "Real stories of transgender people. Scroll for more". Large video on the right: frames change within one load — outdoor guitarist → close-up → smiling woman with long black hair → group selfie at a playground → guitarist laughing.

## §4 Menu panel
Panel on the right opened from the hamburger, hero blurred behind it: "Home", "About", "Corwin", "Tavi", "Mireya", "Resources", "Privacy Policy".

## §5 Meet Mireya
"Meet Mireya" — "I'm 20, born and raised in Port Larkin and I'm an artist at heart." — "Click Broadsheet Plus for my story". Photo placeholder.

## §6 Meet Tavi
"Meet Tavi" — "Hey I'm Tavi, I'm 25 and I'm a full-time content creator and foodie." Photo placeholder.

## §7 Meet Corwin
"Meet Corwin" — "I'm a husband, father, and business owner, and I've found my voice." Photo faint on entering view, full further down.

## §8 Footer
"Privacy Policy" bottom right.

## §9 About view (pale peach, dark violet text)
H1 "About the campaign" (word-by-word reveal); "Broadsheet Plus is a national storytelling campaign launched on June 1, 2024, joining an ongoing campaign to build a country where transgender people can be their authentic selves and express their identity openly and free from fear."; "Real stories of transgender people."; "The campaign shares the real stories of transgender people in a time when 71% of Americans claim that they've never met someone who is transgender."; "Broadsheet Plus."; partner names "Clearlight Alliance" and "Lanternhouse Media". Only the top of the page was observed.

## §8A Motion Table
| # | Motion | Trigger | Value | Status |
|---|---|---|---|---|
| 1 | Hero video frames change (autoplay, loop, muted) | load | 17.8s per loop; build: 5 frames × 3.56s | verified |
| 2 | "About the campaign" words rise + clip-path wipe | About load | 1.5s per word, stagger 280ms, cubic-bezier(.23,1,.32,1) | verified |
| 3 | Hero "71%…" heading entrance | load | 2s, delay 500ms (source CSS only) | not observed; build shows it complete |
| 4 | Corwin photo fades in | scroll | 1s (source CSS for a different element) | not observed; build shows it full |
| 5 | Hover on hamburger / "Scroll for more" | hover | none visible | not observed |
| 6 | Menu panel opens, hero blurs | click | no CSS transition (instant swap) | not observed |

## Responsive
Only desktop was observed. Source breakpoints 991 / 767 / 479px: below 991px stack hero text above the video; below 767px the hero h1 drops to 3rem and the menu panel widens to 90%.

## What Does Not Exist
Cookie banner, login, forms, story detail pages (only the quotes above), About content beyond the top view, hero blur effect (the menu is built as a view).

## Build
One `index.html`, inline CSS/JS, hash routes `#/menu` and `#/about`, cycling hero frames on a 17.8s loop, About word reveal with the measured values, prefers-reduced-motion support (show final states, stop cycling), generic font stacks, no media tags.

## Verify
- Hero copy, three profiles and About paragraphs match verbatim.
- The hamburger opens the menu; "About" opens the About view; "Home" returns.
- Hero frames cycle every 3.56s; no external requests.
