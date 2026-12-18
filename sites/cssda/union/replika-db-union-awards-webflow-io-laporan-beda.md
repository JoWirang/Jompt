# Laporan Beda — Reel & Sound House

- **URL:** https://reelsoundhouse.example
- **JENIS SITUS:** Film dokumenter tentang Amazon Labor Reel & Sound House (satu halaman, Webflow)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-18-cssda + replika-db-union-awards-webflow-io-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## Tabel perbedaan

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Header / nav | Menu samping vertikal kanan; tiap link tampil DUA KALI di ekstraksi karena teks bergulir/duplikat (mis. "T R A I L E R T R A I L E R"); teks menjadi kecil/blur selama transisi scroll | Tiap link tampil SEKALI; nav tetap di kanan | Tidak ada — duplikasi dicatat di spek, bukan digandakan di build | — |
| 2 | Homepage | Hero | Huruf "U" abu-abu raksasa sebagai mask/jendela video; saat scroll "U" mengembang menjadi video melingkar (tangan/kerumunan, "SCROLL" di tengah, kontrol video, "total time: 2:07") | Huruf "U" raksasa yang mengecil menjadi lingkaran berisi "SCROLL" saat scroll; bar kontrol tiruan | Video asli tidak disalin mentah; efek mask video disederhanakan | Medium |
| 3 | Homepage | Hero | Load pertama: hero krem kosong hanya huruf "U" (video buffering, "2 pending" images); reload: viewport pertama krem kosong beberapa detik | Hero langsung tampil (tanpa jeda buffering) | Tidak ada — jeda buffering adalah kondisi load, bukan desain | Low |
| 4 | Homepage | Laurels | Baris lencana laurel festival "Official Selection 2024" (7 festival) | Baris teks lencana | Lencana grafis tidak disalin mentah | Low |
| 5 | Homepage | TRAILER | Video 2:07; sempat menunjukkan 0:09/2:07, adegan malam di gudang Amazon, pria berhoodie gelap | Blok placeholder video + tombol Play yang memajukan waktu 0:09 → 0:16 seperti teramati | Tidak ada — tidak ada aset video di replika satu file | Low |
| 6 | Homepage | ABOUT | 4 paragraf lengkap + kolase foto (bangunan industri berkabut, antrean, kerumunan, flyer, jaket merah, papan "HONK 4 UNIONS!" + van Amazon) | 4 paragraf disalin; foto diganti blok placeholder deskriptif | Foto asli tidak bisa disalin mentah | Medium |
| 7 | Homepage | TEAM | 8 kartu "Creative team"; ke-8 kartu diduplikasi di halaman (masing-masing muncul dua kali) | 8 kartu tampil SEKALI + catatan duplikasi | Tidak ada — duplikasi dicatat di spek | — |
| 8 | Homepage | Funders | 10 logo funder/partner dalam loop/marquee | Nama-nama sebagai teks marquee CSS | Logo asli tidak disalin mentah | Low |
| 9 | Homepage | Statements | 4 pernyataan + "Read more"; kata pembuka pernyataan tim film terpotong di ekstraksi ("A ince the height...") | Pernyataan disalin; pembuka dikutip "A ince the height..." + catatan terpotong | Tidak ada — jangan lengkapi jadi "Since" | — |
| 10 | Homepage | Additional press | 8 kutipan, terpotong dengan "…" di halaman itu sendiri | 8 kutipan disalin dengan "…" | Tidak ada — jangan dilengkapi | — |
| 11 | Homepage | WATCH FILM | Tab "UPCOMING SCREENINGS / PAST SCREENINGS" + "Show more"; 5 screening upcoming (tanpa tahun); mengklik nav WATCH setelah scroll tidak dimungkinkan ("not_visible") | Tab berfungsi; tab PAST menampilkan catatan belum teramati; "Show more" tidak melakukan apa-apa | Tidak ada — isi PAST SCREENINGS BELUM TERAMATI | — |
| 12 | Homepage | Fight for fair labor | 3 paragraf lengkap | 3 paragraf disalin | Tidak ada | — |
| 13 | Homepage | Merch | 3 item dengan foto (vinyl putih/hitam splatter; poster kerumunan; patung tinju perunggu) + "DOWNLOAD PHOTO AND POSTERS" | 3 kartu + blok placeholder foto | Foto asli tidak bisa disalin mentah | Medium |
| 14 | Homepage | Animasi | Teks blur lalu tajam selama transisi scroll (seluruh seksi sengaja blur di tengah scroll) | Seksi memakai kelas blur-in yang menajam saat masuk viewport | Durasi transisi di build adalah placeholder (tidak tercatat) | Low |
| 15 | Homepage | Layout | Scrollbar horizontal: halaman lebih lebar dari viewport di beberapa tempat | Halaman build tidak sengaja dibuat lebih lebar | Tidak ada — overflow asli adalah cacat layout, bukan desain | Low |
| 16 | Homepage | Footer | Footer hitam: "Reel & Sound House" raksasa blur; sosial; nav + PARTNERS/PRESS/MERCH; "hello@reelsoundhouse.example"; newsletter; "© 2026 Reel & Sound House Film. All rights reserved"; "Site by Digital Butlers" | Footer hitam dengan "Reel & Sound House" blur CSS + semua teks disalin | Tidak ada | — |
| 17 | Semua halaman | Warna & font | Latar krem/putih pucat, teks hitam, hijau teal gelap, kuning-hijau pucat untuk link footer, footer hitam; kapital condensed tinggi | Nama warna CSS deskriptif + keluarga generik (serif/sans-serif) | Tidak ada — hex dan nama font tidak dipublikasikan | — |

## Batasan yang jujur

- Video (hero mask dan trailer 2:07) dan foto (kolase ABOUT, foto merch, lencana laurel, logo funder) diganti blok placeholder / teks — aset berhak cipta tidak disalin mentah; replika ini untuk belajar.
- Kata pembuka pernyataan tim film terpotong di ekstraksi ("A ince the height...") — build tidak melengkapinya menjadi "Since".
- Kutipan "Additional press" terpotong dengan "…" di halaman itu sendiri — build tidak melengkapinya.
- Isi tab "PAST SCREENINGS" tidak tercapture — build tidak menebaknya.
- Nav "WATCH" adalah anchor satu halaman; di observasi mengkliknya setelah scroll tidak dimungkinkan ("not_visible") — build memakai anchor biasa.
- Load pertama hero krem kosong (video buffering) dan scrollbar horizontal adalah kondisi/artefak load — tidak direplikasi sebagai desain.
- Durasi/easing semua animasi: tidak tercatat; durasi di build adalah placeholder.
- Perilaku mobile / tablet: not verified.
