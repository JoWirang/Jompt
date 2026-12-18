# Laporan Beda — Loom & Field Prime (replika vs situs asli)

- **URL:** https://loomfieldprime.example
- **JENIS SITUS:** Toko e-commerce skincare Australia / Selandia Baru (harga AUD) — Loom & Field Prime
- **Tanggal observasi:** 27 Nov 2026, 12:42–12:56 UTC (15:42–15:56 Asia/Riyadh), Env 1
- **Sumber:** laporan inspeksi DPS batch 20 (laporan-inspeksi-batch-20-dps.md) — bagian No. 297 — + replika-siha-com-au-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view About dalam file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Foto hero (wanita di depan cermin kamar mandi) kosong pada load pertama (blok cokelat karat polos), muncul setelah reload — perilaku load lambat | Panel placeholder berlabel yang langsung tampil (tidak mensimulasikan load lambat) | Tidak perlu diperbaiki — load lambat adalah perilaku, bukan animasi; jangan disimulasikan dengan fade-in | Low |
| 2 | Homepage | Gambar produk / bahan | Beberapa gambar kosong pada scroll pertama, muncul belakangan | Semua kartu produk memakai panel placeholder berlabel yang langsung tampil | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 3 | Homepage | Carousel OUR BRANDS | Tombol "Previous" disabled, "Next" aktif; perpindahan slide tidak diuji | Kedua tombol inert ("Previous" disabled, "Next" tidak memindah slide) | Uji klik Next di situs asli bila memungkinkan | Low |
| 4 | Semua | Semua | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (krem hangat, cokelat karat, cokelat gelap — bukan kode hex terukur); font memakai keluarga generik serif / sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 5 | Semua | Semua gambar | Foto/gambar situs asli (hero, produk, bahan, merek, dedaunan footer) | TANPA gambar asli sama sekali — build hanya teks, blok berwarna, dan panel placeholder berlabel | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 6 | Homepage | Footer | Latar footer berupa foto dedaunan cokelat karat | Latar footer blok warna cokelat karat polos (tanpa foto) | Ganti dengan tangkapan asli bila tersedia | Low |
| 7 | Homepage | Reload | Reload mempertahankan posisi scroll (kembali ke footer) | Reload build kembali ke atas (perilaku browser standar) | Tidak perlu diperbaiki | Low |
| 8 | Homepage | INGREDIENTS GLOSSARY | Hasil ekstraksi menampilkan nama bahan dua kali di tiap item ("Calendula Flower Calendula Flower …") — kemungkinan heading + awal deskripsi yang ikut terekstrak | Nama bahan ditulis sekali sebagai heading, deskripsi tanpa pengulangan nama di awal | Tidak perlu diperbaiki — nama tetap verbatim, hanya pengulangan ekstraksi yang tidak digandakan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Navigasi atas hero: logo "Loom & Field Prime" + tagline "Loom & Field Prime, Loom & Field Prime" / "Loom & Field Prime — rooted in nature." — Shop / Find Your Routine / Ingredients / About / Community / Book a Consult — keranjang "0".
- Hero: "A considered edit of skincare brands from Australia and New Zealand." — "Face and body care, selected through a corneotherapeutic lens. Supporting skin barrier function and long-term skin health." — "FIND YOUR ROUTINE".
- Kartu newsletter "WORLD OF Loom & Field Prime" menempel kanan bawah hero: "Join our community and receive $50 when you spend $250 or more.Offer available for a limited time." + "Enter your email" + "JOIN".
- BEST SELLERS 6 produk dengan harga AUD ($116 / $66 / $139 / $89 / $38.50 / $120) + tombol "Add to Cart".
- Find Your Routine, INGREDIENTS GLOSSARY (4 bahan), OUR BRANDS (13 merek, "Previous" disabled), SHOP (10 produk), COMMUNITY (3 artikel), "How is your skin feeling today?", footer lengkap.
- Footer "Serums" tercantum DUA KALI seperti di situs asli; tautan "hello@loomfieldprime.example" (tujuan mailto:hello@loomfieldprime.example) dicatat di About.
- Halaman About: "The World of Loom & Field Prime", penjelasan Corneotherapy, "Founder Story" (Lena Rowan), "Contact" / "Brand Partnerships", "Loom & Field Prime translates to wellbeing in Arabic".
- Situs ini TIDAK menunjukkan animasi terverifikasi sama sekali (0/8 di §8A) — build sama statisnya, tanpa gerakan apa pun.
- Tidak ada cookie banner dan tidak ada pop-up di build (sesuai situs asli).
- Tidak ada audio di build (tidak ada tag audio, tidak ada autoplay).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Perpindahan slide carousel "OUR BRANDS" (klik Next tidak diuji).
- Marquee, counter, loading screen, scroll fade/slide-in — tidak ada yang teramati.
- Kalimat-kalimat yang terpotong dalam ekstraksi (intro Best Sellers, alt gambar kuis, deskripsi bahan, deskripsi merek, artikel Community).
- Perilaku klik tombol "Add to Cart" / "JOIN" / "Take the Quiz" / "Explore range" — tombol inert di build.
- Tablet dan mobile: not verified.
- Lebar maksimum, padding sisi, dan radius sudut (tidak diukur).
