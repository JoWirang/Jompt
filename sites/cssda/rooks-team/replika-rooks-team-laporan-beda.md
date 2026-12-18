# Laporan Beda — OpenDesk Learn Team (gabungan No. 604)

Perbandingan antara situs asli (laporan inspeksi batch 81) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Scroll daftar kerja | Daftar kerja maju (Serotoninn→Molfar→Manava) + preview/caption berganti saat scroll | Preview berganti mengikuti scroll (JS scroll-linked) dan klik baris daftar; urutan Serotoninn→Molfar→Manava | Tidak — §8A Terverifikasi, "tidak tercatat" (KANDIDAT terminal-only) |
| 2 | Homepage | Hover "PICK A TIME" | 4 bracket L hijau muncul | Hover state: 4 bracket L hijau muncul saat di-hover; tanpa durasi | Tidak — §8A BELUM, hover state |
| 3 | Homepage | Hover "OneZero" | Putih+tebal + bracket hijau | Hover state: putih+tebal + bracket hijau saat di-hover; tanpa durasi | Tidak — §8A BELUM, hover state |
| 4 | Homepage | Karakter "<" ">" melayang | "<" dan ">" melayang di hero, posisi beda antar load | "<" dan ">" melayang di hero (satu susunan) | Tidak — §8A BELUM; posisi persis tiap load tidak tercatat (§12) |
| 5 | Homepage | Kursor | Titik hijau + trail "<" mengikuti pointer di atas preview | Titik hijau + trail "<" JS nyata mengikuti pointer di seluruh halaman | Tidak — §8A Terverifikasi, "tidak tercatat" (KANDIDAT terminal-only) |
| 6 | Homepage | Hero | "WEB OpenDesk Learn STUDIO" / "FOUR ENGINEERS" / "/ LED BY DMYTRO HRACHOV" / "Your design, built right." / "From first interaction" (hijau) / "to" / "the systems behind it." / "• LET'S TALK" / "SEE THE WORK" | Dibangun apa adanya | Tidak |
| 7 | Homepage | Header | Logo chevron + "OpenDesk Learn", "WORK", "ABOUT", "AGENCIES", "SERVICES", "BLOG", "CONTACT", "EN / UA", hitam "• LET'S TALK" | Dibangun apa adanya | Tidak |
| 8 | Homepage | Selected work | "Selected work", "<01> Serotoninn", "<02> OneZero", "<03> Molfar Institute", "<04> NOAR", "<05> Manava", "ALL WORK ↗" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Preview Serotoninn | "SEROTONINN", "WHERE GLAM MEETS GRUNGE", "LIFE FORCE", "SEE COLLECTION", "MENU +", "SHOP ALL", "CATEGORIES +", "BAG. 0", "SEARCH", "FAVORITES. 0" | Dibangun apa adanya sebagai preview aktif pertama | Tidak |
| 10 | Homepage | Preview Molfar | "MOLFAR INTELLIGENCE INSTITUTE", caption "Molfar Institute", deskripsi rebuild, tag "MIGRATION", "WORDPRESS", "VITE", "SWIPER.JS", "11 WEEKS", "2025" | Dibangun apa adanya | Tidak |
| 11 | Homepage | Preview Manava | "MANAVA MULTIVERSE", caption "Manava", deskripsi Next.js/Directus, tag "PRODUCT", "NEXT.JS", "DIRECTUS", "THREE.JS", "SWIPER.JS", "13 WEEKS", "2025" | Dibangun apa adanya | Tidak |
| 12 | Homepage | Preview OneZero / NOAR | Isi preview tidak teramati di screenshot | Isi preview tidak dibangun; baris daftar tetap tampil | Tidak — tidak teramati (§12) |
| 13 | Homepage | Ajakan + Let's talk | "Have a website or product to build?" + "• LET'S TALK"; "Let's talk", "• START WITH A CONVERSATION", "Book a call", paragraf, "PICK A TIME", "Dmytro Hrachov", "Founder, replies personally" | Dibangun apa adanya | Tidak |
| 14 | Homepage | Form | Label/placeholder "I'M A", "DESIGN STUDIO", "AGENCY", "BUSINESS", "DESIGNER", "FULL NAME *", "Your full name", "EMAIL *", "Your email", "COMPANY OR STUDIO", "Optional", "BUDGET", "Not sure yet", "WHAT ARE WE BUILDING? *", "What should it do? Share a design or brief, your target date and any existing systems." | Dibangun apa adanya; form tidak mengirim apa-apa (tidak diisi saat observasi) | Tidak |
| 15 | Homepage | Footer | "OR WRITE TO:", "hello@opendesklearn.example", "LINKEDIN", "TELEGRAM", "INSTAGRAM", "CONTRA", "• SEND PROJECT DETAILS", "* Required. We only use your details to reply to this request. Dmytro replies within 1–3 business days.", pita chevron, headline ulang, "ARRANGE A CALL ↗", kolom SITE dan SOCIAL, "© 2026 OpenDesk Learn · opendesklearn.example", "PRIVACY & COOKIE POLICY" | Dibangun apa adanya | Tidak |
| 16 | Work | Halaman kedua | "20+ DESIGN NICHES", "250+ PROJECTS", ladang chevron ">", "Websites, stores and products.", "Explore the interfaces and the", "engineering behind them.", "/ LED BY DMYTRO HRACHOV", "• LET'S TALK" | Dibangun sebagai view kedua (klik "WORK" atau "ALL WORK ↗") | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Scroll daftar kerja (§8A baris 1, Terverifikasi, "tidak tercatat"): tidak ada animation-timeline; pergantian preview digerakkan JS; build memakai JS scroll-linked.
- Kursor titik hijau + trail "<" (§8A baris 5, Terverifikasi, "tidak tercatat"): .cursor-canvas/.flock-canvas ada di CSS tanpa durasi; trail digambar di canvas JS; build memakai JS nyata mengikuti pointer. Footer_drift 4.4s linear infinite adalah animasi panah footer, bukan trail kursor — tidak dipetakan ke baris ini.
- Karakter "<" ">" melayang (§8A baris 4, BELUM): posisi beda antar load dan posisi persis tiap load tidak tercatat — build menampilkan satu susunan "<" dan ">" melayang.
- Hover "PICK A TIME" dan hover "OneZero" (§8A baris 2–3, BELUM): hover state tanpa durasi.
- Section tengah (tim, cara kerja, toolkit, FAQ) tidak terbaca di screenshot — tidak dibangun.
- Isi preview OneZero dan NOAR tidak teramati — tidak dibangun.
- Halaman About, Agencies, Services, Blog, Contact, OpenDesk Learn.Commerce tidak dibuka — tidak dibangun.
- Tidak ada banner cookie/privacy di situs ini — tidak dibangun.
