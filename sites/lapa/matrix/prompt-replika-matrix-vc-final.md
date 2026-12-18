# Spesifikasi Replika 1:1 — Julian Weber West — https://julianweberwest.example

Gabungan No. 1089 (DPS batch 178, Gelombang 36; Lapa 200-Tambahan-2 #89). Diobservasi live 29 Nov 2026, browser cloud Environment 1, desktop, load 2x + scroll penuh + hover 2x + halaman kedua + reload final. Tidak ada form yang diisi, tidak ada sign-in, tidak ada elemen akun yang diklik, tidak ada tombol cookie yang diklik (tidak ada cookie). Teks HANYA dari screenshot (bukan page data).

## 1. Identitas

- Nama situs: Julian Weber West
- URL: https://julianweberwest.example
- Jenis: situs firma venture capital tahap awal — SATU halaman (About, Team, Portfolio, dan Contact adalah seksi homepage, bukan halaman terpisah).
- Bahasa: Inggris.
- Tidak ada login gate; link "Julian Weber West Partners LP Login" terlihat di footer dan TIDAK diklik.

## 2. Struktur

- Homepage satu halaman dengan navigasi vertikal bertumpuk di sisi kiri.
- Urutan seksi: hero (About) — Team — Portfolio — Contact — footer.
- Halaman kedua: Julian Weber West Press Kit, folder Google Drive EKSTERNAL (bukan view internal).

## 3. Warna

- Latar putih, teks hitam kecil polos dalam kolom sempit.
- Grafik garis biru gelap besar di kanan hero.
- Kartu potret abu-abu muda dengan foto hitam-putih.
- Label filter tidak aktif abu-abu, label aktif hitam.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Teks kecil polos tegak.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Kolom teks sempit di kiri, grafik garis biru besar di kanan hero.
- Ada celah putih besar di bawah hero — dibangun apa adanya.
- Navigasi berupa daftar vertikal bertumpuk dengan bullet "•" di samping item aktif, bukan bar navigasi horizontal.
- Kartu tim dalam grid; kartu potret abu-abu muda.
- Footer berisi alamat dua kantor, email, tautan Press Kit dan Login, dan baris "We are steady, engage early, and wear well." yang tetap di bawah saat scroll.

## 6. Komponen

- Navigasi vertikal: "matr*x", "About", "Team", "Portfolio", "Contact" — dengan bullet "•" di samping item aktif.
- Hero: grafik garis biru besar di kanan; teks pengantar firma.
- Seksi Team: "Team", teks pengantar, label "Investing Operations Emeritus", delapan nama anggota tim.
- Seksi Portfolio: "Portfolio", "Select Investments", filter "All", "Acquired", "IPO", "AI", "B2B", "Consumer", nama-nama perusahaan portofolio.
- Seksi Contact: "Contact", teks ajakan, alamat San Francisco dan Boston, "hello@julianweberwest.example", "Julian Weber West Press Kit", "Julian Weber West Partners LP Login".
- Footer: "We are steady, engage early, and wear well.", "© 2025 Julian Weber West Management Corporation", "Julian Weber West partners".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Navigasi: "matr*x" / "About" / "Team" / "Portfolio" / "Contact"
- Hero: "Julian Weber West is an early-stage venture capital firm, investing from idea through Series A. As a close-knit team of former founders and company builders, we've partnered with companies from Apple and FedEx to Oculus and Canva." / "We're contrarians who invest with conviction, working with founders who have deep technical expertise and a specific vision of the future."
- Footer (baris tetap): "We are steady, engage early, and wear well." / "© 2025 Julian Weber West Management Corporation" / "Julian Weber West partners"
- Team: "Team" / "A close-knit team of former founders and company builders. We are selective in our investments and generous with our time." / "Investing Operations Emeritus" / "Antonio Rodriguez" / "Dana Stalder" / "Ilya Sukhar" / "Scott Khanna" / "Tim Barrows" / "Paul Ferri" / "Andrew Verhalen" / "David Skok"
- Portfolio: "Portfolio" / "Select Investments" / "Hubspot" / "Luma AI" / "Oculus" / "Sila" / "Suno" / "Zendesk" / "All" / "Acquired" / "IPO" / "AI" / "B2B" / "Consumer" / "15Five" / "Acacia" / "LogRocket" / "Luma AI" / "Conductor" / "Hookdeck"
- Contact dan footer: "Contact" / "It's never too early to get to know us." / "San Francisco" / "535 Mission Street, Suite 2600" / "San Francisco, CA 94105" / "650-798-1600" / "Boston" / "101 Main Street, 17th Floor" / "Cambridge, MA 02142" / "617-494-1223" / "hello@julianweberwest.example" / "Julian Weber West Press Kit" / "Julian Weber West Partners LP Login" / "© 2025 Julian Weber West Management Corporation"

## 8. Animasi

- Grafik garis biru hero: pola garis identik di screenshot load 1, load 2, dan kedua screenshot hover — tidak ada gerak tertangkap.
- Hover "About" dan "Team": tidak ada perubahan terlihat di screenshot.
- Bullet "•" di samping navigasi: berpindah dari About ke Team ke Portfolio ke Contact antar posisi scroll — perubahan diskrit instan, tidak ada frame geser tertangkap.
- Baris footer "We are steady, engage early, and wear well.": tetap di bawah saat scroll — sticky tanpa gerak.
- Tidak ada durasi animasi yang terukur dari observasi browser; tidak ada fill dari inspeksi terminal (§8A 0/4).

### 8A. Daftar per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Automatic on load | Large blue striped hero graphic | Motion or change | BELUM | tidak tercatat | Pola garis identik di screenshot load 1, load 2, dan kedua screenshot hover |
| 2 | Hover | "About" and "Team" | No visible change in the screenshot | BELUM | tidak tercatat | Tidak ada perubahan terlihat di screenshot |
| 3 | Scroll | Bullet "•" beside the navigation | Bullet moves from About to Team to Portfolio to Contact | BELUM | tidak tercatat | Perubahan diskrit instan antar posisi scroll; tidak ada frame geser tertangkap |
| 4 | Scroll | Footer line "We are steady, engage early, and wear well." | Stays fixed at the bottom while scrolling | BELUM | tidak tercatat | Sticky, tanpa gerak |

Terverifikasi: 0 animasi. BELUM: 4 animasi.

## 9. Halaman kedua

- Julian Weber West Press Kit, folder Google Drive di https://julianweberwest.example dibuka di tab baru dan di-reload sebagai load final. Interface tampil berbahasa Arab; tombol sign-in TIDAK diklik.
- Teks yang terlihat di Press Kit: "Julian Weber West Press Kit", "Drive", "About Julian Weber West", "matrix-full-black.svg", "hello@julianweberwest.example", "hello@julianweberwest.example", "2024/06/27", "2024/06/20", "2024/05/06".
- Press Kit adalah EKSTERNAL — dicatat di sini saja, TIDAK dibangun sebagai view internal di build.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Situs SATU halaman: About, Team, Portfolio, dan Contact adalah seksi homepage, bukan halaman terpisah — dibangun sebagai satu halaman dengan seksi-seksi itu.
- Navigasi vertikal bertumpuk dengan bullet — dibangun apa adanya (bukan bar horizontal). Bullet berpindah secara instan saat seksi aktif berubah (klik nav atau scroll); tidak ada animasi geser karena tidak ada yang terukur (§8A baris 3 BELUM).
- Celah putih besar di bawah hero — dibangun apa adanya.
- Link "Julian Weber West Partners LP Login" terlihat dan TIDAK diklik — dibangun sebagai link mati berlabel.
- "Julian Weber West Press Kit" di footer adalah tautan ke folder Google Drive eksternal — dibangun sebagai link mati berlabel; isinya TIDAK dibangun sebagai view internal (§9, §12).
- Foto potret tim dibangun sebagai kotak berlabel abu-abu muda (bukan foto asli); tidak ada aset foto yang diunduh.
- Tidak ada stand-in apa pun di build ini (tidak ada baris Terverifikasi di batch ini).
- Tidak ada form yang diisi; link login TIDAK diklik.

## 12. Yang TIDAK direplika / tidak teramati

- Teks cookie: tidak ada. Tidak ada banner atau teks cookie yang terlihat di screenshot homepage Julian Weber West maupun Press Kit.
- Isi folder Google Drive Press Kit (daftar file, tanggal, dan interface Arab) — dicatat di §9 saja, TIDAK dibangun sebagai view internal.
- Efek hover apa pun pada nav — tidak teramati (tidak ada perubahan terlihat) → tidak dibangun.
- Gerak grafik garis biru hero — tidak teramati (pola identik di semua screenshot) → grafik dibangun statis.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 330.442 B. Stack: Webflow. CSS: `matrix-staging.shared.e08cd851c.min.css` (76.431 B). IX2 JSON ada di `matrix-staging.schunk.a549612474b7a865.js` (158.442 B).

- Font: "Unica 77 LL Sub" / "Unica 77 LL", sans-serif.
- Warna token: navy #010611, biru #2d40ea / #0082f3 / #2895f7.
- H1 (`.heading-style-h1`): 4rem, weight 700, line-height 1.1.
- Breakpoint Webflow: 991 / 767 / 479px. Radius: .125rem / .25rem / 2–3px.
- Satu-satunya `@keyframes` di CSS: `spin` — `animation:.8s linear infinite spin` (spinner loader generik Webflow, bukan elemen §8A).

### Mapping §8A (tidak ada fill)

| Baris | Status | Nilai terukur |
|---|---|---|
| r1 — grafik garis biru hero bergerak | Tidak dipetakan | Grafik = `.pattern-wrapper > .grid-pattern` (data-w-id `cee47a23…`, panel `.grid-panel`), STATIS: tidak ada action IX2 untuk elemen ini di load/scroll/hover. Satu-satunya aksi terkait, a-6 "Grid Pattern Collapse [OUT]" (`STYLE_SIZE` + `STYLE_OPACITY`, **duration 1500 ms, easing inOutCubic**, `.grid-panel` height → 0), bertrigger **MOUSE_CLICK** pada `.click-trigger` di area teks hero (event e-17) — pemicu klik yang TIDAK dilakukan observer, bukan on load. Nilai 1500 ms tidak boleh mengisi baris "Automatic on load". |
| r2 — hover "About"/"Team" | Tidak dipetakan | Tidak ada perubahan/animasi hover untuk link nav di CSS/IX2. |
| r3 — bullet "•" nav berpindah saat scroll | Tidak dipetakan | Event untuk `.nav-menu-dot-wrapper` (data-w-id `5efa4c4d…b2d`) hanya MOUSE_CLICK menu mobile (e-23/e-24 → a-2 "Hide Mobile Menu": `.nav-menu-dot` background-color **200 ms ease** + overlay opacity 200 ms). Itu toggle menu mobile + perubahan warna, BUKAN gerak bullet saat scroll desktop; tidak ada event scroll yang menarget dot. |
| r4 — footer "We are steady…" sticky | Tidak dipetakan | a-20 "Fixed Footer Text" = **SCROLL_PROGRESS** (continuous): opacity + `TRANSFORM_MOVE yValue:100` di keyframe 96–97, `duration:500` per keyframe. Scroll-driven, bukan animasi timed → tetap BELUM sesuai aturan. |

### Terminal-only (bukan baris §8A, jangan masuk §8A)

- a-7 "Logo Change [IN]": logo `.mask`/`.logo-right` opacity + move **500 ms**, lalu **1000 ms inOutCirc** (scroll into view pemicu Team); a-10 [OUT] 1000 ms outCirc. Logo bukan baris §8A.
- Nav link `data-scroll-delay="1500"` (anchor scroll delay 1500 ms) — perilaku scroll anchor, bukan baris §8A.

### CATATAN PEMETAAN §8A

§8A 0/4, TIDAK ADA baris Terverifikasi. **Tidak ada fill.** Semua nilai terminal di atas terminal-only: nilai 1500 ms (collapse grid-pattern) bertrigger klik yang tidak dilakukan observer; nilai 200 ms (dot) adalah toggle menu mobile + warna, bukan gerak bullet saat scroll; nilai 500 ms/keyframe (footer) scroll-driven. §8A baris 1–4 tetap BELUM, Durasi "tidak tercatat".
