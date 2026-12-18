# Laporan Beda — Forma Studio 47 (replika vs situs asli)

- **URL:** https://formastudio47.example
- **JENIS SITUS:** Portofolio praktik arsitektur — Forma Studio 47 Architects
- **Tanggal observasi:** 28 Nov 2026, ~02:28–02:38 +03, Env 1
- **Sumber:** laporan inspeksi DPS batch 58 (laporan-inspeksi-batch-58-dps.md) — bagian Site 486 (gabungan No. 486) — + replika-fearonhay-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view /menu sebagai halaman kedua di file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam, abu-abu, hijau gelap — bukan kode hex terukur); font memakai keluarga generik sans-serif/serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Foto asli rumah modern gelap (atap datar, halaman hijau, pepohonan, langit pucat) | Kotak placeholder berlabel "[GAMBAR] Foto rumah modern gelap, atap datar, halaman hijau, pepohonan, langit pucat" di latar hijau-abu gelap | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 3 | Homepage | Hero | Foto hero fade-in dari blank putih; durasi terukur 0.4s (.featured-cover) + tirai transisi halaman (curtain) 0.6s | Fade-in 0.4s diterapkan; tirai curtain 0.6s tidak dibangun (tirai hanya muncul saat transisi halaman Barba, bukan saat load pertama) | Terapkan tirai curtain bila transisi halaman aslinya teramati | Low |
| 4 | /menu | Tile proyek | Foto asli: bukit hijau ("Mosslake Ridge"), teras pohon palem ("Cloistered House") | Kotak placeholder berlabel dengan deskripsi isi foto (hijau untuk bukit, hijau pucat untuk teras palem) | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 5 | /menu | Tile proyek | Foto "Kingsfield Warehouse" dan "Matarua Inlet House" hanya teramati sebagai strip tipis; isi fotonya tidak teramati | Tile menampilkan placeholder foto generik berlabel "[GAMBAR] Foto proyek" + judul | Observasi isi foto kedua proyek itu bila memungkinkan, lalu ganti placeholder | Low |
| 6 | /menu | Tile proyek | Foto muncul setelah scroll ke bawah lalu kembali ke atas; durasi terukur 0.5s (transition opacity/transform; navsIn 0.5s; listIn 0.8s ease juga terukur untuk .projects-wrap) | Fade/slide-in 0.5s diterapkan saat tile masuk viewport (IntersectionObserver); varian listIn 0.8s ease tidak dipakai | Ukur pemicu pastinya bila memungkinkan; sampai saat itu biarkan 0.5s | Low |
| 7 | Homepage | Load kedua | Load kedua (dan reload berikutnya) tetap blank putih 8–10 detik | Build selalu menampilkan hero (load blank tidak direplika — itu kegagalan load, bukan tampilan yang dirancang) | Tidak perlu diperbaiki — blank load dicatat di §11, bukan direplika | Low |
| 8 | Semua | Semua | Durasi/easing animasi persis | Durasi hero (0.4s) dan foto proyek (0.5s) adalah nilai asli terukur dari inspeksi terminal; easing keduanya tidak tercatat (tidak ada easing bernama di aturan terkait) sehingga build memakai easing default | Ukur easing asli bila memungkinkan; sampai saat itu biarkan default | Low |
| 9 | /menu | Navigasi | Tautan "Work", "Residential", "Commercial", "In progress", "The Practice", "Contact", "Search" — halaman-halaman itu tidak teramati | Tautan ditampilkan sebagai kontrol inert (tanpa halaman tujuan, karena halamannya tidak teramati) | Observasi halaman-halaman itu bila memungkinkan, lalu bangun view-nya | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Homepage: foto full-screen + satu-satunya teks "Forma Studio 47" putih di tengah-kiri + ikon menu tiga garis di kanan atas; tanpa headline dan tanpa body copy.
- Halaman /menu: "Forma Studio 47" di kiri atas; navigasi "Work" / "Residential" / "Commercial" / "In progress" / "The Practice" / "Contact" / "Search" di kiri; "hello@formastudio47.example" dan "social" abu-abu pucat di kiri bawah.
- Tile proyek: hanya 4 judul — "Mosslake Ridge", "Cloistered House", "Kingsfield Warehouse", "Matarua Inlet House".
- Tile mula-mula blok abu-abu putih pucat dengan strip tipis foto, lalu foto muncul (fade/slide-in) setelah scroll.
- Hover logo header dan ikon menu: tidak ada perubahan yang terlihat (inert di build).
- Tidak ada cookie banner di build (tidak ada yang teramati di situs asli).
- Kontradiksi dipertahankan apa adanya: load pertama normal vs load kedua blank putih 8–10 detik; tile mula-mula blok pucat lalu foto penuh.
- Animasi §8A: 2 Terverifikasi, 1 BELUM TERAMATI — build mengimplementasikan kedua animasi terverifikasi dan tidak menambahkan gerakan untuk yang BELUM.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Nama proyek selain 4 yang teramati.
- Isi foto "Kingsfield Warehouse" dan "Matarua Inlet House".
- Isi halaman "Work", "Residential", "Commercial", "In progress", "The Practice", "Contact", "Search".
- Durasi/easing hover (tidak ada gerakan yang teramati).
- Tablet dan mobile: not verified.
- Lebar maksimum, padding sisi, dan radius sudut.
