# Laporan Beda — Lumen Craft 65 (gabungan No. 699)

Perbandingan antara situs asli (laporan inspeksi batch 100) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Carousel kartu berita | Kartu crossfade dari "Motorcycle mode" ke "Lumen Craft 65 map mate"; teks ghost tumpang tindih tertangkap di tengah pergantian, lalu kartu baru penuh | Carousel dengan 2 kartu teramati ("Motorcycle mode" → "Lumen Craft 65 map mate"), berganti tiap 8 detik (FILL terminal, §8A r1 Terverifikasi); crossfade dibangun sebagai fade sederhana | Tidak — §8A r1 Terverifikasi, durasi terisi dari terminal (siklus 8s); crossfade .3s DITOLAK sebagai fill (selector 0× di homepage) |
| 2 | Homepage | Hover "Drivers" | Latar pill putih pucat muncul di belakang kata | Hover menampilkan latar pill putih pucat | Tidak — §8A r2 BELUM |
| 3 | Homepage | Hover "Download Lumen Craft 65" | Tidak ada perubahan yang terlihat di screenshot | Tanpa perubahan saat hover | Tidak — §8A r3 BELUM |
| 4 | Homepage | Header | Tetap terlihat di atas saat halaman di-scroll | Header dibangun menempel di atas (sticky) | Tidak — §8A r4 BELUM |
| 5 | Homepage | Panel map live | Load 1 placeholder abu-abu gelap, load 2 peta ter-render terpusat di "المدينة المنورة" | Placeholder peta terpusat di "المدينة المنورة" + §11 (peta live, lokasi dari geo); field "Choose starting point" / "Choose destination" kosong | Tidak — §8A r5 BELUM; peta live asli tidak bisa di-embed |
| 6 | Homepage | Hero | "Never late again. Your 200M driver community's got you" / "A smarter map made for you" / "Download Lumen Craft 65" di atas foto jalan tol full-bleed | Dibangun apa adanya; foto diganti label placeholder [GAMBAR — foto jalan tol full-bleed di bawah langit biru] | Tidak |
| 7 | Homepage | "Lumen Craft 65 lives at the intersection..." | "Lumen Craft 65 lives at the intersection of human & technology - where every street feels local" | Dibangun apa adanya | Tidak |
| 8 | Homepage | NEWS & UPDATES | "NEWS & UPDATES" / "Meet your ultimate driving mate" / "Discover smart features built around real human insights and effortless journeys." / "Get the app" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Lumen Craft 65 FOR PARTNERS | "Lumen Craft 65 FOR PARTNERS" / "Partner with us - join cities, event partners, and brands, keeping millions of drivers moving & connected." / "Become a partner" | Dibangun apa adanya | Tidak |
| 10 | Homepage | Lumen Craft 65 FOR COMMUNITIES | "Lumen Craft 65 FOR COMMUNITIES" / "A million neighbors looking out for you. A map built by locals, for locals." / "Find your community" | Dibangun apa adanya | Tidak |
| 11 | Homepage | MEET THE COMMUNITIES | 4 kartu: "Map editors" / "Beta testers" / "Motorcyclists" / "Localizers" beserta deskripsi dan CTA-nya | Dibangun apa adanya | Tidak |
| 12 | Homepage | JOIN THE RIDE | "JOIN THE RIDE" / "The companion that gets you - and gets you there. Download Lumen Craft 65." | Dibangun apa adanya | Tidak |
| 13 | Homepage | Footer | Kolom tautan + "© 2006 - 2026 Lumen Craft 65 Mobile. All Rights Reserved." | Dibangun apa adanya | Tidak |
| 14 | /live-map/ | Halaman kedua | Peta live full-screen terpusat di "المدينة المنورة"; "Driving directions" / "Choose starting point" / "Choose destination" / "Leave now" / "Log in" / "About Lumen Craft 65" / "Community" / "Partners" / "Support" / "Terms" / "Notices" / "How suggestions work" / "Send to your phone" / "Lumen Craft 65" / "Navigation & Live Traffic"; field kosong | Dibangun sebagai view kedua di file yang sama (klik "Plan Your Drive"); peta sebagai placeholder full-screen terpusat di "المدينة المنورة", field kosong | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Peta live (§8A baris 5, BELUM): peta live asli (homepage dan /live-map/) tidak bisa di-embed — build sebagai placeholder peta terpusat di "المدينة المنورة" (Medina, dari geo browser saat observasi) + §11.
- Carousel berita (§8A baris 1, Terverifikasi, durasi terisi dari terminal): interval siklus auto-advance 8 detik adalah FILL dari terminal (`carousel-dot-spin`/`carousel-dot-fill`/`carousel-dot-mask` 8s), BUKAN stand-in. Crossfade .3s (`fadeIn .3s ease-in`) DITOLAK sebagai fill karena selector-nya 0× di HTML homepage — fade di build hanya penyederhanaan visual, bukan nilai terukur.
- Teks RoboShield ("This site is protected by RoboShield.") — teks kecil di bawah panel map, bukan banner — hanya dicatat di §12 spec, tidak dibangun sebagai banner.
- Tidak ada cookie banner, pop-up, atau modal di situs ini.
