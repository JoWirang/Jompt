# Laporan Beda — Forma Studio 97 (replika vs situs asli)

- **URL:** https://formastudio97.example
- **JENIS SITUS:** Portfolio satu halaman / motion designer (Independent practice, Rotterdam)
- **Tanggal observasi:** 26 Nov 2026
- **Sumber:** laporan inspeksi batch-11-siteinspire (laporan-inspeksi-batch-11.md) + replika-martinfoucaut-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; satu halaman + filter on-page "Motion")

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Daftar proyek | Panel preview besar tiap proyek (dimaksudkan menampilkan motion) | Blok placeholder abu-abu dengan label judul proyek — motion TIDAK terlihat di live view (kotak abu-abu / hitam polos; 0 gambar ter-decode di load awal, 6 pending setelah filter), jadi tidak digambarkan seolah terlihat | Amati preview motion di live browser dan ganti placeholder dengan deskripsi / media yang teramati | High |
| 2 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (bukan kode hex terukur); font memakai keluarga generik sans-serif / monospace | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Filter, preview | Durasi / easing animasi persis | Nilai transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Homepage | Top bar | Isi filter "Graphic" dan "Web" | Tombol terlihat; tidak berfungsi di build (TIDAK diklik — BELUM TERAMATI) | Klik filter di situs asli dan tambahkan isinya | Medium |
| 5 | Homepage | Daftar proyek | Tautan proyek ke situs klien eksternal | Tautan terlihat; tidak berfungsi di build (TIDAK diklik — BELUM TERAMATI) | Cek tujuan tautan di situs asli | Low |
| 6 | Homepage | Side rail | Tautan "Mail" dan "Instagram" | Tautan terlihat; tidak berfungsi di build (TIDAK diklik — BELUM TERAMATI) | Cek tujuan tautan di situs asli | Low |
| 7 | Homepage | Side rail | Jam "Local time" yang (mungkin) berjalan | Jam ditulis statis "00:00" sesuai capture (nilai yang sama di kedua load; apakah berdetak BELUM TERAMATI) | Cek apakah jam berdetak di situs asli | Low |
| 8 | Homepage | Daftar proyek | Deskripsi lengkap "Collective Wasteland : Out of Sight" dan "Yes, and (...) - Grad show", credit lengkap "Flau'jae - What It Takes", daftar peserta lengkap "Yes, and (...) - Grad show" | Hanya awal yang terbaca yang ditampilkan; ujung yang terpotong di ekstraksi tidak dilengkapi (BELUM TERAMATI) | Baca ujung teks di situs asli dan tambahkan | Medium |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Top bar: "Forma Studio 97", "Independent practice", filter "All projects", "Motion", "Graphic", "Web".
- Side rail kiri: "Local time: 00:00", "Mail", "Instagram", "© all rights reserved" (teks vertikal).
- Side rail kanan: "Rotterdam, NL", "Enquiries worldwide", "KVK: 94084335", "BTW: NL005062948B67" (teks vertikal).
- Intro: teks verbatim penuh; info "Rotterdam, NL", "Enquiries worldwide", "KVK: 94084335", "BTW: NL005062948B67"; heading kolom "Client(s) / Collab(s)", "Service(s)", "Year(s)", "Link(s)", "Credit(s)", "Location(s)".
- Daftar proyek: 15 proyek dengan judul, deskripsi, client, service, tahun, link, credit, dan lokasi — urutan persis; typo verbatim "accross", "Governement of Catalonia", "UST+1", "Co-design of an publication" disalin persis.
- Filter "Motion": klik mengubah panel menjadi putih teks hitam (aktif), halaman melompat ke atas daftar, daftar hanya proyek Motion (15 proyek yang sama, urutan sama).
- Tidak ada blok footer terpisah — hanya side rail berulang dan panel intro bawah.
- Animasi §8A: perubahan daftar saat filter diklik — diterapkan; motion preview, fade-in gambar, hover, reveal intro — tidak ditebak.
- Tidak ada harga di situs mana pun — tidak dibuatkan; tidak ada banner cookie — tidak dibuatkan; tidak ada halaman About / Work terpisah — tidak dibuatkan.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Isi motion di panel preview tiap proyek (kotak abu-abu / hitam polos di live view).
- Ujung deskripsi "Collective Wasteland : Out of Sight" dan "Yes, and (...) - Grad show", baris credit lengkap "Flau'jae - What It Takes", daftar peserta lengkap "Yes, and (...) - Grad show".
- Konteks lengkap frasa "Co-design of an publication" (page data, entri terpotong).
- Isi filter "Graphic" dan "Web".
- Tujuan tautan proyek eksternal dan tautan "Mail" / "Instagram".
- Apakah jam "Local time: 00:00" berdetak.
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
