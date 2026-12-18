# LAPORAN PERBEDAAN — Replika vs Situs Asli: Cinder Works Press
# URL: https://cinderworkspress.example
# JENIS SITUS: TIDAK TERVERIFIKASI — situs tidak dimuat saat Fase 0 (macet di boot screen 70%)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (4 gerakan terdokumentasi, 3 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live observer browser (23 Nov) — boot selesai 100% READY ~45 detik (klaim lama macet 70% dibantah); 9 gerakan terverifikasi, 5 belum teramati, 1 klaim lama TIDAK terverifikasi; pengalaman setelah boot tetap belum teramati (sound-gated, perlu keputusan Jo). Dokumen saja — build HTML tidak diubah.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/cssda/10-cinderworkspress/cinderworkspress-example/index.html)
# terhadap dokumen spesifikasi Fase 2
# (replika-cinderworkspress-example-spesifikasi.md) dan berkas observasi
# (cssda-research-2026-11-22.md bagian 10; cssda-fase-0-batch1-2026-11-22.md bagian 10),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan
# LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
# dan TIDAK MUNGKIN dilakukan secara bermakna untuk situs ini, karena situs asli sendiri
# tidak pernah melewati boot screen dalam observasi mana pun. Itu sisa pekerjaan yang
# tercatat di bawah (item 9). Semua perbedaan di bawah ini adalah hasil pemeriksaan
# terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (satu halaman, 16 KB, self-contained, inline CSS+JS)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Cinder Works Press OS 26.09", "TTY1", "(C) 2026 Cinder Works Press INC.", "CLOCK 174 BPM",
  "GPU WEBGL2 (FALLBACK) OK", "MEM 65536M OK", "loading code 10/10 ok",
  "loading models", "/24", "loading textures", "/48",
  "Boot Cinder Works Press.EXE (with sound) — ENTER to boot",
  "Hold to dance — 2.7 m to go", "Walk to the monument — 23 m to go",
  "EN", "SOUND OFF", "Watch the film", "Cinder Works Press",
  tombol boot berstatus disabled, progres "70%").
- Yang paling merusak kemiripan: situs asli adalah dunia WebGL 3D yang bisa dijelajahi
  dan TIDAK PERNAH teramati live — replika hanya bisa meniru boot loader (satu-satunya
  yang terverifikasi live) ditambah representasi scene dari catatan CSSDA capture
  (bukan WebGL asli). Peta situs, jenis situs, dan isi [MUSEUM]/[MONUMENT] tidak
  diketahui dan tidak bisa direplikasi.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Dunia 3D (keseluruhan) | Dunia WebGL 3D yang bisa dijelajahi — gang Tokyo cyberpunk neon, karakter robot 3D, mekanisme hold-to-interact, jarak-ke-tujuan yang berkurang saat berjalan | Representasi statis dari CSS/gradien/SVG: gang digambar dari panel dan lampion CSS, robot berupa siluet SVG, patung berupa siluet SVG — BUKAN WebGL, tidak bisa dijelajahi, tidak ada gerakan | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini dari catatan tertulis — dunia WebGL 3D tidak bisa direplikasi 1:1 tanpa observasi live dan aset aslinya. Perbaikan terbaik: observasi ulang situs asli sampai boot selesai, rekam tiap scene, lalu bangun ulang sebagai WebGL | Critical |
| 2 | Homepage | Peta situs / arsitektur | TIDAK DIKETAHUI — situs tidak pernah melewati boot, jadi tidak diketahui satu halaman atau banyak halaman, dan tidak ada URL yang terverifikasi | Replika dibangun sebagai SATU halaman panjang (boot loader + 2 representasi scene yang bisa di-scroll) — arsitektur ini ASUMSI penyajian, bukan hasil observasi | Observasi ulang situs asli sampai boot selesai; tentukan arsitektur sebenarnya (satu/banyak halaman, URL, hierarki), lalu bangun ulang sesuai peta situs yang terverifikasi | Critical |
| 3 | Homepage | Boot loader — nasib boot | Boot macet di 70% pada dua percobaan (termasuk setelah reload, total ~2 menit); tidak diketahui apakah boot akhirnya selesai jika ditunggu lebih lama | Replika MENIRU kemacetan itu: counter naik ke models 6/24, textures 10/48, progres berhenti di 70%, tombol boot tetap nonaktif | Observasi ulang dengan waktu tunggu lebih lama / koneksi berbeda; bila boot akhirnya selesai, catat perilaku tombol boot dan transisi ke dunia 3D, lalu samakan | High |
| 4 | Homepage | Scene gang neon | Scene 3D asli dari CSSDA capture: papan bercahaya, lampion merah, robot 3D ber-headphone di disc biru bercahaya dalam cincin neon, chip HUD "Hold to dance — 2.7 m to go", kontrol "EN / SOUND OFF / ▶ Watch the film" | Panel neon CSS + lampion CSS + siluet robot SVG di dalam cincin neon CSS; teks HUD dan kontrol sama verbatim; posisi/ukuran elemen adalah pendekatan dari deskripsi capture, bukan pengukuran live | Observasi live scene ini; ukur posisi/ukuran tiap elemen dan ganti stand-in dengan render yang sesuai | High |
| 5 | Homepage | Scene monument | Scene kedua dari CSSDA capture: "Walk to the monument — 23 m to go" dengan karakter seperti patung; latar dan elemen lain tidak tercatat | Monolit CSS + tiga siluet patung SVG + chip HUD yang sama verbatim; latar dan komposisi adalah pendekatan, bukan hasil observasi | Observasi live scene ini; catat latar, jumlah/posisi patung, dan elemen lain, lalu samakan | High |
| 6 | Homepage | Section [MUSEUM] dan [MONUMENT] | Nama section muncul di log boot saat aset dibangun; isi, urutan, dan tampilannya TIDAK DIKETAHUI | Tidak ada section bernama [MUSEUM] atau [MONUMENT] di replika (benar — tidak dikarang), tapi scene monument diberi label aria "Monument scene" yang berasal dari nama log boot | Observasi ulang sampai boot selesai; bila [MUSEUM]/[MONUMENT] teramati sebagai scene, bangun sesuai observasi; jangan menambahkan section bernama itu sebelum terverifikasi | High |
| 7 | Homepage | Kontrol "EN / SOUND OFF / ▶ Watch the film" | Teramati hanya di CSSDA capture: "EN" (bahasa lain tidak terverifikasi), "SOUND OFF" (keadaan awal OFF menurut capture), "▶ Watch the film" (isi film tidak terverifikasi) | Kontrol tampil verbatim di kedua representasi scene; tombol "Watch the film" tidak memutar apa pun (tidak ada film yang terverifikasi); toggle suara tidak mengubah apa pun | Verifikasi live: bahasa apa saja yang tersedia di "EN", apa yang terjadi saat "Watch the film" diklik, dan perilaku toggle suara; samakan setelah terverifikasi | Medium |
| 8 | Homepage | Mekanisme hold-to-interact | "Hold to dance" — tahan untuk berinteraksi; jarak "2.7 m to go" / "23 m to go" berkurang saat berjalan mendekat (dari capture) | Chip HUD tampil statis dengan teks verbatim; tidak ada interaksi hold dan tidak ada jarak yang berubah | Verifikasi live cara kerja hold (durasi, apa yang terjadi setelah selesai) dan kontrol gerak; bangun interaksi itu setelah terverifikasi | Medium |
| 9 | Homepage | Perbandingan live | Situs asli tidak pernah melewati boot screen dalam observasi mana pun | Replika tidak bisa dibandingkan berdampingan secara bermakna dengan situs asli | Lakukan perbandingan berdampingan live (replika vs situs asli) setelah situs asli berhasil dimuat melewati boot; sampai saat itu laporan ini tetap berlaku sebagai verifikasi terhadap spesifikasi | Medium |
| 10 | Homepage | Responsif | Layout tablet/mobile belum terverifikasi (tidak ada viewport tablet/mobile; situs tidak melewati boot di ukuran mana pun) | Replika punya fallback responsif dasar (media query ≤700px: bangunan menyempit, kontrol mengecil, HUD membungkus) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile setelah boot berhasil, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 11 | Homepage | Boot loader — ritme loading | Mencapai 70% dan masih memuat model/tekstur setelah ~27 detik (research); macet di 70% setelah total ~2 menit (Fase 0, dua percobaan) | Replika mengetik baris log tiap 260 ms, counter naik tiap 90 ms sampai models 6/24, textures 10/48, progres 70%, lalu berhenti — ritme ini pendekatan, bukan pengukuran durasi persis | Bila observasi ulang mencatat durasi tiap tahap loading, samakan ritme counter replika | Low |
| 12 | Semua halaman | Tipografi | Monospace di loader (teramati); logo bergaya graffiti untuk brand mark (dari capture); tidak ada nama font yang dipublikasikan | Font sistem (ui-monospace/Consolas/Courier untuk loader; Arial Narrow/grotesque untuk scene) sebagai pendekatan; tidak ada logo graffiti — brand mark hanya tampil sebagai teks "Cinder Works Press" pada panel neon CSS | Bila nama font / bentuk logo graffiti teridentifikasi dari sumber tepercaya, ganti dengan yang sesuai; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 13 | Semua halaman | Warna | Hex adalah perkiraan visual dari deskripsi/catatan | Replika memakai hex perkiraan yang sama dari spesifikasi (hijau terminal ~#33FF66/#00FF41, cyan ~#00C8FF–#00E5FF, pink/merah ~#FF2E63/#FF0033, oranye ~#FF6A00) | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 14 | Homepage | Boot loader — efek scanline | Teks monospace hijau dengan scanline (teramati live) | Scanline dibuat dengan repeating-linear-gradient halus + vignette radial | Sudah sesuai — tidak ada perbaikan | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Boot loader: latar hitam, teks monospace hijau dengan scanline, baris log verbatim ("Cinder Works Press OS 26.09 · TTY1 · (C) 2026 Cinder Works Press INC.", "CLOCK 174 BPM · GPU WEBGL2 (FALLBACK) OK · MEM 65536M OK", "loading code 10/10 ok", "loading models 6/24", "loading textures 10/48"), prompt ">" hijau besar dengan kursor blok bercahaya yang berkedip, tombol "Boot Cinder Works Press.EXE (with sound) — ENTER to boot" NONAKTIF, progres macet di 70%.
- Scene gang neon: suasana gang neon malam (papan bercahaya, lampion merah), robot ber-headphone di disc biru bercahaya dalam cincin neon, chip HUD "Hold to dance — 2.7 m to go", kontrol kanan-atas "EN / SOUND OFF / ▶ Watch the film" (tombol oranye).
- Scene monument: chip HUD "Walk to the monument — 23 m to go" dengan karakter seperti patung.
- Yang TIDAK ADA tetap tidak ada: tidak ada header/nav/footer konvensional, form, popup, banner cookie, newsletter, login, keranjang, harga, pagination, atau halaman legal — semuanya tidak dibuat karena tidak terverifikasi di situs asli.
- Tidak ada teks/angka yang diparafrase atau dikarang: semua angka (10/10, 6/24, 10/48, 70%, 2.7 m, 23 m, 174 BPM, 65536M, 26.09) disalin persis dari catatan.

## Sisa pekerjaan verifikasi
15. Observasi ulang situs asli sampai boot selesai (waktu tunggu lebih lama / koneksi berbeda) untuk menutup item 2, 3, 6, 7, 8 — arsitektur/peta situs, nasib boot, isi [MUSEUM]/[MONUMENT], perilaku kontrol dan mekanisme hold-to-interact.
16. Perbandingan berdampingan LIVE setelah situs asli berhasil dimuat (item 9).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada yang terlihat — tidak pernah melewati boot, jadi tidak bisa dipastikan ada/tidak ada.
- Data live: angka loading (6/24, 10/48, 70%) adalah snapshot saat observasi — nilai yang bergerak, bukan angka tetap.
- Foto/3D berhak cipta tidak disalin mentah — replika memakai stand-in (siluet SVG/gradien) dan mencatatnya sebagai perbedaan (item 1, 4, 5).
- Dunia WebGL TIDAK BISA direplikasi 1:1 dari catatan tertulis — representasi scene di replika adalah pendekatan, bukan WebGL asli.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 10), bukan ditebak.
