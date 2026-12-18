# LAPORAN PERBEDAAN — Replika vs Situs Asli: Vespera Group
# URL: https://vesperagroup.example
# JENIS SITUS: Lainnya — alat product-finder / kuesioner interaktif (single-page app)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (4 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live 23 Nov (batch 20) — 10 gerakan terverifikasi, 5 belum teramati; drift kursi kontinu + transisi terbang-ke-grid terverifikasi, popover "More info" terverifikasi, slider tetap BELUM TERAMATI (tidak merespons di sesi ini, bukan berarti rusak); konflik label tombol sambutan "Start" vs "Start questionnaire" dicatat di §12.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/godly/16-vitra-office-chair-finder/findmy-vitra-com/)
# terhadap dokumen spesifikasi Fase 2
# (replika-findmy-vitra-com-spesifikasi.md) dan berkas observasi
# (godly-research-2-2026-11-22.md §5, godly-fase-0-batch2-2026-11-22.md §16),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan
# berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK
# dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 13).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi,
# bukan tebakan. Yang paling penting: kuesioner di luar pertanyaan pertama,
# logika filtering, dan layar hasil/rekomendasi TIDAK BISA direplikasi 1:1
# karena tidak pernah diamati — dan memang TIDAK dibangun di replika ini.

## Ringkasan
- File replika: index.html (layar sambutan, 8.821 byte),
  questions/sitting-time.html (pertanyaan pertama, 8.624 byte)
- Parse HTML: kedua file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di file yang
  benar ("Start questionnaire", "Sitting time", "Choose a value",
  "Show footer links", "We use cookies to improve your experience", "Deny all",
  "Accept all", "Customize", "Show details", "Vespera Group Vespera Group", "2H", "8H",
  "More info", "Go backward", "Go forward", "Welcome to the Vespera Group Vespera Group").
  Ke-41 nama kursi dari catatan observasi ada di kedua file (termasuk ".04",
  "Mynt upholstery four-star", "Mikado Armchair five-star", "AC 5 Work",
  "AC5 Studio", "Eames Plastic Armchair PACC", "Direction Pivotant").
- Pengecekan karangan: tidak ada pertanyaan 2+, tidak ada layar hasil/rekomendasi,
  tidak ada logika filtering di replika — satu-satunya kemunculan kata
  "height/breathability/padding/results" ada di komentar kode yang menyatakan
  bahwa hal-hal itu TIDAK diamati dan TIDAK dibangun.
- Yang paling merusak kemiripan: foto produk kursi asli diganti siluet SVG
  sederhana (tidak bisa disalin mentah — berhak cipta), dan sebagian besar
  perilaku kuesioner tidak terverifikasi sehingga sengaja dibuat tidak berfungsi
  di replika.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Semua halaman | Kanvas kursi | Foto produk kursi Vespera Group asli (mesh hitam, dsb.), puluhan kursi dengan ukuran/kedalaman berbeda | Siluet kursi SVG sederhana (satu bentuk generik yang sama untuk semua kursi), warna muted + satu merah, satu oranye, satu hijau | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti siluet dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | questions/sitting-time.html | Kuesioner (pertanyaan 2+, filtering, hasil) | Menurut Godly: slider untuk height, sitting time, breathability, dan padding, lalu hasil/rekomendasi — TAPI tidak satu pun dari itu diamati live | TIDAK DIBANGUN — replika berhenti di pertanyaan pertama, sesuai spesifikasi | Observasi ulang situs asli: jalankan kuesioner sampai selesai, catat tiap pertanyaan verbatim + perilaku filtering + layar hasil, lalu bangun halaman-halaman itu. Jangan mengarang sebelum observasi ulang | Critical (sebagai pekerjaan yang belum dilakukan — bukan sebagai kesalahan replika) |
| 3 | questions/sitting-time.html | Kartu pertanyaan — slider | Slider "2H"–"8H"; nilai awal, langkah (step), dan pembacaan nilai saat digeser tidak tercatat | Slider draggable (range 2–8, step 1, nilai awal 2) — nilai awal dan step adalah ASUMSI, bukan hasil observasi | Observasi ulang: gerakkan slider, catat nilai awal, step, dan apakah ada pembacaan nilai; samakan | Medium |
| 4 | questions/sitting-time.html | Kartu pertanyaan — tombol | "Choose a value", "Go forward", "More info" ("i"), "Show footer links" — perilaku klik tidak diuji saat observasi | Keempatnya tidak berfungsi (no-op); hanya "Go backward" yang menaut ke layar sambutan | Observasi ulang: klik tiap tombol, catat apa yang terjadi (termasuk isi "More info" dan isi footer links), lalu bangun perilakunya | Medium |
| 5 | index.html | Layar sambutan — tautan kembali/home | Fase 0 mencatat ada "tautan kembali dan tautan home" — teks persis dan posisinya tidak tercatat | Dua tautan kecil "Back" (href "#") dan "Home" di kiri bawah — label dan posisi adalah PLACEHOLDER, bukan hasil observasi | Observasi ulang: catat teks persis dan posisi kedua tautan; ganti placeholder | Medium |
| 6 | index.html | Layar sambutan — heading | Fase 0 mencatat judul "Welcome to the Vespera Group Vespera Group"; Fase 1 tidak merincinya | Heading "Welcome to the Vespera Group Vespera Group" tampil di atas tombol, ukuran 20 px — ukuran/posisi adalah pendekatan | Observasi ulang: catat ukuran, berat, dan posisi persis heading sambutan | Low |
| 7 | index.html | Dialog cookie | Dialog di tengah: "We use cookies to improve your experience" + "Deny all" / "Accept all" / "Customize" / "Show details"; hanya "Deny all" yang diklik (menutup dialog) | Keempat tombol tampil; "Deny all" dan "Accept all" menutup dialog, "Customize" dan "Show details" tidak berfungsi | Observasi ulang: klik "Accept all", "Customize", "Show details", catat perilakunya; samakan. Warna/gaya dialog juga belum terverifikasi | Low |
| 8 | Semua halaman | Switch bahasa EN / DE / JP | Fase 0 mencatat switch EN / DE / JP "di bawah"; posisi persisnya tidak tercatat; bahasa aktif EN | Switch tampil di bawah tombol/area bawah, EN aktif (garis bawah); DE/JP tidak berfungsi | Observasi ulang: catat posisi persis switch dan apa yang terjadi saat DE/JP dipilih; samakan | Low |
| 9 | Semua halaman | Tautan kursi | Tiap kursi adalah link; tujuan (href) tiap link tidak tercatat | Semua kursi menaut ke "#" (tautan mati) | Observasi ulang: klik beberapa kursi, catat URL tujuannya; pasang href yang benar | Low |
| 10 | Semua halaman | Kanvas kursi — susunan | Susunan kursi berbeda antara first load dan tampilan pertanyaan; apakah kursi bergerak terus-menerus atau hanya tersusun ulang saat navigasi tidak terverifikasi | Dua susunan tetap (seed berbeda per halaman) + animasi drift naik-turun halus | Observasi ulang: amati apakah kursi bergerak terus-menerus di satu layar yang sama; samakan ritme gerakannya bila berbeda | Low |
| 11 | Semua halaman | Loading awal | Layar putih polos + beberapa titik kecil di tengah selama "beberapa detik", lalu kanvas muncul; kursi masih loading di tampilan pertama | Overlay putih + 3 titik beranimasi, hilang setelah 2,2 detik (durasi adalah pendekatan) | Observasi ulang dengan reload: ukur durasi loading dan jumlah/bentuk titiknya; samakan | Low |
| 12 | Semua halaman | Tipografi & warna | Sans-serif kecil polos; nama kursi abu sangat kecil; heading "Sitting time" lebih besar; kanvas abu pucat hampir putih; aksen merah pada handle slider dan label "CHOOSE A VALUE" | Font sistem (Helvetica/Arial + sans-serif); hex perkiraan yang sama dari spesifikasi | Tidak ada perbaikan — nama font tidak dipublikasikan dan hex adalah perkiraan visual; jangan klaim sebagai nilai stylesheet | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Loading awal: layar putih polos + beberapa titik kecil di tengah, lalu kanvas muncul.
- Header: "Vespera Group" kiri atas, "Vespera Group Vespera Group" tengah atas, "EN" kanan atas — sama di kedua layar.
- Kanvas: puluhan kursi ukuran berbeda pada kedalaman berbeda (besar di depan, kecil di kejauhan), warna muted hitam/abu/cokelat + satu merah, satu oranye, satu hijau; kursi adalah tautan dengan nama persis dari catatan observasi.
- Layar sambutan: satu tombol "Start questionnaire" di tengah bawah; klik menavigasi ke /en-en/questionnaire/chairs/questions/sitting-time (di replika: questions/sitting-time.html).
- Dialog cookie: teks dan keempat tombol verbatim; "Deny all" menutup dialog.
- Kartu pertanyaan: heading "Sitting time", tombol "More info" bertanda "i", panah "Go backward" dan "Go forward", tombol "Choose a value" (merah), slider berlabel "2H" sampai "8H" dengan handle merah.
- Tombol "Show footer links" di kanan bawah layar pertanyaan.
- Switch bahasa EN / DE / JP di bawah; bahasa aktif EN.
- Yang TIDAK ADA tetap tidak ada: tidak ada menu navigasi, tidak ada footer yang terlihat, tidak ada form, tidak ada pricing, tidak ada video/audio/peta/3D, tidak ada toggle gelap/terang, dan — yang paling penting — tidak ada pertanyaan 2+, tidak ada filtering, tidak ada layar hasil/rekomendasi yang dikarang.

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll/klik section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
14. Observasi ulang kuesioner penuh (item 2, 3, 4): jalankan kuesioner sampai selesai — pilih nilai, klik "Choose a value", catat pertanyaan 2+ verbatim, perilaku filtering, dan layar hasil/rekomendasi — lalu bangun halaman-halaman itu.
15. Observasi ulang untuk menutup item 5, 6, 7, 8, 9, 10, 11 (teks/posisi tautan kembali-home, heading sambutan, perilaku tombol cookie, posisi switch bahasa, href kursi, gerakan kursi, durasi loading).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada harga live, stok, atau feed di situs ini — katalog kursi statis, tidak ada snapshot yang perlu dicatat.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai siluet stand-in dan mencatatnya sebagai perbedaan (item 1).
- Perilaku kuesioner di luar pertanyaan pertama, filtering, dan layar hasil TIDAK direplikasi karena tidak pernah diamati — ini dicatat sebagai pekerjaan yang belum dilakukan (item 2), bukan disembunyikan dengan karangan.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan tidak dibangun sebagai asumsi.
