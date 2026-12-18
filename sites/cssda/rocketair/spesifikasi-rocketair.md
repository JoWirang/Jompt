# Spesifikasi — Lumen Craft Press (batch 255, #1271, CSSDA)

- URL: https://lumencraftpress.example → URL akhir https://lumencraftpress.example
- Judul tab: beranda "Lumen Craft Press — Design and technology for the intelligence era"; /pricing "Page not found — Lumen Craft Press"; /about "About — Lumen Craft Press"; /blog "Fuel for Thought — The Lumen Craft Press Blog"; /contact → /contact/start-a-project "Start a project — Lumen Craft Press"; /careers → /contact/join-the-team "Join the crew — Lumen Craft Press".
- Semua halaman berlatar hitam dengan teks putih.

## §1 Struktur halaman
- `index.html` — beranda (hero + klien + "We launch…" + Selected work 6 item + TESTIMONIALS + footer).
- `pricing.html` — 404 ("404", H1 "This page drifted out of orbit.", "Back to home"; header hanya logo).
- `about.html` — H1 studio + Overview (fakta) + Leadership + Approach (3 H3) + FAQs (10, collapsed) + "What's your next mission?".
- `blog.html` — H1 "Fuel for thought." + filter + pencarian + 17 judul artikel H2 yang tercatat namanya di laporan inspeksi.
- `contact.html` — /contact/start-a-project, H1 "Get in touch.", tab 4, email hello@lumencraftpress.example, formulir "Send brief" (disabled).
- `careers.html` — /contact/join-the-team, H1 "Get in touch.", tab 4, formulir "Submit application" (disabled).

## §2 Header & footer
- Header TETAP fixed (.nav2 position:fixed di CSS, terverifikasi terminal): logo Lumen Craft Press, "Work", "Services" (dropdown tertutup), "Blog", "Studio" (dropdown tertutup), tombol "Work with us". Di halaman 404 header hanya logo.
- Footer (semua halaman): "Win by Design™", kolom tautan EXPLORE + GET IN TOUCH, newsletter "Get fuel for thought in your inbox." + "Company email" + "Subscribe" (disabled); TIDAK ADA alamat pos/telepon/email di footer; copyright persis "©2026RocketAir LLC. All Rights Reserved." (tanpa spasi).

## §3 Hero & bagian beranda
- Hero: H1 "Design and technology built for moonshots."; logo klien (nama saja): SiriusXM, Bain Capital, Walmart, Solana, Yahoo Finance, Commvault, Qlik, Coursera, Greystar.
- H2 "We launch branded experiences that win by design."
- Selected work (masing-masing + deskripsi + "View case study"): NewLimit. — "Launching a bold biotech brand that draws talent and investors."; Iru. — "Building a scalable design system ready for what's next."; FocusVision. — "Making an AI-powered video insights platform beautifully intuitive."; Joule House. — "Bringing Wynwood's vibrant energy to residential living."; Atlas. — "Modernizing an aerospace brand to take flight."; Double Zero. — "Turning a website into a commercial growth engine."
- TESTIMONIALS: carousel 01/05, manual "Next testimonial", TIDAK auto-advance.
- Reload mengembalikan posisi scroll sebelumnya di tengah halaman (di FocusVision), bukan ke atas.

## §4 Heading (urutan halaman, semua SEEN kecuali yang ditandai)
- Beranda: H1 "Design and technology built for moonshots."; H2 "We launch branded experiences that win by design."; H2 "NewLimit."; H2 "Iru."; H2 "FocusVision."; H2 "Joule House."; H2 "Atlas."; H2 "Double Zero."; H2 "TESTIMONIALS".
- Listing-only pada pass kedua (ADA di listing scroll pertama, TIDAK ADA di listing maupun layar setelah Home/reload — dibangun sebagai varian §12, BUKAN sebagai konten beranda): H2 "What we do."; H3 "Branding"; H3 "Websites"; H3 "Digital Products"; H3 "AI Experiences"; H3 "Design Systems"; H2 "Why us."; H2 "How we win."; H2 "Our work, recognised."; H2 "Work with us."
- About: H1 "A design and technology studio. With creative fuel to take brands further."; H2 "Combining human creativity, data‑driven intelligence, and an operating model engineered for efficien" (terpotong di listing, akhir tidak terlihat); H2 "The people steering the ship."; H2 "Nimble, by design."; H3 "Method to the momentum." (01 / ORBIT MODEL); H3 "The right skills, right when you need them." (02 / ADAPTIVE TEAMS); H3 "Human ingenuity, amplified." (03 / DESIGN INTELLIGENCE); H2 "FAQs"; H2 "What's your next mission?".
- Blog: H1 "Fuel for thought." + 17 H2 artikel yang tercatat namanya (lihat §3/blog); filter "All 52", "Strategy 8", "Brand 10", "Experience 24", "Research 5", "Studio 5"; kotak "Search the blog".
- Contact/careers: H1 "Get in touch." (keduanya).
- Pricing: H1 "This page drifted out of orbit."

## §5 Formulir
- Contact (/contact/start-a-project): nama, email perusahaan, budget (opsi: "Under $50k", "$50k–$250k", "$250k–$500k", "$500k–$1M", "$1M+", "Not sure yet"), detail proyek; tombol "Send brief" (disabled sampai selesai; tidak dikirim). Rentang budget adalah OPSI FORMULIR, bukan harga.
- Careers (/contact/join-the-team): nama, email perusahaan, peran, pesan; tombol "Submit application" (disabled sampai selesai; tidak dikirim).
- Newsletter footer: "Company email" + "Subscribe" (disabled).
- Blog: kotak "Search the blog".

## §6 Harga
- Tidak ada harga yang ditampilkan di halaman mana pun. /pricing adalah 404. Rentang budget formulir kontak adalah opsi formulir, BUKAN harga.
- Literal "USD" ×0 di HTML mentah.

## §7 Testimoni
- Nama saja (carousel 01/05): Trey Scott — Qlik; Inga Talmantiene — Commvault; Lana Frank — Surf Internet; Danielle Ross — Vectra AI; Stephanie Fairbank — SEMPRE. Teks kutipan TIDAK dicatat (quote text not verified).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header fixed (.nav2 position:fixed, z-index:100, terverifikasi di CSS) | tidak berlaku (header fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Scroll-triggered reveal (opacity .7s, transform .9s cubic-bezier(.16,1,.3,1) var(--ra-d), terverifikasi di CSS) | 0,7 detik (opacity) / 0,9 detik (transform) | cubic-bezier(.16,1,.3,1) | Terverifikasi |
| 3 | Carousel testimoni (.testi_slides height .9s; cite opacity .35s–.8s, transform .5s–1s; TIDAK auto-advance teramati di browser) | 0,9 detik (height .testi_slides) | cubic-bezier(.16,1,.3,1) | Terverifikasi |
| 4 | Grain overlay (animation: ra-grain 1.1s steps(6) infinite, terverifikasi di CSS) | 1,1 detik | steps(6) | Terverifikasi |
| 5 | Sun grain (animation: ra-sungrain 1.1s steps(1,end) infinite, terverifikasi di CSS) | 1,1 detik | steps(1,end) | Terverifikasi |
| 6 | Back-to-top (animation: ra-totop .62s both, terverifikasi di CSS) | 0,62 detik | tidak tercatat (hanya "both", easing tidak dinyatakan di CSS) | Terverifikasi |
| 7 | Dropdown nav (animation: nav2Rise .38s var(--nav2-out) both; delay 18ms + 20ms per item, terverifikasi di CSS) | 0,38 detik | tidak tercatat (var(--nav2-out), nilai tidak tercatat) | Terverifikasi |
| 8 | Panah testimoni (animation: ra-nudge .6s cubic-bezier(.16,1,.3,1), terverifikasi di CSS) | 0,6 detik | cubic-bezier(.16,1,.3,1) | Terverifikasi |
| 9 | Spinner (animation: spin .8s linear infinite, terverifikasi di CSS) | 0,8 detik | linear | Terverifikasi |
| 10 | prefers-reduced-motion di CSS (ADA — 5 @lumencraftpress prefers-reduced-motion:reduce, terverifikasi) | tidak berlaku (animasi dimatikan: transition none, animation none) | tidak berlaku (tidak ada animasi yang diredam) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 19/20.

## §9 Media
- Video: 0 di listing dan di HTML mentah. Iframe: 0 di listing dan di HTML mentah. Gambar: tidak ada gambar yang dibangun (0 `<img>`); logo klien dan potret leadership dibangun sebagai nama/teks saja.
- Blog load pertama: viewport seluruhnya hitam, H1/kartu muncul setelah scroll; gambar FocusVision sempat placeholder abu-abu gelap (3 pending) lalu dimuat.

## §10 Testimoni
- Hanya nama (lihat §7). Tidak ada teks kutipan yang dibangun.

## §11 Harga
- Tidak ada harga di mana pun. Rentang budget formulir kontak adalah opsi formulir, bukan harga.
- Literal "USD" ×0 di HTML mentah.

## §12 Perbedaan dan catatan
- VARIAN beranda: keadaan pertama (scroll lambat pertama) memuat bagian "What we do." (H2) + H3 "Branding" / "Websites" / "Digital Products" / "AI Experiences" / "Design Systems", "Why us.", "How we win.", "Our work, recognised.", "Work with us." — setelah Home DAN reload, bagian-bagian itu HILANG dari listing dan tidak pernah terlihat di layar (hero/Selected work/TESTIMONIALS tidak berubah). Build mengikuti keadaan setelah Home/reload (keadaan final yang terverifikasi); keadaan pertama dicatat di sini sebagai varian yang teramati.
- Blog: 17 judul artikel H2 yang tercatat namanya di laporan inspeksi dibangun; 35 judul lainnya tercatat di listing browser tetapi tidak tercantum namanya di laporan inspeksi — tidak dikarang.
- H2 About "Combining human creativity, data‑driven intelligence, and an operating model engineered for efficien" dibangun dari fragmen yang tercatat saja (terpotong di listing).
- Raw vs browser: 0 `<video>` / 0 `<iframe>` di HTML mentah = sama dengan listing browser (terverifikasi terminal).
- Terminal: homepage 144.689 byte; CSS 2 file, total 268.002 karakter (Webflow CDN). Font: Aeonik + Aeonik Mono. Easing tersering cubic-bezier(.16,1,.3,1).
