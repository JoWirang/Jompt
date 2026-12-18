# Laporan Beda — Commonplace Two (gabungan No. 1062)

Perbandingan antara situs asli (laporan inspeksi batch 173) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Preloader | "Commonplace Two®" / "100%" pada screenshot pertama load pertama; screenshot kedua dalam load yang sama menampilkan homepage penuh (§8A r1 BELUM — loading indicator) | TIDAK dibangun; build langsung menampilkan homepage | Tidak — §8A r1 BELUM |
| 2 | Homepage | Header | "Commonplace Two®", "WORK", "CASE STUDIES", "SERVICES", "ABOUT", "INSIGHTS", "CONTACT", "MENU +" | Dibangun apa adanya | Tidak |
| 3 | Homepage | Hover "WORK" | Garis bawah muncul di bawah kata setelah hover (§8A r2 BELUM — hover underline) | Dibangun sebagai garis bawah yang muncul instan saat hover, tanpa gerak | Tidak — §8A r2 BELUM |
| 4 | Homepage | Hero | "A DIGITAL DESIGN STUDIO DRIVEN BY RESEARCH & STRATEGY" / "DESIGNED TO ENGAGE" / "BUILT TO CONNECT" / "ESCAPE INTO THE THRIVING WILD" (di layar laptop pada gambar kanan) | Dibangun apa adanya; gambar laptop sebagai placeholder berlabel [GAMBAR ...] | Tidak |
| 5 | Homepage | Grid karya + label cursor-following | "WHAT REMAINS" / "TENGILE MALAMALA" / "GOODMAN GALLERY" / "PREYMAKER"; label hitam "WHAT REMAINS" muncul mengikuti kursor di atas tile (§8A r3 Terverifikasi) | Dibangun apa adanya; label hitam mengikuti kursor dan muncul dengan fade opacity 0,3 detik linear (§8A r3, fill terminal) | Tidak — §8A r3 Terverifikasi, fill diterapkan |
| 6 | Homepage | About | "AN INTERNATIONAL DIGITAL DESIGN STUDIO REIMAGINING HOW PEOPLE CONNECT WITH BRANDS." / paragraf / "ABOUT US" / "PLAY REEL" / "inkfish." (di area gambar About) | Dibangun apa adanya; gambar sebagai placeholder berlabel [GAMBAR ...] | Tidak |
| 7 | Homepage | Featured clients | Lemkus, Tiger Wheel & Tyre, Kia, Afrisam dengan kutipan terpotong ("the brand's digita", "building a", "eCommerce experi", "elevated digital experi") | Dibangun apa adanya, termasuk fragmen-fragmen terpotong | Tidak |
| 8 | Homepage | Brands | "BRANDS WE'VE WORKED WITH" + 12 merek dengan layanan dan "MORE +" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Awards | "AWARDS & RECOGNITIONS" + AWWWARDS / THE FWA / CSS DESIGN AWARDS / WEBBY dengan hitungan; pengantar terpotong ("and developmen") | Dibangun apa adanya, termasuk fragmen terpotong | Tidak |
| 10 | Homepage | News | "LATEST NEWS" / "VIEW ALL" / dua artikel ("ARTICLE • 3 FEB 2024 • 4 MIN READ" / "Why Strong Brand Identity Is Important in Web Design" / "4MIN READ"; "ARTICLE • 3 MAR 2024 • 4 MIN READ" / "The Benefits of Aligning Your Team with Your Business Objectives" / "4MIN READ") | Dibangun apa adanya | Tidak |
| 11 | Homepage | Footer | "NEXT PAGE" / "WORK 32" / "WE WOULD LOVE TO HEAR FROM YOU. LET'S WORK — TOGETHER." / "GET IN TOUCH" / "CONTACT US" / "BUSINESS ENQUIRIES" / "hello@commonplacetwo.example" / "+27 72 611 3343" / "OPEN POSITIONS" / "hello@commonplacetwo.example" / "CAPE TOWN" / "14 UPPER PEPPER STREET" / "CAPE TOWN CBD, 8001" / "SOUTH AFRICA" / "BUSINESS HOURS" / "MONDAY TO FRIDAY" / "08:00 AM" / "-" / "18:00 PM" / "GMT (+2)" / "-" / "18:49:01" / "Commonplace Two® ©2026" / "DRIBBBLE" / "INSTAGRAM" / "LINKEDIN" / "BACK TO TOP" / "STUDIO NEWS" / "BEHIND THE DESIGN" (kutipan terpotong "a" dan "thoug") | Dibangun apa adanya; jam footer "18:49:01" dibangun STATIS (§8A r4 BELUM); fragmen terpotong dibiarkan apa adanya | Tidak — §8A r4 BELUM |
| 12 | WORK | Halaman kedua | "WORK 32" / "FILTER:" / "ALL WORK +" / "GRID" / "LIST" / "WHAT REMAINS" / "TENGILE MALAMALA" | Dibangun sebagai view terpisah di file yang sama | Tidak |
| 13 | Homepage | Scroll reveal | Section Work, About dan Awards (§8A r5 BELUM) | Dibangun statis, tanpa reveal saat scroll | Tidak — §8A r5 BELUM |

## Yang tidak bisa direplika (dan kenapa)

- Foto dan video karya asli — dibangun sebagai placeholder berlabel [GAMBAR ...].
- Preloader "Commonplace Two®" / "100%" — TIDAK dibangun (loading indicator, §8A r1 BELUM).
- Strip cookie — strip kecil non-covering di kanan bawah; teksnya hanya di §12 spec/prompt ("WE USE COOKIES" / "ACCEPT" / "DECLINE"), TIDAK dibangun.
- Label cursor-following (§8A r3, Terverifikasi): fill terminal diterapkan — label muncul opacity 0,3 detik linear; gerak mengikuti kursor JS-driven tanpa durasi CSS.
- Hover underline "WORK" (§8A r2, BELUM): garis bawah muncul instan saat hover, tanpa gerak/transisi.
- Jam footer (§8A r4, BELUM): "18:49:01" TIDAK terverifikasi berdetak (satu capture per load) — dibangun statis.
- Scroll reveal (§8A r5, BELUM): kemunculan saat scroll tidak terisolasi — build statis.
- Tidak ada stand-in durasi lain di build situs ini selain fill §8A r3 (0,3 detik, terukur terminal).
