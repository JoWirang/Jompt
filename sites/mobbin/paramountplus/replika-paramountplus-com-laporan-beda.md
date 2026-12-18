# Laporan Beda — Monograph Plus (gabungan No. 689)

Perbandingan antara situs asli (laporan inspeksi batch 98, observasi penuh Env 2) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Logo script Monograph Plus (hilang di Load 1, terlihat di Load 2) / "SIGN IN" / "GET STARTED"; header tetap di atas saat scroll | Dibangun apa adanya; logo TERLIHAT (keadaan menetap, dicatat §11); header sticky; "SIGN IN" tombol mati | Tidak |
| 2 | Homepage | Hero | "$2.99/MO FOR YOUR FIRST 2 MONTHS" + penawaran Black Friday + "GET STARTED" + syarat "Ends 11/30/26..." | Dibangun apa adanya; latar foto hero diganti label placeholder [GAMBAR ...]; tombol mati | Tidak |
| 3 | Homepage | Strip Premium | "GET Monograph Plus PREMIUM!" + "Watch hit originals, movies and more ad free* for $2.99/mo for the first 2 months..." + "GET IT NOW" | Dibangun apa adanya (diulang juga di penutup, sesuai situs asli) | Tidak |
| 4 | Homepage | Harga | "PICK A PLAN." / "Save on monthly plans!†" / "MONTHLY" / "ANNUAL" / "MOST POPULAR" / "Monograph Plus Premium" "$11.00 OFF FOR 2 MONTHS" "$2.99/mo for 2 months then 13.99/mo" / "Monograph Plus Essential" "$6.00 OFF FOR 2 MONTHS" "$2.99/mo for 2 months then 8.99/mo" / "GET STARTED" di kedua kolom + catatan kaki †, *, **, ‡ | Dibangun apa adanya; toggle MONTHLY/ANNUAL mati | Tidak |
| 5 | Homepage | Fitur paket | "Ad free‡" / "Except Live TV" / "Ad Supported" / "Watch 40,000+ episodes & movies" / "Stream on 3 devices at once" / "Catch Pro Football on MCN & Continental Cup" / "Watch all FCX live fights & more" / "Access NIGHTREEL® Originals**" / "Select series" / "Download movies & shows*" — terbaca berurutan, atribusi per kolom tidak tegas di screenshot | "Ad free‡" + "Except Live TV" di kolom Premium, "Ad Supported" di kolom Essential; fitur lainnya ditampilkan sekali di bawah kedua kolom dalam urutan terlihat, tanpa klaim milik kolom tertentu | Tidak — atribusi per kolom tidak teramati; jangan diklaim |
| 6 | Homepage | ORIGINALS | Judul + penawaran + 10 kartu judul | Dibangun apa adanya; poster diganti label placeholder [GAMBAR ...] | Tidak |
| 7 | Homepage | LIVE SPORTS | Judul + subteks + 6 kartu | Dibangun apa adanya; gambar kartu diganti label placeholder [GAMBAR ...] | Tidak |
| 8 | Homepage | MOVIES | Judul + subteks + 7 kartu | Dibangun apa adanya; poster diganti label placeholder [GAMBAR ...] | Tidak |
| 9 | Homepage | FCX | Judul + "FCX 330" / "HARBORTON" / "12/6" | Dibangun apa adanya; gambar diganti label placeholder [GAMBAR ...] | Tidak |
| 10 | Homepage | NIGHTREEL® | Judul + subteks + 6 kartu | Dibangun apa adanya; poster diganti label placeholder [GAMBAR ...] | Tidak |
| 11 | Homepage | FAMILY FUN | Judul + subteks + 4 kartu | Dibangun apa adanya; gambar diganti label placeholder [GAMBAR ...] | Tidak |
| 12 | Homepage | SO MUCH TO STREAM | Logo brand MCN, Kidsview, MVT, BXT, Laugh Central, Museum Channel, Monograph Plus Pictures, NIGHTREEL, Monograph Plus Originals sebagai gambar | Nama brand ditampilkan sebagai teks (bukan gambar logo) | Tidak — logo brand sebagai gambar tidak direplika |
| 13 | Homepage | SO MANY WAYS TO WATCH | Judul + subteks + 10 label perangkat | Dibangun apa adanya sebagai label teks | Tidak |
| 14 | Homepage | Penutup | "WHAT ARE YOU WAITING FOR? SUBSCRIBE NOW." + pengulangan hero dan strip Premium | Dibangun apa adanya | Tidak |
| 15 | Homepage | FAQ | 12 pertanyaan terlihat; jawaban tidak terlihat | Pertanyaan dibangun sebagai daftar; jawaban TIDAK dibangun (tidak teramati) | Tidak — jawaban tidak teramati |
| 16 | Homepage | Footer | "Site Navigation" (10 link, termasuk "Sneak Peak" — typo asli dipertahankan) / "Privacy & Terms" / "Information" / "Follow Us" / "Monograph Plus © 2026 Skyward Studios All Rights Reserved." | Dibangun apa adanya; "Shows" membuka view halaman kedua; link lain mati | Tidak |
| 17 | Halaman kedua | Shows /browse/ | Area utama hitam/blank dulu, terisi setelah tunggu 5 detik; header nav + sub-nav 13 item; "Most Watched" (9 kartu) + "Originals" (9 kartu) + judul "Recently Added" terpotong | Dibangun dalam keadaan TERISI (dicatat §11); header nav + sub-nav dibangun; kartu diganti label placeholder [GAMBAR ...]; "Pathfinder" dan "Strange" dikutip sebatas terlihat (terpotong, tidak dilengkapi); isi "Recently Added" tidak dibangun (terpotong) | Tidak |
| 18 | §8A r1–r7 | Logo loading, seksi muncul instan, header sticky, hover tanpa gerak, loading swap Shows, carousel statis | Semua BELUM, "tidak tercatat" | Tidak ada animasi di build (tampil statis; header sticky; carousel statis dengan panah kanan mati) | Tidak — §8A BELUM |

## Yang tidak bisa direplika (dan kenapa)

- Foto hero, poster/kartu judul, dan gambar brand: diganti label placeholder [GAMBAR ...] berlabel (tanpa aset eksternal).
- Jawaban FAQ: tidak ada accordion yang dibuka saat observasi — jawaban tidak teramati, tidak dibangun.
- Isi di bawah judul "Recently Added" (halaman Shows): terpotong di screenshot, tidak dibangun.
- Kartu "Pathfinder" dan "Strange": terpotong di tepi screenshot — dikutip sebatas yang terlihat, TIDAK dilengkapi.
- Env 1 mengembalikan "406 Not Acceptable" / "web server" dua kali; Env 2 termuat normal. Build memakai observasi Env 2 yang penuh; 406 tidak direplika.
- Nilai terminal (opacity .2s logo, opacity .3s lazy-load, hide/show header .4s, spinner rotating 2s, carousel .4s, tile hover .3s, tombol .4s, accordion .4s, dll.) semuanya terminal-only atau kandidat yang ditolak — TIDAK dipakai sebagai fill §8A; §8A tetap 0/7, semua "tidak tercatat".
- TIDAK ADA stand-in pada situs ini.
