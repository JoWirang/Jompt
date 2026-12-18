# Laporan Beda — RelayFlow Nine (gabungan No. 1087)

Perbandingan antara situs asli (laporan inspeksi batch 178) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Logo 3D hero (§8A r1) | Berputar pelan, orientasi/warna berbeda di screenshot berurutan satu load; logo 3D adalah video loop | Dibangun: area video loop berlabel, blok 3D berganti orientasi/warna tiap loop 11,88 detik (nilai terukur) + §11 | Tidak — Terverifikasi, nilai terukur |
| 2 | Homepage | Logo 3D load 1 | Tidak ada di capture load 1, ada di load 2 | Dibangun sesuai load 2 (area video logo tetap ditampilkan) + §11 | Tidak — beda antar load |
| 3 | Homepage | Hover menu "Platform" (§8A r2) | Panel dropdown muncul (instant reveal) | Dibangun: panel dropdown muncul saat hover, tanpa animasi + §11 | Tidak — BELUM |
| 4 | Homepage | Hover "Book a demo" (§8A r3) | Tanpa perubahan tertangkap | Tanpa efek hover + §11 | Tidak — BELUM |
| 5 | Homepage | Carousel "How to work with RelayFlow Nine" (§8A r4) | Langkah berubah 01 / 05 ke 03 / 05 ke 05 / 05 antar posisi scroll | Dibangun: ketiga langkah ditampilkan statis + §11 | Tidak — BELUM, diskrit |
| 6 | Homepage | Strip cookie (§8A r5) | Muncul setelah delay; tidak terlihat di load 1, terlihat di load 2 | TIDAK dibangun — teks hanya di §12 | Tidak — BELUM + aturan cookie |
| 7 | Homepage | Area foto tim | Putih kosong, gambar masih pending | Dibangun: placeholder berlabel + §11 | Tidak — gambar pending |
| 8 | Homepage | 2 gambar load 2 | Tidak tersedia di load 2 | Dibangun: placeholder berlabel + §11 | Tidak — gambar tidak tersedia |
| 9 | Homepage | Teks terpotong | "Because intel is hidden in your..." terpotong oleh strip cookie; "It takes a team to build a bridge between people" terpotong di tepi bawah | Dibangun: fragmen dibiarkan apa adanya tanpa marker | Tidak |
| 10 | Homepage | Footer | "Where others start with big promises, RelayFlow Nine starts with you..." + kolom tautan; baris copyright tertutup strip cookie, tidak dikutip | Dibangun apa adanya (tanpa baris copyright yang tertutup) | Tidak |
| 11 | Platform | Halaman kedua | "RelayFlow Nine Platform", "The people who use AI should train AI."; klik "Overview" footer tidak navigasi di percobaan pertama, halaman dibuka dari /platform | Dibangun sebagai view terpisah di file yang sama; tautan "Overview" footer membuka view Platform + §11 | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Logo 3D (§8A r1, Terverifikasi): video loop asli tidak tersedia sebagai aset — dibangun sebagai area video loop berlabel dengan pergantian orientasi/warna tiap 11,88 detik (nilai terukur). Satu putaran penuh per loop tidak terverifikasi dari kode — hanya durasi loop yang terukur.
- Hover (r2, r3), carousel langkah (r4), strip cookie (r5): BELUM — tanpa animasi di build.
- Area foto tim putih kosong dan 2 gambar yang tidak tersedia: gambar masih pending / tidak tersedia — dibangun sebagai placeholder berlabel.
- Strip cookie: TIDAK dibangun — aturan keras, teks hanya di §12; bagian yang tertutup strip tidak dikutip.
- Stand-in berangka di build ini: TIDAK ADA (loop video logo memakai durasi terukur 11,88 detik).
