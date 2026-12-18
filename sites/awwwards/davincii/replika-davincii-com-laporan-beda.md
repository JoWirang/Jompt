# Laporan Beda — SyncHarbor (gabungan No. 732)

Perbandingan antara situs asli (laporan inspeksi batch 107) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Rotasi logo/teks melingkar hero | Logo "SyncHarbor" berputar/membalik — ring buram → melengkung tegak → terbalik/melengkung | Ring teks/angka hero berputar 30 detik linear infinite (FILL terminal) | Tidak — §8A r1 Terverifikasi, fill 30 detik |
| 2 | Homepage | Load fade hero | Screenshot pertama hampir seluruhnya gelap, berikutnya teks hero dan disc terlihat penuh | Fade-in hero 0,6 detik (stand-in §11) | Tidak — §8A r2 Terverifikasi, durasi tidak tercatat |
| 3 | Homepage | Carousel case study | Scroll-driven — satu kartu case, lalu kartu-kartu mengembang, Case 05 dan 06 muncul | Kartu mengembang saat scroll, transisi transform 0,8 detik ease-in-out (FILL terminal, scale .914893617 → 1) | Tidak — §8A r3 Terverifikasi, fill 0,8 detik |
| 4 | Homepage | Hover "MENU" / "SUPPORT" | Tidak ada perubahan terlihat di screenshot | Tanpa efek hover | Tidak — §8A r4 BELUM |
| 5 | Homepage | Header | "MENU", "[ PARTNER ]", "SYNCHARBOR" / "SyncHarbor", "©2026 ALL RIGHTS RESERVED.", "SUPPORT" | Dibangun apa adanya | Tidak |
| 6 | Homepage | Hero | Disc besar gelap, headline "Where Intelligence Becomes Living", "SyncHarbor unifies signals across markets, technology, human performance, and research into a single intelligence system.", "Join SyncHarbor" | Dibangun apa adanya; disc sebagai placeholder berlabel | Tidak |
| 7 | Homepage | "Our Quest" | "SyncHarbor exists to bring order to complexity. As information fragments and conditions shift, the ability to see clearly becomes the defining edge. We transform what is scattered into structured understanding revealing patterns, aligning focus, and enabling decisions that move with clarity and intent.", "Explore More" | Dibangun apa adanya | Tidak |
| 8 | Homepage | "Signal Domains" | "SyncHarbor unifies multiple domains — markets, technology, human performance, and research — into a single intelligence layer for continuous awareness and opportunity recognition.", "Each domain contributes distinct inputs that, when combined, create a more complete and adaptive understanding of changing conditions." | Dibangun apa adanya | Tidak |
| 9 | Homepage | "Our Features" | "Intelligence System", "Intelligence Engine", "Signal Platform" | Dibangun apa adanya | Tidak |
| 10 | Homepage | "Case Studies" | "ALL CASES", "Case 01" / "Northwind Ledger", "Case 05" / "Halcyon Row", "Case 06" / "Tessel Park" | Dibangun apa adanya | Tidak |
| 11 | Homepage | "Enter the System" | "Access follows alignment. Submit your details to initiate connection.", "Request Access" | Dibangun apa adanya | Tidak |
| 12 | Homepage | Footer | "0 1 2 3 5 13 21 34 55 89", "HOME", "PLATFORM", "ESSENCE", "PORTFOLIO", "CONTACT", "X", "INSTAGRAM", "TELEGRAM", "DISCORD", "YOUTUBE", "PRIVACY POLICY", "DISCLAIMER", "FAQ", "SyncHarbor WHITEPAPER", "TECHNOLOGY DETAILS, LIVING INTELLIGENCE SYSTEM", "THEFIRSTTHELAST" | Dibangun apa adanya | Tidak |
| 13 | /platform | Halaman kedua | "Built Across Domains", "Structured systems for capital, signals, and execution", "Platform" | Dibangun sebagai view kedua di file yang sama | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Rotasi logo (§8A baris 1, Terverifikasi): FILL terminal — rotasi **30 detik linear infinite** (`.icon-text` teks melingkar + `.numbers` ring angka). Catatan terminal: logo header sendiri adalah `<canvas class="logo-icon">` (digambar JS, tanpa rotasi CSS) — rotasi 30 detik milik teks/angka melingkar hero, bukan logo header.
- Load fade (§8A baris 2, Terverifikasi): durasi tidak terukur — kandidat terminal ragu (default .4s tidak terpasang pada judul hero). Stand-in §11: fade **0,6 detik**.
- Carousel case study (§8A baris 3, Terverifikasi): FILL terminal — kartu mengembang `transform .8s ease-in-out` (scale .914893617 → 1).
- Hover "MENU" / "SUPPORT" (§8A baris 4, BELUM): tidak ada perubahan terlihat — dibangun tanpa efek. Terminal: teks 0× di HTML statis (header dirender JS the framework).
- Teks rim melingkar di disc tidak terbaca → §12; disc dibangun dengan ring angka "0 1 2 3 5 13 21 34 55 89" yang terbaca.
- Tidak ada modal cookie di situs ini.
