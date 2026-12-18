# Laporan Beda — Nori Pantry Nine (replika vs situs asli)

- **URL:** https://noripantrynine.example
- **JENIS SITUS:** Toko e-commerce perawatan intim wanita (Nori Pantry Nine care)
- **Tanggal observasi:** 27 Nov 2026, 15:42–15:56 +03 (Asia/Riyadh), Env 1
- **Sumber:** laporan inspeksi DPS batch 20 (laporan-inspeksi-batch-20-dps.md) — bagian No. 299 — + replika-helloneycher-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view About sebagai halaman kedua di file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, navy gelap, biru muda, pink lembut, biru-abu pucat — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero + kategori + produk | Foto hero (tiga wanita memegang kotak produk), foto kategori, foto produk | Panel placeholder berlabel (foto hero, 4 kartu kategori, 6 kartu produk) — foto asli tidak direplika | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 3 | Homepage | Bestsellers | Carousel dengan tombol "Previous products" / "Next products"; transisi slide tidak dipicu oleh klik | Keenam produk tampil dalam satu set; tombol "Previous products" / "Next products" tampil tetapi inert (tidak menggeser) — efek geser tidak dibuat karena tidak terverifikasi | Uji klik carousel di situs asli bila memungkinkan, lalu terapkan efeknya | Low |
| 4 | Homepage | Reviews | Carousel dengan tombol "Previous reviews" / "Next reviews"; transisi slide tidak dipicu oleh klik | Ketiga review tampil dalam satu set; tombol tampil tetapi inert | Uji klik carousel di situs asli bila memungkinkan, lalu terapkan efeknya | Low |
| 5 | Homepage | Manifesto | Kata-kata "Deeply Attuned" tersusun tersebar — diduga ada animasi kata saat scroll, tetapi TIDAK ada pergerakan kata yang teramati langsung | Kata-kata tampil statis dalam tata letak tersebar (sesuai yang terlihat) — TIDAK dibuat sebagai animasi | Amati pergerakan kata di situs asli bila memungkinkan | Low |
| 6 | Homepage | Pop-up email | Pop-up "Enjoy 10% off your first order" muncul saat scroll pada load pertama dan meredupkan halaman | TIDAK ADA di build — teks lengkap hanya di spesifikasi §12 (konvensi: pop-up email tidak pernah direplika) | Tidak perlu diperbaiki — sudah sesuai konvensi | Low |
| 7 | Homepage | Comparison | Baris "Restores lasting moisture and сomfort" — huruf "c" pertama tampil sebagai karakter non-Latin di hasil ekstraksi | Baris ditampilkan dengan karakter non-Latin yang sama seperti di laporan, dengan catatan di spesifikasi §12 bahwa ini kemungkinan artefak ekstraksi | Konfirmasi tampilan layar aslinya bila memungkinkan | Low |
| 8 | Homepage | Semua teks | Beberapa deskripsi dan kutipan terpotong di hasil ekstraksi | Teks yang terpotong tetap terpotong di titik yang sama — tidak dilengkapi | Catat lanjutan teks dari situs asli bila tersedia | Low |
| 9 | About | Semua | Halaman About lengkap (paragraf "Health & Safety", "Science & Botanicals", "Integrity & Ethics", "Our formulas", gambar "Clinical study results", seksi Journal) | View kedua di file yang sama hanya berisi teks kunci yang tercatat di spesifikasi §7.15 — bagian yang terpotong tidak dilengkapi; gambar "Clinical study results" diganti placeholder berlabel | Tidak perlu diperbaiki — hanya teks kunci yang tercatat di laporan | Low |
| 10 | Semua | Semua | Durasi / easing animasi persis | Tidak ada animasi terverifikasi di situs ini (§8A: 0 Terverifikasi / 8 BELUM TERAMATI); tidak ada durasi yang tercatat | Tidak perlu diperbaiki — situs statis sejauh yang teramati | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Bar "FREE SHIPPING $40+" + navigasi "Nori Pantry Nine" | Shop, About, Journal | "Log In", "Cart ( 0 )".
- Hero: "Save up to 25% with subscription" + "Never run out of relief - subscribe" "for convenient deliveries and save up to 25%." + "Shop Now".
- Shop by category: 4 kartu ("Smiling woman over 45 Women 45+", "Woman holding an Odor Be Gone box BV and Odor", "Woman holding a Nori Pantry Nine Moisturizer box Postpartum", "Nori Pantry Nine product boxes stacked Bundle and Save").
- Manifesto "Deeply Attuned" dengan kata-kata tersebar verbatim.
- Bestsellers: 6 produk dengan rating dan harga verbatim ("Starting at$35.97" tanpa spasi, dst.) + tombol "Add" di tiap kartu.
- "Why our products work" + "Clinically studied, Hormone free, Microbiom friendly, Third party tested" [sic].
- "We built the brand we couldn't find." + comparison "We're not like other Nori Pantry Nine products" (baris-baris yang tercatat).
- Reviews "In your words": 3 review (Victoria, Los Angeles; Emilly, Chicago; Melissa, San Francisco).
- Journal: 4 artikel dengan Nori Pantry Nine dan kategori verbatim.
- Featured product "More loving maintenance. Less crisis control." ("Dry No More", "$55.97").
- "Follow us" "@noripantrynine" + newsletter + footer (Info / Shop / Social + logo pembayaran VISA, Mastercard, American Express, Discover, Diners Club, JCB, PayPal, Apple Pay, Google Pay, Shop Pay, Venmo, Meta Pay).
- Tidak ada animasi di build — sesuai §8A (0 Terverifikasi).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Pergantian slide carousel Bestsellers dan Reviews (tombol tidak diklik saat observasi).
- Pergerakan kata-kata manifesto "Deeply Attuned" saat scroll.
- Marquee, counter, loading screen.
- Perilaku klik "Add", "Shop Now", "Log In", "Cart ( 0 )", dan pengiriman form newsletter.
- Tablet dan mobile: not verified.
- Lebar maksimum, padding sisi, dan radius sudut (tidak diukur).
