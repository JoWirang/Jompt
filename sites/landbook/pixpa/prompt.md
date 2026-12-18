# VantageGrid Craft — Portfolio Website Builder Landing Page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who builds photography-led SaaS landing pages: charcoal and white bands, an italic serif accent line, pastel product panels, carousels and a long FAQ.

## Goal
Build a 1:1 replica of the VantageGrid Craft home page (https://vantagegridcraft.example, tab title "Portfolio Website Builder & Online Portfolio Maker | VantageGrid Craft"), a fictional portfolio website builder for photographers, artists and designers. One single-page `index.html`, English copy verbatim.

## Rules
- Copy every string verbatim, including "Its better than", "Wordpress"-style casing in quotes, the "→" arrows and the "∗" marquee separators.
- Palette (published, use exactly): off-white `#F5F6F6`, near-black brown `#110B09`, warm grey-brown `#5B544F`, teal `#4AA99B`, slate blue `#3F7F91`, bright aqua `#14D0BC` (accent only, never small body text on off-white), rose red `#C74657`, burnt orange `#A5410B`, olive `#9B9710`, crimson `#CE2344`. Charcoal near-black sections (hero, templates, examples, final CTA) alternate with white sections. Orange for the five rating stars. Pastel washes in words only: pale lilac (Portfolio), pale cream/yellow (Client Galleries), pale pink (Online Store).
- Type (no font names published): a clean geometric sans for bold, tightly tracked headlines (hero roughly 60–70px) and medium body; small uppercase sans eyebrows with wide tracking; an elegant high-contrast italic serif for the hero's second line and accent words ("Exactly the way you want.", "built on VantageGrid Craft"); large serif (italic in places) for quotes with small sans attributions. Generic stacks only.
- Imagery (portfolio screenshots, product screenshots, round customer portraits) is drawn as labelled CSS placeholders. No video anywhere. No cookie banner.
- All content must stay readable without JavaScript: the hero strip shows its first template statically, nothing depends on animation. Provide a `prefers-reduced-motion` path that stops the carousels and marquee. Stack cleanly at 390px.

---

# Replica Specification

## §1 Identity
- Name: VantageGrid Craft. URL: https://vantagegridcraft.example. Type: landing page (SaaS / software) for creatives.
- Observed live on desktop 1919×998, slow scroll top to bottom; no sign-in, submit or purchase. No mobile or tablet viewport checked.

## §2 Sticky dark navigation
Logo "VantageGrid Craft" left; menu "Product ⌄", "Made for ⌄", "Templates", "Examples", "Pricing", "Resources ⌄" (dropdowns not opened); globe icon, "Login" and a light-grey pill "Start Free →" right.

## §3 Hero (charcoal, white text, centred)
Pill "★★★★★ 4.7/5 ON REVIEWHARBOR · TOP RATED FOR 12+ YEARS" (orange stars). Headline "The portfolio website builder / for photographers, artists and designers" (second line italic serif). Sub "Portfolio website, client galleries, store. One platform to run your creative business." Button "Start Your Free Trial →". Line "15 days free trial · No card required".
Below: a full-width, self-scrolling horizontal strip of live portfolio-site screenshots, cut off at the fold, including "Interiors & RE" (Joana Bellamy), "Noémie Sorel Artiste", "Beatrix Lom" and "Clara Greystone Photography".

## §4 Audience marquee (black)
Looping "∗ PHOTOGRAPHERS ∗ ARTISTS ∗ DESIGNERS ∗ ILLUSTRATORS ∗ MODELS ∗ UI/UX DESIGNERS ∗ ARCHITECTS ∗ FASHION DESIGNERS ∗ MUSICIANS ∗"; pauses on hover.

## §5 Four-column feature strip (white)
"200+ website templates" — "Start your portfolio from a designer-made template. No code required." link "Browse Templates"; "Client galleries built in" — "Proof, deliver and sell prints without leaving the portfolio." link "See Client Galleries"; "Zero commission store" — "Sell prints, products and files from the portfolio. Keep every dollar." link "See Store"; "Real human support" — "Live chat with people who know VantageGrid Craft. Not bots." button "Start Free Trial".

## §6 Intro
"SHOW. SELL. DELIVER." / "Everything a portfolio website needs, built in." / "Portfolio, store, client galleries and blog, running together, billed as one."

## §7 Product blocks (two columns, pastel panel with screenshot on the right)
1. Pale lilac — eyebrow "PORTFOLIO WEBSITES" / "Build your portfolio website. / Exactly the way you want." / "Drag sections into place, set type, spacing and color, then publish. Your portfolio website runs on a visual editor with layout controls on every block, and custom CSS and HTML are there when you want the portfolio to do something the interface does not expose." Bullets "200+ designer-made, responsive portfolio templates", "Full visual editor, with layout, style and custom CSS controls", "Free domain for the first year on annual plans", "24/7 live chat with real people". Button "Start Your Free Trial".
2. Pale cream — eyebrow "CLIENT GALLERIES" / "Client Galleries built in. / Deliver, proof and sell images." / "Upload a shoot, set a password and an expiry date, then send the link. Clients view, favorite and download on any device. Multi-user favoriting lets a couple pick their photos together. Gallery Links send images as a standalone web gallery, separate from your online portfolio." Bullets "Private galleries with proofing and comments", "Multi-user favoriting for couples and families", "Print sales with automated fulfillment", "Gallery Links that sit alongside your portfolio, not inside it". Button "See Client Galleries".
3. Pale pink — eyebrow "ONLINE STORE" / "Sell your work. / Keep every dollar." / "Prints, products, services and digital files sell from a branded checkout on your own domain, next to the portfolio rather than off on a marketplace. CardFlow and PayNest pay you directly, and VantageGrid Craft takes zero commission on every plan." Bullets "Zero commission on every sale, every plan", "CardFlow and PayNest, paid directly to you", "Prints, products, services, digital files", "Branded checkout, run from your own portfolio domain". Button "See The Store".

## §8 Testimonial carousel (white, large serif quote, round portrait, counter "1/6"…, Prev/Next, auto-advancing, pauses on hover)
- "I've used a variety of website platforms over the years but VantageGrid Craft is by far the best. From their ease of use, well-designed eCommerce setup, well-designed themes, and unprecedented customer service. They've won my business on all fronts. Now I'm moving all of my websites to VantageGrid Craft." — Tobias R., Photographer, Sculptor, Painter (attribution not mapped in the observation)
- "VantageGrid Craft was my first choice when browsing for portfolio sites when I started my business in 2014. In only two years, business took off. I credit VantageGrid Craft's SEO capabilities with much of my success." — Kira M., Photographer
- "I went from no-site to pro-site in no time thanks to all the personal help from the VantageGrid Craft experts, often in real-time!" — Piers L., Photographer, Artist
- "VantageGrid Craft team is amazing—fast, friendly, and very knowledgeable! Their biggest strength is customer service; they usually respond within 5 minutes and are extremely helpful. Highly recommended!" — Noel F., Photographer
- "VantageGrid Craft is the best website for starters who wish to create a nice website and do not have any coding knowledge. Before choosing VantageGrid Craft, I tried over 16 website platforms and none were suitable for me." — Odile, Architect
- "I love VantageGrid Craft! I actually have both my websites with them, proving that not only are they excellent for photographers, but also for eCommerce. They offer top-notch customer service and terrific value. As if that weren't enough, my sites have started ranking better since moving to VantageGrid Craft." — Elena V., Photographer

## §9 Templates (black)
Eyebrow "TEMPLATES" / "200+ portfolio website templates, designer-made" / "Every one of these portfolio website templates is drawn by a working designer, not adapted from a stock theme. Layout, type, spacing and color are editable in the visual editor, custom CSS and HTML are available, and switching templates after launch keeps your portfolio pages, images and content intact." Cards "Color", "Porto", "Baseline", "Luma", "Sepia", "Revel" with Prev/Next and "Browse portfolio templates".

## §10 The case for one platform (white)
Eyebrow "THE CASE FOR ONE PLATFORM" / "One platform instead of / three subscriptions." / "Most photographers run a portfolio website builder, a separate client gallery tool and an online store that takes commission. VantageGrid Craft runs the portfolio, the galleries and the store in one platform at one price. No plugins. No commissions. No second logins." / "The monthly cost is the visible part. The bigger tax is three logins, three places your images live, and a print sale that lands in a different dashboard from the rest of your orders. On VantageGrid Craft the portfolio website, the client galleries and the store are one product, so a print bought from a gallery and a print bought from the portfolio arrive in the same order list." Buttons "Start Your Free Trial", "15 days · No card required". Comparison graphic: "Portfolio website builder $16/month"; "Client gallery tool $10/month"; "Online Store +commission"; versus "VantageGrid Craft: One platform. One price." Checklist "Portfolio website", "Client Galleries", "Store", "Blog", "Marketing", "SEO".

## §11 Customer stories (white, looping quote cards with portraits, Prev/Next)
Eyebrow "CUSTOMER STORIES" / "What creatives say about VantageGrid Craft's portfolio builder":
- "This is the best web service I've ever used! Its better than Sitewave, Blocksmith, you name it! The customer service is amazing and unbelievably responsive! Not to mention their designs are simple, clean and easy to use!" — Julian P., Photographer
- "Having used Blocksmith, Sitewave, Folio Suite and PressCraft - VantageGrid Craft's portfolio website builder is blowing me away! It hits the perfect balance between ease of use & advanced functions." — Pablo D., Photographer & Sculptor
- "Out of all the website builders, I found VantageGrid Craft to be the most user friendly. If I ever had a question, help was quick and efficient. Overall I'm very happy with the designs, customer service and ease of use that VantageGrid Craft provides." — Theo W., Photographer
- "VantageGrid Craft is the only provider I found with all the features needed blended in one package. Website, blog, client galleries - If you want everything in one platform, then VantageGrid Craft is the only way to go! And the support team is legendary!" — Simon B., Photographer
- "Having struggled for a long time with SnapVault and Blocksmith, VantageGrid Craft has been a joy to work with. Really happy with VantageGrid Craft. I can strongly recommend this platform." — Aurelio C., Photographer
- "Top-notch! VantageGrid Craft is simple, clean, elegant, and it just works. The design tools and UI is intuitive, consistent, and...I don't use this term lightly, usable. Kudos to VantageGrid Craft!" — Wren, Photographer
- "I love being able to show a clean portfolio but also sell prints in the integrated e-commerce system. Great stuff." — Dorian E., Fine Art Photographer

## §12 Examples (black)
Eyebrow "EXAMPLES" / "Real portfolio websites / built on VantageGrid Craft" / "Every site here is live and built by a working VantageGrid Craft customer, and each card names the portfolio template behind it. Browse more portfolio website examples, or see how to create an online portfolio for your discipline." Button "Explore Examples". Individual example cards were not captured by name — use unnamed placeholders.

## §13 How it compares (white, three numbered rows)
Eyebrow "HOW VantageGrid Craft COMPARES" / "VantageGrid Craft vs the tools / you're probably using".
1. "Portfolio-only tools" — "An online portfolio, with nothing behind it. The work looks right, then every client request after that needs another tool." / "WITH VantageGrid Craft the store, the galleries and the blog sit behind the portfolio, on the same login and the same bill."
2. "Gallery-first tools" — "Strong at delivery, lighter as a full portfolio site, and most of them take a cut of what you sell." / "WITH VantageGrid Craft the same delivery and proofing, plus a portfolio site, blog and store in one place, with zero commission on every sale."
3. "General-purpose builders" — "Generalist tools, not built for portfolio work. Client proofing and image selling arrive as third-party plugins, if at all." / "WITH VantageGrid Craft a portfolio website builder first, with galleries, store, blog and marketing built by the same team, in the same editor."
Button "Start Your Free Trial".

## §14 FAQ (white accordion, first item open)
"Portfolio website FAQs" / "Common questions about portfolio websites, and about VantageGrid Craft. Still curious? Live chat is open 24/7."
1. "What is a portfolio website?" — "A portfolio website, also called an online portfolio, is a site a working creative owns and controls, built to show a body of work to the people deciding whether to hire or buy. It is not a social profile. The domain is yours, the order and presentation of the work are yours, and the contact path runs to you directly rather than through a platform's feed, algorithm or messaging system."
2. "What should a portfolio website include?" — "Four things do most of the work. A tightly edited body of work, closer to 15 pieces than 50, because a portfolio is judged on its weakest piece rather than its best. A way to reach you from every page, not just a contact tab. An about page with a real photo and a real sentence about what you do and who you do it for. And a custom domain, because the address is the first thing a client reads and the only part of an online portfolio you carry with you between platforms."
3. "What is VantageGrid Craft?" — "VantageGrid Craft is a portfolio website builder for photographers, artists and designers. It combines a portfolio website, client galleries with proofing and delivery, a zero-commission online store, and a blog in one platform, with no coding required. VantageGrid Craft is rated 4.7/5 across 600+ reviews on ReviewHarbor and has been top rated by photographers and designers for 12+ years."
4. "Who is VantageGrid Craft for?" — photographers, artists and designers including "wedding, portrait, commercial and travel photographers, illustrators, graphic and UI/UX designers, architects, fashion designers, models, musicians and writers".
5. "How much does VantageGrid Craft cost?" — "VantageGrid Craft has four plans billed annually, from an entry plan that covers an online portfolio and store through to a top tier with the most storage and the highest client gallery limits. A standalone Client Gallery plan is available on its own if you only need delivery and proofing. Every plan includes a 15-day free trial with no credit card, a 30-day money-back guarantee, and a free domain for the first year on annual billing. Students and educators qualify for an education discount."
6. "Is there a free trial?" — "Yes. VantageGrid Craft offers a 15-day free trial with no credit card required... Every new plan also comes with a 30-day money-back guarantee"
7. "Do I need to know how to code to use VantageGrid Craft?" — "No. VantageGrid Craft is a drag-and-drop portfolio website builder... Most people have a portfolio live within a day."
8. "Does VantageGrid Craft charge commission on sales?" — "No. VantageGrid Craft charges zero commission on every sale from your online store or client galleries, on every plan. You keep the full sale price minus your payment processor's standard fee, and CardFlow or PayNest pays you directly."
9. "Can I sell prints and digital downloads on VantageGrid Craft?" — "Yes... with automated print fulfillment through its Halide Print Lab integration. There is zero commission on every sale"
10. "Can I switch to VantageGrid Craft from Blocksmith, Proofly, Lenshouse or SnapVault?" — "Yes. Photographers move to VantageGrid Craft from Blocksmith, Proofly, Lenshouse, SnapVault and Sitewave regularly... VantageGrid Craft's support team helps with the move over live chat, 24/7."
11. "How does VantageGrid Craft compare to Blocksmith, Sitewave, and PressCraft?" — "Blocksmith, Sitewave and PressCraft are general-purpose website builders; VantageGrid Craft is a portfolio website builder made specifically for photographers, artists and designers... VantageGrid Craft also answers support over live chat with real people, 24/7, which reviewers on ReviewHarbor and PeerGrid cite as a reason they switched."
12. "How does VantageGrid Craft compare to SnapVault, Lenshouse, Proofly, and Showcasely?" — answer not verified; show the question only, never invent an answer.

## §15 Live support and setup service
Eyebrow "24/7 LIVE SUPPORT" / "Real human support / in minutes." / "Ask a question and a real person on the VantageGrid Craft team answers on live chat, usually in minutes, any time of day. No AI bots. No ticket queue. The same people who answer know the editor, the templates and how a portfolio behaves once it is live, and they have solved your issue before."
Cards: "Live Support" — "Live chat and email, 24/7. Reach a real person, usually within minutes." link "Login & Get Support"; "Help Center" — "Step-by-step guides and tutorials in 20+ languages, whenever you want to self-serve." link "Go to Help Center".
Then "GET YOUR WEBSITE SET UP" / "VantageGrid Craft Website Setup Service" / "A VantageGrid Craft designer builds your portfolio website from your brief, images, and content. Review and publish." / "USD 399" struck through, "USD 199", "Limited Time Offer (One-time fee)", button "Get your website setup now". Beside it a quote from Rowan, "VantageGrid Craft customer, 2+ years · Verified ReviewHarbor review": "VantageGrid Craft's live support chat is just that — it's a real person with real answers. I'm not stuck in AI hell! I get a quick response, and the answers I need so I can get my work done." / "4.7/5 ON REVIEWHARBOR · 600+ REVIEWS · TOP RATED FOR 12+ YEARS".

## §16 Final CTA (black, centred)
"Run your creative business from one platform." / "Portfolio website, client galleries, store. Made for photographers, artists and designers." / "Start Your Free Trial" / "15 days free trial · No card required · 30-day money-back guarantee".

## §17 Footer (white, four columns)
PRODUCT — Websites, Online Stores, E-commerce Galleries, Client Galleries, Marketing Tools, VantageGrid Craft Website Setup Service, Templates, Pricing, Customer Stories, Product Updates, Integrations, Help Center, Status. MADE FOR — Creatives, Photographers, Artists, Illustrators, Graphic Designers, UI/UX Designers, Models & Actors, Fashion Designers & Stylists, Architects & Interior Designers, Musicians & Performers, Writers & Authors. EXAMPLES — Portfolio website examples, Photography portfolio examples, Art portfolio examples, Design portfolio examples, Fashion portfolio examples. ABOUT — About, VantageGrid Craft Blog, Contact, Become an Affiliate, Students & Educators, Partner Deals.
Brand line "VantageGrid Craft is the portfolio website builder for photographers, artists and designers. Build a portfolio website, deliver client galleries and sell with zero commission, in one platform." Legal "Terms of Use / Privacy Policy" and "© 2013-2026 VantageGrid Studio LLP. All rights reserved."

## §18 Persistent widgets
A closable "What's new on VantageGrid Craft" pop-up bottom-left (with "CLOSE") and a round live-chat button bottom-right.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Hero template strip | Auto | Scrolls horizontally on its own | Observed |
| 2 | Audience marquee | Auto | Loops; pauses on hover | Observed (loop) |
| 3 | Testimonial carousel | Auto / Prev-Next | Auto-advances, counter updates, pauses on hover | Observed (auto-advance) |
| 4 | Templates and customer-story carousels | Prev / Next | Step through cards; stories loop | Observed |
| 5 | Section reveal | Scroll | Gentle fade/slide in | Not measured |
| 6 | FAQ accordion | Click | Smooth height expand/collapse, first item open | Observed (first open) |
| 7 | Button hover | Hover | Slight lift | Not measured |

## Responsive
Only desktop was observed. At 390px stack the feature strip, product blocks, comparison rows, quote cards and FAQ into one column; the hero strip and carousels stay horizontally scrollable.

## What Does Not Exist
Video, cookie banner, pricing table (only comparison figures are quoted), visible email address, named example cards.

## Build
One self-contained `index.html` with inline CSS and JS: sticky nav, auto-scrolling hero strip, marquee, carousels with counters, accordion, closable pop-up, chat button. Generic font stacks, CSS placeholders for every image, no external requests.

## Verify
- Section order matches §2–§18; dark/light alternation is hero, white, … templates dark, examples dark, final CTA dark.
- Testimonial counter reads "1/6" on load; the twelfth FAQ question has no answer.
- "USD 399" is struck through next to "USD 199"; no `<video>`; no external requests; works without JavaScript.
