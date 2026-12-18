# Kestrel Works 85 — AI Context Graph Product (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds dark, data-rich product launch pages with network-graph illustrations and live counters.

## Goal
Build a 1:1 replica of the Kestrel Works 85 homepage: a graph product from the fictional software group Tessellate that automatically builds work context from every tool a team uses and serves it to AI agents. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`). The source's sub-pages (/pricing, /about, /blog, /contact, /careers) all redirect to the homepage, so build no other pages.

## Rules
- Colours (described in words): black page background; one strong product blue as the main accent with lighter blue tints; neutral greys for text and borders; small touches of red and purple; status pills in grey, green, amber and blue; a yellow scribble accent in the intro.
- Type: one neutral sans for body; a rounded brand display sans for headings; a mono face for terminal snippets. Generic font stacks only.
- App icons, portrait photos and connector logos are labelled panels or simple CSS/SVG shapes, never images.
- No prices, no cookie dialog, no testimonials or quotes anywhere.
- Statistics are live counters on the source; show the observed values with a note that they change between loads.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Tab title "Tessellate Kestrel Works 85". Meta description: "Visualize your connected work context, query the graph, surface personal insights, and build AI experiences - all from Kestrel Works 85 Explorer."

## §2 Intro Overlay
On load a full-screen black overlay with very large lettering "Kestrel Works 85", a yellow scribble across the letter "O" and the letter "A" drawn as a small network graph; it fades away. (First load showed a black screen with four small dots — purple, orange, blue, green — in the centre.) Keep it short and non-blocking.

## §3 Header (fixed, black)
"Tessellate Kestrel Works 85"; nav "About", "CLI", "MCP", "Benchmark"; buttons "Sign up" and "Log in".

## §4 Hero
H1 "Kestrel Works 85"; sub-heading "Meet the graph that automatically builds your Kestrel Works 85 context from everywhere you work"; button "See your graph preview". A graph panel: dotted lines connecting app icons, portrait placeholders and status pills "To do", "On track", "At risk", "Done".

## §5 Live Statistics
"Pieces of work indexed" 33,295,390,678; "Relationships curated" 167,221,480,451; "Weekly queries" 511,183,582; "Customers using" 350K+. Note: "Live counters — values change between loads."

## §6 Signals Carousel
H2 "Every signal from your work, in one place", with slides H2 "The context engine behind smarter AI" and H2 "Context, wherever work happens". Controls "Show previous", "Show next", "Show "The context engine behind smarter AI"", "Show "Context, wherever work happens"".

## §7 Connectors
H2 "The more you connect, the smarter your AI gets"; "~100 pre-built connectors"; link "Browse connectors (opens in a new tab)". The connector logo strip was a mostly empty black band.

## §8 Agents
H2 "Every agent, grounded in the right context"; agent chips: "Ravel Dev", "Caret", "Scriptor", "Quill Code", "Twinstar CLI", "MCP", "Quill", "ChatMuse", "Dara", "Bramble Pilot", "Likeable", "Framekit", "Codehub Pilot".
- H3 "In your agent terminal" — "Download the Kestrel Works 85 CLI" (terminal mock).
- H3 "In your browser and desktop agents" — "Connect to the Ravel MCP server".

## §9 Benchmark
H2 "Benchmark your AI. Measure the impact of your graph." Two big counters that count from "0%" up to "44%" and "48%": internal testing saw up to 44% better answer quality and up to 48% fewer tokens.

## §10 Demo Graph
"Project Fairydust" at the centre with nodes "Project Owner", "Associated Goal", "Relevant Conversations", "Contributors", "Completed Work", "Progress Demos", "Design Updates", "Documented Decisions", "Merged Pull Requests"; button "See your Kestrel Works 85". Sample-question buttons: "Draft my weekly project update" (shown pressed), "Investigate the root cause of this regression", "How is our work actually tracking to business goals and key results?", "What happened while I was on leave?". Link "Join the waitlist , (opens new window)".

## §11 Closing
H2 "Tour our demo or start exploring your own graph".

## §12 Footer
"Tessellate", "Copyright © 2026", "Privacy policy", "Terms", "Impressum", "Change language, currently English". Columns:
- Company: "Careers", "Events", "Blogs", "Investor Relations", "Tessellate Foundation", "Press kit", "Contact us".
- Products: "Ravel", "Tracklet", "Tracklet Align", "Tracklet Service Desk", "Pageline", "Clipwave", "Boardly", "Codecrate", "See all products →".
- Resources: "Technical support", "Purchasing & licensing", "Tessellate Community", "Knowledge base", "Marketplace", "My account", "Create support ticket →".
- Learn: "Partners", "Training & certification", "Documentation", "Developer resources", "Enterprise services", "See all resources →".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Intro / loader (four coloured dots, black screen ~25 s observed) | not recorded in CSS | not recorded | Not verified |
| 2 | Intro lettering with yellow scribble | not recorded | not recorded | Not verified |
| 3 | Hero graph | nodes did not appear to move | not recorded | Not verified |
| 4 | Live statistics (numbers keep rising) | not recorded | not recorded | Not verified |
| 5 | Benchmark counter 0% → 44% / 48% | not recorded | not recorded | Not verified |
| 6 | Header fixed on scroll | — | — | Verified |
| 7 | Buttons / hover (design-system library) | 175 ms; also .24–.7 s | springy ease-out curve | Verified |
| 8 | Carousel previous / next | not recorded | not recorded | Not verified |
| 9 | Modal / blanket / panel (library) | enter .15–.25 s, exit .2 s | ease-out in, ease-in out | Verified |
| 10 | Cookie dialog | none seen | — | Not verified |
| 11 | Footer | not recorded | not recorded | Not verified |

## Responsive
Breakpoints near 480, 640 and 768px. Below 768px stack stats into two columns, the agents section and demo graph into one column; the header nav collapses to the buttons.

## What Does Not Exist
No pricing, no sub-page content, no cookie dialog, no video, no spinner, no testimonials.

## Build
One `index.html`; JS fades the intro, nudges the live counters upward, runs the benchmark count-up when visible, and drives the carousel.

## Verify
- All headings and labels above appear verbatim.
- Counters show the observed values with the live-counter note; benchmark ends at 44% and 48%.
- No external requests, no `<video>`, intro and counters are static under reduced motion.
