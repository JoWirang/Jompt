# FINAL PROMPT — 1:1 REPLICA OF Kanso Objects

- **Website URL:** https://kansoobjects.example
- **SITE TYPE:** Online store / e-commerce (small-batch BBQ Kanso Objects brand, Kanso Objects County, Pennsylvania)
- **Observation date:** 26 Nov 2026 (live visual observation by Agot, 05:04–05:09 +03)
- **Source of truth:** `~/workspace/replika-website-270/inspeksi-visual-batch1-2026-11-26.md`, section "4. Kanso Objects"
- **Note:** all hex values below are **visual estimates**, not values taken from the stylesheet.

---

## ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, Modern Web Design Trends, and in analyzing and rebuilding websites to be exactly 1:1 with the original.

## GOAL

Rebuild the website Kanso Objects (https://kansoobjects.example) so it is EXACTLY 1:1 with the original — appearance, text, numbers, colors, layout, components, animations, and behavior — without adding, changing, or "improving" anything.

## GROUND RULES

1. This is a rebuild task, not an audit. Record facts, then rebuild from those facts.
2. Work in 5 phases in order: KNOW THE SITE TYPE → OBSERVE → SPECIFY → BUILD → VERIFY. Do not build before observation is done and the specification is written.
3. Follow what EXISTS on the site. If a point does not exist on the site, write "not present on this site" — do not invent it.
4. What is copied is the DESIGN + CONTENT of the site itself (text, numbers, images, structure). This replica is for learning and design reference only, not to be published as another product.

---

## 1. IDENTITY

- **Site name:** Kanso Objects (Kanso Objects Co.)
- **URL:** https://kansoobjects.example
- **Site type:** Online store / e-commerce — small-batch BBQ Kanso Objects brand, Kanso Objects County, Pennsylvania.
- **Observation date:** 26 Nov 2026.

## 2. SITE MAP

This is a **MULTI-PAGE** site. Main pages to replicate: homepage + Shop, product page, About, Wholesale, Find Us, Contact, FAQ, and the 404 page (for /stores).

| Page | URL | Reached from |
|---|---|---|
| Homepage | / | — |
| Shop | /shop | Nav "SHOP" |
| Product — Crushed Pineapple Sriracha | /shop/crushed-pineapple-sriracha | Shop / "Choose your weapon" |
| About | /about | Nav "ABOUT" |
| Wholesale | /wholesale | Nav "WHOLESALE" |
| Find Us | /find-us | Nav "STORES" (the nav link "STORES" points to /find-us, NOT to /stores) |
| Contact | /contact | Nav "CONTACT" |
| FAQ | /faq | Footer "FAQ" |
| 404 | /stores | /stores returns a 404 (see §8, anomaly) |

No pages behind login / paywall were observed.

## 3. COLOR PALETTE (visual estimates)

| Color | Estimated hex | Used for |
|---|---|---|
| Black | #0D0D0D | Loader phase (a) background, large circle in loader phase (c), main text |
| Red | #D42A1E | Loader phase (c) background, accents |
| Gold | #E8A020 | Concentric rings in loader phase (b) |
| Orange | #E85D1F | Concentric rings in loader phase (b) |
| Dark red | #8F1D12 | Concentric rings in loader phase (b) |
| Cream / off-white | #FFF6E8 | Page background (estimate) |
| White | #FFFFFF | Text on dark/red backgrounds |

## 4. TYPOGRAPHY

- **Display font:** bold uppercase display sans (observed bold weight) for the hero headline, section titles, and flavor names.
- **Body font:** regular sans for paragraphs and labels.
- **Signature style:** the hero headline alternates solid and outline type line by line.
- **Alignment:** hero left-aligned (observed); large section titles left-aligned.
- **Font weight:** bold for headlines/flavor names; regular for body. Do not make it extra-bold.

## 5. GENERAL LAYOUT

- Full-width with a content container; standard side padding.
- Sections stacked vertically from top to bottom as listed in §6.
- Claim cards use sticky stacking behavior (see §8A).
- Corner radius: small/near 0 on cards and buttons (observed); no shadows observed.

## 6. SECTION ORDER PER PAGE

### 6.1 Homepage (/)
1. Top promo banner (scrolling marquee, repeating) + "Close banner" × button
2. Header/nav: deer logo on the left; "SHOP", "WHOLESALE", "ABOUT", "STORES", "CONTACT", "CART(0)"; a "GET Kanso Objects" link exists in the page code
3. Hero (H1): "The BBQ Kanso Objects that makes other sauces insecure" + 4-flavor carousel ("PRODUCT N0.01"–"N0.04") + left/right arrow buttons + "SHOP NOW"
4. Claim cards (sticky, stacked): "NO CORN SYRUP", "NO SEED OILS", "NO ADDITIVES", "GLUTEN FREE"
5. "Choose your weapon": the same 4 sauces, each with "ADD TO CART" and "$12.00", "VIEW PRODUCT"
6. "Build your 3 Pack & Get 1 Free": flavor buttons + disabled "ADD 3 MORE" button
7. "Why Kanso Objects": "We make small-batch BBQ Kanso Objects because big-batch tastes like sadness. We're ending boring BBQ." + numbered items "01 SMALL BATCHES", "02 REAL INGREDIENTS", "03 OH, THIS?"
8. "REVIEWS": horizontal strip of creator videos, repeated 3x
9. Footer: large deer logo; "SHOP", "BECOME A RETAILER", "ABOUT", "FAQ", "CONTACT"; "JOIN THE Kanso Objects CLUB"; email field + arrow button "Subscribe to newsletter"; Instagram and Facebook icons; "©2026. Kanso Objects Co. All rights reserved." and "Website by Buzzworthy"

### 6.2 Shop (/shop)
1. H1 "Kanso Objects made [peach image] from real ingredients"
2. "This is where you stop talking about Kanso Objects and actually get some."
3. 4 sauces "$12.00"
4. "JUST REAL FOOD"
5. "PAIRS WITH" (wings, ribs, pulled pork, etc.)
6. "Build your 3 Pack & Get 1 Free"
7. Video "Meet the chef in action"
8. "TRACK DOWN SOME Kanso Objects" / "FIND A STORE"

### 6.3 Product (/shop/crushed-pineapple-sriracha)
1. "CRUSHED PINEAPPLE SRIRACHA"
2. "MEET THE FLAVOR THAT MAKES YOU LOOK LIKE A BETTER COOK"
3. "TASTE PROFILE" ("Medium heat — sweet first, then a mild burn")
4. "PAIRS WITH" (BBQ chicken pizza, wings, shrimp skewers...)
5. Size selector "1 bottle (16oz)", "ADD TO CART" "$12.00"
6. "INGREDIENTS" (starts with "Organic Tomato Purée, Fresh Pineapple...")
7. "NUTRITION" ("Serving Size 2 Tbsp (30ml / 1 fl oz)", "40 Calories", "Sodium (280 mg) 12%")

### 6.4 About (/about)
1. "It is not about cooking. It's about" / "Building the flavor"
2. "SUPERPOWER", "MEET CHEF DOUG" (20+ years in the kitchen; "The best Kanso Objects ever.")
3. Tags "REAL INGREDIENTS. NO JUNK.", "AWARD-WINNING", "SMALL-BATCH", "MADE BY HAND", "FLAVOR FIRST", "PUT ON ANYTHING"
4. Badges "NO HFC", "GLUTEN FREE", "NO ADDITIVES", "NO SEED OILS"
5. Video and "choose your weapon" ($12.00 per Kanso Objects)

### 6.5 Wholesale (/wholesale)
1. H1 "GOT SHELVES? WE SHOULD PROBABLY TALK"
2. "WHY CARRY Kanso Objects" ("Flavor people remember", "Real ingredients", "A bottle with attitude", "A backstory", "Repeat customers")
3. "WHAT OUR PARTNERS GET" (wholesale pricing, easy ordering, fast turnaround, menu differentiation...)
4. "WHO Kanso Objects WORKS FOR" (specialty food shops, farm markets & co-ops, breweries & taprooms, butcher shops, BBQ joints & pizza shops...)
5. "REVIEWS" video
6. Form "Sign Up Today"

### 6.6 Find Us (/find-us)
1. "Shop Small" / "Find Us Locally"
2. 13 PA/NJ stores, each with "DIRECTIONS" (full list in §7.6)
3. "WANT Kanso Objects ON YOUR SHELVES?" / "BECOME A RETAILER"

### 6.7 Contact (/contact)
1. H1 "Contact"
2. "Newtown, PA 18940", "hello@kansoobjects.example"
3. Form Name/Email/Message, "SUBMIT"

### 6.8 FAQ (/faq)
1. H1 "Frequently Asked Questions"
2. 5 expandable items (listed in §7.8)

### 6.9 404 (/stores)
1. "We are sorry but the page you are looking for does not exist"
2. "404"
3. "GO HOME"

## 7. PER SECTION

### 7.1 Promo banner
- Marquee text (repeating): "BUY 2 BOTTLES, GET ONE FREE. ENDING ON CYBER MONDAY AT MIDNIGHT"
- "Close banner" × button on the right; it closes the banner when clicked.

### 7.2 Header/nav
- Deer logo on the left (deer wearing a chef hat and sunglasses — the same logo as in the loader).
- Menu: "SHOP", "WHOLESALE", "ABOUT", "STORES", "CONTACT", "CART(0)".
- "STORES" links to /find-us. "GET Kanso Objects" exists in the page code.
- Hidden cart drawer: "YOUR BOTTLE IS... EMPTY", "ADD SOME Kanso Objects", "PROCEED TO CHECKOUT".

### 7.3 Hero
- H1: "The BBQ Kanso Objects that makes other sauces insecure"
- 4-flavor carousel, labeled "PRODUCT N0.01"–"N0.04" (spelled "N0." with a zero, verbatim):
  - "SMOKED PEACH CHIPOTLE"
  - "CRUSHED PINEAPPLE SRIRACHA"
  - "CRUSHED HABANERO GARLIC"
  - "CRUSHED CHERRY GARLIC"
- Left/right arrow buttons, "SHOP NOW" button.
- Hero bottle with a colored disc background + floating fruit (habanero, cherry, pineapple, peach).
- The carousel did NOT change flavor during 12 seconds of observation (stayed on "SMOKED PEACH CHIPOTLE", "PRODUCT N0.01"); on the first load it showed "CRUSHED PINEAPPLE SRIRACHA" and on a later visit it showed Peach — auto-rotation (if any) is slow or the starting slide varies; **not verified**.

### 7.4 Claim cards (sticky, stacked)
- "NO CORN SYRUP", "NO SEED OILS", "NO ADDITIVES", "GLUTEN FREE" — each with a short paragraph.
- The full paragraph text of each card is **not verified** (cut off in the page text view) — the replica uses short generic paragraphs marked as unverified in the diff report.

### 7.5 "Choose your weapon" / products
- The same 4 sauces as the hero, each with "ADD TO CART" and "$12.00", "VIEW PRODUCT".
- The price shows "$12.00" only — **no currency code appears on the page**; the currency behind "$12.00" is not verified. Do not write any currency code.

### 7.6 "Build your 3 Pack & Get 1 Free"
- Flavor buttons: "PINEAPPLE SRIRACHA", "HABANERO GARLIC", "CHERRY GARLIC", "PEACH CHIPOTLE".
- Disabled button "ADD 3 MORE".

### 7.7 "Why Kanso Objects"
- "We make small-batch BBQ Kanso Objects because big-batch tastes like sadness. We're ending boring BBQ."
- Numbered items: "01 SMALL BATCHES", "02 REAL INGREDIENTS", "03 OH, THIS?" — "Philly Hot Kanso Objects Fest 2026 — 'Best Kanso Objects on a Philly Cheesesteak' (2nd Place)."

### 7.8 "REVIEWS"
- Horizontal strip of silent vertical creator videos, repeated 3x, with no visible play/pause, progress, or duration controls.
- Creators: @barrybites1, @laurynclare_, @cool_bobb_bbq, @munchies_with_melly, @whereismarcus__, @treyminter34.
- No sound during 8 seconds of listening; frames changed over time (the strip moves). Whether each clip autoplays or is muted is **not verified** from the visible controls.

### 7.9 Chef video — "Meet the chef in action"
- Thumbnail with a "Play video" button — click-to-play, not autoplay.
- Clicked: full-screen Vimeo dialog, dialog title "Kanso Objects Intro", plays with sound (audible line: "Or an obsessive rooted in the earth and forged over fire in Kanso Objects County, Pennsylvania.").
- Visible controls: "Pause", "Progress Bar 8", "Mute", "Volume 100", "Settings", "Speed", "Picture-in-Picture", "Fullscreen", "Watch on Vimeo", "Like", "Add to Watch Later", "Share", "Embed", "Close video".
- **Total duration was not visible in the player view — do not claim a total duration.**
- Closed with "Close video".

### 7.10 Footer
- Large deer logo.
- Links: "SHOP", "BECOME A RETAILER", "ABOUT", "FAQ", "CONTACT".
- "JOIN THE Kanso Objects CLUB" — "New flavors. Restocks. Fire recipes. Merch drops." — email field "Your email..." + arrow button "Subscribe to newsletter".
- Instagram and Facebook icons.
- "©2026. Kanso Objects Co. All rights reserved." and "Website by Buzzworthy".

### 7.11 Find Us — all 13 stores (verbatim)
Each with a "DIRECTIONS" link/button:
1. Shady Brook Farm (Yardley, PA)
2. Colonial Farms (Washington Crossing, PA)
3. Deon's Beverage (Fairless Hills, PA)
4. Solly's Farm (Warminster, PA)
5. Spring Creek Farm (New Hope, PA)
6. Newtown Hardware (Newtown, PA)
7. Suzie's Hot Shoppe (New Hope, PA)
8. Fairless Hills Produce Center (Fairless Hills, PA)
9. Chops & Steaks (North Brunswick, NJ)
10. Organnons (Newtown, PA)
11. Beaver Brook Ranch (Blairstown, NJ)
12. Apple Ridge Farm (Saylorsburg, PA)
13. Willow Grove Beer Store (Willow Grove, PA)

### 7.12 FAQ — 5 expandable items
1. "DOES IT REALLY TASTE THAT GOOD?" — "Yes. We wouldn't bottle it if it didn't."
2. "IS IT GLUTEN-FREE?" — answer not verified.
3. "IS IT SPICY?" — answer not verified.
4. "DOES THIS BBQ Kanso Objects CONTAIN HIGH FRUCTOSE CORN SYRUP?" — answer not verified.
5. "CAN I DRINK IT?" — "Yes, you can do shots of this and be very happy with your decision."

### 7.13 Forms (not filled in — display only as elements)
- Footer newsletter: email field "Your email...", arrow button "Subscribe to newsletter".
- Wholesale "Sign Up Today": Name, Email, Business Name — required — "How did you hear about us?" (Instagram / Facebook / Google / Quality Friends), Message, "SUBMIT".
- Contact: Name, Email, Message, "SUBMIT".

### 7.14 Loader (multi-phase, full-screen, no text, no percent)
- Observed on the first load AND on both reloads. Still visible in the view returned immediately after each reload, and gone in the next observation a few seconds later. Exact duration **not measured — a few seconds, not recorded**.
- Phase (a): black background, central deer logo — deer wearing a chef hat and sunglasses, "Kanso Objects" arched above — surrounded by floating fruit (habanero, cherry, pineapple, peach).
- Phase (b): concentric rings in gold/orange/red/black.
- Phase (c): red background, large black circle, small deer logo in the center.
- No text and no percent in any phase.

## 8. COMPONENTS & INTERACTIONS

- **Loader:** multi-phase full-screen animation (see §7.14).
- **Promo marquee:** scrolling repeating text; "Close banner" × button.
- **Hero carousel:** left/right arrows; auto-rotation not verified.
- **Claim cards:** sticky, sticking and sliding over each other on scroll.
- **REVIEWS strip:** moves horizontally; silent vertical creator videos; no visible controls.
- **Chef video:** click-to-play; full-screen video dialog with controls as in §7.9.
- **Cart drawer:** hidden; text "YOUR BOTTLE IS... EMPTY", "ADD SOME Kanso Objects", "PROCEED TO CHECKOUT" (seen in page structure, not opened by click).
- **FAQ:** 5 expandable items.
- **Forms:** newsletter, Wholesale, Contact — display only as elements, not filled in.
- **Cookie banner / pop-up:** NONE on the homepage or Shop, About, Wholesale, Find Us, Contact, FAQ — no consent button was clicked.

### §8A — Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader fase (a): logo rusa bertopi chef + kacamata hitam, "Kanso Objects" melengkung, buah melayang di background hitam | Load halaman (load pertama dan reload) | Tampil full-screen, buah melayang di sekitar logo | tidak tercatat | V |
| 2 | Loader fase (b): cincin konsentris emas/oranye/merah/hitam | Setelah fase (a) saat load | Cincin konsentris tampil full-screen | tidak tercatat | V |
| 3 | Loader fase (c): background merah, lingkaran hitam besar, logo rusa kecil di tengah | Setelah fase (b) saat load | Tampil full-screen lalu loader hilang beberapa detik kemudian | tidak tercatat | V |
| 4 | Marquee banner promo bergulir | Load halaman | Teks "BUY 2 BOTTLES, GET ONE FREE. ENDING ON CYBER MONDAY AT MIDNIGHT" bergulir berulang | tidak tercatat | V |
| 5 | Baris headline hero menganimasikan masuk (tipe solid dan outline bergantian) | Load halaman / hero masuk view | Baris headline masuk satu per satu, solid dan outline bergantian | tidak tercatat | V |
| 6 | Buah melayang di sekitar botol hero/produk | Load halaman / hero masuk view | Buah (habanero, cherry, pineapple, peach) melayang di sekitar botol | tidak tercatat | V |
| 7 | Kartu klaim menempel dan meluncur menutupi satu sama lain | Scroll | Kartu sticky bertumpuk, kartu berikutnya meluncur menutupi kartu sebelumnya | tidak tercatat | V |
| 8 | Strip REVIEWS bergerak horizontal | Load halaman / strip masuk view | Strip video kreator bergerak horizontal, berulang 3x | tidak tercatat | V |
| 9 | Tipe display outline besar reveal baris demi baris di About/FAQ/Find Us ("BUILDING THE FLAVOR", "FREQUENTLY ASKED QUESTIONS") | Scroll, section masuk view | Judul outline besar reveal baris demi baris | tidak tercatat | V |
| 10 | Video chef diputar di dalam dialog Vimeo full-screen | Klik "Play video" | Dialog "Kanso Objects Intro" terbuka dan video main dengan suara; kontrol terlihat (Pause, Progress Bar 8, Mute, Volume 100, Settings, Speed, Picture-in-Picture, Fullscreen, Watch on Vimeo, Like, Add to Watch Later, Share, Embed, Close video) | tidak tercatat | V |
| 11 | Rotasi otomatis carousel hero antar rasa | Otomatis (jika ada) | Carousel TIDAK ganti rasa selama 12 detik pengamatan; slide awal bervariasi antar kunjungan | tidak tercatat | B |
| 12 | Autoplay/mute tiap klip video di strip REVIEWS | Load halaman | Tidak dapat dipastikan dari kontrol yang tampil apakah tiap klip autoplay atau mute | tidak tercatat | B |
| 13 | Hover state (semua elemen) | Hover | Tidak dites saat observasi | tidak tercatat | B |
| 14 | Cart drawer terbuka | Klik "CART(0)" | Drawer tidak dibuka dengan klik; teks drawer hanya terlihat di struktur halaman | tidak tercatat | B |
| 15 | Counter persen pada loader | — | Tidak ada teks/persen pada loader | tidak tercatat | X |
| 16 | Animasi kemunculan cookie banner / pop-up | — | Tidak ada cookie banner atau pop-up di situs ini | tidak tercatat | X |

Terdokumentasi: 10 gerakan. Belum teramati: 6 gerakan/elemen.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kansoobjects.example — dicek terminal 27 Nov 2026, homepage TIDAK BISA DIDOWNLOAD (konten asli tidak didapat).
- BELUM TERAMATI — terminal diblokir (Vercel Security Checkpoint): curl mengembalikan halaman checkpoint 25.117 byte (`<title>Vercel Security Checkpoint</title>`, spinner checkpoint, tanpa konten situs, tanpa file CSS, tanpa script situs). Nilai CSS tidak bisa diambil. Tidak ada retry, tidak ada bypass.
- Font: tidak tercatat (CSS tidak bisa diambil).
- Warna token: tidak tercatat.
- Elemen utama: tidak tercatat.
- Durasi & easing: tidak tercatat — semua gerakan di §8A tetap "tidak tercatat" karena tidak ada nilai CSS/HTML yang bisa dibaca dari terminal.
- Layout & mobile: tidak tercatat.
- Yang BELUM TERAMATI: seluruh nilai CSS (font, warna, durasi, easing, breakpoint, radius, ukuran teks, class H1/container/grid) karena terminal diblokir checkpoint Vercel.

## 9. FLOWS

- **Shopping:** pick a Kanso Objects → "ADD TO CART" → cart drawer → "PROCEED TO CHECKOUT" (checkout was not entered during observation).
- **Build 3 Pack:** pick flavors via the flavor buttons → the "ADD 3 MORE" button is disabled until 3 flavors are picked (the enabling behavior is not verified).
- **Chef video:** click "Play video" → full-screen Vimeo dialog "Kanso Objects Intro" → plays with sound → close with "Close video".
- **Newsletter / Wholesale / Contact:** forms display only as elements; not filled in and not submitted during observation.

## 10. RESPONSIVE

- **Not verified:** mobile menu (not opened); tablet/mobile layout not observed.
- Desktop: as described above.

## 11. WHAT DOES NOT EXIST

- No cookie banner, pop-up, or consent modal on any visited page.
- No currency code next to "$12.00" on any page.
- No text/percent on the loader.
- No extra add-to-cart buttons beyond those listed; no product star ratings observed.
- No working /stores page — /stores returns a 404.

## 12. WHAT IS STILL UNCERTAIN

- Exact loader duration (only "a few seconds", not recorded).
- Hero auto-rotation interval (if any).
- Whether the REVIEWS strip clips autoplay/are muted, and each clip's duration.
- Total duration of the chef video (not visible in the player view).
- The currency behind "$12.00" (no code on the page).
- Hover states; mobile menu (not opened).
- Whether the newsletter/Wholesale/Contact forms submit successfully (not filled in).
- Full body copy of the claim section, About, and Wholesale (cut off in the page text view, only partly visible in screenshots).
- FAQ answers #2, #3, and #4 (not opened during observation).

## BUILD RULES (from the replica guide v2)

- COPY TEXT VERBATIM. Do not paraphrase, summarize, change capitalization, or change punctuation. Text that is all caps in the original stays all caps.
- DO NOT FIX ORIGINAL TYPOS/SPELLING.
- DO NOT CHANGE NUMBERS, PRICES, DATES. "$12.00" stays "$12.00".
- DO NOT ADD ANYTHING: no extra section, page, text, button, form, pop-up, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or decoration that is not in this specification.
- DO NOT CHANGE THE INTERACTION MODEL. If the original shows all rows at once, do not make an accordion. If the original is scroll-pinned, do not make a clickable carousel.
- DO NOT CHANGE THE PAGE ARCHITECTURE. A multi-page site stays multi-page.
- DO NOT MOVE ELEMENTS. A date that originally sits in one section stays in that section, not in the footer.
- DO NOT CHANGE FONT WEIGHT.
- DO NOT FREEZE TRANSIENT ANIMATIONS. Scramble/glitch text must end as readable normal text, matching the final state on the original site.
- DO NOT "BEAUTIFY" OR "IMPROVE" THE DESIGN. The task is to imitate, not to redesign.
- If a detail is uncertain, pick the version closest to the original site, DO NOT INVENT, and write it in the UNCERTAIN section.
