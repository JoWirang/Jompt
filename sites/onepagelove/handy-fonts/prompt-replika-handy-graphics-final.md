# Prompt Replika 1:1 — Alder Systems 719 — https://aldersystems719.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace).
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.
9. Halaman kedua yang eksternal didokumentasikan saja (URL), TIDAK dibangun. Halaman kedua internal didokumentasikan di §9 dan dibangun sebagai second view.

# Spesifikasi Replika 1:1 — Alder Systems 719 — https://aldersystems719.example

Gabungan No. 892 (DPS batch 139, OnePageLove). Diobservasi live 29 Nov 2026 ~14:18–14:26 Makkah, browser cloud Env 1, desktop, homepage dimuat 2×, di-scroll penuh, hover 2× pada harga dan tombol/pill, satu halaman kedua dibuka (toko Gumroad, eksternal). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang menutupi halaman.

## 1. Identitas

- Nama situs: Alder Systems 719
- URL: https://aldersystems719.example
- Jenis: halaman penjualan satu halaman (one-pager) — paket font hand-drawn.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Satu kolom tengah, halaman putih dengan band krem pucat di belakang intro dan section pembelian.
- Urutan halaman: judul + intro — "Meet the Alder Systems 719" (lima sampel font, masing-masing dengan tiga pill toggle) — "What you get" (grid glyph) — "Ideas" (empat kartu gambar ide) — "Buy the Alder Systems 719" (dua kartu harga berdampingan) — "Stay updated" — baris kontak — "Made by James Shedden".
- Lima sampel font masing-masing dengan tiga pill toggle: "Text", "AaBb", "123".
- Dua kartu harga berdampingan, lalu baris kontak.
- Tidak ada navigasi atas, tidak ada footer terpisah selain baris kontak dan kredit pembuat.

## 3. Warna

- Latar putih, band krem pucat di belakang intro dan section pembelian.
- Heading dan tombol pill merah koral, teks hitam, outline pill abu muda.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di akhir file ini.

## 4. Tipografi

- Huruf hand-drawn longgar untuk heading dan sampel font (tiap sampel gaya hand-drawn sendiri).
- Sans bersih untuk body dan tombol.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di akhir file ini.
- Sampel font hand-drawn di situs asli adalah gambar, bukan webfont (lihat §11).

## 5. Layout

- Satu kolom tengah; konten max-width 460px untuk paragraf dan daftar sampel font; container 600px pada lebar ≥740px.
- Dua kartu harga berdampingan (masing-masing 50%) pada lebar ≥740px.
- Grid glyph besar di bawah "What you get".
- Empat kartu gambar ide dalam satu grid.
- Hanya ukuran desktop yang dicek (lihat §10).

## 6. Komponen

- Judul "THE Alder Systems 719 PACK".
- Tombol "Buy the Alder Systems 719" (di atas dan di section pembelian).
- Lima blok sampel font: "Comet Sans", "Osbourne", "Bookplate", "Schoolbook Sans", "Gift Tag Caps" — masing-masing dengan tiga pill toggle "Text", "AaBb", "123" dan satu baris sampel pangram.
- Grid glyph pucat besar.
- Empat kartu ide: "Website headings", "Prints & packaging", "Illustration text", "Comic captions".
- Dua kartu harga: "The Alder Systems 719 Pack" dan "The Alder Systems 719 Club".
- Tautan "or purchase Alder Systems 719 individually" (ke toko Gumroad, eksternal).
- Tautan "Go here" di section "Stay updated".
- Alamat email kontak "hello@aldersystems719.example".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- "THE Alder Systems 719 PACK"
- "Hand drawn Alder Systems 719 for your projects"
- "The Alder Systems 719 Pack is a collection of five lovingly-crafted hand drawn Alder Systems 719 for you to use in your designs & products"
- "Buy the Alder Systems 719"
- "or keep scrolling to find out more"
- "Meet the Alder Systems 719"
- "Comet Sans" — pill "Text", "AaBb", "123" — sampel "The quick brown fox jumps over the lazy dog."
- "Osbourne" — pill "Text", "AaBb", "123" — sampel "The five boxing wizards jump quickly."
- "Bookplate" — sampel "Sphinx of black quartz, judge my vow." (di screenshot "Sphinx of black quartz," terpotong di tepi viewport, lanjut "judge my vow.")
- "Schoolbook Sans" — sampel "Both fickle dwarves jinx my pig quiz."
- "Gift Tag Caps" — sampel "PACK MY BOX WITH FIVE DOZEN LIQUOR JUGS."
- "What you get"
- "Each font is provided in OTF & WOFF formats and contains over 300 carefully kerned glyphs including symbols, punctuation and all European accents"
- "Ideas"
- "There's lots of ways to use Alder Systems 719 — here are a few ideas to give you some inspiration"
- Kartu ide: "Website headings", "Prints & packaging", "Illustration text", "Comic captions"
- "Buy the Alder Systems 719"
- "The Alder Systems 719 Pack — Includes royalty-free use of the Alder Systems 719 in an unlimited number of personal or commercial projects — $29 — Price excluding any sales tax"
- "The Alder Systems 719 Club — Immediate access to existing Alder Systems 719 and any new Alder Systems 719 — one new font arriving every month — $79/year — Price excluding any sales tax"
- "or purchase Alder Systems 719 individually"
- "Stay updated"
- "Want to find out when new Alder Systems 719 are released? Go here to add your details and get updates straight to your inbox"
- "If you have any questions, comments, feedback or need help with the Alder Systems 719, please get in touch at hello@aldersystems719.example"
- "Made by James Shedden"

## 8. Animasi

- Load 1, load 2, dan final reload identik di screenshot, tanpa video, slideshow, jam, atau elemen bergerak.
- Hover, ronde 1: hover "$29" lalu "$79/year" — tidak ada perubahan terlihat pada pill mana pun.
- Hover, ronde 2: hover "Buy the Alder Systems 719" di atas — tidak ada perubahan; hover pill "AaBb" Comet Sans — teks sampel tidak berubah dan pill tidak berubah.
- Tidak ada loader, sticky, video, atau slideshow yang teramati.

### 8A. Tabel per-animasi

Tidak ada baris §8A — tidak ada kandidat animasi yang teridentifikasi (semua hover tanpa perubahan, tanpa loader/sticky/video/slideshow).

Terverifikasi: 0 animasi.

## 9. Halaman kedua

- Toko Gumroad — https://aldersystems719.example — EKSTERNAL (tautan "or purchase Alder Systems 719 individually"). Didokumentasikan saja, TIDAK dibangun sebagai view.
- Terlihat di sana: "Alder Systems 719"; "Get updates on any new hand drawn Alder Systems 719 straight to your inbox"; kolom email "Your email address" dengan tombol "Subscribe" (tidak diisi); "Products" / "Posts"; kartu produk "The Alder Systems 719 Pack — SAR 108.84", "Hamburger — SAR 56.30", "Gift Tag Caps — SAR 56.30", "Schoolbook Sans — SAR 56.30".
- Anomali di halaman Gumroad: judul kartu terpotong di tepi kartu ("GIFT TAG CAP", "Schoolbook San") dan gambar produk masih loading (placeholder samar) saat ditangkap; baris kartu kedua di bawah lipatan dengan judul tidak terlihat.
- Tidak ada halaman kedua internal.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Teks kartu ide sebagian terpotong di tepi kartu/viewport saat ditangkap, termasuk fragmen "Superchar[ge]", "your email", "Stay focused and get more do[ne]", "YOU DON'T WIN FRIENDS with SALAD", "“Hey!”, shoute[d] Apple unsure", "FOX & DOG — Can I jump over you? It's for a thing." — tanda kurung siku di sini menandai bagian yang terpotong, bukan copy situs. Laporan observasi tidak mengatribusikan fragmen-fragmen itu ke kartu tertentu, jadi di build hanya bagian yang terlihat yang dibangun, apa adanya, dalam satu baris di bawah grid kartu tanpa atribusi kartu.
- Sampel font "Bookplate" terpotong di tepi viewport di screenshot ("Sphinx of black quartz," lalu "judge my vow."); di build kalimat pangram ditulis lengkap seperti di atas.
- Sampel font hand-drawn di situs asli adalah gambar (`.font-preview__image`, `.product-title-image` 165px), bukan webfont — di build sampel pangram dibangun sebagai teks dengan font generik, bukan gambar asli.
- Warna di build memakai warna bernama umum sebagai aproksimasi (merah koral → "coral", band krem pucat → "beige", outline pill abu muda → "lightgray"); ini aproksimasi, bukan nilai terukur situs. Nilai terukur hanya ada di section INSPEKSI TERMINAL.
- Tidak ada stand-in durasi: §8A 0 baris, tidak ada animasi di build, tidak ada angka waktu yang dipakai.
- Tautan "Buy the Alder Systems 719", "or purchase Alder Systems 719 individually", dan "Go here" dibangun sebagai tautan mati (data-dead); halaman Gumroad tidak dibangun.

## 12. Yang TIDAK direplika / tidak teramati

- Tidak ada teks cookie di homepage. Di halaman kedua Gumroad hanya baris privasi kecil ini yang terlihat: "We'll use your email to send you updates. See our Privacy Policy." — teks ini TIDAK dibangun di build (hanya didokumentasikan di sini).
- Tidak ada banner cookie, pop-up newsletter, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
- Gambar produk dan gambar kartu ide asli: aset gambar; di build diganti placeholder berlabel "[GAMBAR] ...".
- Tidak ada halaman/konten lain di luar homepage dan toko Gumroad eksternal — tidak ada yang dibangun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~14:40 Makkah (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 19.011 byte, 0,56 detik. Judul: `Alder Systems 719`. CSS utama: `style.css` (https://aldersystems719.example), HTTP 200, 4.958 byte. Satu-satunya JS: `https://aldersystems719.example` (eksternal, tidak diunduh — bukan CSS situs). 0 atribut `style=""` inline di HTML.

- Durasi/easing/keyframes: TIDAK ADA SAMA SEKALI — tidak ada `transition`, `animation`, atau `@keyframes` di style.css maupun HTML.
- Font: `Inter` (woff2 Regular + Bold, lokal `Alder Systems 719/`); stack body/heading `Inter, -apple-system, BlinkMacSystemFont, Helvetica, Arial, sans-serif`. Sampel font hand-drawn adalah gambar (`.font-preview__image`, `.product-title-image` 165px), bukan webfont.
- Warna token: `#E86457` (heading/tombol/link, merah koral), `#DA5A4E` (hover/border produk), `#2D2D2D` (teks body), `#BCB0AF` (pill/toggle, teks kecil), `#F8F4F1` (band krem pucat), latar `white`.
- Radius: `.btn` 25px; `.font-preview__toggle` 10px; `.product__contents` 5px.
- Ukuran teks: h2 20px (600, `#E86457`); h3 16px; p 16px, line-height 1.5; `.font-preview__toggle` 12px; `.pricing-disclaimer` 12px; `.product-button` 16px.
- Container/grid: `.container` padding 30px 20px, text-align center; pada ≥740px lebar 600px, padding 40px 20px; p/`.font-previews` max-width 460px; `.product` 50% berdampingan ≥740px.
- Breakpoint: 400px, 445px, 740px (semua `min-width`).
- Hover (tanpa durasi): `a:hover` `#DA5A4E` tanpa underline; `.btn:hover` `#DA5A4E`; `.btn:active` turun 2px (`top: 2px`, `box-shadow: none`); `.font-preview__toggle.is-active` latar `#BCB0AF`, teks putih — semua perubahan instan, tanpa transition.
- Inline style: tidak ada.
- CATATAN PEMETAAN §8A: §8A laporan 0 baris — tidak ada kandidat animasi. TERPETAKAN: tidak ada. Tidak ada nilai durasi/easing/keyframe di CSS yang bisa dipetakan ke baris §8A mana pun. Konsisten dengan observasi (semua hover tanpa perubahan terlihat, tanpa loader/sticky/video/slideshow).
