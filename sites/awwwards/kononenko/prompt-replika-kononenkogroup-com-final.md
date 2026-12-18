# Studio Vesper Digital — Architecture Bureau Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds quiet architecture-bureau sites: white pages, serif headings, tiny sans body, muted photography and one enormous outlined wordmark at the end.

## Goal
Rebuild the site of Studio Vesper Digital, a fictional architecture studio founded in the fictional city of Veresk (studiovesperdigital.example), as one `index.html`: home (title "Studio Vesper Digital") and `#/work` (title "Work ― Studio Vesper Digital").

## Rules
- Copy text verbatim, keeping "Millenium", "Order desgin", the redundant "Over 80+" and "40K" with no unit.
- Home carousel areas have no thousands separators; the Work page has them. Keep both.
- "Awards" and "Publications" each appear twice, identical.
- No prices, cookie banner or login. The contact form's contents were not observed; do not invent them.
- Photos are labelled placeholders.

---

# Replica Specification

## §1 Colours and type
White; black small sans body; large serif headings; muted grey, beige, green and dark wood photography; big black loading number; giant outlined "Studio Vesper Digital" at the foot.

## §2 Loading
White screen, large number bottom left counting up (seen at 60, 67, 77; never reaches 100), then the hero photo fades in.

## §3 Header
Three-line serif wordmark "Studio / Vesper / Digital"; right "Index, Work, About, Contact".

## §4 Hero
Full-screen photo of a grey metal-clad building under a pale sky; bottom left large white serif "Studio Vesper Digital".

## §5 Services
"Services": "Architecture, Interior design, Exterior design, Landscape design, Art direction, Project documentation". "Studio Vesper Digital — from sketch to implementation. The Studio Vesper Digital brings together architecture, landscape design, interior design, and art direction, offering comprehensive design and engineering of residential buildings, hotels, and public spaces."

## §6 Projects carousel
"Projects", "View all projects": "Millenium Private Park — 1360 m²", "Aksu Hotel — 58079 m²", "Vostok — 8200 m²", "Kuznitsa — 16488 m²", "Riverside Restaurant — 1226 m²", "Eli House — 435 m²", "Lesnoye — 611 m²", "KNS Sosnovo — 3345 m²", "Vision — 991 m²", "Zarechye — 334 m²".

## §7 Stats
"Stats": "15+ Years of experience", "490+ Completed projects", "40K Total area covered", "Over 80+ awards", "Over 20+ publications".

## §8 From sketch to implementation
"An architecture Studio Vesper Digital from Veresk, founded in 2011 by architects Anton Studio Vesper Digital and Maria Studio Vesper Digital. Over 15 years, the Studio Vesper Digital has completed hundreds of projects for private clients, property developers, and institutional partners in Veresk, Mirado, Aktana, Kypria, and other cities in Europe and Asia. The Studio Vesper Digital’s projects are featured on the covers of leading Studio Vesper Digital publications."
"In 2017, Studio Vesper Digital was included in the shortlist of the prestigious international competition for the development of concept for the Central Park in Veresk (Northfield), organised by Verskarchitecture. In 2018, a member of the Studio Vesper Digital was awarded the title ‘Young Architect of the Year’ at the ARC Awards."
"Precision, proportion, and a deep understanding of the context define our approach to architecture. We believe that a space should not merely be beautiful, it should inspire, elevate, and become a place where history is written. This is the foundation of our philosophy and the basis of our design."

## §9 Awards (twice) and Publications (twice)
Awards: "Sitehonors 2025 Site of the Day 2025", "Sitehonors 2025 Honorable Mention 2025", "Sitehonors 2025 Developer Award 2025", "Addcrest 2024 Grand Prize 2024", "Addcrest 2024 Gold 2024", "LUMA of the Day 2025 LUMA of the Day 2025".
Publications: "Archweekly 2024", "Salon 2024", "GP 2024", "AH 2024", "Maison Decor 2024", "AH 2024", "Sublime Quarterly 2024".

## §10 Contact and footer
"Contact": "For inquiries, please contact us at the following addresses or through the form on this page. We will respond to you shortly." "Call us: +7 000 000-00-00".
Offices: "Veresk — 1st Linden Lane, 3"; "Mirado — Tower Point, Downtown Mirado"; "Port Kypria — 16 Harbour Street"; "Aksu — 44 Orchard Street"; "Aktana — 1a Steppe Avenue"; "Lombra — Via Monte Alto, 8"; "Aubenne — 21 Rue des Tilleuls"; "Calder — 1 Alder Square"; "Port Selat — 1 Quay Place, Tower 2"; "Hoshigawa — 1-1-1 Midori"; "Berlau — Lindenallee 77"; "Ubaya — Jalan Raya Sawah, 17"; "Tbisari — 4 Vine Street"; "Marisol — Coast Boulevard, 102".
Footer: "Index, Work, About, Contact"; "Services, Projects, Stats, From sketch to implementation, Awards, Publications, Publications, Contact, Order desgin"; "© 2026 Studio Vesper Digital", "All rights reserved"; outlined wordmark.

## §11 Work page
Blank white briefly, then a staggered two-column grid with a bottom-centre pill "Grid / List / Gallery": "Lesnoye Private House — 611 m²", "Millenium Private Park — 1,360 m²", "Vostok Residential — 8,200 m²", "KNS Sosnovo — 3,345 m²", "Kuznitsa Kinetics — 16,488 m²", "Vision Mansion — 991 m²", "Aksu Hotel Ornament Stone — 58,079 m²", "Eli House Corner Plot — 435 m²", "Riverside Restaurant — 1,226 m²", "Zarechye Mansion — 334 m²". Hover shows "Visit".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Counter then hero fade | load | verified |
| 2 | Work grid appears after a blank | navigation | verified |
| 3 | Project carousel | scroll | verified as a carousel; motion not measured |
| 4 | "Visit" label | hover | in text only |

## Responsive
Not observed; one column on phones.

## What Does Not Exist
Prices, cookie banner, login, observed form fields.

## Build
One `index.html`, inline CSS/JS, hash view. Reduced motion: no loader, no fades.

## Verify
- Both award and publication blocks appear twice.
- The work grid shows comma-separated areas.
