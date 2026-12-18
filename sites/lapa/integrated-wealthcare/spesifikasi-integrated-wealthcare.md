# SPESIFIKASI REPLIKA — Velora 37 (#808, Batch 162)

- **Situs asli:** https://velora37.example
- **Sumber:** Lapa
- **Tanggal observasi:** 28 Nov 2026
- **Metode:** observasi visual live (browser) + inspeksi terminal (curl homepage + CSS, 28 Nov 2026)

## §1 RINGKASAN

Velora 37 (IWC) adalah firma wealth-management fidusia untuk komunitas medis (dokter, dokter gigi). Homepage + /about + /contact live; /pricing, /blog, /careers 404.

## §2 H1 PER HALAMAN

| Halaman | H1 |
|---|---|
| index | "Velora 37" (1) |
| pricing | tanpa H1 (H2 "404") |
| about | "About IWC" (1) |
| blog | tanpa H1 (H2 "404") |
| contact | "HERE FOR YOU, WHEREVER YOU ARE" (1) |
| careers | tanpa H1 (H2 "404") |

Total H1: 1/0/1/0/1/0.

## §3 STRUKTUR HALAMAN (HOMEPAGE)

1. **Header:** "MENU", "SCHEDULE A CALL".
2. **Hero:** "Healthcare starts here." + tagline "Financial clarity for doctors, dentists, and the people who care for all of us." + "SCROLL DOWN". Intro: layar gradien biru dengan garis ECG yang tergambar + "Healthcare starts here.", lalu hero muncul.
3. **Intro (diringkas):** firma fidusia untuk komunitas medis — retirement, investment, tax, insurance, legacy planning; saran dibentuk mengikuti cerita dan keluarga tiap klien.
4. **Services (H3, 5):**
   - "01 Retirement - It's not about when, it's about how."
   - "02 Investment - Clarity, not noise."
   - "03 Tax - Every dollar counts."
   - "04 Insurance - Helping you build immunity to uncertainty"
   - "05 Legacy - Your values, outliving you."
   Tiap service pin bergiliran saat scroll (diringkas: timing dan income retirement; investasi disiplin terdiversifikasi; perencanaan sadar pajak; asuransi melawan ketidakpastian; legacy/estate planning).
5. **Headline lain:** "RISK CAN'T BE ELIMINATED, BUT IT CAN BE UNDERSTOOD, MEASURED, AND ALIGNED WITH YOUR PURPOSE.", "Family First. Always.", "Your Story shapes the strategy" (grafis besar "STORY" + penanda kecil "YOUR").
6. **Career-stage cards (5, geser horizontal saat scroll):** "Practice Owners", "Attending Physicians", "Residents & Fellows", "Program Coordinators", "Medical Students".
7. **Contact section:** "LET'S TALK ABOUT YOUR NEXT CHAPTER", "CONTACT US". Form: "FULL NAME*", "E-MAIL*", "CAREER STAGE*" (menampilkan "Practice Trustee"), checkbox service "Retirement", "Investment", "Tax", "Insurance", "Legacy", "HOW DID YOU HEAR ABOUT US?", "TELL US ABOUT YOURSELF", opsi "SCHEDULE A COLLABORATION SESSION", persetujuan privacy policy, tombol "SEND MESSAGE" (disabled). Kontak: hello@velora37.example, 866.694.6292.
8. **Footer:** "Healthcare starts here.", link "About", "Services", "Why IWC", "Insurance Services Center", "Careers", "PRIVACY POLICY", "TERMS OF SERVICE", "ADMIN LOGIN", "LEGAL DISCLAIMER", "© 2026 Velora 37, LLC. ALL RIGHTS RESERVED.", "Site by Unify Agency".
9. **Cookie banner:** "We value your privacy" + "Necessary cookies support the operation of this site, while analytics cookies are used only with your consent." Tombol "REJECT" / "ACCEPT". Banner menutupi sebagian halaman di kanan bawah (termasuk copy service 05, kartu attending-physician).

## §4 SUB-PAGES

- **/about — live:** H1 "About IWC". H2s: "Our why", "OUR STORY", "meet the team", "Our Affiliates", "CONTACT US" (terakhir muncul 2×, desktop + mobile). Copy pembuka (diringkas): sejak 2006 membantu dokter dan profesional medis membangun kejelasan, keyakinan, dan keamanan finansial; perencanaan berpusat pada perawatan pasien dan keluarga. Stats: "2000 MEDICAL PROFESSIONALS SERVED", "180+ MILLION ASSETS UNDER MANAGEMENT", "2 PHYSICIANS TURNED ADVISORS", "100% FIDUCIARY STANDARD OF CARE". Timeline: ide dimulai fall 1997; firma diluncurkan 2006; advisor kedua bergabung 2014; keluarga dokter ke-100 dicapai 2022; 2025 menandai 25 tahun sejak ide awal. Tim (nama + peran): Shayne Ruffing — "FOUNDER & CEO"; John Gallagher MD — "LEAD ADVISOR"; Kenneth Pye — "CHIEF COMPLIANCE OFFICER"; Justice Goracke — "LEAD CLIENT SUCCESS"; Lori Alvarado — "CLIENT SUCCESS LEAD"; Rob Morris — "ADVISOR"; Christine Prisk — "CLIENT SUCCESS"; Antonio Santoro — "CLIENT SUCCESS". Affiliates: "Charles Schwab", "Dimensional Fund Advisors". Form kontak sama seperti homepage di bawah. Video founder: kontrol "play video" menampilkan "Unable to play media." (panel berlabel). Baris intro besar "SINCE 2006, WE'VE BEEN HELPING PHYSICIANS AND MEDICAL PROFESSIONALS BUILD CLARITY, CONF..." terpotong di tepi kanan viewport (lebar 1,919 px), sebagian di balik cookie banner — dicatat di build.
- **/contact — live:** H1 "HERE FOR YOU, WHEREVER YOU ARE". H2s: "INSURANCE SERVICES CENTER", "IWC EAST", "IWC SOUTH", "IWC WEST", "CONTACT US". Peta outline Amerika Serikat (panel berlabel). Kantor: Insurance Services Center — "Tampa, FL", jam "MONDAY-FRIDAY 9:00 AM-5:00 PM EST"; IWC East — "Richmond, VA"; IWC South — "Orlando, FL"; IWC West — "Denver, CO". Tiap kantor link "SCHEDULE A CALL", kecuali Insurance Services Center: "CONTACT THE IWC INSURANCE SERVICES CENTER". Kontak: hello@velora37.example, 866.694.6292, "LinkedIn". Form sama seperti homepage, tombol "SEND MESSAGE" disabled.
- **/pricing, /blog, /careers — 404:** judul "Not Found", tanpa H1, H2 "404", teks "The page you are looking for doesn't exist or has been moved", tombol "HOME PAGE", gradien biru + "404" besar + logo. Tanpa cookie banner.

## §5 YANG TIDAK TERAMATI / TIDAK DIBANGUN

- Tanpa harga apa pun (halaman pricing sendiri 404).
- Tanpa testimonial (teks testimoni tidak teramati).
- Elemen verifikasi form "Verification failed" + "Troubleshoot", "Cloudflare", "Privacy", "Help" ada di page content — JANGAN dibangun sebagai widget terlihat (preseden Overlay).
- Video founder: hanya panel "Unable to play media.", bukan video.

## §6 WARNA, FONT, LAYOUT (TERUKUR — INSPEKSI TERMINAL)

- Font: Instrumentserif, Intertight, Arial/Helvetica.
- Breakpoint Webflow: max-width 479 / 767 / 991, min-width 768.
- Warna: #000, #fff, #ddd, #222, #edf6fd, #333, #3898ec, #1051b9, #5295e6.
- Radius: 50% (9×), 4px, 3px.
- Preloader: elemen `#preloader` nyata di HTML (preloader-bg.avif, `preloader__content`, `preloader__pulse`, `#preloader{display:block!important}`); animasi heartbeat 1s linear infinite forwards pada `.preloader__pulse__runner`; `#heartrate-path` animation-play-state running.
- Homepage: 81,083 byte (Webflow); 1 file CSS, 199,872 karakter + 7 blok inline style (1,283 karakter).
- 0 `<video>`, 0 iframe di HTML mentah. "cookie" 9× di HTML mentah.
- H1 mentah = H1 browser.

## §7 GAMBAR / MEDIA

Semua gambar dibangun sebagai panel berlabel (bukan `<img>`). Loading homepage: first load 7 pending lalu semua decoded; setelah reload 5 decoded, 0 pending, 0 unavailable. Service 04 sempat 5 unavailable (transient) lalu decoded.

## §8 ANIMASI / GERAKAN

Lihat §8A. Intro ECG + preloader heartbeat 1s; spin .8s; section pinned cross-fade 1/3–2/3–3/3 scroll-driven; kartu career-stage geser horizontal; service pin bergiliran.

### §8A

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Preloader heartbeat | animation heartbeat 1s linear infinite forwards ada di HTML mentah | linear | terverifikasi |
| 2 | Garis ECG preloader (heartrate-path) | heartrate-path animation-play-state running (terverifikasi HTML mentah); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Spin | animation .8s linear infinite spin ada di CSS | linear | terverifikasi |
| 4 | Intro pinned cross-fade 1/3–3/3 | scroll-driven, intro maju 1/3, 2/3, 3/3 (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 5 | Kartu career-stage horizontal | kartu bergerak horizontal saat scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 6 | Service pinning | tiap service pin bergiliran saat scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 7 | Transisi opacity | transition opacity .2s/.4s/.6s ada di CSS | tidak tercatat | terverifikasi |
| 8 | Transisi background-color / transform | transition background-color .4s / transform .4s ada di CSS | tidak tercatat | terverifikasi |
| 9 | Gambar homepage | first load 7 pending lalu semua decoded; service 04 sempat 5 unavailable lalu decoded (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Logo blur bergerak (intro) | logo besar blur bergerak saat intro cross-fade (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |

§8A: 10 baris — 5V / 5B / 0X. Filled: 8/20.

## §9 NAVIGASI

Header: MENU, SCHEDULE A CALL. Footer: About, Services, Why IWC, Insurance Services Center, Careers, PRIVACY POLICY, TERMS OF SERVICE, ADMIN LOGIN, LEGAL DISCLAIMER.

## §10 FORM

Form kontak (homepage, about, contact): FULL NAME*, E-MAIL*, CAREER STAGE* ("Practice Trustee"), checkbox Retirement/Investment/Tax/Insurance/Legacy, HOW DID YOU HEAR ABOUT US?, TELL US ABOUT YOURSELF, SCHEDULE A COLLABORATION SESSION, persetujuan privacy policy, SEND MESSAGE (disabled).

## §11 COOKIE

Banner di homepage, About, Contact: "We value your privacy" + "Necessary cookies support the operation of this site, while analytics cookies are used only with your consent." Tombol REJECT / ACCEPT. Tidak ada di halaman 404.

## §12 CATATAN & KONFLIK

- **Elemen verifikasi Cloudflare:** teks "Verification failed" ada di page content form — tidak dibangun sebagai widget terlihat; dicatat di sini saja.
- **Video founder:** "Unable to play media." — dibangun sebagai panel berlabel, bukan video.
- **Baris intro About terpotong:** baris "SINCE 2006..." terpotong di tepi kanan pada lebar 1,919 px — dicatat di build About.
- **Mata uang:** tidak ada harga; token "USD" tidak muncul di situs ini.
- **Inspeksi terminal:** homepage + 1 file CSS berhasil diunduh (28 Nov 2026), tidak ada yang diblokir. Preloader Webflow IX2 (JS-driven) — durasi animasi preloader selain heartbeat tidak tercatat.
- **H1 counts:** 1/0/1/0/1/0. **§8A:** 5V/5B/0X, filled 8/20.
