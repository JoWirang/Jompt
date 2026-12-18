# Laporan Beda — Tessa Mercer Two (gabungan No. 921)

Perbandingan antara situs asli (laporan inspeksi batch 145) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Loader/preloader | Tidak ada yang terlihat | Tidak dibangun | Tidak — §8A r1 BELUM |
| 2 | Homepage | Hover "Work with us" / "Lumnea" / "ScreenFrame" | Tidak ada perubahan yang terlihat | Tanpa perubahan saat hover (opacity ikon 0.3→0.5 instan, sesuai CSS asli) | Tidak — §8A r2 BELUM |
| 3 | Homepage | Header/sticky | Tidak ada header/navigasi sama sekali | Tidak dibangun | Tidak — §8A r3 BELUM |
| 4 | Homepage | Video/slideshow/jam/mouse-follow | Tidak ada yang terlihat | Tidak dibangun | Tidak — §8A r4 BELUM |
| 5 | Homepage | Hero | Foto profil, "Pragmatic product designer, design leader & occasional maker.", intro terpotong "…scaling high-performing design t…", strip "Instance.design", "In 2024, I started Instance.design — a small design studio to help founders, agencies & design teams", "Work with us ↗" | Dibangun apa adanya, intro ditampilkan terpotong | Tidak |
| 6 | Homepage | WORK EXPERIENCE | "Ryt Bank — 2025 - Present", "Setel — 2019 - 2025", "Kaodim — 2018 - 2019", "Fave — 2016 - 2018", "KFit — 2015 - 2016", "REV Asia — 2011 - 2015" | Dibangun apa adanya dengan dotted leaders | Tidak |
| 7 | Homepage | CASE STUDIES | Tiga kartu gambar (phone in hand, team photo, watch/phone) + "My full professional portfolio with design case studies & leadership projects is available on request. Contact me for access." | Kartu dibangun sebagai placeholder gambar + teks verbatim | Tidak |
| 8 | Homepage | SIDE PROJECTS | "I've built simple tools & products as an excuse to code for fun. Here are some of them." + 11 proyek dengan status (Active / Inactive / Archived) | Dibangun apa adanya | Tidak |
| 9 | Homepage | Link Lumnea | Link MATI — ERR_CONNECTION_CLOSED di browser, curl HTTP 000 | Dibangun apa adanya dengan href trylumnea.com + §11 mencatat link mati saat observasi | Tidak |
| 10 | Homepage | ScreenFrame | Membuka App Store (eksternal) | Item daftar dibangun sebagai teks; halaman App Store TIDAK dibangun, hanya didokumentasikan di §9/§11 | Tidak |
| 11 | Homepage | ENGAGEMENTS | "I occasionally accept invitations to speak at events, meet-ups & workshops to share things that I ca…" + empat foto | Dibangun apa adanya, teks ditampilkan terpotong + empat placeholder foto | Tidak |
| 12 | Homepage | CONTACT ME | "For official inquiries, please send an email to Tessa Mercer Two at gmail dot com. You can also reach ou…", "Twitter — @tessamercertwo", "LinkedIn — Tessa Mercer Two" | Dibangun apa adanya, teks ditampilkan terpotong | Tidak |
| 13 | Homepage | Footer | "© 2026 Tessa Mercer Two. Made in Malaysia" | Dibangun apa adanya | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Halaman Lumnea MATI saat observasi (ERR_CONNECTION_CLOSED + curl HTTP 000) — tidak ada konten halaman untuk direplika; link dibangun apa adanya (§11).
- Halaman App Store ScreenFrame adalah halaman kedua EKSTERNAL — hanya didokumentasikan, tidak dibangun.
- Intro, engagements, dan contact terpotong di screenshot — ditampilkan terpotong, JANGAN dilengkapi (§12).
- Reload akhir mengembalikan posisi scroll di tengah halaman — perilaku browser, bukan elemen situs; tidak dibangun.
- Tidak ada cookie banner, pop-up, atau chat widget di situs ini.
