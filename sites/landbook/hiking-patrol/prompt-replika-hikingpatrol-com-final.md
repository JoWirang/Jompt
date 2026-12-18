# Prompt Replika 1:1 — Kopi Senja North (kopisenjanorth.example)

Replika situs Kopi Senja North (gabungan No. 311) secara 1:1 dari spesifikasi di bawah ini. Ikuti spesifikasi persis apa adanya: teks verbatim termasuk typo, warna dideskripsikan dengan kata-kata (jangan karang kode hex atau nama font), durasi animasi hanya yang terukur ("tidak tercatat" bila tidak terukur), jangan tambah elemen yang tidak ada di spesifikasi, jangan replika banner cookie/privasi atau pop-up (teksnya hanya ada di §12 spesifikasi).

---
# Spesifikasi Replika 1:1 — Kopi Senja North (kopisenjanorth.example)

- Nomor gabungan: 311 (DPS-500 #111)
- Sumber: Landbook
- Jenis: E-commerce / Fashion
- URL: https://kopisenjanorth.example
- Diobservasi live: Jumat 27 November 2026, sekitar 15:48–15:58 UTC (18:48–18:58 Asia/Riyadh). Homepage dimuat 2× (muat ulang kedua pukul 16:49), di-scroll penuh atas-bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka.
- Status: hidup, tidak butuh login.

## 1. Identitas

- Nama situs: Kopi Senja North
- Deskripsi: merek gaya hidup Norwegia yang didirikan di Oslo oleh Wai Tsui; pakaian teknis untuk gerakan sehari-hari, antara kota dan alam luar.
- Bahasa tampilan: Inggris. Mata uang tampilan: USD/EN (pemilih "USD/EN" di header).

## 2. Peta Situs

- Homepage: https://kopisenjanorth.example
- Halaman kedua yang dibuka: About — https://kopisenjanorth.example
- Navigasi header: SHOP, STORIES, LOOKBOOK, COLLABORATIONS, ARCHIVE, SALE.
- Tautan footer: ABOUT, AW24, STORIES, COLLABORATIONS, RETAILERS, DETAILS, ADDRESSES, ORDERS, HELP, PRIVACY POLICY, COOKIE POLICY, TERMS OF SALE, RETURNS & EXCHANGES, SHIPPING INFORMATION.

## 3. Header & Navigasi

- Bar pengumuman di paling atas, teks berulang: "Free shipping on orders over €250 / $250 / £180".
- Header: kiri "SHOP STORIES LOOKBOOK COLLABORATIONS ARCHIVE SALE"; kanan "USD/EN LOGIN CART 0" dan sebuah simbol pencarian.
- Hover pada "SHOP" di header (2×): tidak ada menu dan tidak ada perubahan yang terlihat.
- Huruf: huruf kapital biasa yang sempit dan tinggi untuk wordmark dan judul; huruf kapital kecil biasa untuk navigasi; huruf biasa yang lebih besar untuk isi.

## 4. Hero

- Hero berupa grid selebar penuh berisi empat foto model dengan latar studio abu-abu sedang.
- Di kaki hero terdapat strip jam live, contoh: "16:49:20 Oslo Norway Friday 11.27.2026" — detiknya maju antar tampilan (16:49:20, lalu 16:49:34, lalu 16:50:xx), yaitu jam live yang berdetak.
- Latar: putih abu-abu sangat pucat; teks hitam; hijau tua dipakai untuk tombol ACCEPT pada banner cookie dan untuk mark logo.

## 5. Bagian Homepage

- "Top Pics" (judul terpotong di data halaman sebagai "Top Pics" / "AUTUMN WINTER 2025").
- "MORE IN STORIES".
- "SEE MORE".
- "Autumn Winter 2025".
- "NEW PRODUCTS".
- Urutan dan isi lengkap bagian-bagian lain di luar yang tercatat di atas tidak terverifikasi.

## 6. Produk

- Contoh produk yang terlihat:
  - "WAYPOINT 2200 NOK"
  - "EXPEDITION VEST 1990 NOK"
  - "FIELD JACKET 3490 NOK"
  - "BASEBALL CAP 590 NOK"
  - "THE NORTH FACE X Kopi Senja North"
  - "Fleece Cap 490 NOK"
- Hover pada kartu produk "WAYPOINT" (2×): foto berubah dari model yang memakai jaket menjadi tampilan depan datar dari jaket hitam itu sendiri, dan baris ukuran "XS S M L XL" beserta "Quick add" muncul di bawah produk. Ini adalah perubahan keadaan saat hover (state), bukan animasi gerak.
- Hover lain tidak menunjukkan perubahan.

## 7. Footer

- Judul kolom footer: "JOIN OUR COMMUNITY", "OUR BRAND", "ACCOUNT AREA", "LEGAL AREA".
- Tautan: "ABOUT", "AW24", "STORIES", "COLLABORATIONS", "RETAILERS", "DETAILS", "ADDRESSES", "ORDERS", "HELP", "PRIVACY POLICY", "COOKIE POLICY", "TERMS OF SALE", "RETURNS & EXCHANGES", "SHIPPING INFORMATION".
- "© 2026 • Kopi Senja North •"
- "Shipping to — Canada (CA) $"
- "Connect: Instagram"

## 8. Animasi & Interaksi

- Satu-satunya animasi yang terverifikasi adalah jam live di kaki hero (detik maju, terukur 1000 ms per detak).
- Strip pengumuman menampilkan teks yang sama berulang di sepanjang strip; tidak ada pergeseran maupun pergantian pesan yang teramati.
- Perubahan pada hover kartu produk (ganti foto, muncul baris ukuran dan "Quick add") terjadi seketika tanpa gerak yang teramati — dicatat sebagai keadaan hover, bukan animasi.
- Pop-up newsletter muncul saat scroll; pembukaannya tanpa gerak geser/pudar yang teramati — dicatat BELUM TERAMATI sebagai animasi.
- Hover "SHOP" tidak membuka menu apa pun. Tidak ada fade saat scroll yang terlihat; bagian-bagian sudah ada saat di-scroll ke sana.

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Jam live, detik maju | Otomatis, kaki hero | Terverifikasi | 1000 ms per detak |
| 2 | Strip pengumuman, teks pengiriman gratis berulang | Otomatis, atas halaman | BELUM TERAMATI | tidak tercatat |
| 3 | Ganti foto produk + baris ukuran / Quick add muncul | Hover, kartu produk WAYPOINT, Top Pics | BELUM TERAMATI | tidak tercatat |
| 4 | Pop-up newsletter muncul | Scroll / waktu di homepage | BELUM TERAMATI | tidak tercatat |
| 5 | Menu header "SHOP" terbuka | Hover, header | BELUM TERAMATI | tidak tercatat |
| 6 | Fade-in bagian saat scroll (mis. Top Pics, New Products) | Scroll, homepage | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 1 (No. 1). Belum teramati: 5 (No. 2, 3, 4, 5, 6).

## 9. Warna & Tipografi

- Latar: putih abu-abu sangat pucat. Teks: hitam. Aksen: hijau tua (tombol ACCEPT pada banner cookie dan mark logo). Hero: latar studio abu-abu sedang.
- Huruf: huruf kapital biasa yang sempit dan tinggi untuk wordmark dan judul; huruf kapital kecil biasa untuk navigasi; huruf biasa yang lebih besar untuk isi.
- Tidak ada kode warna hex dan tidak ada nama font yang dipublikasikan (described, no hex published).

## 10. Halaman Kedua — About

- URL: https://kopisenjanorth.example
- Judul: "About".
- Teks verbatim (dari halaman sebagaimana ditampilkan):
  - "From documentation to design, Kopi Senja North is a Norwegian lifestyle brand founded in Oslo by Wai Tsui. Inspired by Kopi Senja North and the outdoors, the project began in 2019 as a digital platform dedicated to observing and documenting outdoor lifestyle culture. In 2023, it evolved into a full-fledged brand, shaped by a commitment to exploration, functionality, and a deep connection to nature."
  - "Kopi Senja North creates technical apparel for everyday movement, designed to move seamlessly between the city and the outdoors. Guided by the needs of daily life, each garment is developed with quality materials, refined construction, and considered details that bring ease, comfort, and purpose to the wearer. The result is versatile, accessible clothing balanced between performance and aesthetics."
  - "Our design philosophy is rooted in timeless functionality. We create garments built to adapt to shifting conditions, changing seasons, and different environments. Each piece is carefully considered and made to endure, grounded in utility, purpose, and simplicity."
  - "Kopi Senja North is more than a brand. It is a tool for exploration, a point of connection with nature, and a quiet celebration of the enduring rhythms that shape how we live."
- Foto About di sebelah kiri masih memuat / kosong abu-abu pucat pada tampilan yang diambil.

## 11. Responsif & Batasan

- Hanya ukuran desktop yang diobservasi; tampilan lain (tablet/mobile) tidak terverifikasi.
- Tidak ada formulir yang diisi, tidak ada login yang dicoba.
- Semua foto produk dan foto hero direplika sebagai placeholder berlabel (tidak ada gambar asli yang dipakai).

## 12. Catatan — Tidak Terverifikasi / Hanya §12

- Banner cookie (kanan bawah, dibiarkan terlihat, tidak diterima atau ditutup). Teks: "We (kopisenjanorth.example) and selected third parties collect personal information and use cookies or similar technologies for technical purposes and, with your consent, for functionality, experience, measurement and “marketing (personalized ads)”." Tombol: "ACCEPT" (hijau tua), "REJECT" (abu-abu pucat), "Learn more and customize". Banner ini TIDAK direplika di build.
- Pop-up newsletter yang muncul saat scroll (bukan banner cookie): "JOIN OUR COMMUNITY / 10% OFF YOUR FIRST ORDER / SIGN UP TO OUR NEWSLETTER TO GET 10% OFF YOUR FIRST ORDER." Tombol "Subscribe" dan kolom email terlihat. Pop-up ditutup dengan kontrol tutupnya; tidak ada alamat yang dimasukkan. Pop-up ini TIDAK direplika di build.
- Jam live pada build memakai jam nyata zona waktu Oslo (Europe/Oslo) dengan format yang teramati; nilai jam pada laporan ("16:49:20") adalah contoh saat observasi, bukan nilai tetap.
- "Top Pics" / "AUTUMN WINTER 2025" tercatat sebagai judul yang terpotong di data halaman; bentuk lengkap judul tidak terverifikasi.
- Foto About yang masih memuat dicatat sebagai placeholder pada build.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://kopisenjanorth.example — dicek terminal 27 Nov 2026, homepage 630.753 byte, CSS 3 file, total 169.775 karakter.
- Font: SyndicatGrotesk (Regular 400 + Bold 700; file `SyndicatGrotesk-Regular.woff2` / `SyndicatGrotesk-Bold.woff2`; `font-family: SyndicatGrotesk,Helvetica,sans-serif`). File `*_Variable*.woff2`: tidak tercatat.
- Warna token: tidak ada token `--ds-`/`--v0-`/skema warna bernama; hex tersering di CSS: `#092924` (hijau gelap, 10×), `#fff` (16×), `#2ab408` (6×), `#f2f0ef` (3×), `#F9F8F6` (2×).
- Elemen utama: H1 tidak ada (0× `<h1>` di homepage). Inline `style="...transition..."`: 0. Form utama: search (`/search`), localization, cart/add. Container `max-w-[...]`: tidak tercatat.
- Durasi & easing:

| Elemen / nilai | Durasi | Easing | Sumber |
|---|---|---|---|
| `transition-duration` (utilitas Tailwind) | `.15s` (17×), `.2s` (3×), `.5s` (2×), `.1s` (1×), `.3s` (1×), `.7s` (1×) | — | `index.css` |
| `transition-timing-function` tersering | — | `cubic-bezier(.4,0,.2,1)` (23×) | `index.css` |
| `transition: background .2s ease-in-out` | `.2s` (2×) | `ease-in-out` | `index.css` |
| `pulse` | `2s` (2×) | `cubic-bezier(.4,0,.6,1)`, infinite | `index.css` |
| `dots` | `2s` | `ease-in-out`, infinite | `index.css` |
| `spin` | `12s` | linear, infinite | `index.css` |
| `pulse-animation` | `3s` | infinite | `index.css` |
| `shopify-rotator` / `shopify-dash` (library checkout Shopify) | `1.4s` | linear / `ease-in-out`, infinite | `accelerated-checkout-backwards-compat.css` |
| skeleton (library checkout Shopify) | `4s` | ease, infinite | `accelerated-checkout-backwards-compat.css` |

- Layout & mobile: grid Tailwind `grid-cols-1` / `grid-cols-2` / `grid-cols-3`, `lg:grid-cols-2`, `lg:grid-cols-4`, `md:grid-cols-5`; padding `px-4` (13×), `lg:px-0`; breakpoint `@media`: 640px, 768px, 1024px (50×), 1086px, 1380px, 1440px, 1536px; HP/tablet/desktop terbedakan lewat base / `md:` (768) / `lg:` (1024). Radius tersering: `.125rem`, `.25rem`. Font-size tersering: `.75rem`, `.875rem`, `.688rem`, `11px`.
- Yang BELUM TERAMATI: `--default-transition-duration` tidak tercatat; token warna bernama tidak tercatat; H1 tidak ada; durasi animasi elemen hero/produk tidak tercatat di CSS (hanya utilitas + keyframes di atas); `max-w-[...]` container tidak tercatat.
