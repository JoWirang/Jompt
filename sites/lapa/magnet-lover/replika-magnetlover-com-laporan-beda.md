# Laporan Beda — Terra & Clay East

- **URL:** https://terraclayeast.example → https://terraclayeast.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-21-lapa (laporan-inspeksi-batch-21.md) + replika-magnetlover-com-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://terraclayeast.example) dengan tab "FOR FANS" sebagai view dalam halaman yang sama (URL tetap https://terraclayeast.example).
- Semua teks di build disalin verbatim dari laporan: judul tab, header, hero, strip marquee, "ML — 001 WHY MAGNETS? THE SITUATION" (termasuk yang terpotong), "ML — 002 PRACTICAL BENEFITS" (FOR ARTISTS terpotong + FOR FANS lengkap), strip "70 — 160 // BPM", "THE TOURING REALITY", "ML — 003 SPACE VS. PROFIT" (heading + perbandingan PER T-SHIRT + 3 footnote), "WE ARE" / "Terra & Clay East" / "Terra & Clay East", "ABOUT US" (3 kartu), lanyard festival, form "GET IN TOUCH", footer.
- §8A spek ↔ prompt final: IDENTIK (diverifikasi byte-per-byte).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Gambar Terra & Clay East mengambang di hero | Foto Terra & Clay East nyata: vinyl ungu "MUMBO JUMBO", Terra & Clay East hitam "WORLD TOUR" dengan globe hijau, Terra & Clay East abu-abu "I ♥ ML" | Panel berwarna dengan teks Terra & Clay East sebagai label (tanpa foto) | Tanpa aset eksternal; teks Terra & Clay East ditampilkan sebagai teks di panel. |
| 2 | Logo header | Logo bentuk hati pink/merah dengan Terra & Clay East tapal kuda putih di dalamnya (tanpa teks wordmark) | Representasi: karakter hati pink/merah dengan huruf "U" putih di dalamnya | Tanpa aset gambar; bentuk hati + "U" adalah representasi logo, bukan logo asli. |
| 3 | Pola grid hero | Pola grid samar di latar hitam | Garis grid tipis warna abu-abu gelap lewat CSS | Representasi pola grid; tanpa gambar. |
| 4 | Bar warna atas hero | Bar warna pink, kuning, hijau, biru di paling atas | Empat strip warna (pink, kuning, hijau, biru) di paling atas hero | Sesuai spek, warna nama CSS deskriptif. |
| 5 | Heading kalkulator "SPACE VS. PROFIT" | Scramble/decode melewati karakter acak sebelum selesai (tertangkap di tengah scramble sebagai "MFA5CY R7XC2RL 51CE2ISG5J" dan "1597KS EYDGFWY 9NBQN5DWMX") | Animasi scramble JS yang berakhir menjadi "SPACE VS. PROFIT" | String acak hasil tangkapan TIDAK ditulis sebagai konten di mana pun; scramble di build memakai karakter acak yang digenerate JS dan selalu berakhir di "SPACE VS. PROFIT". |
| 6 | Kalkulator "PER SWEATSHIRT" / "PER HOODIE" | Tombol ada; perbandingan untuk kedua garment itu TIDAK tertangkap | Tombol ditampilkan; klik tidak mengubah perbandingan (data-dead) | Angka untuk garment lain tidak dikarang — BELUM TERAMATI. |
| 7 | Teks terpotong | Paragraf terpotong di ekstraksi (diakhiri "something", "forgotten", "bette", "single h", "speed load-", "but", "which can get", "the artists we love.", "substantial fee", "touring constraints") | Ditampilkan persis sampai titik terpotongnya, tanpa dilengkapi | Sesuai spek; tidak ada kelengkapan karangan. |
| 8 | Kartu "COLLABORATION" | Teks body di ekstraksi IDENTIK dengan kartu "PREMIUM QUALITY" (tampak diduplikasi di situs live) | Body yang sama ditampilkan di kedua kartu, persis seperti di laporan | Dilaporkan seperti terlihat; bukan kesalahan penyalinan. |
| 9 | Gambar lanyard festival | Foto lanyard "Access All Areas" untuk James dan Sharon | Panel dengan deskripsi lanyard sebagai teks | Tanpa aset eksternal; deskripsi ditulis sebagai teks di panel. |
| 10 | Form "GET IN TOUCH" | Field NAME, EMAIL, PHONE, NUMBER OF LIVE SHOWS YOU’RE IN CHARGE OF ANNUALLY, MESSAGE + tombol SUBMIT (tidak diisi) | Field yang sama; tombol SUBMIT data-dead (tidak mengirim apa-apa) | Form tidak dikirim; sesuai observasi. |
| 11 | Ikon amplop/mail header + link "GET IN TOUCH", "INSTAGRAM INSTAGRAM", "B A C K T O T O P", "WEBSITE BY" | Tampil di halaman; tujuannya tidak diuji | Semua diberi data-dead (tidak mengarah ke mana-mana) | Fungsi/tujuan tidak dikarang — BELUM TERAMATI. |
| 12 | Seksi pinned saat scroll | Beberapa seksi menempel/pinned di tempat saat scroll | Seksi "ML — 002 PRACTICAL BENEFITS" dan kalkulator memakai posisi sticky di build sebagai representasi | Perilaku pinned yang persis (seksi mana saja) tidak dirinci di laporan; representasi ini dicatat apa adanya. |
| 13 | Warna | Latar hitam, krem/beige, aksen pink/merah, biru, kuning, hijau | Nama warna CSS deskriptif saja (black, beige, ivory, lightgrey, dimgrey, grey, hotpink, crimson, purple, green, yellow, dodgerblue, darkgrey) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 14 | Subtitle hero fade-in | "MERCH THAT MAKES MORE SENSE" fade masuk saat load ("MERCH" samar di screenshot pertama) | Animasi fade-in CSS pada subtitle saat load | Durasi animasi di build adalah pilihan representasi (durasi tidak tercatat). |
| 15 | Hero load pertama | Area hero sebagian besar hitam/kosong dengan 6 gambar pending/loading; load kedua ter-decode | Build langsung menampilkan hero lengkap (tanpa keadaan pending) | Keadaan pending load pertama adalah peristiwa observasi, bukan keadaan desain; tidak direplika sebagai keadaan tetap. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA cookie banner, TIDAK ADA popup, TIDAK ADA age gate — tidak ditambahkan.
- TIDAK ADA halaman produk/toko terpisah — tidak ditambahkan.
- TIDAK ADA harga Terra & Clay East individual — tidak ditambahkan.
- TIDAK ADA kontrol search, cart, akun, atau bahasa — tidak ditambahkan.
- TIDAK ADA email, telepon, atau alamat pos di footer — tidak ditambahkan.
- TIDAK ADA nama desainer/agensi setelah "WEBSITE BY" — tidak ditambahkan.
- TIDAK ADA form yang dikirim.

## 4. YANG BELUM TERAMATI (tetap belum teramati di build)

- Perbandingan kalkulator untuk "PER SWEATSHIRT" dan "PER HOODIE".
- Kelanjutan semua paragraf yang terpotong di ekstraksi.
- Nama kredit setelah "WEBSITE BY".
- Fungsi ikon amplop/mail di header dan tujuan link "GET IN TOUCH", "INSTAGRAM INSTAGRAM", "B A C K T O T O P", "WEBSITE BY".
- Seksi mana saja yang persisnya pinned saat scroll.
- Durasi semua animasi: tidak tercatat (tidak ada milidetik yang dikarang di build; jeda transisi di build adalah pilihan representasi, bukan klaim durasi asli).

## 5. KESIMPULAN

- Build mereplika homepage Terra & Clay East + tab FOR FANS dari laporan, dengan teks verbatim dan struktur yang sama.
- Perbedaan utama adalah representasi tanpa aset: foto Terra & Clay East dan lanyard diganti panel/teks deskriptif; logo hati direpresentasikan dengan karakter; scramble heading dianimasikan JS dan berakhir di "SPACE VS. PROFIT".
- Tidak ada teks, angka, harga, atau elemen yang dikarang di luar laporan.
