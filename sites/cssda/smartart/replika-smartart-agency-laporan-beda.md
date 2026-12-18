# Laporan Beda — Note & Type North

- **URL:** https://notetypenorth.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-20-gallery (laporan-inspeksi-batch-20.md) + replika-smartart-agency-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://notetypenorth.example) dengan halaman kedua Journal (https://notetypenorth.example) sebagai view terpisah dalam satu file.
- Semua teks di build disalin verbatim dari laporan: judul tab, browser check, start gate, header/menu, hero, "THE SCREEN IS NOT THE END OF IT", "FILM — WEB — VISUAL" (6 judul), 4 teks layanan lengkap + tag-nya, "Note & Type North IN PERSON", 2 kartu orang, seksi "JOURNAL" ("THOUGHTS, NOT NOISE" + 3 judul artikel), 3 baris awards, CTA "MAKE THE NEXT FRAME" / "START A PROJECT →" + kontak, footer, heading + sub-teks Journal, 3 artikel Journal (judul + kategori/tanggal).
- §8A spek ↔ prompt final: IDENTIK (diverifikasi byte-per-byte).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Hero video | Video layar penuh jalan; frame pembuka "Note & Type North" / "ONE BRAND. EVERY TOUCHPOINT." + 3 cabang + 3 panel; SETELAH RELOAD teks "REALITY WAS ONLY THE FIRST DRAFT" di atas frame bernuansa emas + "SCROLL" vertikal | Representasi statis: kedua teks hero ditampilkan bersamaan dalam satu frame (teks pembuka + "REALITY WAS ONLY THE FIRST DRAFT" di bawah panel) | Video asli tidak bisa direplika tanpa aset; kedua keadaan hero digabung dalam satu frame sebagai representasi. Ini perbedaan yang diketahui, bukan klaim bahwa keduanya tampil bersamaan di asli. |
| 2 | Tiga video "Unable to play media." | Tiga video di halaman terdaftar sebagai "Unable to play media." [disabled] di konten halaman — TIDAK teramati jalan | Tidak direpresentasikan sebagai elemen terpisah di build | Video mana saja yang dimaksud tidak teridentifikasi di laporan; tidak dikarang posisinya. |
| 3 | Browser check → start gate | Load pertama menampilkan browser check (judul tab "Checking your browser before accessing. Just a moment...", heading "Checking your browser before accessing notetypenorth.example", teks "Please wait for up to 5 seconds…" + cincin berputar, halaman putih); check sudah lolos saat diamati; lalu start gate hitam | Check tampil, lalu gate muncul otomatis setelah jeda singkat; klik START → gate fade, homepage masuk | Jeda di build adalah pilihan representasi (durasi tidak tercatat). Judul tab check tidak direplika sebagai judul tab build (judul tab build = judul situs). |
| 4 | Start gate | "Note & Type North" putih dengan "T" emas, garis emas tipis di atas dan bawah, tombol "START" samar; klik START memutar audio tanpa ucapan | Sama, tanpa audio | Audio tidak direplika (tanpa aset; audio jalan tanpa ucapan — dicatat di §8A sebagai terverifikasi). |
| 5 | Frame kartu film (6) | Frame nyata: tirai teater merah; bentuk seperti gigi biru di hitam; hutan berkabut hijau; gedung kaca saat senja dengan jendela hangat; permukaan gelap bertekstur; dinding beton beige dengan lingkaran hitam | Panel berwarna dengan deskripsi frame sebagai teks | Tanpa aset eksternal; deskripsi frame ditulis sebagai teks di kartu (bukan foto/video asli). |
| 6 | Gambar artikel Journal | Gambar nyata (gulungan film; orang beanie memegang kamera; close-up kamera vintage); placeholder hitam saat load, tampil setelah sekitar 8 detik | Panel hitam dengan deskripsi gambar sebagai teks | Tanpa aset eksternal; perilaku placeholder → tampil tidak dianimasikan (durasi tidak tercatat). |
| 7 | Heading "THE SCREEN IS NOT THE END OF IT" | Ada di halaman; tidak jelas terlihat di screenshot pada posisi scroll itu | Ditampilkan sebagai heading biasa + catatan kecil bahwa heading ini tidak jelas terlihat di screenshot | Catatan kecil di build adalah penanda verifikasi, bukan bagian situs asli. |
| 8 | Menu overlay | Overlay sepertiga kanan; di balik menu, logo emas "Note & Type North" dan "THE FUTURE IS DESIGNED." terlihat dalam frame video | Overlay sepertiga kanan dengan logo emas + baris yang sama sebagai teks di dalam menu (tanpa frame video di baliknya) | Frame video di balik menu tidak direplika (tanpa aset). |
| 9 | Tombol "SOUND ON" + not musik | "SOUND ON" ditekan dengan titik biru (kiri bawah); tombol melingkar not musik (kanan bawah); fungsinya tidak diuji | Ditampilkan ditekan (titik biru) dan tidak berfungsi saat diklik (data-dead) | Fungsi tidak dikarang — BELUM TERAMATI. |
| 10 | Kartu artikel Journal kedua | Terpotong di tepi kanan (menandakan scroll horizontal) | Baris horizontal dengan overflow-x: kartu kedua terpotong jika viewport sempit; pada viewport lebar ketiga kartu muat | Perilaku scroll horizontal tidak diuji di observasi — BELUM TERAMATI. |
| 11 | Warna | Hitam/emas (hero), krem/beige (in person + Journal), biru untuk "ART" di latar terang | Nama warna CSS deskriptif saja (black, white, gold, beige, grey, dimgrey, lightgrey, darkgrey, dodgerblue) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 12 | Logo "ART" biru | "ART" berwarna biru di halaman Journal, putih di homepage | Di build: "ART" putih di view Home, biru di view Journal (kelas art-blue) | Sesuai spek. |
| 13 | Link belum teramati | "MADE VISIBLE", "SERVICES", "Note & Type North — IN PERSON", "CONTACT", "VIEW ALL JOURNAL", "MORE ABOUT Goran Halvik", "MORE ABOUT Sandra Halvik", "START A PROJECT →", link award, "VIEW FOUNDER & CREATIVE DIRECTOR — GORAN HALVIK", email, "Instagram Facebook LinkedIn" — tidak dibuka | Semua diberi data-dead (tidak mengarah ke mana-mana), kecuali "JOURNAL" dan "VIEW ALL JOURNAL" yang membuka view Journal di file yang sama | "VIEW ALL JOURNAL" membuka view Journal adalah representasi (halaman Journal memang ada sebagai view terpisah); link aslinya tidak diklik saat observasi. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA cookie banner, TIDAK ADA popup, TIDAK ADA age gate — tidak ditambahkan.
- TIDAK ADA harga di mana pun — tidak ditambahkan.
- TIDAK ADA form — tidak ditambahkan.
- TIDAK ADA sign-in / login, TIDAK ADA transaksi.

## 4. YANG BELUM TERAMATI (tetap belum teramati di build)

- Isi di balik link yang tidak dibuka saat observasi (lihat baris 13 di atas).
- Fungsi tombol "SOUND ON" dan tombol melingkar not musik.
- Perilaku scroll horizontal kartu artikel Journal.
- Tiga video "Unable to play media." — video mana saja dan posisinya.
- Heading "THE SCREEN IS NOT THE END OF IT" — tampilan pastinya di screenshot.
- Durasi animasi: start gate (800ms) dan overlay menu (700ms) kini terukur dari inspeksi terminal (lihat §8A baris 2 dan 5); durasi lainnya tidak tercatat (tidak ada milidetik yang dikarang di build; jeda transisi di build adalah pilihan representasi, bukan klaim durasi asli).

## 5. KESIMPULAN

- Build mereplika homepage + halaman Journal dari laporan, dengan teks verbatim dan struktur yang sama.
- Perbedaan utama adalah representasi tanpa aset: video hero, frame film, dan gambar artikel diganti panel/teks deskriptif; audio tidak direplika; kedua keadaan hero digabung dalam satu frame.
- Tidak ada teks, angka, harga, atau elemen yang dikarang di luar laporan.
