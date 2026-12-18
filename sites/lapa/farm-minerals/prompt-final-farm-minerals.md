# Velora 43 — Agricultural Product Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds scroll-driven product landing pages exactly as observed, without redesigning or inventing copy.

## Goal
Build a 1:1 replica of Velora 43 (velora43.example), a fictional maker of dissolvable fertilizer tablets: the home page plus sub-pages. /pricing, /contact and /careers are one identical branded 404; /about and /blog are live pages, top part only. Write ALL copy from `spesifikasi-farm-minerals.md`; do not invent text.

## Rules
- No video, no images: the 3 `<video>` tags in the raw HTML are NOT built; the hero tablet and the 404 graphic are CSS/SVG panels.
- There are NO prices on this site; build none.
- The H1 follows the browser observation ("Meet CropTab™ Fertilizer"), not the raw HTML H1 ("Fertilizer, Reinvented.").
- Build the quotes verbatim as listed; add no others.
- Do not invent content below the fold on /about and /blog.
- Colours: cream #f4ede6, off-white #fffbf7, sage #e7e9e2, olive #7c914c / #596a33 / #404f1d, orange #ff6319, green #7ab800, near-black #0d1a12, greys #353735 / #6b6e6e. Use a generic geometric sans-serif stack with Arial fallback.
- No loader and no cookie dialog.

---

# Replica Specification

## §1 Identity
Name "Velora 43"; product "CropTab™"; site type: agricultural product landing page. No meta description.

## §2 Header
Sticky: "MENU" left, logo "Velora 43" centre, "CONTACT US" right; an outlined "LEARN MORE" link top right during the hero.

## §3 Hero
H1 in three lines "Meet" / "CropTab™" / "Fertilizer". Summary intro: CropTab is a dissolvable tablet for plant nutrition, a different way to feed crops. Buttons "SHOP CROPTAB" and "CHECK OUR SCIENCE". Pinned, scroll-driven panel: a black tablet drops into water, splashes, sinks, bubbles rise, then "Meet CropTab™" appears. It moves only on scroll.

## §4 As featured in
"AS FEATURED IN": "THE CIRCUIT", "Field Science Weekly", "Ledger Daily", "Nextwave", "CAPITAL REVIEW", "StartupBeat", "MODE", "WIRELINE", "THE DAILY STANDARD", "NEW RESEARCHER", "The Market Journal", "HOURGLASS", "NEWS 24".

## §5 Problem and mechanism
"We found a better way"; "67%" — "OF FERTILIZER NUTRIENTS NEVER REACH THE CROP." — "— SOURCE: NATIONAL SOIL INSTITUTE"; "Most fertilizers miss the crop." "How a CropTab™ Works"; "THE SIMPLE ACT OF FEEDING"; "3 SECONDS" / "FROM DISSOLVED TO SOIL"; "1 MINUTE" / "FROM APPLICATION TO UPTAKE"; links "SEE HOW IT WORKS", "MEET THE MAKERS".

## §6 Benefits
"THE CROP TAB WORKS": "60% LESS SHIPPING CARBON", "2X MORE NUTRIENT PER POUND", "0 WASTE. 0 RUNOFF", "100% AMINO-CLOTHED"; "100% OF CROPS" / "GROWTH BENEFIT". Then H2s "GROWING MORE FROM LESS", "PROVEN WHERE IT COUNTS", "The CropTab™ Difference", "THE PROVEN LEADER".

## §7 Field trials and products
"FIELD TRIALS"; "10 TRIALS • 4 SEASONS • 10+ CROPS"; cards "CORN IN IOWA", "POTATOES IN IDAHO", "LETTUCE IN TEXAS", "PEAS IN OREGON", "SOYBEANS IN IOWA", "PEPPERS IN NEW MEXICO", "LETTUCE IN CALIFORNIA", "SOYBEANS IN ILLINOIS"; results "15% YIELD INCREASE", "14% YIELD INCREASE", "11% YIELD INCREASE"; "VIEW THE TRIALS", "VIEW THE FIELD TRIALS". Products (no prices): "NUTRIPEAK™ BASE" ("SHOP NUTRIPEAK BASE"), "CROPTAB™ NPK" ("SHOP CROPTAB NPK"), "ELEVATEFEED™" ("SHOP ELEVATEFEED"); "EXPLORE THE PRODUCTS".

## §8 Quotes, story, community, footer
- Quotes (all caps): "WITH A 60% REDUCTION IN SHIPPING CARBON AND INCREASED YIELD, CROPTAB™ IS ONE OF THE MOST EXCITING AGRICULTURAL PRODUCTS TO COME ALONG IN DECADES." — "Dr. Ines Valcourt, Soil Scientist, Ridgefield Agricultural College"; "THIS PRODUCT HAS MADE ME RETHINK MY ENTIRE APPROACH TO CROP NUTRITION. IT'S THE REAL DEAL." — "OWEN TALLIS, TALLIS ACRES, GREENVALE, CALIFORNIA"; "WE DON'T SHIP PRODUCTS. WE SHIP SOIL INTELLIGENCE." — "MARCUS HOLLOWAY, CEO AND FOUNDER, Velora 43"; "WE DON'T JUST MAKE FERTILIZER. WE STUDY THE SOIL." — "JANE RIVERA, CTO, Velora 43"; "I DON'T SELL FERTILIZER. I SELL HOPE." — "MARCUS HOLLOWAY, CEO AND FOUNDER, Velora 43".
- "Built for Mars".
- Blog preview: "The Hidden Cost of Fertilizer Runoff" — "JANE RIVERA • 9 MIN READ"; "Inside CropTab™: How Science Changed the Way We Feed Our Crops" — "JANE RIVERA • 9 MIN READ"; "READ THE STORY", "DISCOVER THE FULL STORY".
- "Latest from the community": nine tiles "@velora43" (one reads "@velora43.DOES_JANE"); "+ FOLLOW".
- Footer: "HOME", "PRODUCTS", "SCIENCE", "FIELD TRIALS", "ABOUT", "CONTACT", "MACRONUTRIENT FERTILIZERS", "MICRONUTRIENT FERTILIZERS", "FEED ADDITIVES", "CROPTAB™ NPK", "NUTRIPEAK™ BASE", "ELEVATEFEED™", "FOOD SAFETY", "ABOUT US", "APPROACH", "SUSTAINABILITY", "BLOG", "CONTACT", "hello@velora43.example", "LINKEDIN", "INSTAGRAM", "FACEBOOK", "X", "PRIVACY POLICY", "TERMS OF USE", "WEBSITE BY", "© 2026. Velora 43 INC."

## §9 Sub-pages
- 404 (pricing, contact, careers): header visible; large "4 4" graphic with an asparagus/leaf panel as the "0"; H1 "Page not found"; "THIS PAGE DOESN'T EXIST — BUT YOUR PLANTS STILL DESERVE THE RIGHT NUTRIENTS. RETURN TO THE HOMEPAGE TO KEEP EXPLORING VELORA 43."; "WHERE TO GO NEXT": "PRODUCTS", "SCIENCE", "FIELD TRIALS", "ABOUT", "CONTACT", "SITEMAP", "LLMS.TXT", "• BACK TO MAIN •".
- About: H1 "About Velora 43"; labels "COMPANY", "SINCE 2021", "FOUNDED IN WESTBROOK, CA"; summary intro (founded 2021 in Westbrook, California; carbon-encapsulated plant nutrition; CropTab is the first product; work on soil, sustainability and field trials); H2 "What we make", "How the technology works". Top only.
- Blog: H1 "Blog"; breadcrumb "HOME · BLOG"; summary intro (writing on plant nutrition, sustainability, soil science and field experiments); H2 "Most Fertilizers Miss the Crop. CropTab Is Built to Hit It", "Hidden Energy Inside Your Crops", "Built for Mars". Top only.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Hero tablet drops into water (pinned, scroll-driven) | scroll-linked | — | observed |
| 2 | Sticky header | — | — | verified |
| 3 | Buttons / hover | all .3s; .25s / .35s / .4s transforms | cubic-bezier(.16,1,.3,1) | verified |
| 4 | Larger transitions | all .7s | cubic-bezier(.23,1,.32,1) | in CSS |
| 5 | Spin keyframe | .8s infinite | linear | in CSS |
| 6 | Section reveal on scroll | not recorded | — | not verified |

## Responsive
Breakpoints (max-width) 991px, 767px, 479px. Radii 50%, 3px, 12px, 22px. Text sizes 1.5em, 2em, .9em, 1em, .8em; 14px, 18px. The source has no reduced-motion rule; the replica adds one.

## What Does Not Exist
Prices, a loader, a cookie dialog, a visible video player, a meta description.

## Build
One `index.html`, inline CSS and JS, hash views for home, 404, about and blog, scroll-linked SVG tablet animation, respect `prefers-reduced-motion`.

## Verify
- Home sections in the order above; no prices anywhere.
- 404 shows the "4 4" graphic and the WHERE TO GO NEXT links.
- No external requests, no `<video>`/`<audio>`.
