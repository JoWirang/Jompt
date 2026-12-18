# Laporan Beda — Meridian Studio Systems

- **URL:** https://meridianstudiosystems.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-29-awwwards (laporan-inspeksi-batch-29.md) + replika-units-gr-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://meridianstudiosystems.example) sebagai satu halaman dengan menu vertikal kiri: preloader (layar krem + logo rumah kuning), popup promo kuning ("ΜΟΝΟ ΓΙΑ ΛΙΓΟ" — menutupi hero sampai X diklik), banner cookie hitam ("We use Cookies!" + "Accept All" / "Reject All" / "Manage Preferences"), header ("Meridian Studio Systems." + "Meridian Studio Systems Meridian Studio Systems" + 4 tile menu + "Book your Unit" + "English" + ikon sosial), hero ("Το σπίτι σου, ο δικός σου κόσμος." + subteks + "Find your Unit" + tombol panah bundar), "Meridian Studio Systems" (2 kartu: "Meridian Studio Systems Theatro" dan "Meridian Studio Systems Parkside"), "Our way of living" ("All-Inclusive Living" — carousel horizontal), "Community" ("Community Living Spaces" + 4 tile), "Γιατί να έρθεις στο Meridian Studio Systems?" (3 alasan), dan footer ("Join our newsletter" + "© 2026 KORPO Development" + "Web design by Big Horror. Code by Lemonjelly" + link).
- Build juga mereplika HALAMAN KEDUA "Meridian Studio Systems Parkside" (https://meridianstudiosystems.example) sebagai view terpisah dalam satu file: hero ("Meridian Studio Systems Parkside" + "Φοιτητική διαμονή στο Meridian Studio Systems Parkside" + body + lokasi + kontak), "Κοντά σε όσα χρειάζεσαι" (teks + 6 jarak), 4 tipe kamar dan harga (Kick / Boost / Flex / Vibe), panel detail Boost (deskripsi + "Ενοίκιο all-inclusive" + daftar termasuk + catatan asterisk), "Community Living Spaces", dan kutipan FAQ.
- §8A spek ↔ prompt final: IDENTIK (prompt final meng-embed file spesifikasi yang sama; diverifikasi byte-per-byte).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Preloader | Layar krem dengan logo kecil kuning berbentuk rumah di tengah, lalu homepage fade in (kedua load identik) | Overlay krem dengan bentuk rumah kuning (CSS) yang memudar setelah beberapa saat | Keadaan loading dipertahankan; waktu transisi adalah implementasi, bukan durasi teramati. |
| 2 | Popup promo | Popup kuning besar di tengah, menutupi hero sampai X diklik; tombol "Δες τα Meridian Studio Systems" (efek kliknya BELUM TERAMATI) | Popup kuning tampil saat load; X menutup popup; "Δες τα Meridian Studio Systems" data-dead | Satu-satunya interaksi popup yang teramati (klik X) dipertahankan. |
| 3 | Banner cookie | Banner hitam membulat, tengah bawah, tetap terlihat di setiap halaman, menutupi tengah teks footer/hero di screenshot; tombol-tombolnya tidak pernah diklik | Banner hitam tampil di kedua view; semua tombol dan X data-dead | Banner tidak pernah ditutup di build — sesuai observasi (dibiarkan apa adanya). |
| 4 | Foto hero & ilustrasi | Foto kamar mahasiswa terang (sofa biru, lampu lantai kuning, kursi oranye); foto kamar Parkside (langit-langit ungu, poster "Sipping semesters away" dan "Living and studying in Athens") | Panel deskriptif ("[foto: kamar mahasiswa terang — sofa biru…]", "[foto: kamar dengan langit-langit ungu…]") | Tanpa aset eksternal; tidak ada gambar yang dikarang. |
| 5 | Carousel "All-Inclusive Living" | Bergerak horizontal saat scroll; panel oranye slide masuk dari kiri; teks terpotong di tepi di tengah scroll ("e Unit. / entire universe.") | Strip horizontal yang bisa di-scroll dengan 2 panel; heading penuh "One Unit. An entire universe." ditampilkan | Heading penuh adalah yang terkonfirmasi dari teks halaman; keadaan terpotong adalah keadaan tengah-scroll, dicatat di spek §12. |
| 6 | Heading hero Parkside | Terpotong di tengah oleh banner cookie di screenshot ("Φοιτητική διαμονή / στο Meridian Studio Systems Pa…") | Heading penuh "Φοιτητική διαμονή στο Meridian Studio Systems Parkside" ditampilkan, dengan catatan terpotong | Teks penuh terkonfirmasi dari halaman; keadaan terpotong dicatat di spek §12. |
| 7 | Kontradiksi harga | Kartu homepage Parkside "Από 550€ / μήνα" vs halaman Parkside Kick "Από 640€ / μήνα" (Boost 690€, Flex 740€, Vibe 790€) | Kedua angka ditampilkan di tempatnya masing-masing, plus catatan kontradiksi di bawah kartu homepage | Tidak direkonsiliasi. |
| 8 | FAQ Parkside | Hanya kutipan jawaban yang tercatat (deposit, audiens, keamanan, booking); daftar pertanyaan lengkap BELUM TERAMATI | 4 kutipan ditampilkan dengan label topik dari laporan + catatan hanya kutipan yang tercatat | Tidak ada pertanyaan FAQ yang dikarang. |
| 9 | Submenu Meridian Studio Systems | Klik "Meridian Studio Systems" membuka submenu "Αθήνα / Meridian Studio Systems Parkside" dan "Πειραιάς / Meridian Studio Systems Theatro" | Submenu dibuka/tutup saat tile diklik; "Αθήνα / Meridian Studio Systems Parkside" pindah ke view Parkside; "Πειραιάς / Meridian Studio Systems Theatro" data-dead | Halaman Theatro tidak dibuka saat observasi, jadi link-nya data-dead. |
| 10 | Warna | Latar krem/off-white, heading hitam, blok warna datar jenuh (biru, kuning, oranye, hijau, ungu), banner cookie hitam | Nama warna CSS deskriptif saja (beige, black, white, blue, yellow, orange, green, purple, dimgrey, lightgrey, gold) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 11 | Harga | Kartu homepage: Theatro "Από 690€ / μήνα", Parkside "Από 550€ / μήνα"; halaman Parkside: Kick 640€, Boost 690€, Flex 740€, Vibe 790€ per bulan | Semua harga ditampilkan persis di tempatnya | Tidak ada harga yang diubah atau ditambah. |
| 12 | Judul tab | Homepage "Αρχική - Meridian Studio Systems"; halaman Parkside "Meridian Studio Systems Parkside - Meridian Studio Systems" | Judul tab berubah via JS saat ganti view | Sesuai aslinya. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA halaman "Meridian Studio Systems Theatro" — tidak dibuka saat observasi (link-nya data-dead).
- TIDAK ADA daftar pertanyaan FAQ lengkap halaman Parkside — hanya kutipan jawaban yang tercatat di laporan.
- TIDAK ADA efek klik "Find your Unit", tombol panah bundar, tile "02 Our way of living" / "03 Community" / "04 Επικοινωνία", "Book your Unit", toggle "English", ikon sosial, "Δες τα Meridian Studio Systems", tombol-tombol cookie, link footer, "Join our newsletter", FAQ, dan "360 view" — semua data-dead karena efek kliknya BELUM TERAMATI.
- TIDAK ADA isi halaman di balik login — tidak ada login yang dibutuhkan.
- TIDAK ADA versi tablet/mobile — hanya desktop yang teramati (not verified).
