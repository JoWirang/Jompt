# Spesifikasi Replika 1:1 — Ridgeline Studio — https://ridgelinestudio.example

Gabungan No. 766 (DPS batch 114, Landbook). Diobservasi live 29 Nov 2026, browser cloud Env 1, desktop, homepage dimuat 2×, scroll penuh, hover 2×, halaman kedua /impact. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada sign-in yang diklik, tidak ada kontrol cookie yang diklik. Tidak ada cookie / banner / pop-up yang terlihat di homepage maupun di halaman Impact.

## 1. Identitas

- Nama situs: Ridgeline Studio (wordmark "Ridgeline Studio")
- URL: https://ridgelinestudio.example
- Jenis: perusahaan pengembangan proyek solar dan penyimpanan energi (community solar, agrivoltaics).
- Bahasa: EN.

## 2. Struktur

- Header putih dengan huruf gelap di atas foto hero besar (panel surya, ladang hijau, sapi).
- Bagian biru-abu pucat: judul gelap besar, tombol putih, foto panel surya.
- Bagian putih dan biru pucat dengan foto-foto, judul biru besar.
- Bagian biru gelap dengan teks putih dan peta.
- Bagian FAQ putih.
- Bagian kontak biru gelap dengan tombol putih.
- Footer biru gelap dengan teks putih dan pucat.
- Urutan halaman: header — hero — Discover Our Solutions — Why Partner With Us — Project Map — Common Questions — Get In Touch — footer.

## 3. Warna

- Header putih dengan huruf gelap; hero foto panel surya, ladang hijau, dan sapi; bagian biru-abu pucat; judul biru besar; bagian biru gelap dengan teks putih; FAQ putih; kontak biru gelap dengan tombol putih; footer biru gelap dengan teks putih dan pucat.
- Described, no hex published. Nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Wordmark "Ridgeline Studio"; judul hero besar di atas foto; judul biru besar di bagian tengah; teks putih di bagian biru gelap.
- Described, no hex published; tidak ada nama font yang dicatat di observasi browser. Nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Header satu baris: wordmark "Ridgeline Studio" di kiri, navigasi "SOLUTIONS" — "IMPACT" — "RESOURCES" — "COMPANY" — "CONTACT".
- Hero foto penuh lebar dengan judul dan subjudul di atas foto.
- Bagian "Discover Our Solutions": judul gelap besar, tombol putih "LEARN MORE", foto panel surya, tiga kartu solusi.
- Bagian "Why Partner With Us".
- Bagian "Project Map": bagian biru gelap dengan teks putih dan peta.
- Bagian "Common Questions": daftar pertanyaan FAQ.
- Bagian "Get In Touch": bagian biru gelap dengan tombol putih "GET IN TOUCH".
- Footer biru gelap: alamat, tautan, "PROJECT PORTFOLIO", baris hak cipta.

## 6. Komponen

- Header: "Ridgeline Studio" — "SOLUTIONS" — "IMPACT" — "RESOURCES" — "COMPANY" — "CONTACT".
- Dropdown SOLUTIONS (muncul saat hover): "Solar Development" — "Ridgeline Studio Storage" — "Working with Us".
- Hero: "Building Proven Solar and Storage Projects That Preserve Land and Power Communities" — "Ridgeline Studio prioritizes solar and storage solutions that protect working land while delivering Ridgeline Studio r[terpotong]" — tombol "LEARN MORE".
- Solutions: "Discover Our Solutions" — "Solar Development" — "Ridgeline Studio Storage" — "Farmers & Property Owners" — "Don't See What You're Looking For?".
- "Why Partner With Us".
- "Project Map" (bagian biru gelap + peta).
- FAQ: "Common Questions" — "What is Community Solar?" — "Who can develop solar on my land?" — "Will solar affect my land use?" — "How do I become a Ridgeline Studio land partner?".
- Kontak: "Get In Touch" — tombol "GET IN TOUCH".
- Footer: "116 Huntington Ave" — "Suite 601" — "Boston, MA 02116" — "News & Insights" — "FAQ" — "About Us" — "Team" — "PROJECT PORTFOLIO" — "© Copyright 2026. All Rights Reserved." — "All references to 'Ridgeline Studio' refer to the Ridgeline Studio family of companies."

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Header: "Ridgeline Studio" / "SOLUTIONS" / "IMPACT" / "RESOURCES" / "COMPANY" / "CONTACT"
- Hero: "Building Proven Solar and Storage Projects That Preserve Land and Power Communities" / "Ridgeline Studio prioritizes solar and storage solutions that protect working land while delivering Ridgeline Studio r[terpotong]" / "LEARN MORE"
- Solutions: "Discover Our Solutions" / "Solar Development" / "Ridgeline Studio Storage" / "Farmers & Property Owners" / "Don't See What You're Looking For?"
- "Why Partner With Us"
- "Project Map"
- FAQ: "Common Questions" / "What is Community Solar?" / "Who can develop solar on my land?" / "Will solar affect my land use?" / "How do I become a Ridgeline Studio land partner?"
- Kontak: "Get In Touch" / "GET IN TOUCH"
- Footer: "116 Huntington Ave" / "Suite 601" / "Boston, MA 02116" / "News & Insights" / "FAQ" / "About Us" / "Team" / "PROJECT PORTFOLIO" / "© Copyright 2026. All Rights Reserved." / "All references to 'Ridgeline Studio' refer to the Ridgeline Studio family of companies."

## 8. Animasi

- Dropdown SOLUTIONS muncul instan saat hover (tidak ada slide/fade yang teramati). Hero headline dan subheading absen di load pertama, hadir setelah reload. Counter Impact menunjukkan "0". Header tercatat tetap di atas saat scroll.

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load / reload | Hero headline and subheading | Text absent on first load, present after reload | BELUM | tidak tercatat | Nilai terukur ada di terminal, tapi baris BELUM — terminal-only, bukan fill |
| 2 | Hover | SOLUTIONS menu | Dropdown appears instantly | BELUM | tidak tercatat | Nilai terukur ada di terminal, tapi baris BELUM — terminal-only, bukan fill |
| 3 | Scroll / load | Impact counters | Counters showed "0" | BELUM | tidak tercatat | Tidak ada kode count-up di homepage; halaman /impact bukan homepage |
| 4 | Scroll | Top navigation | Header remained at the top while scrolling | BELUM | tidak tercatat | Terminal: .navbar position:absolute (bukan fixed/sticky) — kontradiksi, lihat §11 |

Terverifikasi: 0 animasi. BELUM: 4 animasi.

## 9. Halaman kedua

- https://ridgelinestudio.example — dibangun sebagai view terpisah di file yang sama (nav "IMPACT" beralih ke view ini; tautan nav lain data-dead).
- Teks verbatim halaman Impact: "IMPACT" / "Proven Solutions, Measurable Impact" / "Metrics Show Our Impact" / "At Ridgeline Studio, our impact goes beyond megawatts. Our projects are designed to strengthen communities, protect working farmland and natural habitats, and support a more resilient Ridgeline Studio system. By prioritizing responsible development practices and long-term partnerships, we deliver meaningful benefits today and for generations to come." / "Our projects deliver measurable benefits for communities, landowners, and the grid." / "Ridgeline Studio IMPACT" / "0" / "MW of solar and storage operating and in construction" (counter menunjukkan "0" di screenshot — dibangun statis "0", bukan count-up).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Counter Impact menunjukkan "0": tidak ada kode count-up di homepage (kata "counter" 0× di homepage menurut inspeksi terminal); halaman /impact bukan homepage, jadi nilainya bukan nilai homepage. Counter dibangun statis "0" seperti teramati di screenshot.
- Kontradiksi header — observasi browser: header tetap di atas saat scroll. Inspeksi terminal: `.navbar` `position:absolute` (bukan fixed/sticky); tidak ada `position:fixed`/`sticky` pada header di main.css. Dicatat dua arah, tidak direkonsiliasi; build memakai `position:absolute` sesuai CSS terukur.
- Nilai IX2 hero (fade + naik) dan dropdown nav ada di terminal, tapi baris §8A terkait semuanya BELUM → terminal-only, tidak diisi ke §8A.
- Tidak ada stand-in untuk situs ini (0 Terverifikasi; semua baris §8A BELUM, durasi "tidak tercatat").

## 12. Yang TIDAK direplika / tidak teramati

- Tidak ada cookie / banner / pop-up yang terlihat di homepage maupun di halaman Impact — tidak ada yang perlu dicatat.
- Hover "LEARN MORE": di-hover 2×, tidak ada perubahan terlihat — tanpa efek hover di build.
- Halaman lain di luar /impact tidak dibuka.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 44.632 B, waktu 0,81 detik, tanpa redirect. Webflow (Last Published 23 Nov 2026). Cek silang curl: "Building Proven Solar and Storage" 200, 44.632 B, 1×. File mentah hanya di /tmp/bluewave-cek, sudah dihapus setelah selesai.

- CSS utama: `bluewave-energy.webflow.shared.8e2d0f84d.min.css` — 149.393 B, 1.195 rules.
- JS: `webflow.js` runtime stub (4.453 B) + 11 file `webflow.achunk.*.js` (chunk IX2, total ±360 KB) — data interaksi Webflow IX2 ditemukan di `webflow.achunk.3868e84f7be6f367.js` (264.758 B). jQuery + Finsweet Attributes tidak dibedah (bukan animasi).
- Inline `<style>` di homepage: initial state IX2 (`opacity:0; translate3d(0, 15px, 0) …`) untuk elemen `data-w-id` (hanya `@media (min-width:992px)`), + CSS peta ArcGIS.
- Transition (main.css): `a` → `all .35s`; `.primary-button` → `all .35s`; `.column-image` → `transform .35s`; `.blog-image` → `transform .65s`; `.w-slider-dot` → `background-color .1s,color .1s`; `.w-lightbox-control` → `all .3s`; `.slider-left-arrow-holder`, `.featured-posts-left-arrow/right-arrow`, `.our-history-left-arrow/right-arrow` → `opacity .35s`; `.portfolio-collection-list-item` → `box-shadow .35s`; `.nav-dropdown` → `opacity .5s`.
- Hover: `.column-image:hover` / `.blog-image:hover` → `transform:scale(1.05)`; `.nav-dropdown-link:hover` → `transform:translate(10px)` lalu `translate(0)` + `color:var(--white-50)`; `.portfolio-collection-list-item:hover` → `box-shadow:0 … #00000080`; `.primary-button:hover` → warna `var(--light-blue)` / `var(--primary-blue)`.
- Keyframes: hanya `spin` (1×); `.w-lightbox-spinner` → `.8s linear infinite spin`.
- Webflow IX2 — hero (action list `a-7` "Basic Scroll Animation", trigger `SCROLL_INTO_VIEW`, `delay:0`, mediaQueries `main,medium`): target hero title `data-w-id="903af07f-b9e6-4531-343b-a5f17eccc72a"` (pembungkus H1 "Building Proven Solar and Storage…") dan deskripsi `data-w-id="e98252b5-ce84-4788-623f-ba9d4fec79b8"` — keduanya pakai `a-7`. Grup awal (initial state): `STYLE_OPACITY value:0, duration:500, delay:0`; `TRANSFORM_MOVE yValue:15 (px), duration:500, delay:0`. Grup animasi: `STYLE_OPACITY value:1, delay:600, easing:"ease", duration:800`; `TRANSFORM_MOVE yValue:0, delay:600, easing:"ease", duration:800`. (`useFirstGroupAsInitialState:true`.)
- Webflow IX2 — dropdown nav: `a-11` "Nav Dropdown Hover In": warna toggle `duration:200`, ikon rotate `zValue:-180, duration:200`; `a-12` "Nav Dropdown Hover Out": `duration:200` (warna + ikon kembali 0); `a-2` "Nav Dropdown Closes": tinggi `.nav-dropdown-list` → 0 `duration:300`, ikon rotate → 0 `duration:200`. Atribut HTML dropdown: `data-delay="0" data-hover="true"`. `.nav-dropdown-list`: `background-color:#fff; border:1px solid #0000002e; width:250px; padding:15px 20px`.
- Font: primer `"Open Sans",sans-serif` (`WebFont.load`, Google families `Open Sans:300,300italic,400,400italic,600,600italic,700,700italic,800,800italic`); `:root` `--_typography---typography--h1:48px; --h2:36px; --h3:24px; --h4:20px; --h5:18px; --h6:16px`; body text m 18px; `.h1-mobile{font-size:28px}`, `.h1-tablet{font-size:38px}`.
- Warna token (`:root`): `--primary-blue:#387cdf; --dark-blue:#141c34; --light-blue:#e3ebfa; --white-50:#ffffff80; --light-gray:#e9e9e9; --black:#000; --white:white; --transparent:#fff0`.
- Container/grid: `.base-container` max-width `var(--_spacing-system---containers--base-container)` = `1170px`, padding 15px; `.w-container` max-width 940px (728px di breakpoint). Radius: `--radius-m:8px`.
- Breakpoint: max-width `991px`, `767px`, `479px`; min-width `768px`, `1280px`, `1440px`, `1920px`.
- Header: `.navbar` → `z-index:2147483647; background-color:var(--transparent); width:100%; padding-top:30px; padding-bottom:10px; position:absolute; inset:0% 0% auto`. `.navbar.static-white-background` → `position:static`. Tidak ada `position:fixed`/`sticky` pada header di main.css.
- Counter: kata `counter` 0× di homepage; tidak ada kode count-up di homepage. Halaman `/impact` TIDAK diinspeksi (bukan homepage).
- CATATAN PEMETAAN §8A:
  - r1 (hero loading, BELUM) — terminal-only. Nilai IX2 `a-7` ada (fade + naik 15px → 0, `duration:800`, `delay:600`, easing `ease`), tapi baris BELUM → tetap terminal-only, bukan fill.
  - r2 (dropdown SOLUTIONS, BELUM) — terminal-only. `.nav-dropdown` `opacity .5s` + IX2 `a-11`/`a-12` `duration:200` (ikon rotate −180°) + `data-delay="0"` ada, tapi observasi: dropdown muncul instan; baris BELUM → tetap terminal-only.
  - r3 (counter Impact "0", BELUM) — terminal-only. Tidak ada kode counter di homepage; nilai halaman `/impact` bukan nilai homepage → tidak ada nilai terukur.
  - r4 (header sticky, BELUM) — terminal-only. `.navbar` `position:absolute` (bukan fixed/sticky); tidak ada nilai durasi sticky.
