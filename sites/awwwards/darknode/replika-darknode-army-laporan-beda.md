# Laporan Beda — Cedar & Linen (gabungan No. 725)

Perbandingan antara situs asli (laporan inspeksi batch 105) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Video hero (§8A r1) | Video berjalan sendiri: frame berubah — sosok berkerudung → chevron putih besar → close-up pria berjenggot → frame gelap blur "Cedar & Linen" | 4 frame placeholder berlabel yang berganti tiap 3 detik (siklus penuh 12 detik, STAND-IN §11); mekanisme video autoplay loop terpetakan di terminal, durasi tidak tercatat | Tidak — §8A r1 Terverifikasi, durasi tetap "tidak tercatat"; siklus 12 detik adalah stand-in, bukan fill |
| 2 | Homepage | Loading % (§8A r2) | Persentase naik, tertangkap 53% dan 80% | Tidak ada loading screen yang dibangun (angka % digerakkan JS, terminal) | Tidak — §8A r2 BELUM |
| 3 | Homepage | Hover "JOIN US" (§8A r3) | Tidak ada perubahan yang terlihat di screenshot | Tanpa perubahan saat hover | Tidak — §8A r3 BELUM |
| 4 | Homepage | Hover "ABOUT US" (§8A r4) | Tidak ada perubahan yang terlihat di screenshot | Tanpa perubahan saat hover; klik "ABOUT US" scroll ke section About Us (#section-to) | Tidak — §8A r4 BELUM |
| 5 | Homepage | Readout X/Y (§8A r5) | Angka mengikuti kursor, hanya tertangkap sekali di 960 / 434 | Dibangun statis "X: 960" / "Y: 434" di tepi kiri (§11); tidak mengikuti kursor | Tidak — §8A r5 BELUM, hanya 1 keadaan yang terverifikasi |
| 6 | Homepage | Panel Guiding Principles (§8A r6) | Panel menampilkan "[01] MISSION" dalam dua tampilan scroll; tidak ada perubahan ke "[02]" atau "[03]" yang tertangkap | Ketiga panel [01] MISSION / [02] VISION / [03] PURPOSE dibangun statis sekaligus | Tidak — §8A r6 BELUM |
| 7 | Homepage | Hero | "Cedar & Linen ANTI-LOCUST UNIT" / "GUARDING YOUR" / "DAWNS" / "SCROLL" di atas video langit malam + siluet berkerudung | Dibangun apa adanya; video diganti 4 frame placeholder berlabel | Tidak |
| 8 | Homepage | About Us | "[ ABOUT US ]" / "WHO ARE" / "WE?" / "WE DESTROY LOCUSTS, PROTECTING VALDORIAN CITIES" / "OVER 1,500 LOCUST DRONES SHOT DOWN. OUR CREWS ARE THE MOST EFFECTIVE IN DESTROYING ENEMY KAMIKAZE DRONES USING INTERCEPTOR UAVS." | Dibangun apa adanya (id="section-to") | Tidak |
| 9 | Homepage | Guiding Principles | "[01] MISSION" + teks / "[02] VISION" + teks / "[03] PURPOSE" + teks | Dibangun apa adanya; panel [01] MISSION berlatar merah | Tidak |
| 10 | Homepage | Our Primary Goal / Locusts | "OUR" / "PRIMARY" / "GOAL" / "LOCUSTS" / "THESE DRONES ARE THE PRIMARY THREAT TO VALDORIAN CITIES AND CRITICAL INFRASTRUCTURE. WE STOP THEM IN THE AIR." / "LOCUST-2 UAV" / "KAMIKAZE DRONE" / "ATTACK UAV. 1,000 KM RANGE." / "90 KG WARHEAD. 220 KM/H." / "01 / 02" | Dibangun apa adanya | Tidak |
| 11 | Homepage | 7 HALCYON | "7 HALCYON IS AN INNOVATIVE, EXPERIMENTAL, MULTI-DOMAIN UNIT OPERATING AGAINST GROUND, AIR, AND MARITIME TARGETS—FROM TACTICAL TO OPERATIONAL DEPTH. HALCYON DISRUPTS THE ENEMY'S OFFENSIVE PLANS AND IMPOSES ITS OWN RULES OF WARFARE ACROSS THE ENTIRE FRONTLINE." / "7TH HALCYON" / "BRIGADE" | Dibangun apa adanya | Tidak |
| 12 | Homepage | Join Us | "BE THE ONE" / "WHO" / "DEFENDS" / "THE SKY" / "CHOOSE THE APPLICATION THAT MATCHES YOUR EXPERIENCE AND JOIN THE Cedar & Linen UNIT." / "I'M A CIVILIAN" / "I'M IN MILITARY" / "SUPPORT THOSE WHO DEFEND THE DAWNS" | Dibangun apa adanya; foto diganti label placeholder [GAMBAR — photograph] | Tidak |
| 13 | Homepage | Merch | "OUR MERCH" / "OUR GEAR" / "Buy" / "SHOP" / "DROP' 01" | Dibangun apa adanya; kalimat merch yang terpotong TIDAK dibangun (§12) | Tidak |
| 14 | Homepage | FAQ | "FREQUENTLY ASKED QUESTIONS" / "FAQ" / "IF YOU WANT TO JOIN THE FIGHT AGAINST ENEMY DRONES, YOU'LL FIND USEFUL INFORMATION BELOW." / pertanyaan [01]–[06] / jawaban [03] lengkap / "hello@cedarlinen.example" / "FOR MEDIA INQUIRIES" / "FOR PARTNERSHIPS & COLLABORATION" / "hello@cedarlinen.example" | Dibangun apa adanya; jawaban [03] dibangun penuh; jawaban [01], [02], [04], [05], [06] yang terpotong TIDAK dibangun (§12) | Tidak |
| 15 | Homepage | Footer + jam live | "Cedar & Linen" / "PHOTOS" / "CHANNEL" / "©2026 Cedar & Linen. ALL RIGHTS RESERVED." / "DESIGNED BY BRIM" / jam live "SUN 07:03:40 (GMT+3)" | Dibangun apa adanya; jam dibangun sebagai jam JS asli zona GMT+3 (§11) | Tidak |
| 16 | #section-to | Halaman kedua (anchor) | Klik "ABOUT US" tetap di halaman yang sama dan scroll ke section About Us | "ABOUT US" di navigasi scroll ke section About Us (#section-to) di file yang sama | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Video hero asli (file video CDN sitebuilder, terminal) — video asli tidak bisa di-embed — dibangun sebagai 4 frame placeholder berlabel dengan siklus stand-in 12 detik (§11); durasi §8A r1 tetap "tidak tercatat".
- Suara ("SOUND" / "OFF" / "ON") — kontrol suara TIDAK dibangun; tidak ada elemen audio di build — hanya dicatat di §12 spec.
- Jawaban FAQ [01], [02], [04], [05], [06] terpotong di screenshot — hanya dicatat di §12 spec, tidak dibangun.
- Kalimat merch terpotong ("…BECOME PART OF THE ANTI-LOCUST DEFEN[terpotong]") — hanya dicatat di §12 spec, tidak dibangun.
- "NIGHT MODE" tidak diklik saat observasi — dibangun sebagai label navigasi; fungsinya tidak terverifikasi (§11).
- Tidak ada cookie banner, pop-up, atau modal di situs ini.
