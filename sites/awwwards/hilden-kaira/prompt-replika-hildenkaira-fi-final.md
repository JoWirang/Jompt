# Currents Media — Social Media Studio Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds clean, text-led agency sites with an elegant high-contrast serif, pale yellow-green cards and silver metallic emoji-style imagery.

## Goal
Build a 1:1 replica of the Currents Media site, a fictional social media agency from the fictional city of Valmarin in Northmere. One `index.html` with two views: the home page and "Our approach" (hash route `#/approach`, page title "Our approach | Currents Media"). English copy verbatim.

## Rules
- Copy text verbatim, including the original typos and joined words: "Currents Mediaén &Currents Media uses cookies", "fromcompanies", "as your are", "watch ads.Advertising", "ORGANICS GIVES YOU LEVERAGE.", "Show case" (two words). Do not fix them.
- Keep numbers exactly: "1 962 142", "42 514", "1 334 927", "38 617", "1 452 391", "30 227", "230k+", "163k+", "169k+", "305k+", "100k+", "205k+", "182k+", "156k+", "159k+", "1/5", "01", "02", "03".
- Services are numbered 01 Organic, 02 Ads, 03 Training but appear in the page order Training (03), Ads for social (02), Organic content (01). The testimonial counter reads "1/5" while only one testimonial heading is shown.
- Truncated texts are copied up to the cut and marked "[truncated — rest not observed]"; do not complete them.
- Nothing animated was verified: no loader, no scroll-reveal, no hover effects, no motion on the carousel (plain slide swap). All videos showed "Unable to play media." — render thumbnails with that label; no `<video>` tag.
- Colour and type were observed only on the Our approach page and are described in words: warm pale grey / off-white page, black text, pale lime-yellow cards, a lime button with a black arrow, a small red dot on the active nav item, silver metallic decorative shapes and metallic emoji-style images (heart, clapping hands, winking face, fire, dove, podcast, eyes looking left, quote marks), all drawn with CSS/SVG. Headings: very large elegant high-contrast black serif; navigation and body: small plain sans. No hex codes or font names are known; use generic stacks.
- Desktop only was observed; stack to one column under 800px.

---

# Replica Specification

## §1 Cookie notice (first load only)
Shown at the bottom: "Zone 1" / "Notice" / "Currents Mediaén &Currents Media uses cookies to understand how visitors engage with the website, so that we can improve our services and deliver content that people like. These cookies may also be used for advertising purposes." with links "Cookie Policy" and "Accept". It is dismissed with its close control; "Accept" is not used; it does not return after a reload (use session storage).

## §2 Home, in order
1. **Top navigation** — "Our approach", "Our story", "Work", "Blog", "EN", lime button "Get in touch".
2. **Hero** — H1 "If you can't reach a million people with 0€ ad spend, your branding sucks." Line "We will 10x your social presence or work for free until it's done." Links "Our approach" and "Work with us".
3. **Testimonials** — "Currents Media understands our audience and voice, and delivers results" — "Alma Rowe" / "CMO, Fitcentral Rally"; "We've reached a huge audience fast, with total peace of mind" — "Nea Marlowe" / "CMO, Fenwick & Co".
4. **Case carousel (1/3, 2/3, 3/3)**, controls "Previous slide" and "Next slide", plain swap with no motion. Each slide has a case title, three video cards (thumbnail with "Unable to play media.", caption, a number, an age such as "13 days ago", and views) and the block "Social reach from past 30 days" with "Organic views" and "Likes", then "Show case".
   - Slide 1: "Northmere's largest gym chain: "This is how social media should be done"". Captions "Three years ago a complaint was filed about us on equality and fair" (3951, "13 days ago", "230k+" views); "How do you greet a horse? 🐴 Rally CEO Hanna Ridgeway" (5078, "20 days ago", "163k+"); "Is a 20-year-old horse already old? In sport use it is, since rarely ca" (5899, "12 days ago", "169k+"). Reach: Organic views "1 962 142", Likes "42 514".
   - Slide 2: "Fenwick's social media is built to carry the spirit of a bold brand." Captions "Did your boss give you junk, a logo cap or a banana? 🎁 Jack j" (5080, "20 days ago", "305k+"); "A CV and a degree are sadly not enough. 💼 Jack tells which of your" (2639, "19 days ago", "100k+"); "Peter Penhallow co-founded the firm in 2002 with Jack Kerr" (7377, "27 days ago", "205k+"). Reach: "1 334 927", "38 617".
   - Slide 3: "Nova Daily builds the relationship between journalist and reader through social media journalism tha" [truncated — rest not observed]. Captions "The meaning of a university degree has changed, but it is valued in Nor" (2321, "20 days ago", "182k+"); "How the Saint story came about and what it was like to interview the Saint, a.k.a. " (2723, "Yesterday", "156k+"); "The new racing game launches on Thursday. It has been awaited for 13 years. Oscar" (3015, "8 days ago", "159k+"). Reach: "1 452 391", "30 227".
5. **Our services** — "Our services". In page order: "Training" (03): "We'll help your team understand social" — "If your in-house media team struggles with organic results, we can help you think like us, blueprint" [truncated — rest not observed] — link "Get in touch". "Ads for social" (02): "(and why your ad creatives benefit more from clarity than novelty)" — "Organic is where you build interest. Ads layer on top of that, taking your best-performing faces, lo" [truncated] — link "Discover our approach". "Organic content" (01): "Let's build an engaged audience for your brand." — "A strong organic presence brings you closer to your customers at scale. We'll help you build one tha" [truncated] — link "Discover our approach".
6. **Testimonial** — "1/5", "What our clients say:", "Currents Media has been with us through critical moments on Nova Daily's journey, from our founding " [truncated] — "Jonas Seppel" / "Co-Founder"; link "Read our story".
7. **Contact blocks** — "We'll call you": "We audit your social presence and contact you with clarifying questions for a final proposal." / "Share your contact info". "Contact us": "Email or call us to start the discussion right away." / "Contact information".
8. **Footer** — "Sitemap": "Home", "Our approach", "Our story", "Work", "Blog"; "Podcast": "Spotify", "YouTube", "Apple Podcast"; "Social": "Instagram", "TikTok", "Facebook"; "©" / "2026" / "All rights reserved"; "Privacy Policy", "Cookies", "©Design by Studio D". Links other than "Our approach" are non-functional.

## §3 Our approach view
1. H1 "Organic is where the money is. Ads are the amplifier."
2. Three pale lime-yellow cards: "TRUST COMES BEFORE SALES." (green tick) — "People want to buy fromcompanies they trust." / "You earn trust by showing yourself as your are." / "Good content builds trust."; "ORGANICS GIVES YOU LEVERAGE." (green tick) — "Organic reach creates new audiences at scale." / "Your advertising becomes more effective." / "Distribution costs 0€."; "ADVERTISING AMPLIFIES WHAT WORKS." (red cross) — "Ads aren't content. People don't want to watch ads.Advertising still needs content. It amplifies what already works."
3. Sticky bottom bar: "Navigate to:" "Organic vs. Ads", "How we do organic", "How we do ads", "1-day start".
4. Continuing sections only partly observed: "How we do organic" — "Improve your advertising performance" (the heading repeats in the markup) — "Your best organic content becomes your most effective paid advertising." / "We find winning formats and build ads on proven content." — "Get in touch"; "How we do ads"; "1-day start"; then navigation links and a "Get in touch" block. Mark the unobserved ends as not fully observed.
The active nav item "Our approach" carries a small red dot.

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Carousel slide swap, reach numbers change per client | Previous / Next slide | unverified (plain swap) |
| 2 | "Next slide" hover | hover | unverified |
| 3 | Scroll reveal | scroll | unverified |
| 4 | Videos | load | unverified ("Unable to play media.") |

## What Does Not Exist
Loader, verified animations, login, forms, purchases, a homepage screenshot reference for colours (homepage colour and type are unobserved).

## Build
One `index.html`, inline CSS and JS, hash routing, carousel with plain swap, cookie notice via session storage.

## Verify
- Typos and joined words are preserved; counters read "1 / 3"-style on the carousel and "1/5" on the testimonial.
- Services appear Training, Ads, Organic with numbers 03, 02, 01.
- The `#/approach` view shows three cards, the sticky bar and the partial sections; no `<video>`, no external requests.
