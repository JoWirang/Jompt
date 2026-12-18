# Broadsheet Group — Link-in-Bio Tool Website (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds a bold, colour-blocked consumer SaaS site exactly as observed on 28 Nov 2026, keeping every recorded string and leaving unobserved content as labelled placeholders.

## Goal
Build a 1:1 replica of Broadsheet Group (broadsheetgroup.example), a fictional link-in-bio tool. One self-contained `index.html` with hash views: Home (11 sections), `#/pricing` (source redirects /pricing → /s/pricing), `#/about`, `#/blog`, `#/contact` (source: /about/contact) and `#/careers` (source: /about/careers). Home tab title: "Link in bio tool: Everything you are, in one simple link | Broadsheet Group".

## Rules
- Copy recorded text verbatim. Where the record gives only a summary (parts of the hero copy, the "Create…", "Share…", "Analyze…" paragraphs, testimonial slides 2–5), show a labelled placeholder — do not invent copy. Do not invent FAQ answers; the eight questions stay collapsed.
- Do not add pages, prices, stats, testimonials or content beyond this spec. Every page has exactly one H1 as recorded.
- Currency is written as shown ("$7", "/mo"); no currency name is stated.
- The source shows a cookie dialog fixed at the bottom left on every page (it appeared after a few scroll steps): heading "We Value Your Privacy", language dropdown "English", text "We and our vendors use cookies and similar technologies to enhance your experience, analyze site traffic, personalize content, and deliver targeted advertising. We need your consent to use non-essential cookies. You can choose which categories to allow below. For more details, please see our Cookie Policy.", link "Cookie Policy", buttons "Accept all", "Reject all", "Customize my choices" (not clicked — make them inert). Render it.
- No `<video>` (the one disabled "Unable to play media." element could not be located visually), no loader or spinner; photos become labelled colour panels.
- Colours (CSS tokens): canopy `#43e660`, chartreuse `#d2e823`, chalk `#eff0ec`, charcoal `#1b1d1a`, concrete `#676b5f`, brick `#b01806`, blue `#3080ff`; white page, lime/chartreuse hero, blue and red sections, dark-forest H1, dark maroon announcement bar, black and dark-green buttons. Radii 16/24/32/48px and 9999px pills. Type: a heavy rounded display sans for headlines (H1 clamp 40–78px), plain sans body, a mono for small labels — use generic stacks.
- Desktop observed only; breakpoints in CSS: 480/768/992/1280/1440/1920.

---

# Replica Specification

## §1 Announcement bar + header
- Dark maroon bar: "Amplify your YouTube on Broadsheet Group. Connect today." ("Connect today" underlined) with a "Dismiss banner" X far right. Shown on Home only.
- White pill header: "Broadsheet Group*" logo, "Solutions", "Features", "Integrations", "Resources", "Pricing", "Log in", black button "Sign up free"; a "Skip to main content" link exists. The header hides while scrolling down mid-page and returns on scroll up / at the top (mechanism unverified; CSS has `position: sticky` and a 0.32s `cubic-bezier(.32,.72,0,1)` panel slide).

## §2 Home, in order
1. Hero (lime): H1 "A link in bio built for you." Copy (summary only — more than 70 million people use it; one link to share everything you create, curate and sell from Instagram, TikTok, Twitter, YouTube and other socials). Username field "broadsheetgroup.example" + dark-green button "Get started for free". Right: vertical stacked creator carousel with captions "Koa Sun. Lettering artist and illustrator.", "Nika and Fen. Founders of Pistachio Co.", "Zev Dante. Creator and musician.", "Myles Bonn. Host of the Perfect Persona podcast." (loops up, ease-in-out, infinite).
2. H2 "Create and customize your Broadsheet Group in minutes" — copy summary (pick a theme, add links, share; free plan mentioned) — "Start for free".
3. H2 "Share your Broadsheet Group anywhere you like!" — copy summary (social profiles, website, messages, QR code; Instagram, TikTok, WhatsApp) — "Start for free".
4. H2 "Analyze your audience and keep them engaged" — copy summary (analytics and tools) — "Start for free".
5. H2 "The only link in bio trusted by 70M+ creators" — looping logo marquee (20s linear infinite): "Serena Gale", "Pharell Vane", "Olive Rodell", "LA Comets", "Pathfinder Outfitters", "Garry Vale", "Lana Del Mar", "Tate McRay", "Hana Kattar", "Charlie XYZ", "GP1", "HBX", "Sidney Sweeting", "Funky Clove", "Coldfront", "Billie Ellis".
6. Three H3 cards: "Link in bio" — "Start with Broadsheet Group"; "Sell products and collect payments" — "Sell with Broadsheet Group"; "Sell your content" — "Sell with Broadsheet Group".
7. H2 "The fast, friendly and powerful link in bio tool." — "Explore all plans".
8. H2 "As featured in…" — "The New Amsterdam Times", "Fortbes", "TEMPO", "Varietal", "TechBrunch", "Vogel", "GX", "Refinery31", "Mashup Daily", "BWC", "The Margin", "WIRELINE", "WWF Daily", "ELLA", "HYPEHOUND".
9. Testimonial carousel "Slide 1 of 5", "Previous" / "Next". Slide 1: "What I love about Broadsheet Group is that it is everything I need to grow my business." — "Rylan Lemmon", "Owner and operator of Ryla and Crew". Other names in the markup: "Jessa Hirsch" — "My Broadsheet Group is a big part of growing my audience."; "Olive Rodell"; "Charlie XYZ"; "Tony Hawke" (their quotes not visible).
10. H2 "Questions? Answered" — collapsed: "Is Broadsheet Group the original link in bio tool?", "Can you get paid and sell things from a Broadsheet Group?", "Is Broadsheet Group safe to use on all of my social media profiles?", "What makes Broadsheet Group better than the other link in bio options?", "How can I drive more traffic to and through my Broadsheet Group?", "How many links should I have on my Broadsheet Group?", "Do I need a website to use Broadsheet Group?", "Where can I download the app?"
11. H2 "Jumpstart your corner of the internet today" — username field "broadsheetgroup.example" + "Claim your Broadsheet Group".

## §3 Footer (all views)
"PRODUCT": All Features, Link in Bio, Digital Products, Broadsheet Group Shops, Tools, Compare, Marketplace. "COMPANY": About, Careers, Contact, Newsroom, What's New, The Broadsheet Group Blog, Social Good. "COMMUNITY": Broadsheet Group for Enterprise, 2023 Creator Report, Charities, Creator Profile Directory, Explore Templates. "SUPPORT": Help Center, Getting Started, Broadsheet Group Pro, Features & How-Tos, Report a Violation. "TRUST & LEGAL": Terms & Conditions, Privacy Notice, Cookie Notice, Trust Center, Cookies Preferences, Transparency Report, Law Enforcement Access Policy, Human Rights. Language "English" (option "Português (Brasil)"). Bottom: "Log in", "Get started for free", "Download on the App Store", "Get it on Google Play", socials "Broadsheet Group", "Threads", "TikTok", "Instagram", "Discord". Two flag images and: "We acknowledge the Traditional Custodians of the land on which our office stands, The Wurundjeri people of the Kulin Nation, and pay our respect to Elders past and present."

## §4 Pricing view
Tab "Broadsheet Group Free, Starter, Pro and Premium Pricing"; "Pricing" highlighted; no announcement bar. H1 "Pick your plan. Make it yours." — "Simple pricing with powerful features, cancel anytime."
- "Starter" "$7" "/mo" — "Billed annually, or $9 monthly" — "Get started".
- "Pro" "$14" "/mo" — "Billed annually, or $17 monthly" — label "Recommended" — "Try free for 7 days".
- "Premium" "$30" "/mo" — "Billed annually, or $35 monthly" — "Try free for 7 days".
- Listed below: "Free" and "Teams and Enterprise" — "Plans from $49/mo." Member-reviews carousel "1/5" with "Previous review" / "Next review".

## §5 About view
Tab "About Broadsheet Group | The Broadsheet Group Story". Eyebrow "ABOUT Broadsheet Group", H1 "Your whole online world in one place", copy summary (more than 70 million creators, businesses, artists, podcasters, video creators and entrepreneurs), "Start for free"; right: collage of creator content cards.

## §6 Blog view
Tab "Blog | Broadsheet Group". H1 "Broadsheet Group BLOG" shown stacked very large on lime, "NOVEMBER 28, 2026" top right. Category pills: "All", "Best Practices", "Creators", "How To", "Product News", "Success Stories", "Trends".

## §7 Contact view
Tab "Contact | Broadsheet Group". H1 "Contact us" — "Need to contact Broadsheet Group? Simply tap the button below for your options." — pink pill "Contact Broadsheet Group". No form, email or phone.

## §8 Careers view
Tab "Careers at Broadsheet Group". H1 "Grow your career at Broadsheet Group." — "At Broadsheet Group, we’re empowering everyone with the tools to curate and grow their digital universe." — "See open roles"; right image on dark blue: hands typing on a white keyboard, an open book, earbuds on a teal shape.

## §8A Motion Table
| # | Motion | Trigger | Timing | Status |
|---|---|---|---|---|
| 1 | Hero creator tower carousel | load | `var(--hero-tower-duration)` ease-in-out infinite (value unrecorded) | verified |
| 2 | "Trusted by" logo marquee (duplicated group) | auto/scroll | 20s linear infinite | verified |
| 3 | Testimonial carousel "Slide 1 of 5" | click | none in CSS | verified |
| 4 | Header hide on scroll down, show on scroll up | scroll | 0.32s cubic-bezier(.32,.72,0,1) | verified |
| 5 | Cookie dialog stays fixed bottom left | scroll | — | verified |
| 6 | Progressive image loading (solid colour blocks first) | load | — | verified |
| 7 | Announcement bar appears after load | load | — | verified |
| 8 | Video "Unable to play media." / pricing reviews carousel | — | — | not verified — not built |
| 9 | Loader / spinner | load | — | does not exist |

## Responsive
Desktop only observed; stack two-column blocks under 768px.

## What Does Not Exist
No prices on Home, no loader, no visible video, no contact form, no FAQ answers, no popups besides the cookie dialog.

## Build
One `index.html`, inline CSS and JS, hash routing across six views with per-view document titles, hero tower carousel, logo marquee, testimonial slider, hide-on-scroll header, inert cookie dialog, labelled colour panels for images, `prefers-reduced-motion` respected.

## Verify
- Every view has one H1 and the recorded copy; prices "$7 / $14 / $30" with "$9 / $17 / $35 monthly".
- Placeholders mark unrecorded copy; no media tags or external requests.
