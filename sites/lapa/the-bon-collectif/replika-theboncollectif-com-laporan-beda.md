# Laporan Beda — Vespera 22 (gabungan No. 415)

Perbandingan antara situs asli (laporan inspeksi batch 43 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "Vespera 22", "Vespera 22", "PUBLISHERS", "EXPERTISE", "CONTACT", "GET YOUR MEDIA KIT" | Sama, verbatim; tombol "GET YOUR MEDIA KIT" kuning | Tidak |
| 2 | Homepage | Hero video | Video layar penuh, adegan foto bergerak/pan lambat terus-menerus; headline "WE WORK WITH INDEPENDENT PUBLISHERS", "INDEPENDENT" disorot kuning; durasi tidak tercatat | Stand-in gambar bergerak (bentuk animasi CSS pan lambat, 12 detik/siklus sebagai simulasi — bukan rekaman asli); headline sama verbatim, "INDEPENDENT" disorot kuning | Tidak — lihat "Yang tidak bisa direplika" |
| 3 | Homepage | WE ARE | "WE ARE"; kalimat pengantar (sebagian terpotong di tangkapan layar pertama) + baris kapital "WE ARE AN INTERNATIONAL ADVERTISING SALES HOUSE, SHAPING MEANINGFUL CONNECTIONS BETWEEN BRANDS AND INDEPENDENT PUBLISHERS." | Sama, verbatim; kedua versi dicatat apa adanya | Tidak |
| 4 | Homepage | DNA + logo publisher | "Vespera 22 DNA"; baris logo berupa gambar, nama tidak terbaca sebagai teks | Judul sama verbatim; logo berupa blok placeholder netral tanpa nama | Tidak — nama logo tidak dikarang |
| 5 | Homepage | Expertise | Tiga kartu bernomor 001/002/003 dengan item-item dalam urutan baca (MANAGEMENT s.d. CREATIVE DIRECTION); pengelompokan per kartu tidak terbaca terpisah | Penanda 001/002/003 + seluruh item dalam urutan baca, tanpa klaim pengelompokan per kartu | Tidak |
| 6 | Homepage | Case studies | "OUR CASE STUDIES", "ALL OUR EXPERTISE"; carousel layar penuh bergerak horizontal saat scroll; satu-satunya caption terbaca "QUIET HARBOUR ©2023" | Sama, verbatim; carousel strip horizontal bergerak saat scroll; caption "QUIET HARBOUR ©2023" + panel placeholder netral tanpa judul lain | Tidak — judul lain tidak dikarang |
| 7 | Homepage | Marquee JOIN | "JOIN Vespera 22" berulang, bergerak horizontal; durasi tidak tercatat (JS-driven, 0 @keyframes) | Marquee berulang, animasi 20 detik/putaran sebagai stand-in simulasi (nilai asli tidak tercatat) | Tidak — lihat "Yang tidak bisa direplika" |
| 8 | Homepage | ARE YOU A BRAND? | "ARE YOU A BRAND?", "READY TO work TOGETHER!", "GET YOUR MEDIA KIT" | Sama, verbatim, termasuk kapitalisasi "READY TO work TOGETHER!" | Tidak |
| 9 | Homepage | Marquee email + kontak | "SEND US AN EMAIL" berulang, bergerak horizontal; "hello@vespera22.example", "13 RUE FICTIVE, 00000 VALMARIN — NORTHMERE" | Sama, verbatim; marquee "SEND US AN EMAIL" animasi 20 detik/putaran sebagai simulasi | Tidak |
| 10 | Homepage | Footer | "NETWORK", "NEWSLETTER", "©2024", "PRIVACY POLICY", "SITE BY STUDIO NOLA" | Sama, verbatim | Tidak |
| 11 | Homepage | Cookie banner | Banner Prancis kanan bawah: "CONTINUER SANS ACCEPTER" / "ACCEPTER" / "Préférences" + teks cookie; dibiarkan tak tersentuh | TIDAK dibangun (hanya §12) | Tidak — banner tidak pernah direplika |
| 12 | Homepage | Hover nav | Hover Vespera 22/PUBLISHERS/EXPERTISE/CONTACT: tidak ada perubahan terlihat (2×) | Tanpa perubahan hover yang terlihat | Tidak |
| 13 | Publishers | Halaman kedua | "PUBLISHERS" kuning; "WE BRING TOGETHER ICONIC INDEPENDENT PUBLISHERS", "A GLOBAL NETWORK OF 50+ ICONIC AND EMERGING INDEPENDENT PUBLISHERS.", "(FRANCE, UK, GERMANY, ITALY, SPAIN, BELGIUM... AND MORE TO COME)", "WE SCOUT WORLDWIDE FOR RISING STARS", "ARE YOU A PUBLISHER?", "READY TO join THE Vespera 22!" | Sama, verbatim, termasuk kapitalisasi "READY TO join THE Vespera 22!" | Tidak |
| 14 | Publishers | Teks dalam gambar | "PIXEL SUITE © 2023", "THE OUTLETRY" adalah teks di dalam gambar bergambar, bukan teks situs | TIDAK dibangun (hanya §12) | Tidak — isi gambar |
| 15 | Publishers | Animasi | Headline "WE SCOUT" terungkap saat scroll; strip "JOIN Vespera 22" bergerak; durasi tidak tercatat | Reveal scroll + marquee memakai stand-in simulasi (lihat §11) | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Video hero: gerakannya adalah isi video (autoplay + loop terkonfirmasi di HTML), bukan CSS — tidak ada durasi video di CSS situs. Build memakai stand-in bentuk animasi CSS yang bergerak/pan lambat (12 detik per siklus sebagai simulasi); §8A #1 tetap "tidak tercatat". Build tidak pernah mengklaim rekaman asli.
- Marquee: digerakkan JS — terminal menemukan 0 @keyframes dan tidak ada durasi CSS untuk marquee. Build memakai animasi 20 detik per putaran sebagai stand-in simulasi; §8A #3 tetap "tidak tercatat".
- Scroll reveal + carousel: tidak ada animasi/keyframes scroll di CSS situs (satu-satunya jejak adalah state awal `translate-y-[120%]`, JS-driven). Build memakai fade/naik 600ms sebagai stand-in simulasi dan carousel yang bergerak saat scroll; §8A #2 tetap "tidak tercatat".
- Nama publisher di baris logo berupa gambar dan tidak terbaca — tidak dikarang; build memakai blok placeholder netral tanpa nama.
- Judul case-study selain "QUIET HARBOUR ©2023" tidak terbaca — tidak dikarang; panel carousel lain berupa placeholder netral tanpa judul.
- Teks di dalam sampul majalah / gambar ("PIXEL SUITE © 2023", "THE OUTLETRY") adalah isi gambar — tidak dibangun (hanya §12).
- Headline hero "WE WORK WITH INDEPENDENT PUBLISHERS" tercatat 0× di HTML statis — kemungkinan besar di dalam video hero, bukan bukti karangan; dibangun seperti dilaporkan.
- Banner cookie Prancis tidak pernah direplika di build (teks hanya §12).
