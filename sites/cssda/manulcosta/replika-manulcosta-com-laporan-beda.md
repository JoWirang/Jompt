# Laporan Beda — Freja Lind Craft (gabungan No. 634)

Perbandingan antara situs asli (laporan inspeksi batch 87) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Playground berubah saat scroll | Sebagian besar blank putih; komponen yang terlihat berubah-ubah antar view (load pertama kotak kecil tampil sebagian; reload strip input tipis; setelah scroll: "Type here...", "Button", "Imagine a new theme", "Try in AI theme ↗", "This portfolio is a living design system.") | Hanya komponen yang tertangkap yang dibangun (input "Type here...", tombol "Button", prompt retro arcade, "Try in AI theme ↗", "This portfolio is a living design system." / "Try creating a theme with AI."); blank/inkonsistensi dicatat §11 | Tidak — §8A BELUM; hanya yang tertangkap yang dibangun (§11) |
| 2 | Homepage | Hover "Work" | Tidak ada perubahan terlihat | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 3 | Homepage | Hover tombol playground "Button" | Tidak ada perubahan terlihat; hanya kursor jadi pointer | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 4 | Homepage | Scroll reveal section | Section terungkap berurutan; fade tidak dideskripsikan | Section tampil berurutan tanpa fade yang diklaim | Tidak — §8A BELUM |
| 5 | Homepage | Theme dots / "AI theme" | Tidak diklik, tidak diobservasi berubah | Dibangun sebagai kontrol statis; tidak mengubah tema | Tidak — §8A BELUM; fungsi tidak diklaim (§11) |
| 6 | Homepage | Hero + statistik | "LEAD PRODUCT DESIGNER · DESIGN SYSTEMS · AI" / "I make complex products" / "make sense." / paragraf / "20 years shaping digital products" / "5+ years focused on Design Systems" / "3 recent enterprise engagements" | Dibangun apa adanya | Tidak |
| 7 | Homepage | Selected work | Novamind, Halcyon, Lexora — judul, label, deskripsi, tag, "Read the approach" / "View full case →"; teks Halcyon tampil sebagian ("Reorganising every template library, fixing iOS and Android against code and") | Dibangun apa adanya; teks Halcyon tampil sebagian apa adanya | Tidak — teks tampil sebagian sesuai aslinya (§11) |
| 8 | Homepage | Experiences + How I work + penutup + footer | Daftar experiences 2026–2022, enam item HOW I WORK 01–06, paragraf penutup, footer/kontak | Dibangun apa adanya | Tidak |
| 9 | Halaman kedua | Klik "View full case →" (Novamind) | Bernavigasi ke /login?from=%2Fwork%2Fnovamind-design-systems — gate login: "PROTECTED AREA" / "Enter password" / "This portfolio is private. If you reached this page by mistake, the public visuals live at /case-visuals." / "PASSWORD" / "Sign in" | View kedua menampilkan gate login dengan teks-teks itu; tidak ada sign-in | Tidak — case tidak dibuka (§12) |

## Yang tidak bisa direplika (dan kenapa)

- Playground (§8A baris 1, BELUM, "tidak tercatat"): sebagian besar blank putih dan komponen yang terlihat berubah-ubah — build hanya membangun komponen yang tertangkap; tidak ada fill terminal untuk baris ini (kandidat terminal `logo-marquee 32s` / `pulse 2s` JANGAN dipetakan).
- Hover "Work" dan tombol playground "Button" (§8A baris 2–3, BELUM, "tidak tercatat"): tanpa perubahan terlihat — build tanpa perubahan hover.
- Scroll reveal (§8A baris 4, BELUM, "tidak tercatat"): fade tidak dideskripsikan — build tanpa fade yang diklaim.
- Theme dots / "AI theme" (§8A baris 5, BELUM, "tidak tercatat"): tidak diklik/diobservasi berubah — build sebagai kontrol statis; kandidat terminal `--theme-transition:180ms ease-out` JANGAN dipetakan.
- Isi case Novamind — gate login, tidak dibuka — tidak dibangun; hanya view login gate yang dibangun.
- Isi case Halcyon dan Lexora — tidak dibuka — tidak dibangun.
- Komponen playground selain yang tertangkap — blank putih / tidak konsisten antar view — tidak dibangun.
- Tidak ada baris Terverifikasi di §8A situs ini — tidak ada fill terminal.
