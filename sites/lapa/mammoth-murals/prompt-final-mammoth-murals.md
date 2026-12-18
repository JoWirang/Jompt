# Vespera 84 — Mural Agency Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds loud, friendly agency sites: yellow and cream blocks, heavy wide black display type, a hand-drawn script accent, marquee bands and big rounded CTAs.

## Goal
Build a 1:1 replica of the Vespera 84 site (vespera84.example), a fictional mural agency based in the fictional town of Harlow Bend. One `index.html` with hash views: home, `#/about`, `#/contact`, and a shared 404 view for `#/pricing`, `#/blog` and `#/careers`. English copy verbatim.

## Rules
- Copy text verbatim. Testimonial quotes were not verified: show names only, with a "quote text not verified" note.
- The about view has no H1. The showreel is a "SHOWREEL / COMING SOON" panel, never a video.
- Keep numbers exactly: "90+", "100%", "25+", "EST. 1997", "50%", "1.5\"", "5/5", "01", "02", "03", "©2026".
- Measured motion: easing cubic-bezier(0.625,0.05,0,1) for transforms at 0.5–0.75s; opacity 0.25s; fast 0.45s; sprite animation 0.5s steps(4,end); wiggle 0.23s steps(2,end); spinner .8s linear. Breakpoints 991 / 767 / 479px. Radius 3px and round.
- Colours: hero yellow, cream (404 page), black, white. Fonts: a wide heavy display, a Swiss grotesk text face and a hand script, via generic stacks.
- Mural photos are labelled CSS gradient panels. The first frame is near-dark (preloader). No cookie banner.

---

# Replica Specification

## §1 Header
Links "Home", "About", "Services", "Work", "Contact", "MENU", "CHAT WITH US", "BOOK A DISCOVERY CALL".

## §2 Hero (yellow)
H1 "MURALS THAT MAKE YOUR BUSINESS IMPOSSIBLE TO IGNORE."; sub "Vespera 84 IS A MURAL AGENCY BASED IN HARLOW BEND, CAROLLA"; buttons "GET A QUOTE", "VIEW OUR WORK", "Open Showreel". Panel: "Colourful sushi-shop mural with a geisha, a creature, and a Harlow Bend skyline." Showreel box "SHOWREEL" / "COMING SOON".

## §3 Marquee bands and logo strip
Bands "HARLOW BEND, CAROLLA", "LET'S MAKE SOMETHING BIG", "GET STARTED TODAY". Rotating logos: "Kitchen Truant", "Nord Trattoria", "Crumb Cake Works", "Axon Row", then "Ghiraldo Chocolate", "Livewire Stages", "Back Acre", "HMU".

## §4 Our work
H2 "Our work": "Livewire Stages", "Girl with the Silver Ribbon", "Axon Row", "Kitchen Truant", "Blackwing", "Taco Mesa", "Harlow Medical", "Shaded Glen", "Chowville"; categories "MURALS", "STREET ART", "SIGNAGE"; "VIEW ALL WORK". Then H2 "The art your space deserves".

## §5 Services and why us
H2 "Services": "01 MURALS", "02 SIGNS", "03 GHOST SIGNS"; "LEARN ABOUT OUR SERVICES". H2 "Why work with us": "Design expertise", "In-house team, in-house quality", "A one-stop shop", "We make it easy".

## §6 Testimonials
H2 "Testimonials": "Olive (Harper) Jensen", "Harlow Bend Tattoo Company", "Thornley Ratcliffe", plus a "Map Reviews" 5/5 card, each "quote text not verified".

## §7 FAQ
H2 "Frequently asked questions", accordion: "What's the process like from start to finish?"; "How long does a mural take?"; "How much does a mural cost?"; "What if I don't know what I want?"; "Can you work with our branding?"; "How do you handle permits or permissions?"; "Will a mural damage my wall?"; "How long will my mural last?"; "What's the smallest lettering you can paint?"; "What's the largest mural you've ever painted?". Answers are a summary: discovery call, design, surface prep and painting, final walkthrough; 50% deposit, balance on completion; smallest lettering 1.5" tall; no fixed price.

## §8 Final CTA and footer
"LET'S MAKE A MURAL", "LET'S WORK TOGETHER", "GET IN TOUCH", "LET'S CHAT". Footer "HOME", "WORK", "ABOUT", "SERVICES", "CONTACT", "hello@vespera84.example", "2816 Crestline Ave, Ironvale, 00000", "INSTAGRAM", "WEBSITE BY STUDIO H", "©2026 — ALL RIGHTS RESERVED", giant "Vespera 84" wordmark.

## §9 Sub-views
- About (title "About | Vespera 84", no H1): display "NEVER GO EXTINCT" with yellow script "ABOUT US"; H2s "WHERE WE STARTED AND OUR STORY", "OUR TEAM", "ANDRE TYNDALL" (OWNER / ARTIST), "SHAY B" (ARTIST), "LET'S PAINT SOMETHING UNFORGETTABLE"; stats "90+" PROJECTS COMPLETED, "100%" IN-HOUSE, ALWAYS, "25+" YEARS OF PAINTING, "EST. 1997", "HARLOW BEND, CA"; floral mural panel.
- Contact (title "We're still here painting..."): H1 "Get in touch"; "BOOK A CALL WITH US", "hello@vespera84.example", "2816 CRESTLINE AVE, IRONVALE, 00000", "INSTAGRAM". No form.
- 404 (pricing, blog, careers; title "Not Found"): cream page, black file/exclamation icon, H1 "Page Not Found", "The page you are looking for doesn't exist or has been moved". No header or footer.

## §8A Motion Table
| # | Motion | Trigger | Timing | Status |
|---|---|---|---|---|
| 1 | Near-dark preloader on first frame | load | not recorded | verified |
| 2 | Marquee bands loop | continuous | not recorded | unverified |
| 3 | Logo strip rotates | continuous | not recorded | unverified |
| 4 | Transform transitions (buttons, cards) | hover | 0.5–0.75s cubic-bezier(0.625,0.05,0,1) | verified |
| 5 | FAQ open (grid-template-rows) | click | 0.6s same easing | verified |
| 6 | Sprite icon / wiggle | continuous | 0.5s steps(4) / 0.23s steps(2) | verified |

## Responsive
Collapse to one column under 767px; header links collapse into "MENU".

## What Does Not Exist
Video, contact form, prices, cookie banner, an H1 on About, verified testimonial quotes.

## Build
One `index.html`, inline CSS and JS, hash routing, CSS marquees, FAQ accordion; `prefers-reduced-motion` stops marquees, wiggle and the preloader.

## Verify
- No H1 on About; 404 view has no header or footer; showreel is a panel.
- Ten FAQ items in order; no external requests or media tags.
