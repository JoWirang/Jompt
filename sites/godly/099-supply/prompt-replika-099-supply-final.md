# Spesifikasi Replika 1:1 — Morrow Objects Studio — https://morrowobjectsstudio.example

Gabungan No. 1055 (DPS batch 171, Godly; 200-Tambahan-2 #55). Diobservasi live 29 Nov 2026, browser cloud Environment 1, desktop, load 2x, homepage di-scroll (scroll mentok di "FRAMER COMPONENTS", footer tidak terjangkau), hover 2x, halaman kedua M 015 Pro Display dibuka, reload akhir. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada cookie Accept/Reject yang diklik, tidak ada banner/panel cookie yang muncul.

## 1. Identitas

- Nama situs: Morrow Objects Studio
- URL: https://morrowobjectsstudio.example
- Jenis: situs toko aset desain digital (mockup PSD, model 3D, komponen Framer).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada banner cookie.

## 2. Struktur

- Header: tiga tombol pil kecil ber-outline di kiri ("MOCKUPS", "MODELS", "COMPONENTS"), "Morrow Objects Studio" di tengah, tombol bundar kecil + "INFO" di kanan, "©".
- "PSD MOCKUPS": grid tile mockup (M 015 PRO DISPLAY, M 030 PAPER CUP, M 029 DRINK CARTON, M 028 DEVICE CROPS, M 027 T-SHIRT, M 024 BEANIE, M 022 IPAD PRO, M 021 HOODIE, M 020 APPLE WATCH, M 019 TRUCK, M 018 CAP, M 011 BUSINESS CARD, M 005 IPHONE, M 002 MACBOOK PRO, M 000 SPRAY CAN).
- "3D MODELS": grid tile model 3D (M 005 IPHONE, M 030 PAPER CUP, M 029 DRINK CARTON, M 021 HOODIE, M 020 APPLE WATCH, M 018 CAP, M 015 PRO DISPLAY, M 011 BUSINESS CARD, M 002 MACBOOK PRO).
- "FRAMER COMPONENTS": grid tile komponen (C 000 THEME TOGGLE, C 014 GRID LOADER, C 013 FORM BUILDER, C 012 DIGITAL TABLET, C 011 SHOW MORE, C 010 TABLE, C 009 COMPARE SLIDER, C 008 TEXT SCRAMBLE, C 007 STUDIO DISPLAY, C 006 MODAL, C 005 DIGITAL POSTER, C 004 LOADER, C 003 BROWSER, C 002 COUNTER, C 001 ANALOG CLOCK).
- Footer TIDAK terjangkau — scroll mentok di "FRAMER COMPONENTS"; footer tidak dibangun.
- Halaman kedua M 015 Pro Display (internal, dibangun sebagai view kedua).
- Urutan halaman: header — PSD MOCKUPS — 3D MODELS — FRAMER COMPONENTS — (footer tidak terjangkau).

## 3. Warna

- Latar putih; teks hitam dan render produk 3D hitam; tile mockup abu-abu; border tipis abu-abu terang di sekeliling tile; label kecil huruf besar gaya mono; tombol pil hitam.
- Header tiga tombol pil kecil ber-outline di kiri, "Morrow Objects Studio" di tengah, tombol bundar kecil + "INFO" di kanan.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final.

## 4. Tipografi

- Label kecil huruf besar gaya mono di seluruh situs.
- Angka besar tercetak pada gambar mockup (mis. "015" pada monitor, "030" pada cup).
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final.

## 5. Layout

- Header satu baris: tombol pil kiri, "Morrow Objects Studio" tengah, tombol bundar + "INFO" kanan; header sticky (menetap di atas saat scroll).
- Grid tile 3 kolom per section dengan border tipis di sekeliling tiap tile.
- Tiap tile: gambar di atas, kode + nama di bawah.
- Hanya ukuran desktop yang dicek (lihat §10).

## 6. Komponen

- Header: "MOCKUPS" / "MODELS" / "COMPONENTS" / "Morrow Objects Studio" / "©" / "INFO".
- "PSD MOCKUPS": tile "M 015" / "PRO DISPLAY", "M 030" / "PAPER CUP", "M 029" / "DRINK CARTON", "M 028" / "DEVICE CROPS", "M 027" / "T-SHIRT", "M 024" / "BEANIE", "M 022" / "IPAD PRO", "M 021" / "HOODIE", "M 020" / "APPLE WATCH", "M 019" / "TRUCK", "M 018" / "CAP", "M 011" / "BUSINESS CARD", "M 005" / "IPHONE", "M 002" / "MACBOOK PRO", "M 000" / "SPRAY CAN".
- Angka pada gambar mockup: "015" pada monitor, "030" pada cup, "029" pada karton, "028" pada ponsel, "027" pada kaos, "024" pada beanie, "022" pada laptop, "021" pada hoodie, "00" / "20" pada jam, "019" pada truk, "018" pada topi, "011" pada kartu nama, "005" pada ponsel, "002" pada laptop, "000" pada kaleng semprot.
- "3D MODELS": tile "M 005" / "IPHONE", "M 030" / "PAPER CUP", "M 029" / "DRINK CARTON", "M 021" / "HOODIE", "M 020" / "APPLE WATCH", "M 018" / "CAP", "M 015" / "PRO DISPLAY", "M 011" / "BUSINESS CARD", "M 002" / "MACBOOK PRO". Tile-tile ini sempat tampil sebagai kotak putih kosong dengan hanya caption yang terlihat di load 1, lalu ter-render sebagai objek 3D hitam setelah load 2.
- "FRAMER COMPONENTS":
  - "C 000" / "THEME TOGGLE" — toggle hitam dengan lingkaran putih di kiri.
  - "C 014" / "GRID LOADER".
  - "C 013" / "FORM BUILDER".
  - "C 012" / "DIGITAL TABLET".
  - "C 011" / "SHOW MORE" — teks "Morrow Objects Studio offers an exclusive collection of digital design assets to help you prototype, present, and ship" + "Read More"; saat kursor di atas tile, teks mengembang ke kalimat penuh yang berakhir "…with confidence, saving time for freelancers and teams." + "Read Less", lalu menciut lagi setelah kursor pergi.
  - "C 010" / "TABLE" — tabel "COMPANY" / "FOUNDED": "Morrow Objects Studio" / "Nov 2022", "Framer" / "Jan 2013", "Apple" / "Apr 1976".
  - "C 009" / "COMPARE SLIDER".
  - "C 008" / "TEXT SCRAMBLE" — "SCRAMBLE".
  - "C 007" / "STUDIO DISPLAY".
  - "C 006" / "MODAL" — "Less is more" / "White and black, outside and inside," (terpotong di tepi tile) / "Close" / "Buy" / "OPEN MODAL".
  - "C 005" / "DIGITAL POSTER".
  - "C 004" / "LOADER" — cincin dengan segmen busur hitam.
  - "C 003" / "BROWSER" — "https://".
  - "C 002" / "COUNTER" — "Morrow Objects Studio".
  - "C 001" / "ANALOG CLOCK".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Header: "MOCKUPS" / "MODELS" / "COMPONENTS" / "Morrow Objects Studio" / "©" / "INFO"
- "PSD MOCKUPS" / "M 015" / "PRO DISPLAY" / "M 030" / "PAPER CUP" / "M 029" / "DRINK CARTON" / "M 028" / "DEVICE CROPS" / "M 027" / "T-SHIRT" / "M 024" / "BEANIE" / "M 022" / "IPAD PRO" / "M 021" / "HOODIE" / "M 020" / "APPLE WATCH" / "M 019" / "TRUCK" / "M 018" / "CAP" / "M 011" / "BUSINESS CARD" / "M 005" / "IPHONE" / "M 002" / "MACBOOK PRO" / "M 000" / "SPRAY CAN"
- "3D MODELS" / "M 005" / "IPHONE" / "M 030" / "PAPER CUP" / "M 029" / "DRINK CARTON" / "M 021" / "HOODIE" / "M 020" / "APPLE WATCH" / "M 018" / "CAP" / "M 015" / "PRO DISPLAY" / "M 011" / "BUSINESS CARD" / "M 002" / "MACBOOK PRO"
- "FRAMER COMPONENTS" / "C 000" / "THEME TOGGLE" / "C 014" / "GRID LOADER" / "C 013" / "FORM BUILDER" / "C 012" / "DIGITAL TABLET" / "C 011" / "SHOW MORE" / "Morrow Objects Studio offers an exclusive collection of digital design assets to help you prototype, present, and ship" / "Read More" / "C 010" / "TABLE" / "COMPANY" / "FOUNDED" / "Morrow Objects Studio" / "Nov 2022" / "Framer" / "Jan 2013" / "Apple" / "Apr 1976" / "C 009" / "COMPARE SLIDER" / "C 008" / "TEXT SCRAMBLE" / "SCRAMBLE" / "C 007" / "STUDIO DISPLAY" / "C 006" / "MODAL" / "Less is more" / "White and black, outside and inside," (terpotong di tepi tile) / "Close" / "Buy" / "OPEN MODAL" / "C 005" / "DIGITAL POSTER" / "C 004" / "LOADER" / "C 003" / "BROWSER" / "https://" / "C 002" / "COUNTER" / "Morrow Objects Studio" / "C 001" / "ANALOG CLOCK"
- Angka pada gambar mockup: "015" / "030" / "029" / "028" / "027" / "024" / "022" / "021" / "00" / "20" / "019" / "018" / "011" / "005" / "002" / "000"
- Kalimat penuh tile SHOW MORE (hanya bagian akhirnya yang dikutip di laporan): berakhir "…with confidence, saving time for freelancers and teams." + "Read Less"
- Halaman kedua M 015 Pro Display: "HOME" / "Morrow Objects Studio" / "INFO" / "PREVIEW: M 015 PRO DISPLAY" / "MODEL" / "PSD" / "PSD NO LONGER AVAILABLE"; panel preview besar tetap putih kosong, dengan empat thumbnail kecil di kiri (monitor "015" di latar hitam dan abu-abu).

## 8. Animasi

- Hover tile "C 011 SHOW MORE": teks mengembang saat kursor di atas tile dan menciut lagi setelah kursor pergi — dua state statis, tanpa frame mid-transition yang tertangkap (BELUM).
- Hover tombol "MOCKUPS": tidak ada perubahan yang tertangkap (BELUM).
- Hover tile "C 000 THEME TOGGLE": toggle tetap hitam dengan lingkaran putih di kiri; tidak ada perubahan yang tertangkap (BELUM).
- Load / ambient cincin "C 004 LOADER": segmen busur hitam terlihat di satu load dan tidak di load lain, tapi tidak ada perubahan yang tertangkap antar dua screenshot dalam satu load (BELUM).
- Ambient "C 008 TEXT SCRAMBLE" dan "C 002 COUNTER": "SCRAMBLE" dan "Morrow Objects Studio" tidak berubah di semua screenshot dalam tiap load (BELUM).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Hover | Tile "C 011 SHOW MORE" | Teks mengembang dari "Morrow Objects Studio offers an exclusive collection of digital design assets to help you prototype, present, and ship" + "Read More" ke kalimat penuh yang berakhir "…with confidence, saving time for freelancers and teams." + "Read Less" | BELUM | tidak tercatat | Dua state statis (menciut/mengembang), tanpa frame mid-transition; mengembang saat hover, menciut setelah kursor pergi |
| 2 | Hover | Tombol "MOCKUPS" | Perubahan warna/state | BELUM | tidak tercatat | Tidak ada perubahan yang tertangkap antar screenshot sebelum dan sesudah hover |
| 3 | Hover | Tile "C 000 THEME TOGGLE" | Toggle bergerak/berubah | BELUM | tidak tercatat | Tidak ada perubahan yang tertangkap; toggle tetap hitam dengan lingkaran putih di kiri |
| 4 | Load / ambient | Cincin "C 004 LOADER" | Segmen busur hitam berputar | BELUM | tidak tercatat | Segmen busur hitam terlihat di satu load dan tidak di load lain, tapi tidak ada perubahan yang tertangkap antar dua screenshot dalam satu load |
| 5 | Ambient | "C 008 TEXT SCRAMBLE" dan "C 002 COUNTER" | Huruf/angka mengacak atau menghitung | BELUM | tidak tercatat | "SCRAMBLE" dan "Morrow Objects Studio" tidak berubah di semua screenshot dalam tiap load |

Terverifikasi: 0 animasi. BELUM: 5 animasi.

## 9. Halaman kedua

- M 015 Pro Display — https://morrowobjectsstudio.example (internal).
- "HOME" / "Morrow Objects Studio" / "INFO" / "PREVIEW: M 015 PRO DISPLAY" / "MODEL" / "PSD" / "PSD NO LONGER AVAILABLE".
- Panel preview besar tetap putih kosong di screenshot, dengan empat thumbnail kecil di kiri (monitor "015" di latar hitam dan abu-abu).
- Halaman kedua ini dibangun di build sebagai view kedua di file index.html yang sama (dibuka lewat tile "M 015 PRO DISPLAY" di section PSD MOCKUPS; kembali ke homepage lewat "HOME").

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Footer TIDAK terjangkau: scroll mentok di "FRAMER COMPONENTS" — scroll lanjutan, tombol End, dan scroll di dalam elemen utama tidak menggerakkan view lebih jauh, sehingga area footer tidak bisa dicapai di environment ini; footer TIDAK dibangun + §11 ini.
- Wordmark digit besar dan field newsletter hanya ada di struktur halaman, TIDAK PERNAH terlihat di screenshot — TIDAK dikutip dan TIDAK dibangun + §11 ini.
- Tile "3D MODELS" sempat tampil sebagai kotak putih kosong dengan hanya caption yang terlihat di load 1, dan tujuh gambar dilaporkan tidak tersedia; setelah load 2 dan scroll, tile ter-render sebagai objek 3D hitam; di build tile dibangun dalam state ter-render (objek hitam) + §11 ini.
- Header sticky menutupi baris caption saat scroll; di build header dibangun fixed di atas seperti aslinya + §11 ini.
- Tile SHOW MORE mengembang saat hover — di build expand terjadi saat hover, tanpa angka durasi yang ditulis di §11 ini; §8A r1 tetap BELUM dan "tidak tercatat" + §11 ini.
- Kalimat penuh tile SHOW MORE hanya bagian akhirnya yang dikutip di laporan ("…with confidence, saving time for freelancers and teams."); bagian tengah kalimat tidak dikutip dan tidak dilengkapi di build + §11 ini.
- Halaman kedua M 015 Pro Display: panel preview besar tetap putih kosong, dengan empat thumbnail kecil di kiri; dibangun apa adanya + §11 ini.
- Teks "White and black, outside and inside," pada tile MODAL terpotong di tepi tile; dibangun persis seperti tertangkap, tanpa dilengkapi + §11 ini.
- Tidak ada stand-in berangka di build ini: semua animasi BELUM dan dibangun sebagai state akhir/statis, §8A tetap "tidak tercatat" di semua baris.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Yang TIDAK direplika / tidak teramati

- Teks cookie/privasi: tidak ada banner cookie dan tidak ada teks cookie yang terlihat; tidak ada teks cookie yang dikutip.
- Footer (termasuk wordmark digit besar dan field newsletter) — tidak terjangkau / tidak pernah terlihat di screenshot; tidak dikutip dan tidak dibangun.
- Bagian tengah kalimat penuh tile SHOW MORE — hanya akhir kalimat yang dikutip di laporan; tidak dilengkapi.
- Isi panel preview halaman kedua M 015 Pro Display — panel tetap putih kosong; dibangun apa adanya sebagai panel kosong.
- Konten di luar yang teramati di §6/§7/§9 — dibangun hanya yang teramati.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~20:30 Makkah (cara Moy: curl homepage sekali + unduh CSS utama + bedah python3). Homepage HTTP 200, 45.564 B. CSS utama root-BdLS_4-o.css (55.374 B). File mentah di /tmp/099-supply-cek, dihapus setelah selesai.

- Font: `Soehne Mono, monospace` untuk seluruh situs (body + semua label); tidak ada font sans/serif lain di CSS.
- Token warna (`:root`, light): `--bg #ffffff`, `--fg #101010`, `--muted #555555`, `--muted-soft #999999`, `--muted-hard #222222`, `--border-subtle #e0e0e0`, `--border-subtle-hover #999999`, `--border-strong #101010`, `--border-soft #c8c8c8`, `--btn-primary-bg #101010`, `--btn-primary-fg #ffffff`, `--footer-input-border #e0e0e0`, `--footer-input-placeholder #aaaaaa`. Dark (`prefers-color-scheme: dark`): bg `#101010`, fg `#ffffff`, muted `#cccccc`, border-subtle `#555555`.
- Layout/grid: `.product-card` radius 8px, border 1px `var(--border-subtle)`; grid produk `repeat(3, 1fr)`; `.grid-loader` `repeat(6, 1fr)` gap 6px; breakpoint 640/720/1024/1128/1840 + `min-width: 1024px and min-height: 800px`.
- Ukuran teks: label 12px (dominan), 10px/11px, 8px, `.75rem`; besar 26px, 3.4rem (wordmark digit).
- Transisi umum situs: mayoritas `transition: ... .12s ease-out` (opacity/border-color/color/transform); `.16s` untuk toggle/zoom; `.14s` untuk fill bar.
- SHOW MORE tile (C 011): `.show-more-thumb-body { max-height: 5.8em; overflow: hidden; transition: max-height .2s cubic-bezier(.25,.1,.25,1); }`; `.product-card:hover .show-more-thumb-body { max-height: 11.6em; }`; `.show-more-thumb-body:after` fade gradient + `transition: opacity .16s cubic-bezier(.25,.1,.25,1)`; `.show-more-thumb-toggle-state` `transition: opacity .12s ..., transform .12s ...`.
- Grid loader (C 014): `@keyframes grid-loader-fade-out { 0% {opacity: 1} to {opacity: 0} }`; `.grid-loader-item { animation-duration: .3s; animation-timing-function: ease-out; animation-fill-mode: forwards; }` + stagger delay `.grid-loader-item-d0..d10` = 0ms s.d. 300ms (langkah 30ms); `.product-card:hover .grid-loader-item { animation-name: grid-loader-fade-out; animation-direction: alternate; animation-iteration-count: 2; }`.
- Loader ring (C 004): `.editor-loader-ring { background: conic-gradient(var(--fg) 0deg 120deg, var(--border-soft) 120deg 360deg); ... animation: editor-loader-spin .9s linear infinite; }`; `@keyframes editor-loader-spin { to { transform: rotate(360deg) } }` — putaran 0,9 detik/putaran.
- Text scramble (C 008): `@keyframes thumb-scramble-layer { 0% {opacity: 0} 20% {opacity: 1} 60% {opacity: .4} to {opacity: 0} }`; durasi animasi TIDAK ditemukan di CSS (tidak ada shorthand `animation:` untuk layer ini di root.css; pemicu via JS React — `ProductSection-Y40KWMLL.js` mengandung 1× `setInterval`). `.thumb-char { transition: color .12s cubic-bezier(.25,.1,.25,1), opacity .12s cubic-bezier(.25,.1,.25,1); }`.
- Counter (C 002): `.thumb-counter-stack { transition: transform .12s cubic-bezier(.33,1,.68,1); }`.
- Lainnya: `.thumb-toggle-knob { transition: transform .16s cubic-bezier(.33,1,.68,1), background-color .16s ease-out; }`; `.editor-thumbShimmer`: `animation: editorThumbShimmer 1.9s ease-in-out infinite` (`to { transform: translate(60%) rotate(10deg) }`); `.compare-slider-layer { transition: clip-path .16s cubic-bezier(.25,.1,.25,1); }`; `prefers-reduced-motion: reduce` → transisi thumb PSD dimatikan (`transition: none`).
- Catatan: tidak ada `framer-motion` di homepage (0 kemunculan "framer" di home.html); `home-Bw1OGezg.js` hanya 2.398 B (route loader).
- CATATAN PEMETAAN §8A: §8A parent 0/5, TIDAK ADA baris Terverifikasi (r1 tile SHOW MORE mengembang, r2 hover tombol "MOCKUPS", r3 toggle "C 000 THEME TOGGLE", r4 cincin "C 004 LOADER" berputar, r5 scramble/counter — semua BELUM). **Tidak ada fill.** Semua nilai di atas terminal-only — termasuk durasi expand SHOW MORE 0,2 detik (`max-height` 5.8em → 11.6em) yang TIDAK dipetakan ke r1 karena statusnya BELUM.
