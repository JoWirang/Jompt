# Laporan Beda — Axis Collective One (gabungan No. 417)

Perbandingan antara situs asli (laporan inspeksi batch 44 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header/nav | Logo raksasa "MCA", "Axis Collective One Architetto", "Passa a EN", "ABOUT", "PROJECTS", "NEWS", "CONTACT", "CELL. +393386328482", "MAIL. hello@axiscollectiveone.example" | Sama, verbatim | Tidak |
| 2 | Homepage | Hero | Logo "MCA" + media hero; laporan menyebut gambar hero (11 gambar gagal dimuat termasuk hero); HTML situs menunjukkan hero adalah elemen video (`<video autoplay muted loop playsinline>`) | Area hero berupa blok placeholder netral — bukan video, bukan gambar | Tidak — lihat "Yang tidak bisa direplika" |
| 3 | Homepage | Pengantar | Bagian pengantar + tombol "VIEW ALL PROJECTS"; kutipan intro versi laporan vs versi HTML berbeda total | Tombol "VIEW ALL PROJECTS" verbatim; bagian pengantar TANPA teks kutipan (kedua versi hanya di §13) | Tidak — lihat "Yang tidak bisa direplika" |
| 4 | Homepage | Daftar proyek | 8 proyek terkonfirmasi: Linear Villa, La Foresteria – Palazzo Guazzoni Zaccaria, New Showroom, Christmas Time 2025, TT1 Apartment, VGC, Apartment Building, MV House | Sama, verbatim, 8 nama (strip statis + grid Projects) | Tidak |
| 5 | Homepage | "Casa F." / "Casa P." | Tercantum dalam laporan; TIDAK ADA di homepage maupun /projects/ (0 kemunculan) | TIDAK dibangun; hanya §13 sebagai dilaporkan tapi tidak terkonfirmasi | Tidak |
| 6 | Homepage | Layanan | 5 layanan terkonfirmasi (HTML): Progettazione Edilizia (+ deskripsi), Restauro e Ristrutturazione, Design di Interni, Visualizzazione Architettonica e Arte Digitale, Progettazione Esecutiva e Direzione dei Lavori | Sama, verbatim; deskripsi hanya untuk 01 (yang terkonfirmasi) | Tidak |
| 7 | Homepage | Layanan versi laporan | "Progettazione Architettonica" / "Interior Design" / "Restauro e Riqualificazione" / "Direzione Lavori" + deskripsi "Dalla prima idea…" | TIDAK dibangun; hanya §13 sebagai tidak terkonfirmasi | Tidak |
| 8 | Homepage | Berita | 3 berita terkonfirmasi (HTML): "Inaugurano le 3 nuove camere della foresteria Palazzo Guazzoni Zaccaria" (23 Ott 2026), "TT1 Apartment" (10 Nov 2024), "Digital Design Award – Project of the Week" (07 Mag 2024) | Sama, verbatim, dengan tanggal | Tidak |
| 9 | Homepage | Berita versi laporan | "Apertura Nuovo Showroom" / "Nuovo Progetto a Milano" / "Premio Architettura 2025" (0 kemunculan di HTML) | TIDAK dibangun; hanya §13 sebagai tidak terkonfirmasi | Tidak |
| 10 | Projects | Filter + grid | Judul "Projects", filter "TUTTI", "LAVORI PERSONALI", "COLLABORAZIONI", "RENDER", "DESIGN", "CONCORSI", grid 4 kolom, 8 kartu | Sama, verbatim; filter visual saja (pemetaan kategori per kartu tidak dapat ditentukan dari laporan); kartu berisi nama proyek | Tidak |
| 11 | Projects | Paragraf pengantar | Terlihat sebagian, [terpotong] | TIDAK dilengkapi | Tidak |
| 12 | Homepage | Cookie banner | "Diamo valore alla tua privacy" + "Personalizza" / "Rifiuta tutto" / "Accettare tutto"; dibiarkan tampil | TIDAK dibangun (hanya §13) | Tidak — banner tidak pernah direplika |
| 13 | Footer | Footer besar | Logo "MCA", "BACK TO TOP", "Architecture", "3D & Archviz | Digital Art", "Via San Predengo 7", "Cremona (CR) 26100", "TERMS OF SERVICE", "P.IVA: 01612530194", "CREDITS:", "FILIPPO RUFFINI" | Sama, verbatim | Tidak |
| 14 | Homepage | Animasi | Tidak ada animasi yang terdeteksi (hover nav, scroll, load — semua BELUM TERAMATI); §8A 0/3 | Build statis, tanpa animasi | Tidak |
| 15 | Homepage | Strip preview (terminal) | Strip preview proyek geser horizontal otomatis `slide10` 41.000ms/siklus — temuan terminal SAJA, tidak dicatat laporan, tidak teramati browser | Strip ditampilkan sebagai baris statis; animasi geser TIDAK dibangun (pending verifikasi) | Tidak — lihat "Yang tidak bisa direplika" |

## Yang tidak bisa direplika (dan kenapa)

- Kutipan intro: laporan dan HTML situs memuat dua kutipan yang sama sekali berbeda — keduanya hanya dicatat di §13 sebagai bertentangan, pending verifikasi; build menampilkan bagian pengantar TANPA teks kutipan.
- Media hero: laporan menyebut gambar hero yang gagal dimuat, sedangkan HTML situs menunjukkan hero adalah elemen video — status media hero tidak pasti; build memakai blok placeholder netral (bukan video, bukan gambar).
- Gambar proyek/kartu: gambar asli tidak bisa dipakai di file mandiri (laporan menyebut gambar sempat gagal dimuat lalu tampil setelah digulir) — build memakai placeholder netral.
- "Casa F." / "Casa P." tidak ada di HTML situs — tidak dibangun sebagai nama proyek; hanya §13.
- Nama/deskripsi layanan dan judul berita versi laporan tidak muncul di HTML situs — tidak dibangun; hanya §13. Yang dibangun adalah versi terkonfirmasi dari HTML (5 layanan, 3 berita).
- Strip preview 41 detik/siklus adalah temuan terminal SAJA (tidak dicatat laporan, tidak teramati browser, pending verifikasi) — bukan baris §8A dan tidak dibangun sebagai animasi; §8A tetap 0/3.
- Transisi tautan generik 200ms di CSS situs hanya kandidat kasar untuk §8A #1 (tidak terikat spesifik ke hover nav desktop) — §8A #1 tetap "tidak tercatat".
- Spanduk cookie tidak pernah direplika di build (teks hanya §13).
- Paragraf pengantar Projects [terpotong] tidak dilengkapi; judul proyek di luar delapan kartu pertama tidak teramati — tidak dikarang.
- Kemungkinan ketidakcocokan versi: laporan mungkin mengamati versi situs yang berbeda dari HTML yang dicek terminal — dicatat di §13 sebagai kemungkinan, pending verifikasi.
