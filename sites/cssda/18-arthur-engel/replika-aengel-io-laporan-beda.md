# LAPORAN PERBEDAAN — Replika vs Situs Asli: Mateo Cruz Group (mateocruzgroup.example)
# URL: https://mateocruzgroup.example (versi lite: https://mateocruzgroup.example)
# JENIS SITUS: Portfolio (design engineer, Mateo Cruz Group)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (3 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live the test browser (inspeksi-animasi-fase2-chrome-queue-a-2026-11-23.md §5) — 7 gerakan terverifikasi di pengalaman penuh WebGL, 4 klaim lama lite TIDAK terverifikasi di observasi (klaim "scroll tidak memajukan visual" dibantah untuk pengalaman penuh), 5 belum teramati; replika (lite) tidak diubah.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/cssda/18-mateo-cruz/mateo-cruz/) terhadap dokumen
# spesifikasi Fase 2 (replika-mateo-cruz-spesifikasi.md) dan berkas observasi
# (cssda-research-2-2026-11-22.md §8 dan cssda-fase-0-batch2-2026-11-22.md §18),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan
# berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK
# dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 13).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi,
# bukan tebakan.
#
# BATASAN PALING BESAR, DICATAT DI DEPAN: yang direplikasi adalah VERSI LITE
# (/lite). Versi WebGL penuh (pengalaman imersif WebGPU dengan navigasi
# scroll-driven) TIDAK DIAMATI di sesi observasi dan TIDAK dibangun. Scene 3D
# jungle/arch dari Design Gallery capture tidak pernah tampil live — hero tetap grid
# hitam. Replika ini mereplikasi apa yang teramati di lite, bukan versi penuh.

## Ringkasan
- File replika: index.html (homepage lite, ~10 KB), about.html (penanda, ~1 KB)
- Parse HTML: kedua file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: ke-17 string kunci terkonfirmasi ada di index.html
  ("Mateo Cruz Group", "DESIGN ENGINEER", "000 — PORTFOLIO", "MADE IN EARTH", "mateocruzgroup.example",
  "FETCHING ASSETS", ".GLB / PLANTS", "ARCH // VARIANT 01", "VERITY.AI",
  "MESHMART", "N3T.ONE", "VERDANT", "SOLARI", "FLOW OF WORTH", intro
  "I render the noise into something you can feel. Crafting interactive worlds
  where design, code and motion breathe as one.", "Turning complex ideas into
  living, breathing digital worlds.", "View Full Experience"). Keenam baris proyek
  lengkap ("VERITY.AI — VERITY.AI — WEBGL — 2026" dst) terkonfirmasi ada dalam
  teks render halaman.
- Yang paling merusak kemiripan: (1) versi WebGL penuh tidak direplikasi sama
  sekali — di luar jangkauan observasi; (2) kartu preview memakai stand-in
  SVG/gradien, bukan foto/gambar asli (berhak cipta); (3) isi About, LAB, Contact,
  dan Legal notice tidak tercatat sehingga hanya berupa penanda.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Semua halaman | Versi WebGL penuh | Pengalaman imersif WebGPU dengan navigasi scroll-driven; Design Gallery capture menunjukkan reruntuhan jungle gelap dengan arch batu dan kristal/bunga biru bercahaya | Tidak dibangun — replika hanya versi lite (/lite); tidak ada scene 3D sama sekali | Observasi langsung versi penuh di browser yang mampu WebGPU, catat scene per tahap scroll, lalu bangun sebagai halaman terpisah; jangan mengarang scene dari capture saja | Critical |
| 2 | Homepage lite | Hero — kartu preview | Kartu 1: foto daun pisang hitam-putih (".GLB / PLANTS"); kartu 2: gambar arch wireframe pucat ("ARCH // VARIANT 01") | Kedua kartu memakai stand-in SVG (garis daun abstrak dan garis arch) di atas latar gelap | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli — foto/gambar berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan gambar pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 3 | About (/about) | Seluruh halaman | Halaman terverifikasi ada; isinya tidak tercatat dalam observasi | Hanya penanda: judul "About" + "[About page contents not recorded in observation — not invented.]" | Observasi ulang /about dan salin seluruh isinya verbatim, lalu bangun halaman lengkap | High |
| 4 | Homepage lite | LAB | Section "LAB" tercatat ada di homepage lite; isinya tidak tercatat | Hanya judul "LAB" + penanda "[LAB contents not recorded…]" | Observasi ulang section LAB di /lite dan catat isinya, lalu bangun | High |
| 5 | Homepage lite | Footer kontak | Footer mencantumkan halaman Contact dan Legal notice; isi footer (email, telepon, alamat, sosial, copyright) tidak tercatat | Hanya tautan bernama "About", "Contact", "Legal notice" (dua terakhir href "#", tujuan tidak dibangun) | Observasi ulang footer /lite: salin semua teks/tautan verbatim dan verifikasi URL Contact dan Legal notice, lalu bangun | High |
| 6 | Homepage lite | Proyek — tautan "Visit" | Tiap proyek menaut keluar ke situs eksternal lewat tautan "Visit" | Tautan "Visit" ada per baris, tapi href "#" (placeholder) — URL tujuan tidak diverifikasi | Verifikasi URL tujuan tiap proyek dari situs asli, lalu isi href yang benar; jangan mengarang URL | Medium |
| 7 | Homepage lite | Hero — "View Full Experience" | Tombol/tautan "View Full Experience" mengarah ke pengalaman penuh (non-lite); posisi pastinya di halaman tidak tercatat | Tombol ada di kanan bawah hero (posisi perkiraan), href "#" — tujuan penuh tidak dibangun | Verifikasi posisi tombol di halaman asli dan URL tujuan pengalaman penuh, lalu samakan | Medium |
| 8 | Homepage lite | Hero — perilaku scroll | Hero pinned, scene WebGPU scroll-driven — tapi scrolling tidak memajukan visual melewati hero di sesi ini; "FETCHING ASSETS" dan counter "0" tetap di layar | Hero dibuat pinned via CSS position: sticky; "FETCHING ASSETS" dan counter "0" statis | Verifikasi di browser normal apakah scroll seharusnya memajukan scene melewati hero; bila ya, bangun transisi scroll-driven sesuai observasi ulang | Medium |
| 9 | Homepage lite | Proyek — intro & baris section | Teks intro ("I render the noise…") dan baris section ("Turning complex ideas…") tercatat sebagai teks halaman; posisi pastinya dalam urutan section tidak tercatat | Keduanya ditempatkan di atas daftar proyek | Verifikasi posisi pasti kedua teks itu di halaman asli; pindahkan bila berbeda | Low |
| 10 | Homepage lite | Hero — posisi elemen | Strip barcode "mateocruzgroup.example", titik status merah, dan counter "0" tercatat keberadaannya; koordinat pastinya tidak tercatat | Ditempatkan: barcode kiri bawah di atas "MADE IN EARTH", titik merah di samping "000 — PORTFOLIO", counter kanan bawah | Verifikasi posisi pasti tiap elemen dan samakan | Low |
| 11 | Semua halaman | Tipografi | Grotesque sans besar/berat/condensed ("Mateo Cruz Group", "DESIGN ENGINEER"); mono-style kecil uppercase untuk label; serif untuk judul proyek; tidak ada nama font yang dipublikasikan | Font sistem (condensed sans/Oswald/Archivo Narrow + ui-monospace + serif) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 12 | Semua halaman | Warna | Hex adalah perkiraan visual dari observasi (hitam, grid gelap samar, putih, satu titik merah kecil) | Replika memakai hex perkiraan yang sama dari spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Hero pinned full-screen: latar hitam dengan grid gelap samar, "Mateo Cruz Group" raksasa + "DESIGN ENGINEER" di bawahnya, "000 — PORTFOLIO" kiri atas, strip barcode "mateocruzgroup.example", "MADE IN EARTH" kiri bawah, counter besar "0" kanan bawah, baris "FETCHING ASSETS" di bawah judul, titik status merah kecil.
- Dua kartu preview kecil kanan bawah dengan label verbatim ".GLB / PLANTS" dan "ARCH // VARIANT 01" (gambarnya stand-in — lihat item 2).
- Daftar indeks 6 proyek dengan teks verbatim lengkap dan urutan yang benar (VERITY.AI 2026, MESHMART 2026, N3T.ONE 2024, VERDANT 2024, SOLARI 2023, FLOW OF WORTH 2026), masing-masing "— WEBGL —" dan tautan "Visit".
- Intro dan baris section verbatim: "I render the noise into something you can feel. Crafting interactive worlds where design, code and motion breathe as one." dan "Turning complex ideas into living, breathing digital worlds."
- Tombol "View Full Experience" ada (tujuan penuh tidak dibangun — lihat item 1 dan 7).
- Model interaksi tidak diubah: hero tetap pinned (bukan halaman statis biasa); daftar proyek tampil sekaligus (bukan accordion); tidak ada carousel, filter, atau pagination yang ditambahkan.
- Yang TIDAK ADA tetap tidak ada: tidak ada video, audio, peta, atau 3D di lite; tidak ada pemilih bahasa atau toggle tema; tidak ada login/paywall; tidak ada form, popup, banner cookie, newsletter, menu navigasi tambahan, atau harga jual.
- Halaman About ada sebagai halaman terpisah (isinya penanda — lihat item 3).

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
14. Observasi ulang untuk menutup item 1, 3, 4, 5, 6, 7, 8, 9, 10 (versi WebGL penuh, isi About/LAB/footer, URL "Visit", posisi dan tujuan "View Full Experience", perilaku scroll hero, posisi intro/baris section dan elemen hero).
15. Observasi ulang versi mobile "lite version" — tidak diuji di sesi ini.

## Batasan yang jujur
- Versi WebGL penuh tidak diamati dan tidak direplikasi — replika ini hanya versi lite (/lite). Scene 3D jungle/arch dari Design Gallery capture tidak pernah tampil live; hero memakai grid gelap + kartu preview stand-in.
- Isi di balik login/paywall: tidak ada di versi lite — tidak berlaku.
- Data live: tidak ada data live yang tercatat di versi lite; counter "0" dan baris "FETCHING ASSETS" direplikasi apa adanya seperti teramati (tetap di layar), bukan sebagai animasi yang dikarang.
- Foto/gambar berhak cipta (foto daun pisang, gambar arch wireframe) tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 2).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai sisa pekerjaan (item 15), bukan ditebak.
