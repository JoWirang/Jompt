# REPLICA PROMPT — Alder Health Craft (FINAL)

Replicate the website https://alderhealthcraft.example 1:1 as a static multi-page site (index.html, how-it-works.html, services.html, provider-highlights.html, partner-with-us.html, patient-testimonials.html, contact-us.html, not-found.html, not-observed.html, plus style.css and script.js). Alder Health Craft is a mental-health company offering virtual, evidence-based mental health coaching and therapy, in-network, available through your doctor's office. The single source of truth is the live visual inspection report of 26 Nov 2026 (Agot, desktop browser, viewport 1919×998). Do NOT invent content that was not observed. Where the report says something was not recorded, truncated, or unopened, reproduce the honest placeholder or note described below — never fabricate.

## Global rules

- No preview images. Do not generate any images. Use labelled CSS placeholders where a photo would be.
- 0 inline scripts — all JavaScript lives in external script.js. 0 `<video>` elements anywhere. The one Vimeo video on /how-it-works is built as a labelled panel with a Play button, NOT a video element.
- Preloader "More Good Days Ahead..." is built on EVERY page (seen on first load and on reloads). It shows for ~10 seconds in the replica — that timeout is a disclosed replica choice, not a measured fact; the real duration was ">10 seconds on first load, exact duration not recorded".
- No cookie banner. No pop-up / modal. No pricing page, no About page, no Blog page.
- "GET STARTED" links point to not-found.html (the real target /book-an-appointment is a 404). Footer "Privacy Policy" and "Terms of Service" links are dead href="#" placeholders exactly as observed — do not build those pages.
- Footer copyright reads "© 2025 Alder Health Craft" (NOT 2026).
- Do not write the three-letter currency code anywhere in the build. Money appears only as the "$" symbol: "$0-$50" (copay per session, labelled as a copay, NOT a plan price).
- Copy text verbatim. Do NOT fix typos: the double "the the" in the testimonials subtext ("so you can get the the right level of support at each step in your journey") MUST be kept exactly.
- Pale yellow / gold gradient, black serif headings, cream cards. Desktop layout; mobile layout was not observed.

## Header (every page)

- Floating cream pill bar, sunburst logo on the left, no wordmark text.
- Nav (in this exact order): "How It Works" (how-it-works.html), "Services" (services.html), "Our Providers" (provider-highlights.html), "Partner With Us" (partner-with-us.html), "Patient Testimonials" (patient-testimonials.html), "Patient Portal" (not-observed.html — the real portal is an external sign-in that was not entered).

## Homepage (index.html)

- Page title: "Alder Health Craft"
- Hero: a horizontal photo strip above the headline (family, couple, individual photos) that moves left on its own; giant wordmark "Alder Health Craft" beside H1 "Have More Good Days".
- Subtext (full, from screenshot): "Build emotional resilience and work through life's challenges with in-network coaching and therapy from Alder Health Craft, available through your doctor's office."
- Buttons under the subtext: "LEARN MORE" and "BOOK NOW" — their destinations were NOT recorded, so both use href="#" with an honest note; do NOT guess destinations.

### "Your doctor refers you. Alder Health Craft supports you."

- Text: "Alder Health Craft works directly with your doctor to provide virtual, evidence-based mental health coaching and therapy."
- Steps: "STEP 01 — Sign up through your doctor"; "STEP 02 — Match with a Alder Health Craft provider"; "STEP 03 — Track your progress".
- Link: "LEARN HOW IT WORKS" (/how-it-works).

### Insurance marquee

- Heading: "Our patients are covered by these insurers"
- Logos (scrolling marquee): "Medicare", "Cigna", "United Healthcare", "UMR", "Aetna", "Anthem", "Sierra Health and Life", "Optum" (and others partly visible).
- Note: "Some plan types may have restrictions. We'll confirm your benefits before you begin."
- Link: "CHECK YOUR ELIGIBILITY" (destination not recorded — href="#").

### "What we help with"

- Tabs: "Everyday Habits", "Mental Health", "Referrals and Specialist Care", "And more".
- Items as recorded: "Sleep", "Work stress", "Energy levels", "Mindfulness", "Motivation"; "Grief & loss", "New health diagnoses", "Relationship dynamics", "Pregnancy & post-partum", "Infertility"; "Medication management", "Specialist referrals", "Expert network", "Support groups".
- Cards: "Virtual" — "Sessions are held by video call or in-person, when and where it suits you."; "Collaborative clinicians" — "Alder Health Craft pairs you with licensed therapists or coaches trained in evidence-based approaches."; "In-network" — "Alder Health Craft works directly with your primary care provider and insurance, so care is coordinated and often covered."
- The exact split of items per tab was not recorded — show the items in the groups as recorded in the report, with an honest note.

### "Is Alder Health Craft right for you?"

- "If you want to:" / "If you need to:" — bullets: "Build emotional resilience", "Cope with chronic illness", "Work through grief and loss", "Build healthy habits", "Feel more present with loved ones", "Improve sleep or reduce anxiety" / "Navigate a tough life transition", "Feel less overwhelmed", "Process trauma", "Cope with perimenopause or postpartum", "Manage your ADHD" / "Find a care team that listens to you".
- Link: "BOOK A CONSULTATION" (https://alderhealthcraft.example).

### "Your doctor, connected with Alder Health Craft"

- Text: "Alder Health Craft partners with your doctor to offer virtual, in-network coaching and therapy."
- Steps: "STEP 01 — Visit your Doctor for Physical Health"; "STEP 02 — Work with Alder Health Craft for regular mental health support"; "STEP 03 — Team-wide communication to keep everyone informed".
- Chat-style cards from "Emily Hartman, Licensed Therapist" and "Dr. Laura Aquino, Primary Care Doctor" (chat contents were not recorded in full — show the names with an honest note).

### "Proven Care. Powerful Results."

- Text: "Alder Health Craft protocols and care programs are designed by leading physicians with decades of experience in psychiatry, psychology, primary care, and women's health."
- Stats (full wording not recorded — show the recorded fragments with an honest note): "95% of patients", "6 months to see meaningful progress" (paraphrase of the visible "6 months" card), "4 weeks" / "5 sessions".
- Cost line: "Most patients pay between $0-$50 per session depending on their plan's copay." (copay, NOT a plan price).

### "What people are saying" / "HEAR FROM REAL CUSTOMERS"

- Quote: "I signed up for Alder Health Craft, extremely skeptical that anything would help me get through this time. But through their guidance, I was able to manage my stress and feelings of anxiety. I don't think I could have done it without them." — "NICOLE, LAS VEGAS"
- Second quote: "In just three months, I went from feeling depressed and hopeless to becoming myself again. Alder Health Craft helped me get my life back." (author name not recorded).
- Link: "READ MORE TESTIMONIALS" (/patient-testimonials).

### Closing CTA

- "Set yourself up for more good days." — "Because when you feel your best, you can thrive no matter what life throws your way."
- Link: "GET STARTED" → not-found.html (the real /book-an-appointment is a 404).

## Footer (every page)

- Newsletter block "SUBSCRIBE" — "Join our newsletter to stay up to date on features and releases." — field "Enter your email", button "Subscribe".
- "© 2025 Alder Health Craft".
- Links "Privacy Policy" and "Terms of Service" — both href="#" (dead placeholders).
- Columns: "WHAT WE OFFER" ("How it Works", "Services", "Patient Testimonials"); "GET IN TOUCH" ("Contact Us", "Patient Portal"); "CONNECT WITH US" ("Instagram" https://alderhealthcraft.example "LinkedIn" https://alderhealthcraft.example).
- Giant wordmark "Alder Health Craft" at the bottom of the page.

## How It Works (how-it-works.html)

- Title: "Alder Health Craft | How it works"; H1 "How Alder Health Craft works" — "Alder Health Craft partners with your doctor to offer virtual, in-network coaching and therapy, so you can bui..." (truncated exactly as observed).
- Sections: "How We Pair With You" (steps 01–03 as on the homepage), "Learn How Alder Health Craft Works" (Vimeo video panel — see below), "What We Help With" (list as on the homepage), "Alder Health Craft pairs with your doctor to support your mental health", "Frequently Asked Questions" (8 questions, answers collapsed — show the two recorded cost questions with their truncated answers and an honest note for the rest), "Still have questions?" — "Contact us", CTA "Set yourself up for more good days."
- Links: "BOOK AN APPOINTMENT" (https://alderhealthcraft.example), "BOOK A CONSULTATION" (https://alderhealthcraft.example), "GET STARTED" → not-found.html.
- Video panel (NOT a video element): heading "Learn How Alder Health Craft Works" — "Watch our introductory video to learn more about how Alder Health Craft works, and what next steps you can tak..." (truncated). Labelled panel for the Vimeo iframe titled "Intro Video_3_fav", video title "Learn How Alder Health Craft Works", owner "Maria Cerra", with a "Play" button and the observed controls listed as labels: "Play", "Progress Bar" (0), "Mute", "Volume" (100), "Settings", "Speed", "Picture-in-Picture", "Fullscreen", "Watch on Vimeo", plus "Like", "Add to Watch Later", "Share", "Embed". The video did not play on load (progress 0); autoplay not recorded; duration not recorded. Clicking Play shows an honest note that playback was not observed.

## Services (services.html)

- Title: "Alder Health Craft | Services"; H1 "A connected approach to mental health care".
- Three cards: "Care Programs" — "Alder Health Craft's Care Programs offer structured, evidence-based support to help you identify your emotional triggers and develop durable coping skills..."; "1:1 Coaching or Therapy"; "Medication Management (if appropriate)".
- Timeline: "What two months with Alder Health Craft could look like" (month cards "MONTH 01"–"MONTH 04" with week labels; detail text not recorded — show the labels with an honest note).
- Section: "Virtual care from a real human, when and where you need it" — "Connect 1:1 with a Master's-level clinician", "Share your preferences", "Receive structured guidance through a Care Program", "Get medication consultation and monitoring, if you need it", "Chat with us outside of sessions", "Measure your progress".
- Same FAQ and CTA as /how-it-works. No prices on this page (no "$" was found in text search).

## Provider highlights (provider-highlights.html)

- Title: "Provider highlights" (no "Alder Health Craft" prefix); heading H2 "Meet Our Providers" — there is NO H1 on this page; text: "Get to know a few of Alder Health Craft's providers—each with their own specialties and approach, all here to support you."
- Providers: "Julia Williams, LPC" — "MARRIAGE & FAMILY"; "Estefania Gil Fasola, MFT-I" — "BILINGUAL (SPANISH)"; "Jessica Melford, LMSW" — "TRAUMA INFORMED CARE"; "Amy Towry, LMSW" — "WOMEN'S HEALTH"; "Tessa Grooms, LMSW" — "ADDICTION", "CANCER SUPPORT", "WOMEN'S HEALTH", "LGBTQ+", "MARRIAGE & FAMILY"; "Tejal Patel, MSW" — "LIFE TRANSITIONS"; "Nichole Maxwell, LCPC" — "WOMEN'S HEALTH"; "Dana Middleton, LMFT" — "TRAUMA INFORMED CARE"; "Chenitta Hall, LMSW" — "CANCER SUPPORT"; plus carousel members "Kimberly Gabriela Céspedes Torres, MSW, LGSW" and "Fredrica Hendrix, PH.D, CLINICAL PSYCHOLOGIST".
- Quotes: "Alder Health Craft works hard to provide accessible, affordable and excellent mental health care..." and "Collaborative care allows us to treat the whole person—not just their symptoms..." — "HEAR FROM OUR PSYCHIATRIST", link "MEET DR. HADLEY" (detail page not opened → not-observed.html).
- Carousel "Meet More of the Team" ("1 of 4"–"4 of 4", "next slide" button; autoplay not recorded).

## Partner With Us (partner-with-us.html)

- Title: "Alder Health Craft | Partner With Us"; H1 "Bring Alder Health Craft to your patients." — "Alder Health Craft makes it easy for you to support your patients' mental health with our virtual, evi..." (truncated).
- Four columns: "Fast for Patients" — "Referring is easy—simply fax to our central number, and we'll begin patient outreach. Appointments are available within 24 hours."; "Covered by insurance" — "No surprises - Alder Health Craft services are covered under your existing payer contracts through Collaborative Care codes. All billing is done through your practice—no need to set up anything new."; "Easy for You" — "Receive real time updates on patient progress and outcomes through our Collaborative Care model."; "Evidence-Based Care" — "Measurement-based care overseen by double board-certified psychiatrists under the Collaborative Care model."
- "Alder Health Craft is currently serving providers at" — the only logo seen: "WHASN" (Women's Health Associates of Southern Nevada); other provider logos not recorded.
- Sections: "Proven Care. Powerful Results.", "HOW IT WORKS" (steps "Send a referral" / "We reach out to patients" / "Patients get care"), "Alder Health Craft works with a range of practices" — "Alder Health Craft PARTNER TYPES": "Primary care", "OB/GYN", "Specialty care", "Behavioral health".
- Form: textbox "Name" [required], textbox "Email" [required], textbox "Company" [required], textbox "What brings you to Alder Health Craft?" [required]. The button reads "SCHEDULE A CALL" in the screenshot while the form list records "Submit" — the exact label was not recorded with certainty; the replica shows "SCHEDULE A CALL" and discloses both in the diff report. The form was never filled in.
- Sticky bottom bar: "Interested in partnering with Alder Health Craft?" + "SCHEDULE A CALL".

## Patient Testimonials (patient-testimonials.html)

- Title: "Alder Health Craft | Patient Testimonials"; H1 "You deserve to feel better. We'll help you get there." — "Alder Health Craft's virtual, evidence-based mental health coaching and therapy flexes to meet your needs, so you can get the the right level of support at each step in your journey." (sic — keep the double "the the" exactly).
- Heading: "What Alder Health Craft treatment looks like for real patients" with tabs "Nicole Grief", "Jennelle Perimenopause", "Andres Depression", "Mandi Postpartum", "Nathan Anxiety".
- Nicole panel: "13 million" — "An estimated 13 million people experience grief annually in the United States."; flow "CHALLENGING LIFE EVENT → PAIRED WITH A COACH → DEPRESSION CARE TRACK".
- Full patient story text was not recorded (truncated) — other tabs show an honest note, not invented stories.
- Link: "BOOK AN APPOINTMENT" (https://alderhealthcraft.example).

## Contact Us (contact-us.html)

- Title: "Alder Health Craft | Contact"; H1 "Get in Touch".
- Three columns: "New or existing patient?" — "Our team would love to hear from you. Just tell us how we can help."; "Career opportunities" — "Join the team that is reimagining mental and behavioral health care for people of all ages."; "Partnership inquiries" — "Reach out for marketing opportunities or partnerships."
- Crisis line: "If you are in crisis, please call 911 or go to your nearest emergency room."
- NO form on this page; three mailto buttons only: "CONTACT SUPPORT" (mailto:hello@alderhealthcraft.example), "CONTACT CAREERS" (mailto:hello@alderhealthcraft.example), "CONTACT PARTNERSHIPS" (mailto:hello@alderhealthcraft.example).
- No phone number or postal address was seen.

## 404 page (not-found.html)

- Title: "Not Found"; heading "Page Not Found" — "The page you are looking for doesn't exist or has been moved" — button "GO HOME", pale yellow background with a sunburst mark. (The real /providers and /book-an-appointment both return this page.)

## Unobserved pages (not-observed.html)

- An honest placeholder page for pages that were not observed or sit behind sign-in: individual provider detail pages, the Patient Portal sign-in (observed only from outside: H1 "Sign-in", textbox "Email" placeholder "name@example.com", buttons "Log In" and "Sign in with passkey", note "Protected by reCAPTCHA — Privacy Policy · Terms of Service"), and any Pricing / About / Blog page (none found in nav or footer).

## Money — record exactly

- No pricing page, no plan, no tier, no price list anywhere. The only money figure on the site is on the homepage: "$0-$50" — "Most patients pay between $0-$50 per session depending on their plan's copay." (copay per session, NOT a plan price).
- FAQ wording (answers collapsed / not recorded in full): "How much does Alder Health Craft cost?" — "The cost of each Alder Health Craft session will be determined by your health insurance plan. Our team will co..." (truncated); "Do I pay Alder Health Craft for sessions?" — "No, billing is handled by your primary care practice on behalf of Alder Health Craft. If you have any question..." (truncated).

## §8A — Individual movements

Ringkasan §8A: Total: 24 gerakan. Terverifikasi (V): 6 gerakan. Belum teramati (B): 10 gerakan/elemen. Tidak ada di situs (X): 8 elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| V1 | Preloader "More Good Days Ahead..." tampil | Load pertama dan reload | Latar penuh layar kuning pucat, satu baris teks serif hitam di tengah; tanpa logo, tanpa persentase, tanpa spinner | tidak tercatat | V |
| V2 | Preloader hilang setelah gambar ter-decode | Gambar selesai ter-decode | Di load pertama preloader masih terlihat setelah menunggu 10 detik (0 dari 12 gambar ter-decode, 8 pending); hilang belakangan setelah gambar ter-decode (7 ter-decode, 0 pending) | tidak tercatat | V |
| V3 | Strip foto hero bergerak ke kiri sendiri | Load halaman / waktu berlalu | Strip horizontal foto (keluarga, pasangan, individu) bergerak ke kiri sendiri; urutan foto berbeda antar screenshot berurutan | tidak tercatat | V |
| V4 | Marquee logo asuransi scroll | Load halaman / waktu berlalu | Baris logo asuransi ("Medicare", "Cigna", "United Healthcare", "UMR", "Aetna", "Anthem", "Sierra Health and Life", "Optum") tampak sebagai marquee yang scroll | tidak tercatat | V |
| V5 | Carousel "Meet More of the Team" di Providers | Klik tombol "next slide" | Grup carousel berganti, "1 of 4" sampai "4 of 4" | tidak tercatat | V |
| V6 | Tab Testimonials mengganti panel | Klik tab ("Nicole Grief", "Jennelle Perimenopause", "Andres Depression", "Mandi Postpartum", "Nathan Anxiety") | Panel pasien berganti; tab, tidak bergerak otomatis sesuai pengamatan | tidak tercatat | V |
| B1 | Tab "What we help with" mengganti panel | Klik tab ("Everyday Habits", "Mental Health", "Referrals and Specialist Care", "And more") | Panel bantuan berganti; perilaku ganti panel tidak diuji secara detail | tidak tercatat | B |
| B2 | FAQ /how-it-works (8 pertanyaan) mengembang | Klik pertanyaan | Jawaban tampil; jawaban collapsed dan tidak dibuka saat observasi | tidak tercatat | B |
| B3 | Tombol Play video Vimeo di /how-it-works | Klik "Play" | Video "Learn How Alder Health Craft Works" diputar; video tidak diputar saat observasi (progress 0) | tidak tercatat | B |
| B4 | Submit form newsletter footer | Submit form | Form terkirim; form tidak diisi atau disubmit saat observasi | tidak tercatat | B |
| B5 | Submit form /partner-with-us | Submit form | Form terkirim; form tidak diisi atau disubmit saat observasi | tidak tercatat | B |
| B6 | Klik tombol hero "LEARN MORE" / "BOOK NOW" | Klik tombol | Tujuan tombol terbuka; tujuan tidak tercatat (tidak muncul sebagai link di daftar DOM yang terbaca) | tidak tercatat | B |
| B7 | Klik link "CHECK YOUR ELIGIBILITY" / "BOOK A CONSULTATION" / "BOOK AN APPOINTMENT" | Klik link | Tujuan eksternal terbuka; alur di balik link eksternal tidak dibuka saat observasi | tidak tercatat | B |
| B8 | Autoplay carousel "Meet More of the Team" | Waktu berlalu | Carousel berganti sendiri; autoplay tidak tercatat | tidak tercatat | B |
| B9 | Scroll-reveal section / hover state (nav, tombol, kartu) | Scroll / hover | Section muncul saat scroll; efek hover; tidak diukur | 300–500ms (transition .3s cubic-bezier(.215,.61,.355,1) dominan; .5s cubic-bezier(.86,0,.07,1) untuk background/box-shadow/opacity di CSS) | B |
| B10 | Sign-in Patient Portal ("Log In" / "Sign in with passkey") | Klik / submit sign-in | Masuk ke akun; tidak sign-in saat observasi | tidak tercatat | B |
| X1 | Cookie banner / consent | — | Tidak ada cookie banner yang terlihat di halaman mana pun yang dikunjungi; pencarian "cookie" di homepage kosong | tidak tercatat | X |
| X2 | Pop-up / modal | — | Tidak ada pop-up atau modal yang terlihat di halaman mana pun yang dikunjungi | tidak tercatat | X |
| X3 | Elemen video di homepage / halaman lain | — | Tidak ada video yang terlihat di homepage atau halaman lain; satu-satunya video ada di /how-it-works (iframe Vimeo) | tidak tercatat | X |
| X4 | Autoplay video | — | Video tidak diputar saat load (progress 0); autoplay tidak tercatat, tidak ada autoplay yang teramati | tidak tercatat | X |
| X5 | Halaman Pricing mandiri | — | Tidak ada halaman pricing, plan, tier, atau daftar harga yang terlihat di mana pun | tidak tercatat | X |
| X6 | Halaman About / Blog | — | Tidak ada halaman/link "About" atau "Blog" di nav atau footer | tidak tercatat | X |
| X7 | Spinner / persentase / logo di preloader | — | Preloader hanya satu baris teks; tanpa logo, tanpa persentase, tanpa spinner | tidak tercatat | X |
| X8 | Form di /contact-us | — | Tidak ada form di /contact-us; hanya 3 tombol mailto | tidak tercatat | X |

Note on §8A: V = terverifikasi, B = belum teramati, X = tidak ada di situs. All durations are "tidak tercatat" except B9 (300–500ms, from transition .3s/.5s in the site CSS — see INSPEKSI TERMINAL section below). The §8A table above is IDENTICAL row-by-row to the one in the specification (not translated).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://alderhealthcraft.example — dicek terminal 27 Nov 2026, homepage 80.191 byte, CSS 1 file, total 303.464 karakter (daylight-health-stage.webflow.shared.3cc7dc265.min.css 303.475 byte; hanya 1 href CSS di homepage — tidak ada file CSS halaman terpisah yang tertaut).
- Font: Arizona Flare (serif display), Styreneb Web, DM Sans, Grenette Pro, Montserrat, Varela Round. File woff2: ABCArizonaFlare-Light-Trial.woff2, abc-arizona-flare.woff2, StyreneB-Regular-Web.woff2, StyreneB-RegularItalic-Web.woff2 — via @font-face di CSS (font-display: swap).
- Warna token: #fff, #fffbf0cc (krem), #1b1b1b (teks gelap), #fffbbc (kuning pucat preloader), #000. Tidak ada token --ds-* / --v0-* (situs Webflow).
- Prompt box / elemen utama: tidak ada prompt box (situs kesehatan; elemen utama adalah preloader + form newsletter). Preloader: `<div class="preloader">` — fixed inset 0, z-index 60, background #fffbbc, berisi video autoplay loop (loader-test-transcode.mp4) + teks "More Good Days Ahead..." (class dark-loader-hed). H1: `<h1 class="heading-23 mobile-text-align-center">`, font-size 3.2rem (51.2px). Tidak ada inline style transition di HTML mentah.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Transisi umum / hover (color, background-color, border-color) | 300ms | cubic-bezier(.215, .61, .355, 1) | transition: color .3s / background-color .3s cubic-bezier(.215,.61,.355,1) di CSS Webflow (easing tersering, 14x) |
  | Transisi background / box-shadow / opacity | 500ms | cubic-bezier(.86, 0, .07, 1) | transition: background-color .5s / box-shadow .5s / opacity .5s cubic-bezier(.86,0,.07,1) di CSS Webflow |
  | Transisi color / opacity (varian) | 400ms | cubic-bezier(.445, .05, .55, .95) | transition: color .4s / opacity .4s cubic-bezier(.445,.05,.55,.95) di CSS Webflow |
  | Transisi height (menu navbar) | 500ms | tidak tertulis di CSS | transition: height .5s di CSS Webflow |
  | Transisi all (satu elemen) | 700ms | tidak tertulis di CSS | transition: all .7s di CSS Webflow |
  | Transisi cepat (background-color, color) | 100ms | tidak tertulis di CSS | transition: background-color .1s, color .1s di CSS Webflow |
  | Spin (elemen 40px di CSS; tidak teramati sebagai loader di browser) | 0.8s linear infinite | linear | animation: .8s linear infinite spin di CSS Webflow |
  | Preloader "More Good Days Ahead..." | tidak tercatat | tidak tercatat | preloader adalah video autoplay loop + teks (bukan animasi CSS); hilangnya mengikuti selesainya decode gambar, bukan durasi tetap |
  | Strip foto hero / marquee logo asuransi | tidak tercatat | tidak tercatat | tidak ada keyframes marquee di CSS; digerakkan JS |
  | Carousel "Meet More of the Team" | tidak tercatat | tidak tercatat | durasi slide diatur JS, bukan CSS |
  | Scroll-reveal section | tidak tercatat | tidak tercatat | digerakkan JS, tidak ada durasi di CSS |
  | Default transition | tidak tercatat | tidak tercatat | tidak ada --default-transition-duration di CSS |
  Easing tersering di CSS: linear (51x), cubic-bezier(.215,.61,.355,1) (14x), cubic-bezier(.86,0,.07,1) (5x), cubic-bezier(.445,.05,.55,.95) (2x), cubic-bezier(.645,.045,.355,1) (2x). Keyframes di CSS: hanya spin.
- Layout & mobile: container max-width 1600px (nilai paling sering di CSS); H1 .heading-23 font-size 3.2rem; breakpoint Webflow max-width 991px / 767px / 479px; radius tersering 16px (36x), 24px (31x), 100px (26x), 8px (21x); grid kolom tidak tercatat (class grid Webflow tidak dibedah).
- Yang BELUM TERAMATI: durasi preloader (bukan animasi CSS — video loop + decode gambar), strip foto hero, marquee asuransi, carousel, dan scroll-reveal tidak ada di CSS (digerakkan JS); tidak ada nilai default-transition-duration; tidak ada inline style transition di HTML mentah; hanya 1 file CSS yang tertaut di homepage.
