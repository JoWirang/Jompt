# Laporan Beda — Echoes Studio Two (replika vs situs asli)

- **URL:** https://echoesstudiotwo.example
- **JENIS SITUS:** Arsip / perpustakaan cerita dan wawancara (editorial / dokumenter)
- **Tanggal observasi:** 29 Nov 2026 ~13:51 Makkah
- **Sumber:** laporan inspeksi batch-134-dps-siteinspire (laporan-inspeksi-batch-134-dps.md) + replika-lifestories-org-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage lengkap; halaman /stories TIDAK dibangun; video hero sebagai placeholder berlabel dua state)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (abu-abu hangat pucat, hitam, oranye, hijau gelap, multi-warna timeline — bukan kode hex terukur); font memakai keluarga generik serif/sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Video hero autoplay berputar, footage berubah antar load (pria tua berambut putih → kaca cair oranye); rotator maju pada event video `ended` | Placeholder video berlabel dengan dua state ("close-up pria tua berambut putih" / "kaca cair oranye"); pergantian state dipicu klik pada placeholder, bukan interval waktu (§8A r1 tetap "tidak tercatat") | Tidak ada — panjang video tidak terukur; jangan pasang interval karangan | — |
| 3 | Homepage | Header | Pill navigasi tengah blur di screenshot; hanya fragmen "Search" dan "Ask" terbaca | Pill menampilkan fragmen "Search" dan "Ask" saja; blur dicatat di §11 | Tidak ada — isi pill tidak tertangkap | — |
| 4 | Homepage | Stories / Interviews / Films & Series | Thumbnail kartu berkali-kali me-render sebagai kotak abu-abu pucat kosong di screenshot sementara teksnya terbaca | Thumbnail diganti placeholder berlabel "[GAMBAR]" | Tidak ada — gambar asli tidak tertangkap | — |
| 5 | Homepage | Films & Series | Judul film tidak terbaca (kartu berupa kotak abu polos) | Kartu film memakai placeholder berlabel "[Judul film tidak terbaca — placeholder]"; judul tidak dikarang | Tidak ada — judul tidak tertangkap | — |
| 6 | Homepage | News | Judul artikel tidak terbaca dengan jelas; hanya tanggal yang terbaca | Artikel News menampilkan tanggal ("October 20, 2026", "September 24, 2026", "September 4, 2026") dengan placeholder berlabel untuk judul; judul tidak dikarang | Tidak ada — judul tidak tertangkap | — |
| 7 | /stories | Halaman kedua | Halaman /stories tetap abu polos di screenshot (klik + tunggu 5 detik + reload akhir); rendering failure di screenshot, bukan situs blank (curl 200) | Halaman /stories TIDAK dibangun sebagai view — tidak ada yang tertangkap untuk dibangun | Tidak ada — tunggu observasi ulang bila Jo menyetujui | — |
| 8 | Homepage | Empat tile | Hover tile Search: tile tampak hijau gelap (instant colour swap); hover tile Browse: tanpa perubahan (§8A r2/r3 BELUM) | Hover tile Search memakai perubahan warna instan (tanpa transisi gerak); hover tile Browse tanpa perubahan | Tidak ada — sesuai §8A | — |
| 9 | Homepage | Header | Header sticky (menempel saat scroll; §8A r4 BELUM) | Header dibangun sticky dengan CSS position sticky; tanpa animasi | Tidak ada — sesuai §8A | — |
| 10 | Homepage | Newsletter | Section newsletter asli di footer ("Join our newsletter", field "Email address →", tautan sosial) | Dibangun sebagai section footer asli; form tidak mengirim ke mana pun | Tidak ada | — |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk hero "Where history" / "becomes personal", paragraf pengantar, lingkaran oranye "Understand more about yourself through the lives of others and the history we share.", empat tile, kartu Stories (Marian Wright Edelman, Rosalind "Roz" Chast, Gloria Steinem, Joanne Bland), kartu Interviews (Jelani Cobb, Jason Reynolds, Simon Pearce, John McCain), deskripsi Films & Series, strip Timeline (10 periode), Learning, band Our Mission, kutipan Harry Belafonte, kartu Connections, band hijau "Explore stories that inspire hope and joy" "→ 123 stories", tanggal News, newsletter, dan footer ("© 2026 Kunhardt Film Foundation", "Website created by Huncwot with Department of Memory").
- Animasi §8A: r1 Terverifikasi dengan durasi "tidak tercatat" (rotator video maju pada event `ended`); r2–r4 BELUM, durasi "tidak tercatat", sesuai keputusan parent. Tidak ada fill §8A dari terminal untuk situs ini.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Isi halaman /stories (tidak pernah me-render di screenshot).
- Judul film di Films & Series.
- Judul artikel di News.
- Isi lengkap pill navigasi tengah (selain fragmen "Search" dan "Ask").
- Perilaku klik "Sign in", "Menu", "View all →", "Read more →", "→ Read more", dan tautan footer.
- Durasi / easing semua baris §8A (tidak tercatat).
- Tablet dan mobile: not verified.
