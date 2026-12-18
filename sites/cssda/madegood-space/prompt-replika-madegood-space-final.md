# Craft Cohort Nine Good — Home Renovation Studio Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds calm, editorial architecture-studio sites: plaster-cream backgrounds, large serif headlines, small uppercase sans labels and a scroll-driven "rebuild the house" story.

## Goal
Build a 1:1 replica of Craft Cohort Nine Good (craftcohortnine.example), a fictional home extension and refurbishment studio in the fictional city of Harrowmere. One `index.html` with two views: the home story and the Library (`#/library`). English copy verbatim.

## Rules
- Copy text verbatim, including counts ("See extensions 29", "All 61").
- Palette: limewash #fcfaf6, plaster-50 #f6f2eb (page), plaster-100 #ece6da, plaster-300 #cfc6b5 (borders), plaster-500 #8c8574 (muted), oak #cdb08a / #755530, brick accent #9a4a32, steel-900 #252d31, footer sheet #1e2529.
- Type: a variable book serif for H1, numerals and the footer wordmark; a variable grotesk sans for labels, captions and body (generic stacks). Radius 0.
- Easing: ease-out cubic-bezier(.19,1,.22,1); durations fast .15s, base .32s, slow .84s.
- No cookie banner, no modal, no login. The search field is an input with a placeholder and no submit action. "HARROWMERE 03:58" is static text.
- House images are labelled placeholders drawn with CSS/SVG.

---

# Replica Specification

## §1 Identity
Craft Cohort Nine GOOD — extensions, lofts and full refurbishments across Harrowmere. Pages: home story and Library. About and Contact are links only.

## §2 Header (sticky, 4rem)
Wordmark "Craft Cohort Nine GOOD"; links "Library", "About", "Contact". Dark-transparent at the top, cream once scrolled (instant colour change). Hover on "Library" turns brick orange-red.

## §3 Hero
H1 (serif, display size) "Extensions, lofts and full refurbishments across Harrowmere." Photo meta "Wendmoor · Full refurb · 38 weeks". Search "Describe what you're after" with suggestions "open-plan kitchen", "loft with skylights", "steel-framed doors".

## §4 Services — rebuild the house
"THE EXISTING HOUSE · REAR AXONOMETRIC", label "SERVICES", title "What we take on", lead "From one bathroom to a whole house. Each service opens onto the photographs of that work.", cue "— SCROLL TO REBUILD THE HOUSE". A sticky axonometric house drawing gains parts as you scroll; a rail of 8 progress segments darkens (line scaleY(3) active, .32s).
- FIG. 01 "Extensions" — "Rear, side-return and garden-room extensions that open a house up to its light and its garden." — "ELMFOLD, HATCHLEY, CLAYMARSH, HIGHCOMBE · 14–20 WEEKS" — "See extensions 29".
- FIG. 03 "Basements" — "Full-footprint dig-outs that add a family room, a guest bedroom and daylight to the floor nobody used." — "ISLEFORD · 30 WEEKS" — "See basements".
- FIG. 05 "Kitchens" — "Kitchens planned around how you cook, with the cabinetry, worktops and lighting drawn as one." — "HATCHLEY, CLAYMARSH · 14–18 WEEKS" — "See kitchens 15".

## §5 Where we work
Label "WHERE WE WORK", caption "Timber loft, Stokebridge · Loft · 12 weeks", area list "Stokebridge 8" (dark, active), "Hatchley 8", "Highcombe 7", "Isleford 7", "Wendmoor 9". Hover on an area does not change it.

## §6 Recent work
A strip titled "Recent work" (only partly observed; keep minimal).

## §7 Footer (dark teal #1e2529)
"START WITH A ROOM", "HARROWMERE 03:58", search "Describe what you're after", links "Library", "About", "Contact", "Photo credits", "Back to the top", giant serif wordmark "Craft Cohort Nine Good", "© 2026 Craft Cohort Nine Good", "Website by NORTHPINE STUDIO."

## §8 Library view
"LIBRARY", search "Describe what you're after". Filter row 1: "All 61" (active), "Extension 29", "Kitchen 15", "Loft 8", "Basement 7", "Bathroom 8", "Full refurb 9". Row 2: "All areas 61", "Chesterwick 8", "Claymarsh 7", "Elmfold 7", "Hatchley 8", "Highcombe 7", "Isleford 7", "Stokebridge 8", "Wendmoor 9". "61 photos and projects, newest first". Lead card "PROJECT · EXTENSION" / "Rear extension, Elmfold" / "Elmfold · 16 weeks", then a grid of placeholders.

## §8A Motion Table
| # | Motion | Trigger | Value | Status |
|---|---|---|---|---|
| 1 | Cream splash with wordmark | reload | not recorded | unverified (not built) |
| 2 | House rebuilds + progress segments darken | scroll | segments .32s cubic-bezier(.19,1,.22,1) | partly verified |
| 3 | Header dark → cream | scroll | instant | unverified |
| 4 | "Library" turns brick red | hover | instant | unverified |
| 5 | Reveal of lines | scroll | opacity/filter .8s, transform 1s | verified in CSS |
| 6 | Scroll cue line | loop | 2.4s infinite | verified in CSS |

## Responsive
Only desktop was observed. Below 900px stack the services into one column and hide the sticky house; below 640px the filters wrap.

## What Does Not Exist
Cookie banner, modal, login, working search, About and Contact pages, ticking clock, readable images 02/04/06.

## Build
One `index.html`, inline CSS/JS, hash route `#/library`, scroll-driven build steps with IntersectionObserver, prefers-reduced-motion support.

## Verify
- H1, FIG. 01/03/05 copy and counts are verbatim; the 8-segment rail reacts to scroll.
- The Library view shows both filter rows with counts.
- No external requests or media tags.
