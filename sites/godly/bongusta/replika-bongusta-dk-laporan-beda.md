# Laporan Beda — Morrow Objects North (gabungan No. 781)

Perbandingan antara situs asli (laporan inspeksi batch 117) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Announcement bar | 3 pesan berputar antar load: "Fri fragt over 499 kr." / "30 dags returret" / "Betal nemt med Klarna" | Dibangun berputar dengan siklus JS; interval stand-in 5 detik per pesan (lihat §11 spec) | Tidak — stand-in tercatat |
| 2 | Homepage | Header | "Shop" / "New Arrivals" / "Soft gifts" / "Journals" / "Morrow Objects North" / "English" + ikon akun/search/bag | Dibangun apa adanya; "New Arrivals" membuka view kedua | Tidak |
| 3 | Homepage | Hero | Foto dua panel besar (adegan interior: bathrobe pink, ubin bermotif, handuk bergaris) | Dibangun apa adanya; foto diganti placeholder "[GAMBAR — foto hero dua panel]" | Tidak |
| 4 | Homepage | Newsletter fly-out | "Morrow Objects North NEWSLETTER" + "Sign up for 10% off your first order, early access, news and much more." + "First name" / "E-mail" / "SUBSCRIBE" (kanan bawah) | Dibangun sebagai panel fixed kanan bawah | Tidak |
| 5 | Homepage | Modal cookie | Modal fullscreen Cookiebot/Usercentrics menutupi halaman, meredupkan semuanya | TIDAK dibangun; teks modal hanya di §12 spec | Tidak — aturan keras |
| 6 | Homepage | Section di bawah hero | Tidak teramati (terhalang modal) | TIDAK dibangun | Tidak — tidak teramati |
| 7 | Homepage | Scroll | Halaman tidak bergerak saat scroll (terhalang modal) | Statis; tidak ada gerak yang dibangun | Tidak — §8A r2 BELUM |
| 8 | Homepage | Hover "Shop" | Ditolak sebagai tertutup modal; tidak ada efek teramati | Tidak ada efek hover yang dibangun | Tidak — §8A r3 BELUM |
| 9 | /collections/news | New Arrivals | "News" + "The latest additions…" + "Filter" + 4 produk dengan harga ("NEW" / "Pinstripe Rug" / "Iris & bistre" / "From 950 kr." / "Percale Bed Linen Set" / "Ivory, lavender & mint" / "From 995 kr." / "Puffy Blanket" / "Wine" / "1,100 kr." / "Percale Duvet Cover" / "Creme & ink" / "From 799 kr.") | Dibangun sebagai view terpisah di file yang sama; foto produk diganti placeholder berlabel | Tidak |
| 10 | Homepage | Animasi §8A | r1 announcement bar Terverifikasi (durasi tidak tercatat); r2–r4 BELUM | Bar berputar (stand-in 5 detik); sisanya statis | Tidak — §8A 1/4, tidak ada fill |

## Yang tidak bisa direplika (dan kenapa)

- Modal cookie fullscreen — tidak dibangun (aturan keras); teksnya hanya di §12 spec.
- Section homepage di bawah hero — tidak teramati di balik modal; tidak dibangun.
- Foto hero dan foto produk — diganti placeholder berlabel "[GAMBAR …]".
- Interval rotasi announcement bar asli — tidak terukur (terminal terblokir 403 Cloudflare; cek silang parent sempat 200 — intermiten, dicatat di §11 spec); build memakai stand-in 5 detik per pesan, tertulis di §11 spec, §11 prompt, dan laporan ini.
- §8A 1/4: r1 Terverifikasi, r2–r4 BELUM, semua Durasi "tidak tercatat" — tidak ada fill dari terminal (terblokir).
