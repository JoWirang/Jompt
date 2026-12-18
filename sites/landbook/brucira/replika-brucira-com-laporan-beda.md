# Laporan Beda — Folio Essays Lab (gabungan No. 765)

Perbandingan antara situs asli (laporan inspeksi batch 113) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero video | Frame berganti: ponsel (aplikasi event) → koper biru → cincin bercahaya di latar hitam → dispenser | 4 frame placeholder berlabel yang berganti tiap 3 detik, siklus penuh 12 detik (§11 stand-in) | Tidak — §8A r1 Terverifikasi, durasi tidak tercatat; 12 detik adalah stand-in, bukan nilai terukur |
| 2 | Homepage | Ticker kuning | Teks bergerak horizontal; teks di tepi kiri berbeda antar screenshot | Marquee 80 detik, linear infinite (FILL terminal, inline 80s menimpa default CSS 20s) | Tidak — §8A r2 Terverifikasi, fill 80 detik |
| 3 | Homepage | Baris logo klien | Posisi horizontal logo berbeda antar screenshot; logo berbeda terpotong di tepi kiri/kanan | Marquee 80 detik, linear infinite (FILL terminal, inline 80s menimpa default CSS 20s) | Tidak — §8A r3 Terverifikasi, fill 80 detik |
| 4 | Homepage | Hover "WORK" | Tidak ada perubahan terlihat (2×); pill tetap hitam dengan teks putih | Tanpa perubahan saat hover | Tidak — §8A r4 BELUM; duration-300 ease-out terminal-only |
| 5 | Homepage | Hover "CONTACT" | Tidak ada perubahan terlihat (2×); pill tetap hitam dengan teks putih | Tanpa perubahan saat hover | Tidak — §8A r5 BELUM; duration-300 ease-out terminal-only |
| 6 | Homepage | Announcement bar | "Folio Essays Lab Wins at India's Best Design Awards 2026" + "Read Blog" + close "X" (tidak diklik) | Dibangun sebagai bar statis; tombol close tidak berfungsi | Tidak |
| 7 | Homepage | Hero | "GO BEYOND DESIGN" / "FUTURE" + teks di dalam gambar ponsel ("Search for an event" / "Mumbai" / "TOP EVENTS AROUND" / "GUNS N' ROSES" / "MARTIN GARRIX" / "Hey, How can I guide you today?") | Dibangun apa adanya; teks ponsel ada di frame 1 dan frame 3 | Tidak |
| 8 | Homepage | Statement + klien | "We help ramp up design capacity, speed up product development & [terpotong]" + "We are a global design & technology agency that works with ambitious brands and promising startups." + "( Featured Clients )" + SAMSUNG / Disney+ / Walmart / MERCEDES / DHL / PINE LABS / Google / GoDaddy / bitpay / boAt / Yoga Bar / SWIGGY | Dibangun apa adanya; "We help ramp up design capacity, speed up product development & [terpotong]" tidak dilengkapi (ditulis "We help ramp up design capacity, speed up product development &") | Tidak |
| 9 | Homepage | Grid work | 12 kartu work dengan judul + tag (Super Money, Disney+ Hotstar, logistics, quick delivery, Oppo, Ren Payments, event discovery, organic-led visuals, brand personality, time management, premium brand, "Website Redesign") | Dibangun apa adanya; gambar work diganti placeholder berlabel; "Website Redesign" dibangun sebagai tag terakhir kartu ke-11 (§11) | Tidak |
| 10 | Homepage | Services | "Speed up product development & reduce go-to-market time." + "05 AI/ML" + "06 Framer Development" + "Our clients are forward thinkers, aiming to shape the future with bold ideas." + "See all clients" | Dibangun apa adanya; item 01–04 tidak teramati, tidak dibuat-buat | Tidak |
| 11 | Homepage | Testimoni | Kutipan OPPO (blair feng, Design Supervisor, Oppo) + kutipan Kaggle (Chelsea Raerek, Visual Designer, Kaggle), keduanya terpotong | Dibangun apa adanya; bagian [terpotong] tidak dilengkapi | Tidak |
| 12 | Homepage | Penutup + footer | "We view every project as a partnership, where our passion for innovation meets our clients' drive for progress, creating transformative results together." + "Let's Collaborate" + "WORK (36)" / "ABOUT STUDIO" / "SERVICES SERVICES" / "CLIENTS CORE" / "AWARDS CORE" / "FUTURE CORE" / "BLOG RESOURCES" / "CONTACT CORE" / "RESOURCES CORE" / "CAREERS CORE" + "Hello @folioessayslab.com" + "©2026, Folio Essays Lab. All Rights Reserved." | Dibangun apa adanya | Tidak |
| 13 | /work | Halaman kedua | "OUR WORK" + announcement bar + "FILTERS" + "All Categories" / "Branding" / "Website" / "Mobile App" / "Digital Marketing" / "Space Design" / "Explainer Videos" / "Agentic" / "Motion Design" / "Search" + 3 item ticker | Dibangun sebagai view kedua di file yang sama (klik "WORK") | Tidak |
| 14 | Homepage | Cookie / pop-up | Tidak ada cookie banner, cookie dialog, atau pop-up yang terlihat | Tidak ada yang dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Hero video (§8A baris 1, Terverifikasi): pergantian frame terjadi DI DALAM file video; durasi file tidak terukur (duration-500 hanya fade elemen, ffprobe tanpa durasi). Stand-in build 12 detik (§11) hanya stand-in, bukan nilai terukur — §8A tetap "tidak tercatat". Video asli tidak bisa dibangun; diganti 4 frame placeholder berlabel.
- Ticker kuning + baris logo (§8A baris 2–3, Terverifikasi): fill 80 detik linear infinite dari terminal (inline 80s menimpa default CSS 20s) — dibangun dengan marquee 80 detik; stand-in lama 20 detik diganti.
- Hover WORK/CONTACT (§8A baris 4–5, BELUM): tidak ada perubahan terlihat — dibangun tanpa perubahan hover; duration-300 ease-out terminal-only.
- Services 01–04 (§11): tidak teramati di screenshot — tidak dibuat-buat.
- Teks [terpotong] (statement + kedua kutipan testimoni) — tidak dilengkapi di build maupun di dokumen.
- Tidak ada cookie banner / pop-up (§12): tidak ada yang dibangun.
