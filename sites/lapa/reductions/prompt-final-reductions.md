# PROMPT FINAL — Fieldnote Guild Press (#703, Lapa, batch 141)

Replika 1:1 situs Fieldnote Guild Press (https://fieldnoteguildpress.example) — homepage berbahasa Belanda + 5 sub-halaman (/pricing, /about, /blog = 404; /contact dan /careers ada). Tulis SEMUA copy dari spesifikasi `spesifikasi-reductions.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Header minimal sticky: logo "R" hitam kiri; tombol pil "MENU +" kanan (menu tidak dibuka — tidak ada item menu yang dibangun).
- Hero: H1 "THOUGHT LEADER OP HET GEBIED VAN" + kata berputar (CONTENT, RESEARCH, DESIGN, TECHNOLOGY — putar via JS) + "DÉ CREATIVE TECHNOLOGY ACADEMY". Tombol "BEKIJK ONS AANBOD" dan "NEEM CONTACT OP". Foto film set sebagai panel berlabel; badge smiley kuning bertuliskan melingkar "CREATIVE TECHNOLOGY ACADEMY"; indikator "Scroll".
- Foto classroom full-width sebagai panel berlabel (tanpa heading).
- "ONZE INCOMPANY TRAININGEN" (H2): baris pengantar "Inspirerende incompany trainingen om verder te groeien."; tombol "BEKIJK ALLE TRAININGEN"; 6 kartu training sesuai spesifikasi (nama, "4 DAGEN | INCOMPANY", topik ringkasan, harga, tombol "BEKIJK TRAINING →"). Satu kartu harga "1495,- p.p." TANPA tanda € — apa adanya.
- "LEER VAN ONZE INDUSTRY PROFESSIONALS" (H2): copy pengantar ringkasan; 7 anggota tim (nama + peran + "Instructeur").
- "DEZE STUDENTEN GINGEN JE VOOR" (H2): 5 siswa dengan topik ringkasan (BUKAN kutipan verbatim) + tombol "LEES MEER" per siswa + "BEKIJK ALLE STUDENTEN".
- Footer: wordmark raksasa "Fieldnote Guild Press" + "THE CREATIVE TECHNOLOGY ACADEMY"; kolom OPLEIDINGEN / OVER ONS / CONTACT / Follow us; baris bawah persis "2026 © Fieldnote Guild Press | Privacy Statement | Algemene voorwaarden | Part of Redpact | We Cut the Code 🔥".

## SUB-HALAMAN
- pricing.html, about.html, blog.html: 404. H1 "404"; H2 "PAGE NOT FOUND"; copy "Het lijkt erop dat je totaal de weg kwijt bent geraakt. Probeer weer op het goede pad te raken vanaf"; tautan "TERUG NAAR HOME" + panel catatan (screenshot asli tampak blank beige pucat; konten ini dari page data).
- contact.html: eyebrow "CONTACT"; H1 "VRAGEN OVER ONZE INCOMPANY TRAININGEN [foto grup inline] OF SPARREN OVER DE MOGELIJKHEDEN?"; copy persis; panel foto ruangan berlabel; panel catatan (field formulir tidak diamati detail).
- careers.html: eyebrow "READY TO SPICE UP YOUR LIFE?"; H1 "JOIN THE TEAM" (kolase foto oval inline setelah "THE" sebagai panel berlabel); copy ringkasan; H2 "VACATURES"; tombol "REDRUM →"; copy "Staat jouw droomfunctie er niet tussen? We worden graag omver geblazen! Stuur je CV en motivatiebrief per e-mail naar hello@fieldnoteguildpress.example".

## ATURAN
- 0 video, 0 gambar, 0 inline script. 0 <video> di HTML mentah — tidak ada video yang dibangun.
- JANGAN mengarang kutipan testimoni: siswa hanya ditampilkan dengan topik ringkasan, bukan kutipan.
- JANGAN mengarang isi menu "MENU +" — menu tidak dibuka.
- Harga "1495,- p.p." ditulis apa adanya (tanpa €); harga lain dengan €.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 (kata berputar) | tidak tercatat (durasi slide Swiper tidak ada di CSS) | tidak tercatat | BELUM terverifikasi |
| 2 | Loader/spinner | spin .8s linear infinite ada di CSS; 1 penyebutan "loader" di HTML mentah; loader tidak terlihat di browser | linear | BELUM terverifikasi |
| 3 | Header (sticky) | header sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Baris kartu (training/tim/testimoni geser horizontal) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 5 | Tombol/hover | transition all .2s; .3s; .4s cubic-bezier(.165,.84,.44,1) ada di CSS | cubic-bezier(.165,.84,.44,1); cubic-bezier(.645,.045,.355,1) | terverifikasi |
| 6 | Video (raw HTML) | 0 <video> di HTML mentah | tidak tercatat | terverifikasi |
| 7 | Cookie/modal/chatbot | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 8 | Badge smiley (rotasi?) | tidak tercatat (rotasi tidak terverifikasi) | tidak tercatat | BELUM terverifikasi |
| 9 | Footer | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | Halaman 404 (blank beige) | 404 statis (terverifikasi observasi — screenshot blank) | tidak tercatat | terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://fieldnoteguildpress.example — dicek terminal 28 Nov 2026, homepage 180.013 byte, CSS 2 file (Webflow + Swiper, 217.743 karakter).
- Font: Druk Medium, Druk Wide Medium, Made Mirage Personal Use, New Spirit, Playzone, Souvenirstd Demi, Suisseintl Regular.
- Warna token: #fafafa, #ff5c00, #0b0b0d, #8f56ff, #ede2de, #cba6d6, #120b2f, #ff8ffc, #e7e7e7. (#3898ec adalah default Webflow.)
- Durasi & easing: keyframes spin .8s linear infinite; swiper-preloader-spin 1s infinite linear; transition all .2s, .3s, .4s, .15s, .5s; cubic-bezier(.68,-.55,.265,1.55), (.165,.84,.44,1), (.645,.045,.355,1).
- Breakpoint: max-width 991px, 767px, 479px; min-width 1440px. Radius: 100rem, 2rem, 50%. Ukuran teks tersering: .875rem, 1rem, 4rem, 3rem, 1.25rem, 1.125rem.
- H1 di HTML mentah: class "heading-style-hero alt" ("Thought leader op het gebied van"); kata berputar adalah H1 class "outline-white alt": research, design, technology, content.
- 0 elemen <video> di HTML mentah. 1 penyebutan "loader" di HTML mentah.
- Meta description: TIDAK ADA di HTML mentah.
- Folder /tmp/reductions-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
