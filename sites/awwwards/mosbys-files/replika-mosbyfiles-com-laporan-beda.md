# Laporan Beda — Replika vs Asli: Solstice Works East (solsticeworkseast.example)

Nomor gabungan 251 — Batch 11 DPS (Awwwards). Replika: `index.html` di folder ini.

| No. | Aspek | Situs asli (laporan observasi) | Replika (build) | Status |
| 1 | Foto arsitek | Foto potret Frank Lloyd Wright dijepit klip kertas; foto Louis Kahn sempat masih loading/kosong dalam satu tangkapan | Placeholder berlabel "[Foto potret: Frank Lloyd Wright — dijepit klip kertas]" dan "[Foto potret: Louis Kahn]"; bukan foto asli | Berbeda — placeholder |
| 2 | Intro load | Layar hitam, lalu heading hero muncul setengah terlihat/terpotong panel hitam, seolah naik dari bawahnya | Animasi CSS `rise` pada load (heading naik dari bawah); durasi placeholder karena durasi asli "tidak tercatat" | Sama secara perilaku; durasi placeholder |
| 3 | Folder klik | Folder yang diklik mengembang memenuhi viewport, deskripsi terbaca penuh, lalu navigasi ke arsitek pertama folder itu | Klik folder men-toggle class `open` (deskripsi tampil); klik tab Wright/Kahn membuka view halaman kasus; klik folder 2 dan 4 hanya mengembang tanpa navigasi karena halaman kasus Gehry/Colter/Sullivan tidak teramati | Sebagian — navigasi hanya untuk Wright dan Kahn |
| 4 | Halaman kasus lain | Tab Irving Gill, Frank Gehry, I. M. Pei, Paul Rudolph, Mary Colter, Louis Sullivan ada di folder | Tab-tab tersebut inert (`data-dead`); isinya tidak dibuat karena tidak teramati | Tidak dibuat — sesuai laporan |
| 5 | Scroll folder | Folder menumpuk dan bergeser satu di atas yang lain saat scroll | Folder memakai `position: sticky` sehingga menumpuk saat scroll | Sama |
| 6 | Hover tab Gehry | Tidak ada perubahan warna pada tab; penanda panah folder berubah state ("Expressive <" → "v"), pemicu tidak jelas | Perubahan panah tidak direplika (pemicu tidak diketahui); hover tab tidak memberi efek | Tidak direplika — pemicu tidak pasti |
| 7 | Video halaman kasus | Video "An Interview with Frank Lloyd Wright 1958" menampilkan "00:00", tidak diputar | Placeholder kotak berlabel "[Video: … — 00:00 — tidak diputar]"; bukan video asli, tidak bisa diputar | Berbeda — placeholder |
| 8 | Footer | Di dalam folder merah: scale bar "0 4 8 16 32", 7 ikon kompas putih, "© 2026", "CRAFTED WITH ♥ BY TUBIK STUDIO" | Sama, di dalam folder merah; ikon kompas memakai karakter "↑" × 7; teks memakai versi visual "CRAFTED WITH ♥ BY TUBIK STUDIO" | Sama (ikon diganti karakter teks) |
| 9 | Warna | Latar hampir hitam, folder biru terang / hijau teal / ungu / merah, kartu kertas putih pudar | Warna memakai nama warna CSS (black, ivory, dodgerblue, teal, darkviolet, crimson); tanpa kode hex karena tidak dipublikasikan | Sama secara deskriptif |
| 10 | Tipografi | Heading sans-serif padat huruf kapital; tubuh serif dengan drop capital; label mono; nama tab serif | Keluarga generik (sans-serif / serif / monospace); tanpa nama font karena tidak dipublikasikan; drop capital via `::first-letter` | Sama secara deskriptif |
| 11 | Teks terpotong | Baris "Died" Wright di tepi viewport dalam tangkapan | Dikutip lengkap seperti di laporan | Sama |
| 12 | Kontradiksi | Judul browser "American Modernist Architecture" vs hero "AMERICAN MODERNISM"; "BYTUBIK" (page data) vs "BY TUBIK" (visual) | Keduanya dicatat di §12 spesifikasi; build memakai versi visual | Dicatat, tidak didamaikan |
| 13 | Durasi animasi | Semua "tidak tercatat" (tidak ada nilai yang terukur; browser observasi tanpa DevTools) | Semua sel durasi §8A "tidak tercatat"; durasi animasi CSS di build adalah placeholder implementasi | Sama |

## Yang tidak bisa direplika

- Foto potret dan video asli (placeholder berlabel).
- Halaman kasus arsitek selain Wright dan Kahn (isinya tidak teramati).
- Perubahan state penanda panah folder saat hover tab Gehry (pemicu tidak diketahui).
- Durasi animasi yang sebenarnya (tidak terukur; build memakai durasi placeholder).
