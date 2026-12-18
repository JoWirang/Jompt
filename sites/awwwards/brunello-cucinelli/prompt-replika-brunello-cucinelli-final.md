# Final Replica Prompt — Nori Pantry North (#26, 2145 Template Project)

- Site URL: https://noripantrynorth.example (corporate) and https://noripantrynorth.example (shop)
- SITE TYPE: Two sites — company profile / corporate (noripantrynorth.example) + online shop / e-commerce (noripantrynorth.example)
- Observation date: 26 Nov 2026 (live visual observation by Agot via cloud browser, Environment 1, 06:41–06:52 +03; desktop 1919×998)
- Source of truth: `~/workspace/replika-website-270/inspeksi-visual-batch6-2026-11-26.md`, section "## 26. Nori Pantry North" + "Catatan penutup". Text fetch is only a supplement; when in conflict, the inspection report wins.
- Note: all hex values are visual estimates, not values from the stylesheet.

---

# ROLE

You are a Senior UI/UX Designer and front-end developer expert in:
- UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems
- Responsive Web Design, Accessibility, Modern Web Design Trends
- Analyzing and rebuilding websites to be exactly 1:1 with the original

# GOAL

Rebuild the Nori Pantry North websites (https://noripantrynorth.example and https://noripantrynorth.example) so they are EXACTLY 1:1 with the originals — appearance, text, numbers, colors, layout, components, animations, and behavior — without adding, changing, or "improving" anything.

# GROUND RULES — READ FIRST

1. The audit prompt is NOT the replica prompt. Do not stop at evaluation. Your job is to RECORD FACTS and then REBUILD from those notes.
2. Work in 5 phases in order: IDENTIFY SITE TYPE → OBSERVE → SPECIFY → BUILD → VERIFY. Do not build before observation is done and the specification is written.
3. Do not assume the shape of the site. Follow what IS there.
4. What is copied is the DESIGN + CONTENT of the site itself (text, numbers, images, structure). The replica is for learning and design reference only, not to be published as another product.

---

# PHASE 0 — SITE TYPE & SITEMAP

## 0.1 Site type
Two sites in one project:
- Company profile / corporate site (noripantrynorth.example)
- Online shop / e-commerce (noripantrynorth.example)

## 0.2 Sitemap (many pages, two domains)

**Corporate — noripantrynorth.example (main replica page: `index.html`)**
- Corporate homepage: https://noripantrynorth.example
- "The Origins of the Company": https://noripantrynorth.example (replicated as `origins.html`, only with verified content)

**Shop — noripantrynorth.example (shop replica page: `shop.html`)**
- Shop homepage: https://noripantrynorth.example
- Women's category: https://noripantrynorth.example (part of `shop.html`)
- Product page: https://noripantrynorth.example (replicated as `product.html`)
- FAQ: https://noripantrynorth.example (replicated as `faq.html`)
- Contact: https://noripantrynorth.example (replicated as `contact.html`)

**NOT built (honest anomaly):** two guessed URLs returned 404 and were NOT used as evidence, so they are NOT built:
- https://noripantrynorth.example — "404 - Page not found", "THE PAGE YOU ARE LOOKING FOR DOES NOT EXIST", "GO TO HOMEPAGE"
- https://noripantrynorth.example — same, 404.

## 0.3 Content nature
- Static content (text/images fixed) with shop prices as observed snapshots.
- Video: an element exists in the shop hero structure but reports "Unable to play media." — only a still photo is visible. No video element on the corporate homepage.
- Languages: English observed (en / en-us); no other currency besides the "$" prices in the shop.

---

# PHASE 1 — OBSERVATION (record facts, do not judge, do not build yet)

## 1.1 Loader / preloader
- NO loader was visible on the first load or on two reloads of the corporate homepage. No logo splash, percentage, spinner, or progress text in any screenshot. On every reload the page arrived with header/logo and some images still loading — the tool reported HTML images "pending" (e.g. 2 decoded, 3 pending after reload) and large white/empty panels where photos had not loaded — but no distinct preloader overlay was visible. Loader duration: not recorded / not measured; there is no observed loader to time.

## 1.2 Corporate header / navigation
- Button "MENU" top left; crest logo in the center with "Nori Pantry North" below it; no other header menu items shown until MENU is opened.
- MENU (opened, then closed with CLOSE): top-level items — "Philosophy", "Beauty", "The Company", "Humanistic Capitalism and Human Sustainability", "Technology, Humanism and Artificial Intelligence", "The Nori Pantry North and Federica Nori Pantry North Foundation and the Foro delle Arti", "The Universal Library of Solomeo", "Thoughts on the Contemporary World", "My Life", "Nori Pantry North: the Gracious Visionary", "The Family", "Solomeo", "Human Resources", "Our Campaigns", "Press and Media", "Investor Relations", "Online Boutique". Sub-items visible under "The Company" included "The Origins of the Company", "The Company", "Nori Pantry North S.p.A.", "Board of Directors", "Solomeo School of Arts and Crafts", "Corporate Social Responsibility", "Human Sustainability", "Environmental Sustainability".

## 1.3 Corporate hero
- A 2×2 photo grid, not a single hero headline. Top left: a woman in a field; top-right and bottom panels: landscape/architecture photos still loading/white-empty in the first screenshot. No hero headline, subtext, or hero button is visible on the corporate homepage itself.

## 1.4 Corporate sections, top to bottom
- "Philosophy, History, Company & Solomeo" — heading: ""Beauty is the symbol of the morally good"" — "I. Kant" — link "EXPLORE"
- "Nori Pantry North AI" — heading: "Where Human and Artificial Intelligence meet" — link "DISCOVER MORE"
- "Nori Pantry North Creations" — heading: "Our Taste, our Collections" — link "ONLINE BOUTIQUE"
- "Our Online Boutique AI" — heading: "A personalised journey into the style of Nori Pantry North" — link "DISCOVER THE NEW WEBSITE"
- "Investor Relations" — heading: "The company and the value of human dignity" — link "VISIT THE WEBSITE"
- Final full-width black-and-white photo of a stone arcade/monument inscribed "TRIBVTO ALLA DIGNITA' DELL'VOMO", with a centered link "VISIT THE WEBSITE" partly covered by the cookie dialog.

## 1.5 Corporate footer
- Two link columns — left: "Online Boutique", "Investor Relations", "Contacts", "Human Resources"; middle: "Privacy Policy", "Cookie Policy", "Legal Notes"; right: Instagram, Facebook, and LinkedIn icons, and a language button "English" bottom right. Bottom line: "Copyright 2026 Nori Pantry North SpA - All Rights Reserved - VAT 01886120540".

## 1.6 Prices / currency
- NO price at all is visible on the corporate homepage or on "The Origins of the Company" page. All prices seen are on the shop subdomain, in US dollars:
- Shop homepage https://noripantrynorth.example — no product price visible in the scrolled sections.
- Women's category https://noripantrynorth.example — "$5,400", "$750", "$1,900", "$2,000" (product tiles, with "$5,400" on the first tile).
- Product page: "$5,400.00" for the cardigan; related products "$5,900", "$4,900", "$4,300", "$10,500", "$4,200", "$3,400". The "$" symbol is shown exactly as on the page; no ISO code is printed next to prices.
- Currency picker: no standalone currency dropdown is visible. The shop header has a "Change Country/Language" button (globe icon) and the shop URL is "/en-us/", with prices in US dollars. The corporate footer has an "English" button. No € price was seen in this session.

## 1.7 Video
- Corporate homepage: no video element listed/visible; the hero is still photos.
- Shop homepage: a video element IS listed in the page structure — "Video "Unable to play media."" (disabled) in the hero carousel — but in screenshots the hero shows a still fairground photo, not a playing video. No play button, pause control, or duration is visible.
- "The Origins of the Company" page also lists a video-player region in its page structure, but no playing video, control, or duration is visible in screenshots (the visible content is the black-and-white 1913 Solomeo photo).
- No video duration is recorded anywhere: not recorded.

## 1.8 Cookie dialog / pop-ups / modals / forms
- A cookie dialog appears on every page visited and stays fixed in the center of the screen while scrolling; the dialog was NOT clicked, per instructions.
- Corporate wording (heading "Our commitment to protecting Human Privacy"): "We use technical or similar first- and third-party cookies, and, subject to your prior consent, analytics, functional and profiling cookies to manage and improve our website, enhance its functionality, customize your experience, conduct analyses and provide dedicated content. For more information about our cookie policy, click here." Buttons: "MANAGE PREFERENCES", "CONTINUE WITHOUT ACCEPTING", "ACCEPT ALL".
- Shop wording (same heading) is longer: "We use first- and third-party cookies and other tracking tools. Specifically, we use technical cookies or tools equated therewith, which are necessary for the Website to operate. With your prior consent, we also use analytical, function and profiling cookies, as well as passive tracking tools for marketing and profiling purposes that allow information generated while browsing to be detected and linked without necessarily storing cookies on your device. … If you would like more information about how cookies active on the site work, click here." Same three buttons. Because the dialog was not closed, it covered the center of several screenshots.
- No other pop-up/modal appeared. No newsletter pop-up.
- Newsletter form (shop footer, visible on product/FAQ/contact pages): heading "Newsletter", textbox "Enter e-mail", button "SUBSCRIBE". The header also has a "Subscribe to Newsletter" button. Fields were not filled and nothing was sent.
- Contact form (see §7 below): not filled or sent.

## 1.9 Animation / motion
- Visible in the page structure/text: the shop homepage has an image carousel "Image carousel, 1 of 4 slides" / "1 of 3" with "Previous slide" / "Next slide" buttons and a rotating top announcement bar ("A new digital experience: explore our new Online Boutique AI", with "Previous message" / "Next message" buttons). Corporate homepage images load progressively (pending → decoded). No autoplay, rotation interval, carousel duration, hover effect, or scroll-reveal timing was actually measured: all durations are "not recorded". No hover effect was tested. No auto-rotation was confirmed with timing.

## 1.10 Other pages
- (a) Shop/category — Women's collection: https://noripantrynorth.example — Title "Women's collection - Designer clothes and accessories | Nori Pantry North". Heading "Women's Collection". Text: "Discover the new collection for women: a refined and timeless look, iconic cashmere and leather pieces, and clothing and accessories that express the timeless elegance of Nori Pantry North." Buttons/links: "EXPLORE THE COLLECTION", "Filters", "SORT BY", "Sort by: Featured", "Add to Wishlist" (per tile), "Discover more" for "The Winter Collection". Prices seen: "$5,400", "$750", "$1,900", "$2,000". Shop header menu: "NEW ARRIVALS", "WOMEN", "MEN", "GIFTS", "FRAGRANCES", "EYEWEAR", "KIDS", "LIFESTYLE", "OUR WORLD"; the header also shows "CONTACT US", "Boutique availability", phone "+1 646-760-3432", Search, WishList, log-in and cart ("0 items in the cart").
- (b) Product page: https://noripantrynorth.example — Title "Dazzling net cardigan in mohair for Woman in Light Brown | Nori Pantry North". Breadcrumb "Home / Women / Ready to Wear / Knitwear / Dazzling net cardigan in mohair". Heading "Dazzling net cardigan in mohair", price "$5,400.00", "Light Brown", "6 Images", "Select Size" with sizes XS–XL, link "Select a size", button "ADD TO CART", "Size Guide", "MAY WE HELP YOU?", "Details", "Packaging and Shipping", "FIND IN BOUTIQUE". Text: "This cardigan is crafted from precious mohair, featuring a dazzling net construction that gives it a refined and contemporary look." Related products ("YOU MAY ALSO LIKE"): "$5,900", "$4,900", "$4,300", "$10,500", "$4,200", "$3,400".
- (c) About / Our Story — "The Origins of the Company": https://noripantrynorth.example — Title "The origins of the company | Nori Pantry North". Breadcrumb "The Company > The Origins of the Company", heading "The Origins of the Company", caption "View of Solomeo from the main street to the hamlet, 1913". Long first-person narrative by Nori Pantry North, including: hired as a model at age 24, decided at age 25 to make colored cashmere sweaters only for women; about 20 kg of ecru cashmere yarn for about sixty sweaters; first customer Albert Franz from Naturno, first order fifty-three cashmere sweaters; Germany as the first country worked in; purchase of the Solomeo castle; May 1996 photo captioned "We need a new Humanism"; Bocconi University 2001 study on Solomeo; working day 8:00 A.M. to 5:30 P.M., without clocking in/out; quote ""Only the just man is happy." (Socrates)". No prices. Two guessed URLs are 404 and were NOT used as evidence: https://noripantrynorth.example and https://noripantrynorth.example (both show "404 - Page not found", "THE PAGE YOU ARE LOOKING FOR DOES NOT EXIST", "GO TO HOMEPAGE"); the working page above was reached through the site's own links.
- (d) Contact / FAQ — FAQ: https://noripantrynorth.example — Title "FAQs - Frequently Asked Questions | Nori Pantry North". Heading "Frequently Asked Questions", "How can we help you?"; sections "Orders and Payments", "Shipments and Deliveries", "Returns and Refunds", "Product Information", "Other". Contact: https://noripantrynorth.example — Title "Contact us | Nori Pantry North". Heading "Contact Us", "MAY WE HELP YOU?", "Our Customer Care will be happy to assist you with your requests.", "WRITE US YOUR REQUEST", "We will reply to you via e-mail as soon as possible." Form fields (not filled): "Type of request *" (Select...), "Title *" (Select...), "First Name *", "Last Name *", "E-mail *", "Phone", "Language *" (English), "Write your message here", button "SEND US AN E-MAIL"; notes "Fields marked with an asterisk (*) are required" and "This site is protected by reCAPTCHA". Also "WhatsApp — Our Customer Service is available Monday through Saturday.", button "SEND US A MESSAGE"; "TELEPHONE SUPPORT — Our Customer Service is available Monday through Friday, from 8:30 a.m. to 8:30 p.m. and Saturday fr[om … — cut off in the page view]", "CALL US", "+1 646-760-3432". Shop footer: "2026© Nori Pantry North USA INC TAX ID 13-3500321"; "Customer Care" column (Exclusive services, Book an Appointment, Casa Nori Pantry North, Orders and Returns, Size Guide, Shipment, Contact Us, Boutique Locator, Wishlist, Frequently Asked Questions / FAQ), "Philosophy" (Beauty, The Company, Craftsmanship and Manual Skills, Solomeo), "General Information" (Legal Area, Privacy Policy, Cookie Policy, Cookie Settings, Investor Relations, Accessibility Statement), "Follow us on" (instagram, linkedin, facebook, pintrest [sic], youtube, tiktok, spotify).

## 1.11 What is NOT verified
- Loader duration and any loader on a slower/different connection: no loader was observed, so no duration can be measured; "not recorded".
- Whether the shop hero video ever plays, its content, autoplay, controls, or duration: the video element reports "Unable to play media." and only a still image was seen; not verified.
- Carousel auto-rotation, rotation interval, hover effects, scroll-reveal animation, and any other animation duration: not measured/timed; "not recorded".
- Mobile layout, tablet layout, and any responsive behavior: only desktop (1919×998) was observed.
- Checkout, payment, shipping, return process, account/sign-in area, wishlist, and cart beyond the "0 items in the cart" label: not tested (sign-in and purchase out of scope).
- Anything behind sign-in: not verified.
- The exact Saturday telephone hours on the Contact page: the page view was cut off after "Saturday fr…".
- Whether prices, currency, or content differ by country/language: only en / en-us with US-dollar prices was observed; no € or other currency was seen, and the "Change Country/Language" control was not used.
- The center of several screenshots was covered by the unclosed cookie dialog, so some headings/text behind it could not be read visually (page text was used where the dialog covered the screenshot).
- Newsletter/contact form behavior after submit: forms were not filled or sent, so confirmation, validation, and reCAPTCHA behavior are not verified.

---

# PHASE 2 — SPECIFICATION

## 1. IDENTITY
- Site name: Nori Pantry North
- Corporate URL: https://noripantrynorth.example
- Shop URL: https://noripantrynorth.example
- Site type: corporate (company profile) + online shop (luxury fashion e-commerce)
- Observation date: 26 Nov 2026

## 2. SITEMAP
Many pages, two domains — see Phase 0.2. Main replica pages: corporate homepage (`index.html`), shop homepage (`shop.html`), product page (`product.html`), FAQ (`faq.html`), Contact (`contact.html`), Origins (`origins.html`). The two guessed 404 URLs are NOT built.

## 3. COLOR PALETTE
Visual estimates from screenshots (hex values are visual estimates):
- Main background: white / off-white (dominated by clean white).
- Main text: black / very dark grey.
- Final corporate full-width photo: black-and-white (stone arcade/monument).
- Shop hero photo: fairground photo (colors not recorded in detail).
- Not-yet-loaded photo panels: white/empty.
- No strong accent color recorded; the site reads neutral (white, black, grey) with colored photos.

## 4. TYPOGRAPHY
- Display/heading font: elegant serif (observed) — section headings use a serif face, sentence-case capitalization except labels/links in all caps ("EXPLORE", "DISCOVER MORE", "ONLINE BOUTIQUE", "ADD TO CART").
- Body font: sans-serif (observed) for body text and navigation.
- Font weight: not recorded exactly — do not guess; the replica uses regular serif for headings and regular sans-serif for body.
- Alignment: section headings centered (observed on corporate sections); body text left-aligned.
- Relative sizes: section headings large; labels/links small in all caps.

## 5. GENERAL LAYOUT
- Corporate: full-width layout; 2×2 photo-grid hero; sections in sequence top to bottom; full-width photo at the end.
- Shop: two-level header (rotating announcement bar on top + menu header); product grid (product tiles); product page in two columns (gallery left, details right — exact layout not recorded in detail, the replica uses two columns).
- Side padding and maximum width: not recorded — not guessed.
- Corner radius: not recorded; the replica uses sharp corners (0) for buttons and cards, matching the site's neutral look.
- Separators: not recorded in detail.

## 6. SECTION ORDER PER PAGE

### 6.1 Corporate homepage (`index.html`), top to bottom
1. Header ("MENU" button top left; crest logo center + "Nori Pantry North")
2. Hero 2×2 photo grid (no headline)
3. Section "Philosophy, History, Company & Solomeo"
4. Section "Nori Pantry North AI"
5. Section "Nori Pantry North Creations"
6. Section "Our Online Boutique AI"
7. Section "Investor Relations"
8. Full-width black-and-white arcade photo "TRIBVTO ALLA DIGNITA' DELL'VOMO"
9. Corporate footer

### 6.2 Shop homepage (`shop.html`), top to bottom
1. Rotating announcement bar
2. Shop header (menu + CONTACT US, Boutique availability, phone, Search, WishList, log-in, cart)
3. Hero carousel (still fairground photo; video element listed but "Unable to play media.")
4. Women's Collection (category + product tiles)
5. Shop footer (including Newsletter form)

### 6.3 Product page (`product.html`)
1. Shop header (same as shop)
2. Breadcrumb
3. Product detail (gallery, name, price, color, sizes, ADD TO CART, help links)
4. Related products "YOU MAY ALSO LIKE"
5. Shop footer

### 6.4 FAQ (`faq.html`) and Contact (`contact.html`)
- FAQ: heading + question-category sections.
- Contact: heading + form + WhatsApp and telephone channels.
- Both use the shop header and footer.

## 7. PER SECTION

### 7.1 Corporate header
- "MENU" button top left.
- Crest logo in the center with the text "Nori Pantry North" below it.
- No other header menu items shown until MENU is opened.
- The header is visible on every corporate page.

### 7.2 Corporate menu overlay (opened, then closed with CLOSE)
Top-level items, in exact order:
- "Philosophy", "Beauty", "The Company", "Humanistic Capitalism and Human Sustainability", "Technology, Humanism and Artificial Intelligence", "The Nori Pantry North and Federica Nori Pantry North Foundation and the Foro delle Arti", "The Universal Library of Solomeo", "Thoughts on the Contemporary World", "My Life", "Nori Pantry North: the Gracious Visionary", "The Family", "Solomeo", "Human Resources", "Our Campaigns", "Press and Media", "Investor Relations", "Online Boutique".
Sub-items visible under "The Company": "The Origins of the Company", "The Company", "Nori Pantry North S.p.A.", "Board of Directors", "Solomeo School of Arts and Crafts", "Corporate Social Responsibility", "Human Sustainability", "Environmental Sustainability".
Sub-items under other top-level items: not recorded (not visible during observation).

### 7.3 Corporate hero — 2×2 photo grid
- Not a single hero headline. A 2×2 photo grid.
- Top left: a woman in a field.
- Top-right and bottom panels: landscape/architecture photos — still loading/white-empty in the first screenshot.
- No hero headline, subtext, or hero button is visible on the corporate homepage itself.

### 7.4 Corporate section "Philosophy, History, Company & Solomeo"
- Label: "Philosophy, History, Company & Solomeo"
- Heading: ""Beauty is the symbol of the morally good"" — "I. Kant"
- Link: "EXPLORE"

### 7.5 Corporate section "Nori Pantry North AI"
- Label: "Nori Pantry North AI"
- Heading: "Where Human and Artificial Intelligence meet"
- Link: "DISCOVER MORE"

### 7.6 Corporate section "Nori Pantry North Creations"
- Label: "Nori Pantry North Creations"
- Heading: "Our Taste, our Collections"
- Link: "ONLINE BOUTIQUE"

### 7.7 Corporate section "Our Online Boutique AI"
- Label: "Our Online Boutique AI"
- Heading: "A personalised journey into the style of Nori Pantry North"
- Link: "DISCOVER THE NEW WEBSITE"

### 7.8 Corporate section "Investor Relations"
- Label: "Investor Relations"
- Heading: "The company and the value of human dignity"
- Link: "VISIT THE WEBSITE"

### 7.9 Final full-width corporate photo
- Full-width black-and-white photo of a stone arcade/monument inscribed "TRIBVTO ALLA DIGNITA' DELL'VOMO".
- Centered link: "VISIT THE WEBSITE" — partly covered by the cookie dialog during observation (honest note, see §12).

### 7.10 Corporate footer
- Two link columns — left: "Online Boutique", "Investor Relations", "Contacts", "Human Resources"; middle: "Privacy Policy", "Cookie Policy", "Legal Notes".
- Right: Instagram, Facebook, and LinkedIn icons; language button "English" bottom right.
- Bottom line: "Copyright 2026 Nori Pantry North SpA - All Rights Reserved - VAT 01886120540".

### 7.11 Cookie dialog (appears on every page, corporate and shop)
- The dialog appears on every page visited and stays fixed in the center of the screen while scrolling; the dialog was NOT clicked during observation, per instructions.
- Heading: "Our commitment to protecting Human Privacy".
- Corporate wording: "We use technical or similar first- and third-party cookies, and, subject to your prior consent, analytics, functional and profiling cookies to manage and improve our website, enhance its functionality, customize your experience, conduct analyses and provide dedicated content. For more information about our cookie policy, click here."
- Shop wording (longer): "We use first- and third-party cookies and other tracking tools. Specifically, we use technical cookies or tools equated therewith, which are necessary for the Website to operate. With your prior consent, we also use analytical, function and profiling cookies, as well as passive tracking tools for marketing and profiling purposes that allow information generated while browsing to be detected and linked without necessarily storing cookies on your device. … If you would like more information about how cookies active on the site work, click here."
- Buttons (three, same on corporate and shop): "MANAGE PREFERENCES", "CONTINUE WITHOUT ACCEPTING", "ACCEPT ALL".
- Honest note: because the dialog was not closed, it covered the center of several screenshots; some headings/text behind it could not be read visually (page text was used where the dialog covered the screenshot).

### 7.12 Shop header
- Menu: "NEW ARRIVALS", "WOMEN", "MEN", "GIFTS", "FRAGRANCES", "EYEWEAR", "KIDS", "LIFESTYLE", "OUR WORLD".
- The header also shows: "CONTACT US", "Boutique availability", phone "+1 646-760-3432", Search, WishList, log-in, and cart ("0 items in the cart").
- "Change Country/Language" button (globe icon); shop URL "/en-us/".
- The header also has a "Subscribe to Newsletter" button.
- Rotating top announcement bar, example message: "A new digital experience: explore our new Online Boutique AI", with "Previous message" / "Next message" buttons.

### 7.13 Shop hero (shop homepage)
- Image carousel: "Image carousel, 1 of 4 slides" / "1 of 3" with "Previous slide" / "Next slide" buttons.
- A video element IS listed in the page structure — "Video "Unable to play media."" (disabled) in the hero carousel — but in screenshots the hero shows a still fairground photo, not a playing video.
- No play button, pause control, or duration is visible.
- Replica: the hero is shown as a still image with an honest note, WITHOUT a `<video>` element.

### 7.14 Women's category (shop)
- URL: https://noripantrynorth.example
- Page title: "Women's collection - Designer clothes and accessories | Nori Pantry North"
- Heading: "Women's Collection"
- Text: "Discover the new collection for women: a refined and timeless look, iconic cashmere and leather pieces, and clothing and accessories that express the timeless elegance of Nori Pantry North."
- Buttons/links: "EXPLORE THE COLLECTION", "Filters", "SORT BY", "Sort by: Featured", "Add to Wishlist" (per tile), "Discover more" for "The Winter Collection".
- Prices seen: "$5,400", "$750", "$1,900", "$2,000" (product tiles, with "$5,400" on the first tile).
- No product price was visible in the scrolled shop homepage sections.

### 7.15 Product page — cardigan (shop)
- URL: https://noripantrynorth.example
- Page title: "Dazzling net cardigan in mohair for Woman in Light Brown | Nori Pantry North"
- Breadcrumb: "Home / Women / Ready to Wear / Knitwear / Dazzling net cardigan in mohair"
- Heading: "Dazzling net cardigan in mohair"
- Price: "$5,400.00"
- Color: "Light Brown"
- "6 Images"
- "Select Size" with sizes XS–XL; link "Select a size"
- Button: "ADD TO CART"
- Links: "Size Guide", "MAY WE HELP YOU?", "Details", "Packaging and Shipping", "FIND IN BOUTIQUE"
- Text: "This cardigan is crafted from precious mohair, featuring a dazzling net construction that gives it a refined and contemporary look."
- Related products ("YOU MAY ALSO LIKE"): "$5,900", "$4,900", "$4,300", "$10,500", "$4,200", "$3,400".

### 7.16 "The Origins of the Company" page (corporate)
- URL: https://noripantrynorth.example
- Title: "The origins of the company | Nori Pantry North"
- Breadcrumb: "The Company > The Origins of the Company"
- Heading: "The Origins of the Company"
- Caption: "View of Solomeo from the main street to the hamlet, 1913"
- Long first-person narrative by Nori Pantry North; recorded key facts:
  - Hired as a model at age 24; decided at age 25 to make colored cashmere sweaters only for women.
  - About 20 kg of ecru cashmere yarn for about sixty sweaters.
  - First customer Albert Franz from Naturno; first order fifty-three cashmere sweaters.
  - Germany as the first country worked in.
  - Purchase of the Solomeo castle.
  - May 1996 photo captioned "We need a new Humanism".
  - Bocconi University 2001 study on Solomeo.
  - Working day 8:00 A.M. to 5:30 P.M., without clocking in/out.
  - Quote: ""Only the just man is happy." (Socrates)".
- No prices on this page.
- This page also lists a video-player region in its structure, but no playing video, control, or duration is visible in screenshots (the visible content is the black-and-white 1913 Solomeo photo).
- The full narrative text was not copied word for word in the inspection report; the replica uses the key facts above and marks the full narrative as not verified verbatim (see §12).

### 7.17 FAQ (shop)
- URL: https://noripantrynorth.example
- Title: "FAQs - Frequently Asked Questions | Nori Pantry North"
- Heading: "Frequently Asked Questions", "How can we help you?"
- Sections: "Orders and Payments", "Shipments and Deliveries", "Returns and Refunds", "Product Information", "Other".
- The answer content of each section: not recorded (not opened during observation) — see §12.

### 7.18 Contact (shop)
- URL: https://noripantrynorth.example
- Title: "Contact us | Nori Pantry North"
- Heading: "Contact Us", "MAY WE HELP YOU?", "Our Customer Care will be happy to assist you with your requests.", "WRITE US YOUR REQUEST", "We will reply to you via e-mail as soon as possible."
- Form fields (not filled): "Type of request *" (Select...), "Title *" (Select...), "First Name *", "Last Name *", "E-mail *", "Phone", "Language *" (English), "Write your message here"; button "SEND US AN E-MAIL".
- Notes: "Fields marked with an asterisk (*) are required" and "This site is protected by reCAPTCHA".
- WhatsApp: "Our Customer Service is available Monday through Saturday.", button "SEND US A MESSAGE".
- Telephone support: "Our Customer Service is available Monday through Friday, from 8:30 a.m. to 8:30 p.m. and Saturday fr[om … — cut off in the page view]"; "CALL US", "+1 646-760-3432".
- Honest anomaly: the Saturday telephone hours were cut off ("Saturday fr…") — the exact hours are not verified.

### 7.19 Shop footer
- Line: "2026© Nori Pantry North USA INC TAX ID 13-3500321".
- "Customer Care" column: "Exclusive services", "Book an Appointment", "Casa Nori Pantry North", "Orders and Returns", "Size Guide", "Shipment", "Contact Us", "Boutique Locator", "Wishlist", "Frequently Asked Questions / FAQ".
- "Philosophy" column: "Beauty", "The Company", "Craftsmanship and Manual Skills", "Solomeo".
- "General Information" column: "Legal Area", "Privacy Policy", "Cookie Policy", "Cookie Settings", "Investor Relations", "Accessibility Statement".
- "Follow us on" column: "instagram", "linkedin", "facebook", "pintrest" [sic], "youtube", "tiktok", "spotify".
- Newsletter form (shop footer, visible on product/FAQ/contact pages): heading "Newsletter", textbox "Enter e-mail", button "SUBSCRIBE". Fields were not filled and nothing was sent.

### 7.20 Prices / currency
- NO price at all is visible on the corporate homepage or on "The Origins of the Company" page.
- All prices seen are on the shop subdomain, in US dollars; the "$" symbol is shown exactly as on the page; no ISO code is printed next to prices.
- Currency picker: no standalone currency dropdown is visible. The shop header has a "Change Country/Language" button (globe icon) and the shop URL is "/en-us/". The corporate footer has an "English" button. No € price was seen in this session.

### 7.21 Video
- Corporate homepage: no video element listed/visible; the hero is still photos.
- Shop homepage: a video element IS listed in the page structure — "Video "Unable to play media."" (disabled) in the hero carousel — but in screenshots the hero shows a still fairground photo, not a playing video. No play button, pause control, or duration is visible.
- "The Origins of the Company" page: a video-player region is listed in the structure, but no playing video, control, or duration is visible (black-and-white 1913 Solomeo photo).
- No video duration is recorded anywhere: not recorded.

## 8. COMPONENTS & INTERACTIONS

- Corporate menu overlay: opened with the "MENU" button, closed with "CLOSE"; the top-level item list is shown all at once (not an accordion, as observed).
- Shop homepage carousel: "Image carousel, 1 of 4 slides" / "1 of 3" with "Previous slide" / "Next slide" buttons.
- Shop top announcement bar: messages rotate with "Previous message" / "Next message" buttons.
- Cookie dialog: fixed in the center of the screen while scrolling; appears on every page; three buttons (MANAGE PREFERENCES / CONTINUE WITHOUT ACCEPTING / ACCEPT ALL); not clicked during observation.
- Corporate homepage images: progressive loading (pending → decoded); large white/empty panels where photos had not loaded.
- Product size picker: XS–XL; "ADD TO CART" button (not clicked during observation).
- Shop footer newsletter form: textbox "Enter e-mail" + "SUBSCRIBE" button (not filled/sent).
- Contact form: full fields (see §7.18); not filled/sent.
- No other pop-up/modal appeared. No newsletter pop-up.
- Hover effects: not tested. Autoplay, rotation interval, carousel duration, scroll-reveal effects: not measured (not recorded).

### §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Gambar corporate homepage load progresif | Load halaman | Gambar berubah dari pending/kosong putih menjadi ter-decode, satu per satu | tidak tercatat | V |
| 2 | Carousel shop homepage ganti slide | Klik "Previous slide" / "Next slide" | Slide hero berganti ("Image carousel, 1 of 4 slides" / "1 of 3") | 600ms ease-in-out (transform, .carousel-item — global.css) | V |
| 3 | Bar pengumuman atas toko berputar | Klik "Previous message" / "Next message" | Pesan pengumuman berganti ("A new digital experience: explore our new Online Boutique AI", dst.) | tidak tercatat | V |
| 4 | Dialog cookie tetap di tengah saat scroll | Scroll | Dialog cookie fixed di tengah layar, menutupi tengah halaman saat scroll | tidak tercatat | V |
| 5 | Menu overlay corporate dibuka/ditutup | Klik "MENU" / "CLOSE" | Menu overlay tampil dengan daftar item top-level, lalu tertutup | 220ms ease-in-out (all, .cc-menu — global.css) | V |
| 6 | Hero toko: video gagal main, foto diam tampil | Load halaman | Elemen video melaporkan "Unable to play media." (disabled); hero menampilkan foto fairground diam | tidak tercatat | V |
| 7 | Halaman Origins: region video-player tampil sebagai foto diam | Load halaman | Region video-player terdaftar di struktur, tapi yang terlihat foto hitam-putih Solomeo 1913, tanpa video yang main | tidak tercatat | V |
| 8 | Carousel shop homepage auto-advance | Otomatis | Apakah carousel maju sendiri tanpa klik: tidak dikonfirmasi selama observasi | tidak tercatat | B |
| 9 | Interval rotasi carousel shop homepage | Otomatis | Berapa detik antar slide: tidak diukur | tidak tercatat | B |
| 10 | Interval rotasi bar pengumuman atas toko | Otomatis | Berapa detik antar pesan: tidak diukur | tidak tercatat | B |
| 11 | Efek hover (semua elemen) | Hover | Tidak dites selama observasi | tidak tercatat | B |
| 12 | Animasi scroll-reveal | Scroll, saat masuk viewport | Tidak diukur atau dikonfirmasi selama observasi | tidak tercatat | B |
| 13 | Video hero toko: autoplay / isi video | Load halaman | Apakah video pernah main, isinya, dan autoplay: tidak terverifikasi (hanya "Unable to play media." yang teramati) | tidak tercatat | B |
| 14 | Perilaku setelah submit form newsletter | Submit form | Form tidak diisi atau dikirim; konfirmasi dan validasi tidak terverifikasi | tidak tercatat | B |
| 15 | Perilaku setelah submit form kontak / reCAPTCHA | Submit form | Form tidak diisi atau dikirim; konfirmasi, validasi, dan perilaku reCAPTCHA tidak terverifikasi | tidak tercatat | B |
| 16 | Loader awal (load pertama / reload) | Load halaman | Tidak ada loader yang teramati di load pertama maupun dua reload di corporate homepage; tidak ada logo splash, persen, spinner, atau teks progress | tidak tercatat | X |
| 17 | Pop-up newsletter | Load halaman | Tidak ada pop-up newsletter yang muncul di halaman mana pun | tidak tercatat | X |
| 18 | Elemen video di corporate homepage | — | Tidak ada elemen video yang terdaftar/terlihat; hero adalah foto diam | tidak tercatat | X |
| 19 | Harga di corporate | — | Tidak ada harga sama sekali di corporate homepage maupun halaman "The Origins of the Company" | tidak tercatat | X |

Documented: 7 movements. Not observed: 8 movements/elements. Not on the site: 4 elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://noripantrynorth.example — dicek terminal 27 Nov 2026, homepage 63.013 byte, CSS 1 file, total 315.791 karakter.
- Font: "GTEesti" (GTEestiProDisplay-Light — hanya eot/woff/ttf/svg, tanpa woff2), "IvyPresto" (IvyPrestoDisplay-Light.woff2, IvyPrestoDisplay-LightItalic.woff2), "TTLivretText" (TTLivretText-Regular/Light/Medium/Italic.woff2); fallback sans-serif sistem + SFMono-Regular monospace. Root font-size 62,5% (1rem = 10px).
- Warna token: Bootstrap :root — --blue/--primary #007bff, --gray #6c757d, --gray-dark #343a40, --light #f8f9fa, --dark #343a40, --red #dc3545, --green #28a745, --yellow #ffc107, --cyan #17a2b8; hex tersering di CSS: #262626 (82x), #6c757d (36x), #007bff (33x), #212529 (31x).
- Prompt box / elemen utama: tidak ada form prompt di homepage; tidak ada inline style transition di HTML mentah (0 ditemukan). H1 adalah logo: `<h1 class="cc-logo">` — logo image 15,6rem × 4,8rem (156×48px), link 15,6rem (19,7rem di breakpoint besar).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Carousel slide (.carousel-item) | 600ms | ease-in-out (transform) | global.css |
  | Menu overlay (.cc-menu) | 220ms | ease-in-out (all) | global.css |
  | Fade generik (.fade, opacity) | 150ms | linear | global.css |
  | Transisi umum (warna/border/shadow) | 150ms | ease-in-out | global.css |
  | Transform generik | 300ms | ease-out | global.css |
  | Transisi all (panjang) | 1s / 1,2s | ease-in-out | global.css |
  | Underline animasi (animation-underline) | 600ms | cubic-bezier(.4,0,.4,1) | global.css |
  | Progress bar stripes | 1s linear infinite | linear | global.css |
  | Notify fadeOut (.fadeOut) | 300ms, delay 750ms, forwards | linear | global.css |
  | Skala transition-duration (utility) | 50–750ms (kelipatan 50ms) | — | global.css |
  | Easing tersering | — | ease-in-out (149x); cubic-bezier(.4,0,.4,1) tersering (12x) | global.css |
- Layout & mobile: container `.cc-container--full` width 100% padding 0; `.cc-container--large` padding 1,6rem (16px) / 3,2rem (32px) / 11,2rem (112px) per breakpoint; breakpoint :root xs 0, sm 768px, md 1024px, lg 1200px, xl 2100px; class grid-cols-/col- tidak ditemukan di HTML mentah; font-size tersering 1,8rem (18px), 1,4rem (14px), 1,6rem (16px); radius tersering .25rem (4px), lalu .3rem, 1rem; `prefers-reduced-motion: reduce` ada (18 aturan).
- Yang BELUM TERAMATI: durasi interval rotasi carousel & bar pengumuman (tidak ada di CSS); durasi tampil/hilang dialog cookie (class cookie tidak ada di CSS); durasi load progresif gambar; durasi hover per elemen dan scroll-reveal (hanya transisi umum yang tercatat di atas); grid/container HP vs desktop (class Tailwind max-w-/grid-cols- tidak ada — situs pakai class custom .cc-container).


## 9. FLOWS

- Corporate navigation: click "MENU" → menu overlay appears → click an item (e.g. "The Company" → "The Origins of the Company") → destination page. Two guessed URLs (en/online-boutique.html, en/the-company.html) return 404 and are NOT used.
- Shopping (shop): Women's Collection → product page (cardigan) → pick a size (XS–XL) → "ADD TO CART". The cart shows "0 items in the cart" before any item is added. Checkout, payment, shipping, and return process: not tested (out of observation scope).
- Newsletter: shop footer — fill "Enter e-mail" → "SUBSCRIBE". Not filled/sent; confirmation not verified.
- Contact: fill the form (required fields marked *) → "SEND US AN E-MAIL". Not filled/sent; confirmation, validation, and reCAPTCHA not verified.
- WhatsApp: "SEND US A MESSAGE" button (not clicked).
- Phone: "CALL US", "+1 646-760-3432" (not called).

## 10. RESPONSIVE

- Observation was desktop only (1919×998).
- Mobile layout, tablet layout, and any responsive behavior: not verified — not guessed.

## 11. WHAT IS NOT THERE

- Initial loader (first load + 2 reloads go straight to the header/logo; no logo splash, percentage, spinner, or progress text).
- Newsletter pop-up.
- Video element on the corporate homepage.
- Prices on the corporate site (homepage and "The Origins of the Company").
- Play button, pause control, or video duration anywhere.
- Standalone currency picker dropdown (only the "Change Country/Language" button in the shop header and the "English" button in the corporate footer).
- "Online Boutique" and "The Company" pages at the guessed URLs (both 404 — not built).
- Any pop-up/modal other than the cookie dialog.

## 12. WHAT IS NOT CERTAIN

- Loader duration and any loader on a slower/different connection: no loader was observed, so no duration can be measured; "not recorded".
- Whether the shop hero video ever plays, its content, autoplay, controls, or duration: the video element reports "Unable to play media." and only a still image was seen; not verified.
- Carousel auto-rotation, rotation interval, hover effects, scroll-reveal animation, and other animation durations: not measured; "not recorded".
- Mobile layout, tablet layout, and any responsive behavior: only desktop (1919×998) was observed.
- Checkout, payment, shipping, return process, account/sign-in area, wishlist, and cart beyond the "0 items in the cart" label: not tested (sign-in and purchase out of scope).
- Anything behind sign-in: not verified.
- The exact Saturday telephone hours on the Contact page: the page view was cut off after "Saturday fr…" — the exact hours are not verified.
- Whether prices, currency, or content differ by country/language: only en / en-us was observed; no € or other currency was seen, and the "Change Country/Language" control was not used.
- The center of several screenshots was covered by the unclosed cookie dialog, so some headings/text behind it could not be read visually (page text was used where the dialog covered the screenshot).
- Newsletter/contact form behavior after submit: forms were not filled or sent, so confirmation, validation, and reCAPTCHA behavior are not verified.
- Corporate menu sub-items under top-level items other than "The Company": not recorded.
- The full word-for-word narrative text of "The Origins of the Company": the inspection report only records key facts; the full narrative is not verified verbatim.
- FAQ answer content per section ("Orders and Payments", "Shipments and Deliveries", "Returns and Refunds", "Product Information", "Other"): not opened during observation.
- Names, prices, and details of Women's Collection product tiles beyond the prices seen ("$5,400", "$750", "$1,900", "$2,000"): not recorded.
- Names of the "YOU MAY ALSO LIKE" related products beyond their prices ("$5,900", "$4,900", "$4,300", "$10,500", "$4,200", "$3,400"): not recorded.
- Exact hex colors, font weights, font sizes, container width, padding, spacing between sections: not recorded.

---

# PHASE 3 — BUILD 1:1 (from the specification only)

Build the site ONLY from the Phase 2 specification. Do not open the original site again to "add more" beyond the specification.
- This site has MANY pages: build each main page per the sitemap, with working navigation between pages. Do NOT turn a multi-page site into one page, or vice versa.
- Dynamic content (live prices, stock, feeds): build with the values observed during observation, and note in the verification report that the values are a snapshot at observation time, not live.
- Pages behind login/paywall: build only their outward appearance as far as observed, and note the limitation in the verification report.
- Copyrighted photos/images: if they cannot be reused, describe them and use the mockup atau gambar generated dengan komposisi dan mood warna yang setara.
- Free choice of technology (HTML + CSS + JS; any framework).

## Most important rules (violations below are the most common mistakes)
- COPY TEXT VERBATIM. Do not paraphrase, do not summarize, do not change upper/lower case, do not change punctuation. Text that is all capitals in the original stays all capitals.
- DO NOT FIX ORIGINAL TYPOS/SPELLING. If the original writes "pintrest", write "pintrest".
- DO NOT CHANGE NUMBERS, PRICES, DATES. "$5,400.00" stays "$5,400.00".
- DO NOT ADD ANYTHING: no extra section, page, text, button, form, cookie pop-up, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or other decoration not in the specification. (The cookie dialog IS in the specification — it appears on every page.)
- DO NOT CHANGE THE INTERACTION MODEL. If the original shows all rows at once, do not make an accordion. If the original is scroll-pinned, do not make a clickable carousel. If the original is a small chip, do not make a slanted stamp. If the original is pagination, do not make infinite scroll.
- DO NOT CHANGE THE PAGE ARCHITECTURE. One page stays one page; many pages stay many pages.
- DO NOT MOVE ELEMENTS. A date that is in a section stays in that section, not in the footer.
- DO NOT CHANGE FONT WEIGHT. If the original is medium, do not make it extra-bold.
- DO NOT FREEZE TRANSIENT ANIMATIONS. Scramble/glitch text must end as readable normal text, matching the final state on the original site.
- DO NOT REPLACE PHOTOS CARELESSLY. Describe the original photo in as much detail as possible; if a replacement must be used, note it as a difference in the verification report.
- DO NOT "BEAUTIFY" OR "IMPROVE" THE DESIGN. Your job is to copy, not to redesign.
- If a detail is uncertain, pick the version closest to the original site, DO NOT INVENT, and write it under WHAT IS NOT CERTAIN.

## Build constraints for this replica
- All scripts external with src=; NO inline `<script>` in the HTML.
- NO `<video>` element anywhere — the shop hero video is simulated as a still image with an honest note.
- NO preview image is generated for this replica.
- Prices are written exactly as observed ("$5,400.00", "$5,400", "$750", "$1,900", "$2,000", "$5,900", "$4,900", "$4,300", "$10,500", "$4,200", "$3,400").

---

# PHASE 4 — VERIFY (compare replica vs original)

Open the replica and the original side by side. For a multi-page site, verify page by page. Scroll both top to bottom, section by section.
Write a difference report in a separate file from the specification, with this format per item:
- No. | Page | Section | What is on the original site | What is in the replica | Fix needed | Priority (Critical/High/Medium/Low)

Order fixes from most damaging to similarity:
1. Wrong architecture (one page vs many pages), typography & word breaking, wrong interaction model (carousel vs scroll-pinned, accordion vs show-all, pagination vs infinite scroll).
2. Missing elements (photo, preloader, paragraph, meta row, page) and invented elements that must be removed.
3. Paraphrased text, "fixed" typos, changed numbers, wrong singular/plural spelling.
4. Small details: spacing, punctuation, date position, link styling, accent color used excessively.

---

# OUTPUT FORMAT & FILE NAMING

Each site produces these files:
1. Specification: `replika-brunello-cucinelli-spesifikasi.md`
2. Difference report: `replika-brunello-cucinelli-laporan-beda.md`
3. Combined final prompt (audit + specification + build): `prompt-replika-brunello-cucinelli-final.md`
4. Build: `index.html` + `style.css` + `script.js` (+ `shop.html`, `product.html`, `faq.html`, `contact.html`, `origins.html`)

In each file, state at the top: the site URL, SITE TYPE, observation date, and the note "hex values are visual estimates".
Do not mix the results of two sites in one file.

---

# HONEST LIMITATIONS (write these in the verification report if they occur)
- Content behind login/paywall cannot be fully replicated — only its outward appearance.
- Live data (prices, stock, feeds) can only be a snapshot at observation time.
- Copyrighted photos cannot be copied raw for commercial use — this replica is for learning.
- Unobserved mobile/tablet behavior is written as "unverified", not guessed.
