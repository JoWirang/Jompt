# Laporan Beda — SignalOps Prime (signalopsprime.example)

Perbandingan replika (`index.html`) terhadap spesifikasi observasi. Nomor gabungan 328, DPS batch 26.

## Yang sama dengan situs asli

- Header tetap: wordmark "SignalOps Prime", menu "PORTFOLIO", "PUBLICATIONS", "ABOUT", tombol "APPLY", label "AI / AR / VR / BCI / ROBOTICS".
- Heading hero "Meet us at the edge." dengan reveal kata bertahap saat load (kata muncul satu per satu dari samar ke penuh, sesuai pengamatan "Meet us at" dulu lalu lengkap).
- Seluruh teks verbatim dari spec §5: intro, "OUR DIFFERENCE", "OUR FOCUS" beserta 6 area, "Select investments" beserta 14 perusahaan dan deskripsinya, "PUBLICATIONS" beserta 4 judul, "Public goods" beserta "Neuro Map" dan "LatentZip", dan "Work With Us".
- Latar hero gelap (abu-abu memudar ke hitam) dengan gelombang mengalir bertepi warna pelangi (teal, pink, oranye, biru) dan sinar putih.
- Hover menu "PORTFOLIO" menampilkan underline (instan, tanpa gerakan — sesuai §8A baris No. 3 BELUM TERAMATI).

## Yang berbeda / disederhanakan

| No. | Perbedaan | Alasan |
|---|---|---|
| 1 | Latar gelombang adalah aproksimasi gelombang CSS/SVG beranimasi (tiga lapisan path SVG yang bergeser pelan), bukan efek canvas/WebGL asli | Efek asli adalah canvas/WebGL; tidak ada asetnya dan durasi loop aslinya tidak tercatat. Kecepatan aliran di build adalah nilai implementasi netral, bukan nilai terukur |
| 2 | Reveal kata hero memakai stagger netral 250 ms per kata (mulai 200 ms) | Stagger ini nilai implementasi; durasi fade/reveal asli tidak tercatat (split-text via JS, tidak ada nilai CSS) |
| 3 | Tautan "Neuro Map" bersifat data-dead (tidak bernavigasi) | Halaman aplikasi https://signalopsprime.example hanya menampilkan "Loading…" di halaman hitam saat observasi dan tidak termuat; halaman itu TIDAK di-build, sesuai spec §12 |
| 4 | Ikon sosial Instagram, LinkedIn, X direplika sebagai label teks, bukan ikon gambar | Ikon asli adalah gambar; tidak ada aset eksternal di build |
| 5 | Beberapa gambar situs yang gagal termuat di lingkungan observasi tidak direplika | Isi dan penempatannya tidak terverifikasi (§12) |

## Yang sengaja tidak di-build

- Halaman Neuro Map (tidak termuat, hanya "Loading…").
- Tidak ada cookie banner, pop-up, atau login yang direplika (tidak ada yang terlihat saat observasi).
- Tidak ada audio.

## Animasi (§8A: 2 Terverifikasi / 2 BELUM TERAMATI)

- No. 1 (reveal kata hero) dan No. 2 (gelombang latar mengalir) Terverifikasi, keduanya dengan durasi "tidak tercatat" — diimplementasikan tanpa klaim durasi terukur.
- No. 3 (hover underline) dan No. 4 (reveal section saat scroll) BELUM TERAMATI — tidak dianimasikan di build (underline hover adalah perubahan keadaan instan; section tampil statis).
- Nilai terminal yang tidak dipakai untuk baris §8A manapun: panah loop 2s infinite dan hover 0.3s — keduanya hanya ada di section INSPEKSI TERMINAL prompt, bukan di build sebagai animasi (tidak ada panah beranimasi yang teramati di layar; hover 0.3s adalah transisi generik CSS yang gerakannya tidak teramati di browser).
