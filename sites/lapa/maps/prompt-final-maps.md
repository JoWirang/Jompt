# Ridgeline 22 — Creative Music Agency Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds stark, typographic music-agency sites: white/cream page, black grotesk and mono type, endless marquee strips and a huge wavy "Good Sound" display graphic.

## Goal
Build a 1:1 replica of the Ridgeline 22 site (ridgeline22.example), a fictional artist-run creative music agency. Meta description "The official website of Ridgeline 22". One `index.html` with hash views: home, `#/about` (title "About - Ridgeline 22"), `#/contact` (title "Contact - Ridgeline 22") and a shared 404 view for `#/pricing`, `#/blog`, `#/careers` (title "404: This page could not be found."). English copy verbatim.

## Rules
- H1 "Human. Relevant. Unexpected" on home; H1 "404" on the 404 view; no H1 on About or Contact. The header wordmark is not an H1.
- Keep numbers exactly: "10k+", "Cart (0)", "© 2025".
- Measured motion: top banner marquee 125s linear infinite; client marquee 2000s linear infinite (practically still); pulse 2s cubic-bezier(.4,0,.6,1); enter/exit transitions cubic-bezier(.4,0,.2,1). No border radius anywhere.
- Colours: white #fff page (cream in places), black text, grey #9ca3af secondary. Fonts: a regular grotesk, a mono and a bold wavy display, generic stacks.
- Images are blank labelled panels (the source left most of them pending). No video, no cookie dialog, no loader.
- Overlapping text seen mid-scroll in screenshots is not rebuilt; build the layout normally.

---

# Replica Specification

## §1 Banner and header
Marquee strip repeating "Check out our new site". Header: wordmark "Ridgeline 22"; nav "Work", "About", "Journal", "Good Space", "Shop", "Contact", "Cart (0)".

## §2 Hero
H1 "Human. Relevant. Unexpected"; huge display "Good Sound"; H2 "We represent rare, and genre-bending contemporary music made by real artists and producers from around the world for commercials, television, films and more. As an artist-run creative music agency, we focus on upholding human creativity and raising the importance of music in culture."

## §3 Products
"PRODUCTS" / "What We Offer". Cards: "Original Music" — bespoke music created with independent artists and composers; "Library Licensing" — "All Genres. All Good Sound." "10k+ library of one-stop and easy to clear music from around the world, past and present."; "Music Supervision" — "Want something un-earthed? We can search, negotiate and clear any song in the world, budget permitting."; "Creative Services" — "Brand activations, short-video campaigns, in-store playlisting, Mnemonics, Sonic Brand development, and Bulk Licensing Retainers to fit your ongoing creative needs."

## §4 Library
H2 "We have curated an exclusive searchable library of music, so you can find the most artistically expressive songs for your project." "Library Access" — create a free catalog-portal account to request access to downloadable hi-res songs.

## §5 Partnership
"PARTNERSHIP" / "Who We Work With"; client marquee "Louvain Voss", "Nixa", "Paragon Pictures", "HBX", "Coinpath", "Toyoda Motors", "Amazen", "Appleby", "Tarvo", "lulu", "Adivo".

## §6 Footer (home, About, Contact)
Huge wavy "Good Sound". "Ridgeline 22 is a full service music agency providing music services to brands, production companies, and anyone looking for Good Sound." "We are made of musicians and producers working with artists and composers from around the world, hand-picking songs for your project's every need." "Sign Up For Our Email List" — email field placeholder "hello@ridgeline22.example", "Submit". "© 2025 Ridgeline 22 Music. All rights reserved." "By Fernhill and Cole Mercer".

## §7 About view
H2 "Curation From Our Team", H2 "Our Team", H3 "What We Provide"; "Featured Artists include:" with one visible artist photo panel, one dashed sliver frame and one blank frame; "We provide free searches and license proposals for your use based on your budget, timeline, and project type." Team: "Alex" — "Creative Sync + Creative Director"; "Ben" — "A&R Manager"; "Sarah" — "Marketing Manager"; "Crystal" — "Hospitality @ Good Space".

## §8 Contact view and 404
Contact: H2 "Contact"; "For general information:" "hello@ridgeline22.example"; "For licensing inquiries:" same email; "Follow Along:" "@ridgeline22.music", "@ridgeline22.goodspace"; "We accept unsolicited music submissions only from artist referrals from the roster, record labels and artists of diverse backgrounds."; "1227 SE Starling St, Riverton, 00000"; five blank track/album panels. 404: plain white, H1 "404", H2 "This page could not be found.", nothing else.

## §8A Motion Table
| # | Motion | Trigger | Timing | Status |
|---|---|---|---|---|
| 1 | Banner marquee | continuous | 125s linear infinite | verified |
| 2 | Client marquee | continuous | 2000s linear infinite | verified |
| 3 | Pulse (element unknown) | continuous | 2s cubic-bezier(.4,0,.6,1) | verified |
| 4 | Enter/exit transitions | route / hover | cubic-bezier(.4,0,.2,1) | verified |
| 5 | Mid-scroll text overlap | scroll | none measured | observed, not rebuilt |

## Responsive
Breakpoints 640 / 768 / 1024 / 1280 / 1536px; cards stack under 768px.

## What Does Not Exist
Video, iframes, cookie dialog, loader, border radius, prices, navigation on the 404 view.

## Build
One `index.html`, inline CSS and JS, hash routing with per-view titles, CSS marquees, SVG wave filter for "Good Sound"; `prefers-reduced-motion` stops marquees and pulse.

## Verify
- H1 rules per view hold; 404 view has only "404" and its H2.
- Marquee durations 125s and 2000s; no external requests or media tags.
