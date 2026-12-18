# Prompt Replika 1:1 — Bramble & Oak East — https://brambleoakeast.example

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
9. Halaman kedua yang eksternal didokumentasikan saja (URL), TIDAK dibangun. Halaman kedua internal (Shop /en/collections/all, URL berbeda tapi satu situs) didokumentasikan di §9 dan dibangun sebagai second view di file yang sama.

# Spesifikasi Replika 1:1 — Bramble & Oak East — https://brambleoakeast.example

Gabungan No. 592 (DPS batch 79, CSSDA; DPS #392). Diobservasi live 28 Nov 2026, browser cloud, desktop, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2× pada "Shop" dan "About", homepage dimuat ulang 1×, satu halaman kedua dibuka (Shop /en/collections/all). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang menutupi halaman. PARTIAL: ujung bawah/footer tidak tercapai (daftar produk berulang).

## 1. Identitas

- Nama situs: Bramble & Oak East
- URL: https://brambleoakeast.example
- Jenis: situs toko makanan kaleng/toples (produk gourmet Spanyol), satu homepage panjang + halaman Shop.
- Bahasa: Inggris (dengan opsi Es / En / Fr).
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Hero hijau terang dengan dua kaleng besar dan H1 "LA JOYA".
- Lalu daftar produk yang sangat panjang: tile foto/video, marquee nama produk berulang, baris harga dengan "ADD ITEM" dan kontrol jumlah "− 1 +"; panel foto di kiri dan blok footer merah di samping grid saat scroll berlanjut.
- Produk yang sama muncul dua kali saat scroll (daftar berulang); ujung bawah/footer yang jelas tidak tercapai.
- Urutan halaman: header — hero — daftar produk (tile + marquee "FRIED TOMATO" + strip marquee kuning + baris harga) — panel foto kiri — blok footer merah.

## 3. Warna

- Latar hero hijau terang; teks hitam; aksen merah (huruf "En", kaleng tomat).
- Header putih saat di-scroll.
- Strip marquee kuning; latar tile produk biru gelap.
- Blok footer merah.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Huruf sans-serif polos, besar, membulat; nama produk huruf kapital sans-serif.
- H1 "LA JOYA" huruf serif hitam besar, tersusun miring (staggered) di atas dua kaleng.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu kolom penuh lebar; hero terpusat dengan dua kaleng.
- Grid produk bertumpuk vertikal dengan panel foto tetap di kiri.
- Marquee selebar layar di antara tile produk.
- Blok footer merah muncul di samping grid saat scroll berlanjut.

## 6. Komponen

- Header: "Contact" "About" [logo] "Shop" / "Es / En / Fr" ("En" merah) / ikon keranjang.
- Hero: dua kaleng besar + H1 "LA JOYA" + kata samping "Bueno" / "de Verdad".
- Marquee "FRIED TOMATO" berulang; strip marquee kuning.
- Tile produk (foto/video) dengan nama, harga, kontrol jumlah "− 1 +" dan tombol "ADD ITEM".
- Panel foto kiri (pria berjaket kuning dengan kaleng bertumpuk).
- Blok footer merah: "Terms of service" / "Legal notice" / "Refund & shipping policy".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- H1: "LA JOYA" (huruf serif hitam besar, staggered, di atas dua kaleng)
- Kata samping: "Bueno" / "de Verdad"
- Header: "Contact" "About" "Shop" / "Es / En / Fr" ("En" merah)
- Harga terverifikasi: "Fried Tomato" "€4,95" "ADD ITEM"; "Chopped Artichoke" "€3,95" "ADD ITEM"; "Boneless Pickled Quail" "€18,36" "SOLD OUT"; "WHITE BEANS WITH BONELESS PICKLED PARTRIDGE" "€7,85" "ADD ITEM"
- Kontrol jumlah: "− 1 +"
- Marquee: "FRIED TOMATO" (berulang); strip kuning "…et products • Our Gourme[terpotong]"
- Label toples: "PERDIZ DESHUESADA con alubia blanca" / "LA JOYA" / "ALUBIA BLANCA" / "CON PERDIZ deshuesada" / "Hecho con ... en Castilla - La Mancha" [terpotong]
- Label kaleng: "TOMATE FRITO DE MURCIA" [terpotong] / "Artichoke hearts 12-14 pieces" [terpotong]
- Blok footer merah: "Terms of service" / "Legal notice" / "Refund & shipping policy"

## 8. Animasi

- Load: kaleng hero tampil dari sudut berbeda tiap load (label depan lalu label nutrisi belakang; kaleng tomat miring).
- Scroll: latar header hijau→putih saat daftar produk mulai.
- Scroll: strip marquee kuning, teks bergerak horizontal.
- Scroll: tile produk + panel foto kiri slide/berganti saat grid di-scroll.
- Hover 2× pada "Shop" dan "About": tidak ada perubahan.
- Tidak ada durasi animasi yang terukur dari observasi browser — semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Load — kaleng hero tampil dari sudut berbeda tiap load (label depan lalu label nutrisi belakang; kaleng tomat miring) | BELUM | tidak tercatat | Konten beda antar load, bukan animasi terverifikasi |
| 2 | Scroll — latar header hijau→putih saat daftar produk mulai | BELUM | tidak tercatat | Tukar warna/state, tanpa gerakan |
| 3 | Scroll — strip marquee kuning, teks bergerak horizontal | Terverifikasi | tidak tercatat | Teks marquee bergerak horizontal |
| 4 | Scroll — tile produk + panel foto kiri slide/berganti saat grid di-scroll | Terverifikasi | tidak tercatat | Tile produk dan panel foto kiri slide/berganti saat grid di-scroll |
| 5 | Hover "Shop"/"About" — tidak ada perubahan | BELUM | tidak tercatat | Di-hover 2×; tidak ada perubahan pada kedua pass |

Terverifikasi: 2 animasi. Belum: 3 animasi.

## 9. Halaman kedua

- "Shop" → https://brambleoakeast.example
- Isi yang terlihat: header kini putih dengan "Shop" merah, "Contact" "About" hitam, "Es / En / Fr", ikon keranjang; hero hijau "From the garden" / "TO" (kecil, dengan tanda hati) / "your home"; "Bueno" kiri, "de Verdad" kanan; tombol "×" berlingkar di kanan atas; di bawahnya tile produk berupa tangan bersarung chainmail memegang kaleng. Tidak ada harga yang terlihat di screenshot itu.
- Halaman Shop ini dibangun di build sebagai second view di file yang sama (klik "Shop"; tombol "×" kembali ke homepage).
- Tidak ada halaman lain yang dibuka.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- PARTIAL: ujung bawah/footer homepage TIDAK tercapai (daftar produk berulang) → §12.
- Hanya 4 harga yang terverifikasi (Fried Tomato €4,95; Chopped Artichoke €3,95; Boneless Pickled Quail €18,36 SOLD OUT; WHITE BEANS WITH BONELESS PICKLED PARTRIDGE €7,85). Harga lain TIDAK terverifikasi → §12.
- Teks label kaleng/toples ("PERDIZ DESHUESADA con alubia blanca", "TOMATE FRITO DE MURCIA", "Artichoke hearts 12-14 pieces") adalah teks pada label/gambar — di build tampil sebagai teks pada placeholder kaleng/toples yang bersangkutan.
- Strip marquee kuning terpotong di layar ("…et products • Our Gourme[terpotong]") — hanya fragmen yang terlihat yang dibangun; bagian terpotong → §12.
- Kontrol jumlah "− 1 +" + tombol "ADD ITEM" di build statis (tanpa logika keranjang).
- Daftar produk berulang — di build keempat produk terverifikasi tampil dua kali, sesuai pengamatan.
- Kaleng hero tampil dari sudut berbeda tiap load (§8A BELUM) — di build statis, satu sudut saja.
- Latar header hijau→putih (§8A BELUM) adalah ganti state, bukan gerakan — di build diimplementasikan sebagai ganti class langsung tanpa transisi.
- Marquee dan tile slide di build diimplementasikan dengan durasi stand-in — durasi asli "tidak tercatat" di §8A, jadi nilai durasi di build adalah stand-in yang diungkap di sini dan di laporan-beda, bukan nilai terukur situs: marquee "FRIED TOMATO" 20 detik per putaran, strip marquee kuning 18 detik per putaran, tile/panel foto slide/fade in 0,6 detik.
- Tidak ada yang diketik; tidak ada tautan eksternal yang dibuka.

## 12. Yang TIDAK direplika / tidak teramati

- Harga selain keempat harga terverifikasi di §7 — tidak dikutip dan tidak dibangun.
- Section "HOW SPAIN'S TOP CHEFS COOK WITH OUR PRODUCTS" + nama chef + "© Bramble & Oak East 2026 Website by Guillaume" TIDAK terlihat di screenshot — tidak dibangun.
- Ujung bawah/footer homepage yang pasti — tidak tercapai di screenshot (daftar terus berulang) — tidak dibangun sebagai footer penutup.
- Bagian terpotong dari strip marquee kuning ("…et products • Our Gourme[terpotong]") — hanya fragmen terlihat yang dibangun; sisanya tidak dikutip.
- Tidak ada video yang terlihat bergerak; tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 ~05:58 Makkah (cara Moy: curl homepage 1× dengan User-Agent browser + unduh CSS + bedah python3). Homepage HTTP 200. Sumber CSS: tema Shopify `//brambleoakeast.example` (53.569 karakter) + CSS checkout Shopify (13.812 karakter) + 1 blok inline `<style>` (385 karakter). Stylesheet Swiper (`cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css`) TIMEOUT saat download — dicatat, bukan CSS tema; tidak di-retry.

- Durasi terukur (animation/transition):
  - `rotate-center` — 3.5s linear infinite both (bintang di `.marquee-product-stock__block .icon__star` dan judul kartu produk) dan 4s linear infinite both (bintang `.tile__marquee-star` di marquee, `.chef__star`, `.product-newest__star`); keyframes rotate(0) → rotate(360deg)
  - `slide-in` — 0.6s `cubic-bezier(.645,.045,.355,1)`; keyframes translateY(100%) → none — dipakai `.product__buy.is--mobile` dan `.marquee-product-stock` (hanya ≤1024px)
  - `insta-text` — 1.4s `cubic-bezier(.65,.05,.36,1)` alternate infinite; keyframes translateY(-8.5rem) ↔ translateY(8.5rem) — `.tile__instagram-text` (mobile: `insta-text-mobile`, ±3.8rem)
  - `MoveScaleUpInitial` + `MoveScaleUpEnd` / `MoveScaleUpEndRed` — 0.3s forwards + 0.3s forwards delay 0.3s, pada `.primary-button:hover span` (tombol utama, mis. ADD ITEM)
  - `body` — `transition:background-color .8s cubic-bezier(.65,.05,.36,1)`
  - `.header__link-logo` — `transition:color .8s cubic-bezier(.65,.05,.36,1)`
  - `.header__button-cart-quantity` — `transition:transform .35s cubic-bezier(.65,.05,.36,1)`
  - `.tile__block--photo-asset-hover` / `.collection__card-container--video` — `transition:opacity .25s ease-in-out`
  - `.product__accordion-info` — `transition:height .45s cubic-bezier(.65,.05,.36,1)`; kontennya `opacity .45s`
  - `.page__return-button` — `background-color .28s cubic-bezier(.215,.61,.355,1)`; `.chef__name` — `color .32s cubic-bezier(.65,.05,.36,1)`; `.chef:hover` — `background-color:#00cb70`
  - `.collection__card-container--img` / menu bawah — `transform .42s cubic-bezier(.65,.05,.36,1)`
  - `.main` — `transition:border-radius .5s cubic-bezier(.65,.05,.36,1)`; `.primary-button:hover:before` — `transform .4s cubic-bezier(.1,0,.3,1)`
  - `@keyframes marquee` — ADA: `0%{transform:translate(0)} to{transform:translate(-50%)}` — TETAPI tidak ada deklarasi `animation: marquee ...` (durasi) di CSS tema mana pun → gerak marquee digerakkan JS, durasinya tidak ada di CSS.
  - Utilitas: `transition-duration:.05s` (default Tailwind `.15s` tidak muncul; yang ada `.05s`).
- Easing: `cubic-bezier(.1,0,.3,1)`, `cubic-bezier(.215,.61,.355,1)`, `cubic-bezier(.645,.045,.355,1)`, `cubic-bezier(.65,.05,.36,1)`, ease, ease-in-out, linear.
- Font: `@font-face`: `Maison Neue` (font-primary), `Ambiant Variable`, `Ambiant Light Sans` (font-support-s), `Ambiant Light Spiky` (font-support). H1 = `<h1 class="header__title">` (aturan font-size spesifik H1 tidak terisolasi; ukuran teks umum: marquee 6.8rem desktop / 4.4rem ≤1024px, `.header` 6.8rem `Ambiant Light Sans`, harga produk 3.8rem, body 1.6rem; `html{font-size:.6944444444vw}` desktop, `2.6666666667vw` ≤1024px).
- Warna (hex): `--color-primary:#00EF84` (hijau hero), `--color-secondary:#EA3323` (merah), `--color-tertiary:#FFFF54` (kuning marquee), `#00cb70`, `#000`, `#fff`, `#121212`, `#d0d0d0`, `#dedede`, `#bfded0`, `#c2e0d3`, `#799086`, `#136f99`, `#1990c6`; inline: marquee `--background:#ea3323; --text-color:#000000` dan `--background:#ffff54`.
- Breakpoint: max-width 1023px / 1024px; min-width 1024px / 1025px; `width<=750px`.
- Border-radius: `.8rem`, `3.2rem`, `5rem`, `7rem`, `8px`, `10px`, `32px`, `50%`, `100%`, `0`; `.page` `border-top-left/right-radius:3rem`.
- Inline style elemen kunci: `body` `background-color:var(--color-primary)`; preloader fixed (huruf logo `opacity:0` per huruf, JS); `.tiles__container--left` `transform:translateY(-105%)`, `--right` `translateY(105%)` (posisi awal kolom tile, digerakkan JS saat scroll); `.hero__logo-container` `opacity:0` / `visibility:hidden` (awal, JS); tile video `min-height:79.0rem/72.0rem/48.0rem`; kartu produk `width:33.333333333333336%`.
- CATATAN PEMETAAN §8A: (1) load — kaleng hero tampil dari sudut berbeda tiap load → tidak terpetakan: tidak ada animasi CSS pada kaleng/logo hero (preloader + logo `opacity:0` awal digerakkan JS; sudut kaleng acak = JS). (2) scroll — latar header hijau→putih saat daftar produk mulai → kandidat: `body{transition:background-color .8s cubic-bezier(.65,.05,.36,1)}` — transisi latar halaman 0.8s. `.header` sendiri TIDAK punya `background`/`transition:background` di CSS, jadi 0.8s ini belum pasti milik perubahan header → kandidat, bukan TERPETAKAN. (3) scroll — strip marquee kuning, teks bergerak horizontal → tidak terpetakan (durasi): `@keyframes marquee` (translate 0 → -50%) ADA, tetapi TIDAK ADA durasi animasi marquee di CSS — gerak teks digerakkan JS. Kandidat pendukung: bintang di dalam marquee berputar `rotate-center` 4s linear infinite (`.tile__marquee-star`) — itu putaran ikon bintang, bukan gerak teks marquee. (4) scroll — tile produk + panel foto kiri slide/berganti saat grid di-scroll → tidak terpetakan: posisi awal tile `translateY(±105%)` ada sebagai inline style, gerakannya digerakkan JS (scroll) tanpa durasi CSS. Transisi `opacity .25s ease-in-out` pada `.tile__block--photo-asset-hover` adalah hover, bukan scroll → tidak dipetakan ke baris ini. (5) hover "Shop"/"About" — tidak ada perubahan → tidak terpetakan: tidak ada aturan `:hover` untuk link nav Shop/About (yang ada `.header__link-logo transition:color .8s` untuk logo, bukan link ini; observasi "tidak ada perubahan" konsisten dengan tidak adanya aturan hover).
- Ringkasan pemetaan 592: 0 nilai TERPETAKAN, 2 kandidat, 3 tidak terpetakan. Semua sel Durasi §8A tetap "tidak tercatat".
