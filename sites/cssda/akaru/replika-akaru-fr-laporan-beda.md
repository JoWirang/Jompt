# Laporan Beda — Axis Collective Craft

- **URL:** https://axiscollectivecraft.example (redirect ke https://axiscollectivecraft.example)
- **JENIS SITUS:** Agensi web / studio kreatif (bahasa Prancis)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-16-cssda + replika-akaru-fr-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## Tabel perbedaan

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Paragraf intro terpotong di "…Pour créer des sites et des des" | Disalin persis | Tidak ada — jangan dilengkapi | — |
| 2 | Homepage | Hero | Kolase 3 gambar proyek (rumah modern saat senja, dinding grafiti, kucing abu-abu) | Blok placeholder abu-abu dengan deskripsi gambar | Foto asli tidak bisa disalin mentah | Medium |
| 3 | Homepage | Daftar proyek | 10 kartu besar dengan foto proyek | Blok placeholder dengan deskripsi foto | Foto asli tidak bisa disalin mentah | Medium |
| 4 | Homepage | Projets | Paragraf "La création et l'innovation…" terpotong | Disalin persis | Tidak ada — jangan dilengkapi | — |
| 5 | Homepage | Nos prix | Paragraf "Chaque prix reçu…" terpotong | Disalin persis | Tidak ada — jangan dilengkapi | — |
| 6 | Homepage | Nos prix | Gambar trofi ("Trophée Awwwards") | Placeholder teks "[Trophée Awwwards — trophy image placeholder]" | Gambar asli tidak bisa disalin mentah | Low |
| 7 | Homepage | Expertises / Agence | Foto kartu expertises + foto tim ("Equipe Axis Collective Craft") | Blok placeholder dengan deskripsi | Foto asli tidak bisa disalin mentah | Medium |
| 8 | Homepage | Header | Pill "MENU" + titik oranye; menu overlay (tidak dibuka) | Tombol "MENU" membuka overlay berisi 4 link verbatim ("Projets", "Expertises", "Agence", "Contact") | Pembukaan overlay tidak teramati — perilaku buka overlay di build adalah implementasi dari link yang diketahui | Low |
| 9 | Homepage | Kursor | Titik bulat kecil (kursor custom) terlihat di screenshot | Titik hitam mengikuti mouse | Tidak ada — titik terlihat di screenshot | — |
| 10 | Homepage | Footer | Wordmark putih raksasa "Axis Collective Craft" terpotong tepi bawah viewport | Wordmark raksasa dengan overflow tersembunyi | Tidak ada — terpotong karena desain | — |
| 11 | Halaman Projets | Judul tab | "Découvrez l'ensembles de projets digitaux de l'agence Axis Collective Craft" ("l'ensembles") | Judul tab tidak ditampilkan di dalam build (satu file, satu judul tab) — dicatat di spek | Tidak ada — satu file HTML hanya punya satu judul tab | Low |
| 12 | Halaman Projets | Filter | Tombol filter dengan hitungan (29 / 12 / 18 / 13) + titik berwarna (tidak diklik) | Filter menyaring daftar berdasarkan kategori dari spek | Penyaringan tidak teramati diklik — implementasi berasal dari data kategori di spek | Low |
| 13 | Semua halaman | Preloader | Preloader hitam dengan bar putih membentuk huruf Axis Collective Craft (~8 detik) | Preloader hitam dengan 5 bar putih beranimasi, lalu hilang (durasi placeholder) | Durasi preloader di build adalah placeholder | Low |
| 14 | Semua halaman | Animasi | Gambar proyek dan heading memudar / meluncur masuk saat scroll | IntersectionObserver menambahkan class fade-in | Durasi kini terukur dari inspeksi terminal (transform 1,2 detik, opacity 0,6 detik; gambar 1,8 detik) — build diperbarui ke nilai itu | Low |
| 15 | Semua halaman | Warna & font | Warna dan font asli | Nama warna CSS deskriptif + keluarga generik (sans-serif) | Tidak ada — hex dan nama font tidak dipublikasikan | — |

## Batasan yang jujur

- Foto proyek, foto tim, dan gambar trofi diganti blok placeholder berwarna deskriptif — foto berhak cipta tidak disalin mentah; replika ini untuk belajar.
- TIDAK ADA cookie banner sama sekali di kedua halaman — build tidak menambahkannya.
- Paragraf intro hero, "La création et l'innovation…" dan "Chaque prix reçu…" TERPOTONG — build tidak melengkapinya.
- Pada load pertama satu gambar hero masih loading ("pending").
- Isi menu overlay dan halaman "Expertises", "Agence", "Contact", halaman proyek individual tidak dibuka — build tidak menebaknya.
- Alur menu overlay, filter Projets, link "VOIR LES PROJETS" / "NOTRE PROFIL" / "NOTRE AGENCE" / "NOUS CONTACTER", kursor custom tidak diklik — build tidak menebaknya (filter dan overlay diimplementasikan dari data spek).
- Perilaku mobile / tablet: not verified.
