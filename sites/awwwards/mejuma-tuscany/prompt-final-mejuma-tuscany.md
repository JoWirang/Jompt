# Halcyon Co One — Property Services Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds calm, photo-led real estate service sites with high-contrast serif wordmarks and olive and mustard accents.

## Goal
Build a 1:1 replica of Halcyon Co One, a fictional turnkey property service for Tuscan homes (search, purchase, renovation, local coordination). One `index.html` with hash routes: home, `#/contact`, and any other path (`#/pricing`, `#/about`, `#/blog`, `#/careers`) showing the same minimal "Page Not Found" page. English copy verbatim.

## Rules
- Colours (visual estimates): warm cream `#F7F3EA` page, pale grey `#EDEBE6` for statement, footer and 404, dark olive-brown `#4A4433` for text, loader and cookie dialog, mustard `#D9A441` for pills and banners, white on dark photos. Serif (high contrast, huge wordmark that overflows the frame) for headings, clean sans for body, labels, prices and buttons, small uppercase eyebrows.
- All photographs are labelled placeholder panels (CSS gradients with a caption). No `<video>` tag: the hero was a still photo in every capture, and the Contact video shows "Unable to play media." as a labelled panel.
- Copy stays as shown, including the footer link "Our proces" (appears cut off in the source).
- On the very first load the source showed six different properties; after a reload it showed four. Show the four plus a visible note listing the six (Casalino, Casale Sant'Angelo, Podere Il Borgo, Casale di Campagna, Villa Belvedere, Podere Le Colline). Do not claim which set is right.
- The cookie dialog (bottom right, olive) appears on every page and its buttons do nothing. A bot-check widget seen on Contact is not built. Do not write currency codes; use the euro sign.
- Durations were not recorded: loader, marquee and reveal use plausible values (reveal 0.75 s, cubic-bezier(0.65, 0.05, 0, 1)). Support `prefers-reduced-motion`.
- Only desktop 1919x998 was observed; stack columns on narrow screens.

---

# Replica Specification

## §1 Loader
Full-screen olive-brown with the white serif wordmark "Halcyon Co One", then the hero appears.

## §2 Header
Left "Halcyon Co One"; right a dark pill "Menu" and a round dark button "...". On scroll the header becomes a floating cream pill, centred (name left, "Menu" and "..." right). Menu does not open.

## §3 Hero
Full-screen dusk photo panel (stone terrace with arched loggia, cypress, pool, hills), huge white serif "Halcyon Co One" overflowing the frame, tagline bottom left: "Discover a carefully curated selection of Tuscan homes, with personal guidance every step of the buy".

## §4 Intro (cream)
Eyebrow "Turnkey property solutions". Heading "We guide the search, purchase, renovation and local coordination of your new Tuscan home." Paragraph: the mission is to make buying and owning a home in Halcyon Co One as good as living in it; every project is tailored with one trusted partner from concept to completion, based on trust, honest advice and local expertise. Pill "How it works". Right: photo panel looking through open French windows to a garden.

## §5 Selected properties (horizontal row of cards: photo, name, Price / Location / Size)
- "La Valle di Semifonte" — "€185,000 - €415,000" — "Certaldo (FI)" — "57 m2 - 156 m2"
- "Dimora Montecchio" — "€250,000 - €750,000" — "Tuoro sul Trasimeno (PG) Umbria" — "62m2 - 177m2"
- "Le Logge Del Papa" — "€700,000" — "Siena" — "158m2"
- "Tuscan Farmhouse Portion in the Heart of Chianti Classico" — "€570,000" — "Vitignano (Siena)" — "150 m2"
No arrows; auto-advance unverified.

## §6 Mustard banner
"Curious what we have to offer?" with link "Explore our properties".

## §7 Process
"Leave the complexity to us." with yellow pill "Our solutions" and a small courtyard-fountain panel. Steps: ".01 Discover" (needs, investment goals, location, practical requirements); ".02 Find" (curated shortlist, guided viewings); ".03 Secure" (purchase guidance, trusted local network, notaries and mortgage advisers); ".04 Coordinate" (local point of contact after purchase, coordinating contractors, monitoring renovation); ".05 Arrive" (handed over ready to enjoy, furnished by the buyer or fully furnished). On first load the list had four steps: Property search, Legal & purchase guidance, Renovation & design, On-the-ground coordination.

## §8 Statement (pale grey, centred)
"Buying in Italy is romantic. Managing it from abroad rarely is." Then a paragraph on language barriers, legal procedures, permits, contractors and distance, and on coordinating the whole journey from search and purchase to renovation, furnishing and local management.

## §9 Story
Photo panel of a woman with coffee at a mosaic table in a field; "We went through the same journey ourselves… It was one of the best decisions of our lives. Now it's your turn." Yellow pill "Read our story".

## §10 Landscape banner
Tuscan hills panel with "Why choose Halcyon Co One" repeated three times in giant white serif (simple CSS marquee).

## §11 Why choose Halcyon Co One (four cards)
"Handpicked by design / Curated homes"; "Built with confidence / Verified projects"; "Personal guidance / One contact"; "Local experience / Local expertise".

## §12 Closing CTA
"Let's meet!", "Thinking about Halcyon Co One?", a short paragraph that the process can be exciting and sometimes overwhelming and they have been through it. Links "Send us a message" and "Read our story"; couple-in-a-field panel.

## §13 Footer (pale grey)
Giant olive serif "Halcyon Co One". Links "Turnkey solutions", "Properties", "Our proces", "Halcyon Co One", "About", "Contact". Phone "+00 555 010 0144"; Mail "hello@halcyoncoone.example"; socials Snapgram, Linkedup, Facepage. Bottom bar "Halcyon Co One, 2026", "Privacy policy", "Legal notice".

## §14 Contact page
Giant serif "Get in touch"; video panel "Unable to play media."; phone, mail and socials as above; "Whether you're exploring the idea of buying a home, actively searching or ready to buy, we're here to help. Give us a call, send us a Chatline or email us, and we'll be happy to answer your questions."; yellow pill "Chatline us"; heading "Your local contact in Halcyon Co One. We're happy to assist you in Dutch, German, English or Italian."; "Email Form" with Name, Surname, Phone, Mail, Message and a "Send" link (does nothing); couple photo panel; same footer.

## §15 Not Found
Pale grey, dark file icon with "!", large serif "Page Not Found", "The page you are looking for doesn't exist or has been moved", black button "Go Home".

## §16 Cookie dialog
Bottom right, olive: "Our website uses cookies", "Overview", toggles "Functional" (checked, disabled), "Analytics", "Marketing & Social Media", buttons "Reject all", "Accept Selection", "Accept all". Fades in after about 2 s.

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Full-screen loader, then hero | load | verified |
| 2 | Header turns into floating cream pill | scroll | verified |
| 3 | Sections and cards reveal | scroll into view | verified |
| 4 | "Why choose" marquee | load / scroll | unverified |
| 5 | Property row auto-advance | load | unverified |
| 6 | Hero video, Contact video | load | do not exist |

## Responsive
Desktop only observed. Stack to one column under 900 px.

## What Does Not Exist
Autoplay video, carousel arrows, pricing/about/blog/careers pages (all 404), a form on the home page, non-property prices.

## Build
One `index.html`, inline CSS and JS, hash routing, no external resources, generic font stacks.

## Verify
- Four property cards with the exact prices; the first-load note is visible.
- `#/pricing` shows the 404; `#/contact` shows the contact page.
- Header becomes a pill after scrolling.
