# Laporan Beda — Klara Holm Nine (gabungan No. 791)

Perbandingan antara situs asli (laporan inspeksi batch 119) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Daftar proyek | "2 POST ROAD", "10 PRINCE ARTHUR", "36 BIRCH", "KIRKOR", "VALERA", "BOSS.", "SHER CLUB", "ALTER", "FORM", "X-ARCH", "TRIDEL" (terpotong di tepi bawah) | Dibangun apa adanya (11 baris); "TRIDEL" tampil penuh sebagai baris terakhir | Tidak — pemotongan tepi bawah adalah artefak viewport screenshot, bukan elemen situs |
| 2 | Homepage | Item hover/dipilih | Judul jadi putih + garis putih atas/bawah + foto preview muncul | Hover/klik: judul jadi putih + garis putih atas/bawah; preview berubah instan (tanpa transisi) | Tidak — §8A r1 BELUM (instant swap) |
| 3 | Homepage | Foto preview | Foto proyek asli per item | Placeholder berlabel dengan deskripsi foto dari §7; "2 POST ROAD", "FORM", "X-ARCH" tanpa deskripsi di laporan — placeholder menyatakan itu | Tidak — foto asli tidak bisa dipakai |
| 4 | Homepage | Scroll list naik | List naik + foto preview ganti | Item daftar naik saat masuk viewport (1,3 detik, delay 0,2 detik) | Tidak — §8A r2 Terverifikasi, fill terminal |
| 5 | Homepage | Foto preview ganti (scroll) | Foto ganti per posisi scroll | Preview berganti instan saat hover; fade 1,1 detik masuk / 0,6 detik keluar tidak diterapkan pada pergantian hover (r1 BELUM, instant swap) — nilai 1,1/0,6 detik tercatat di §8A r2 | Tidak — hover = r1 BELUM; scroll = r2 |
| 6 | Homepage | Intro persegi konsentris | Layar putih ~10 detik dengan persegi konsentris, lalu halaman abu-abu pucat | TIDAK dibangun — build langsung menampilkan halaman daftar proyek | Tidak — hanya statis yang tertangkap (§11) |
| 7 | Homepage | "CINDER BLOC—" | Kanan atas, putih | Dibangun apa adanya | Tidak |
| 8 | Homepage | "ABOUT — CONTACT" | Muncul di tepi atas pada satu posisi scroll, huruf kapital kecil hitam | Dibangun sebagai tombol navigasi ke view About | Tidak |
| 9 | About | Pernyataan | "Klara Holm Nine is an award-winning branding + design agency based in Toronto. Through integrity, commitment and purpose; we are more than just concepts and ideas — we build strategic brands." | Dibangun apa adanya sebagai view kedua | Tidak |
| 10 | About | Awards | "AWARDS" + 15 nama (Applied Arts s.d. uVu) | Dibangun apa adanya | Tidak |
| 11 | About | Tim | Nama hanya tertangkap di transisi ghosting terpotong: "Ryan Di Leo", "Founder", "Creative Director", "hello@klaraholmnine.example", "Sandra Di Leo", "Partner", "Creative Director", "hello@klaraholmnine.example" | Dibangun hanya seperti terlihat, dengan catatan ghosting di atasnya | Tidak — jangan dilengkapi (§11) |
| 12 | About | Kontak | "T — 1 416 777 BLOC", "hello@klaraholmnine.example", "192 Spadina Ave", "Suite 111", "Toronto ON", "M5T 2C2" | Dibangun apa adanya; tombol "CONTACT" menggulir ke blok kontak | Tidak |
| 13 | About | Footer | "INSTAGRAM", "FACEBOOK", "TWITTER", "© 2026 — Klara Holm Nine INC" | Dibangun apa adanya | Tidak |
| 14 | About | Ghosting scroll | Layer teks slide/fade overlap ghosting | TIDAK dianimasikan di build (view About tampil statis) — durasi 1,5 detik tercatat di §8A r3 | Tidak — §8A r3 Terverifikasi, nilai tercatat di spec/prompt; build view statis |
| 15 | Homepage | "L'UNITA", "HOME" | Hanya ada di page data, tidak terlihat di screenshot mana pun | TIDAK dibangun, TIDAK dikutip sebagai teks terlihat | Tidak — §12 |

## Yang tidak bisa direplika (dan kenapa)

- §8A 2/6 — fill terminal hanya r2 (list naik 1,3 detik delay 0,2 detik; foto preview scale 0,5→1 + fade 1,1 detik masuk / 0,6 detik keluar) dan r3 (ghosting 1,5 detik cubic-bezier(0.430, 0.195, 0.020, 1.000)). Nilai terminal lain (r1: judul 0,6 detik + garis 1 detik; r4: underline 1,6 detik — class 0× di homepage; r5: Lottie 5,04 detik + garis WebGL + grid, total ≈9,3 detik) adalah terminal-only dan tidak dipakai sebagai durasi build.
- Koreksi terminal: TRANSITION_DURATION 1.3 hanya untuk slide galeri halaman detail proyek, BUKAN preview homepage — tidak dipetakan ke r1/r2.
- Intro persegi konsentris tidak dibangun (hanya statis tertangkap).
- "TRIDEL" terpotong di tepi bawah di setiap screenshot dan tidak bisa di-hover — barisnya dibangun apa adanya; preview-nya placeholder berlabel dari deskripsi laporan.
- Foto proyek asli tidak bisa dipakai — build memakai placeholder berlabel.
- Nama tim About selain yang dikutip di §7 tidak terlihat — jangan dilengkapi.
- "L'UNITA" dan "HOME" hanya page data — tidak dibangun.
