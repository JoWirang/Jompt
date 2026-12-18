# FINAL PROMPT — Replica of Alder Health Nine (1:1)

- Website: https://alderhealthnine.example
- Site type: Healthcare system — surgical hospitals and outpatient surgery centers, focused on spine and orthopedics
- Observation date: Thursday 26 Nov 2026, ~07:16–07:21 +03 (Asia/Riyadh), desktop browser 1919×998, live observation by Agot
- Single source of truth: `~/workspace/replika-website-270/inspeksi-visual-batch8-2026-11-26.md`, section "4. Alder Health Nine"
- Site number: #39, batch 8, 2145-template project
- Note: hex values are visual estimates, not values from the stylesheet. All animation durations are "tidak tercatat" (not recorded) unless stated otherwise. Anything unverified is written honestly as unverified / not recorded — never invented.

## ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends, able to analyse and rebuild a website to be exactly 1:1 with the original.

## GOAL

Rebuild Alder Health Nine (https://alderhealthnine.example) so it is EXACTLY 1:1 with the original site — appearance, text, numbers, colours, layout, components, animation, and behaviour — without adding, changing, or "fixing" anything.

## GROUND RULES

1. This is a replica task, not an audit. Record facts, then rebuild from those notes.
2. Work in 5 phases in order: KNOW THE SITE TYPE → OBSERVE → SPECIFY → BUILD → VERIFY. Do not build before observation is done and the specification is written.
3. Copy text VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation. Do not fix typos in the original.
4. Do not change numbers, prices, or dates. "14 Locations" stays "14 Locations". "200k Patients since 2017." stays exactly that.
5. Do not add anything: no extra section, page, text, button, form, pop-up, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or decoration that is not in the specification.
6. Do not change the interaction model. If the original opens dropdowns on hover, do not make them click-only. If the original is a click carousel, do not make it auto-rotating.
7. Do not move elements. A date that belongs to one section stays in that section, not in the footer.
8. If a detail is uncertain, choose the version closest to the original, do NOT invent, and write it in the UNCERTAIN section.
9. There is NO loader on this site. Do NOT build one.
10. There is NO Contact page on this site. Do NOT build one. /contact returns a "Not Found" page — replicate that page instead.
11. Every "See Our Providers" button and the header "Get Started" button lead to /coming-soon. Replicate that exactly — do NOT build a provider list.
12. There are NO prices, NO video, NO cookie banner, NO pop-up, NO form on the visited pages. Do NOT add any of them.

## 1. IDENTITY

- Site name: Alder Health Nine
- URL: https://alderhealthnine.example
- Site type: Healthcare system — surgical hospitals and outpatient surgery centers, spine and orthopedics
- Observation date: 26 Nov 2026
- No purchase, sign-in, or form submission happened during observation. No consent/cookie button was clicked.

## 2. SITEMAP

Multi-page site. Pages to replicate: homepage + Locations + About + News + Coming Soon + Not Found page (for /contact).

- Homepage — https://alderhealthnine.example
- Locations — https://alderhealthnine.example — "Hospital Locations | Alder Health Nine"
- About — https://alderhealthnine.example — "About Us | Alder Health Nine"
- News — https://alderhealthnine.example — "Newsroom | Alder Health Nine"
- Coming Soon — https://alderhealthnine.example — "Providers Coming Soon | Alder Health Nine" (destination of the "Get Started" button and every "See Our Providers" button)
- Not Found — https://alderhealthnine.example → "Not Found" page (H1 "Oh no.") — there is NO standalone Contact page
- Pages named in the menu/footer but NOT opened during observation: "What to Expect", "Leadership", "Physician Partners", "Careers", individual news articles, individual podcast episodes, provider pages, "Terms of Service", "Privacy Policy", "Price Transparency", "Vendor Endorsement", "Alder Health Nine Spine". Do not invent their content; only their names are recorded in §12.

## 3. COLOUR PALETTE

Visual estimates from screenshots:

- Dark blue (hero, Mission section, final CTA): approx. #0B2A4A — hero, mission, and closing CTA backgrounds.
- Pale blue (SPINE, Locations teaser, ORTHOPEDICS, Testimonials, footer): approx. #E8F0F7 — content-section and footer backgrounds.
- Yellow (pill buttons, hand-drawn underlines): approx. #F5C518 — "Get Started", "About Alder Health Nine", "See Our Providers", "See Our Locations" buttons, and the hand-drawn underline strokes.
- White: header, text on dark blue backgrounds.
- Dark / black: body text on pale blue backgrounds.
- No other colours were verified.

## 4. TYPOGRAPHY

- Display font: bold sans-serif for headlines ("Your health, our priority", "SPINE", "ORTHOPEDICS"). Weight: bold (observed).
- Body font: regular sans-serif for paragraph and bullet text.
- Section headings use the capitalisation of the verbatim text in §7 — copy it as-is, do not change it.
- Words with a yellow hand-drawn underline: "our priority" (hero), "YOU" (mission), "creating" (Locations page), "soon!" (Coming Soon page).
- No font name or exact size is claimed — not verified from the stylesheet.

## 5. GENERAL LAYOUT

- Full-width with a content container; one-row header (wordmark left, menu centre, pill button right).
- Header is NOT sticky — it disappears when scrolling down and reappears at the top.
- Sections in order from top to bottom per §6; backgrounds alternate dark blue / pale blue.
- Corner radius: buttons are fully rounded pills (observed).
- Hero and section photos are still images; in this replica they are replaced with labelled CSS/gradient placeholders (no images at all — per Jo's order of 25 Nov 2026, previews are no longer generated; all visuals use labelled placeholders, not images).
- Footer is a single row — no columns, no address, no phone, no newsletter.

## 6. SECTION ORDER PER PAGE

### 6.1 Homepage (top to bottom)

1. Header (white, not sticky): "Alder Health Nine" wordmark + circular cross-like mark; menu "About Alder Health Nine ⌄", "Locations ⌄", "News ⌄"; yellow pill button "Get Started"
2. Hero (dark blue, full width): photo of an elderly woman with a cane supported by a young woman in light blue scrubs with a stethoscope and ID badge; H1 "Your health, our priority"; yellow pill button "About Alder Health Nine"
3. SPINE section (pale blue): H1 "SPINE"; H2 "Struggling with neck or back pain? We're here to help you reclaim a pain-free life."; 3 bullets; button "See Our Providers"; photo of a doctor holding a spine model
4. Locations teaser section (pale blue): H2 "Take the first step to better health. Find a Alder Health Nine facility near you."; button "See Our Locations"
5. ORTHOPEDICS section (pale blue): H1 "ORTHOPEDICS"; H2 "Painful joints slowing you down? Let's help you get back to doing what you love."; 3 bullets; button "See Our Providers"; photo of a doctor examining a patient's knee
6. Mission section (dark blue): H2 "We believe YOU deserve to be put first when it comes to health care."; mission text
7. Testimonials section (pale blue): H2 "Curious what makes Alder Health Nine so special? Our patients say it best!"; carousel of 7 patient cards, 3 visible at once, "Previous slide" and "Next slide" buttons
8. Final CTA (dark blue): H2 "Ready to live life to the fullest again? Find a Alder Health Nine provider today!"; button "See Our Providers"; "↑" back-to-top link
9. Footer (pale blue, single row): "Alder Health Nine" logo; "©2026 Alder Health Nine | All Rights Reserved"; social icons Facebook, Instagram, LinkedIn, Twitter; links separated by "|": "Terms of Service", "Privacy Policy", "Price Transparency", "Vendor Endorsement", "Alder Health Nine Spine"

### 6.2 Locations — /locations

1. Header (same)
2. H1 "We're creating a new kind of healthcare experience."; reimagining-healthcare text; button "See Our Providers"
3. "14 Locations"
4. Sub-heading "We believe YOU deserve to be put first when it comes to healthcare. Find a Alder Health Nine facility near you."
5. Filter tabs "All Locations", "Texas", "Florida"
6. List of 14 facilities (city, name, address, phone — see §7.2; address/phone recorded verbatim for only 3 facilities, plus one Houston example whose relation to a dropdown name is unverified)
7. "200k Patients since 2017."
8. Testimonial from "Mick, Happy patient"
9. Footer (same)

### 6.3 About — /about

1. Header (same)
2. H1 "Healthcare that puts YOU first."; 2 opening paragraphs; button "Learn More"
3. "Compassionate care, tailored to YOU." + text
4. MISSION / VISION / VALUES ("Service", "Respect", "Leadership")
5. CTA "Ready to transform healthcare? Join the Alder Health Nine team and be a part of the change!"; button "Join Our Team"
6. Footer (same)

### 6.4 News — /news

1. Header (same)
2. H1 "News"; filter tabs "Everything", "In the News", "Press Releases", "Podcasts", "Blog"
3. Featured item (Press Releases, 29 Oct 2026, Mia Stillman CPO) + "Read Article" button
4. List of other items (see §7.4)
5. "Show more posts" button; "Have a media request? Send Your Request" (mailto:hello@alderhealthnine.example)
6. Footer (same)

### 6.5 Coming Soon — /coming-soon

1. Header (same)
2. H1 "Coming soon!"; text "Our provider information is coming soon. Stay tuned for updates!"; button "Back to homepage"
3. Footer (same)

### 6.6 Not Found — /contact (404)

1. Header (same)
2. H1 "Oh no."; text "Looks like this page doesn't exist, sorry. That button below seems pretty important right about now."; button "Back to homepage"
3. Footer (same)

## 7. PER SECTION

### 7.1 Header and dropdown menus

- "Alder Health Nine" wordmark with a circular cross-like mark on the left.
- Centre menu: "About Alder Health Nine ⌄", "Locations ⌄", "News ⌄" — dropdowns open on hover.
- Yellow pill button on the right: "Get Started" → https://alderhealthnine.example
- No search box, phone number, sign-in, or cart in the header.

**About Alder Health Nine dropdown (on hover):**

- "About Alder Health Nine — Our unwavering commitment to compassionate care and our core values."
- "What to Expect — Learn about the Alder Health Nine Experience."
- "Leadership — Meet the Alder Health Nine team, here to serve YOU."
- "Physician Partners — Our spinal and orthopedic experts will partner with you on the path to recovery."
- "Careers — Help us redefine healthcare and deliver compassionate, personalized care across the nation."

**Locations dropdown (on hover):**

- "All Locations" plus 14 facilities: "Alder Health Nine North Houston Surgical Hospital", "Alder Health Nine Surgical Hospital Plano", "Alder Health Nine Orthopedic Hospital Carrollton", "Coppell Surgery Center", "Delray Beach Surgical Suites", "Alder Health Nine Houston Medical Center", "Alder Health Nine Hill Country ASC", "Alder Health Nine Orthopedic and Spine Hospital", "Alder Health Nine Outpatient Surgery Euless", "Alder Health Nine Outpatient Surgery Westover Hills", "Alder Health Nine Outpatient Surgery Frisco", "Alder Health Nine Outpatient Surgery Austin", "Alder Health Nine Outpatient Surgery Corpus Christi", "Alder Health Nine Oak Creek Surgery Center".

**News dropdown (on hover):**

- "All News", "Alder Health Nine in the News", "Press Releases", "Podcast — Beyond Bones and Muscles", "Blog".

### 7.2 Homepage — section detail

**Hero:** photo of an elderly woman with a cane supported by a young woman in light blue scrubs with a stethoscope and ID badge. Headline (H1): "Your health, our priority" — "our priority" bold with a yellow hand-drawn underline. No subtext paragraph in the hero. One yellow pill button: "About Alder Health Nine".

**SPINE:** H1 "SPINE"; H2 "Struggling with neck or back pain? We're here to help you reclaim a pain-free life." Bullets:

- "Treatment and surgery for your neck or spine"
- "Ongoing management for chronic pain"
- "State-of-the-art, minimally-invasive treatments designed to empower you on your journey to recovery"

Button: "See Our Providers". Photo: doctor holding a spine model.

**Locations teaser:** H2 "Take the first step to better health. Find a Alder Health Nine facility near you." Button: "See Our Locations". No facility list on the homepage itself.

**ORTHOPEDICS:** H1 "ORTHOPEDICS"; H2 "Painful joints slowing you down? Let's help you get back to doing what you love." Bullets:

- "Pain management and treatments for sports and work-related injuries"
- "Personalized treatment plans for age-related conditions"
- "Joint replacement surgeries"

Button: "See Our Providers". Photo: doctor examining a patient's knee.

**Mission:** H2 "We believe YOU deserve to be put first when it comes to health care." ("YOU" with a yellow hand-drawn underline.) Text: "At Alder Health Nine, we combine advanced treatments with genuine warmth, ensuring your comfort extends beyond the operating room. Every detail is designed to make you feel at ease, from our welcoming facilities to our dedicated team."

**Testimonials:** H2 "Curious what makes Alder Health Nine so special? Our patients say it best!" Carousel of 7 patient cards, 3 visible at once, "Previous slide" and "Next slide" buttons. Cards (copied from the report; some quotes are truncated with "…" as in the report):

- 1/7 — "Just had my first ever surgery yesterday and let me tell you!! They are amazing! … They deserve a 5 star rating. I would 100% recommend this facility to anyone needing surgery." — Alder Health Nine Outpatient Surgery Westover Hills
- 2/7 — "The facility was nice and clean. Staff was wonderful. They made me feel very comfortable before and after my procedure." — Delray Beach Surgical Suites
- 3/7 — "This is a great place to have your surgery if you need it. If you need back surgery I highly recommend Dr. DeLoach!" — Alder Health Nine Orthopedic + Spine Hospital San Antonio
- 4/7 — "This staff is heaven sent!! My very first surgery and I can't thank them enough.." — Alder Health Nine North Houston Surgical Hospital
- 5/7 — "This was my 3rd time there and everyone is 100% committed to ensuring you have a nice, safe experience. I really appreciate their commitment to personalized care." — Alder Health Nine Outpatient Surgery Euless
- 6/7 — "I had neck surgery last month. All the staff was very friendly and helpful. I was pleasantly surprised how smooth everything went." — Alder Health Nine Orthopedic + Spine Hospital San Antonio
- 7/7 — "I had surgery recently at Alder Health Nine Outpatient. It was a positive experience from admission to discharge." — Alder Health Nine Outpatient Surgery Corpus Christi

**Final CTA:** H2 "Ready to live life to the fullest again? Find a Alder Health Nine provider today!" Button: "See Our Providers". "↑" back-to-top link visible.

**Footer:** "Alder Health Nine" logo on the left; "©2026 Alder Health Nine | All Rights Reserved"; social icons Facebook, Instagram, LinkedIn (listed twice in the page data), Twitter; links separated by "|": "Terms of Service", "Privacy Policy", "Price Transparency", "Vendor Endorsement", "Alder Health Nine Spine". Single row — no columns, no address, phone, or newsletter.

### 7.3 Locations — detail

- Title: "Hospital Locations | Alder Health Nine".
- H1: "We're creating a new kind of healthcare experience." ("creating" with a yellow hand-drawn underline.)
- Text: "Alder Health Nine is reimagining healthcare to provide the best experience to our patients. Our growing network of facilities across the country prioritizes personalized care, a warm and welcoming environment, and a focus on making your stay as comfortable as possible."
- Button: "See Our Providers".
- "14 Locations".
- Sub-heading: "We believe YOU deserve to be put first when it comes to healthcare. Find a Alder Health Nine facility near you."
- Filter tabs: "All Locations", "Texas", "Florida".
- "200k Patients since 2017."
- Testimonial from "Mick, Happy patient": "I'm not fond of the reason I had to seek the treatment I received, but I am ecstatic over the fact that it was at Alder Health Nine where I found relief and outstanding care."

**14 facilities** — the name list follows the Locations dropdown (14 names). Address and phone are recorded verbatim for only 3 facilities below; for the other 11 only the name (from the Locations dropdown + the Locations page list) and the state are verified, following the report's statement that Delray Beach is the only Florida location and the other 13 are in Texas. Addresses/phones for those 11 are NOT recorded in the report — do not invent them.

1. Alder Health Nine North Houston Surgical Hospital — Texas; address/phone not recorded
2. Alder Health Nine Surgical Hospital Plano — Plano, TX — "4100 Mapleshade Ln, (972) 265-1050"
3. Alder Health Nine Orthopedic Hospital Carrollton — Texas; address/phone not recorded
4. Coppell Surgery Center — Texas; address/phone not recorded
5. Delray Beach Surgical Suites — Delray Beach, FL — "555 SE 5th Ave, (561) 332-3766" (the only Florida location)
6. Alder Health Nine Houston Medical Center — Texas; address/phone not recorded
7. Alder Health Nine Hill Country ASC — Texas; address/phone not recorded
8. Alder Health Nine Orthopedic and Spine Hospital — Bellaire, TX — "4801 Bissonnet St., (346) 826-8206"
9. Alder Health Nine Outpatient Surgery Euless — Texas; address/phone not recorded
10. Alder Health Nine Outpatient Surgery Westover Hills — Texas; address/phone not recorded
11. Alder Health Nine Outpatient Surgery Frisco — Texas; address/phone not recorded
12. Alder Health Nine Outpatient Surgery Austin — Texas; address/phone not recorded
13. Alder Health Nine Outpatient Surgery Corpus Christi — Texas; address/phone not recorded
14. Alder Health Nine Oak Creek Surgery Center — Texas; address/phone not recorded

Honest note: the Locations page also shows the example "Houston, TX — Houston Premier Surgery Center at LNHSH, 8731 Katy Freeway, Suite 350, (281) 930-6500". Whether that name is the same facility as "Alder Health Nine North Houston Surgical Hospital" (No. 1) or a 15th facility is not verified in the report — record it as-is, do not merge it by force and do not double-count it.

### 7.4 About — detail

- Title: "About Us | Alder Health Nine".
- H1: "Healthcare that puts YOU first."
- Text: "Getting the treatment you need should be clear, simple, and centered around YOU. That's our commitment." / "We make it easy to access the care you deserve, with personalized attention and a welcoming approach every step of the way."
- Button: "Learn More".
- "Compassionate care, tailored to YOU." / "We're cutting through the complexities of healthcare, simplifying your journey to better health."
- MISSION: "To provide first class healthcare that puts YOU first."
- VISION: "Through robust physician partnerships become a nationwide leader in compassionate, quality healthcare focused on the patient and available to everyone."
- VALUES: "Service", "Respect", "Leadership" — each with a paragraph; the paragraph contents are NOT recorded verbatim in the report, so do not invent them; write only the headings.
- CTA: "Ready to transform healthcare? Join the Alder Health Nine team and be a part of the change!" Button: "Join Our Team".

### 7.5 News — detail

- Title: "Newsroom | Alder Health Nine".
- H1: "News".
- Filter tabs: "Everything", "In the News", "Press Releases", "Podcasts", "Blog".
- Featured item: "Press Releases // October 29, 2026 — Alder Health Nine Appoints Mia Stillman as Chief People Officer — Mia Stillman has joined Alder Health Nine as its new Chief People Officer." Button: "Read Article".
- Other items seen:
  - 29 Oct 2026 — "Alder Health Nine Appoints Mia Stillman As Chief People Officer"
  - 19 Oct 2026 — "Alder Health Nine Appoints Minesh Mistry As Chief Financial Officer"
  - 3 Feb 2026 — "Alder Health Nine Appoints Dr. Todd Albert As Chief Medical Officer"
  - Podcast 6 Mar 2026 — "Alder Health Nine X General Atlantic X Hospital For Special Surgery Discussion"
  - Podcast 6 Nov 2025 — "Alder Health Nine X CapExpert Discussion"
  - Podcast 20 Jun 2025 — "Facility Leads Update"
  - Podcast 18 Oct 2024 — "Surgery Center And Surgical Hospital Trends"
  - In the News 3 Aug 2024 — "Healthgrades Reveals Top U.S. Hospitals For Patient Safety In 2024"
  - In the News 14 May 2024 — "200+ Best Orthopedic ASCs: US News"
- "Show more posts" button and "Have a media request? Send Your Request" (mailto:hello@alderhealthnine.example).
- The News page shows podcasts with the text "Listen now:" but no audio/video player is visible on the listing page itself.

### 7.6 Coming Soon — detail

- Title: "Providers Coming Soon | Alder Health Nine".
- H1: "Coming soon!" ("soon!" with a yellow hand-drawn underline.)
- Text: "Our provider information is coming soon. Stay tuned for updates!"
- Button: "Back to homepage".
- No provider list and no form.

### 7.7 Not Found (/contact) — detail

- H1: "Oh no."
- Text: "Looks like this page doesn't exist, sorry. That button below seems pretty important right about now."
- Button: "Back to homepage".
- There is NO standalone Contact page: no "Contact" / "Contact Us" link in the header, the three dropdown menus, or the footer.

### 7.8 Prices / currency

- NONE. No price, $ sign, currency symbol or code on the homepage or the Locations, About, or News pages (a text search for "$" on the homepage returned no results).
- The only numbers are "14 Locations" and "200k Patients since 2017."
- The footer link "Price Transparency" is visible, but no prices are shown on any page visited.

## 8. COMPONENTS & INTERACTIONS

### §8A — Gerakan individual

Ringkasan §8A: Terdokumentasi: 15 gerakan. Belum teramati: 16 gerakan/elemen. Tidak ada di situs: 9 elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| V1 | Dropdown "About Alder Health Nine" | Hover menu "About Alder Health Nine" | Dropdown terbuka: 5 item (About Alder Health Nine, What to Expect, Leadership, Physician Partners, Careers) beserta deskripsinya | tidak tercatat | V |
| V2 | Dropdown "Locations" | Hover menu "Locations" | Dropdown terbuka: "All Locations" + 14 nama fasilitas | tidak tercatat | V |
| V3 | Dropdown "News" | Hover menu "News" | Dropdown terbuka: All News, Alder Health Nine in the News, Press Releases, Podcast — Beyond Bones and Muscles, Blog | tidak tercatat | V |
| V4 | Carousel testimoni — "Next slide" | Klik "Next slide" | Carousel maju ke kartu berikutnya (7 kartu, 3 terlihat sekaligus) | 0,8 dtk (Swiper speed: 800, loop true, tanpa autoplay) | V |
| V5 | Carousel testimoni — "Previous slide" | Klik "Previous slide" | Carousel mundur ke kartu sebelumnya | 0,8 dtk (Swiper speed: 800, loop true, tanpa autoplay) | V |
| V6 | Hero fade-in lambat (load pertama) | Load pertama | Headline hero dan logo tidak terlihat di screenshot pertama; gambar masih pending setelah 10 detik; di reload 1 dan 2 hero langsung termuat penuh | tidak tercatat | V |
| V7 | Underline kuning coretan tangan — hero "our priority" | Muat halaman | Underline kuning coretan tangan di bawah "our priority" | tidak tercatat | V |
| V8 | Underline kuning coretan tangan — mission "YOU" | Scroll ke section Mission | Underline kuning coretan tangan di bawah "YOU" | tidak tercatat | V |
| V9 | Underline kuning coretan tangan — Locations "creating" | Muat halaman Locations | Underline kuning coretan tangan di bawah "creating" | tidak tercatat | V |
| V10 | Underline kuning coretan tangan — Coming soon "soon!" | Muat halaman Coming soon | Underline kuning coretan tangan di bawah "soon!" | tidak tercatat | V |
| V11 | Section muncul saat scroll | Scroll halaman | Section muncul saat memasuki tampilan | tidak tercatat | V |
| V12 | Header tidak sticky | Scroll ke bawah | Header hilang saat scroll ke bawah, muncul lagi di atas | tidak tercatat | V |
| V13 | Tombol "See Our Providers" (semua) | Klik tombol | Mengarah ke https://alderhealthnine.example | tidak tercatat | V |
| V14 | Tombol header "Get Started" | Klik tombol | Mengarah ke https://alderhealthnine.example | tidak tercatat | V |
| V15 | Link "Send Your Request" (halaman News) | Link terlihat | Mengarah ke mailto:hello@alderhealthnine.example | tidak tercatat | V |
| B1 | Link back-to-top "↑" | Klik "↑" | Kembali ke atas halaman — perilaku klik tidak diuji saat observasi | tidak tercatat | B |
| B2 | Tombol hero "About Alder Health Nine" | Klik tombol | Tujuan tidak terverifikasi (tidak diklik saat observasi) | tidak tercatat | B |
| B3 | Tombol "See Our Locations" | Klik tombol | Tujuan tidak terverifikasi (tidak diklik saat observasi) | tidak tercatat | B |
| B4 | Tab filter Locations ("All Locations", "Texas", "Florida") | Klik tab | Perilaku filter — tidak diklik saat observasi | tidak tercatat | B |
| B5 | Tab filter News ("Everything", "In the News", "Press Releases", "Podcasts", "Blog") | Klik tab | Perilaku filter — tidak diklik saat observasi | tidak tercatat | B |
| B6 | Tombol "Show more posts" (News) | Klik tombol | Perilaku memuat lebih banyak — tidak diklik saat observasi | tidak tercatat | B |
| B7 | Tombol "Read Article" (News unggulan) | Klik tombol | Tujuan artikel — tidak dibuka saat observasi | tidak tercatat | B |
| B8 | Tombol "Learn More" (About) | Klik tombol | Tujuan — tidak dibuka saat observasi | tidak tercatat | B |
| B9 | Tombol "Join Our Team" (About) | Klik tombol | Tujuan — tidak dibuka saat observasi | tidak tercatat | B |
| B10 | Tombol "Back to homepage" (Coming soon / Not Found) | Klik tombol | Tujuan — tidak diklik saat observasi | tidak tercatat | B |
| B11 | Link footer ("Terms of Service", "Privacy Policy", "Price Transparency", "Vendor Endorsement", "Alder Health Nine Spine") | Klik link | Isi halaman tujuan — tidak dibuka saat observasi | tidak tercatat | B |
| B12 | Link submenu dropdown ("What to Expect", "Leadership", "Physician Partners", "Careers", item News) | Klik link | Isi halaman tujuan — tidak dibuka saat observasi | tidak tercatat | B |
| B13 | Hover effect pada link/tombol | Hover | Efek hover — tidak diuji | tidak tercatat | B |
| B14 | Auto-rotation carousel testimoni | Waktu berlalu | Tidak ada auto-rotation yang teramati selama kunjungan | tidak tercatat (tidak ada autoplay — config Swiper hanya speed 800 + loop) | B |
| B15 | Durasi persis fade-in hero load pertama | Load pertama | Tidak diukur dengan stopwatch | tidak tercatat | B |
| B16 | Banner cookie untuk pengunjung/region/sesi lain | Kunjungan lain | Tidak ada yang muncul di sesi ini, tapi tidak membuktikan banner tidak pernah muncul | tidak tercatat | B |
| X1 | Loader / preloader | — | Tidak ada loader, spinner, layar logo, persentase, atau teks loading di load pertama maupun 2 reload | — | X |
| X2 | Elemen video / autoplay / tombol play / kontrol video | — | Tidak ada elemen video, tombol play, kontrol, atau durasi di homepage, Locations, About, News | — | X |
| X3 | Banner cookie / consent | — | Tidak ada banner cookie/consent di halaman mana pun yang dikunjungi | — | X |
| X4 | Pop-up / modal | — | Tidak ada pop-up atau modal di halaman mana pun yang dikunjungi | — | X |
| X5 | Form newsletter / signup | — | Tidak ada form newsletter/signup di halaman mana pun yang dikunjungi | — | X |
| X6 | Halaman Contact mandiri | — | Tidak ada halaman Contact; /contact mengembalikan halaman Not Found; tidak ada link Contact di navigasi/footer | — | X |
| X7 | Harga / tanda mata uang | — | Tidak ada harga, tanda $, simbol atau kode mata uang di halaman yang dikunjungi | — | X |
| X8 | Kotak search di header | — | Tidak ada kotak search di header | — | X |
| X9 | Sign-in / cart di header | — | Tidak ada sign-in atau cart di header | — | X |

§8A summary: Documented: 15 movements. Not observed: 16 movements/elements. Not on the site: 9 elements.

Note on §8A: V = documented (observed in the inspection report), B = not observed, X = not on the site. Durations/Easings for V4, V5, B14 were filled from the terminal inspection of 27 Nov 2026 (see the "INSPEKSI TERMINAL — NILAI CSS TERUKUR" section below); all other rows stay "tidak tercatat" because no value for them exists in the CSS/HTML. The §8A table above is identical to the one in the specification (kept in its original language, untranslated).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://alderhealthnine.example — dicek terminal 27 Nov 2026, homepage 55.193 byte, CSS 2 file, total 207.966 karakter.
- Font: Centrano1 (weights 300–900, file `.woff` mis. `CentraNo1-Bold.woff`, `CentraNo1-Medium.woff`, font-display:swap; bukan woff2); fallback sans-serif.
- Warna token: --legent-ocean-blue-primary #3e87f5, --legent-navy-primary #041367, --legent-dark-yellow-primary #fbc61d, --legent-light-blue-secondary #dcf3f9, --legent-light-yellow-tertiary #efed70, --legent-mint-green-secondary #64d1b7.
- Prompt box / elemen utama: tidak ada prompt box; H1 `.home-hero-heading` font-size 80px desktop / 60px tablet / 13vw mobile; section header `.home-section-header` 52px / 45px / 35px; tidak ada inline transition/animation style di HTML; container memakai class `*-container` per section (max-width tidak tercatat).
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber |
| Carousel testimoni (Swiper) | 0,8 dtk (speed: 800), loop true | tidak tercatat (tidak ada easing di config) | HTML inline (`new Swiper(".reviews-wrapper", {speed: 800, loop: true})`) |
| Transisi umum (all / color / opacity / transform) | 0,2 / 0,3 dtk | tidak tercatat (tanpa easing eksplisit; default) | Alder Health Nine.shared.dbfbbdc26.min.css |
| Background-color | 0,2 dtk | ease-in | Alder Health Nine.shared.dbfbbdc26.min.css |
| Border-color / box-shadow | 0,25 / 0,3 dtk | tidak tercatat | Alder Health Nine.shared.dbfbbdc26.min.css |
| Opacity | 0,1 dtk | linear | Alder Health Nine.shared.dbfbbdc26.min.css |
| Transform (`.collection-list`) | 1,5 dtk | tidak tercatat | Alder Health Nine.shared.dbfbbdc26.min.css |
| Animasi CSS | spin 0,8 dtk linear infinite; swiper-preloader-spin 1 dtk linear infinite | linear | Alder Health Nine.shared.dbfbbdc26.min.css + swiper-bundle.min.css |
- Layout & mobile: breakpoint max-width 991/767/479px, min-width 1280/1440/1920px; radius tersering 1000px/pill (10x), 50% (8x), 8px (8x), 20px (6x); font-size tersering 16px, 18px, 14px, 24px, 30px, 32px, 60px; easing hampir tidak ada di CSS (ease-in/ease/ease-out masing-masing 2x — sebagian besar transisi tanpa easing eksplisit).
- Yang BELUM TERAMATI: durasi persis fade-in hero load pertama (Webflow IX2 — tidak ada nilai ms di CSS/HTML yang diambil); durasi buka dropdown hover (hanya transisi umum 0,2/0,3 dtk, tanpa pemetaan per elemen); durasi scroll-reveal section; durasi hover link/tombol; tidak ada autoplay di config Swiper (auto-rotation tidak ada — konsisten dengan observasi browser); max-width container (tidak tercatat).

## 9. FLOWS

- Header navigation: hover "About Alder Health Nine" / "Locations" / "News" → dropdown opens → click an item (submenu destinations were not opened during observation, except "All Locations" / the Locations, About, and News pages themselves, which were visited).
- Provider buttons: click "See Our Providers" (homepage SPINE / ORTHOPEDICS / final CTA, or Locations) or "Get Started" (header) → /coming-soon ("Coming soon!", no provider list, no form).
- Testimonials: click "Next slide" / "Previous slide" → carousel moves (7 cards, 3 visible at once); no auto-rotation was observed.
- Media contact: News page → "Have a media request? Send Your Request" → mailto:hello@alderhealthnine.example.
- General contact: there is no Contact page; /contact → "Not Found" page ("Oh no.").
- Locations: Locations page → filter tabs "All Locations" / "Texas" / "Florida" (click behaviour not tested); 14 facilities listed.
- No purchase, sign-in, form, or checkout flow — none exists on the site.

## 10. RESPONSIVE

- Only the desktop viewport 1919×998 was observed.
- Mobile and tablet layouts and responsive menu behaviour: not verified — do not guess, do not fill in assumptions.

## 11. WHAT DOES NOT EXIST

- No loader/preloader on the first load or on 2 reloads.
- No video on the homepage, Locations, About, or News. Hero and section photos are still images.
- No cookie/consent banner, pop-up, modal, or form on any page visited.
- No standalone Contact page; /contact → 404 "Oh no."
- No prices, $ signs, currency symbols/codes, search box, sign-in, or cart.
- No provider list on /coming-soon and no audio/video player on the News listing page.

## 12. UNCERTAIN / ANOMALIES

- There is NO Contact page: /contact → "Not Found" page. The replica must NOT build a Contact page; build a not-found page for /contact instead. Whether a Contact page exists at another URL (e.g. /contact-us) is not verified.
- Every "See Our Providers" button and the header "Get Started" button lead to /coming-soon — the replica copies this as-is; no provider list is built.
- The hero was slow to appear on the first load: the headline and logo were not visible in the first screenshot, images were still pending after waiting 10 seconds; reloads 1 and 2 loaded fully at once. The slow first-load fade-in was not measured with a stopwatch — record it honestly, not as a number.
- No prices, video, or cookie banner on the pages visited; whether a cookie banner appears for other visitors/regions/sessions cannot be proven.
- Individual news articles, podcast episodes, provider pages, "What to Expect", "Leadership", "Physician Partners", "Careers", and the footer links (Terms of Service, Privacy Policy, Price Transparency, Vendor Endorsement, Alder Health Nine Spine) are linked but were NOT opened — their contents are not verified, do not build them.
- The full text of some long paragraphs/testimonials is cut off in the browser view (marked "…" in §7.2) — copied as-is with the same truncation.
- The VALUES paragraphs on the About page ("Service", "Respect", "Leadership") are NOT recorded verbatim in the report — only the headings are written; their contents are not invented.
- Address and phone are recorded verbatim for only 3 facilities (Plano, Delray Beach, Bellaire) plus one Houston example ("Houston Premier Surgery Center at LNHSH, 8731 Katy Freeway, Suite 350, (281) 930-6500") whose relation to "Alder Health Nine North Houston Surgical Hospital" is not verified; the other 11 facilities have only a verified name + state (Texas) — their addresses/phones are not recorded, not invented.
- Facility count: the report states 14 facilities. The list in §7.3 has 14 names (following the Locations dropdown). The Houston example "Houston Premier Surgery Center at LNHSH" is recorded separately as a verbatim Locations-page example because its relation to "Alder Health Nine North Houston Surgical Hospital" is not verified — not merged by force, not double-counted.
- Mobile/tablet/sign-in layouts were not checked; no sign-in is visible on the pages visited.
- The LinkedIn social icon is listed twice in the page data — recorded as-is; the replica shows one LinkedIn icon.
- Hex colours are visual estimates from screenshots, not values from the stylesheet.
