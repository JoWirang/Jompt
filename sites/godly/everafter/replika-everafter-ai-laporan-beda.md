# Laporan Beda — KinetixOps Systems (gabungan No. 1065)

Perbandingan antara situs asli (laporan inspeksi batch 173) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Carousel hero portal (§8A r1) | Slide "Memohive" (pre-onboarding) → slide "Onboarding Interface" dalam satu load; slide ketiga "Success Plan Interface" tertangkap di load kedua. Nilai terukur terminal: interval 4500 ms (4,5 detik), transisi fade 800 ms (0,8 detik), easing cubic-bezier(.22,.48,.23,.92), autoplay + rewind | Dibangun berputar otomatis dengan interval 4,5 detik dan fade 0,8 detik, easing yang sama, ketiga slide lengkap + §11 | Tidak — r1 Terverifikasi; nilai terukur dipakai |
| 2 | Homepage | Interval 5000 ms | Nilai 5000 ms milik carousel testimonial #splide-new (baris BELUM), bukan carousel hero | TIDAK dipakai untuk r1; hanya disebut di §11 dan INSPEKSI TERMINAL sebagai nilai terminal-only | Tidak — nilai testimonial tidak dipakai untuk hero |
| 3 | Homepage | Strip cookie bawah (§8A r2) | Tidak ada di screenshot pertama load pertama; muncul di screenshot kedua dalam load yang sama; hadir di load kedua dan reload akhir; teks di §12 | TIDAK dibangun; teksnya hanya di §12 spec/prompt | Tidak — strip cookie tidak pernah dibangun |
| 4 | Homepage | Hover "Product" (§8A r3) | Screenshot hover tidak terkirim; menu tidak dikutip | Hanya label "Product" di header; menu tidak dibangun + §11 | Tidak — §8A r3 BELUM |
| 5 | Homepage | Hover "Get a demo" (§8A r4) | Tidak ada perubahan terlihat | Dibangun tanpa efek hover | Tidak — §8A r4 BELUM |
| 6 | Homepage | Carousel testimoni "1 of 7" (§8A r5) | Hanya satu screenshot testimoni per load; tidak ada perubahan slide yang tertangkap | Testimoni dibangun sebagai kartu statis + §11 | Tidak — §8A r5 BELUM |
| 7 | Homepage | Section headings dan kartu (§8A r6) | Tidak ada pasangan screenshot sebelum/sesudah scroll yang dibandingkan | Dibangun statis, tanpa animasi kemunculan saat scroll | Tidak — §8A r6 BELUM |
| 8 | Homepage | Logo bawah hero | "SUPERMETRICS" terpotong jadi "UPERMETRICS" / "ETRICS" di tepi kiri pada screenshot berbeda; "vidyo" terpotong di tepi kanan | Logo ditulis lengkap seperti namanya; pemotongan tepi dicatat di §11 | Tidak — pemotongan tepi dicatat |
| 9 | Homepage | Kartu testimoni | Kartu di kanan buram dan terpotong; satu baris testimoni terpotong di atas screenshot ("versus weeks.") | Dibangun apa adanya dengan fragmen "versus weeks." + §11 | Tidak — teks terpotong dikutip apa adanya |
| 10 | Homepage | Baris copyright footer | "© 2025 KinetixOps Systems LTD, All rights reserved." tertutup strip cookie di screenshot footer; terlihat di area halaman pada screenshot reload akhir | Dibangun di footer + §11 | Tidak — baris terlihat di reload akhir |
| 11 | /customers | Halaman kedua Customers | "B2B Companies Thrive With KinetixOps Systems." / "No story left untold." / filter-filter / "Okta" / "ZoomInfo" / "AppsFlyer" / "Spryker" / "Supermetrics" / "Silverfort" / "Salesloft" / "Load more", dengan area video putih besar kosong dan tombol play ungu | Dibangun sebagai view kedua di file yang sama + §11 | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Menu dropdown "Product" (§8A r3, BELUM): screenshot hover tidak terkirim — menu tidak dikutip dan tidak dibangun + §11.
- Carousel testimoni (§8A r5, BELUM): tidak ada perubahan slide yang tertangkap — dibangun kartu testimoni statis + §11.
- Strip cookie: teks hanya di §12; TIDAK dibangun.
- Logo hero yang terpotong di tepi: ditulis lengkap, pemotongan dicatat di §11.
- TIDAK ADA stand-in §11 untuk situs ini.
