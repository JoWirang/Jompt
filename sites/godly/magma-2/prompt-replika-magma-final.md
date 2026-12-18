# ClearLedger Prime — Collaborative Drawing App (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds dark, card-heavy app dashboards for creative communities, plus clean white marketing pages.

## Goal
Build a 1:1 replica of ClearLedger Prime (fictional real-time collaborative drawing platform, clearledgerprime.example) as one `index.html` with two hash views: the signed-in dashboard home (default) and Pricing (`#/pricing`). Other marketing pages (blog, contact, careers, features, draw-together, education, marketplace) are documented in the spec file but are out of scope for this single-file build. English copy verbatim.

## Rules
- The home observed is the signed-in dashboard (app header + left icon rail), not a public landing. Do not invent a logged-out homepage.
- Copy text verbatim. Prices exactly: "$9.99 a month" / "or 1,099 Primes." and "375 Primes a month"; never write a currency code.
- Dashboard dark (near-black background, dark grey cards); marketing pages white with light grey panels; a purple accent (estimated), red "LIVE" badges, green online counts. Generic grotesque sans stack only.
- Artwork and photos are labelled placeholder panels (CSS gradients). Gallery cards show a white-arc spinner on a dark card (0.5 s linear infinite, measured).
- No cookie banner, no pop-up, no form, no `<video>`. A small black chat bubble sits bottom-left and does nothing.
- No conventional footer on the dashboard; it ends at "Made with ClearLedger Prime".

---

# Replica Specification

## §1 Identity
Title "Draw, Collaborate & Create with Artists Around the World | ClearLedger Prime". English. Desktop observed only.

## §2 App header and rail
"ClearLedger Prime" home, "Product", "Marketplace", "For Education", "Blog", "Community", "Resources", search "Search...", "Help", "Members & Followers", user options. Left rail of app icons.

## §3 Hero
H1 "Draw together". "Create on a shared canvas, in real time. ClearLedger Prime is a drawing platform for artists and teams who want to sketch, collaborate, and grow together." Buttons "Start drawing", "My boards", "For Education".

## §4 Art Jams
"Draw with others in Art Jams" — "Collaborate with other artists on one canvas in real time" — cards "random composition challenge! LIVE 8 FEATURED Ends in 3d", "Draw my OC Shroom LIVE 2 Ends in 2d" — link "View all live jams".
"Upcoming Art Jams" — "Have something in mind? Schedule your own and gather an audience" — cards "Simon's awesome birthday party 192 LOBBY Starts in 8mo", "Pre-Christmas jam! 🎄 150 Starts in 7d" — button "Create New Art Jam".

## §5 Remix and Artspaces
"Join in the challenges, remix the work!" (remix placeholder cards). "Discover Artspaces to join" — "Your next collab is out there" — "diligent students … 9,307 members | 155 Online", "Official ClearLedger Prime Artspace … 8,380 members | 172 Online", "[🎃] BLOCKLANDIAS … 10,723 members | 137 Online" — "View all Artspaces", "Create Artspace".

## §6 Featured, Discover, closing
"Featured Works" (placeholder panels), "Discover" (gallery placeholders with spinners), "Made with ClearLedger Prime" — "Explore artwork made inside the app, from collaborative jams to solo sketches, all drawn by our community." — button "New board".

## §7 Pricing view
Public header (logo, menu, "Log in", "Draw"). H1 "Get more of everything with / Blaze". "$9.99 a month" / "or 1,099 Primes." — "Get Blaze". "What's in Blaze": "no ads More screen space — Draw, browse and chat without a single ad, anywhere in ClearLedger Prime."; "larger drawings More layers on 8k canvas — Paint on canvases up to 8192 × 8192 px with up to 200 layers."; "shop and earn Get Primes and do even more — 375 Primes a month to tip artists, buy brush packs and join paid jams." "Everything in Blaze": up the limits (30 undo steps instead of 15; Up to 200 layers; Unlimited brush presets; Unlimited version history); more space (Canvases up to 8192 × 8192 px; 10 GB storage; 500 MB imports; Premium API access); go extra (No ads, anywhere in ClearLedger Prime; 375 Primes a month; The Blaze badge next to your name; Change your username weekly); collab more (Up to 50 people on a canvas; Up to 5 sessions at once; Video calls and screensharing). Closing "Ready for more?" / "Get Blaze". No toggle, no Spark price table.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration/Easing |
|---|---|---|---|---|
| 1 | Live Art Jam cards / galleries | load | static in captures | not recorded |
| 2 | Brief dark blank screen before content (pricing) | first load | verified, not a branded loader | not recorded |
| 3 | Gallery card spinner (white arc) | load | verified | 0.5 s linear infinite |
| 4 | Product dropdown, hovers, chat widget | click / hover | not observed | not recorded |
| 5 | Marquee, carousel, counters, video, cookie banner | — | do not exist | — |

## Responsive
Desktop only observed. Under 900px hide the left rail and stack card rows to two columns.

## What Does Not Exist
Logged-out homepage, company About page (/about is an error page), cookie banner, forms, video playback, dashboard footer.

## Build
One `index.html`, inline CSS/JS, hash routes `#/` and `#/pricing`, CSS placeholders, `prefers-reduced-motion` stops the spinner.

## Verify
Dashboard H1 "Draw together"; pricing shows "$9.99 a month" and "or 1,099 Primes."; no currency code; no external requests.
