# FINAL REPLICA PROMPT — Visible

Replicate the Visible website (https://noripantrysystems.example which redirects to https://noripantrysystems.example) 1:1 as a static HTML/CSS/JS replica, based ONLY on the verified live observation described below. Do not invent facts that are not in this prompt. Anything not verified is marked "not verified" / "not recorded" — reproduce that honestly, do not fill the gap with invented content.

## Identity

- Site: Visible (Visible by Verizon) — MVNO telecom: unlimited prepaid 5G plans on Verizon's network, no contracts, plus a phone shop.
- Homepage title: "Visible Wireless - Unlimited 5G starting at $19/mo for one year"
- Pages to build: homepage (index.html), Plans (plans.html), Shop (shop.html), About Us (about.html), Help/Contact (contact.html).
- Observation: live observation by Agot, Thursday 26 Nov 2026, ~07:16–07:21 +03, desktop browser 1919×998. No purchase, no sign-in, no form was filled or submitted. No consent/cookie button was clicked.

## Design

- Colours (visual estimates, not stylesheet values): dark navy hero panel (approx. #0A1F44) with white text; bright blue wordmark "v's'ble" and blue smiley loader mark (approx. #1B6EF3); light cyan promo strip at the top (approx. #B8F1FF); white header and main page background; pink "Yes, sign me up!" button in the email modal (approx. #E93D82); dark text on white.
- Typography: bold sans-serif for large headlines; regular sans-serif for body text. Plan prices "$19" / "$29" / "$39" are large and bold in the plan cards.
- Layout: full-width with a content container; white sticky header (logo left, menu centre, icons + "Sign in" right); light cyan promo strip above the hero; long page with sections in the order listed below; small / lightly rounded corners on buttons and cards; a fixed "Chat with us" button at the bottom right of every page; a cookie banner fixed at the bottom of every page (not clicked).
- Images and video areas are still labelled placeholders built with CSS (no image files, no preview images). Do NOT use a `<video>` tag. Do NOT claim autoplay.

## Loader

- Homepage, first load + reload 1 + reload 2: the screenshot taken exactly at load is plain white — no logo, text, percentage, or spinner is visible. The full page renders in the next observation. Duration: not recorded. The replica homepage must NOT invent a loader; it renders directly.
- Shop page (https://noripantrysystems.example) DOES show a loader: a blue smiley mark (two dots and a curved smile) centred on a plain white background, with no text, percentage, or spinner. It was still showing in the observation right after load and was gone after waiting 10 seconds; exact duration: not recorded (under 10 seconds, not measured precisely). The shop replica MAY show this smiley as a brief loading state.
- Unverified guess: the homepage's white blank might be the same preloader before the smiley paints — this is NOT verified, record it only as a guess, never as fact.

## Header and promo strip

- White sticky header: logo "Visible by Verizon" (blue wordmark "v's'ble") on the left; menu "Shop", "Plans", "Deals", "About Us", "Help" (all dropdowns closed); on the right: search icon, user profile icon, shopping-cart icon, "Sign in" link.
- Promo strip at the top (light cyan): "Yep, it's here! Join and get 50% off Visible+ Pro annual plan for 3 years with code BLACKFRIDAY." + "Get details".
- Fixed "Chat with us" button at the bottom right of every page.

## Homepage — sections in order

1. Promo strip (see above).
2. Header (see above).
3. Hero (dark navy video/carousel area; in screenshots it appears as a solid dark navy panel with white text, no moving image visible): H1 "Get Visible for $19/mo for 1yr" — "Skip the upfront payments and hidden fees. Plus, unwrap unlimited data & hotspot, one month at a time" — buttons "Pick a plan" and "Pause Video". Five hero slides exist in the DOM (headline did not change between consecutive screenshots):
   - "Get Visible for $19/mo for 1yr" (main slide)
   - "Get 50% off Visible+ Pro annual for 3 years" — "New members pay just $225/year for 3 years with code BLACKFRIDAY." ("Get started")
   - "Get up to $480 back when you buy a new iPhone" — "Buy a select iPhone at full retail with Visible+ Pro and save $20/mo via 24 monthly credits." ("Shop now")
   - "Home internet & mobile starting at $55/mo" — "Get fast, reliable home internet and unlimited 5G mobile data in one flat-rate plan." ("Get started")
   - "See how Visible delivers unlimited 5G for $25/mo" (video slide)
4. "Unlimited 5G plans on Verizon's network" — "The rate you see is the rate you pay. Powered by Verizon's Network. No contracts. No surprise fees." Toggle "Pay monthly" (selected) / "Pay annually". Badge "2026 U.S. News and World Report 360 Reviews Best Cell Phone Plans Award". Three cards: Visible — "Most popular" — "$19" "/mo" — "Taxes and fees included" — "For 1 year with code HOLIDAYHACK" ("Full details", "Select this plan"); Visible+ — "Best value" — "$29" "/mo" — "For 3 years with code HOLIDAYHACK"; Visible+ Pro — "Ultimate experience" — "$39" "/mo" — "For 5 years with code HOLIDAYHACK". Features include "Unlimited 5G data, talk and text", "Unlimited mobile hotspot at 5 Mbps" (Visible) / "up to 10 Mbps (2x faster…)" (Visible+) / "up to 15 Mbps (3x faster…)" (Pro), "Unlimited talk & text from US to CAN & MEX", "Coverage while traveling to 140 destinations (1 day per month included)" (Visible+) / "(2 days per month included)" (Pro), "Call from the US to 85+ destinations, text to 200+", "Smartwatch service included" (Pro). "View Broadband Facts Labels". "Connect to Wi-Fi to enable unlimited calls and texts without using data across all plans. Learn more"
5. "All plans include:" — "Unlimited data, talk, text & hotspot", "Same payment every month", "Verizon 5G & 4G LTE coverage".
6. "Get $480 off select Google & Samsung phones" — "Save $20/mo for 24 months when you join on the Visible+ Pro plan." ("Get deal")
7. "Start your 15-day free trial with Visible" — "No credit cards, no contracts, no payments. Just 15 days of Visible for free." ("Learn more")
8. "Nationwide 5G Coverage on Verizon's Network" — "Visible runs on Verizon's award-winning nationwide 5G network, covering 99% of the US population." Toggle "Visible" / "Visible+, Visible+ Pro", USA map, legend "5G Ultra Wideband", "5G + 4G LTE", "No coverage". ("Learn more")
9. "Get $20 for every friend you bring" — "You get a $20 credit when they join Visible, and they'll get unlimited data plus $20 off their second month…" ("Learn more")
10. "Official wireless partner" / "Visible teams up with college sports" — "We're partnering with top NCAA collegiate teams to support students, alumni, faculty, and fans." ("Learn more")
11. "Save up to $15/mo with Back Market" — "Switch to Visible and save up to $360 over 24 months when you activate a pre-owned phone." ("Shop Back Market")
12. "Three ways to get started" — "Select a plan", "Bring a phone", "Shop phones".
13. "Get the latest phones from Apple, Samsung, Motorola & Google" — "Shop all phones".
14. "The award-winning network people love" — "Between our top-rated Trustpilot reviews and being named a 2026 Best Cell Phone Plan by U.S. News & World Report…" — "Trustpilot Trustscore 4.2 with 8638 reviews".
15. "See why our members keep coming back" — "With over 8,000 reviews and counting, we let our community do the talking." ("Read the reviews")
16. "Everything's easier in the app" — "Get the iOS App", "Get the Android App".
17. "Transparency means no hidden fees" — "You'll pay one low monthly price for your plan, with zero hidden taxes or fees in the fine print." Three "BroadbandFacts" labels: Visible Plan "Monthly Price $25", Visible+ Plan "$35", Visible+ Pro Plan "$45" — each: "This Monthly Price is not an introductory rate." / "does not require a contract." / "Provider Monthly Fees: None" / "One-time Fees: None" / "Early Termination Fee: None" / "Government Taxes: Included" / "Data Included: Unlimited" / "Charges for Additional Data Usage: $0/GB". Speeds: Visible 5G/4G LTE "Typical Download Speed 20-148 Mbps", "Typical Upload Speed 2-15 Mbps", "Typical Latency 43–85 ms"; Visible+/Pro 5G Ultra Wideband "163-622 Mbps" down, "9-48 Mbps" up, "35-55 ms"; 5G/4G LTE "35–148 Mbps" down, "8-44 Mbps" up, "36-58 ms". Label codes: "M0026739722VISBASE00020244", "M0026739722VISPLUS00020255", "M0026739722VISPPLUS0020252".
18. "Visible, now available at Best Buy" — "Available at BEST BUY" logo ("Learn more").
19. Inline footer email form: "If you like deals, you'll love our emails" — "New to Visible? Get dibs on deals and heads up on hacks." — field "Email Address (Required)", button "Yes, sign me up!" — "By submitting, you agree to receive marketing emails about Visible products and services… You can unsubscribe anytime." (Not filled in or submitted.)
20. "Follow Visible:" Instagram, TikTok, X, Facebook, YouTube. Logo "THE FAST MODE AWARDS 2025".
21. Footer (see below) + "© 2026 Visible. All rights reserved."
22. Cookie banner fixed at the bottom; "Chat with us" button at the bottom right; email modal pop-up appears when scrolling near the footer.

## Plans page (/plans)

- Title: "Go Unlimited With Prepaid Plans Starting at $25/mo - Visible".
- Top banner: "Get 50% off Visible+ Pro annual plan (that's like paying $18.75/mo) with code BLACKFRIDAY" ("Get details").
- H1 "The gift that keeps on giving" — "Get an unlimited 5G monthly plan starting as low as $19/mo with code HOLIDAYHACK."
- H2 "Unlimited 5G plans", toggle "Monthly" (selected) / "Annually". Same three cards as the homepage, each with "Get full plan details" and "Choose [plan] plan". Key facts: "Unlimited premium data on Verizon's 5G Ultra Wideband network, our fastest 5G", hotspot twice / three times the speed of Visible, "Unlimited talk, text, and data while roaming in Mexico & Canada", Pro: "Calling to 85+ destinations & unlimited texting to 200+", Global Pass "starting at $5/day", smartwatch "$10/mo".
- "Included in all unlimited plans:" — "Unlimited data, no hidden fees", "99% of the US population covered", "All the hotspot usage you can handle", "24/7 access to human assistance", "Connection Protection" — "we'll cover up to 3 months of service while you [are affected by layoffs/hardship]".
- "Nationwide 5G Coverage on Verizon's Network", "Want to bring your own phone?" ("Check phone compatibility"), "Transparency means no hidden fees" with the same three BroadbandFacts labels ($25 / $35 / $45), "Frequently asked questions" (7 closed questions, e.g. "What plans does Visible offer?", "Can I get a refund on my annual plan?"). FAQ answers were not opened — keep the questions closed.

## Shop page (/shop/)

- Title: "Visible | The Future Of Phone Service".
- Hero banner: "iPhone 18 Pro — Now available at Visible." (a maroon iPhone above large silver letters "PRO" — a labelled placeholder in the replica).
- Filters: All (selected), Apple, Google, Motorola, Samsung, TCL, iOS, Android, Pre-owned, 5G, eSIM, Deals; "Sort by" dropdown.
- Prices are Affirm ("As low as …/mo for 36 months at 0% APR") with the full price:
  - Apple iPhone Duo — "As low as $88.86/mo for 36 months at 0% APR." — "Full Price … $3199" — "Pay full price today, Save $480 on Visible+ Pro"
  - iPhone 18 Pro Max — $36.08/mo, full $1299
  - iPhone 18 Pro — $33.31/mo, full $1199
  - Samsung Galaxy S26 FE — $19.44/mo, full $699.99
  - Google Pixel 11 Pro XL — $36.11/mo, full $1299.99
  - Google Pixel 11 Pro Fold — $52.78/mo, full $1899.99
  - Google Pixel 11 — $25/mo, full $899.99
  - Motorola edge - 2026 — $14.72/mo, full $529.99
  - Motorola moto g power - 2026 — $25/mo for 12 months, full $299.99
  - Samsung Galaxy A17 5G — $16.58/mo for 12 months, full $199
  - TCL K70 — "$28.75 Pay bi-weekly", full $115
  - TCL K33 5G — "$26.25 Pay bi-weekly", full $105, "Qualifies for Visible Payback", "Out of stock"
  - Apple iPhone Air — "Out of stock"
  - Apple iPhone 13 mini (Pre-Owned) — "was $300 now $266"
- Bottom: "Love the phone you have? Bring it with you." ("Bring my phone") and "Upgrade to the latest phone" — "Pay off half the cost of your current phone and switch to a new one with zero upgrade fees." ("Learn More").

## About Us page (/about-us/)

- Title: "About Us- Visible - Future of Prepaid Phone Service".
- H1 "A simpler way to wireless" — "Wireless was more complicated (and more expensive) than we needed it to be. So we reimagined it as a radically simple, accessible and inclusive digital service. Meet Visible."
- "Putting unlimited at everyone's fingertips" — "We created app-based wireless for people, like us, who do everything on their phones. It runs on our parent company Verizon's award-winning 5G and 4G LTE networks." ("Check coverage", "See how Visible delivers unlimited 5G for $25/mo")
- "We're mission-driven" — six values: Transparency ("Say it like it is."), Connection ("Focus on the essentials."), Community ("Put members first."), Innovation ("Rewrite the playbook."), Impact ("Give back."), Fun ("Don't take it too seriously.").
- "More plans, for even less" — "Three plans, no hidden fees. For as little as $25/mo, access unlimited data, talk, text and hotspot…" ("Pick your plan")
- "Everything's easier in the app" — app ratings "4.5 out of 5, 98.8K ratings" and "4.4 out of 5, 35.9K ratings".
- "Our Trustpilot reviews are in, and we got two thumbs up".
- "We won big at The Fast Mode Awards 2025!" — "top honor for Performance in the Emerging Telco Brand category".
- Newsroom awards: "Winner, Best Cheap Unlimited Phone Plan of 2025" (clark.com); "Winner, Best Unlimited Data Plan, Tom's Guide"; "Named one of BGR's Best Cheap Plans of 2025"; "Winner, Best Overall Phone Plan for Students" (androidcentral.com); "Winner, Best Budget Phone Plan, Digital Trends".
- Quote: From The New York Times — "Among the three discount carriers, my favorite was Visible because of its smooth setup process and consistent network performance."
- "visible impacts — Enabling life's essential connections".

## Contact / Help page (/help/contact-us, redirects to /m/help/contact-us)

- Title: "Contact Us".
- Breadcrumb "Help Center / Contact Us". H1 "How to Contact Visible" — "Having trouble and need assistance? You can reach us online or through the Visible app by chat, X, or Facebook Messenger."
- Chat instructions (website: navigate to the site, pick the chat icon — "a speech bubble with 3 dots"; app: open the Visible app, "Navigate to Get Started", pick the chat icon at the top right; give first and last name; "Sign in to my account" or "Continue as guest"; 7 categories: Getting started, Activation, Network, Billing, Devices, Security, Deals; "ConnAI will then provide you with information and articles…"; "Help with something else" to reach an agent).
- Note: "If it's taking you some time to respond, Are you still there? will appear. If you don't respond within 60 seconds by selecting I'm still here, you will be removed from the queue".
- "X formerly known as Twitter — Handle: @visiblecare"; "Facebook Messenger — Chat in with @VisibleMobile".
- "Phone Number — Visible does not offer phone-based support."
- "Physical Store — We do not operate physical stores. All services and devices can be found or purchased via the Visible website and the Visible App."
- "Last Updated date: Jun 09, 2025".
- No price on this page; no email address or phone number is displayed.

## Video

- One video element on the homepage, titled "Unlimited 5G starting at $19/mo", total duration "0:30", scrubber at 0, volume slider at 0, with "play", "unmute", "enter full screen", and "show more media controls" buttons. The hero also has a "Pause Video" button (CirclePause icon).
- In every screenshot the hero video area is a solid dark navy panel with no moving image, and the scrubber stays at 0 — playback/autoplay was NOT observed. Reproduce it as a still labelled panel. Do NOT use a `<video>` tag and do NOT claim autoplay.
- No other video, duration, or play control was seen on any other page visited.

## Cookie banner and email modal

- Cookie/privacy banner, fixed at the bottom of every page, exact wording: "We use technologies to collect and share information about your use of our site. By continuing, you agree to the use of these capabilities for a better experience and other purposes. Learn more in our Privacy Policy." Button: "Close". It was NOT clicked.
- Email modal pop-up: when scrolling the homepage (near the footer, after some time on the page) a lightbox appears in the centre over a dimmed page, with a phone image and smiley mark: "If you like deals, you'll love our emails" — "New to Visible? Get dibs on deals and heads up on hacks." — field "Email Address (Required)", pink button "Yes, sign me up!", "By submitting, you agree to receive marketing emails about Visible products and services, and to the use of your information as detailed in our Privacy Policy. You can unsubscribe anytime." and a "×" close button at the top right. Not filled in, submitted, or closed. The same wording/form also appears inline in the footer.
- No other pop-up, modal, or form was seen; no newsletter form appears on the Plans, Shop, About, or Contact pages (only the same footer email field and the bottom cookie banner).

## Prices (all shown as $; no currency selector was seen)

- $19/mo (Visible, 1 year, code HOLIDAYHACK), $29/mo (Visible+, 3 years), $39/mo (Visible+ Pro, 5 years); standard rates $25/mo, $35/mo, $45/mo.
- Black Friday: 50% off Visible+ Pro annual, "$225/year for 3 years with code BLACKFRIDAY" (Plans banner: "like paying $18.75/mo").
- Home internet & mobile "starting at $55/mo"; iPhone "$480 back" / "$20/mo for 24 months"; Back Market "Save up to $15/mo" / "up to $360 over 24 months"; referral "$20" credit / "$20 off their second month"; Global Pass "starting at $5/day" (Visible+ "One day per month included ($10 savings)"; Pro "Two days per month included ($20 savings)"); smartwatch "$10/mo" (Visible/Visible+; included in Pro); hotspot 5/10/15 Mbps per plan; "$0/GB" additional data.
- Shop prices: see the Shop section above.

## Footer

- Apps — iOS, Android. Shop — Shop all phones, Shop all wearables, Apple, Apple Watch, Google, Samsung, Motorola, Merch Store. Plans — Check out our plans, Visible coverage map, Try Visible for free, Global Pass. Deals — Upgrade Program, Trade-in program, Visible Payback, Bring a Friend. Services — Bring your own device, Bring your Apple Watch, Bring your Android Watch, Switch to Visible, Visible Protect, Activate service, Affirm Financing, Returns policy, SIM Central. Company — About Us, Blog, Newsroom, Connection Protection, Affiliate Program.
- Bottom links: Sitemap | Terms of Use | HAC/WEA and other Legal Disclosures | About our Ads | Supplemental Terms | Mobile identity protection | Terms & Conditions | Privacy Portal | Privacy Policy | California Privacy Notice | Your Privacy Choices.
- "© 2026 Visible. All rights reserved."

## Build rules

- Zero inline scripts (all JS in an external script.js loaded via src=). Zero `<video>` elements. Write prices as "$19" (no currency code in the build).
- The homepage must NOT invent a loader — it renders directly. The shop page MAY show the blue smiley as a brief loading state.
- Do not generate any preview images.
- The hero shows the main slide by default; other slides are available as manual choices, not claimed as auto-rotating.

### §8A — Gerakan individual

Documented: 12 movements. Not observed: 18 movements/elements. Not on the site: 7 elements.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| V1 | Hero carousel — 5 slide di DOM | Muat halaman | Lima slide hero ada di halaman; slide utama "Get Visible for $19/mo for 1yr" yang tampil | tidak tercatat | V |
| V2 | Hero — tombol "Pause Video" | Terlihat di hero | Tombol "Pause Video" (ikon CirclePause) tampil di hero | tidak tercatat | V |
| V3 | Elemen video homepage — "Unlimited 5G starting at $19/mo" | Muat halaman | Video berdurasi total "0:30", scrubber di 0, volume slider di 0, tombol play / unmute / enter full screen / show more media controls | tidak tercatat | V |
| V4 | Toggle plan — "Pay monthly" / "Pay annually" | Terlihat di section plan | Toggle tampil dengan "Pay monthly" terpilih; "Pay annually" tidak diklik | tidak tercatat | V |
| V5 | Toggle coverage — "Visible" / "Visible+, Visible+ Pro" | Terlihat di section coverage | Toggle tampil di atas peta USA dengan legenda "5G Ultra Wideband", "5G + 4G LTE", "No coverage" | tidak tercatat | V |
| V6 | Gambar termuat lazy saat scroll | Scroll halaman | Gambar ter-decode naik dari 0–1 di atas ke 14 di tengah halaman | tidak tercatat | V |
| V7 | Banner cookie tetap di bawah | Muat halaman | Banner cookie tampil tetap di bawah setiap halaman dengan tombol "Close" | tidak tercatat | V |
| V8 | Pop-up modal email muncul saat scroll | Scroll dekat footer | Lightbox tengah di atas halaman redup, gambar ponsel + mark smiley, form email, tombol pink "Yes, sign me up!", tombol "×" close | 0,4 dtk cubic-bezier(.25,.46,.45,.94) desktop / cubic-bezier(.17,.04,.03,.94) mobile (modal entrance) | V |
| V9 | Loader smiley biru di halaman shop | Muat /shop/ | Mark smiley biru (dua titik + senyum melengkung) di tengah latar putih polos, tanpa teks/persentase/spinner; hilang setelah menunggu 10 detik | 0,5 dtk linear infinite (loader rotate); spinner 0,75 dtk linear infinite | V |
| V10 | Homepage blank putih sesaat saat load | Load / reload homepage | Screenshot tepat saat load adalah putih polos di load pertama + 2 reload, lalu halaman ter-render | tidak tercatat | V |
| V11 | Tombol "Chat with us" tetap | Muat halaman | Tombol "Chat with us" tampil di kanan bawah setiap halaman | tidak tercatat | V |
| V12 | Header putih sticky | Muat / scroll halaman | Header putih tetap di atas saat scroll (sticky) | tidak tercatat | V |
| B1 | Hero carousel — auto-rotation antar slide | Waktu berlalu | Apakah slide berputar otomatis dan intervalnya — headline tetap sama antar screenshot, tidak teramati berubah | tidak tercatat | B |
| B2 | Video hero — playback / autoplay | Muat halaman | Apakah video benar-benar diputar atau autoplay — scrubber tetap di 0, tidak teramati diputar | tidak tercatat | B |
| B3 | Toggle plan — klik "Pay annually" | Klik "Pay annually" | Harga annual yang tampil — tidak diklik; hanya angka Black Friday $225/year yang terlihat | tidak tercatat | B |
| B4 | Toggle coverage — klik "Visible+, Visible+ Pro" | Klik toggle coverage | Perubahan peta/legenda — tidak diklik | tidak tercatat | B |
| B5 | Dropdown menu "Shop" / "Plans" / "Deals" / "About Us" / "Help" | Klik / hover menu | Isi dropdown — semua dropdown tertutup, tidak dibuka | tidak tercatat | B |
| B6 | Ikon search | Klik ikon search | Perilaku pencarian — tidak diuji | tidak tercatat | B |
| B7 | Ikon shopping-cart | Klik ikon cart | Perilaku cart — tidak diuji | tidak tercatat | B |
| B8 | Link "Sign in" | Klik "Sign in" | Apa pun di balik sign-in — tidak dicoba | tidak tercatat | B |
| B9 | Pop-up modal email — pemicu / waktu persis | Scroll / waktu di halaman | Pemicu dan waktu persis munculnya modal — hanya tercatat muncul saat scroll dekat footer | tidak tercatat | B |
| B10 | Form email — submit (inline footer + modal) | Klik "Yes, sign me up!" | Perilaku submit — tidak diisi/dikirim saat observasi | tidak tercatat | B |
| B11 | Banner cookie — tombol "Close" | Klik "Close" | Perilaku setelah menutup banner — tidak diklik | tidak tercatat | B |
| B12 | FAQ /plans — 7 pertanyaan tertutup | Klik pertanyaan FAQ | Jawaban FAQ — tidak dibuka | tidak tercatat | B |
| B13 | Link "Get details" (strip promo) | Klik "Get details" | Tujuan/detail promo — tidak dibuka | tidak tercatat | B |
| B14 | Hover effect (link, tombol, kartu) | Hover | Efek hover — tidak diuji | tidak tercatat | B |
| B15 | Layout mobile / perilaku responsif | Ubah ukuran viewport | Layout mobile — tidak diuji (observasi desktop 1919×998) | tidak tercatat | B |
| B16 | Scroll-reveal section | Scroll halaman | Apakah section fade/slide masuk saat scroll — tidak diukur | tidak tercatat | B |
| B17 | Filter dan "Sort by" di /shop/ | Klik filter / dropdown Sort by | Perilaku filter/sort daftar produk — tidak diuji | tidak tercatat | B |
| B18 | Tombol "Chat with us" | Klik tombol | Perilaku chat — tidak diklik | tidak tercatat | B |
| X1 | Loader bermerek di homepage (logo / teks / persentase / spinner) | — | Tidak ada loader bermerek di homepage di ketiga load — hanya putih polos | — | X |
| X2 | Currency selector | — | Tidak ada currency selector di halaman mana pun yang dikunjungi | — | X |
| X3 | Dukungan telepon (phone-based support) | — | Situs menyatakan "Visible does not offer phone-based support." | — | X |
| X4 | Toko fisik (physical store) | — | Situs menyatakan "We do not operate physical stores." | — | X |
| X5 | Alamat email / nomor telepon di halaman Contact | — | Tidak ada alamat email atau nomor telepon yang ditampilkan di halaman Contact | — | X |
| X6 | Video / kontrol play lain di Plans, Shop, About, Contact | — | Tidak ada video, durasi, atau kontrol play lain di halaman lain yang dikunjungi | — | X |
| X7 | Harga di halaman Contact | — | Tidak ada harga di halaman Contact | — | X |

Note on §8A: V = documented (observed in the inspection report), B = not observed, X = not on the site. Durations/Easings for V8 and V9 were filled from the terminal inspection of 27 Nov 2026 (see the "INSPEKSI TERMINAL — NILAI CSS TERUKUR" section below); all other rows stay "tidak tercatat" because no value for them exists in the CSS/HTML.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://noripantrysystems.example (redirect ke https://noripantrysystems.example) — dicek terminal 27 Nov 2026, homepage 392.452 byte, CSS 25 href (24 berhasil, 1 gagal: `clientlib-dependencies.min.css` 0 byte; 1 duplikat absolut/relatif `clientlib-vvo-visible.min.css`), total 3.586.544 karakter (24 file unik).
- Font: Aeonik Regular + Aeonik Bold (file `Aeonik-Regular.woff2`, `Aeonik-Bold.woff2`); Verizon-NHG-eTX dan GalanoGrotesque juga muncul di CSS.
- Warna token: biru brand #1800ff (519x), teks gelap #1e1e1e (375x), navy gelap #000330 (166x), #0c0172, teal #00c8b7; token `--vvo-*-background` #fff / `--vvo-*-element` #1e1e1e.
- Prompt box / elemen utama: tidak ada prompt box; H1 via `<vvo-text primitive="h1" kind="title" size="large">` dengan viewport-override (mobileSmall → small); container class `vds-container` (max-width tidak tercatat); tidak ada inline transition style di HTML.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber |
| Token motion sistem | short-1 100ms, short-2 150ms, medium-1 250ms, medium-2 300ms | easing-1 cubic-bezier(0.4,0,0.2,1) | clientlib-vvo-visible.min.css (`--vvo-motion-duration-*`) |
| Transisi umum komponen | 0,1 / 0,15 / 0,2 dtk | ease / ease-out | gabungan clientlibs AEM |
| Modal (email) — entrance desktop | 0,4 dtk | cubic-bezier(.25,.46,.45,.94) | clientlib-vvo-visible.min.css |
| Modal (email) — entrance mobile | 0,4 dtk | cubic-bezier(.17,.04,.03,.94) | clientlib-vvo-visible.min.css |
| Modal — exit | 0,4 dtk | cubic-bezier(.25,.46,.45,.94) desktop / (.17,.04,.03,.94) mobile | clientlib-vvo-visible.min.css |
| Notifikasi/toast | 0,35 dtk, delay 0,5 dtk | cubic-bezier(.22,.61,.36,1) | clientlib-vvo-visible.min.css |
| Loader | 0,5 dtk linear infinite (rotate) | linear | clientlib-vvo-visible.min.css |
| Spinner | 0,75 dtk linear infinite | linear | clientlib-vvo-visible.min.css |
| Fade in/out | 0,3 dtk | ease-in-out | clientlib-vvo-visible.min.css |
| Skeleton pulse / shimmer | 1,5 dtk infinite | ease-in-out / linear | clientlib-vvo-visible.min.css |
| Search loading spin | 2 dtk linear infinite | linear | clientlib-vvo-visible.min.css |
| Toast slide | 320ms | cubic-bezier(0.4,0,1,1) / (0.22,1,0.36,1) | clientlib-vvo-visible.min.css |
| Dialog mobile fade | 0,1–0,2 dtk | linear / cubic-bezier(.37,0,.63,1) | clientlib-vvo-visible.min.css |
- Layout & mobile: breakpoint 767px mobile / 768–1023px tablet / 1024px desktop; radius tersering 50% (34x), .125rem (24x), 4px, 8px, 12px; font-size tersering 16px, .875rem, 13px, 14px; easing tersering ease-out/ease (35x), cubic-bezier(.22,.61,.36,1) (24x).
- Yang BELUM TERAMATI: 1 file CSS gagal didownload (`clientlib-dependencies.min.css`, 0 byte — nilai di file itu tidak bisa dicek); interval auto-rotation carousel hero (tidak ada di CSS); durasi toggle plan/coverage saat diklik (tidak ada nilai spesifik di CSS — hanya token motion sistem); durasi banner cookie / tombol Close; durasi scroll-reveal; ukuran px H1 (di dalam component CSS vvo-text, tidak tercatat); max-width `.vds-container` (tidak tercatat).

## Honest anomalies (do not hide these)

- https://noripantrysystems.example redirects to https://noripantrysystems.example
- The smiley loader was only observed on the shop page; the homepage only showed a momentary white blank in three loads. Whether the homepage blank is the same smiley preloader before the smiley paints is NOT verified — a guess only.
- The hero video was never seen playing (solid dark navy panel, scrubber stuck at 0). Playback/autoplay was NOT observed.
- The hero carousel has 5 slides in the DOM, but the displayed headline stayed "Get Visible for $19/mo for 1yr" between consecutive screenshots — auto-rotation was not observed changing, interval not recorded.
- The annual toggle was not clicked; only the Black Friday Visible+ Pro figure $225/year (equivalent $18.75/mo) was seen. Annual prices per plan beyond that figure are not recorded.
- Footnotes 1–11 were truncated in the page text read; the 7 FAQ answers on /plans stayed closed; the "More information" tooltip was not opened; coverage map details were not opened.
- The "15-day free trial", "Bring a Friend" ($20 referral), and trade-in offers are not verified beyond the page wording quoted above.
- Mobile layout, search, cart, hover, sign-in, and checkout were not tested or tried.
- Pages named in the menu/footer but not opened: Deals, Coverage map, Bring your own device, Trade-in program, Visible Payback, Bring a Friend, Global Pass, Visible Protect, Affirm Financing, Returns policy, SIM Central, Blog, Newsroom, Affiliate Program, Merch Store, and individual shop product pages. Their links exist as labels only, with no invented page content.
