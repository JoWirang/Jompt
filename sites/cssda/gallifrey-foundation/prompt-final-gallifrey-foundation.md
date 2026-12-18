# Solstice Works House — Ocean Foundation Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds long-scroll foundation and NGO landing pages 1:1: a full-screen underwater hero, a nav bar that sits at the bottom of the hero and pins to the top on scroll, and stacked editorial sections.

## Goal
Rebuild Solstice Works House (https://solsticeworkshouse.example), a foundation that practises "venture philanthropy" for ocean conservation and education, as one `index.html` holding the homepage, plus the shared 404 view used by /pricing, /about, /blog, /contact and /careers.

## Rules
1. Copy text verbatim, including curly quotes, "(Mis)Managing", the stray "h" after each scholarship school name, and "Read the report here".
2. The homepage has nine H1 section titles: "Harnessing the power of the many", "Systemic Change", "Key Issues", "About", "Ocean", "Education", "Team", "Partners", "Contact".
3. Add nothing: no prices, no testimonials, no phone number, no postal address, no cookie banner, no loader, no newsletter.
4. The source hero is an autoplaying muted video; replace it with an animated CSS-gradient underwater scene. No `<video>` tag.
5. Colours (measured): nav after scroll #393f51, deep navy #242833, teal #015560 / #018292, near-black text #1f2124, white page.
6. Fonts: generic stacks only — a high-contrast serif for headings and a light geometric sans for body and labels.
7. "▷ PLAY" links under Climate Change and Sharks are inert.
8. Motion: hero content fades in (1s ease forwards); the nav moves from the bottom of the hero to a fixed dark bar at the top with a .5s transition; general hovers .3s; section reveals 1s ease-out.

---

# Replica Specification

## §1 Identity
Solstice Works House — page title "Solstice Works House – Harnessing the power of the many". The foundation presents itself as a "venture philanthropy" practitioner: venture-capital style support, engagement and risk-taking for social returns, not financial ones. It does not ask for donations or grant proposals.

## §2 Header and hero
Fixed header with the white wordmark. Full-screen underwater hero, centred white circular logo, H4 "Solstice Works House PRACTICES “VENTURE PHILANTHROPY”", wordmark "Solstice Works House", H1 "Harnessing the power of the many". Nav at the bottom of the hero (5vh from the bottom): "PRIORITIES", "ABOUT", "OCEAN", "EDUCATION", "TEAM", "PARTNERS", "CONTACT". After scrolling the nav is fixed at the top on #393f51.

## §3 Systemic Change
H1 "Systemic Change", H2 "The Solstice Works House Priorities". Four priority pairs:
- H2 "(Mis)Managing Ocean & Nature" — H3 "LEGAL & GOVERNANCE"
- H2 "Conservation run as business" — H3 "FINANCIAL DISCIPLINE AND EFFICIENCY"
- H2 "Ecological Integrity" — H3 "LET NATURE MANAGE"
- H2 "Business run as conservation" — H3 "ACCOUNTABILITY ON THE BALANCE SHEET"

## §4 Key Issues
H1 "Key Issues". Four image cards: "Climate Change" (link "▷ PLAY"), "Sharks" (link "▷ PLAY"), "Deep Seabed Mining", "Plastic Pollution". Themes: the ocean's role in climate; sharks killed for fins, squalene and meat; deep-sea mining; plastic pollution.

## §5 About
H1 "About". H2 "Vision: Make progress by translating research into action". Three columns: H3 "OCEAN", H3 "Solstice Works House PRACTICES “VENTURE PHILANTHROPY”", H3 "EDUCATION". Then H3 "WE ENCOURAGE COLLABORATION BETWEEN OTHER ORGANISATIONS TO:".

## §6 Ocean
H1 "Ocean". H3 "Summary of Current Projects". Project list: "FAIR CARBON", "DEEP SEA MINING", "PLASTIC FREE CAMPUS AND CARBON-FREE CAMPUS", "“ECOPROTECT” STUDENT BLOGS", "PRIMARY MICRO-PLASTICS IN THE OCEANS", "HEALTH ISSUES INFOGRAPHICS", "MARINE EDUCATION COMIC BOOKS", "RESOURCES AND DOWNLOADS", "UNTANGLING THE NET OF ‘BYCATCH’ IN COMMERCIAL SHARK FISHERIES", "PREVIOUS PROJECTS". Feature cards (carousel panels): H2 "Fair Carbon", H2 "SHE Shapes Climate", H2 "FINS FOR LIFE Fins For Life", H2 "Untangling the Net of ‘Bycatch’ in Commercial Shark Fisheries Read the report here". Previous projects also named: "Where’s the Fish", "SheShapesClimate", "Plastic Free Campus", "Voices from the Ocean".

## §7 Education
H1 "Education". H2 "Solstice Works House Scholarships". H3 "Riverside School of Business h", H3 "Eastbrook University h", H3 "Harborview Public Schools h". Also "Solstice Works House Scholarships and Internships for Social Enterprise" and "Senior Leadership Fellowship".

## §8 Team
H1 "Team". Six members (Title Case in the build): "Adele Marrow - Co-Founder", "Jonah Marrow - Co-Founder", "Lorna Tremaine - Communications and Project Manager", "Oriel Nash - Administrator Plastic Free and Carbon Free Campus", "Delia Rowe Whitcombe - Specialist in Ocean Conservation and Law", "Josie Marrow - Creative and Communications Coordinator".

## §9 Partners
H1 "Partners". H2 "We work with others to foster collaboration and achieve our mutual goals more effectively". Logo row: "Deepwater Pledge", "The Kelpline Sea Commission", "Coastal Nature Union", "ToxFree Network", "HALT Global", "SHE Shapes Climate", "Larkspur Trusts", "FINS FOR LIFE", "The Seafloor Council".

## §10 Contact and footer
H1 "Contact". H3 "Solstice Works House", "hello@solsticeworkshouse.example", social icons "Visit Solstice Works House's LinkedIn profile" and "Visit Solstice Works House's Twitter profile". H3 "Get in touch", form fields "Name", "Email", "Your Inquiry", button "Submit", note "Required fields". Footer "© Solstice Works House | 2024".

## §11 404 view
Fixed nav at the top, H1 "Oops! That page can’t be found.", "Search for:" field with "Search" button, H2 "Most Used Categories" — "No categories", H2 "Archives" — "Try looking in the monthly archives. 🙂" with a "Select Month" dropdown, then the same Contact section and footer.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Fixed header | — | — | verified |
| 2 | Nav from hero bottom to fixed top | .5s | ease | verified |
| 3 | Hero background (video in source) | loop | — | verified, replaced by CSS animation |
| 4 | Keyframes a / b (fade in) | 1s | ease forwards | verified |
| 5 | Keyframe c | 3s infinite | not recorded | verified |
| 6 | Keyframe d | 1s, .2s delay | linear both | verified |
| 7 | General transitions | .3s | ease | verified |
| 8 | prefers-reduced-motion | present | — | verified |
| 9 | Hero fade-in | not timed | — | unverified |

## Responsive
Only desktop observed. Under 900px: priority pairs, issue cards and team cards stack into one column; nav wraps to two rows.

## What Does Not Exist
Prices, testimonials, phone number, postal address, a separate contact page, blog posts, careers listings, cookie banner, loader.

## Build
One `index.html`, inline CSS and JS. Hash `#404` shows the 404 view. Scroll listener toggles the pinned nav. IntersectionObserver reveal with a 1.4s fallback. `prefers-reduced-motion` stops the hero animation and reveals.

## Verify
Nine H1 titles in order; nav pins on scroll; "▷ PLAY" inert; six team members; nine partner names; contact form and footer "© Solstice Works House | 2024"; no external requests.
