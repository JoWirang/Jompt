# Loom & Field Prime — Skincare E-commerce Store (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer rebuilding the Loom & Field Prime store homepage (a curated Australian / New Zealand skincare retailer, AUD prices, corneotherapy lens) plus its About view, exactly 1:1.

## Goal
Rebuild the site from this specification only — appearance, text, numbers, layout, components and behaviour — without adding, changing or "fixing" anything.

## Rules
1. Copy text verbatim; text that is all capitals is written in literal capitals (no CSS text-transform).
2. Do not fix typos or contradictions: "receive $50 when you spend $250 or more.Offer available for a limited time." (no space after "more.") stays; "Serums" appears TWICE in the footer Shop Products column; "Nova Rosalind" and "Nova Ross" both stay; "Mūl मूल" stays as shown.
3. Do not change numbers: "AUD $116", "AUD $66", "AUD $139", "AUD $89", "AUD $38.50", "AUD $120", "AUD $86", "AUD $140", "AUD $107", "AUD $138", "AUD $60", "$50 when you spend $250", "© 2026 Loom & Field Prime, all rights reserved.".
4. Add nothing: no cookie banner, pop-up, marquee, badge or extra section. The source showed none.
5. Interaction model: the "OUR BRANDS" carousel "Previous" is disabled at the start and "Next" was never tested — both inert; "Add to Cart" and "JOIN" are inert; hover underline on "Shop" and "About" is a plain underline with no motion.
6. Homepage plus a second About view in the same file. No login, form submission or purchase.
7. This site showed NO verified animation. The build stays equally still — no entrance animation, scroll fade, counter, loader or autoplay.
8. Photos (hero, products, ingredients, brands, footer foliage) are labelled placeholders.
9. Never invent hex codes or font names in the visible design notes; colours are described in words. Truncated copy stays truncated.

---

# Replica Specification

## §1 Identity
- Name: Loom & Field Prime — https://loomfieldprime.example. Tab title "Loom & Field Prime"; About tab "About – Loom & Field Prime".
- Type: skincare e-commerce curating Australian and New Zealand brands, AUD prices.
- Observed 27 Nov 2026, live browser, loaded twice. On first load the hero photo did not appear (plain rust-brown block with only the headline); after reload it showed a woman at a bathroom mirror applying cream, with a towel and tiled wall, warm and soft. Images load lazily — a load behaviour, not an animation.
- Palette (words): warm off-white / cream background; rust-brown / burnt-orange accents and buttons; dark brown text; footer background is a rust-brown foliage photo.
- Typography: logo and large headings in an elegant serif style; body and navigation in a plain sans.

## §2 Top Navigation (over the full-screen hero)
- Left: logo "Loom & Field Prime" with tagline "Loom & Field Prime, Loom & Field Prime" / "Loom & Field Prime — rooted in nature."
- Centre/right: "Shop", "Find Your Routine", "Ingredients", "About", "Community", "Book a Consult", plus account, search and cart icons, cart "0".
- On the About page the same nav appears rust-brown on off-white.

## §3 Hero
- Heading: "A considered edit of skincare brands from Australia and New Zealand."
- Text: "Face and body care, selected through a corneotherapeutic lens. Supporting skin barrier function and long-term skin health."
- Link: "FIND YOUR ROUTINE".
- Static newsletter card at the bottom right of the hero: "WORLD OF Loom & Field Prime" — "Join our community and receive $50 when you spend $250 or more.Offer available for a limited time." — field "Enter your email" — button "JOIN".

## §4 BEST SELLERS
- "Our approach centres on natural compatibility — ingredients that support the skin barrier, consider" (truncated).
- "PROTERA Probiome Probiotic Serum Pre & Postbiotics for Microbiome support AUD $116"
- "FLORAVIA Deflame Gut Supportive Elixir Anti-Inflammatory Ferments for Daily Balance AUD $66"
- "SOLENNE Serum No.21 Brightening Kakadu Plum & Renewing Bakuchiol AUD $139"
- "SYLKA Alpha Omega-3 Gel Capsules Skin-Nourishing Algae Oil & Barrier-Strengthening Omega-3 AUD $89"
- "SOLENNE Enlivening Body Wash Uplifting Grapefruit & Soothing Rosemary AUD $38.50"
- "ADVOCATE Mānuka Honey Mask Natural Enzymatic Actives for Hydration & Renewal AUD $120"
- Each with an "Add to Cart" button showing the same AUD price.

## §5 Find Your Routine (quiz banner)
- Image alt: "Tell us how your skin's feeling and we'll recommend a personalised routine. If we can’t match you pe" (truncated).
- Heading "Find Your Routine"; text "Answer a few quick questions so we can recommend a routine that works for you. If nothing fits, we’l" (truncated); links "Take the Quiz" and "Book a 1:1 consult".

## §6 INGREDIENTS GLOSSARY
- Heading "INGREDIENTS GLOSSARY", link "See all".
- "Calendula Flower" — "Flavonoid‑rich petals calm inflammation, accelerate healing and restore comforting ease to fragile," (truncated)
- "Australian Native Finger Lime Extract" — "Vitamin C–rich fruit gently resurfaces, brightens tone, calms inflammation and supports collagen for" (truncated)
- "Mānuka Flowers" — "Delicate mānuka antioxidants soften sensitivity, neutralise free radicals and nurture calm, balanced" (truncated)
- "Kelp Extract" — "Mineral and amino acid–rich marine extract deeply hydrates, boosts elasticity and defends against en" (truncated)

## §7 OUR BRANDS (carousel)
- Heading "OUR BRANDS"; "Skincare grounded in ceremony and continuity, every ingredient considered, every practice purposeful" (truncated). Buttons "Previous" (disabled) and "Next".
- Brands, each with "Explore range": "ADVOCATE" — "Advocate is a family-founded New Zealand brand created by Gemma Marsh and Leo Hart, inspire" (truncated); "Wildgrown Botanics" — "Wildgrown Botanics was founded by Australian herbalist and nutritionist Nina Oakley, inspire" (truncated); "Solenne" — "Founded in Western Australia in 1999, Solenne has been a pioneer in natural skincare for more than t" (truncated); "Mūl" — "Mūl मूल takes its name from the old word for “root” — a reflection of the brand's belief that heal" (truncated); "PERA Skincare"; "TrueLayer"; "SYLKA" — "SYLKA is an Australian skincare brand founded on the principles of Corneotherapy, creating barrier-f" (truncated); "Protera"; "Gentle Minds"; "Avo Mineral"; "Biora"; "MARIELLE"; "By Lumi Lumi".

## §8 SHOP
- Label "SHOP"; "Consciously crafted skincare, in sync with the natural world."; link "Shop All".
- "PROTERA Response Moisturiser (Step 1) Gentle Vitamin A & Barrier Repair AUD $116"; "PROTERA Probiome Probiotic Serum … AUD $116"; "SYLKA Alpha Omega-3 Gel Capsules … AUD $89"; "PROTERA Cream Cleanser Avocado & Jojoba Lipid-Rich Comfort AUD $89"; "PROTERA Pre-Cleanse Oil Barrier Supporting Rice Bran Lipid & Rose Repair AUD $86"; "PROTERA Luna Calm Overnight Mask Microbiome Support with Stem Cell Actives AUD $140"; "PROTERA Omega 3 Treatment Oil Omega Rich Kiwi Seed Repair & Anti-Inflammatory Care AUD $107"; "PROTERA Gel Cleanser Gentle Salicylic for Blemish-Prone Skin AUD $89"; "WILDGROWN BOTANICS Bakuchiol Cell Regenerating Serum Retinol-Alternative with brightening Vitamin C" "AUD $138"; "ADVOCATE Mānuka Honey Lip Balm Protective Blend of Waxes and Botanicals AUD $60".

## §9 COMMUNITY
- Heading "COMMUNITY", link "All Articles".
- "November 9, 2026" — "Beyond the SPF Label" — "Vol 28" — "Lena Rowan" — "Not all sunscreens are created equal. We explore the differences between chemical and mineral UV fil" (truncated) — "Read more".
- "September 8, 2026" — "How to Help Avoid Dermatitis Flares this Spring" — "Vol 27" — "Lena Rowan" — "Dermatitis" (truncated).
- "August 18, 2026" — "Common Ground: In Conversation with Nova, Founder of Steady Stance Yoga" — "Vol 26" — "Nova Rosalind" — "We connect with Nova Ross, founder of Steady Stance Yoga, to explore her evolving relationship with s" (truncated).

## §10 Skin Concern Links
- Heading "How is your skin feeling today?"; links "Acne", "Ageing", "Dry Skin", "Oily Skin", "Pigmentation", "Sensitive", "Sun Damage"; label "Skin Concern" (same links repeated).

## §11 Footer (rust-brown foliage photo background)
- "Shop Products": "Body Care", "Cleansers", "Serums", "Masks", "Moisturisers", "Oils", "Serums" (twice, as shown), "Skin Support", "SPF".
- "Customer Care": "Contact", "FAQ", "Terms of Service", "Privacy Policy", "Shipping Policy", "Refund Policy". "Learn": "About", "Community". "Connect": "Pixgram", "Facespace", "ClipTok".
- "Subscribe to our newsletter": field "Enter your email", button "JOIN".
- "© 2026 Loom & Field Prime, all rights reserved."; button "Site Credits"; "Loom & Field Prime products rooted in nature through nourishment."

## §12 About View
- "Founder" "Lena Rowan"; heading "The World of Loom & Field Prime".
- "Daily care is a quiet ceremony - we invite a more intentional approach to nurturing your skin health and overall wellbeing. Loom & Field Prime cultivates skin health tools, products and practices that are trustworthy, sustainable, and support skin integrity from the inside out."
- "Each product in our collection is handpicked by platform Founder and Corneotherapist Lena Rowan who ensures every formula meets the highest standards. Each product is meticulously vetted for efficacy, skin compatibility, and integrity - free from synthetic preservatives, artificial fragrances, and known irritants, while delivering results that respect the skin's natural function and long-term health."
- "Corneotherapy is a skin treatment methodology focused on repairing and maintaining the skin's natural barrier, the stratum corneum, by focusing on its health and integrity. Our 1:1 consultations aim to treat the root cause of your skin concerns by strengthening the skin's defenses, rather than just addressing the symptoms. This holistic approach is based on the understanding that a healthy stratum corneum is essential for overall skin health and protection against environmental stressors."
- "Each brand we partner with shares Loom & Field Prime's commitment to sustainability, ingredient transparency, and formulation excellence. We collaborate only with makers who take pride in the science and craftsmanship behind their products - those who Loom & Field Prime select every ingredient for its efficacy, purpose, and compatibility to strengthen skin's natural barrier."
- "All products are formulated and made in Australia and New Zealand, where the climate demands robust, nourishing skincare. By selecting products developed in our part of the world, we ensure that what we offer our community is not only clean and effective, but also truly suitable for the conditions and skin concerns experienced in the Southern Hemisphere."
- "Loom & Field Prime translates to wellbeing in Arabic: our ethos is deeply rooted in Loom & Field Prime, nourishment, and balance. At its core, Loom & Field Prime stands for the harmony between (skin) health, nature, and conscious living."
- "Founder Story": "Lena Rowan is a qualified Corneotherapist with a background in Health Science and over a decade immersed in holistic health and wellbeing." — "After years of navigating chronic skin conditions including dermatitis, eczema, and psoriasis, Lena sought to understand the skin beyond surface symptoms, leading her to advocate for holistic skin health methodologies: skin-first, barrier-focused approach to long-term skin integrity." — "As a wellness studio founder, Lena brings a deeply integrated perspective - blending skincare, lifestyle, movement, and nutrition. Her growing awareness of the impact synthetic ingredients have on the skin's microbiome and barrier inspired the creation of Loom & Field Prime: a consciously Loom & Field Prime skincare platform rooted in ritual, education, and AU/NZ products." — "Through Loom & Field Prime, Lena shares her philosophy where skincare is simplified, intentional, and aligned with both nature and the body's innate wisdom."
- "Contact" — "Brand Partnerships" — "hello@loomfieldprime.example" — "Follow" — "Pixgram". Same footer.

## §8A Motion Table
| No. | Motion / Element | Trigger / Location | Status | Duration / Easing |
| --- | --- | --- | --- | --- |
| 1 | Hero photo appears after reload (load behaviour, not animation) | Load / reload, hero | NOT OBSERVED | not recorded |
| 2 | Link underline on hover | Hover on Shop and About | NOT OBSERVED | not recorded |
| 3 | Product / ingredient images appear late | Scroll / load | NOT OBSERVED | not recorded |
| 4 | "OUR BRANDS" slide change | Click on Next | NOT OBSERVED | not recorded |
| 5 | Marquee | Anywhere | NOT OBSERVED | not recorded |
| 6 | Counter | Anywhere | NOT OBSERVED | not recorded |
| 7 | Loading screen | Page load | NOT OBSERVED | not recorded |
| 8 | Scroll fade / slide-in | Scroll | NOT OBSERVED | not recorded |

Documented: 0. Terminal inspection found utility classes (duration-200/300, cubic-bezier(.4,0,.2,1)) but none bound to a row above. Breakpoints measured at 1024px and 1280px; max widths 300/380/580px.

## Responsive
- Only one desktop size observed; tablet and mobile not verified. Use a single-column fallback below 1024px.

## What Does Not Exist
- No verified animation, no cookie banner, no login or age gate, no pop-up, no marquee, counter, loader or autoplay carousel, no audio, no completed purchase or form.

## Build
- One self-contained index.html, inline CSS/JS, generic serif + sans stacks, placeholder blocks for imagery, Home and About views switched by the nav, all commerce controls inert, no motion.

## Verify
- Copy, prices and contradictions exactly as listed; Previous disabled; no external requests.
