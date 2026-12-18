# Cedar & Linen Group — All-in-One Commerce Platform (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds large commerce-platform marketing sites: a dark green-black gradient hero, pill buttons, crisp neutral-grey cards, labelled media panels and dense multi-column footers.

## Goal
Build a 1:1 replica of the Cedar & Linen Group home page and its five sub-pages (fictional commerce platform). One `index.html` holds six views switched by hash routes: home (`#/`), Pricing (`#/pricing`), About (`#/about`), Blog (`#/blog`), Contact (`#/contact`) and Careers (`#/careers`). English (US) copy verbatim; summarised copy below is a short English paraphrase.

## Rules
- Copy prices exactly and in US dollars. Where the source showed the literal "USD", write "US dollar" (for example "$27 US dollar/mo"). "$5B US" and "$2M US" stay as written.
- Heading counts per view: home 1 H1, Pricing 1, About 0 (top heading is an H2), Blog 0, Contact 1, Careers 1. The Careers H1 exists in the page but was never visible on screen; keep it visually hidden.
- Colours in words: hero gradient from very dark teal-green to near-black; brand green and a bright mint green; a vivid violet accent; a neutral zinc grey ramp for text, borders and panels; white and off-white backgrounds. Font: one neo-grotesque sans stack with generic fallbacks; H1 3.5 rem.
- Every image, collage, chat panel, logo strip, globe and video becomes a labelled placeholder panel. No `<img>`, `<video>`, `<audio>`. Videos that showed "Unable to play media." are shown as panels carrying that text.
- Dropdowns in the header ("Why Cedar & Linen Group", "Products") are never opened; their chevrons are decorative.
- No loader, no cookie dialog, no pop-up, no announcement bar, no copyright line in the footer.
- Inline CSS and JS only, no external resources. Honour `prefers-reduced-motion` (logo strip, globe and merchant carousel stop).

---

# Replica Specification

## §1 Identity
- Site: Cedar & Linen Group (cedarlinengroup.example). Type: all-in-one commerce platform marketing site. Currency on the site: US dollar only.

## §2 Navigation
- Main header (home, Pricing, About, Blog, Contact): logo left; "Why Cedar & Linen Group" (chevron), "Products" (chevron), "Pricing", "Enterprise"; bordered pill "Fall ’26 Edition"; right "Log in" and white pill button "Start for free". Sticky on home.
- Blog adds a second row: "Blog", "Find an Idea", "Starting Up", "Marketing", "Latest", "More", and "Search" on the right.
- Careers uses its own minimal header: "Cedar & Linen Group Careers", "Take the /alt path", white pill "View open roles".

## §3 Home
1. Hero (dark gradient, merchant collage right): H1 "Be the next AI all-star"; "Dream big and build fast on Cedar & Linen Group. The world’s best commerce platform."; black pill "Start for free"; link "Why we built Cedar & Linen Group" with a play mark.
2. "Browse merchant categories" tabs: "Sell everywhere people shop." (selected), "Online and in person.", "Across AI and on social.", "Locally and globally." Selected panel shows marlowshoes.example, ridgelinecycles.example, dewdropbeauty.example; the carousel later shows Meadowlark Balm, Wanderhaus Goods, Hearthware, Toyfolk.
3. H2 "Your brand has entered the chat" — "Shoppers can discover your products and check out right inside AI chats, without you lifting a finger." Link "Agentic Storefronts". Chat panel prompt "Hey Sprout, add a ‘buy 2 get 1 free’ deal..." with suggested replies.
4. H3 "Show up everywhere. Without going anywhere." — H4 "Get a store that’s built to sell" (link "Build your online store"); H4 "Control everything in one place" (links "Payments", "Fulfillment", "Retail"); H4 "Sell on every channel" (link text "scroll, search, and shop").
5. H3 "Grow around the world" — H4 "Sell across borders" (links "Cedar & Linen Group Markets", "built-in shipping tools"); image of a "Buy now" button changing language.
6. H3 "For anyone from entrepreneurs to enterprise" — H4 "Get started fast" ("Dana Holloway launched Wanderhaus Goods out of her home. Now it's a $4M+ business."); H4 "Grow as big as you want" ("Hearthware grew from a one-product shop into a cookware empire."); H4 "Raise the bar" ("Iconic toymaker Toyfolk sells direct to shoppers all around the world. All powered by Cedar & Linen Group."). Link "Pick a plan that fits".
7. H2 "Meet your secret weapon, Sprout" — H3 "Your very own commerce AI" — "Sprout spots growth opportunities and automates the busywork, right inside your Cedar & Linen Group admin."
8. H3 "What winning looks like" — "Hear how brands use Sprout to build faster and smarter." Button "Play testimonial video"; video panel "Unable to play media.".
9. H3 "Customize everything with apps" — "The Cedar & Linen Group App Store has 21,000+ commerce apps for whatever specialized features your business might need." Scrolling app-logo strip.
10. H3 "Hyperdriven by AI. Commerce to the core." — links "Open Commerce Protocol", "APIs, tools, and primitives", "Kindling: Cedar & Linen Group’s headless commerce toolkit", "Build custom storefronts", "Build for AI", "Build apps", "cedarlinengroup.example".
11. H2 "There’s no better place for you to build" — H3 "The world’s best-converting checkout" — stats "HIGHER CONVERSIONS 15%", "HIGH-INTENT SHOPPERS 250M+"; "Cedar & Linen Group Checkout with Linen Pay converts up to 50% higher than guest checkout"; footnote about an external study with a global Big Three consulting firm, April 2023.
12. H3 "Rock steady. Blazing fast." — "Your Cedar & Linen Group store runs strong, even during your most epic product drops." Rotating globe panel.
13. H3 "Cedar & Linen Group has your back" — quote "Cedar & Linen Group Capital has given us the funding we need to stock up on inventory and grow rapidly." — "Priya Lennox", "CEO, Wild Things Co." Figures "$5B US loaned out so far", "Funding up to $2M US", "0% equity".
14. H2 "Build fast on Cedar & Linen Group" — steps "01 Add your first product", "02 Customize your store", "03 Set up payments". Button "Take your shot".
15. Footer: "Back to the top"; four columns — Cedar & Linen Group: What is Cedar & Linen Group?, Cedar & Linen Group Editions, Careers, Investors, Newsroom, Sustainability; Ecosystem: Developer Docs, Theme Store, App Store, Partners, Affiliates; Resources: Blog, Compare Cedar & Linen Group, Guides, Free Tools, Changelog; Support: Cedar & Linen Group Help Center, Community Forum, Hire a Partner, Service Status. Bottom row: "Region Navigation. Current: USA | English", "Terms of Service", "Legal", "Privacy Policy", "Sitemap", "Your Privacy Choices California Consumer Privacy Act (CCPA) Opt-Out Icon"; social Facepage, Chirp, Vidtube, Instaframe, Clipstream, Linkedup, Pinboard. No copyright line.

## §4 Pricing
H1 "You’ve got plans. Us too." — "Try 3 days free, then $1/month for 3 months." Switch "Pay yearly" (on) + link "Compare all features". Yearly: Basic "$19/mo" ("For solo entrepreneurs"), Grow "$54/mo" ("For small teams"), Advanced "$299/mo" ("For global reach"), Plus "from $2,300/mo" ("For complex businesses"). Monthly (comparison table): "$27 US dollar/mo", "$72 US dollar/mo", "$399 US dollar/mo", "Starts at $2,300 US dollar/mo". Buttons "Start for free" (Basic, Grow, Advanced), "Try Plus". Credits: "Earn up to $4,500 in credits", "Earn up to $6,500 in credits", "Earn up to $8,000 in credits". Add-on "POS Pro" "+$89/mo". Panels "Checkout animation" and "Point of sale animation" ("Unable to play media.").

## §5 About
No H1. H2 "What is Cedar & Linen Group?" — "Cedar & Linen Group is a complete commerce platform to sell online or in person—whether you’re running a side hustle, retail shop, or global brand." Button "Start free trial", "No credit card required.", "Get 3 days free, then 3 months for $1/month." H2 "Start selling in no time"; H3 "Create your store", "Add a product", "Start selling". Prices: Basic "Yearly subscription price $19 US dollar per month", Grow "$54 US dollar per month", Advanced "$299 US dollar per month", Plus "Three year subscription price $2,300 US dollar per month".

## §6 Blog
No H1. Featured article "Agentic Commerce on Cedar & Linen Group: How It Works (2027)" by "Tomas Reyna", "Apr 30, 2026" (about agentic commerce and AI agents across chat assistants, AI search modes and desktop assistants). Promo right: "Start your online business today. For free.", button "Start for free", "Start free then enjoy 3 months for $1/month". Other articles: "50 Best Cedar & Linen Group Stores to Inspire Your Own (2026)" by "Lena Okafor", "Dec 2, 2025"; "International Import Shipping: 2026 Tariff Guide" by "Gideon Marsh", "Feb 18, 2025". The top-left logo was still loading on first capture.

## §7 Contact
H1 "CONTACT"; headline "You’ve got questions." / "We’ve got answers." — "From support to careers, you're in the right place to find exactly what you're looking for." H2 "Find answers quickly"; H3 "Help center" (button "Visit Help Center"); H3 "Cedar & Linen Group community" (button "Ask the Cedar & Linen Group Community"). H2 "Speak with an expert" below. No prices, email, phone or form.

## §8 Careers
Minimal header. Full-screen video frame panel (near-black, then an event scene) with copy "The world needs more entrepreneurs. Cedar & Linen Group makes it possible." and button "See for yourself"; control "Pause video". Visually hidden H1 "We make commerce better for everyone." Minimal footer: "Back to the top", "Region Navigation. Current: USA | English", "Terms of Service", "Privacy Policy", "Sitemap", "Your Privacy Choices".

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Duration / easing | Status |
|---|---|---|---|---|---|
| V1 | Hero merchant carousel | auto | Collage changes between captures | transition not recorded (stand-in 4 s) | verified |
| B1 | Sprout chat panel | auto | Prompt plus suggested replies | sparkle 8.0417 s infinite; typing not verified | unverified |
| B2 | International "Buy now" language swap | load | Only a still frame captured | not recorded | unverified |
| V2 | App-logo strip scrolls | auto | Hundreds of app logos | 60 s linear infinite (+ reverse row) | verified |
| B3 | Rotating globe | auto | Lines show sales to customers far and near | not recorded | unverified |
| B4 | Checkout / POS animations (Pricing) | load | "Unable to play media." | not playable | unverified |
| V3 | Careers hero video plays | load | Near-black, then an event scene | not recorded | verified |
| V4 | Sticky header (home) | scroll | Stays on top, no animation | n/a | verified |
| X1 | Loader / spinner | load | None visible | — | does not exist |
| X2 | Cookie dialog / pop-up | load | None | — | does not exist |
| B5 | Home testimonial video | load | "Unable to play media.", disabled | n/a | unverified |

## Responsive
Breakpoints 640, 900, 1200, 1600 px. On mobile: smaller H1, cards and steps in one column, footer columns two-up, header nav hidden.

## What Does Not Exist
Announcement bar, loader, cookie dialog, footer copyright line, H1 on About and Blog, prices in any currency other than US dollars.

## Build
One `index.html`, inline CSS and JS, hash routing for six views, no external resources, generic font stack, labelled placeholder panels.

## Verify
- H1 count per view: 1 / 1 / 0 / 0 / 1 / 1.
- All Pricing and About prices match exactly, with "US dollar" wording where listed.
- No copyright line in any footer.
