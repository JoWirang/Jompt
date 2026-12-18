# Spesifikasi Replika 1:1 — Stillwater Goods Lab — https://stillwatergoodslab.example

Gabungan No. 360 (DPS #160, batch 32, Godly). Diobservasi live 27 Nov 2026 (17:01–17:08 UTC / 20:01–20:08 WIB, Env 1, 6 menit). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (About). Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner yang diterima/ditutup, tidak ada tombol yang diklik.

## 1. Identitas

- Nama situs: Stillwater Goods Lab
- URL: https://stillwatergoodslab.example
- Jenis: e-commerce (lilin wangi mewah).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; "Account Login" hanya tautan menu dan tidak dipakai.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Strip pengumuman hitam dan teks footer hitam, latar krem/beige pucat hangat, nuansa fotografi putih dan abu-abu biru gelap, teks hitam di seluruh halaman.
- Huruf elegan tegak bergaya serif untuk heading seperti "The Story of the Seasons" dan "An Introduction", dan huruf polos tegak bergaya sans untuk navigasi, tombol, dan label kecil.
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Strip pengumuman hitam di paling atas: "Free shipping on all UK orders." (berulang).
- Header: "Menu ▾" dan "Shop ▾" kiri atas, "Stillwater Goods Lab" di tengah, "Cart" kanan atas dengan ikon tas.
- Menu (setelah hover Menu): "Home" / "An Introduction" / "Making" / "Candle Care" / "Stories" / "Terms of Service" / "Refund policy" / "FAQ" / "Shipping & Returns" / "Account Login" / "Contact" / "Refund Policy" / "Press" / "Retailers".

## 4. Hero

- Foto lilin besar di kiri, catatan "Use left/right arrows to navigate the slideshow or swipe left/right if using a mobile device", dan teks "Use left/right arrows to navigate the slideshow".
- Tidak ada pergantian slide yang teramati tanpa klik.

## 5. Isi homepage

- Section "Featured collection" dengan dua produk: "No.4. Autumn Candle" / "SOLD OUT" dan "No.5. Winter Candle" / "SOLD OUT".
- Section "Bestsellers" — hanya heading, tidak ada produk terlihat di tampilan.
- Heading "Stillwater Goods Lab" dengan foto lilin.
- Section "The Story of the Seasons" dengan tiga gambar lilin (Autumn, Winter, Spring) dan tombol "Explore".
- Strip kutipan: "Flames, old and new: a flicker, a flirtation, a foundation, a family."
- Section "Shop our Collection" dengan gambar lilin.
- Grid Instagram berjudul "Follow us on Instagram @stillwatergoodslab" dengan tombol "Follow Us".
- Tidak ada harga di mana pun di homepage — kedua lilin unggulan ditandai "SOLD OUT" tanpa nominal di sampingnya, dan section "Bestsellers" tidak menampilkan produk atau harga di tampilan.
- Tombol/tautan/interaktif: "Menu ▾", "Shop ▾", "Cart", "Close", "Explore", "Follow Us", "Subscribe", "OK" (banner cookie — tidak diklik), tautan menu "Home", "An Introduction", "Making", "Candle Care", "Stories", "Terms of Service", "Refund policy", "FAQ", "Shipping & Returns", "Account Login", "Contact", "Refund Policy", "Press", "Retailers", "Instagram", "Spotify", "T&CS", "COOKIE POLICY", "PRIVACY POLICY", "REFUND POLICY".

## 6. Footer

- "Subscribe" / "By signing up to our newsletter you agree to our Terms & Conditions & Privacy Policy." / "Currency: GBP £".
- Tautan: "T&CS", "COOKIE POLICY", "PRIVACY POLICY", "REFUND POLICY", "© Stillwater Goods Lab 2026", "Instagram", "Spotify", "Subscribe".
- Banner cookie ada di bawah sepanjang waktu (lihat §12 — TIDAK direplika di build).

## 7. Halaman kedua — About (https://stillwatergoodslab.example)

- Judul halaman: "About Stillwater Goods Lab – Stillwater Goods Lab". Tidak ada strip pengumuman di halaman ini; header "Menu ▾" / "Shop ▾" / "About Stillwater Goods Lab" / "Cart".
- Verbatim: "Skip to content" / "Menu" / "Shop" / "About Stillwater Goods Lab" / "An Introduction" / "Flames, old and new: a flicker, a flirtation, a foundation, a family. Stillwater Goods Lab is built on the desire to bring people together. To bask in the joy of shared memories, of serendipitous connections, of time spent wisely. We believe that sharing moments with those important to us is the fuel that keeps a soul burning bright." / "Together" / "We value the quality of the time spent together, not just the big occasions or celebrations but the everyday, small moments that build our stories. Stillwater Goods Lab candles, with their distinctive scent signatures, are designed to set the scene and punctuate each chapter." / "Moments of slow living in a fast-paced reality." / "Togetherness is the ideal. At Stillwater Goods Lab this begins with our own community, by surrounding ourselves with passionate collaborators and sharing in their knowledge. We believe in the importance of good design and expert craftsmanship, so we take time to achieve it. Every element of our candles is considered and celebrates a slower and more mindful pace of creativity, captured in a refined and timeless object." / "Gather together. Set the scene." / "Shop candles" / tautan footer sama seperti homepage.
- Banner cookie masih ada di halaman About, dibiarkan (lihat §12).

## 8. Animasi

- Load (kedua load): instan, tanpa fade/slide/loader. Reload mempertahankan posisi scroll (halaman muncul kembali di section Instagram/footer).
- Scroll: lompatan instan; tidak ada fade-in atau slide-in.
- Hover (Shop dan Menu, masing-masing 2x): hover Menu membuka baris menu ("Home" / "An Introduction" / "Making" / "Candle Care" / "Stories" …) — sudah tampil di screenshot setelah hover, tanpa gerakan slide atau fade yang teramati, jadi dicatat sebagai perubahan keadaan instan, bukan animasi bergerak.
- Strip pengumuman mengulang "Free shipping on all UK orders." di sumbernya, tapi teksnya berada di posisi layar yang persis sama di load pertama, setelah reload, dan setelah hover — tidak ada gerakan scroll/marquee horizontal yang terdeteksi selama pengamatan.
- Catatan slideshow hero menyebut panah kiri/kanan, tapi tidak ada pergantian slide yang teramati tanpa klik.
- Banner cookie: statis.
- Durasi dari inspeksi terminal: CSS punya `marquee 45s linear infinite` tapi browser TIDAK melihat gerakan strip pengumuman — nilai 45s hanya dicatat di section INSPEKSI TERMINAL pada prompt.md, baris marquee §8A tetap BELUM dan strip di build STATIS. `landingFade 2s` / `image-loader` adalah efek loading, bukan gerakan teramati — terminal-only.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Page content appears on load | Load, homepage | BELUM TERAMATI (instant; no fade, slide or loader observed) | tidak tercatat |
| 2 | Content moves between sections on scroll | Scroll, homepage | BELUM TERAMATI (instant jumps; no fade-in or slide-in observed) | tidak tercatat |
| 3 | Menu row opens on hover | Hover, "Menu" | BELUM TERAMATI (opens instantly; no slide or fade observed) | tidak tercatat |
| 4 | Announcement strip text scrolls horizontally (marquee) | Auto, top announcement strip | BELUM TERAMATI (text in exactly the same screen position on first load, after reload and after hover; no horizontal movement detected) | tidak tercatat |
| 5 | Hero slideshow changes slide | Auto / arrows, hero | BELUM TERAMATI (no slide change observed without a click) | tidak tercatat |

Terdokumentasi: 0 animasi. Belum teramati: 5 animasi.

## 9. Alur

Homepage: klik "Menu ▾" (hover membuka baris menu) — tautan menu (tidak diklik saat observasi); klik "Explore" — halaman The Story of the Seasons (tidak diklik saat observasi); klik "Follow Us" — Instagram (tidak diklik saat observasi); klik "Subscribe" — newsletter (tidak diklik saat observasi, kolom tidak diisi). Halaman About: klik "Shop candles" — katalog (tidak diklik saat observasi). "OK" banner cookie tidak diklik.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- TIDAK ADA harga di mana pun (kedua lilin unggulan SOLD OUT tanpa nominal; section Bestsellers tanpa produk) — JANGAN karang harga; build menampilkan heading "Bestsellers" saja tanpa produk.
- Foto lilin dan grid Instagram adalah foto asli situs; build memakai placeholder abu-abu berlabel, tanpa gambar eksternal.
- Strip pengumuman di build STATIS (teks berulang tanpa gerakan), sesuai pengamatan browser — nilai `marquee 45s` dari CSS hanya ada di section INSPEKSI TERMINAL.
- Banner cookie TIDAK dibangun — teks lengkap hanya di §12.
- "Menu ▾" di build membuka baris menu secara instan saat hover (tanpa gerakan), sesuai pengamatan; tautan menu tidak berfungsi (data-dead).

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Banner cookie, verbatim: "Stillwater Goods Lab uses cookies, read our policy here." / "OK". Hadir di bawah pada homepage dan halaman About, dibiarkan utuh, tidak diterima maupun ditutup, sesuai instruksi. TIDAK PERNAH direplika di build.
- Nilai CSS terukur dari inspeksi terminal yang tidak teramati sebagai gerakan di browser: `animation: marquee 45s linear infinite` (45 detik); `animation: landingFade 2s` (fade-in landing, 2 detik); `animation: image-loader 2s .4s infinite` (2 detik, delay 0,4s); `animation: flicker 5s infinite`; `animation: spin .5s infinite linear` dan `spin .65s infinite linear` (0,5 / 0,65 detik) — hanya dicatat di section INSPEKSI TERMINAL pada prompt.md.
- H1 tidak ada di HTML mentah homepage (tidak tercatat — kemungkinan di-render JS / tidak ada H1 di homepage).
