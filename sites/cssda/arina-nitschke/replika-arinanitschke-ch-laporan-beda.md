# Laporan Beda — Beacon Labs Craft (gabungan No. 935)

Perbandingan antara situs asli (laporan inspeksi batch 147) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "Beacon Labs Craft", tombol "Book Free Chemistry Session" (dark-filled load 1, outlined/putih load 2), tombol menu tiga garis | Dibangun apa adanya; tombol dark-filled (state load 1) — §11 | Tidak |
| 2 | Homepage | Menu | Saat dibuka: "About", "For Individuals", "For Organizations", "How it Works", "Reviews", "Contacts", "Close"; tautan ada di struktur saat menu tertutup | Dibangun TERTUTUP (state default); tautan ada di struktur (nav tersembunyi, dibuka lewat tombol menu) — §11 | Tidak |
| 3 | Homepage | Hero | "Executive Coach &" / "Organizational Consultant" / "Beacon Labs Craft" / "Beacon Labs Craft" sangat besar / foto potret wanita bergaun merah / "As a relational coach I invite you and your team on a journey of self-awareness in a safe, receptive and supportive space" | Teks dibangun apa adanya; foto sebagai placeholder berlabel [GAMBAR ...] dengan reveal strip→penuh (§8A r1) | Tidak |
| 4 | Homepage | Akreditasi | "( Accreditation )" / "INSTRAD" / "The Business School for the World" / "HALDEN ASHGROVE EXECUTIVE EDUCATION" / "ECMA Global" / "Individual Accreditation" / "EQA PRACTITIONER" | Dibangun apa adanya | Tidak |
| 5 | Homepage | About (anchor) | "( My approach )" / "( About )" / tiga paragraf / "( Education )" / "Executive Coach, Halden Ashgrove" / "Executive Master in Change Management, INSTRAD" / "MSc in Economics" | Dibangun sebagai section di homepage yang sama, BUKAN view terpisah — §11 | Tidak |
| 6 | Homepage | I Work With | "( I Work With )" / "Individuals" / "( 01 )"–"( 05 )" dengan deskripsi masing-masing | Dibangun apa adanya | Tidak |
| 7 | Homepage | Reviews | "What Clients & Colleagues Say" / "( Reviews )" / nama + jabatan 4 klien (tanpa teks kutipan yang tertangkap) | Nama + jabatan dibangun apa adanya; teks kutipan tidak dibangun karena tidak tertangkap — §12 | Tidak |
| 8 | Homepage | Kontak/footer | "( Get in Touch )" / "You can schedule your free chemistry session" / "here" / "or simply leave me a message using the form below" / "Briefly describe your request – I'm here to listen and think together with You" / "Submit" / "hello@beaconlabscraft.example" / "+41 (00) 000-0000" / "About" / "For Individuals" / "For Organizations" / "How it Works" / "Reviews" / "Contacts" / "© 2025 Beacon Labs Craft. All rights reserved." / "Website by westroad-studio.example" | Dibangun apa adanya; form tidak fungsional (data-dead) | Tidak |
| 9 | Homepage | Hero reveal (§8A r1) | Foto strip tipis → potret penuh 3 detik kemudian tanpa scroll, tertangkap mid-transition | Dibangun dengan animasi CSS clip-path strip→penuh; durasi stand-in 1 detik dinyatakan di §11 (durasi asli "tidak tercatat") | Tidak — §8A r1 Terverifikasi, durasi tidak tercatat |
| 10 | Homepage | Heading About (§8A r2) | Scroll-driven, tertangkap mid-word "thougl" | Dibangun statis (teks penuh); tidak ada animasi scroll-driven | Tidak — §8A r2 BELUM |
| 11 | Homepage | Hover (§8A r3/r4) | Tombol booking / tombol menu: tidak ada perubahan terlihat | Dibangun tanpa efek hover | Tidak — §8A r3/r4 BELUM |
| 12 | Homepage | Header (§8A r5) / Reviews (§8A r6) | Header fixed; baris review horizontal scrollable tanpa gerak otomatis | Header dibangun fixed; baris review dibangun sebagai baris horizontal scrollable, tanpa gerak otomatis | Tidak — §8A r5/r6 BELUM |

## Yang tidak bisa direplika (dan kenapa)

- "About" adalah anchor, bukan halaman terpisah — dibangun sebagai section, bukan view (§11).
- Tombol booking tampil berbeda antar load (dark-filled load 1, outlined/putih load 2) — build memakai state load 1 (§11).
- Menu dibangun tertutup; tautan menu ada di struktur saat tertutup (§11).
- Durasi reveal foto hero (§8A r1) "tidak tercatat" — build memakai stand-in 1 detik yang dinyatakan di §11, bukan klaim durasi asli.
- Teks kutipan review — tidak ada teks kutipan yang tertangkap di screenshot, hanya nama + jabatan; tidak dibangun (§12).
- Foto potret asli — placeholder berlabel, bukan foto asli (§12).
- Hover (§8A r3/r4, BELUM): tidak ada perubahan terlihat — build tanpa efek hover.
- Semua durasi §8A lain "tidak tercatat"; r2 terkonfirmasi scroll-driven (scrub), bukan durasi timed.
- Tidak ada banner cookie yang terlihat di screenshot mana pun; tidak ada yang perlu diterima/ditolak.
