# SPESIFIKASI REPLIKA — RelayFlow West

- URL: https://relayflowwest.example
- JENIS SITUS: Situs produk SaaS — AI mobile app testing di perangkat nyata (agen AI)
- Tanggal observasi: 27 Nov 2026 (12:12–12:13 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: RelayFlow West
- URL: https://relayflowwest.example (tanpa redirect; final URL https://relayflowwest.example)
- Judul tab homepage: "AI mobile app testing on real devices | RelayFlow West"
- Bahasa: Inggris.
- Jenis: situs produk SaaS B2B — agen AI yang menguji aplikasi mobile seperti pengguna sungguhan.

## §2. PETA SITUS

- / (homepage).
- /pricing — ke-load. H1 "Cheaper than a bad release."
- /about — 404 (TANPA H1; label pink "LOOKING", "Not found", "The page you are looking for does not exist", tautan "Return home").
- /blog — ke-load. H1 "Notes on testing mobile apps." (28 artikel).
- /contact — 404, template identik dengan /about.
- /careers — ke-load. H1 "Come build the future of mobile."

## §3. PALET WARNA

- Hijau terang untuk panel "How it works" (perkiraan #1FA855).
- Hitam untuk tombol utama dan header pill "Book a demo".
- Latar putih; teks hitam/abu.
- Label pink "LOOKING" di halaman 404.
- Semua hex di atas adalah perkiraan visual, bukan nilai dari stylesheet.

## §4. TIPOGRAFI

- H1 besar tebal, rata kiri.
- Label bernomor kecil ("00 Problem", "01 Solution", "02 Core features") sebagai penanda section.
- Teks isi regular; kartu fitur dengan judul tebal.

## §5. LAYOUT UMUM

- Header sticky dengan latar translucent/blur.
- Hero dengan form email pill + strip logo 2 baris.
- Panel hijau pinned scroll-driven untuk "How it works".
- Testimoni berselang-seling dengan section fitur.
- Footer dengan 3 kolom tautan + wordmark raksasa terpotong di bawah.

## §6. URUTAN SECTION PER HALAMAN

Homepage (dari atas ke bawah):
1. Header sticky: logo "RelayFlow West" kiri; nav tengah "Product" (dropdown, collapsed), "Resources" (dropdown, collapsed), "Pricing", "Careers"; kanan pill "Log in". Di atas hanya "Log in" yang tampil; setelah scroll muncul pill hitam "Book a demo" di samping "Log in". Latar header translucent/blur di atas panel hijau.
2. Hero: H1 "Catch mobile bugs before your users do." TIDAK ADA paragraf pendukung — H1 langsung diikuti field "Your work email" (placeholder "Your work email") + tombol hitam "Book a demo" dalam satu form pill. Di bawahnya strip logo 2 baris, 16 logo: "oatcake", "quickbasket", "truewave", "cardamom", "Drillwise", "catapult labs", "Lens", "vertexa", "dashdot", "Betmate", "encore", "RISE UP", "savvi", "kelp", "Balance", "pathlog". Visual hero: video/gambar berlabel "RelayFlow West testing dashboard" — ponsel di atas meja menampilkan "Catch-up with James" dengan "Summary", "Key points", "Decisions" di layar ponsel; gerakan/konten di luar frame diam itu tidak terverifikasi.
3. "00 Problem" / "01 Solution": Problem — "Mobile teams either skip end-to-end testing or waste time maintaining tests that break as their app changes." Solution — "Agents that test apps like real users, across every flow that matters."
4. Panel hijau pinned "How it works" (scroll-driven): panel tetap pinned sementara langkahnya berganti saat scroll, dots progres di tepi kanan, teks crossfade antar langkah. Langkah: "01a Describe what matters" — "Explain the flow, behaviour, or outcome you care about, without writing code."; "01b Run it across real devices." — "Your app is tested the way a user would interact with it, across the devices that matter."; "01c Understand every failure" — "See what went wrong, why it failed, and all the context behind it."; "01d Fix it instantly" — "Go from failure to fix quickly, with a PR ready to merge."; "∞ Confidence in every release" — "As your app evolves, changes are validated in the background, problems are caught before production, and your app improves with every release." Visual dalam langkah: prompt chat "What is happening in the following images?", "Thinking…", "Oops, something's gone wrong…", "Thought for 2s", kartu "ROOT CAUSE" / "CRASH" / "HIGH CONFIDENCE" berbunyi "THE CLIENT CRASHED WHILE PARSING RESPONSE DUE TO UNEXPECTED OR MALFORMED JSON PAYLOAD FROM API.", "NEXT STEPS" / "WORKING..." / "ADD RESPONSE VALIDATION AND ERROR HANDLING, LOG RAW PAYLOADS, AND ENFORCE A CONSISTENT API SCHEMA.", label build "V1.05.111 (2750)" + alur "PR #3450" ("Opened", "Approved", "Merged").
5. Testimoni — Oatcake: "RelayFlow West gives us far more confidence in every mobile release. It recently caught a critical iOS issue early enough for us to recover quickly and avoid a much bigger incident." — "Theo Hartwell", "Product Engineer, Oatcake". Berlabel "AGENT".
6. "02 Core features" — H2 "Built for the complexity of mobile apps." Tiga kartu: "Works across text, visuals, and audio" — "Understands what's on screen, what's playing, and how your app responds in real-world scenarios."; "Tests that keep up with your app" — "As screens, flows, and UI details change, tests stay useful without constant rewrites."; "Complete visibility into every run" — "Surfaces the context your team needs to reproduce, debug, and fix issues faster."
7. "03 Debug faster" — "See exactly what happened in every run." Copy: "Go beyond pass or fail with the evidence you need to find bugs, understand them, and fix them faster". Kalimat "Each test is recorded at high FPS, so you can replay the exact sequence of interactions that led to" terpotong di page text. Delapan tombol/tab (hanya tampilan default "Video replay" yang terverifikasi): "Video replay", "Audio capture", "Interaction timeline", "System logs", "Network activity", "Root cause analysis", "Suggested fixes", "Issues". Visual default "Video replay" berisi teks dalam gambar: "TAP BUTTON", "WAIT FOR MODAL", "NO MODAL APPEARED, MEANING THE PAGE TITLE COULD NOT BE UPDATED", "SESSION REPLAY", "NETWORK ACTIVITY".
8. Testimoni — Quickbasket: "RelayFlow West gives us confidence in every release by validating the app on real iOS phones before it goes live. It has made our release process more predictable and reliable." — "Jonah Silvane", "Principal QA Engineer, Quickbasket". Berlabel "AGENT".
9. "04 Team" — H2 "Built by people who have worked on mobile systems, developer tools, and testing at scale. Our team comes from Orchard Devices, Watchtower Data, and London's leading startups." Tautan "Careers →". Foto lima orang selfie pantai.
10. Testimoni — Cardamom: "Testing should increase velocity, but teams spend more time fixing tests than shipping. RelayFlow West is the first tool I've found that genuinely changes this, making mobile end-to-end testing finally possible." — "Reid Dalton", "Founding Engineer, Cardamom". Berlabel "AGENT".
11. "05 Get started" — H2 "Start testing your app the way it's actually used." Copy terpotong: "See how RelayFlow West catches issues before they reach production and helps your team ship every release" (tidak dilengkapi). Field "Work email" + tombol "Book a demo".
- Harga dan statistik: TIDAK ADA di homepage.

Footer: tautan "Linkedup", "Chirp". Tiga kolom: Product — "DOCS", "INTEGRATIONS", "PRICING", "USE CASES", "COMPARE", "DEMO"; Company — "BLOG", "CAREERS", "STATUS", "TRUST"; Legal — "PRIVACY", "TERMS", "DPA", "COOKIES" (tombol, bukan tautan). Di bawahnya wordmark "RelayFlow West" sangat besar terpotong di tepi bawah halaman. TIDAK ADA baris copyright, alamat, email, atau nomor telepon.

/pricing: H1 "Cheaper than a bad release." Sub-copy "Fewer bugs in production and less time testing, whatever size your team is." Strip 16 logo yang sama. Dua paket: "STARTER" — "$260" "a month", H2 "Stop testing your app by hand.", fitur "200 test executions a month", "Up to 5 seats", "One test at a time per platform", "Simulators and emulators only", "CodeHub, CI and MCP integrations", "30 days of run history", "Docs and email support", + field "Work email" dan tombol "Get started"; "ENTERPRISE" — "Custom" "pricing", H2 "Confidence in every release.", fitur "Real devices" / "iOS and Android phones", "Sized to you" / "Executions and seats to fit", "Parallel runs" / "Many tests at once", "Unlimited history" / "Every video, log and trace", dan "Everything in starter, plus:" — "SMS codes, phone calls and voice input", "SSO, SOC 2 Type II and security review", "Shared Chatline channel with our engineers", "Priority support and an account manager", "Hands-on onboarding for your team", "Annual terms and invoicing", + tautan "Book a demo". Lalu H2 "Compare plans" dengan tabel "Starter and enterprise compared" (seksi USAGE, DEVICES, TESTING, INTEGRATIONS, SECURITY AND COMPLIANCE, SUPPORT AND CONTRACT; contoh baris: Test executions "200 a month" vs "Sized to your team", Parallel runs "Not included" vs "Included", Run history "30 days" vs "Unlimited", Seats "Up to 5" vs "Unlimited", Real iOS and Android devices "Not included" vs "Included"). Lalu H2 "How pricing works" dengan baris "Anything else, ask us on the call." dan 6 FAQ collapsed (tidak diklik, jawaban tidak terverifikasi): "What counts as an execution?", "What happens when starter reaches 200 executions?", "Can I add more to starter?", "How do I move from starter to enterprise?", "Do you charge per seat?", "Do I need separate plans for iOS and Android?" Lalu ketiga testimoni dan blok get-started yang sama seperti homepage.

/about dan /contact: 404 — TANPA H1. Teks: label pink "LOOKING" (dengan ilustrasi monitor), "Not found", "The page you are looking for does not exist", tautan "Return home". Header dan footer normal.

/blog: H1 "Notes on testing mobile apps." 28 artikel, terbaru dulu (daftar lengkap di §7). Artikel terbaru "Your agent can run the change. Can it answer the phone?" — Carys Kingsley, Co-founder & CEO, November 23, 2026 (ditandai "Latest"). Excerpt artikel terpotong di page text. Halaman diakhiri blok get-started yang sama. Tidak ada artikel individual yang dibuka.

/careers: H1 "Come build the future of mobile." Sub-copy "Join our small team in London building agents that can see, navigate, and operate mobile apps the way people do." Strip 16 logo yang sama. H2 "Open roles": "We don't have any roles open right now. You can still see everything on our job board." (tautan "our job board" tidak diklik). Lalu blok tim yang sama seperti homepage + tautan "Candidate hub →" (tidak diklik) + foto tim pantai.

## §7. PER SECTION

### /blog — 28 artikel (judul, penulis, tanggal)
1. "Your agent can run the change. Can it answer the phone?" — Carys Kingsley, Co-founder & CEO, November 23, 2026 (Latest)
2. "Why we started RelayFlow West" — Carys Kingsley, November 17, 2026
3. "Docs that listen" — Carys Kingsley, November 12, 2026
4. "Flaky tests should embarrass us" — Carys Kingsley, November 10, 2026
5. "QA isn't dying, it's changing shape" — Carys Kingsley, November 3, 2026
6. "RelayFlow West now summarises every build" — Carys Kingsley, October 27, 2026
7. "You can now ask RelayFlow West about your app" — Carys Kingsley, October 22, 2026
8. "Never twice... but maybe never" — Milo Ashworth, Founding Engineer, October 9, 2026
9. "Loops need verifiers" — Rowan Pike, Co-founder & CTO, October 5, 2026
10. "Our shiny videos are React components" — Milo Ashworth, October 2, 2026
11. "Now on Android: why we got iOS right first" — Carys Kingsley, September 30, 2026
12. "Is there a glass ceiling in agentic mobile development?" — Devi Underhill, Chief of Staff, September 22, 2026
13. "Why we don't trust the accessibility tree" — Carys Kingsley, September 16, 2026
14. "Docs that screenshot themselves" — Milo Ashworth, September 4, 2026
15. "How RelayFlow West works with your existing tests" — Carys Kingsley, September 3, 2026
16. "Why a coding agent isn't enough to test your app" — Carys Kingsley, August 31, 2026
17. "Best AI mobile testing platforms in 2026" — Carys Kingsley, August 13, 2026
18. "How to catch mobile bugs before they reach production" — Carys Kingsley, August 9, 2026
19. "Deciding what to do is the easy part" — Carys Kingsley, August 2, 2026
20. "The review moved to the device" — Carys Kingsley, July 15, 2026
21. "How to write a great test" — Carys Kingsley, June 19, 2026
22. "Sizing up your test suite" — Milo Ashworth, June 16, 2026
23. "Is moving fast more important than shipping quality code?" — Devi Underhill, May 28, 2026
24. "One month at RelayFlow West" — Devi Underhill, April 8, 2026
25. "Relay-who? RelayFlow West" — Devi Underhill, March 31, 2026
26. "Week one at RelayFlow West" — Milo Ashworth, March 30, 2026
27. "Finding the Tiny Mango" — Rowan Pike, November 12, 2025
28. "When tests start drawing the map" — Carys Kingsley, October 22, 2025

## §8. KOMPONEN & INTERAKSI

- Header sticky: pill "Book a demo" muncul setelah scroll; dropdown Product/Resources tidak dibuka.
- Panel "How it works": scroll-pinned; langkah berganti + crossfade + dots progres di tepi kanan.
- Tab "Debug faster": 8 tab; hanya "Video replay" (default) yang terverifikasi.
- FAQ pricing: 6 item collapsed, tidak diklik.
- Form email: "Work email" + "Book a demo" / "Get started" (tidak diisi).
- Hero visual berlabel video — gerakan tidak terverifikasi.
- Tidak ada loader, cookie banner, pop-up, modal, atau announcement bar.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header sticky + pill “Book a demo” muncul setelah scroll | Scroll | Header tetap di atas di setiap langkah scroll (latar translucent/blur di atas panel hijau); di atas hanya “Log in”, setelah scroll muncul pill hitam “Book a demo” | Tidak ditiming | Terverifikasi |
| 2 | Panel hijau “How it works” pinned scroll-driven | Scroll | Panel tetap pinned sementara langkahnya berganti (01a, 01b, 01c, 01d, lalu ∞) + teks crossfade | Tidak ditiming | Terverifikasi |
| 3 | Progress dots/lines di tepi kanan panel | Scroll | Garis/dots vertikal di tepi kanan berubah mengikuti langkah | Tidak ditiming | Terverifikasi |
| 4 | Hero video “RelayFlow West testing dashboard” | Load | Visual berlabel video; gerakan/playback TIDAK terverifikasi (hanya satu frame diam yang terlihat) | autoplay + loop + muted + playsInline — video hero (4 <source>: webm/mp4 desktop + mobile) | BELUM terverifikasi |
| 5 | Dropdown “Product” / “Resources” | Klik | TIDAK dibuka — isi tidak terverifikasi | 0.14 detik, ease-out — dropdown menu masuk (animation: menu-in .14s ease-out both, class .animate-menu-in; diterapkan saat menu terbuka) | BELUM terverifikasi |
| 6 | Tab “Debug faster” (8 tab, hanya “Video replay”) | Klik | 7 tab lain TIDAK diklik — isinya tidak terverifikasi | 0.15 detik — transisi default situs (--default-transition-duration:.15s) | BELUM terverifikasi |
| 7 | FAQ pricing (6 item collapsed) | Klik | Jawaban TIDAK dibuka — tidak terverifikasi | 0.15 detik — transisi default situs (--default-transition-duration:.15s) | BELUM terverifikasi |
| 8 | Form email “Book a demo” / “Get started” | Klik | Form TIDAK diisi — perilaku tidak terverifikasi | 0.15 detik — transisi default situs (--default-transition-duration:.15s) | BELUM terverifikasi |
| 9 | Loader / splash screen | Load | Tidak ada loader yang terlihat | 0.15 detik — transisi default situs (--default-transition-duration:.15s) | TIDAK ada |
| 10 | Cookie dialog / consent banner | Load | Tidak ada cookie banner | 0.15 detik — transisi default situs (--default-transition-duration:.15s) | TIDAK ada |
| 11 | Pop-up / modal | Load / Scroll | Tidak ada pop-up/modal | 0.15 detik — transisi default situs (--default-transition-duration:.15s) | TIDAK ada |
| 12 | Announcement bar | Load | Tidak ada announcement bar | 0.15 detik — transisi default situs (--default-transition-duration:.15s) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 5 gerakan. Tidak ada: 4 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §9. ALUR

- Tidak ada alur form/checkout yang terverifikasi: dropdown Product/Resources, "Log in", tombol "Book a demo"/"Get started", kedua form "Work email", 7 tab "Debug faster" selain default, 6 jawaban FAQ pricing, tombol footer "COOKIES" dan semua tujuan tautan header/footer, tautan artikel blog, tautan "our job board" dan "Candidate hub →" di /careers, serta tautan "Return home" di halaman 404 TIDAK diklik.
- Navigasi: /pricing, /blog, /careers ke-load; /about dan /contact = 404.

## §10. RESPONSIF

- Hanya desktop (~1920×1000) yang diobservasi. Perilaku tablet/mobile BELUM terverifikasi.

## §11. YANG TIDAK ADA

- TIDAK ADA halaman about atau contact mandiri (keduanya 404).
- TIDAK ADA harga/statistik di homepage; TIDAK ADA alamat/email/telepon RelayFlow West di mana pun (footer tanpa copyright/alamat/email/telepon; /contact adalah 404).
- TIDAK ADA loader, cookie banner, pop-up, modal, atau announcement bar.
- TIDAK ADA lowongan terbuka di /careers.

## §12. YANG BELUM PASTI

- Gerakan/playback video hero tidak terverifikasi.
- Isi dropdown Product/Resources tidak terverifikasi.
- Isi 7 tab "Debug faster" selain "Video replay" tidak terverifikasi.
- Jawaban 6 FAQ pricing tidak terverifikasi.
- Baris tabel "Compare plans" selain contoh yang dikutip di §6 dibangun dari fitur kedua paket — isi sel yang tidak disebutkan di observasi tidak dapat dipastikan satu per satu.
- Excerpt artikel blog terpotong; tidak ada artikel individual yang dibuka.
- Teks terpotong yang tidak dilengkapi: kalimat "Each test is recorded at high FPS…", kalimat "Get started" ("…ship every release"), dan copy langkah "Confidence in every release" di luar kalimat yang dikutip.
- Foto tim: individu tidak diidentifikasi.
- Semua kontrol yang tidak diklik dan tujuannya (lihat §9).
