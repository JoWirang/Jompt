# Laporan Beda — Signal Press One

- **URL:** https://signalpressone.example
- **JENIS SITUS:** Editorial / wawancara kreatif — journey scroll-driven 16 negara
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-16-cssda + replika-esperanto-design-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## Tabel perbedaan

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Journey | Scroll menggerakkan ilustrasi tuk-tuk hitam di sepanjang rute merah putus-putus di atas globe abu-abu muda; nama negara raksasa bergeser; counter berubah; foto narasumber berganti | Journey scroll-driven diimplementasikan (16 stop, tuk-tuk + titik rute bergerak mengikuti scroll, nama negara + bio + foto + counter berubah) | Ilustrasi tuk-tuk diganti emoji / bentuk sederhana — ilustrasi asli tidak bisa disalin mentah | Medium |
| 2 | Homepage | Journey | Hanya perhentian 1/16 "Sri Lanka" dan 2/16 "Thailand" yang teramati di screenshot | Semua 16 stop memakai nama + bio terpotong dari data halaman; perhentian 3–16 tidak punya deskripsi screenshot | Tidak ada — bio 3–16 hanya dari data halaman, dicatat apa adanya | Low |
| 3 | Homepage | Journey | Nama negara raksasa sebagian keluar layar karena desain (mis. "Sri Lanka" keluar tepi kiri) | Nama negara digeser keluar kiri (translateX negatif) | Tidak ada — dicatat sebagai desain | — |
| 4 | Homepage | Hero | Preloader hitam ~10 detik ("Signal Press One" + "0°" merah, diukur) | Preloader hitam dengan "0°" yang menghitung naik lalu hilang (durasi placeholder) | Durasi preloader di build adalah placeholder (waktu ~10 detik hanya dicatat di teks) | Low |
| 5 | Homepage | Footer | TIDAK ADA footer konvensional dan TIDAK ADA baris copyright | Tidak ada footer / copyright di build | Tidak ada — jangan dikarang | — |
| 6 | Homepage | Data | String "giItT1WQy@!-/#" muncul 2× di data halaman, tidak di screenshot | Tidak ditampilkan sebagai teks visual; dicatat di spek | Tidak ada — bukan teks visual | — |
| 7 | Wawancara Sri Lanka | Isi | Semua pertanyaan + jawaban terpotong di data halaman | Disalin persis di titik terpotong | Tidak ada — jangan dilengkapi | — |
| 8 | Wawancara Sri Lanka | Foto | Foto portrait besar (pria muda berkacamata berkemeja kotak biru / merah) + foto-foto artikel | Blok placeholder abu-abu dengan deskripsi foto | Foto asli tidak bisa disalin mentah | Medium |
| 9 | Wawancara Sri Lanka | Gambar | 17 gambar ber-alt text "null" di data halaman | Tidak ada alt "null" yang ditampilkan; dicatat di spek sebagai observasi data | Tidak ada — observasi data | — |
| 10 | Wawancara Sri Lanka | Audio | Elemen audio "LISTEN PREVIEW" | Ditampilkan sebagai teks; tidak ada audio yang diputar | Audio tidak teramati diputar — tidak diimplementasikan | Low |
| 11 | Semua halaman | Warna & font | Warna dan font asli | Nama warna CSS deskriptif + keluarga generik (serif / sans-serif) | Tidak ada — hex dan nama font tidak dipublikasikan | — |

## Batasan yang jujur

- Foto narasumber, ilustrasi tuk-tuk, dan foto artikel diganti blok placeholder / bentuk sederhana — gambar berhak cipta tidak disalin mentah; replika ini untuk belajar.
- Setiap bio wawancara di homepage dan sebagian besar jawaban wawancara TERPOTONG di data halaman — build tidak melengkapinya.
- Isi halaman wawancara 15 negara lainnya tidak dibuka — build tidak menebaknya (hanya link "GO TO S R I L A N K A READ INTERVIEW" yang membuka view wawancara).
- Alur audio "LISTEN PREVIEW", link bar bawah, "ABOUT" / "ALL INTERVIEWS", "Reach out to Lahesh", "Spread the word", "FINAL BOARDING CALL" tidak diklik — build tidak menebaknya.
- Wawancara bertanggal 21 Januari 2018 — konten lama, situs tetap berfungsi.
- Durasi transisi di build adalah nilai placeholder karena tidak tercatat di observasi.
- Perilaku mobile / tablet: not verified.
