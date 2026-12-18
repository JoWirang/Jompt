# Studio Vesper Co — Creative Agency One-Pager (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds airy, image-led single-page agency portfolios with rounded type and calm long-scroll layouts.

## Goal
Build a 1:1 replica of the Studio Vesper Co homepage (`https://studiovesperco.example`), the fictional one-page site of a creative agency (brand experience, film, VR, A.I. visuals) based in the fictional town of Lindmoor, NL. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`). All photos become labelled CSS gradient panels.

## Rules
- Colours (visual estimates): white `#FFFFFF` background, pale cream `#F5EFE0` hero panel, dark brown/near-black `#2A1F14` text and headings, blue `#3B6FD4` (VR, auditorium imagery), purple/pink `#C86DD7` (stage lasers), orange `#E8862E` (container exterior, warm tones).
- Type (generic stacks): large rounded sans headings (very large for "Contact" and the quote), smaller regular sans body, small bold nav text.
- Keep original spellings: "Portrets", "muiti", "ambessadors", "video's", "Gin,Tequila".
- No footer, copyright, social links, contact form, video player, carousel or cookie dialog. Nav links are in-page anchors.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Name "Studio Vesper Co." — "creative agency". Every other path (/pricing, /about, /blog, /contact, /careers) is a plain white "Not found (404)" — "That means the page you're looking for doesn't exist."

## §2 Header
Sticky white bar, dark text, links left to right: "Home", "About us", "A.I. projects", "Film & Video projects", "Experiences", "Contact info". No visible logo, search, cart or sign-in.

## §3 Loader
First load briefly shows a pale, almost empty page with a thin oval outline in the centre (soft "breathe" pulse) before the hero appears; keep it short.

## §4 Hero (split)
Left: pale cream panel with large wordmark "Studio Vesper Co." and "creative agency" beneath (one letter drawn like a slingshot), plus link "See Our Work". Right: large photo of a helmeted mine worker drinking from a cup, with a second image below partly showing a white-haired person. No separate headline sentence.

## §5 Intro / About
Four short paragraphs: the agency works "at the intersection of creativity, design, technology, and brand experience" and is hard to catch in one label; it creates "unique experiences and authentic brand platforms, such as films, events, escaperooms, 360° virtual spaces and Metaverses"; its media concepts are "easy to understand and impossible to ignore", connecting "story, emotion, and expression"; and it helps brands grow through digital transformation with innovation and positive customer experience at the core. Then a big centred capitalised quote: "THE SECRET TO SUCCESS IS TO FIND OUT WHERE PEOPLE ARE GOING AND GET THERE FIRST!" — "Mark Vesper". Side images: a person in a blue-lit VR headset and a bearded man in a flat cap.

## §6 A.I. Empowered Work (three groups, three captioned images each)
- Visuals / Portrets: "Mine worker" ("Campaign for a 'mine worker' themed coffee cafe"); "Red girl" ("Portret of a young girl of unreal beauty"); "Fat Fluffy Fluffy" ("A.k.a. Da Real Easterbunny for online campaign").
- Visuals / Artwork: "Mother's Day /1", "Mother's Day / 2", "Mother's Day / 3" — each "Visuals for online campaign flower company".
- Visuals / Diverse: "Chocolate & Flowers" ("Ad for Photogram"); "When the evening falls..." ("Illustration"); "High level party girl" ("Visual/poster for a penthouse party").

## §7 Film & Video — Director / Editor / Scriptwriter
Three-column grid of still posters (no play buttons or durations): "National Flight Research Lab" ("Series of corporate video's"); "Crane of Thrones" ("Viral for Dutch water company Aquavell"); "Masterpieces by Saar / Bloomhaus Group" ("Inspirational series about flower design and art"); "Mine worker" ("AI fictional portraits for 'Mine -themed' coffee cafe"); "Pancake Day" ("Short mood clip to promote National Pancake Day"); "Chemdata / Reeve Media" ("HR Video recorded in 7 countries"); "Future Garden Metaverse" ("Promo animation for metaverse project"); "CT Harbour corporate video" ("Corporate video about sustainable water transport"); "Pesca Spirits" ("3 commercials for Gin,Tequila and Vodka"); "Saffron Learning" ("Opening video for conference"). One poster shows a dark stage with pink/purple lasers, one a canal view.

## §8 Experiences — Concepts & Imagineering
Wide text-left / image-right rows:
- "Northern Light Experience" — "A muiti sensory show with hidden projection screens and surround sound that sold out even before opening night!" (blue-lit auditorium)
- "Virtual Reality Ride 'Future Garden'" — "A VR Ride on a specially constructed flying carpet to show visitors of a trade show the new Metaverse world 'Future Garden' we created for Bloomhaus Group!" (people on a carpet-like ride)
- "Velocar Brand Experience" — "Portable escaperoom in a container that transformed visitors into true ambessadors of the Velocar autosports brand" (orange-lit container)

## §9 Contact (end of page)
Large heading "Contact"; left: "Studio Vesper Co Creative Agency BV.", "Lanternweg 12C", "0000 XX Lindmoor NL", "+31(0)600000000", "hello@studiovesperco.example". Right: large photo of a person at a desk with a monitor in a sunlit forest. Nothing after it.

## §8A Motion Table
| # | Motion | Trigger | Timing | Status |
|---|---|---|---|---|
| 1 | Short loader with thin oval | First load | breathe 5000ms | Verified |
| 2 | Content fades in on scroll | Scroll | fade 1.3–3.1s, delay 100ms | Verified (loosely) |
| 3 | Video autoplay | — | — | Does not exist |
| 4 | Carousel | — | — | Does not exist |
| 5 | Hover | Hover | — | Not verified |
| 6 | Anchor scroll from nav | Click | — | Not verified |

## Responsive
Desktop 1919×998 only. Under 900px: hero stacks, grids go to one/two columns, experience rows stack.

## What Does Not Exist
No footer, copyright, social links, contact form, video playback, carousel, prices or cookie dialog.

## Build
One `index.html`, inline CSS/JS, CSS gradients for photos, generic fonts, links `#` or `.example`.

## Verify
Sticky nav anchors, all captions and spellings exact, page ends at Contact.
