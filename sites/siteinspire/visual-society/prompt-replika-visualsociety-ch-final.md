# Spesifikasi Replika 1:1 — Loom & Field Press — https://loomfieldpress.example

Gabungan No. 886 (DPS #686, batch 138, SiteInspire). Diobservasi live 29 Nov 2026 ~14:18–14:31 Makkah (tugas browser, cloud Env 1, desktop). Homepage dimuat 2× (load awal + reload), di-scroll penuh atas-bawah, hover 2× pada elemen interaktif utama, satu halaman kedua dibuka (About) dan di-reload. Tidak ada form yang diisi, tidak ada login, tidak ada kontrol cookie yang diklik.

## 1. Ringkasan

- Nama situs: Loom & Field Press (Archives) Loom & Field Press.
- URL: https://loomfieldpress.example
- Jenis: arsip daring merek menswear Swiss yang berbasis di Geneva — daftar arsip kurasi dari semua yang pernah dibuat merek itu, plus toko berisi pilihan potongan yang dipertimbangkan ulang (brand archive / shop).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; ada kotak cookie kecil kiri bawah yang tidak menutupi halaman (lihat §12).

## 2. Struktur

- Layar sambutan pink terang fullscreen (welcome screen) di tiap load, dengan tombol ke arsip, toko, dan berita.
- Setelah layar sambutan: header pink sticky, baris filter, lalu satu daftar arsip panjang (sekitar 180 baris) tanpa footer di akhir — daftar langsung berakhir.
- Halaman kedua: About (halaman putih, teks hitam besar).
- Urutan halaman: layar sambutan pink — header + filter — daftar arsip.

## 3. Warna & Tipografi (kata-kata saja, described, no hex published)

- Pink terang, putih, dan hitam.
- Judul baris arsip memakai kapital sans-serif polos sangat besar dan tebal; metadata dan header memakai sans-serif polos kecil.
- Tidak ada nama font yang dicatat di observasi browser; tidak ada kode hex yang dicatat di observasi browser. Nama font dan nilai hex terukur dari inspeksi terminal HANYA ada di section INSPEKSI TERMINAL di akhir dokumen ini dan di prompt final, bukan di bagian deskriptif spesifikasi ini.

## 4. Header

- Header pink sticky (tetap di atas saat scroll): kiri "Loom & Field Press / Loom & Field Press (ARCHIVES) Loom & Field Press, ARCHIVES", kanan "Shop / (0) / About / Cart".
- Di bawah header, baris filter: "All / Product / Film / Campaign / Press / Research / Statement / Software / Collaboration / Lookbook".
- Hover 2×: hover "Shop" di header — tidak ada perubahan terlihat; hover "About" — tidak ada perubahan terlihat.

## 5. Layar Sambutan (Welcome Screen)

- Layar pink terang fullscreen yang muncul di tiap load dan tiap kembali ke homepage.
- Teks: "WELCOME TO OUR WEBSITE / Loom & Field Press (ARCHIVES) Loom & Field Press is a Swiss menswear brand, based in Geneva. / OUR ARCHIVE IS A CURATED LIST OF EVERYTHING WE MADE / OUR SHOP IS A SELECTION OF PIECES THAT WE RECONSIDERED / WE TAKE OUR TIME, YOUR PATIENCE IS APPRECIATED."
- Tombol: "See Our Archive", "Visit Our Shop", "Get Our News".
- Baris footer di layar pink: "FALL — WINTER 26 / FALL — WINTER 26 / FALL — WINTER 26 / FALL — WINTER 26 / FALL — WINTER 26".
- Tidak ada gerak yang teramati pada layar ini; statis (§8A baris 1, BELUM).

## 6. Section demi section

### 6.1 Daftar Arsip

- Daftar panjang sekitar 180 baris; tiap baris menampilkan metadata kecil di kiri (tahun, tipe, kode) dan judul sangat besar yang terpotong di tepi kanan layar.
- Baris yang terlihat di screenshot (hanya baris-baris ini yang dibangun; sisanya tidak teramati, lihat §11):
  - "Product (St5/b-pant-b001) — Product"
  - "Product (St6/t-tshirt...) — Product"
  - "Campaign Statement N°5 — Campaign"
  - "Press (Schön magazine) — Press"
  - "Film (St6 / S6 Campaign) — Film"
  - "Statement N°2 — Statement"
  - "Campaign Statement N°3 — Campaign"
  - "Campaign 'New Order' — Campaign"
  - "Research 'Embroidery Lab' — Software" (baris terakhir yang terlihat)
- Tidak ada footer — daftar langsung berakhir.
- Hover baris produk ("Product (St6/t-tshirt...)"): tiga persegi pink terang polos muncul tepat sebelum judul (preview thumbnail yang tampil sebagai blok pink).
- Hover baris campaign ("Campaign Statement N°5"): satu thumbnail foto kecil dan tujuh persegi pink polos muncul sebelum judul.
- Preview muncul instan saat hover; tidak ada gerak tertangkap (§8A baris 2, BELUM).

## 7. Teks Verbatim

Semua teks di bawah ini verbatim dari screenshot (bukan page data):

- Layar sambutan: "WELCOME TO OUR WEBSITE" / "Loom & Field Press (ARCHIVES) Loom & Field Press is a Swiss menswear brand, based in Geneva." / "OUR ARCHIVE IS A CURATED LIST OF EVERYTHING WE MADE" / "OUR SHOP IS A SELECTION OF PIECES THAT WE RECONSIDERED" / "WE TAKE OUR TIME, YOUR PATIENCE IS APPRECIATED." / "See Our Archive" / "Visit Our Shop" / "Get Our News" / "FALL — WINTER 26" (5×).
- Header: "Loom & Field Press" / "Loom & Field Press (ARCHIVES) Loom & Field Press, ARCHIVES" / "Shop" / "(0)" / "About" / "Cart".
- Filter: "All" / "Product" / "Film" / "Campaign" / "Press" / "Research" / "Statement" / "Software" / "Collaboration" / "Lookbook".
- Baris arsip: "Product (St5/b-pant-b001)" / "Product (St6/t-tshirt...)" / "Campaign Statement N°5" / "Press (Schön magazine)" / "Film (St6 / S6 Campaign)" / "Statement N°2" / "Campaign Statement N°3" / "Campaign 'New Order'" / "Research 'Embroidery Lab'" / "Product" / "Campaign" / "Press" / "Film" / "Statement" / "Software".
- Halaman kedua About: "Based in Geneva, Switzerland, Loom & Field Press (Archives™) Loom & Field Press is a sartorial collective and a brand advocating a critical and discerning approach towards fashion and its inherent paradox." / "The label focuses on one-off projects that confront such contradictions directly, while twisting them through the power of aesthetics. Inspired by saturation and the actual purpose of clothes, the collective offers timeless and seductive garments, which blend functionality and sleek volumes with passionate -and self-reflective- values. Ambivalence lies at the core of every piece, which stands for the complex thought" (terpotong di tepi bawah) / "Instagram [@loomfieldpress]" / "General Inquiries [hello@loomfieldpress.example]" / "Press [hello@loomfieldpress.example]" / "Sales [hello@loomfieldpress.example]" / "Website [HTTB.EU]" / "…ve letter or follow us on @loomfieldpress." (kata pertama terpotong di tepi; tidak dilengkapi).

## 8. Animasi & Interaksi

- Layar sambutan pink statis, tanpa gerak teramati.
- Preview thumbnail hover muncul instan (persegi pink polos / satu foto kecil), tanpa gerak tertangkap.
- Header pink tetap di atas saat scroll (sticky).

### 8A. Tabel per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load halaman | Layar pink fullscreen (welcome splash) | Tidak ada yang teramati, statis | BELUM | tidak tercatat | Splash statis, tanpa gerak |
| 2 | Hover pada baris arsip | Strip thumbnail sebelum judul baris | Muncul instan persegi pink / satu foto kecil | BELUM | tidak tercatat | Instant swap, tanpa gerak teramati |
| 3 | Scroll | Header pink | Tetap di atas | BELUM | tidak tercatat | Sticky, dikecualikan |

Terverifikasi: 0 animasi. BELUM: 3 animasi.

## 9. Halaman Kedua

- About — https://loomfieldpress.example — dibuka dari "About" di header.
- Halaman putih, teks hitam besar: "Based in Geneva, Switzerland, Loom & Field Press (Archives™) Loom & Field Press is a sartorial collective and a brand advocating a critical and discerning approach towards fashion and its inherent paradox." / "The label focuses on one-off projects that confront such contradictions directly, while twisting them through the power of aesthetics. Inspired by saturation and the actual purpose of clothes, the collective offers timeless and seductive garments, which blend functionality and sleek volumes with passionate -and self-reflective- values. Ambivalence lies at the core of every piece, which stands for the complex thought" (terpotong di tepi bawah).
- Baris kontak kiri atas: "Instagram [@loomfieldpress]", "General Inquiries [hello@loomfieldpress.example]", "Press [hello@loomfieldpress.example]", "Sales [hello@loomfieldpress.example]", "Website [HTTB.EU]".
- Lebih bawah: "…ve letter or follow us on @loomfieldpress." (kata pertama terpotong di tepi; tidak dilengkapi).
- Halaman kedua ini dibangun di build sebagai view atas di file index.html yang sama (klik "About" membuka view About; kembali ke arsip dari view About). Hanya bagian yang teramati yang dibangun.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Perbedaan & Catatan

- Layar sambutan pink (§5, §8A baris 1, BELUM): dibangun di build sebagai view pertama (splash/gate) — tombol "See Our Archive" membuka daftar arsip, "About" membuka view About; penutupan splash dibangun sebagai pergantian view instan, tanpa durasi transisi. Terminal-only (BUKAN fill): nilai tirai keluar .85s + close 900 ms hanya jalan saat intro ditutup via klik, bukan animasi load otomatis; baris tetap BELUM dan durasi tetap "tidak tercatat".
- Daftar arsip (§6.1): dibangun HANYA 9 baris yang teramati di screenshot; sekitar 171 baris lainnya tidak teramati dan tidak dikarang. Judul baris yang terpotong di tepi kanan pada situs asli dibangun dengan judul penuh yang teramati sampai potongan — judul "Product (St6/t-tshirt...)" dikutip persis seperti terlihat, termasuk titik-titiknya; tidak ada judul yang dilengkapi dari tebakan.
- Preview thumbnail hover (§6.1, §8A baris 2, BELUM): dibangun sebagai blok pink polos berlabel yang muncul instan saat hover (tanpa transisi); untuk baris "Campaign Statement N°5" ditambah satu placeholder foto kecil berlabel. Kebanyakan thumbnail di situs asli memang tampil sebagai persegi pink polos, bukan foto.
- Tidak ada footer (§6.1): build tidak menambahkan footer — daftar arsip langsung berakhir, sesuai situs asli.
- Header pink sticky (§4, §8A baris 3, BELUM): dibangun sebagai header pink yang tetap di atas saat scroll (sticky/fixed), tanpa animasi berwaktu. Menurut terminal, header situs adalah position fixed pink dan yang benar-benar sticky adalah baris filter; build memakai header tetap di atas + baris filter menempel di bawahnya, sesuai yang teramati.
- Warna pink pada build memakai warna bernama umum (deeppink) sebagai aproksimasi warna pink terang situs asli — bukan nilai terukur; nilai terukur hanya ada di section INSPEKSI TERMINAL.
- About sebagai view atas (§9): hanya bagian yang teramati yang dibangun; teks yang terpotong di tepi bawah dikutip sampai potongan dan tidak dilengkapi.
- Tombol "Visit Our Shop" dan "Get Our News": tidak ada halaman toko/berita yang dibuka di observasi — di build keduanya tidak bernavigasi ke halaman baru (tidak dikarang); "See Our Archive" yang membuka daftar arsip.
- Tidak ada stand-in durasi di situs ini.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Cookie & Data

- Kotak putih kecil kiri bawah, tidak menutupi halaman: "We use cookies to measure the audience of our website. Cookies needed for the cart are always on." dengan tombol "Decline" dan "Accept". Tidak ada yang diklik.
- Kotak cookie TIDAK dibangun di build (teksnya hanya di section ini, sesuai aturan).
- Tidak ada data lain yang dikutip dari page data sebagai copy teramati.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~14:37–14:50 Makkah (cara Moy: curl homepage 1× dengan browser user-agent + unduh CSS utama + bedah python3; file mentah di /tmp/visual-society-cek, dihapus setelah selesai). Homepage HTTP 200, 730.389 byte. CSS utama `assets/build/index.css?v=1745494671` (160.146 byte), `bundle.js` (829.712 byte). Gaya intro/splash TIDAK ada di index.css — semuanya ada di blok `<style>` inline di homepage (11 blok `<style>`).

- **Warna token:** `--accent-color: #FF149C` (pink, di `:root` inline). Hex lain di index.css: `#000`, `#333`, `#424242`, `#fff`, `#19f`. Pink TIDAK ada di index.css, hanya `#FF149C` inline.
- **Font:** `SBM`, `SBM,sans-serif` (index.css); `inherit,Helvetica,Arial,sans-serif`.
- **Ukuran teks (index.css):** `9px`, `11px`, `14px`, `1rem`, `.753rem`, `.7vw`, `.9vw`, `1.1vw`, `3.01205rem`, `6.0241rem`.
- **Breakpoint:** `max-width: 767px`, `1023px`, `1600px`, `1900px`; `min-width: 480px`, `768px`, `1024px`, `1901px`.
- **Radius:** `.5px`, `2px`, `3px`, `20px`, `100px`, `2rem`, `100%`, `0`.
- **Durasi unik (index.css):** `.1s`, `.15s`, `.2s`, `.3s`, `.35s`, `.4s`, `1s`, `9s`, `0ms`, `1ms`. Sebagian besar milik Plyr (video player) + Leaflet, BUKAN elemen §8A.
- **Sticky/fixed:** `position: sticky` 2× di index.css — `#filters{position:sticky; top:2.95rem; background:#fff; z-index:10}` dan `.project-win__gripbar/.project-win__closebar` (jendela proyek). `position: fixed` 8×, termasuk `header{position:fixed; width:100%; top:0; left:0; z-index:100; background:var(--accent-color)}`.
- **H1:** `header #site-title h1{display:none}` (H1 disembunyikan, logo berupa SVG).
- **Keyframes (index.css):** `rounded`, `flipOut`, `plyr-progress`, `plyr-popup`, `plyr-fade-in`; inline: `vsPreBump` (`.6s`), `newsIn` (`.3s ease`).
- **Intro / splash (gaya inline di HTML):** `.intro { position: fixed; inset: 0; z-index: 2000; display: none; background: #000; }`; `.intro--poster { background: var(--accent-color); color: #fff; }` — inilah layar sambutan pink; `.intro { transition: transform .85s cubic-bezier(.7, 0, .2, 1); }` + `.intro.is-out { transform: translateY(-100%); }` (keluar seperti tirai ke atas); `.intro--poster .intro-org > * { transition: opacity .35s ease, transform .35s ease; }`; `.intro.is-leaving .intro-org > * { opacity: 0; transform: translateY(-1.5rem); }`; `.intro.is-out .intro-org > * { opacity: 0; transform: translateY(-2rem); transition-duration: .5s; }`; `.intro__cover { transition: opacity .8s; }`; `.intro__btn { transition: opacity .25s; }`; `.intro-org__links a { transition: background .15s, color .15s; }`; `.intro-org__arrow { transition: transform .2s; }` (hover panah `translateX(.2em)`); `.intro-org__text { font-size: 5vw; line-height: .9; }` (JS `fit()` menyesuaikan ukuran via binary search, bukan durasi); timer JS inline: `setTimeout(reveal, 1500)` (khusus intro ber-embed video/iframe, saat iframe load); `setTimeout(close, 900)` setelah class `is-out` ditambah (900 ms = 0,9 detik — selaras dengan transisi `.85s`); `setTimeout(slideOut, 250)` (konteks tidak dibaca penuh — nilai 250, satuan ms, pemicu tidak dipastikan); `html.intro-reveal body::after { background: #FF149C; }` (voile pink saat loading, di bawah intro).

**Pemetaan §8A:**
- r1 — welcome splash = KANDIDAT (terminal-only, BUKAN fill). Nilai terukur ada: tirai keluar `transform .85s cubic-bezier(.7, 0, .2, 1)` + `setTimeout(close, 900)` (0,9 detik) + anak intro `opacity/transform .35s ease` (`.5s` saat `is-out`). TAPI: semua itu hanya jalan saat intro ditutup (klik / navigasi, `slideOut()`), bukan animasi otomatis berdurasi saat load — observasi mencatat splash statis tanpa gerak. Jadi nilai ini belum tentu cocok dengan baris r1 yang berstatus BELUM/statis. Bukan TERPETAKAN. Durasi §8A tetap "tidak tercatat".
- r2 — preview thumbnail hover = TIDAK ADA NILAI. Kata "preview" TIDAK ADA di index.css (0 kemunculan); satu-satunya "preview" di bundle.js adalah `previewThumbnails` milik Plyr (video player), bukan preview baris arsip. Tidak ada transisi hover untuk thumbnail baris arsip yang ditemukan — konsisten dengan observasi "muncul instan".
- r3 — sticky header = KANDIDAT (terminal-only, BUKAN fill). Header situs adalah `position: fixed` (bukan sticky), `background: var(--accent-color)` (#FF149C), tanpa transisi. Yang benar-benar `position: sticky` adalah baris filter `#filters` (`top: 2.95rem`, `background: #fff`, `z-index: 10`). Jadi "header pink sticky" yang teramati = header fixed pink + filter bar sticky; tidak ada durasi untuk baris ini.
