# Spesifikasi Replika 1:1 — Kestrel Works Lab (1157)

- **URL:** https://kestrelworkslab.example
- **JENIS SITUS:** Konsultan real estat komersial / company profile (landing page panel penuh)
- **Tanggal observasi:** 30 Nov 2026 ~10:48–10:57 Makkah (batch 192, Env 1, load 2x + scroll penuh + hover 2x + halaman kedua + reload final)
- **Sumber:** laporan inspeksi DPS batch-192-dps-cssda (laporan-inspeksi-batch-192-dps.md) dan terminal-inspeksi-batch-192.md
- **Status observasi:** Lengkap (tidak dinyatakan PARTIAL di laporan; dua panel snap tidak tertangkap — lihat §11)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja di luar section Inspeksi Terminal; tidak ada kode hex atau nama font yang dipublikasikan di luar section itu (described, no hex published).

## 1. IDENTITAS

- Nama situs: Kestrel Works Lab
- URL: https://kestrelworkslab.example
- Jenis situs: Konsultan real estat komersial (advisory & consulting end-to-end untuk transaksi real estat komersial)
- Tanggal observasi: 30 Nov 2026
- Page title homepage: tidak tercatat di laporan.
- Page title halaman kedua: tidak tercatat di laporan.

## 2. PETA SITUS

- Banyak halaman.
- Halaman utama: homepage (https://kestrelworkslab.example) — panel-panel full-screen snap (01–06).
- Halaman kedua: Solutions (https://kestrelworkslab.example) — dicapai dari "See how we can help".
- Tautan lain di navigasi/footer (tujuan tidak tercatat di laporan, tidak diklik): "Home", "Company", "Solutions", "Insights", "Careers", "Contact", "Terms of Use & Privacy Policy".
- Halaman di balik login / paywall: tidak tercatat di laporan.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar: biru gelap pekat di seluruh halaman.
- Teks: putih; angka panel aktif putih tebal, angka lain putih redup.
- Logo: putih bergaris (line-drawn) di kiri atas.
- Kesan keseluruhan: ringkas, formal, kontras tinggi, ruang kosong luas.

## 4. TIPOGRAFI

(described, no font names published)

- Headline hero: sangat besar, serif, putih, di tengah.
- Subheading: sans kecil dan terang.
- Teks panel: di tengah, dengan heading panel besar.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Tiap panel satu layar penuh (full-screen snap panels), teks di tengah.
- Daftar bernomor vertikal 01–06 di tepi kanan.
- Logo di kiri atas, menu tiga garis di kanan atas.
- Garis vertikal tipis "Scroll for more" di bawah tengah hero.
- Tiap panel satu layar penuh dengan teks terpusat dan panel foto atau gelap yang besar.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://kestrelworkslab.example)
1. Preloader — layar biru gelap solid (load pertama), lalu preloader hanya menampilkan logo Kestrel Works Lab (TIDAK dibangun — lihat §11)
2. Hero (panel 01) — "Kestrel Works Lab" / "Data-driven consulting for commercial real estate." / "We provide end-to-end advisory and consulting services for all commercial real estate transactions." / "Scroll for more" / "01"–"06"
3. Panel "Our Company" — TIDAK tertangkap (heading tidak terbaca) — tidak dibangun
4. Panel "Our Careers" — TIDAK tertangkap (heading tidak terbaca) — tidak dibangun
5. Panel "Our Solutions" — "Our Solutions" / "See how we can help" / "An agile approach to risk" / 5 layanan
6. Panel "Our Insights" — "Our Insights" / "Read about what we've done" / 3 artikel
7. Panel "Contact Us" — "Contact Us" / "Ready to talk?" / "Get in touch" / alamat / email / telepon / tautan footer / "© 2026 Kestrel Works Lab Consulting, LLC. Website by Teel Group." / "Terms of Use & Privacy Policy"

### Halaman Solutions (https://kestrelworkslab.example)
1. Bagian atas — "Kestrel Works Lab" / "Our Solutions" / "Scroll for more" (teks lebih lanjut tidak terbaca)

## 7. PER SECTION

### 7.1 Hero
- Verbatim: "Kestrel Works Lab" / "Data-driven consulting for commercial real estate." / "We provide end-to-end advisory and consulting services for all commercial real estate transactions." / "Scroll for more" / "01" / "02" / "03" / "04" / "05" / "06".

### 7.2 Panel "Our Solutions"
- Verbatim: "Our Solutions" / "See how we can help" / "An agile approach to risk" / "Due Diligence & Underwriting" / "Management Consulting" / "Asset Management & Surveillance" / "Team Augmentation" / "Securitization Services".

### 7.3 Panel "Our Insights"
- Verbatim: "Our Insights" / "Read about what we've done" / "The Value of a Great Reusable Model" / "Uncovering the Facts That Let You Close Confidently" / "Creating an Underwriting Platform Amidst Chaos".

### 7.4 Panel "Contact Us"
- Verbatim: "Contact Us" / "Ready to talk?" / "Get in touch" / "60 East 42nd Street, 54th Floor" / "New York, NY 10165" / "hello@kestrelworkslab.example" / "(212) 235-2250" / "Home" / "Company" / "Solutions" / "Insights" / "Careers" / "Contact" / "Join our newsletter" / "Email address" / "© 2026 Kestrel Works Lab Consulting, LLC. Website by Teel Group." / "Terms of Use & Privacy Policy".

### 7.5 Halaman Solutions (https://kestrelworkslab.example)
- Verbatim: "Kestrel Works Lab" / "Our Solutions" / "Scroll for more".
- Tidak ada teks section lebih lanjut yang terbaca di screenshot atas halaman ini.

## 8. KOMPONEN & INTERAKSI

- Preloader: load pertama hanya menampilkan layar biru gelap solid; setelah reload, preloader hanya menampilkan logo Kestrel Works Lab, lalu hero muncul. Preloader TIDAK dibangun.
- Panel full-screen snap: scroll melompat dari hero ke Insights lalu ke Contact; panel "Our Company" dan "Our Careers" tidak tertangkap sebagai screenshot terpisah.
- Daftar bernomor 01–06 di tepi kanan: angka aktif tampil tebal/putih, angka lain putih redup; perubahan state scroll-spy.
- Hero fade-in setelah preloader: hero muncul setelah preloader; tidak ada fade yang tertangkap mid-transition dalam dua state screenshot.
- Hover "See how we can help", menu, dan logo: tidak ada perubahan warna, geser, atau fade yang tertangkap mid-transition.
- Tidak ada banner cookie, modal, atau pop-up di halaman yang dikunjungi. Layar biru gelap di load pertama adalah state preloader, bukan modal.

### 8A. Tabel per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Load | Logo Kestrel Works Lab di tengah layar biru gelap | Logo tampil, lalu hero muncul; loader dicatat BELUM | BELUM | tidak tercatat | Preloader selalu BELUM; load pertama hanya layar biru gelap solid |
| 2 | Load | Headline dan subheading hero | Hero muncul setelah preloader; tidak ada fade yang tertangkap mid-transition dalam dua state screenshot | BELUM | tidak tercatat | Hero tampak langsung setelah preloader |
| 3 | Scroll | Panel 01–06 | Panel berganti saat scroll | BELUM | tidak tercatat | Perubahan scroll-driven; scroll melompat antar panel |
| 4 | Scroll | Angka 01–06 di tepi kanan | Angka aktif tampil tebal/putih, angka lain putih redup | BELUM | tidak tercatat | Perubahan state scroll-spy; angka aktif tidak tertangkap di dua state berbeda |
| 5 | Hover | Tautan section, tombol menu, logo | Tidak ada perubahan warna, geser, atau fade yang tertangkap mid-transition | BELUM | tidak tercatat | Hover pada "See how we can help", menu, dan logo |

Terverifikasi: 0 dari 5 baris. BELUM: 5 baris (r1, r2, r3, r4, r5).

## 9. ALUR

1. Load halaman → layar biru gelap solid (load pertama) / preloader logo Kestrel Works Lab (setelah reload) → hero muncul.
2. Scroll ke bawah → panel berganti (hero → Insights → Contact; panel "Our Company" dan "Our Careers" terlewat di screenshot).
3. Hover "See how we can help", menu, dan logo → tidak ada perubahan terlihat.
4. Klik "See how we can help" → halaman Solutions (https://kestrelworkslab.example); reload final halaman itu identik dengan tampilan pertamanya (hanya bagian atas terbaca).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.
- Ukuran viewport tidak tercatat di laporan inspeksi.
- Tidak ada klaim responsif yang diuji.

## 11. YANG TIDAK ADA / STAND-IN / KOREKSI

- Preloader TIDAK dibangun (aturan program: loader/preloader tidak dibangun). Load pertama yang hanya menampilkan layar biru gelap solid adalah state preloader, bukan konten halaman.
- Panel snap "Our Company" dan "Our Careers" TIDAK tertangkap (heading tidak terbaca di screenshot mana pun) — build hanya menampilkan panel yang tertangkap (hero, Our Solutions, Our Insights, Contact Us). Jangan mengarang isi kedua panel itu.
- Halaman kedua Solutions dibangun minimal (hanya bagian atas yang terbaca: "Kestrel Works Lab" / "Our Solutions" / "Scroll for more"); teks lebih lanjut tidak terbaca — jangan dilengkapi.
- Halaman Solutions dibangun sebagai view terpisah dalam file yang sama.
- Video latar hero — STAND-IN: video asli tidak disertakan (tanpa aset eksternal); hero memakai placeholder berlabel "Video placeholder".
- Foto panel — STAND-IN: foto asli tidak disertakan (tanpa aset eksternal); tiap panel foto memakai placeholder berlabel "[GAMBAR]".
- Tidak ada banner cookie, modal, atau pop-up di halaman yang dikunjungi (tidak ada tombol Accept/Allow yang diklik).

## 12. YANG BELUM PASTI

- Isi panel "Our Company" dan "Our Careers": heading tidak terbaca di screenshot mana pun — jangan diisi karangan.
- Teks halaman Solutions di bawah bagian atas: tidak terbaca — jangan dilengkapi.
- Tidak ada teks cookie/privasi yang terlihat di screenshot Kestrel Works Lab mana pun. Hanya label tautan footer "Terms of Use & Privacy Policy" yang terlihat.
- Durasi / easing baris r1–r5: tidak tercatat.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Page title homepage dan halaman Solutions: tidak tercatat di laporan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Metode: curl homepage 1× dengan browser user-agent, 30 Nov 2026 ~11:08–11:15 Makkah (batch 192).
- Hasil: homepage **HTTP 200**, 8.087 B terkompresi (36.088 B mentah).
- File diunduh: Webflow CSS `townhouse-partners-sandbox.shared.*.min.css` (133.662 B), `townhouse-partners-sandbox.*.js` (19.095 B), `jquery.scrollify.min.js` (9.418 B), Lottie JSON `Kestrel Works Lab Lottie Trimmed.json` (11.429 B). Stack: Webflow + jQuery Scrollify + Lottie. 47 elemen `data-w-id` (interaksi Webflow IX2).
- Cek silang curl parent: "Data-driven consulting" 1×, "60 East 42nd" 1×, "Teel Group" 1× terkonfirmasi; "Kestrel Works Lab" 0× = wordmark split/gambar (browser stands). Tidak ada kontaminasi ditemukan.
- **Preloader (terminal-only — JANGAN dipetakan ke §8A, preloader selalu BELUM):** `.page-loader-container` (fixed, 100vh, `z-index: 99999`, `background-color: var(--townhouse-blue)`, `display: none` di CSS — ditampilkan via JS). Isinya: Lottie intro `data-loop="0" data-autoplay="1"` — file JSON: `fr: 120, ip: 0, op: 240` = **durasi 2,0 detik**, 2 layer; plus teks "Kestrel Works Lab" dalam `.text-mask.page-loader` dengan transform awal `translate3d(0, 35px, 0)`.
- **Snap panels:** Scrollify aktif di homepage — konfigurasi inline: `$.scrollify({ section: ".section", sectionName: false })`. Tidak ada nilai lain yang di-set situs, sehingga berlaku **default library: `scrollSpeed: 1100` (1100 ms), `easing: "easeOutExpo"`, `offset: 0`**.
- **Page transition:** klik `.pagetransition` → `setTimeout(function(url){ window.location = url; }, 1000, linkUrl)` = **tunda pindah halaman 1000 ms**.
- **Video background hero:** `Kestrel Works Lab BG Video Final-transcode.mp4` — **durasi 13,70 detik**, 1280×720, h264, 30 fps, 6.487.396 B. Tag: `<video autoplay loop muted playsinline>` (dua tag video identik di HTML). Tidak ada baris §8A video untuk situs ini — nilai terminal-only.
- **Lainnya (terminal-only):** transisi generik `all .2s / .25s / .3s`, `transform .35s`, `opacity .2s`, `background-color .1s, color .1s`; keyframes hanya `spin` (`.8s linear infinite`, spinner generik Webflow).
- Font: `Gt super display` (serif display, hero) + `Proxima nova font` / `Satoshi` (sans). Warna: biru gelap `#003359` (overlay `#003359e6` / `#003359bf`, teks putih `#fff`). Breakpoint: 479 / 767 / 991 / 1280 / 1440 / 1920 px.
- Pemetaan §8A: r1 tidak ada pemetaan (aturan keras: nilai preloader Lottie 2,0 dtk TIDAK dipetakan ke §8A; preloader selalu BELUM); r2 tidak ada pemetaan (tidak ditemukan durasi fade hero spesifik); r3 **KANDIDAT** (mekanisme terkonfirmasi: Scrollify pada `.section`; durasi 1100 ms easeOutExpo adalah default library, bukan nilai yang di-set situs); r4 tidak ada pemetaan (tidak ditemukan durasi/transisi spesifik untuk highlight nomor); r5 tidak ada pemetaan (hanya transisi generik). Status §8A tetap BELUM untuk semua baris; durasi §8A tetap "tidak tercatat".
