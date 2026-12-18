# Laporan Beda — Monochrome Press Plus (replika vs situs asli)

- **URL:** https://monochromepressplus.example
- **JENIS SITUS:** Creative agency (agensi kreatif)
- **Tanggal observasi:** 29 Nov 2026 ~13:07 Makkah
- **Sumber:** laporan inspeksi batch-126-dps-lapa (laporan-inspeksi-batch-126-dps.md) + replika-juice-agency-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view case study Upwork Cookbook)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hijau terang, krem, biru pucat, hitam, oranye, kuning — bukan kode hex terukur); font memakai keluarga generik sans-serif/monospace | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Tangan memutar bola basket oranye di ujung jari (ilustrasi/animasi) | Tangan digambarkan sebagai bentuk sederhana + bola oranye statis di posisi teramati | Ganti dengan gambar asli bila tersedia | Medium |
| 3 | Homepage | Hero | Jam Orlando menunjukkan waktu saat observasi ("04:51:00" di screenshot pertama) | Jam JS nyata menampilkan waktu Orlando saat ini, berdetak tiap detik | Tidak ada — jam live memang berubah; "04:51:00" hanyalah bacaan pertama | — |
| 4 | Homepage | Intro / Featured work | Foto orang dengan tote bag; gambar kartu work | Blok placeholder berlabel "[GAMBAR] …" | Ganti placeholder dengan gambar asli bila tersedia | Medium |
| 5 | Homepage | Featured work | Kartu di-hover: tag kuning "VIEW PROJECT" muncul di kursor (r4 BELUM) | Tag kuning "VIEW PROJECT" muncul sebagai hover state instan (tanpa gerak) | Tidak ada — hover state instan sesuai observasi | — |
| 6 | Homepage | Featured work | Kartu diduga fade/slide-in saat scroll (r3 BELUM) | Kartu tampil statis; tidak ada animasi kemunculan yang dibangun | Amati ulang bila diperlukan | Low |
| 7 | Homepage | Hero | Bola basket diduga fade/scale-in saat load (r2 BELUM) | Bola dibangun statis di posisi teramati | Amati ulang bila diperlukan | Low |
| 8 | Semua | Semua | Homepage + halaman case study terpisah | Satu file index.html; Upwork Cookbook sebagai view internal | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk "WE REBRANDED WITH PURPOSE. READ THE STORY →", "THE CREATIVE AGENCY THAT LOVES TO SHOW OFF A THING OR TWO.", "PHONE : 407-99-JUICE", "ORLANDO :", seluruh kartu Featured work (Upwork, Formula 1 Las Vegas, Harpie, talent), CAPABILITIES 01–03, LATEST, seluruh footer ("© 2026 Monochrome Press Plus.", "WE'RE GRITTY AF", "FLORIDA, ARGENTINA, GERMANY, POLAND, FRANCE"), dan isi case study Upwork Cookbook (PROJECT TYPE Development, TEAM Max Chechel / Rachael Demers).
- Animasi §8A r1 (jam Orlando berdetak 1 detik) dibangun sebagai jam JS nyata (setInterval 1000 ms); r2–r5 BELUM, durasi "tidak tercatat", sesuai keputusan parent.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Perilaku klik kartu work selain Upwork Cookbook, "SEE ALL WORK →", dan "MORE ABOUT Monochrome Press Plus →".
- Perilaku klik banner rebrand ("READ THE STORY →") dan tombol hamburger.
- Durasi / easing baris §8A r2–r5 (tidak tercatat). (r1: 1 detik.)
- Tablet dan mobile: not verified.
- Nilai terminal (kartu work 0,8 detik; zoom gambar kartu 0,45/0,3 detik) hanya di section INSPEKSI TERMINAL — tidak mengisi §8A.
