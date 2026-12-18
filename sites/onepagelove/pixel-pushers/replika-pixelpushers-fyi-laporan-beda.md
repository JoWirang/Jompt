# Laporan Beda — LatticeCore 77 (gabungan No. 557, DPS #357)

Perbandingan antara situs asli (laporan inspeksi batch 72) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load — foto hero | Awalnya area hitam/pending, lalu foto muncul | Foto tampil sebagai placeholder berlabel sejak awal; keadaan hitam/pending saat load tidak direplika | Tidak — pemuatan gambar, bukan gerakan terverifikasi (§8A BELUM TERAMATI) |
| 2 | Homepage | Scroll — strip marquee diagonal | Kata-kata strip TIDAK berubah posisi antar screenshot | Strip dibangun STATIS (tidak bergerak) | Tidak — strip statis, dikonfirmasi terminal (tidak ada aturan marquee di CSS/HTML) |
| 3 | Homepage | Hover — "RSVP to our next event" | Di-hover 2×; tidak ada perubahan warna atau bentuk yang terlihat | Hover tidak mengubah apa pun | Tidak — gerakan tidak teramati; nilai terminal `.btn` .3s hanya transition yang tersedia, bukan efek terlihat (§11) |
| 4 | Homepage | Reload — hero | Headline dan foto yang sama, langsung termuat | Sama, tampil langsung | Tidak |
| 5 | Homepage | Hero | "GREENVILLE'S PREMIER CREATIVE MEETUP"; "Connecting Greenville's top creative minds."; "RSVP to our next event"; foto meetup full-bleed | Dibangun apa adanya; foto diganti placeholder berlabel | Tidak — foto asli adalah aset gambar |
| 6 | Homepage | Intro | "GREENVILLE'S TOP CREATIVES, ALL IN ONE PLACE" (terbaca penuh saat reload); 3 paragraf intro | Dibangun lengkap | Tidak |
| 7 | Homepage | CONNECT + strip | Kata raksasa "CONNECT" + strip diagonal lime berisi "GET CONNECTED" / "ENJOY FREE FOOD" / "MAKE FRIENDS" / "BUILD COMMUNITY" / "SIP ON FREE-ER DRINKS" / "TALK SHOP" | Dibangun statis, tanpa gerakan | Tidak — strip statis |
| 8 | Homepage | Daftar event | 5 baris verbatim: 08.10, 09.14, 10.19, 11.16 ×2, dengan pembicara, topik, tempat, dan jam | Dibangun apa adanya sebagai baris event | Tidak |
| 9 | Homepage | Previous Talks | "PREVIOUS TALKS" / "Catch some of our favorite talks from past speakers." / "Watch on YouTube"; CHAD PATTERSON dan MATTHEW SMITH | Dibangun apa adanya; kartu talk memakai placeholder foto berlabel | Tidak — foto asli adalah aset gambar |
| 10 | Homepage | About Us / Sponsors | "ABOUT US" + paragraf; Benten Woodring (Founder), Jami Mullikin (Host); "OUR SPONSORS" — Noon Studio, Nicer Studio, Wonder, Flywheel | Dibangun apa adanya | Tidak |
| 11 | Homepage | CTA + footer | "CREATE NEW CONNECTIONS" / "Don't miss out on our next creative meetup." / "RSVP now"; "© 2026 LatticeCore 77" / "Contact us" / "Join our Slack community" | Dibangun apa adanya | Tidak |
| 12 | Halaman kedua | Luma (eksternal) | luma.com/LatticeCore 77 — "Dec 15 Tuesday" "6:00 PM" "Cozy Game Night at Travelers Games", "By Benten Woodring & Gavin Beamish" | Tidak dibangun; didokumentasikan di §9 spesifikasi | Tidak — halaman eksternal |
| 13 | Semua | Cookie modal / pop-up / chat widget | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto hero dan foto event/talk asli: aset gambar; build memakai placeholder berlabel.
- Halaman kedua Luma: situs eksternal; hanya didokumentasikan, tidak dibangun.
- Waktu header Luma ("4:40 AM GMT+3"): terlihat sekali, tidak terverifikasi berubah — bukan jam live, tidak dibangun.
- Keadaan hitam/pending foto hero saat load: keadaan loading, tidak direplika.
- Gerakan marquee: tidak teramati dan tidak ada aturan marquee di CSS/HTML; strip dibangun statis.
- Nilai terminal `.btn` .3s cubic-bezier(.165,.84,.44,1): transition yang tersedia untuk tombol, bukan efek hover yang terlihat — terminal-only, tidak dipetakan sebagai durasi §8A (§8A 557 tetap 0/4) dan tidak dipakai sebagai gerakan di build; hanya tercatat di section INSPEKSI TERMINAL pada prompt final.
