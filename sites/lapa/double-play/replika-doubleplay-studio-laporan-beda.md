# Laporan Beda — Folio System North (replika vs situs asli)

- **URL:** https://foliosystemnorth.example
- **JENIS SITUS:** Studio web / agensi website (website sprint 4 minggu)
- **Tanggal observasi:** 29 Nov 2026 ~12:59 Makkah
- **Sumber:** laporan inspeksi batch-127-dps-lapa (laporan-inspeksi-batch-127-dps.md) + replika-doubleplay-studio-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view Work; video hero dan thumbnail inline sebagai placeholder berlabel)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (krem putih hangat, biru royal, hitam — bukan kode hex terukur); font memakai keluarga generik serif/sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Video montage asli (rapat studio, pemain tenis mid-swing, studio lagi) | Video placeholder berlabel "Video placeholder — …" — video asli tidak disalin | Ganti placeholder dengan video asli bila tersedia | Medium |
| 3 | Homepage | Mission | Thumbnail video inline kecil di dalam paragraf (klip tenis diputar) | Video placeholder berlabel "Video placeholder — …" di dalam paragraf — video asli tidak disalin | Ganti placeholder dengan video asli bila tersedia | Medium |
| 4 | Homepage | Selected Work / About | Section "Selected Work." dan "About" ada di homepage tetapi TIDAK tertangkap di screenshot mana pun (pinned section terlalu panjang) | Kedua section TIDAK dibangun (tidak ada teks homepage yang dikutip) | Observasi ulang homepage dengan scroll bertahap hingga kedua section tertangkap | Medium |
| 5 | Homepage | Process | Langkah terang dan gelap berurutan mengikuti posisi scroll (r4 BELUM) | Empat langkah dibangun statis | Amati ulang dan verifikasi perubahan terang/gelap bila diperlukan | Low |
| 6 | Homepage | Pita bola tenis | Pita biru dengan bola tenis outline putih; diduga bola menumpuk jadi piramida saat scroll (r5 BELUM) | Pita biru dengan bola outline putih dibangun statis | Amati ulang gerak bola bila diperlukan | Low |
| 7 | Homepage | Hero | Hero pucat/memudar menjadi penuh saat tiba (r3 BELUM) | Hero dibangun penuh sejak awal, tanpa fade | Amati ulang bila diperlukan | Low |
| 8 | Work | Filter / kartu | Hover filter chip dan kartu proyek — tidak ada perubahan terlihat (r6 BELUM) | Chip dan kartu tampil sebagai teks; tidak ada efek hover yang dibangun | Amati ulang bila diperlukan | Low |
| 9 | Semua | Semua | Homepage + halaman Work sebagai halaman terpisah | Satu file index.html; Work sebagai view yang diganti via JS | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 10 | Homepage | CTA penutup | "Plant euren Website-Sprint mit wenigen Klicks in einer Minute. Ihr seht Preis und Timeline, noch bev" terpotong di tepi screenshot | Fragmen dibangun apa adanya, tidak dilengkapi | Tidak ada — truncation didokumentasi di §11, bukan dilengkapi | — |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap, termasuk headline hero "Game-changing websites. Created in 4-week sprints.", paragraf Jerman hero, Mission lengkap, keempat langkah Process beserta label minggu ("Woche 1", "Woche 2", "Woche 3 bis 4", "Launch"), CTA penutup "Jakob Wiemer", dan footer hitam lengkap ("⌘ + C hello@foliosystemnorth.example", "Click to copy", "2026 | Folio System North GmbH", "Impressum | Datenschutz", "Webflow Premium Partner").
- Halaman Work sebagai view: "Selected Work", paragraf pengantar, badge penghargaan, filter kategori, "Suchergebnisse 15", dan proyek "Champions for Good", "Taste", "Era of Arc".
- Homepage campuran Jerman/Inggris dibangun apa adanya.
- Animasi §8A r1 (video hero) dan r2 (thumbnail video inline) dibangun sebagai video placeholder berlabel; r3–r6 tidak dibangun — semuanya BELUM, durasi "tidak tercatat", sesuai keputusan parent.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Isi section homepage "Selected Work." dan "About" (tidak tertangkap).
- Perilaku klik item navigasi Process, Pricing, About, Journal dan tombol "Website Sprint planen".
- Perilaku klik kartu proyek dan filter chip di halaman Work.
- Durasi / easing baris §8A r1–r6 (tidak tercatat).
- Tablet dan mobile: not verified.
- Elemen "Verifying..." Cloudflare hanya ada di page data halaman Work (tidak terlihat di screenshot) — dicatat di §12 spesifikasi, bukan dibangun.
