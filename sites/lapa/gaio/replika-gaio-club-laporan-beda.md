# Laporan Beda — Clearway 42 (replika vs situs asli)

- **URL:** https://clearway42.example
- **JENIS SITUS:** Restoran, kabaret & klub (Saint-Tropez, Prancis)
- **Tanggal observasi:** 29 Nov 2026 ~12:52 Makkah
- **Sumber:** laporan inspeksi batch-129-dps-lapa (laporan-inspeksi-batch-129-dps.md) + replika-gaio-club-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + overlay menu; preloader TIDAK dibangun; widget "Reserve a table" TIDAK dibangun)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, krem gading, cokelat keemasan, pink, ungu, hijau, biru — bukan kode hex terukur); font memakai keluarga generik sans-serif/serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero / load | Preloader "LOADING 0/100 → 100/100" di atas "Clearway 42" raksasa, lalu layar hitam beberapa detik sebelum hero | Preloader TIDAK dibangun (loader, excluded) | Tidak ada — preloader excluded dari replika | — |
| 3 | Homepage | About Us | Tiga foto kecil asli | Blok placeholder berlabel "[GAMBAR]" per foto — gambar asli tidak disalin | Ganti placeholder dengan gambar asli bila tersedia | Medium |
| 4 | Homepage | Restaurant | Kartu menu membesar saat hover/klik (durasi tidak terukur dari terminal) | Kartu membesar dengan stand-in 0,5 detik (did disclose §11) | Tidak ada — stand-in didisclose; ganti bila durasi terukur ditemukan | Low |
| 5 | Homepage | Restaurant | Daftar hidangan tampil di kartu yang terbuka | Pengelompokan hidangan ke kartu STARTERS / MAIN COURSE / COCKTAILS mengikuti jenis hidangan (laporan mencatat daftar sebagai isi gabungan kartu terbuka) | Tidak ada — pengelompokan dicatat di §11 | Low |
| 6 | Homepage | Cabaret | Foto-foto miring asli | Blok placeholder berlabel "[GAMBAR]" — gambar asli tidak disalin | Ganti placeholder dengan gambar asli bila tersedia | Medium |
| 7 | Homepage | Club | Frame miring besar berisi gambar bergerak (tidak ter-decode di screenshot) | Blok placeholder berlabel "[GAMBAR]" | Ganti placeholder dengan gambar asli bila tersedia | Medium |
| 8 | Homepage | Marquee | Marquee diduga bergeser menyamping (tidak ada dua posisi tertangkap; terminal mengukur 20 detik) | Marquee tampil statis sebagai fragmen "THE PLACE TO BE * Clearway 42 ST-TROPEZ * THE PL…" — tidak dianimasikan (§8A r5 BELUM, durasi "tidak tercatat") | Tidak ada — nilai terminal 20 detik hanya di INSPEKSI TERMINAL, tidak mengisi §8A | — |
| 9 | Homepage | LINE UP 2025 | Sebagian nama berwarna pink/ungu/hijau/biru (pemetaan per nama tidak tercatat) | Sebagian nama diwarnai pink/ungu/hijau/biru tanpa klaim pemetaan persis per nama | Tidak ada — pemetaan per nama tidak tercatat di laporan | Low |
| 10 | Overlay menu | Overlay | Huruf judul overlay roll/distort (kandidat terminal bertentangan: roll 0,6 detik vs split-text 1,4 detik) | Huruf roll dengan stand-in 0,6 detik (stagger 0,03) — didisclose §11 | Tidak ada — stand-in didisclose; kandidat terminal DITOLAK sebagai fill §8A | Low |
| 11 | Semua view | Kanan bawah | Widget melayang "Reserve a table" di semua view | Widget TIDAK dibangun (floating widget, §12) | Tidak ada — widget bukan bagian dari replika | — |
| 12 | Homepage | Semua section | Section diduga fade/slide-in saat scroll (tidak ada dua state tertangkap) | Section tampil statis; tidak ada animasi kemunculan yang dibangun (§8A r6 BELUM) | Amati ulang dan verifikasi bila diperlukan; jangan bangun dari tebakan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk hero "SAINT-TROPEZ — FRANCE" / "ENJOY AN UNFORGETTABLE FOOD & SERVICE" / "RESTAURANT, CABARET & CLUB", paragraf About Us, daftar hidangan + harga ("Tuna Tartare with Yuzu Ponzu 46", "Wagyu Beef with Truffle Sauce & Seasonal Vegetables 108", "Black Cod Miso 58", dan lainnya), daftar Cabaret (01)–(06), seluruh nama "LINE UP 2025", dan footer lengkap ("© Clearway 42 2026", "+33 4 94 97 89 98", "hello@clearway42.example", "4 Rue du 11 Novembre 1918, 83990 Saint-Tropez").
- Overlay menu cream full-screen (ABOUT / RESTAURANT / CABARET / CLUB, "CLOSE"); klik "RESTAURANT" menutup overlay + scroll ke section Restaurant (satu halaman).
- Animasi §8A r1 (roll huruf overlay) dan r2 (kartu membesar) dibangun dengan stand-in yang didisclose (§11); r3–r6 tidak dibangun — semuanya BELUM, durasi "tidak tercatat", sesuai keputusan parent.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Perilaku klik "BOOK A TABLE" dan "JOIN US ON INSTAGRAM".
- Perilaku klik item overlay "ABOUT", "CABARET", "CLUB" (hanya "RESTAURANT" yang teramati).
- Perilaku klik widget "Reserve a table".
- Durasi / easing baris §8A r1–r6 (tidak tercatat; stand-in §11 adalah simulasi yang didisclose, bukan nilai terukur).
- Warna persis tiap nama di "LINE UP 2025".
- Tablet dan mobile: not verified.
