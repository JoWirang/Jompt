# Harbor Craft 86 — Advanced Nuclear (SMR) Company Website (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds corporate energy websites 1:1: a pale-blue transition overlay revealing the wordmark, a beige page with a cutaway reactor hero, scroll-revealed headings, a manual 8-slide industry carousel, a team grid, a black footer and a black cookie banner.

## Goal
Build a 1:1 replica of the Harbor Craft 86 homepage, a fictional advanced small modular reactor (SMR) company building a high-temperature gas-cooled reactor (HTGR). One self-contained `index.html`. English copy verbatim.

## Rules
1. Copy text verbatim. Truncated text (ending "…") stays truncated; never complete it.
2. No prices anywhere; "30 MWth", "950 °C" and "10²¹ joules" are technical specs. Never write a currency code.
3. The H2 "Powering the World" sits ABOVE the H1. The hero has NO CTA button.
4. Carousels are manual only (no autoplay).
5. Palette: light blue #D3E7FF (overlay), dark blue #3D5E86, blue #628AD1, navy #29313F, beige #F1F0EB, duck-egg #F1F5F8, dark grey #1B1B1B, grey #7D7D7D, white. Generic sans stacks.
6. No external resources, `<video>` or `<img>`; images are CSS/SVG placeholders. Respect `prefers-reduced-motion` (skip the overlay animation and reveals).

---

# Replica Specification

## §1 Identity
"Harbor Craft 86" — page title "Harbor Craft 86 | Harbor Craft 86". Multi-page on the source (About, Technology, Solutions, Our Edge, Team, Investors, News, Contact, Careers); only the homepage is built. A pale-blue full-screen transition overlay reveals the black wordmark on load (no percentage, no spinner). A black cookie banner shows bottom-right on every page.

## §2 Header
Logo "Harbor Craft 86" left. Nav "Company", "Technology", "Solutions", "Our Edge", "Our Team", "Investors", "News", language selector "EN" / "JP", button "Get in Touch".

## §3 Hero
H2 "Powering the World" above a large cutaway reactor image (parallax shift on scroll). H1 "Clean Heat and Electricity to Power a World of Industrial Applications". No button.

## §4 "The Name Reflects our Mission"
"Projections by the U.S. Department of Energy show that annual global energy demand by the year 2050 will reach one billion times one trillion (Harbor Craft 86) units of energy (joules)." Button "Discover Our Story". "Our name, Harbor Craft 86, reflects our commitment to being part of the solution for meeting this tremendous need by providing clean, reliable heat and power." Pronunciation "\ ˈhär-bər-ˌkraft \" and "One Harbor Craft 86 equals 10²¹ joules, or one billion trillion joules."

## §5 Technology teasers
"Modernizing Proven Technology" — "We're the only Western advanced small modular reactor (SMR) company modernizing the established, pub…" — link "Explore Our Technology". "Design Meets Resilience" and "Intelligent Systems" — "Our modernized design leverages artificial intelligence and AI-based digital twins to streamline ope…"

## §6 "HC Reactor" stats
"Reactor type" / "HTGR"; "Generating capacity" / "30 MWth"; "Heat Output" / "UP TO 950 °C".

## §7 "Unmatched Heat Capabilities"
"Our HC advanced SMR will be designed to operate at temperatures up to 950 °C, which is approximately…" Filter buttons "Cities & Infrastructure", "Materials & Manufacturing", "Fuels & Upstream", "H₂ Hydrogen" (set an active state only).

## §8 Industry carousel — "Modernizing Nuclear Technology Unlocking High-Temperature Systems"
Manual, counter "1 / 8"…"8 / 8", controls "Previous slide" / "Next slide"; each slide has "Learn more about this Solution":
1. "Oil & Gas" — "Carbon-Free Process Heat for the Oil & Gas Industry"
2. "Chemical" — "Clean Power and Process Heat for Chemical Plants"
3. "Transportation" — "Carbon-Free Energy for Aviation, Transportation, and Shipping"
4. "Steelmaking" — "Clean Process Heat and Electricity for Steelmaking"
5. "Mining" — "Carbon-Free Process Heat and Electricity for Mining and Refining"
6. "Data Centers" — "Clean, Steady Power for Data Centers"
7. "Communities" — "Innovative Nuclear Energy for Communities"
8. "Desalination" — "Zero-Carbon Energy for Desalination"

## §9 "24/7 Clean Energy as a Service"
"We provide our customers with a range of financing and operational benefits, including the option to…" Link "Contact Our Team".

## §10 "Meet the International Team Behind Our Technology"
"Harbor Craft 86 brings together world-class experts in nuclear engineering, large-scale project managemen…" Six people: "Mateo Shimura" — "Co-Founder, President and CEO, Board of Directors"; "Jordan Hale" — "Co-Founder, Chief Commercial Officer, HCROC President"; "Rania Vell" — "Co-Founder, Principal, Strategic Advisor to the CEO"; "Kenji Kunimoto, Ph.D." — "Co-Founder, Harbor Craft 86 KK Chief Nuclear Officer"; "Felix Southam, Ph.D." — "Chief Technology Officer"; "Jon Kessler" — "Executive Vice President of External Affairs". Link "Meet the Full Team".

## §11 "Building the Nuclear Workforce with HCROC"
"Through Harbor Craft 86's workforce subsidiary, the Harbor Craft 86 Reactor Operating Company (HCROC), we will…" Link "Contact Us to Learn More". People carousel with counter "1 of 6" (manual).

## §12 "Connect With Us."
"Our team is here to provide information on our advanced technology and performance capabilities." Button "Contact Our Team".

## §13 Footer (black)
Heading "Harbor Craft 86". Links "Company", "Technology", "Solutions", "Our Edge", "Investors", "Our Team", "News", "Careers", "Contact Us", "LinkedIn", "Follow Us on X". "© 2026 Harbor Craft 86. All rights reserved.", "Privacy Policy", "Terms of Use", "Manage Cookies" (re-opens the banner), "Designed with Studio Example".

## §14 Cookie banner (black, bottom-right)
"We value your privacy" — "By clicking "Accept", you agree to the storing of cookies on your device to enhance site navigation, analyze site usage, and assist in our marketing efforts. View our Privacy Policy for more information." Buttons "Preferences", "Reject", "Accept".

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing |
|---|---|---|---|---|
| 1 | Transition overlay | load | pale-blue screen, wordmark revealed, then slides away | not recorded (replica 900ms) |
| 2 | Hero image parallax | scroll | reactor image shifts / re-crops | not recorded |
| 3 | Heading reveal | scroll into view | headings/text appear | not recorded |
| 4 | Industry carousel | Previous/Next click | slide changes, counter "n / 8" | not recorded; no autoplay |
| 5 | People carousel | click | person changes, counter "n of 6" | not recorded; no autoplay |
| 6 | Hover on links/buttons | hover | opacity/colour change | .2s ease |

## Responsive
Only desktop observed. Breakpoints 479/767/991px; grids stack on small screens.

## What Does Not Exist
No percentage loader or spinner, no prices or currency codes, no video playback, no marquee, no other pop-ups, no hero CTA, no sign-in gate.

## Build
One `index.html`, inline CSS and JS, no external URLs, links "#".

## Verify
H2 above H1; carousel counters update; overlay plays once and is skipped with reduced motion; cookie banner hides and re-opens via "Manage Cookies"; no external requests.
