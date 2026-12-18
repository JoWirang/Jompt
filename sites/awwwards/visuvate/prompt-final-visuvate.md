# Margin Works — Premium Web Design Studio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds dark, polished studio sites where the hero itself looks like a design-tool canvas and headings mix bold sans with serif italics.

## Goal
Build a 1:1 replica of the Margin Works homepage (marginworks.example), a fictional premium web design studio serving clients worldwide. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`).

## Rules
- Copy text verbatim. Prices use "$" only, never a three-letter currency code; the pricing intro says "US dollars" in words.
- Colours (visual estimates): black `#0A0A0A` background, white `#FFFFFF` headings, mid grey `#9A9A9A` body, blue hero gradient `#1E3A8A` → `#3B82F6`, white pill buttons, outlined secondary buttons, colourful project and blog thumbnails.
- Type: large bold geometric sans with serif italic accent words; small uppercase tier labels; grey sans body. Generic font stacks only.
- Tool, platform and client names are fictional stand-ins. Logos are text only.
- No loader, no splash, no awards badge. The source shows a cookie card bottom-left; keep it.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Brand "Margin Works" (stylised V mark, text only). Observed 27 Nov 2026 on desktop 1919×998. /about redirects to /about-us ("About Our Web Design Studio | Margin Works"); /blog ("Web Design Insights & Tutorials | Margin Works") and /contact ("Contact — Start Your Web Design Project | Margin Works") load; /pricing and /careers show a black 404 ("Page Not Found | Margin Works") with a diagonal rainbow line and a dark "404" card.

## §2 Header
"Skip to content" link; logo "Margin Works"; nav "Home", "About Us", "Works", "Services", "Blogs", "Templates"; toggle "Switch to light mode"; white pill "Let's Connect". After scrolling the header shrinks into a floating dark pill.

## §3 Hero
Black with tall blue gradient panels left and right. Small label "Design In Details". Heading "Crafted Websites / Lasting Impressions" with bold sans "Crafted", serif italic "Websites", serif italic "Lasting", bold sans "Impressions". Subheading "Premium websites crafted for bold brands." Buttons "Get in touch" (white pill) and "See our work" (outlined). Below: a dark design-tool canvas — left "Layers" panel (Home, Hero, Tech Stack, Introduction, Featured Works, Services, Approach, FAQs, CTA, Footer; Hero highlighted blue); top toolbar "Collapse panels", desktop/mobile view, "w 1919px | 100%", Select, Zoom, Pan, "Ticker speed, 1x", "Canvas theme, dark", "Interface language, EN", tabs Pages / Layers / Assets; a centre grid of project thumbnails (4Dolfins, Ardor, Averleigh, Horizone, Alvara House, Aveline Dental, Auro, Fovea, Aune, Loudwell, Norholm Freight, Photofolio, Tigre-Tigre, Halden Roofing, Forma, Ironwood, Longitude Society, Aesthica, Kingswell Law, Lumora, Restra, Evercraft); two round "Margin Works team member" photos; right panel "Position / Size".

## §4 Tech Stack
"Tools and platforms we build with": Sitecraft Studio, Notebloc, Framekit, Pixelsuite, Muse AI, Pagewave, Meshforge, Traffiq Analytics.

## §5 Introduction
"Design that speaks. Delivery that converts." Margin Works creates focused digital experiences that captivate audiences and drive growth, combining bold design with strategy. Links "About Us", "See our work".

## §6 Featured Works
"Our Works" with a horizontal name nav: 4Dolfins, Orvel, Lasada Pippen, Amble, Tarn, Ardor, Averleigh, Horizone, Alvara House, Stillroom, Aveline Dental.

## §7 Services
"Elevate your digital footprint." Links "View all services", "Start a project". Services: Crafted Websites, Website Redesign, eCommerce Website Design, CMS & Dynamic Websites, Landing Pages & Microsites, Consistent Identity, Motion & Interaction Design, UX Centric Strategy, Performance Optimization, Maintenance & Ongoing Support. Sub-heading "Platform flexibility. Design consistency." with platforms Pagewave, Blogpress, Sitecraft, Sitecraft Legend Partner, Hostnest, Squarebox, Shopfront, Framekit. Tags "UI/UX Design", "Brand Identity", "Code Customization", "Website Design & Development".

## §8 Pricing
"Pricing" — "Starting points in US dollars, stated up front — every project is quoted on its actual scope before a…" (cut off on the source). Three cards, each with "Start a project" and "Details":
- BUSINESS WEBSITE — "from $800" — "The full presence — three core pages designed from the ground up, on a CMS you run yourself." — "3 core pages, custom design", "CMS for your own updates", "Animation and interactions", "Basic SEO setup".
- ECOMMERCE STORE — "from $1,500" — "A complete store — catalogue, cart and checkout, with a dashboard you can actually run." — "Product, cart and checkout pages", "Payment and shipping integration", "Store management dashboard", "Mobile-first shopping experience".
- CUSTOM BUILD — "from $3,000" — "Larger platforms and long-running partnerships — scoped together before anything is quoted." — "Discovery and scoping first", "Multi-collection CMS architecture", "Advanced motion and interaction", "Maintenance and support plans".

## §9 Our Approach
Six items: "Discovery First", "Mobile-First Design", "Conversion-Driven", "Pixel-Perfect Development" (label "Desktop / Alex / Gangu"), "Seamless CMS Launch", "Future-Ready".

## §10 Testimonials
"Testimonials"; stats "30+ Projects delivered", "98% Client satisfaction", "12+ Years combined experience". Quote "03 of 3", "5 out of 5": "Talented, creative, and most importantly trustworthy. They completed the revisions even after the p…" — SAMIR AL ZARIN, Tamarind Training Center. Manual "Previous testimonial" / "Next testimonial"; no autoplay.

## §11 FAQs
"Frequently Asked Questions": "How do I get started with Margin Works?", "How involved do I need to be during the project?", "How long does it take to build a website?", "Do you provide support after the website is launched?", "Do you create responsive and eCommerce websites?", "Do you work with international clients?" Answers: start via the contact form (reply by email or chat); share content, preferences and feedback at key stages; most sites take 2–6 weeks; maintenance and post-launch support; all sites are fully responsive plus full eCommerce stores; most work is international.

## §12 CTA and Footer
Huge white "Create Bold. / Deliver Better.", buttons "See our work", "Get in touch", a giant white "V". Social links Photogram, WorkLink, Chirp, ChatLine. Columns: Company (About, Work, Privacy Policy, Terms and conditions), Services (Crafted Websites, Website Redesign, eCommerce Design, CMS & Dynamic Sites), Resources (Blog, Templates, Cookies, FAQs), Contact (Email: hello@marginworks.example, Phone: +00 0000 000 000). "Based in Eastvale", "Serving the US, UK & worldwide", "©2026 Margin Works. All rights reserved."

## §13 Cookie Card
Rounded dark card bottom-left: "Cookies, briefly" — "One optional cookie tells us which pages earn attention, and lets us see if our ads led to a contact request. Nothing personal, nothing sold — details in the privacy policy." Buttons "Decline" (outlined) and "Accept" (white).

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Loader | Load | None | Not present |
| 2 | Header shrink | Scroll | Becomes a floating dark pill | Verified |
| 3 | Canvas ticker | Auto | Thumbnail grid drifts slowly ("Ticker speed, 1x") | Verified |
| 4 | Testimonials | Click | Manual previous/next only | Verified |
| 5 | FAQ accordion | Click | Opens one answer | Not tested |

## Responsive
Only desktop was observed. Under 860px hide the canvas side panels, stack pricing and approach cards.

## What Does Not Exist
No loader, no awards badge, no autoplay carousel, no newsletter, no three-letter currency codes.

## Build
Single `index.html`, inline CSS and JS; thumbnails as CSS gradients; links use `#`.

## Verify
Header shrinks; prices verbatim; testimonial controls cycle; FAQ toggles; cookie card dismisses; no external requests.
