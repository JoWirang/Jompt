# Laporan Beda — Camber Design Group (gabungan No. 1086)

Perbandingan antara situs asli (laporan inspeksi batch 178) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Strip logo klien (§8A r1) | Bergeser ke kiri otomatis; sangat pelan, tidak berubah setelah 6 detik; isi "T, Spotify, Meta, BBC, CHRISTIE'S, logitech" lalu "WPP, Apple, SAMSUNG, amazon, Ford" | Dibangun: marquee 60 detik/siklus, linear, arah kiri (nilai terukur) | Tidak — Terverifikasi, nilai terukur |
| 2 | Homepage | Video hero + proyek (§8A r2) | Tile hitam, tampil "Unable to play media."; tidak ada gerak | Dibangun: kotak video hitam berlabel "Unable to play media." + §11 | Tidak — BELUM |
| 3 | Homepage | Hover "Projects" (§8A r3) | Berubah warna menjadi hijau terang | Dibangun: hover hijau terang, tanpa gerak + §11 | Tidak — BELUM, colour swap |
| 4 | Homepage | Hover filter "Project Type" (§8A r4) | Tanpa perubahan tertangkap | Tanpa efek hover + §11 | Tidak — BELUM |
| 5 | Homepage | Hero | "Camber Design Group is the design-led motion house helping leading brands communicate with greater character, clarity and impact." + wordmark "Camber Design Group — Studio" + bar gradien | Dibangun apa adanya | Tidak |
| 6 | Homepage | Projects | Teks pengantar (terpotong di tepi atas screenshot), filter "Project Type", "Clients", "Sectors", 6 proyek + deskripsi | Dibangun apa adanya; fragmen terpotong dibiarkan apa adanya tanpa marker | Tidak |
| 7 | Homepage | What Clients Say / How We Work (FAQs) / penutup | "What Clients Say", "How We Work (FAQs)", "Have a project in mind?", "Let’s talk." | Dibangun apa adanya | Tidak |
| 8 | Homepage | Kartu cookie | Kartu kecil kanan-bawah "Cookies Anyone? 🍪", "They affect your web experience.", "Accept", "Close"; non-covering | TIDAK dibangun — teks hanya di §12 | Tidak — aturan cookie |
| 9 | About | Halaman kedua | "Since 2011, Camber Design Group has helped brands and agencies create motion design for campaigns, products, launches, and digital experiences.", "A studio built around the project." | Dibangun sebagai view terpisah di file yang sama | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Video hero dan proyek (§8A r2, BELUM): di observasi tampil "Unable to play media." (kotak hitam) — dibangun sebagai kotak hitam berlabel, bukan video sungguhan.
- Hover (r3, r4): BELUM — hanya colour swap / tanpa perubahan, tanpa animasi di build.
- Kartu cookie: TIDAK dibangun — aturan keras, teks hanya di §12.
- Stand-in berangka di build ini: TIDAK ADA (strip logo memakai durasi terukur 60 detik/siklus, linear, arah kiri).
