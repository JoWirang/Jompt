# Beacon Learning Works — Cultural Institution / Art Museum Website (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds calm, editorial museum websites with clear wayfinding, card grids and generous white space.

## Goal
Build a 1:1 replica of the Beacon Learning Works homepage (beaconlearningworks.example), a fictional free-admission art museum in the Eastbend neighbourhood of Riverton devoted to Latin American art and Day of the Dead traditions. One self-contained `index.html` with inline CSS and JS, no external assets, no `<video>`. Other observed pages (Visit, Calendar, History, Membership, Contact, Opportunities, 404) are documented below for reference.

## Rules
- Copy is verbatim; do not fix typos or change numbers, prices or dates. The hero paragraph and mission strip are summaries from observation.
- Colours (visual estimates): white `#FFFFFF` background, near-black `#111111` text, dark grey `#444444` secondary text, light grey `#F5F5F5` photo blocks, border grey `#E5E5E5`, brick red `#A63A2B` accent. Source tokens also include cream `#faf5e8` and `#121212`.
- Type: a serif display stack for headings and a clean sans-serif for body; generic stacks only. Most common sizes 16, 18 and 21px.
- Square corners, no card shadows, content container max 1152px.
- All images are labelled CSS blocks. The "Video" learning card is a labelled panel with a play triangle, not a video.
- No cookie banner, pop-up, modal, loader, auto-advancing carousel, marquee or counters.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Site name "Beacon Learning Works". Page title "Beacon Learning Works, Eastbend, Riverton". Free admission. English with Spanish terms in exhibition and artwork titles. No visible H1 on the homepage; the hero heading is level 2.

## §2 Top Strip and Header
Small strip: "Open Tuesday – Sunday" / "10 am – 5 pm". Secondary left: "Always Free", "Plan Your Visit", "Accessibility". Centred logo "Beacon Learning Works". Secondary right: "Donate", "Become a Member", "Shop". Main nav: "Our Story", "What’s Happening", "Art + Artists", "Learn", "Get Involved", plus a search button "Open Search".

## §3 Hero
Eyebrow "Now on View". Heading "Where Memory Lives: 40 Years of Día de Muertos". Paragraph (summary): this 40th annual Día de Muertos exhibition looks back through the Permanent Collection at the evolution of Day of the Dead and of the museum, and at how it keeps memory alive through art. Button "Exhibition Details". Exhibition runs Sep 25 – Nov 29, 2026, Main Gallery.

## §4 Upcoming Events
Title "Upcoming Events". Cards: "Mercado Navideño 2026" — "Nov 27 – Nov 29, 2026"; "Late Wednesdays: December" — "Dec 2, 5:00 – 8:00 pm". Button "See Full Calendar". Controls "Previous" / "Next" (no automatic change).

## §5 Also On View
Title "Also On View". Cards: "Vivir la Tierra" — "Aug 15, 2026 – Feb 7, 2027"; "¡TINTA ARDIENTE!" — "Oct 16, 2026 – Feb 21, 2027"; "Nuestras Historias: Stories of Identity from the Permanent Collection" — "Ongoing". Controls "Previous" / "Next".

## §6 Learn with Art
Title "Learn with Art". Cards: "Neighborhood Mural Walk Guide" — "Grades 6–8, Grades 9–12, Grades K–5" — "Art"; "BLW en Casa: Cyanotype Photogram" — "Grades 6–8, Grades 9–12" — "Art", "Video" (white play triangle overlay); "Tlali Youth Studio Mural Guide" — "Grades 6–8, Grades 9–12" — "Art". Button "See All Resources".

## §7 Mission Strip
Summary text: the museum's programmes and exhibitions cover cultural expression from ancient to modern, on both sides of the border, representing its community from its own perspective and in its own voice. Links "Our Mission" and "Get Involved".

## §8 Art Highlights
Title "Art Highlights". Cards: "Elena Varga" — "Altar de Muertos en mueble rojo (Altar for the Dead in Red Cupboard), 2002" — "Paintings"; "Jorge Albero Medina" — "Eastbend Sunset (Atardecer en Eastbend), 2018" — "Paintings"; "Carla Lomeli" — "Heaven and Hell (Cielo e infierno), 1990" — "Works on Paper". Link "All Art Highlights".

## §9 Footer
"Beacon Learning Works"; "100 Example Street"; "Riverton, ST 00000"; "Open Tuesday – Sunday"; "10 am – 5 pm"; "Plan Your Visit"; "Contact Us"; "Tlali Youth Studio"; "Instagram"; "Facebook"; "YouTube". "Get Involved" — "Your gift helps keep Beacon Learning Works accessible to all."; "Donate"; "Join". "Subscribe to Our Newsletter" — "Art and events in your inbox."; field "Email", button "Submit". "Thanks to Our Funders" — "The Northfield Foundation", "Harbor Arts Fund", "Alder and Wren Trust". "©2026 Beacon Learning Works — All rights reserved"; "Terms of Use"; "Privacy Policy"; "Site by Studio Placeholder". No email or phone in the footer.

## §10 Other Pages (reference)
- Plan Your Visit: "Free!"; Tuesday–Sunday "10:00 am – 5:00 pm", closed Mondays and major holidays; Late Wednesdays (first Wednesday monthly) open until "8:00 pm".
- Calendar: filters "Now", "Upcoming", "Archive", "Select Dates" and "All", "Exhibitions", "Tours", "Performances", "Talks & Lectures", "Classes & Workshops", "Special Events"; "Showing 7 results".
- History, Mission + Impact: "Founded in 1982", opened 1987, expanded 2001 into a "48,000 square-foot" facility, renamed 2006; "more than 22,000" works; "more than 150,000 visitors annually, including 52,000 K–12 students".
- Become a Member: "Maiz" "$40 per year per individual" / "$30 for educators, students with current I.D. and seniors (60+ years)" / "$60 per household/$50 Senior Couple"; "Cacao" "$150 per year per individual", "$250 per year per household"; "Obsidiana" "$500 per year per individual/household"; "Jade" "$2,500 per year per individual/household". Link "Purchase Membership".
- Contact: "Phone: (000) 000-0000", "Hours: Tuesday – Sunday, 10 am – 5 pm", "Admission is free every day."; form "Send a Message" with an inquiry select, "Name", "Email Address", "Phone number (Optional)", "Message", button "Send Message".
- Employment Opportunities: "The Beacon Learning Works does not have any openings at the moment. Please check back soon."
- 404 (/pricing, /about, /blog, /careers): "Page Not Found", "We’re sorry, the page you’re trying to access is not available.", "Try using the navigation and search above, or return to our homepage."

## §8A Motion Table
| # | Movement | Trigger | Status | Duration / Easing |
|---|---|---|---|---|
| 1 | Loader | Load | Does not exist | — |
| 2 | Carousel auto-advance | Time | Does not exist | — |
| 3 | Hero text entrance, section reveals | Load / scroll | Not observed (static) | not recorded |
| 4 | Header on scroll | Scroll | Not observed | not recorded |
| 5 | Previous / Next, Open Search | Click | Not tested | not recorded |
| 6 | Card and nav hover | Hover | Not tested | 150ms, cubic-bezier(.4,0,.2,1) (source CSS) |
| 7 | Marquee, counters, video | — | Do not exist | — |

## Responsive
Desktop only observed. Use a simple responsive grid (three columns to one) as a practical approach.

## What Does Not Exist
No H1 on the homepage; no pricing/about/blog/careers pages; no job listing or salary; no ticket, shop or preset donation prices; no cookie banner, pop-up, modal, loader, `<video>`, marquee, counter or auto carousel; no email or phone in the footer.

## Build
One `index.html` for the homepage. Previous / Next and Open Search show a small "not recorded" note; the newsletter form prevents submission.

## Verify
- Header with centred logo, two secondary link groups and five main nav items.
- Hero heading is an `h2`; sections in order: Upcoming Events, Also On View, Learn with Art, mission strip, Art Highlights, footer.
- Brick red accent only on buttons and highlighted links.
- No external requests, no `<video>`.
