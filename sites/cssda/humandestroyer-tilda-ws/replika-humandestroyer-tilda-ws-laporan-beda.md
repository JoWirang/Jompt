# Laporan Beda — Clearway West (gabungan No. 959)

Perbandingan antara situs asli (laporan inspeksi batch 152) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Siluet ikan (§8A r1) | Drift, tanpa perubahan posisi jelas antar screenshot | Dibangun STATIS (siluet koral/merah/biru tanpa gerak) + §11 | Tidak — §8A r1 BELUM; nilai kandidat terminal 22 blok drift besar ti 12–80 detik TIDAK dipakai (ikatan per elemen belum pasti) |
| 2 | Homepage | Preloader (§8A r2) | Layar hitam "FEEL THE CARE FOR THE OCEAN" + ikan dan karang, memberi jalan ke hero | Dibangun sebagai intro view, disembunyikan otomatis setelah 2,5 detik (stand-in, nilai timeout-hide 2500 ms terukur terminal) + §11 | Tidak — §8A r2 BELUM, durasi tetap "tidak tercatat" |
| 3 | Homepage | Reveal section (§8A r3) | Konten muncul / membesar saat di-scroll | Dibangun dalam state akhir (semua section terlihat penuh, tanpa animasi reveal) + §11 | Tidak — §8A r3 BELUM (scroll-driven) |
| 4 | Homepage | Hover nav (§8A r4) | "Garbage" dan "Rescue": tidak ada efek terlihat | Dibangun tanpa efek hover + §11 | Tidak — §8A r4 BELUM |
| 5 | Homepage | Kata menempel | "100,000MARINE", "tons ofplastic", "into theocean", "thelives", "ordiscarded", "DISCHARGED INTOTHE", "TOXIC CONDITIONSFOR", "BEONTHE", "DOSOMETHING" | Dibangun VERBATIM persis seperti screenshot + §11 — spasi yang hilang TIDAK diperbaiki | Tidak |
| 6 | Homepage | Statistik "1 MILLION" | Sebagian tertutup gambar camar di screenshot | Dibangun PENUH ("MORE THAN 1 MILLION SEABIRDS AND 100,000MARINE MAMMALS DIE DUE TO PLASTIC POLLUTION") dengan placeholder gambar camar menumpuk sebagian di atasnya + §11 | Tidak |
| 7 | Homepage | Teks penutup raksasa | "OUR ACTIONS CAN DETERMINE THE FUTURE OF OUR PLANET" — ujung terpotong di tepi viewport | Dibangun PENUH dengan overflow tersembunyi sehingga ujung terpotong seperti aslinya + §11 | Tidak |
| 8 | Homepage | Nav | "Garbage", "Species Tragedy", "Toxic Waters", "Coral Reefs", "Rescue" — anchor ke section, nav tidak fixed | Dibangun sebagai anchor yang menggulir ke section di halaman yang sama; nav tidak fixed + §11 | Tidak |
| 9 | #Garbage | Halaman kedua (anchor) | Section 01 "OCEAN TURNS INTO A DUMP"; reload akhir alamat anchor kembali ke preloader | Nav "Garbage" menggulir ke section 01; perilaku reload kembali ke preloader dicatat di §11 | Tidak |
| 10 | Homepage | Teks terpotong | "Every year, approximately 8 million tons ofplastic are thrown into theocean, equivalent todumping ga…" (terpotong) | Dibangun terpotong apa adanya, JANGAN dilengkapi | Tidak |
| 11 | Homepage | Footer | "DESIGNED WITH A LOT OF LOVE FOR THE OCEAN", "MIRA VALENKO", "The site was developed for non-commercial purposes by web designer and scuba diver", "Made on Clearway West" | Dibangun apa adanya | Tidak |
| 12 | Homepage | Badge "S. Honors" | Badge vertikal di tepi kanan | Dibangun sebagai teks vertikal fixed di tepi kanan | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Ikan (§8A r1, BELUM): observasi tidak menunjukkan perubahan posisi jelas; kandidat terminal 22 blok drift besar ti 12–80 detik tidak bisa diikat ke elemen ikan mana pun (config zero-block tanpa adjacency ke gambar, tidak ada nama file "fish" terlacak) — build STATIS + §11; §8A tetap BELUM, "tidak tercatat".
- Preloader (§8A r2, BELUM): loading/intro screen — STAND-IN: dibangun sebagai intro view dengan hide otomatis 2,5 detik (timeout-hide 2500 ms terukur terminal, ditulis eksplisit di §11 spec, prompt, dan laporan-beda ini); §8A tetap BELUM.
- Reveal section (§8A r3, BELUM): scroll-driven — dibangun state akhir; nilai reveal t-animate 0,7 detik terminal-only tidak dipakai.
- Hover (§8A r4, BELUM): tanpa gerak — dibangun tanpa efek hover.
- Kata menempel (§11): dibangun verbatim, spasi hilang TIDAK diperbaiki.
- Statistik "1 MILLION" (§11): dibangun penuh meski di screenshot tertutup sebagian gambar camar.
- Teks penutup raksasa (§11): dibangun penuh, ujung terpotong lewat overflow seperti aslinya.
- Tidak ada cookie banner, strip, atau modal di homepage; tidak ada tautan Privacy Policy.
