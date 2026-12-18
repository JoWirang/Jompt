# Laporan Beda — Ledgerly Co (gabungan No. 393)

Perbandingan antara situs asli (laporan inspeksi batch 39 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero | Hero hitam dengan grid padat wajah kartun hewan kecil berwarna-warni; headline "The team chat where people and AI agents share the room."; tombol "Create a workspace" dan "Watch the launch film" | Sama, verbatim; kerumunan sebagai grid kotak placeholder berwarna-warni tanpa gambar; tombol data-dead | Tidak — gambar asli tidak bisa dipakai di file mandiri |
| 2 | Homepage | Kerumunan | Posisi wajah identik di screenshot 10 detik berselang — statis; "Unmute the crowd" / "Open crowd controls" tidak diklik | Grid placeholder statis; kedua kontrol data-dead | Tidak — gerakan/suara di balik kontrol tidak diuji |
| 3 | Homepage | "Atlas is working •••" | Tiga titik terlihat tanpa perubahan antar screenshot | Teks statis "Atlas is working •••" — titik TIDAK dianimasikan | Tidak — observasi tidak melihat animasi titik; nilai kode 1300ms hanya di section INSPEKSI TERMINAL |
| 4 | Homepage | Load | Hero lengkap di tangkapan pertama; 140 gambar kerumunan pending di tangkapan pertama, 309 ter-decode setelahnya | Tampil sekaligus, tanpa pemuatan bertahap | Tidak — pemuatan gambar bukan animasi |
| 5 | Homepage | Scroll | Section sudah terlihat penuh setelah tiap langkah scroll; scroll-reveal fade tidak tertangkap | Section tampil di tempat, tanpa reveal | Tidak — reveal 450ms dari kode tidak teramati secara visual |
| 6 | Homepage | Hover nav/hero | Hover "Docs", "Create a workspace", "Watch the launch film" 2×: tidak ada perubahan | Tidak ada efek hover di build | Tidak |
| 7 | Homepage | Mockup chat | Sidebar + pesan Atlas/Miguel/Hana lengkap verbatim | Sama, verbatim | Tidak |
| 8 | Homepage | FAQ | Pertanyaan 01 TERBUKA dengan jawaban penuh; pertanyaan 02–10 TERTUTUP, jawaban tidak terlihat | 01 terbuka dengan jawaban verbatim; 02–10 tertutup tanpa jawaban | Tidak — jawaban 02–10 tidak dikarang |
| 9 | Homepage | Testimoni | Empat testimoni; tiga terpotong [cut off] | Sama, verbatim; yang terpotong ditampilkan terpotong persis | Tidak — tidak dilengkapi |
| 10 | Homepage | Stack tools | 18 nama alat ("Claude" s.d. "Supabase") | Sama, verbatim | Tidak |
| 11 | Footer | CTA + kolom + wordmark | "The fastest way to see if Ledgerly Co fits is to try it.", "©2026hilos", wordmark raksasa "Ledgerly Co" | Sama, verbatim | Tidak |
| 12 | Docs | Halaman kedua | https://ledgerlyco.example statis, beberapa kalimat [cut off] | Tidak dibangun sebagai halaman terpisah; didokumentasikan di §10 spesifikasi | Tidak — build hanya homepage |
| 13 | Semua | Cookie banner / pop-up | Tidak ada yang muncul selama observasi | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Gambar kerumunan wajah hewan (309 gambar): gambar asli tidak bisa dipakai di file mandiri — build memakai grid kotak placeholder berwarna-warni tanpa gambar; jumlah kotak tidak mengklaim sama dengan 309.
- Gerakan/suara di balik "Unmute the crowd" dan "Open crowd controls": kontrol tidak diklik saat observasi — keduanya data-dead di build.
- "Watch the launch film": tidak memutar video (tanpa elemen video/audio di build).
- Jawaban FAQ 02–10 tidak teramati karena jawaban tertutup — FAQ dibangun tertutup, isinya tidak dikarang.
- Tiga testimoni dan kalimat Docs yang terpotong [cut off] tidak dilengkapi — BELUM TERAMATI.
- Kontradiksi kode vs observasi (dicatat kedua sisinya): kode CSS menganimasi titik "Atlas is working •••" (1300ms infinite), punya gerakan kerumunan (90ms transform + 260ms filter, `crowd-poke` 320ms) dan sistem scroll-reveal (450ms, delay 0–420ms) — tetapi observasi melihat titik statis, kerumunan statis, dan tidak menangkap reveal. Status §8A tetap BELUM TERAMATI (0/5); nilai kode hanya tercatat di section INSPEKSI TERMINAL pada prompt final; build statis.
- Token `.01ms` di CSS adalah override `prefers-reduced-motion`, bukan durasi — tidak dipakai.
