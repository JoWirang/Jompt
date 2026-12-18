# Threadline 52 — NFC Labels & HoReCa SaaS Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds friendly, airy SaaS landing pages: a pale green-white canvas, dark olive-green type, a lime accent, rounded cards, a pricing toggle and a simple FAQ accordion.

## Goal
Build a 1:1 replica of the Threadline 52 site, a fictional SaaS selling NFC labels and HoReCa (hotel / restaurant / café) services: tap-or-scan digital menus, customer feedback and reservations. One `index.html` with the home page plus two hash views: `#/digital-menu` and a 404 view for `#/pricing`, `#/about`, `#/blog`, `#/contact`, `#/careers`. English copy verbatim. Page title: "Threadline 52 ( ͡❛ ͜ʖ ͡❛) NFC Labels & HoReCa solutions".

## Rules
- Copy text verbatim, including the curly apostrophes ("It’s", "we’ll", "doesn’t"), "7/24 Support ***", "HoReCa", "Restaurants, cafés, bars and hotels etc." and the truncated lines ending in "…". Do not fix or complete them.
- Keep numbers and prices exactly: NFC "€4", "€45", "€120"; NFC + QR "€5", "€50", "€160"; "/ per month"; "First 12 days free", "First 30 days free", "2 months free"; "1 piece", "12 pieces", "Unlimited"; process steps 1–6. Prices are in euros only; never write a three-letter currency code.
- No loader, no cookie banner, no pop-up or modal, no carousel, marquee, counter or timed fade.
- The homepage has no video; the `#/digital-menu` left panel is a silent looping visual — render it as an animated CSS panel, never a `<video>` tag.
- Answers that were never opened must not be invented: only "Is Threadline 52 only for HoReCa channel?" has a known answer; the others open to an empty panel or stay closed.
- The form is visual only; it is never submitted. "Open chat", "Book a demo", "Get started", "Order Now", "Get Contact", "Instagram", "Follow on X" go to "#".
- Colours (measured tokens): ink dark olive `#1e2b0e`, lime accent `#c1f48f`, backgrounds `#eef8e4` / `#f7faf4` / `#fafef7` / `#fefffc`, grey `#777a74`; the nav "Pricing" item turns pink `#EC4899` while the pricing section is in view; cards light grey `#F3F4F6`.
- Typography: a bold grotesque display sans for headings (H1 32px desktop, line-height 100%), a neutral sans for body. Generic font stacks only. Container max width 1072px.

---

# Replica Specification

## §1 Identity
- Name: Threadline 52. Type: SaaS landing page (NFC labels and HoReCa solutions).
- Site map: one long homepage; live sub-page `/digital-menu`; `/feedback` and `/reservation` linked from cards but never opened; `/pricing`, `/about`, `/blog`, `/contact`, `/careers` all show the builder's 404 page.
- No sign-in.

## §2 Top banner
"This project Threadline 52 was a side hustle by Remy Calder and Selin Varga to sharpen our skills. It’s no longer active — check out our personal sites instead."

## §3 Header / navigation
In order: "Threadline 52" (logo), "NFC Labels", "Solutions", "Order Process", "Pricing" (anchor `#pricing`, pink while in that section), button "Book a demo".

## §4 Hero
- H1: "Delighting your customers is as quick and simple as a tap."
- Subtext: "Impressing your customers and strengthening your communication is easier and simpler than you think."
- Button: "Get started". Hero media is a still image (placeholder: a phone tapping an NFC stand).

## §5 Meet our NFC Labels
- Heading "Meet our NFC Labels"; copy fragment: "Customers often face challenges when trying to open a website by scanning the QR code with their cam…"
- Label options: "Free Demo", "NFC Stand", "NFC Sticker", "NFC Card".
- Four questions (answers not observed): "Does Threadline 52 fulfill all my business needs?", "Do I need to use another QR menu or other service?", "If there is no phone NFC feature, what happens?", "Is the label resistant to harsh conditions?"

## §6 Business mastery in a sleek suite
- Heading "Business mastery in a sleek suite" — "Use it wherever and however you want. Restaurants, cafés, bars and hotels etc."
- Cards, each with "Check Details": "Digital Menu" — "Showcase your menu as easy as a tap, forget about complex and costly physical menus." (links to `#/digital-menu`); "Feedback" — "All you need to improve your business is to listen to your customers."; "Reservation" — "We value organizing potential customers for your business."

## §7 Start your Threadline 52 journey
- Heading "Start your Threadline 52 journey" — "Drop us your details below and we’ll reach out".
- Fields: "First name *", "Last name *", "Email *", "Phone number *", "Address", "Business name *"; button "Get in touch".

## §8 Our Process
- Heading "Our Process" — "We work tirelessly to design the best experience…"
- Steps: "1 You decide on the suitable tag and service." / "2 You place the order for the tag you requested." / "3 We will contact you for further details." / "4 The service contents you wish to use will be set up." / "5 The specified tags are prepared." / "6 The tags are shipped to your business."

## §9 Pricing (`#pricing`)
- Heading "Let's get down to pricing the main topic" — "Pricing plans for businesses at every stage of growth".
- Toggle "NFC" / "NFC + QR" swaps prices instantly.
- NFC: "Single" — "€4" / per month — "First 12 days free" — "1 piece NFC Label"; "Package" — "€45" — "First 30 days free" — "12 pieces NFC Label"; "Enterprise" — "€120" — "2 months free" — "Unlimited NFC Label".
- NFC + QR: "Single" "€5"; "Package" "€50"; "Enterprise" "€160"; same free periods; labels read "NFC + QR Label".
- Shared features: "All able services included *", "Analytic tracking", "No extra fees", "Cancel anytime"; Single adds "Live Support **"; Package and Enterprise add "7/24 Support ***", "Free label renewal"; Enterprise adds "Custom Design".
- Buttons: "Order Now", "Get Contact".
- Footnotes: "* You can use our digital menu, feedback, or reservation services for free on all tags or external third-party services." / "** Live support is always accessible, but responses are provided only during specific hours." / "*** With our 24/7 support, we promptly get back to you without keeping you waiting, resolving your issues quickly."

## §10 More Questions?
Accordion; "+" turns into "−" when open:
- "Is Threadline 52 only for HoReCa channel?" — "You can use Threadline 52's tags and services in a different field according to your needs. Although the HoReCa sector is our primary focus, there are no limits to the areas where you can use us."
- "Can we change the design of the label?", "Do I need QR codes?", "How do I manage NFC label?" (answers not observed).

## §11 Footer
"Threadline 52", "Instagram", "Follow on X", button "Open chat". No copyright, email, address or footer nav.

## §12 Digital Menu view (`#/digital-menu`)
- H1 "Digital Menu".
- Text: "You can efficiently and conveniently present your business menu to users using the Threadline 52 Digital Menu service. With the NFC tag, you can utilize and customize the Digital Menu service." / "Its dynamic structure allows customers to access your menu via both NFC and QR codes, either visually or categorized, on their phones."
- Buttons/links: "Pricing Plans", "Book a demo", "Back to home page".
- Left panel: an NFC+QR card reading "Tap for the menu" / "or" / "Scan with camera", over a looping scene (a hand holding a phone, then a wooden table with the card).

## §13 404 view
Title "Page Not Found | Sitekit"; H1 "Page not found"; "This page doesn’t exist or has moved."; button "Back to home".

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing | Status |
|---|---|---|---|---|---|
| 1 | Digital Menu left panel loop | Auto | Scene alternates (hand with phone → wooden table with NFC/QR card), silent, no controls | not recorded | Verified |
| 2 | Pricing toggle | Click | Prices swap instantly (€4/€45/€120 ↔ €5/€50/€160) | not recorded | Verified |
| 3 | Anchor jump to #pricing | Click "Pricing" | Scrolls to pricing; "Pricing" highlighted pink while there | not recorded | Verified |
| 4 | FAQ accordion | Click question | "+" → "−", answer appears | spring (damping 40, stiffness 300) | Verified |
| 5–12 | Other answers, card sub-pages, CTA destinations, chat panel, social links, form submit, hover | — | Not opened / not tested | — | Not verified |
| 13–19 | Loader, homepage video, cookie banner, carousel, marquee, counter, typing/fade | — | Do not exist | — | Absent |

## Responsive
Only desktop was observed. Builder breakpoints: phone ≤809px, tablet 810–1199px, desktop ≥1200px. Stack cards, pricing plans and form fields to one column on phones.

## What Does Not Exist
Loader, homepage video, cookie banner, pop-ups, modals, carousel, marquee, counters, live pricing/about/blog/contact/careers pages, sign-in, footer copyright/email/address.

## Build
One `index.html` with inline CSS and JS; hash routing for `#/digital-menu` and the 404 paths; IntersectionObserver for the pink "Pricing" highlight; CSS keyframe crossfade for the Digital Menu panel; inline SVG/CSS placeholders for label photos. Honour `prefers-reduced-motion`. No external requests.

## Verify
- Toggle switches all three prices and label wording.
- Only the HoReCa FAQ has an answer; the "+" becomes "−".
- "Check Details" on Digital Menu opens the sub-view; `#/about` shows the 404 view; no `<video>`, no external requests.
