# Laporan Beda — Type & Grid House (gabungan No. 402)

Perbandingan antara situs asli (laporan observasi ulang batch 41 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero | Hero merah koral, logo pill "Quatre / Cent / Quatre", nav "Projets", "Expertises", "Agence", "Contact", H1 "En mode solutions numériques depuis 2008" | Sama, verbatim; nav data-dead kecuali "Projets" yang membuka tampilan Projets | Tidak |
| 2 | Homepage | Pill bantuan | "Comment peut-on vous aider?" + enam pill: "J’aimerais voir ce que vous faites", "Je veux connaître vos spécialités", "Dites-m’en plus sur l’agence", "Je suis là pour prendre contact", "Où suis-je?", "I speak english" | Sama, verbatim | Tidak |
| 3 | Homepage | Sambutan | "BIENVENUE CHEZ Type & Grid House" + "Notre agence web s’est fait un nom avec son expertise, sa profondeur stratégique et son ingéniosité créative. Nos clients le co [terpotong]" + "numériques habiles, pensées pour évoluer." | Sama, verbatim; TIDAK dilengkapi | Tidak |
| 4 | Homepage | NOS PROJETS | "Feuilletez l’album"; "1/ 3" Éconofitness, "2/ 3" MNBAQ, "3/ 3" La Cage — masing-masing judul + deskripsi lengkap | Sama, verbatim; ketiga slide tampil statis berurutan; gambar berupa placeholder netral | Tidak |
| 5 | Homepage | NOS EXPERTISES | "Type & Grid House, pour mille et une raisons"; "01" "Solutions" + paragraf [terpotong] + "Sites de contenu", "Commerce électronique", "Outils numériques"; "02" "Services" + paragraf lengkap + 5 layanan; "Parcourez l’offre complète" | Sama, verbatim | Tidak |
| 6 | Homepage | NOS NOUVELLES | "La voix de Quatre- [terpotong]"; "Notre aventure du 4 jours, un an de transformation.", "Comment la Loi 25 redéfinit la gestion des données de test : focus sur l’anonymisation", "Nouveau site web pour Soucy Track"; "Nouvelles" | Sama, verbatim | Tidak |
| 7 | Homepage | Ajakan penutup | "Ça vous parle? Parlons-nous!" [terpotong di bawah tangkapan] | Sama, verbatim, dengan penanda terpotong | Tidak |
| 8 | Homepage | Footer | Alamat, email, telepon TIDAK terlihat di screenshot | TIDAK dibangun (hanya §12) | Tidak |
| 9 | Homepage | Dialog cookie | "Consentement aux fichiers témoins (cookies)" + "Personnaliser" / "Refuser tout" / "Accepter tout"; dialog meredupkan halaman dan tetap terbuka | TIDAK dibangun (hanya §12) | Tidak — dialog tidak pernah direplika |
| 10 | Homepage | Carousel scroll | Berubah 1/3 → 2/3 → 3/3 saat scroll, tanpa gerakan antar slide yang tertangkap | Ketiga slide tampil statis; tidak ada gerakan antar slide | Tidak — lihat "Yang tidak bisa direplika" |
| 11 | Homepage | Hover Projets/Expertises | Tidak teruji — target tertutup overlay cookie | Tanpa efek hover yang dibangun | Tidak |
| 12 | Projets | Halaman kedua | "Des collaborations qui font notre fierté" — "350 [terpotong, tertutup dialog cookie]"; daftar filter + daftar proyek tidak terlihat | Sama, verbatim; hanya judul + "350 [terpotong]" | Tidak |
| 13 | Homepage | String observasi pertama | "Des sites web performants, accessibles et conçus pour générer des résultats.", "Projets à la une", "VOIR NOS EXPERTISES" — semuanya 0× (cek terminal) | TIDAK dibangun | Tidak — string salah, hanya §12 |

## Yang tidak bisa direplika (dan kenapa)

- Gerakan antar slide carousel: observasi ulang hanya menangkap pergantian nomor 1/3 → 2/3 → 3/3, tanpa gerakan yang tertangkap — build menampilkan ketiga slide secara statis; nilai terminal 300ms ease / 350ms show-hide dicatat terminal-only dan §8A #1 tetap "tidak tercatat".
- Hover "Projets"/"Expertises" tidak bisa diuji karena dialog cookie menutupi target — build tidak mengarang efek hover; §8A #2 tetap "tidak tercatat".
- Dialog cookie tidak pernah direplika di build (teks hanya §12), meskipun dialog itu yang menghalangi pengujian hover.
- Paragraf sambutan lengkap, alamat/email/telepon footer, dan daftar filter Projets tidak terlihat di screenshot — tidak dibangun, hanya §12.
- Gambar proyek asli tidak bisa dipakai di file mandiri — build memakai placeholder netral.
- "Tourisme Montréal" (logo klien berupa gambar, tanpa teks/alt di HTML) tidak dapat dikonfirmasi — tidak dibangun.
