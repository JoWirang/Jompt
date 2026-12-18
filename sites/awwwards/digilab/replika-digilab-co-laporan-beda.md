# Laporan Beda — Ledgerly (gabungan No. 733)

Perbandingan antara situs asli (laporan inspeksi batch 107) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load fade headline hero | Headline pucat di screenshot pertama, hitam pekat di screenshot berikutnya | Fade-in headline 0,6 detik (stand-in §11) | Tidak — §8A r1 Terverifikasi, durasi tidak tercatat |
| 2 | Homepage | Label + dot peta burung | Cycling — koordinat/spesies/waktu berbeda, dot highlight pindah posisi | 3 kartu label bergantian tiap 8 detik (stand-in §11), dot highlight ikut pindah | Tidak — §8A r2 Terverifikasi, durasi tidak tercatat |
| 3 | Homepage | Lingkaran peta "What We Do" | Lingkaran mengembang/berubah saat halaman di-scroll | Lingkaran mengembang saat scroll, tanpa angka (stand-in §11) | Tidak — §8A r3 Terverifikasi, durasi tidak tercatat |
| 4 | Homepage | Hover "CONTACT US" / "SOUND ON" | Tidak ada perubahan terlihat di screenshot | Tanpa efek hover; "SOUND ON" tanpa suara, tanpa elemen audio | Tidak — §8A r4 BELUM |
| 5 | Homepage | Header | "Ledgerly", pill "CONTACT US" lilac pucat, "SOUND ON" | Dibangun apa adanya | Tidak |
| 6 | Homepage | Hero | "AI-powered acoustic insights for wildlife monitoring", "DISCOVER Ledgerly"; halaman awalnya tidak bisa scroll dari hero, klik "DISCOVER Ledgerly" pindah ke section peta, baru scroll jalan | Dibangun apa adanya; scroll terkunci sampai "DISCOVER Ledgerly" diklik, lalu pindah ke section peta | Tidak |
| 7 | Homepage | Intro | "Ledgerly is an artificial intelligence company, founded in New Zealand, focused on bioacoustics and ecological applications." | Dibangun apa adanya | Tidak |
| 8 | Homepage | Kartu label peta | "-41.98068, 172.38142 / KORIMAKO — FEMALE / 08:17 AM", "-41.98247, 172.37962 / RIRORIRO — MALE / 01:16 PM", "-42.02542 , 172.38463 / KORIMAKO BELLBIRD -FEMALE 10:30 AM" | Dibangun apa adanya (3 kartu bergantian) | Tidak |
| 9 | Homepage | "What We Do" | "01 Capture audio" + teks, "02 Detect species" + teks, "03 Visualise your result" + teks, "GO TO VISUALISER" | Dibangun apa adanya | Tidak |
| 10 | Homepage | Tanggal | "WEDNESDAY, 26 MARCH 2025 10:33 AM" | Dibangun apa adanya | Tidak |
| 11 | Homepage | Tim | "The people and organisations we work with.", "Ledgerly's team is a dedicated group of researchers, engineers, and conservationists pushing the boun[terpotong]", "Dr Carla Benson", "Dr Lena Marsh", "Luke Brandt", "Jack Merrow" | Dibangun apa adanya; kalimat tim ditampilkan terpotong | Tidak |
| 12 | Homepage | Kontak | "Contact us" (heading "[terpotong] us" terpotong di tepi atas screenshot) | "Contact us" dibangun; heading terpotong tidak dibangun | Tidak |
| 13 | Homepage | "Our Projects:" | "Individual Acoustic Identification", "Large-scale single-species survey - Kea", "Multi-Species Survey - Ōkārito", "Single-species monitoring - Mohua", "Large-scale single-species survey - Roroa", "KMGBF" | Dibangun apa adanya | Tidak |
| 14 | Homepage | Footer | "OUR TEAM", "ABOUT US", "HOW TO REACH US", "SEND US AN EMAIL", "PRIVACY", "TERMS AND CONDITIONS", "2025", wordmark "Ledgerly" lilac sangat besar | Dibangun apa adanya; "ABOUT US" dicatat sebagai tautan PDF eksternal | Tidak |
| 15 | Eksternal | "About Us" PDF | Membuka PDF brosur external CDN, 17 halaman ("Ledgerly_Brochure.pdf", "1 / 17", cover "Ledgerly") | TIDAK dibangun (§11) | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Load fade headline (§8A baris 1, Terverifikasi): durasi tidak terukur — `.animate-fade-in` (fade-in .5s ease-in) ada di CSS tetapi 0× di HTML, tidak dipakai di homepage. Stand-in §11: fade **0,6 detik**.
- Siklus data peta (§8A baris 2, Terverifikasi): durasi tidak terukur — tidak ada animation/transition/interval di CSS untuk pergantian kartu/dot. Stand-in §11: siklus **8 detik**.
- Lingkaran peta scroll-driven (§8A baris 3, Terverifikasi): durasi tidak terukur — kandidat terminal ragu (scale 1 detik milik `group-hover`, bukan scroll). Stand-in §11: scroll-driven **tanpa angka**.
- Hover "CONTACT US" / "SOUND ON" (§8A baris 4, BELUM): tidak ada perubahan terlihat — dibangun tanpa efek. Terminal: kedua teks 0× di HTML statis (header dirender JS a React framework).
- Perilaku scroll awal: halaman tidak bisa scroll dari hero; klik "DISCOVER Ledgerly" pindah ke section peta, baru scroll jalan — dibangun meniru perilaku ini.
- PDF "About Us" (external CDN, 17 halaman) — eksternal — TIDAK dibangun.
- "SOUND ON" tidak diklik suaranya (tidak ada autoplay) — tombol dibangun tanpa suara; tidak ada elemen audio.
- Peta hutan asli — tidak ada aset; dibangun sebagai placeholder peta berlabel dengan dot.
- "Ledgerly's team is a dedicated group of researchers, engineers, and conservationists pushing the boun[terpotong]" — ditampilkan terpotong, JANGAN dilengkapi.
- "[terpotong] us" (heading kontak) — tidak dibangun; "Contact us" yang terbaca penuh dibangun.
- Tidak ada modal cookie di situs ini.
