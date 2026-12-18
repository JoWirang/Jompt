# Laporan Beda — Primer Lab Group/Primer Lab Group (gabungan No. 334)

Perbandingan antara situs asli (laporan inspeksi batch 27 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Latar | Latar off-white/krem hangat | Latar krem hangat (ivory) | Tidak |
| 2 | Homepage | Header | "Primer Lab Group/Primer Lab Group™" di kiri; jam live dan "Copenhagen" di kanan; menu "Services", "Our work", "About us" | Sama; jam live memakai JavaScript sungguhan zona Europe/Copenhagen, berdetak tiap 1 detik | Tidak — nilai jam teramati ("17:42:55") tidak muncul literal di file karena jam memakai waktu sungguhan, itu bukan cacat |
| 3 | Homepage | Hero | Hero merah terang: "Primer Lab Group/Primer Lab Group is a Copenhagen based strategic design and technology agency creating impactful brands" / "HEY YOU!" / "Whether you require a new brand identity, web design and development, mobile app creation, a full e-commerce experience or something else entirely, we deliver a solution crafted around your needs." / "Read more about us" | Sama, verbatim; hero merah dengan teks putih besar | Tidak |
| 4 | Homepage | Item case | 17 item case dengan judul, subjudul, dan tag (Lindholm Boarding School s.d. Atlantic Express) | Sama, verbatim, 17 kartu — SEKALI | Tidak — set yang sama berulang kedua kalinya di page data; build menampilkannya sekali, pengulangan dicatat di §12 |
| 5 | Homepage | Tautan "Go to" | "Go to /atlantic-express", "Go to /cofolio", "Go to /national-heritage-museum", "Go to /implementa-group-2023", "Go to /nitrex", "Go to /hasselt-foundation", "Go to /rudolf-care", "Go to /norda11", "Go to /hans-justo-identity", "Go to /orka-labs", "Go to /satiro", "Go to /ws-audiotech", "Go to /curan", "Go to /lindholm-boarding-school", "Go to /openair-museum", "Go to undefined" ×3 | Sama, verbatim, sebagai satu baris tautan di bawah grid case | Tidak |
| 6 | Homepage | Carousel karya | Carousel gambar case dengan tombol "previous" dan "next"; gambar besar "Flow Bottle" di atas; tidak ada geser otomatis; tombol diblokir dialog cookie | Kartu case statis + tombol "previous"/"next" (data-dead, tanpa geser) | Tidak — tombol tidak bisa diklik saat observasi, jadi perilakunya BELUM TERAMATI |
| 7 | Homepage | Klien | Heading "Current and recentclients" (tanpa spasi); daftar nama klien panjang termasuk pengulangan ("Exploratorium North" ×2, "BLOKK" ×2, "Trygga" ×2) | Sama, verbatim, termasuk pengulangan | Tidak |
| 8 | Homepage | Section merah | "LASTING FIRST IMPRESSIONS" + "With a small team, we specialize in creating e-commerce solutions, websites, visual identities, and" (terpotong persis di situ) | Sama, verbatim, terpotong persis | Tidak |
| 9 | Homepage | About | "With over a decade of experience in the industry, we take pride in our journey so far. Over the years" (terpotong) / "Our team can deliver everything from concept to finished production. They form a multidisciplinary t" (terpotong) | Sama, verbatim, terpotong persis | Tidak |
| 10 | Homepage | Newsletter | "Our Seasonal Newsletter" / "Sign up for our newsletter and get the latest updates, exclusive insights." / field "type your email" | Sama, verbatim; field tidak berfungsi (form dicegah submit) | Tidak |
| 11 | Homepage | Dialog cookie | Dialog merah di tengah, halaman di belakangnya blur, tanpa tombol X; teks "A few cookies", tombol DECLINE/ACCEPT, toggle Necessary/Functional/Statistical/Marketing, "powered by: ConsentLayer" | TIDAK direplika di build — teksnya hanya di §12 spesifikasi | Tidak — aturan keras: banner cookie/persetujuan tidak pernah direplika di build |
| 12 | Homepage | Loading | Load pertama putih kosong; ter-paint setelah reload | Build memakai halaman yang ter-paint pada load kedua | Tidak |
| 13 | Footer | Teks footer | "Working at Primer Lab Group/Primer Lab Group" / "Office Address" / "Harbour Square 8,3 1067 Copenhagen, Denmark" / "Contact us" / "Tell us about your project." / "Let's collaborate and make great stuff." / "Write us" / "+45 00 00 00 00" / "CAN WE HELP YOU?" / "© Primer Lab Group/Primer Lab Group -" / "2026" / "Facebook" / "Instagram" / "LinkedIn" / "Join" / "Privacy Policy" / "Cookies" / "Outside working hours, write us." | Sama, verbatim | Tidak |
| 14 | Halaman kedua | "See all of our work" | Klik ditolak sebagai "covered" oleh dialog cookie — tidak ada halaman kedua yang teramati | Tidak ada halaman kedua di build; tautan data-dead | Tidak |
| 15 | Semua | Durasi | Jam live 1 detik per detak (terukur browser); durasi lain tidak tercatat | Jam memakai setInterval 1000ms; baris §8A lain tetap "tidak tercatat" | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Dialog cookie merah: tidak pernah direplika di build (aturan keras) — teksnya hanya di §12.
- Halaman kedua tidak teramati karena dialog memblokir semua klik — tidak ada yang direplika sebagai halaman kedua.
- Foto-foto carousel karya (mis. "Flow Bottle") tidak direplika — build memakai kotak abu-abu netral sebagai placeholder.
- Nilai CSS terminal (Wave 2s, shake .5s, sweep 4s, slide-enter) tidak dapat dipetakan pasti ke animasi yang diamati browser — hanya masuk section terminal, tidak direplika sebagai gerakan.
