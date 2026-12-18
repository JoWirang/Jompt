# Laporan Beda — Elena Vance (gabungan No. 595)

Perbandingan antara situs asli (laporan inspeksi batch 79) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load — kamera hero 3D pan/zoom; pria + tangan di posisi berbeda tiap load (parallax) | Kamera pan/zoom; posisi pria + tangan berbeda tiap load | Figur 3D diganti placeholder berlabel "[Gambar] Pria berkacamata dengan hoodie abu-abu dan laptop, duduk di tangan raksasa" yang statis; gerakan kamera tidak direplika | Tidak — Terverifikasi, "tidak tercatat" (§8A); gerakan kamera JS tanpa durasi terukur |
| 2 | Homepage | Hover toggle Day–Sunset–Night | Pencahayaan hero berubah (biru siang / pink-ungu sunset / aurora hijau gelap malam) + marker toggle bergerak | Toggle berfungsi: klik Day/Sunset/Night mengganti latar hero (biru siang / pink-ungu sunset / aurora hijau gelap malam) dan memindahkan marker toggle | Tidak — ganti tema/state (§8A BELUM); durasi 0.5s hanya terminal-only |
| 3 | Homepage | Scroll — kamera hero zoom ke scene 3D | Pria membesar, headline menjauh saat scroll | Hero statis; zoom kamera tidak direplika | Tidak — Terverifikasi, "tidak tercatat" (§8A); zoom scroll-driven JS tanpa durasi |
| 4 | Homepage | Scroll — pose figur 3D antar section | Pose berubah: jongkok / berdiri / duduk | Figur diganti placeholder berlabel per section (jongkok di "D" Creative Developer, berdiri dengan tangan terlipat, duduk di batu di bawah aurora) yang statis | Tidak — Terverifikasi, "tidak tercatat" (§8A) |
| 5 | Homepage | Scroll — tumpukan kartu proyek 3D | Kartu berputar/bergerak saat scroll | Kartu ditampilkan sebagai tumpukan statis berlabel; rotasi/gerakan tidak direplika | Tidak — Terverifikasi, "tidak tercatat" (§8A) |
| 6 | Homepage | Scroll — latar putih→aurora malam ("In Good Company") | Latar berubah ke aurora malam | Section "In Good Company" memakai latar aurora malam (gelap hijau) sebagai latar section, tanpa transisi durasi | Tidak — tukar latar/state (§8A BELUM) |
| 7 | Homepage | Hover kontrol Day/Night (pass kedua) | Sama seperti baris 2 | Sama seperti baris 2 (toggle yang sama) | Tidak — sama seperti baris 2 |
| 8 | Homepage | Jam footer | "LOCAL TIME" "08:25 in India" "GMT +5:30", maju per menit (08:19→08:25/08:26) | Jam JS nyata: dihitung dari zona waktu Asia/Kolkata (GMT+5:30), tick per menit, format "HH:MM in India" + "GMT +5:30" | Tidak — jam nyata per menit |
| 9 | Homepage | H1 + intro | "Websites That Sell. AI That Never Sleeps." / "That's me, on my third coffee." / "I'm Sagar, a web developer. I design and build your website, your online store, and the AI tools that do the busywork for you, so more people find you, trust you and buy from you." | Dibangun apa adanya | Tidak |
| 10 | Homepage | "Get Found. Get Chosen. Get Bought." / "Me, building your next site." | Teks terlihat | Dibangun apa adanya | Tidak |
| 11 | Homepage | Ulasan klien | "WHAT CLIENTS SAY" "04/11" / "Thanks for the fast delivery and professionalism Sagar" / "Lijoi" / "★ 5.0 · ANIMATED WEBSITE" | Dibangun apa adanya | Tidak |
| 12 | Homepage | "Creative Developer" + daftar layanan | "Your website should bring you customers, not just sit there. I build sites that show up on Google, make people trust you, and turn visits into sales." / "I care about one thing: that your site does its job. Not just looking good, but bringing in sales, answering your customers' questions, and working perfectly on launch day and every day after." / "Websites that bring you customers" / "3D & animated sites people remember" / "Online stores built to sell" / "[terpotong]" | Dibangun apa adanya; item keempat dikutip "[terpotong]", tidak dilengkapi | Tidak |
| 13 | Homepage | "Selected Work" | "Selected Work." / "MARIANNA CALIANDRO" / "See project" / "Your brand, built to sell. Open it up and see who already trusts me with theirs." | Dibangun apa adanya; kartu proyek diganti placeholder berlabel | Tidak |
| 14 | Homepage | "In Good Company" | "In Good Company." + logo "LIJOI", "SECND SOUL", "RGA", "MARIANNA CALIANDRO", "Toronto Distillery", "afflu.", "BRASS KNUCKLES FIGHT KLUB", "BRASS KNUCKLES Fashion House", "ApexFlowLabs" | Dibangun apa adanya sebagai grid logo di latar aurora malam | Tidak |
| 15 | Homepage | "Where code meets art" / "How We Work Together" | "Where code meets art." / "How We Work Together" + paragraf + langkah "Shape" "Build" "Launch" + frame video (tangan menulis "Elena Vance" / "more pages" dengan tinta biru) | Dibangun apa adanya; frame video diganti still frame berlabel "Video placeholder — frame video 'How We Work Together'" (gerakan tidak terkonfirmasi) | Tidak — still frame (§11) |
| 16 | Homepage | Footer | "Still scrolling? Good sign." / "Got A Project In Mind?" / "Email me" / "hello@elenavance.example" / "I usually reply within a day." / PAGES / SOCIAL / "LOCAL TIME" / "STATUS" "Open for new projects" / "© 2026 Sagar K. Ghosh" / "Back to top ↑" | Dibangun apa adanya; "SOUND" hanya teks header, tanpa audio | Tidak |
| 17 | Work | Halaman kedua | "WORK" raksasa + figur duduk di "R"; "SELECTED" raksasa; proyek "SECND SOUL" "Share your warmth." / "View project"; meta Role Solo developer / Client Secnd Soul / Services E-commerce, Headless Commerce / Year 2026; "A fashion brand that gives to someone experiencing homelessness with every sale, and a bespoke headless storefront that stays online even when Shopify doesn't."; tombol "Mix"; tumpukan screenshot mengipas | Dibangun sebagai view kedua (klik "Work" di footer, "See all work", atau "See project"); figur dan tumpukan screenshot diganti placeholder berlabel | Tidak — dibangun sebagai view kedua |
| 18 | Semua | "Things I Do For You" / ulasan "06/11" | TIDAK terlihat di screenshot | TIDAK dibangun | Tidak — tidak teramati (§12) |

## Yang tidak bisa direplika (dan kenapa)

- Scene 3D hero (kamera pan/zoom, zoom scroll, pose figur, tumpukan kartu berputar): digerakkan JS/WebGL di situs asli tanpa durasi CSS terukur; build memakai placeholder berlabel "[Gambar] …" yang statis — semua baris terkait §8A "tidak tercatat".
- Toggle tema: durasi transisi kontrol 0.5s hanya ada di inspeksi terminal (terminal-only) dan TIDAK diisi ke §8A; build memakai transisi 0.5s pada marker/latar sebagai state toggle, bukan sebagai durasi animasi §8A.
- Frame video "How We Work Together": gerakan TIDAK terkonfirmasi di screenshot — build memakai still frame berlabel, bukan video yang diputar.
- Daftar layanan "Things I Do For You" dan ulasan "06/11" Marianna: tidak terlihat di screenshot; tidak dibangun (§12).
- Item keempat daftar layanan: terpotong di view ("[terpotong]"); tidak dilengkapi.
- "SOUND": hanya teks header, tanpa audio dan tanpa elemen `<audio>`.
- "MENU": hanya teks header; tidak ada menu yang dibuka.
- Tidak ada harga; tidak ada form yang diisi.
- Tidak ada cookie modal, pop-up newsletter, atau chat widget yang terlihat; tidak ada yang dibangun.
