# Chronicle Nine House — Structural Engineering Consultancy (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds airy architecture-studio sites with a giant-letter preloader, sticky pill navigation, full-screen photography and a long numbered project list.

## Goal
Build a 1:1 replica of the Chronicle Nine House home page (fictional, https://chronicleninehouse.example): a Sydney structural engineering consultancy. One `index.html`, home page only. English copy verbatim.

## Rules
- Palette: white #FFFFFF, very light grey #F4F4F2, black #111111 (text, logo "C"), muted olive/khaki #A8A078 (collaborate form block; token #B9B36D), rust red #A63A22 and timber/brick tones in photos.
- Type: very large bold sans headings, smaller bold capital labels for section headings, nav and buttons, small monospace capitals for footer columns, email, phone and copyright. Generic font stacks.
- Photos are labelled CSS placeholders. No `<video>`, no external resources, no real form submission or file upload.
- Hero slideshow: manual controls plus a slow rotation (interval not verified). No cookie banner.

---

# Replica Specification

## §1 Identity
Chronicle Nine House, structural engineering consultancy, Sydney. English. Desktop 1919×998.

## §2 Preloader
White full screen with a giant black "C" containing a strip of house photography; it fades away (0.25 s ease-in) to reveal the hero.

## §3 Header (sticky)
Large logo "C" top left (white over photos, black on light). Pill buttons: "ABOUT", "PEOPLE", "SECTORS", "PROJECTS", "JOURNAL", "AWARDS", "CONTACT".

## §4 Hero
Full-screen photo slideshow (Interweave escalator loop; rust-red cone sculpture with a blurred child in front of a glass building). White headline "A different approach to traditional structural engineering" (enters 0.5 s, delay 0.25 s, from translateY 5rem). Below: "SEE OUR WORK" with filter pills "PUBLIC ART", "RESIDENTIAL", "COMMERCIAL"; "LATEST WORK" (counter "1 / 6") with three white cards "Northwall House II", "Cragmoor House", "Marlow Hill House", each labelled "RESIDENTIAL".

## §5 Intro statement
Very large text turning from pale grey to black word by word on scroll: "Through thoughtful design, clear communication and lateral thinking, we turn complex challenges into elegant, buildable solutions. Specialists in structural engineering in Sydney, we work across a diverse range of industries from residential to commercial, remedial, government, and art."

## §6 Not all structural engineering businesses
Heading "Not all structural engineering businesses think like we do" over a full-width aerial garden photo. Summary: they compete on value, not price, bringing technical expertise, creative problem solving and a practical mindset to architects, builders, developers and homeowners.

## §7 Do it once
"Do it once. Do it right." Left: thin black line drawing of a house on a sloping site. Right: bold summary — the difference is how they think, not just what they draw; they analyse deeper, communicate clearly and simplify the structural process; proactive, not reactive; approachable staff involved throughout.

## §8 Our work
"Our work" — "Explore our breadth of work showcasing the depth of our approach and our dedication to Chronicle Nine House." Filter pills plus "VIEW ALL". Numbered list ("1 / 43" … "43 / 43") with "VIEW PROJECT": "WAYMARKS", "ORTUS EX FLAMMA", "PELLTON SMART HUB", "TALLOW SPORTS COMPLEX", "REDHOLM COMMUNITY CENTRE", "HABITA HOUSING", "INTERWEAVE", "SPRING MEADOW PLAYGROUND", "CRAGMOOR HOUSE II", "SWIVEL", "CRAGMOOR HOUSE", "MARLOW HILL HOUSE", "NORTHWALL HOUSE II" (other items not legible; note this, do not invent names).

## §9 Feature project
Full-screen photo: "FEATURE PROJECT", "INTERWEAVE", button "READ MORE →". Then the line "We work alongside the people shaping Australia's built environment".

## §10 Let's collaborate
Olive block: "Let's collaborate" — "We work with leading architectural firms, developers, builders, and private clients who value detail…". Form: "FIRST NAME*", "LAST NAME*", "MOBILE*", "EMAIL*", "I AM A" ("ARCHITECT", "PROJECT MANAGER", "HOMEOWNER", "OTHER"), "HOW DID YOU FIND OUT ABOUT US?*", "MESSAGE*", "FILE UPLOAD", "SUBMIT".

## §11 Footer
"©2026 Chronicle Nine House"; "WE ACKNOWLEDGE THE TRADITIONAL OWNERS OF THE LAND WHERE WE WORK AND LIVE. WE PAY OUR RESPECTS TO ELDERS PAST, PRESENT AND EMERGING." Columns "NAVIGATE" (PEOPLE, ABOUT, PROJECTS, AWARDS), "FOLLOW" (INSTAGRAM, LINKEDIN), "GET IN TOUCH" (hello@chronicleninehouse.example, (02) 5550 0100, PROJECT ENQUIRY), "LEGAL" (PRIVACY POLICY). Giant black wordmark "Chronicle Nine House" cropped at the bottom; "Site by Footfall Studio".

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Giant "C" preloader | Shows, then fades out | Verified | spinner 1 s linear; exit 0.25 s ease-in |
| 2 | Auto (assumed) | Hero photos | Slideshow change | Verified | interval not recorded; stand-in 6 s |
| 3 | Scroll | Intro statement | Grey → black word by word | Verified | 0.5 s |
| 4 | Scroll | Sections and cards | Fade and slide up 3rem | Verified | 0.5 s |
| 5 | Auto / click | Latest work / Our work carousels | Move | Not verified | not recorded |
| 6 | Hover | Pills, links | Line / colour | Not verified | 1 s cubic-bezier(0.66,0,0.34,1) |

## Responsive
Only desktop observed. Under 900px the nav pills wrap and grids stack.

## What Does Not Exist
No prices, no video or audio, no cookie banner.

## Build
Single self-contained `index.html`, inline CSS/JS; preloader, slideshow, word-by-word scroll colouring and reveals; `prefers-reduced-motion` disables them.

## Verify
Copy verbatim; no external requests; preloader ends; slideshow controls work.
