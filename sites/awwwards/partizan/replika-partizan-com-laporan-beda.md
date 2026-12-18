# Laporan Beda — Civic Press (replika vs situs asli)

- **URL:** https://civicpress.example
- **JENIS SITUS:** Perusahaan produksi film / video (production company) — Civic Press
- **Tanggal observasi:** 27 Nov 2026, 15:16–15:31 +03 (Asia/Riyadh), Env 1
- **Sumber:** laporan inspeksi DPS batch 12 (laporan-inspeksi-batch-12-dps.md) — bagian Site 2 (No. 257) — + replika-partizan-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view About sebagai halaman kedua di file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam, abu-abu gelap, abu-abu muda — bukan kode hex terukur); font memakai keluarga generik sans-serif / serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Video hero (frame gradient gelap sangat blur dengan kata "Civic Press" kecil gelap di bawah setelah reload + 5 detik) | Kotak placeholder berlabel "[hero video — placeholder]" di atas frame gradient gelap; kata "Civic Press" kecil di bawah; fade/blur-in diterapkan dengan timing placeholder | Ganti placeholder dengan video/frame asli bila tersedia | Medium |
| 3 | Homepage | Grid karya | Foto / still video penuh warna di setiap tile | Kotak placeholder berlabel "[work still — placeholder]" (abu-abu muda) + nama direktur/klien/judul sebagai teks | Ganti placeholder dengan still asli bila tersedia | Medium |
| 4 | Homepage | Hero | Load pertama blank putih (video/gambar belum render) | Hero langsung tampil dengan frame gradient (tidak meniru blank putih load pertama, karena itu observasi lingkungan) | Tidak perlu diperbaiki — blank putih adalah kegagalan render lingkungan | Low |
| 5 | Homepage | Video | Video hero dan tile ("Unable to play media" di page data pada browser observasi) | Area video adalah placeholder statis yang tidak pernah memutar | Observasi ulang perilaku video di browser yang bisa memutar bila memungkinkan | Low |
| 6 | Homepage | Footer | Footer tidak tercapai/terlihat saat scroll (grid berlanjut) | Tidak ada footer di build | Observasi ulang dengan scroll lebih jauh bila memungkinkan; sampai saat itu jangan karang footer | Low |
| 7 | Semua | Semua | Durasi / easing animasi persis | Semua durasi animasi di build adalah placeholder — durasi asli tidak tercatat di laporan ("5 detik" adalah waktu tunggu, bukan durasi) | Ukur durasi asli bila memungkinkan; sampai saat itu biarkan placeholder | Low |
| 8 | Homepage | Navigasi | "DIRECTORS", "CONTACT", "WORLD +" membuka halaman masing-masing (isi tidak teramati) | Link "DIRECTORS", "CONTACT", "WORLD +" inert (tidak membuka apa-apa) | Observasi halaman-halaman tersebut bila memungkinkan, lalu bangun view-nya | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Top bar: "WORK" "DIRECTORS" "ABOUT" "CONTACT" | "Civic Press" | "INSTAGRAM" "LINKEDIN" "WORLD +".
- Hero: "Civic Press Classics" + "CLOSE CLOSE" + kata "Civic Press" kecil di bawah; fade/blur-in setelah load.
- Filter karya: "New at Civic Press", tahun "2025" "2026".
- Grid karya: 13 tile dalam urutan tampil dengan direktur — klien — judul persis, termasuk "TAILOR SWIF" dan "COPENHAGEN OPEN 2024".
- Hover tile karya: tile menggelap + overlay serif putih besar (nama sutradara + kapital kecil klien/judul), hilang saat hover-off.
- Scroll: tile karya fade in saat memasuki viewport.
- Hover link header: tidak ada perubahan yang terlihat.
- Halaman About: "OUR NETWORK" "US" "UK" "FRANCE" "WORLD" / "We are Civic Press." / 3 paragraf verbatim / "Welcome to Civic Press." / "Awards" + 16 nama penghargaan.
- Cookie banner TIDAK ada di build (teksnya hanya di spesifikasi §12).
- Footer homepage TIDAK dikarang di build (tidak teramati).
- Animasi §8A: 3 Terverifikasi, 3 BELUM TERAMATI — build mengimplementasikan ketiga animasi terverifikasi dan tidak menambahkan gerakan untuk yang BELUM.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Perilaku autoplay/loop video hero dan tile ("Unable to play media" di browser observasi).
- Durasi / easing semua animasi (fade/blur-in hero, fade-in tile, overlay hover).
- Footer / baris copyright homepage.
- Isi halaman "DIRECTORS", "CONTACT", dan "WORLD +".
- Tablet dan mobile: not verified.
- Lebar maksimum, padding sisi, dan radius sudut.
