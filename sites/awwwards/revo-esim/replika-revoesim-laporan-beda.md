# Laporan Beda — Nori Pantry Group

- **URL:** https://noripantrygroup.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-30-awwwards (laporan-inspeksi-batch-30.md) + replika-revoesim-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://noripantrygroup.example) sebagai view utama: header hitam (logo "Nori Pantry Group" + nav + "Log In" + keranjang + "USD" + "English"), hero hitam ("Global Nori Pantry Group for International Travel" + "Skip roaming fees. Instant activation" + checklist berputar + badge "SECURE CHECKOUT" + kartu "• LIVE PRICING" / "Unlimited Nori Pantry Group Data"), Destinations (12 kartu negara + "Explore All Destinations →"), "Nori Pantry Group / PRICE INTELLIGENCE" (tabel 3 baris + badge keunggulan), "• INSTANT RECHARGE / Top Up your Nori Pantry Group" (3 langkah + input ICCID + "Search"), plan global (6 plan + "BUY NOW"), "Why Nori Pantry Group" (6 fitur), "How it works" (3 langkah + mock perangkat), Reviews (10 reviewer ★★★★★ + kontrol "Anterior" / "Siguiente"), FAQ (6 tanya-jawab), dan footer ("© 2026 Nori Pantry Group. All rights reserved.").
- Build juga mereplika HALAMAN KEDUA "Destinations" (https://noripantrygroup.example) sebagai view terpisah dalam satu file: heading "Best Nori Pantry Group Plans 2026" / "Find Your Destination" + pill "• 200+ DESTINATIONS" + 4 pill fitur + "Check full compatibility →", "Global Nori Pantry Group Plans" (search + 38 entri contoh), seksi guide (Single Country / Regional / How to Install / FAQ 5 pertanyaan / kontak WhatsApp +66 94 354 9785), dan footer yang sama.
- §8A spek ↔ prompt final: IDENTIK (prompt final meng-embed file spesifikasi yang sama; diverifikasi byte-per-byte).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Kartu "LIVE PRICING" | Di capture pertama menampilkan "Loading plans…" dengan spinner pink, lalu memuat penawaran Thailand $10.30 | Kartu menampilkan "Loading plans…" + spinner saat load, lalu berganti ke penawaran Thailand $10.30 | Keadaan loading dipertahankan; waktu transisi adalah implementasi, bukan durasi teramati. |
| 2 | Checklist hero | Berputar satu baris dalam satu waktu; hanya "Easy Setup" yang terlihat di screenshot; baris "Stay connected from $0.11/day" muncul dua kali di teks halaman | Checklist berputar menampilkan 5 baris bergantian (termasuk duplikat "Stay connected from $0.11/day" seperti di teks halaman) | Urutan rotasi tidak terverifikasi; baris ditampilkan sesuai daftar teks halaman. |
| 3 | Tabel PRICE INTELLIGENCE | Baris tabel hanya dimuat saat di-scroll ke viewport | Baris tabel ditampilkan setelah seksi masuk viewport (via IntersectionObserver) | Perilaku load-on-scroll dipertahankan. |
| 4 | Kontradiksi SAVE | Badge headline (51% vs Airalo, 45% vs Ubigi, 51% vs Saily) vs angka SAVE per baris (Airalo 62%/45%/46%, Ubigi 53%/40%/41%, Saily 62%/45%/46%) | Kedua set ditampilkan di tempatnya masing-masing, plus catatan kontradiksi di bawah tabel | Tidak direkonsiliasi. |
| 5 | Klaim "$0.11/day" | Klaim hero "$0.11/day" vs plan termurah $1.49/7 hari (sekitar $0.21/day) vs Unlimited Thailand $10.30/7 hari | Ketiga angka ditampilkan di tempatnya masing-masing, plus catatan tanpa rekonsiliasi | Tidak direkonsiliasi. |
| 6 | Reviews | 10 reviewer ★★★★★; body review terpotong (tidak dikutip); kartu terpotong di tepi kiri/kanan viewport | 10 kartu nama + ★★★★★ tanpa body, dalam strip horizontal yang bisa di-scroll; kontrol "Anterior" / "Siguiente" data-dead | Body review tidak dikarang; efek klik kontrol tidak teramati. |
| 7 | FAQ homepage | Keenam jawaban tertutup (chevron-down) di screenshot | Keenam tanya-jawab ditampilkan semua sekaligus | Perilaku mengembang/menutup tidak teramati, jadi tidak ditebak. |
| 8 | Grid Destinations | Grid alfabetis 200+ destinasi; hanya 38 entri contoh yang tercatat di laporan | 38 entri contoh ditampilkan + catatan grid lengkap 200+ tidak tercatat | Tidak ada harga negara yang dikarang. |
| 9 | FAQ halaman Destinations | Lima pertanyaan tertutup; pertanyaan-pertanyaannya TIDAK tercatat | Seksi FAQ ditampilkan dengan catatan "lima pertanyaan tertutup — pertanyaannya tidak tercatat" | Tidak ada pertanyaan yang dikarang. |
| 10 | "How to Install Your Nori Pantry Group Plan" | Kalimat terpotong di "receive your QR code by email," | Kalimat ditampilkan sampai titik potong + penanda "[terpotong di sini]" | Tidak dilengkapi. |
| 11 | Bendera negara | Thumbnail bendera di kartu destinasi | Label "[bendera]" pada tiap kartu (panel deskriptif) | Tanpa aset eksternal; tidak ada gambar yang dikarang. |
| 12 | Mock perangkat | "SN: 4K7X9-QW22P", "IMEI: 35612308445210", "EID: 89043051234567890", "✓ Nori Pantry Group Compatible", mock QR code | Ditampilkan sebagai panel mock dengan teks yang sama + kotak "[QR code]" | Teks mock disalin persis. |
| 13 | Warna | Header/hero hitam, seksi putih, pink panas sebagai aksen, glow magenta/pink di hero | Nama warna CSS deskriptif saja (black, white, hotpink, magenta, grey, dimgrey, lightgrey) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 14 | Harga | Kartu LIVE PRICING Thailand $10.30; 12 kartu negara "From $…"; tabel perbandingan; 6 plan global; 38 entri contoh Destinations | Semua harga ditampilkan persis di tempatnya | Tidak ada harga yang diubah atau ditambah. |
| 15 | Judul tab | Homepage "Global Nori Pantry Group for Travel | Instant Activation | Nori Pantry Group"; halaman Destinations "Best Nori Pantry Group Plans 2026 - 200+ Countries | Nori Pantry Group" | Judul tab berubah via JS saat ganti view (judul tab halaman kedua TIDAK dimasukkan sebagai heading di build) | Sesuai aturan: judul tab bukan konten build. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA body review — terpotong di observasi.
- TIDAK ADA pertanyaan FAQ halaman Destinations — tidak tercatat di laporan.
- TIDAK ADA grid lengkap 200+ destinasi — hanya 38 entri contoh yang tercatat.
- TIDAK ADA kelanjutan kalimat "How to Install Your Nori Pantry Group Plan" setelah "receive your QR code by email," — terpotong.
- TIDAK ADA halaman "Compatibility", "Guides", "Partners", "Nori Pantry Group Top Up", "Log In", FAQ, Blog, Contact, Privacy Policy, Terms & Conditions, Refund Policy, Cookie Policy, Opt-out — tidak dibuka saat observasi (link-nya data-dead).
- TIDAK ADA efek klik tab destinasi, search, "Explore All Destinations →", "EXPLORE Nori Pantry Group ↗", "VIEW ALL PLANS" / "CHECK COMPATIBILITY", selector plan / "BUY NOW", isi ICCID + "Search", kontrol carousel "Anterior"/"Siguiente", FAQ, "Log In" / keranjang / selector "USD" / bahasa, "Check full compatibility →", search Destinations, tombol support-chat headset, link footer — semua data-dead karena efek kliknya BELUM TERAMATI.
- TIDAK ADA pembelian/checkout — tidak dilakukan saat observasi.
- TIDAK ADA isi halaman di balik login — tidak ada login yang dibutuhkan.
- TIDAK ADA versi tablet/mobile — hanya desktop yang teramati (not verified).
