# Solstice Works Group — Outdoor Roofing Company Homepage (1:1 Replica Prompt)

## Role
You are a senior front-end developer rebuilding an outdoor-roofing company homepage as a faithful, self-contained static replica.

## Goal
Recreate the Solstice Works Group homepage (Home/reload state): fixed white header, "AS SEEN ON" TV video strip, fixed hero with stacked "PREMIUM" and H1, scroll-driven 8-service tab section, "why choose" features, three roof types, consultation form and footer, plus the fixed "START CHAT" tab and chat avatar.

## Rules
- One `index.html`, inline CSS and JS only; no external fonts, images, scripts, iframes or requests.
- Copy verbatim. Never invent testimonials (the site has none). No prices anywhere.
- "WHAT CAN Solstice Works Group DO FOR YOU?", "WHY CHOOSE Solstice Works Group?" and "Instagram" / "SOLSTICEWORKSAU" are plain text, not headings.
- Embedded players, chat and reCAPTCHA iframes become labelled placeholder panels. The "play_video" picture is a still image with a play icon, not a video.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
- Name: Solstice Works Group ("SHELTER SYSTEMS") — https://solsticeworksgroup.example. Tab title "Comprehensive Outdoor Roofing for Shade and Comfort".
- Type: outdoor roofing company (patios, verandahs, pergolas and more) across Australia.
- Palette: greys #929496 / #545759 / #e3e4e5 / #f1f1f2, steel blues #7ca5ba / #83b1c8, orange-red accent #e8410d, white.
- Type: plain sans for body and a condensed display sans for headings (generic stacks).

## §2 Header (fixed, 70px, white)
- "ABOUT US", "ROOFING DESIGNS", logo "Solstice Works Group SHELTER SYSTEMS", "CONTACT US", "02 5550 1480".
- Fixed vertical tab "START CHAT" at the middle of the left edge; fixed round chat avatar "Online Agent" bottom right.

## §3 As seen on (pale blue)
- H2 "AS SEEN ON REMODEL OR REBUILD"; H2 "Watch Solstice Works Group in Action on National TV!".
- Video thumbnails "Patio Lane, Coral Beach" and "Coreform Insulated Panel" with a red play button and "Watch on video platform".

## §4 Hero (image fixed at top 70px)
- Stacked word "PREMIUM" with H1 "Comprehensive Outdoor Roofing Services across Australia".
- "At Solstice Works Group, we specialise in high-quality roofing systems for your outdoor spaces."
- "Based in Westbrook Park, Harbourton, every Solstice Works Group panel is crafted using genuine SteelGuard® coating".

## §5 Services (scroll-driven sticky tabs)
- Plain text "WHAT CAN Solstice Works Group DO FOR YOU?".
- Tab labels "PATIOS" … "COMMERCIAL" above; eight H2 panels advanced by scroll: Patios, Verandahs, Pergolas, Alfrescos, Carports, Gazebos, Outdoor Rooms, Commercial — each with "DISCOVER …" (e.g. "DISCOVER PATIOS").
- A still "play_video" image panel (warehouse/forklift photo with play icon).

## §6 Why choose
- Plain text "WHY CHOOSE Solstice Works Group?".
- H2 "Vibrant Colours with Long-Term Protection", "Customisable Structural Styles for Every Space", "Industry-Leading Warranty & Trusted Dealer Network", "Roofing Built for Australian Conditions".
- Roof types (no prices): "Aluminium Roofing", "Single Skin Roofing", "Insulated Roofing".

## §7 Consultation
- H2 "Let’s Build Your Perfect Outdoor Space"; H2 "Request a Solstice Works Group representative to get in touch with you for a free consultation and quote."
- Fields "First name", "Last name", "Phone number", "E-mail address", "Suburb", "Postcode", "Enquiry type", "Product you are interested in...", "Tell us about your project....."; button "SUBMIT".

## §8 Footer
- Plain "Instagram" / "SOLSTICEWORKSAU".
- "CONTACT US ON" / "02 5550 1480" / "OR EMAIL US AT" / "hello@solsticeworksgroup.example"; "GET INSPIRED BY FOLLOWING US:"; "SIGN UP TO Solstice Works Group NEWSLETTER:" + "SIGN UP"; "WEB DESIGN STUDIO". No postal address.

## §9 Other pages (documented)
- /pricing, /about, /contact, /careers: H1 "404", "Nothing to do here...", "The page you were looking for doesn't exist anymore. Or maybe it never existed.", "Back to homepage".
- /blog: H1 "Blog", subtitle "Your go-to source for everything outdoor living — expert advice, design inspiration, product spotlights, and seasonal guides to help you create your perfect outdoor space.", "Search the Blog", "Popular Categories", "Recent Posts".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Header fixed (70px) | n/a | n/a | Verified |
| 2 | Hero image fixed (top 70px) | n/a | n/a | Verified |
| 3 | Service tabs sticky, scroll-driven | scroll-linked | n/a | Verified |
| 4 | Arrow animation | 5s | linear, infinite | Verified |
| 5 | Spinner | 2s | linear, infinite | Verified |
| 6 | Scale-out pulse | 1s | ease-in-out, infinite | Verified |
| 7 | Lightbox zoom-in | .4s | ease | Verified |
| 8 | General transitions | .3s | ease-in-out | Verified |

## Responsive
- Desktop observed. Stack the form and features under 800px; hide the side chat tab on narrow screens.

## What Does Not Exist
- No video element, no testimonials, no prices, no cookie banner, no modal. The first-load variant without the "AS SEEN ON" strip is documented only.

## Build
- Single `index.html`; sticky service tabs update from scroll position with JS.

## Verify
- Copy verbatim, plain-text labels are not headings, tabs follow scroll, no network requests, reduced motion stops the arrow and pulse loops.
