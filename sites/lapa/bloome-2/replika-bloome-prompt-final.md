# Final Replica Prompt — Morrow Objects House (1:1)

- Website URL: https://morrowobjectshouse.example
- SITE TYPE: Online store / e-commerce (hypochlorous acid / HOCl skincare)
- Observation date: Thursday, 26 November 2026, 12:52–12:55 +03 (live visual observation, desktop viewport 1919×998)
- Source: `~/workspace/replika-website-270/inspeksi-visual-batch28-2026-11-26.md`, section "Morrow Objects House"
- Note: hex values below are visual estimates, not values taken from a stylesheet.

## ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends — able to analyse and rebuild a website so it matches the original exactly 1:1.

## GOAL

Rebuild the Morrow Objects House website (https://morrowobjectshouse.example) so it is EXACTLY 1:1 with the original — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "fixing" anything.

## GROUND RULES

1. This is a replica task, not an audit. Record facts, then rebuild from those facts.
2. Work in order: KNOW THE SITE TYPE → OBSERVE → SPECIFY → BUILD → VERIFY. Do not build before the observation is done and the specification is written.
3. Follow what EXISTS on the site. This site is a store: record its catalogue; do not assume it is a single long landing page.
4. Copy text VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation. Do NOT fix typos or spelling in the original. Do NOT change numbers, prices, or dates.
5. Do NOT add anything: no extra section, page, text, button, form, pop-up, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or decoration that is not in the specification.
6. Do NOT change the interaction model. If the original shows all rows at once, do not make an accordion. If a control was never clicked, do not invent its behaviour.
7. Do NOT change the page architecture. A multi-page site stays multi-page.
8. Do NOT move elements. A date that belongs to one section stays in that section, not in the footer.
9. Do NOT freeze a transient animation as final text.
10. Copyrighted photos must be replaced with labelled CSS placeholder blocks, and the replacement recorded as a difference.
11. If a detail is uncertain, choose the version closest to the original, do NOT invent, and write it in the UNCERTAIN section.

## 1. IDENTITY

- Site name: Morrow Objects House
- URL: https://morrowobjectshouse.example
- Homepage page title: "Morrow Objects House | Morrow Objects House"
- Site type: e-commerce hypochlorous acid (HOCl) skincare. Not a SaaS product — there is no pricing-plan page, no sign-in link, no free plan, and no free trial anywhere observed.
- Observation date: 26 November 2026.

## 2. SITEMAP

A multi-page site. Pages to replicate:

| Page | URL | Status when observed | Reached from |
|---|---|---|---|
| Home | https://morrowobjectshouse.example | Live | — |
| Shop | https://morrowobjectshouse.example | Live | Header "Shop" link / "Shop All" button |
| About | https://morrowobjectshouse.example | Live (trailing-slash redirect from /about) | Header "About" link |
| Journal | https://morrowobjectshouse.example | Live | Header "Journal" link |
| Contact | https://morrowobjectshouse.example | Live (redirect from /contact) | Footer "Contact Us" link |
| Pricing | https://morrowobjectshouse.example | Site 404 | Direct URL |
| Blog | https://morrowobjectshouse.example | Site 404 | Direct URL |
| Careers | https://morrowobjectshouse.example | Site 404 | Direct URL |
| Who It Helps | https://morrowobjectshouse.example | Link verified, page not opened | Header "Who It Helps" link |
| 404 page | (any unknown URL) | Live as the site 404 page | — |

Site 404 page: title "Page not found - Morrow Objects House", H1 "Nothing here", text "It looks like nothing was found at this location. Maybe try a search?" + a "Search…" box and a "Search" button.

Equivalent replacements:
- Pricing → /shop/ (3 products, "Showing all 3 results"). No plan names, billing toggle, free plan, or trial.
- Blog → /journal/ (9 articles).
- Contact → /contact-us/.
- Careers → NO equivalent. No jobs link exists in the header, footer, or any page observed.

Pages that are linked but were NOT opened during observation (do not replicate as pages; link them only, with an honest note): individual product pages (3 products), /who-it-helps/, FAQ, Shipping & Returns, 30-Day Guarantee, Privacy Policy, Terms of Service, individual Journal articles, "Subscribe & Save", "Complete Routine Bundle".

## 3. COLOUR PALETTE (visual estimates)

- Main background: warm cream / off-white, estimated #FAF6EF.
- Dark section / dark card background: dark brown / near-black, estimated #2B2118.
- Footer: dark brown, estimated #3A2A1E.
- Main text: dark brown-black, estimated #241A12.
- Secondary text: grey-brown, estimated #6B5D4F.
- Accent / primary button: black / very dark brown (black pill), estimated #1C1510.
- Discount badge: soft red/maroon, estimated #A33B2E (visual estimate).
- Divider lines: light brown, estimated #E5DCCB.
- Photo placeholder block: darker cream with a label, estimated #EFE7D8.

## 4. TYPOGRAPHY

- Display font (large headings / H1 / H2): serif, medium weight (as observed), large size, left-aligned in most sections.
- Body font: sans-serif, regular weight, normal body size, comfortable line-height.
- Label / eyebrow / chip font: all-caps sans-serif, medium weight, small size, wide tracking.
- Alignment: mostly left-aligned; hero and some bands (guarantee, newsletter) centred or left-aligned per section.
- Do not guess font weights beyond what was observed; do not make headings extra-bold.

## 5. GENERAL LAYOUT

- Centred container with side padding; sections stacked vertically from top to bottom.
- Dark announcement bar at the very top; white sticky header below it.
- Product/article cards in a grid (3 columns on desktop for products and articles).
- Corner radius: small–medium on cards and pill buttons (buttons are pill-shaped).
- Thin divider lines between certain sections; a one-line ✦ strip below the hero.
- Original product photos are replaced with labelled CSS blocks (not the original photos) — see the difference report.

## 6. SECTION ORDER PER PAGE

### 6.1 Home (https://morrowobjectshouse.example)
1. Announcement bar
2. Header / navigation
3. Hero
4. ✦ strip (one line of benefits)
5. "WHO Morrow Objects House IS FOR"
6. "BEST SELLERS"
7. "THE SCIENCE"
8. "THE Morrow Objects House DIFFERENCE"
9. Reviews (testimonials)
10. "SAVE 15%" — "The Complete Calm Routine." (bundle)
11. "HYPOCHLOROUS ACID — AS FEATURED IN" (press)
12. "THE FINE PRINT MOST BRANDS SKIP" (comparison table)
13. Guarantee band
14. Newsletter
15. Footer

### 6.2 Shop (/shop/)
1. Announcement bar + header (same as home)
2. Shop page title + "Showing all 3 results"
3. Grid of 3 products
4. Footer

### 6.3 About (/about/)
1. Announcement bar + header
2. Eyebrow "ABOUT US", H1 "Born from the biology inside you.", intro
3. Statistics (4 numbers)
4. "OUR ORIGIN — The question that started it all." + quote
5. "Made in the USA", "Metal-Free Packaging", "No Unnecessary Ingredients"
6. "WHAT WE STAND FOR — Three principles. Non-negotiable."
7. "THE Morrow Objects House DIFFERENCE — Why the details matter."
8. "OUR COMMITMENT — We want to earn your trust." + "Shop the Collection" button
9. "30-Day Satisfaction Guarantee", "Real Human Support", "Made in the USA", "Transparent Ingredients"
10. Footer

### 6.4 Journal (/journal/)
1. Announcement bar + header
2. H1 "The Journal", subtext, "VOLUME I 2026"
3. Filters + "Search articles..." box
4. List of 9 articles (01–09)
5. "Load more articles" button
6. Newsletter block "The science, in your inbox."
7. Footer

### 6.5 Contact (/contact-us/)
1. Announcement bar + header
2. Eyebrow "CONTACT US", H1 "We're here for your skin.", intro
3. Contact cards: EMAIL, SUPPORT HOURS, QUICK ANSWERS
4. Contact form ("Tell us what's on your mind.")
5. "BEFORE YOU WRITE — Many answers are already here." (FAQ links)
6. Footer

### 6.6 404 page
1. Announcement bar + header
2. H1 "Nothing here", 404 text, "Search…" box + "Search" button
3. Footer

## 7. PER SECTION

### 7.1 Announcement bar (all pages)
Text: "Free shipping on orders $30+ | First order — use code BLOOME10 for 10% off | Shop now →". Dark bar above the header.

### 7.2 Header / navigation
- Logo: "Morrow Objects House*" (wordmark, left).
- Centre links: "Shop", "Who It Helps", "Journal", "About".
- Right: shopping-bag icon and black pill button "Shop All".
- No sign-in / account link.
- On scroll: the announcement bar slides away; the white header stays sticky at the top.

### 7.3 Hero (home)
- Eyebrow: "POWERED BY HYPOCHLOROUS ACID"
- H1: "Your body makes this. We perfect it."
- Subtext (as displayed, truncated in the live view): "Made with the highest HOCl concentrations formulated for facial skincare — matched to the pH of heal…" — the rest was not recorded; the replica uses this text exactly as shown.
- Buttons: "Shop Morrow Objects House" and "See the science →"
- Rating: "★★★★★ 4.9 stars 2,400+ verified reviews"
- Stat chip: "HIGHEST HOCL CONCENTRATION 0.05% — Face formula concentration"
- Hero image: an amber Morrow Objects House bottle on a cream background (replaced in the replica with a labelled CSS block).

### 7.4 ✦ strip (home, below the hero)
One line of text: "Highest Concentration Formulas ✦ pH 5.7 — Matched to Healthy Skin ✦ Stable for Months, Not Days ✦ 30-Day Satisfaction Guarantee ✦ Dermatologist Tested". Its movement was NOT observed — the replica is static; do not claim it is a marquee.

### 7.5 "WHO Morrow Objects House IS FOR" (home)
- H2: "Finally. A formula that works the way your skin does."
- 6 use-case cards:
  1. ROSACEA — "My face no longer controls my day."
  2. ACNE + BREAKOUTS — "Breakouts clear before they ever fully form."
  3. SENSITIVE SKIN — "My skin finally tolerates something."
  4. BLEPHARITIS + DRY EYES — "My eyelids stopped itching after two days."
  5. POST-PROCEDURE — "My esthetician told me to keep this on hand."
  6. AGING + NECK TEXTURE — "The area I always forget finally gets attention."
- Buttons: "Shop Daily Calm Mist →" (×4), "Shop Lash + Lid Rescue →", "Shop Lift + Calm Serum →".

### 7.6 "BEST SELLERS" (home)
- H2: "Purpose-built for every use case." Link "View all products →".
- 3 products (prices exactly as written; currency shown as "$"):
  1. Daily Calm Mist / Face & Spray — $27.99 → $22.00, badge "Save 21%", "Add to Cart" button.
  2. Lift + Calm Serum — $29.99 → $24.00, badge "Save 20%", "Add to Cart" button.
  3. Lash + Lid Rescue — $24.99 → $19.00, badge "Save 24%", "Add to Cart" button.

### 7.7 "THE SCIENCE" (home)
- H2: "Why hypochlorous acid works when nothing else does."
- Statistics:
  - "0.05% — HOCl concentration in face formulas — the Verify with supporting evidence or revise." [sic — this stray editorial phrase appears verbatim in the live page text; write it exactly, do not fix it]
  - "5.7 — Formula pH — identical to healthy skin. Zero barrier disruption"
  - "6mo+ — Shelf stability via metal-free packaging — competitors last days"
  - "3 — Purpose-built formulas: face + body, face + neck, and eyes"
- Dark card: "100% — Preservative-free. No alcohol. No synthetic antimicrobials."

### 7.8 "THE Morrow Objects House DIFFERENCE" (home)
- H2: "Three things that set Morrow Objects House apart."
- "01 Highest Concentration", "02 Matched to Your Skin", "03 Stable for Months". The body copy of these three points was not recorded word for word beyond the titles — do not invent it.

### 7.9 Reviews (home)
- "4.9 ★★★★★ From 2,400+ verified reviews", carousel with "‹" "›" arrows.
- 3 recorded reviewers (all 5 stars):
  - Kathryn F. — Verified Purchase · Daily Calm Mist — ROSACEA
  - Sarah M. — Verified Purchase · Lift + Calm Serum — SENSITIVE SKIN
  - Jason L. — Verified Purchase · Lash + Lid Rescue — BLEPHARITIS
- Each reviewer's quote text was not recorded word for word — do not invent it. Auto-advance was NOT observed.

### 7.10 "SAVE 15%" — bundle (home)
- H2: "The Complete Calm Routine."
- "Your complete AM & PM skincare routine in three steps."
- Checklist: "Daily Calm Mist — Morning & Evening reset", "Lift + Calm Serum — Face and neck glow layer", "Lash + Lid Rescue — Daily eye health support".
- "$55" (was "$65"), "Save $10"; button "Add Bundle to Cart".
- "Or subscribe for 15% off every order. Cancel anytime."
- Note: this bundle does NOT appear on /shop/ (the shop shows only the 3 products).

### 7.11 "HYPOCHLOROUS ACID — AS FEATURED IN" (home)
- Press names: Allure, Byrdie, Harper's Bazaar, Glamour, InStyle, Marie Claire.
- Press quotes attributed to CLEVELAND CLINIC, HEALTHLINE, REAL SIMPLE, REFINERY29, each with "Read article →". The press quote texts were not recorded word for word — do not invent them.

### 7.12 "THE FINE PRINT MOST BRANDS SKIP" (home)
- H2: "Hypochlorous acid isn't one-size-fits-all."
- Comparison table "Most HOCl Sprays" vs "Morrow Objects House", including: "Diluted to ~0.01% — barely active" and "Loses potency in days" (Most HOCl Sprays) vs "Formulated up to 0.05% — the highest available for facial use" and "Stays active for 6+ months on your shelf" (Morrow Objects House). Other table rows were not recorded word for word — do not invent them.

### 7.13 Guarantee band (home)
- H2: "Try it for 30 days. If your skin disagrees, we refund you." Link "Shop with confidence".

### 7.14 Newsletter (home)
- H2: "Skincare intel worth opening."
- "Join 18,000+ readers who get science-backed skincare insights, early access to new products, and exc…" (truncated in the live view — the rest was not recorded).
- Email field placeholder "hello@morrowobjectshouse.example", button "Get 10% Off".
- Note (write exactly, do not fix): "After Submiting Please Check Your Mail For The Discount Code." [sic]

### 7.15 Footer (all pages)
- Dark brown background. Logo "Morrow Objects House*".
- "Your body makes hypochlorous acid. We perfect it — for face, neck, eyes and body."
- "Instagram", "Facebook" (icon links).
- SHOP column: "Daily Calm Mist", "Lift + Calm Serum", "Lash + Lid Rescue", "Complete Routine Bundle", "Subscribe & Save".
- LEARN column: "Who Morrow Objects House Helps", "Journal", "FAQ", "About Us".
- SUPPORT column: "Shipping & Returns", "30-Day Guarantee", "Contact Us", "Privacy Policy", "Terms of Service".
- Bottom: "© 2026 Morrow Objects House. All rights reserved." and "Made with care for your skin."
- NO email / phone / address in the footer.

### 7.16 Shop (/shop/)
- "Showing all 3 results".
- (i) "Morrow Objects House Hypochlorous Acid Face & Spray, 0.05%, (4 Ounces)" — "Clears breakouts, calms redness, and Helps support and strengthen the skin barrier every single day." (marketing name: "Daily Calm Mist") — $27.99 → $22.00, "Save 21%".
- (ii) "Morrow Objects House Hypochlorous Acid Face & Neck Serum, 0.05% (1.7 Ounces)" — "Firms, brightens and soothes from cheekbone to collarbone…" (marketing name: "Lift + Calm Serum") — $29.99 → $24.00, "Save 20%".
- (iii) "Morrow Objects House Hypochlorous Acid Eyelid & Lash Solution, 0.02% (1.7 Ounces)" — "The only HOCl formula made for eyes. Soothes blepharitis and Helps support healthier-looking lashes." (marketing name: "Lash + Lid Rescue") — $24.99 → $19.00, "Save 24%".
- A sort dropdown exists on /shop/ but its behaviour was not verified — do not invent it.

### 7.17 About (/about/)
- Eyebrow "ABOUT US"; H1 "Born from the biology inside you."
- Intro: "Morrow Objects House was built on a simple realisation: your body already makes the most powerful skincare ingredient on earth. We just learned how to stabilise it — and put it in a bottle."
- Statistics:
  - "0.05% — Highest-concentration stable HOCl formula on the market"
  - "5.7pH — Formulated to match healthy skin's natural pH exactly"
  - "4-6 ingredients — Everything our formulas need — nothing they don't"
  - "30 days — Every product guaranteed — no exceptions, no conditions"
- Section: "OUR ORIGIN — The question that started it all."; quote "Your body already knows how to heal. We just made sure you never run out." — The idea behind Morrow Objects House; "Made in the USA", "Metal-Free Packaging", "No Unnecessary Ingredients".
- "WHAT WE STAND FOR — Three principles. Non-negotiable." ("01 Honest Concentration", "02 Genuine Gentleness", "03 Real Accountability").
- "THE Morrow Objects House DIFFERENCE — Why the details matter."
- "OUR COMMITMENT — We want to earn your trust."; button "Shop the Collection"; "30-Day Satisfaction Guarantee", "Real Human Support", "Made in the USA", "Transparent Ingredients".
- INTERNAL INCONSISTENCY (record both as they are, do not "fix" either): About states "We formulate at 0.05% for face and body and 0.05% for eyes", while the homepage and shop give the eye formula as 0.02%.

### 7.18 Journal (/journal/)
- H1 "The Journal"; "Science, routines, and the truth about your skin."; "VOLUME I 2026".
- Filters: "All Articles", "Eyelid", "Hypochlorous acid", "Uncategorized"; box "Search articles...".
- 9 articles (numbered 01–09), September–November 2026, 4–8 min read:
  1. Feature: "Calming Spray for Redness Relief: A Gentle Way to Soothe Irritated Skin" (November 2026)
  2. "Soothing Spray for Sensitive Skin…" (4 min)
  3. "Best Soothing Facial Spray for Sensitive, Dry, and Irritated Skin" (8 min)
  4. "Eye & Lash Care Spray: Benefits for Sensitive Eyes" (8 min)
  5. "Blepharitis Eyelid Solution…" (6 min)
  6. "Eyelid And Lash Cleanser…" (8 min)
  7. "Gentle Skincare for Sensitive Skin…" (7 min)
  8. "Best Soothing Facial Spray for Calm, Comfortable, and Hydrated Skin" (8 min)
  9. "How Hypochlorous Acid Face Spray Can Help Calm Sensitive Skin" (7 min)
- Each with "Read article →". Button "Load more articles".
- Newsletter block: H2 "The science, in your inbox." — "New research, condition deep-dives, and routine guides — twice a month. No sales emails. No fluff." Field "Your email address", button "Subscribe", "No sales emails. Unsubscribe any time."

### 7.19 Contact (/contact-us/)
- Eyebrow "CONTACT US"; H1 "We're here for your skin."
- "Questions about your order, your skin, or our formulas — we'd love to hear from you. Real people, real answers."
- "We respond to every message. Our team reads and replies to every enquiry within 24 hours on business days. No bots, no templates — just honest answers."
- Contact cards:
  - "EMAIL — hello@morrowobjectshouse.example — For order enquiries, returns, and general questions — Send an email →"
  - "SUPPORT HOURS — Mon – Fri, 9am – 5pm MT — We aim to respond within 24 hours on business days"
  - "QUICK ANSWERS — Visit our FAQ — Browse FAQ →"
- Contact form (observed only, NOT filled in): H2 "Tell us what's on your mind." Fields — "FIRST NAME*" (placeholder "Jane"), "LAST NAME*" ("Smith"), "EMAIL ADDRESS*" ("hello@morrowobjectshouse.example"), "ORDER NUMBER (optional)" ("e.g. #1234"), "SUBJECT*" dropdown ("—Please choose an option—"; options: "Order status or tracking", "Return or refund request", "Subscription change or cancellation", "Product question or recommendation", "Damaged or missing item", "Wholesale or retail enquiry", "Press or partnership", "Other"), "MESSAGE*" ("Tell us what's going on — the more detail you share, the faster we can help."), button "Send Message".
- Note: "By submitting this form, you agree to our Privacy Policy. We will never share your information with third parties."
- H2 "BEFORE YOU WRITE — Many answers are already here." with FAQ links: "How does Subscribe & Save work? →", "What is your return policy? →", "How do I track my order? →", "Can I use Morrow Objects House on sensitive skin? →", "What makes HOCl different from other skincare? →".
- No phone number is shown.

### 7.20 404 page
- Title "Page not found - Morrow Objects House", H1 "Nothing here", "It looks like nothing was found at this location. Maybe try a search?" + "Search…" box and "Search" button.

### 7.21 Cart drawer
- Read only from page data ("Your Cart (0)", "Your cart is empty.", "Continue Shopping") — it was not opened. Open/close behaviour was not verified.

## 8. COMPONENTS & INTERACTIONS

- The announcement bar slides away on scroll; the white header stays sticky.
- Page sections appear as the page is scrolled (scroll-reveal).
- The testimonial carousel has "‹" "›" arrow controls; auto-advance was NOT observed; the arrows were not clicked.
- The ✦ strip exists as one line of text; its movement was not observed.
- Numbers/statistics (4.9, 2,400+, 0.05%, 5.7, 6mo+) look static; no animated counter was observed.
- Journal filters, the "Search articles..." box, the "Load more articles" button, and the /shop/ sort dropdown exist on the page; their behaviour was not verified (not clicked/filled in).
- Newsletter forms (home + Journal) and the contact form were observed only — NOT filled in or submitted.
- Hover state: not tested during observation.

### §8A

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Announcement bar bergeser menjauh saat scroll, header putih tetap sticky di atas | Scroll | Announcement bar keluar dari tampilan saat halaman di-scroll; header putih tetap terlihat di atas | tidak tercatat | V |
| 2 | Section/konten halaman muncul saat di-scroll (scroll-reveal) | Scroll | Section ter-render/muncul saat masuk viewport ketika halaman di-scroll dari atas ke bawah | 600ms ease (opacity + transform translateY 24px — scroll-reveal, inline <style> homepage) | V |
| 3 | Strip ✦ di bawah hero bergerak (marquee/ticker) | Otomatis / scroll | Strip ada sebagai satu baris teks; gerakannya tidak teramati | tidak tercatat | B |
| 4 | Carousel testimoni berganti slide lewat panah "‹" "›" | Klik panah | Panah ada di halaman; transisi slide tidak teramati (panah tidak diklik) dan auto-advance tidak teramati | tidak tercatat | B |
| 5 | Efek hover pada tombol, kartu, dan link | Hover | Tidak diuji saat observasi | 200ms (background) / 150ms (transform) tombol pill; 250ms (transform + box-shadow) kartu produk (.product-card) | B |
| 6 | Cart drawer terbuka/tertutup | Klik ikon shopping-bag | Isi drawer hanya dibaca dari data halaman ("Your Cart (0)", "Your cart is empty."); drawer tidak dibuka | 250ms ease (opacity + visibility, overlay mini-cart .hs-mini-cart-overlay, inline <style> homepage) | B |
| 7 | Feedback submit form newsletter dan form kontak | Submit form | Form hanya diamati; tidak ada form yang diisi atau dikirim, jadi pesan sukses/error tidak terverifikasi | tidak tercatat | B |
| 8 | Filter Journal, pencarian artikel, "Load more articles", dan dropdown sort di /shop/ mengubah isi halaman | Klik / ketik | Kontrol ada di halaman; perilakunya tidak terverifikasi (tidak diklik/diisi) | tidak tercatat | B |
| 9 | Loader / preloader saat load halaman | Load halaman | Tidak ada loader yang teramati; semua halaman langsung ter-render | tidak tercatat | X |
| 10 | Video autoplay / pemutaran video | Load halaman | Tidak ada elemen video, tombol play, autoplay, atau durasi video di halaman mana pun yang teramati | tidak tercatat | X |
| 11 | Animated counter / count-up angka statistik | Scroll ke section statistik | Angka/statistik tampak statis di setiap tampilan; tidak ada animated counter yang teramati | tidak tercatat | X |

Documented: 2 movement(s). Not observed: 9 movements/elements.


## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://morrowobjectshouse.example — dicek terminal 27 Nov 2026, homepage 133.767 byte, CSS 7 file, total 103.462 karakter (child-style.css 868, parent-style.css 4.642, woo-layout.css 19.780, wc-blocks.css 14.015, cf7.css 2.979, jetpack.css 2.934, woo-tt1.css 58.258) + 13 blok <style> inline di homepage, 66.891 karakter — sebagian besar CSS khusus situs (termasuk wp-custom-css) ada di inline.
- Font: display 'Cormorant Garamond' (serif, Google Fonts), body 'DM Sans' (sans-serif); var --font-display / --font-body di inline <style>.
- Warna token: --text #18110A (espresso), --text-light #6A5A4E, --cream #F5EDE2, --gold-dark #7A6345, --espresso-mid #3A2C1E; #EEEADD, #08080F.
- Prompt box / elemen utama: H1 .hero-headline — font-size clamp(42px, 4.5vw, 62px), weight 400, line-height 1.1, letter-spacing -0.02em; aturan kedua clamp(32px, 9vw, 44px) (varian layar kecil); container max-width 1200px.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  | Scroll-reveal (opacity + transform translateY 24px) | 600ms | ease | inline <style> homepage |
  | Tombol pill (background / transform) | 200ms / 150ms | tidak tertulis | inline <style> homepage |
  | Kartu produk .product-card (transform + box-shadow) | 250ms | tidak tertulis | inline <style> homepage |
  | Overlay mini-cart .hs-mini-cart-overlay (opacity + visibility) | 250ms | ease | inline <style> homepage |
  | Elemen mengambang (badge, max-width 237px) | 4s infinite | ease-in-out | inline <style> (keyframes float) |
  | Spinner WooCommerce | 1s / 2s infinite | ease-in-out / linear | CSS WooCommerce (keyframes spin) |
  | Zoom lambat gambar hero (transform scale 1.02) | 8s | ease | inline <style> homepage |
  | Transisi umum (hover/link) | 200–250ms | ease | inline <style> / CSS WooCommerce |
- Layout & mobile: container max-width 1200px; H1 42–62px desktop / 32–44px layar kecil; grid produk repeat(3, 1fr) gap 32px; breakpoint max-width 640/768/1024px, min-width 768/1024/1168px; radius tersering 9999px (pill), 50%, 4px.
- Yang BELUM TERAMATI: durasi announcement bar saat scroll; transisi slide carousel testimoni; durasi marquee strip ✦ (tidak ada keyframes marquee di CSS); durasi loader (tidak ada loader); durasi video (tidak ada elemen video); animated counter (tidak ada di CSS); keyframes blink terdefinisi tapi tidak ada animation yang memakainya. prefers-reduced-motion: reduce ada (1 aturan).
## 9. FLOWS

- Shopping flow (partly observed): pick a product on home/shop → "Add to Cart" → cart drawer ("Your Cart (0)" when empty). Checkout and payment were not observed; no purchase was made.
- Subscription flow: mentioned only as "Subscribe & Save" / "subscribe for 15% off every order. Cancel anytime." — no subscription price is shown on any page observed.
- Contact flow: fill FIRST NAME → LAST NAME → EMAIL ADDRESS → ORDER NUMBER (optional) → SUBJECT (dropdown) → MESSAGE → "Send Message". The form was not filled in or submitted during observation.
- Newsletter flow: enter email → "Get 10% Off" (home) / "Subscribe" (Journal). The forms were not filled in or submitted during observation.
- 404 search flow: type in the "Search…" box → "Search" button. Not run during observation.

## 10. RESPONSIVE

- Only the desktop viewport (1919×998) was observed. Mobile/tablet layout was not verified — do not guess; the build uses a simple responsive layout (grids shrink, nav wraps) with a note that the original mobile behaviour was not recorded.

## 11. WHAT DOES NOT EXIST

- NO loader / preloader on the site.
- NO <video> element on the site (home, /about, /journal, /shop, /contact-us, 404 page).
- NO cookie banner / pop-up / modal on any page observed.
- NO pricing-plan page, plan names, billing toggle, free plan, or free trial.
- NO live blog page (/blog is 404) or careers page (/careers is 404); there is no careers equivalent.
- NO sign-in / account link.
- NO email, phone, or address in the footer; NO phone number anywhere on the site.
- NO subscription price shown on any page observed.
- NO "Complete Routine Bundle" on /shop/ (homepage only).
- NO preview images were generated for this replica (per Jo's instruction of 25 Nov 2026).

## 12. WHAT IS UNCERTAIN

- The continuation of the truncated hero subtext ("…matched to the pH of heal…") was not recorded.
- The continuation of the homepage newsletter text ("…and exc…") was not recorded.
- Each testimonial reviewer's quote text was not recorded word for word.
- The press quote texts (CLEVELAND CLINIC, HEALTHLINE, REAL SIMPLE, REFINERY29) were not recorded word for word.
- The body copy of the three "THE Morrow Objects House DIFFERENCE" points beyond their titles was not recorded word for word.
- Comparison-table rows other than those quoted in §7.12 were not recorded word for word.
- Individual product pages, /who-it-helps/, FAQ, Shipping & Returns, 30-Day Guarantee, Privacy Policy, Terms of Service, and individual Journal articles were not opened.
- Click behaviour: testimonial carousel arrows, Journal and /shop/ filter/sort/search, "Load more articles", "Shop now →", "See the science →", "Read article →", "Shop with confidence", Instagram/Facebook links, hover state, cart drawer, and form submits — all unverified.
- Whether the ✦ strip, announcement bar, or any element is a moving marquee — its movement was not observed.
- Mobile/tablet layout was not verified.
- Hex colours are visual estimates, not values from a stylesheet.

## BUILD REQUIREMENTS

- Build: index.html + style.css + script.js (external JS, no large inline script) + shop.html, about.html, journal.html, contact.html, not-found.html.
- 0 preview files. 0 <video> elements in the build. No standalone "USD" word in the build.
- Original product photos are replaced with labelled CSS blocks, not the original photos.
- Replicate only the pages observed; link unopened pages with an honest note instead of replicating them as pages.
