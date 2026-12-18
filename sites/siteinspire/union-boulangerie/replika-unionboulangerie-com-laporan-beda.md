# Laporan Beda — Kanso Objects Systems (replika vs situs asli)

- **URL:** https://kansoobjectssystems.example
- **JENIS SITUS:** Kanso Objects Systems / toko roti dan pâtisserie di Paris
- **Tanggal observasi:** 29 Nov 2026 ~13:52 Makkah
- **Sumber:** laporan inspeksi DPS batch-135-dps-siteinspire (laporan-inspeksi-batch-135-dps.md) + replika-unionboulangerie-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; satu halaman, "À PROPOS" sebagai anchor section)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Foto asli interior bakery dengan langit-langit kisi oranye | Placeholder berlabel "[GAMBAR] Foto interior bakery dengan langit-langit kisi oranye" — foto asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Homepage | NOUS TROUVER | Foto ketiga kartu lokasi tampil sebagai kotak putih kosong di screenshot | Placeholder berlabel "[GAMBAR] Foto kartu lokasi — kosong di situs asli" | Sama dengan aslinya (kotak kosong) — ganti dengan foto asli bila tersedia | Low |
| 3 | Homepage | À PROPOS | Baris tulisan tangan (handwritten) hanya sebagian terbaca di screenshot | Hanya dua fragmen yang dikutip ("Nous voulons créer un espace", "Fournir des produits de haute qualité à un prix équitable est une priorité pour nous") | Kutip sisa baris handwritten dari situs asli bila terbaca | Low |
| 4 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (royalblue, orangered, ivory — bukan kode hex terukur); font memakai keluarga generik sans-serif/serif | Nilai hex/font terukur hanya ada di section INSPEKSI TERMINAL pada prompt final; sampai saat itu biarkan deskriptif | Medium |
| 5 | Homepage | Hero, semua | Durasi animasi persis | Semua Durasi §8A "tidak tercatat"; tidak ada animasi berdurasi di build — hover pill hanya pergantian instan via JS | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 6 | Homepage | Hero | Load 2: layar kosong abu pucat ~15 detik sebelum hero muncul (delay tipe loader) | Hero langsung tampil; delay load tidak direplika | Tidak ada perbaikan — delay load bukan bagian desain | Low |
| 7 | #about | À PROPOS | Final reload mengembalikan konten KOSONG (judul kosong, tanpa teks) — blank/unresolved di akhir observasi | Section "À PROPOS" yang sama seperti di homepage (isi yang tertangkap sebelum reload) | Tidak ada perbaikan — kekosongan akhir adalah anomali observasi, bukan desain | Low |
| 8 | Homepage | Form kontak | Nilai "John Smith", "06 00 00 00 00", "hello@kansoobjectssystems.example" tampil sebagai nilai placeholder di form | Dibangun apa adanya sebagai placeholder input form; form tidak dikirim | Tidak ada perbaikan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header biru sticky "Kanso Objects Systems", "À PROPOS", "NOUS TROUVER", "NOUS CONTACTER", "FR | EN" persis; navigasi hanya anchor.
- Hero "UNE Kanso Objects Systems DE QUARTIER POUR LE QUARTIER" + pill "Kanso Objects Systems 09 Arr." dan "Kanso Objects Systems 11 Arr." persis; hover pill berganti instan menjadi "→ J'y vais!" putih-biru.
- Section "À PROPOS" dan "MÉTHODE" lengkap dengan heading dan paragraf verbatim persis.
- Section "NOUS TROUVER" lengkap: tiga kartu lokasi dengan alamat, jam, dan status "Prochainement" persis.
- Form kontak lengkap: label, nilai placeholder, tiga pilihan permintaan, dan tombol "Envoyer mon message" persis.
- Pita biru "( COLLECTER TOUS LES INGRÉDIENTS SUR LE SITE )" / "ET TENTEZ DE GAGNER UNE SURPRISE !" persis.
- Footer biru newsletter "S'INSCRIRE À LA NEWSLETTER", "Votre e-mail", "Instagram", "Crédit", "© 2026 TOUS DROITS RÉSERVÉS", "POLITIQUE DE CONFIDENTIALITÉ", "CONDITIONS D'UTILISATION" persis.
- Animasi §8A: 0/4 Terverifikasi; semua baris BELUM dengan Durasi "tidak tercatat" — diterapkan; tidak ada fill terminal di batch ini.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Sisa baris handwritten di "À PROPOS" yang tidak terbaca di screenshot — tidak dilengkapi.
- Isi di balik "FR | EN" (ganti bahasa tidak diklik) — tidak dibangun.
- Tujuan tautan footer "Instagram", "Crédit", "POLITIQUE DE CONFIDENTIALITÉ", "CONDITIONS D'UTILISATION" — tidak diklik, tidak dibangun sebagai halaman.
- Tampilan selain desktop: not verified.
