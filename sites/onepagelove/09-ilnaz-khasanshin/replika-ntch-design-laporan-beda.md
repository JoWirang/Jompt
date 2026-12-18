# LAPORAN PERBEDAAN — Replika vs Situs Asli: Sora Takahashi Craft (soratakahashicraft.example)
# URL: https://soratakahashicraft.example
# JENIS SITUS: Portofolio (TV retro interaktif full-screen, canvas spasial yang bisa di-drag)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (4 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov: §8A direvisi dari observasi live 23 Nov 2026 (batch 31) — 8 gerakan terverifikasi, 11 belum teramati/tidak terverifikasi; klaim layar hitam/klik-untuk-TV dibantah live (hero langsung usable), wheel scroll tidak mengubah tampilan, shortcut R belum teramati.
# Catatan: hex adalah perkiraan visual. Research menegaskan tidak ada hex yang terlihat di situs.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/onepagelove/09-sora-takahashi-craft/ntch-design/) terhadap
# dokumen spesifikasi Fase 2 (replika-ntch-design-spesifikasi.md) dan berkas observasi
# (design-prompts/onepagelove-research-2026-11-22.md bagian 9 dan
# onepagelove-fase-0-batch1-2026-11-22.md bagian 09), termasuk parse HTML dan
# pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs situs
# asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan
# yang tercatat di bawah (item 12). Semua perbedaan di bawah ini adalah hasil pemeriksaan
# terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 15.687 byte), work/nordline-groceries.html (1.252 byte)
- Parse HTML: kedua file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("HELLO MY NAME IS Sora Takahashi Craft AND I'M A SENIOR PRODUCT DESIGNER", "OPEN TO WORK",
  "hello@soratakahashicraft.example", "MENU", "Request access", "Single-key shortcuts On",
  "Help keys & gestures"). Catatan: headline hero di HTML terpisah oleh elemen span
  pada kata "Sora Takahashi Craft" (untuk warna kuning) — isi teksnya verbatim, hanya markup-nya
  yang membungkus satu kata.
- Yang paling merusak kemiripan: isi daftar proyek (~45 proyek) tidak terlihat di
  viewport saat observasi, jadi kartu proyek di replika hanya berisi nama + penanda;
  dan kartun anjing monokrom asli (art oleh @soratakahashicraft) diganti stand-in SVG.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Daftar proyek (canvas) | Sekitar 45 proyek dengan deskripsi/gambar/tanggal/urusan masing-masing | Hanya 17 kartu (nama proyek yang tercatat di research + Fase 0) dengan penanda "[Content not recorded in observation]"; deskripsi, gambar, tanggal, urutan tidak ada | Observasi ulang dengan drag canvas sampai seluruh daftar proyek terlihat; catat tiap proyek (nama, deskripsi, gambar, kategori, tanggal) verbatim, lalu isi kartu | High |
| 2 | Homepage | TV hero | Kartun monokrom karakter anjing di komputer, art oleh @soratakahashicraft | Stand-in SVG sederhana (monitor + kepala anjing + keyboard) — bukan karya aslinya | Tidak ada perbaikan yang menghilangkan perbedaan ini tanpa karya asli — art berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan ilustrasi pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 3 | Homepage | TV — panel MENU & kontrol channel | Panel "MENU" dan kontrol channel ada; isi panel dan label persis kontrol tidak terekam | Panel "MENU" hanya label; kontrol channel dibuat sebagai tombol "CH ▲ / CH ▼" + indikator "CH 01" — indikator nomor channel adalah pendekatan, bukan hasil observasi | Observasi ulang: buka panel MENU, catat isinya verbatim; catat label dan perilaku kontrol channel persisnya; ganti pendekatan dengan yang teramati | High |
| 4 | Homepage | Case study /work/… | Halaman case study individual (mis. /work/nordline-groceries) dengan isi lengkap | Hanya 1 halaman case study (nordline-groceries) berisi penanda "[Content of this case study was not recorded…]"; halaman /work/… lainnya tidak dibangun | Observasi ulang tiap halaman /work/… (Nordline, Pocketwire Wallet, Pocketwire Gifts, Paygate One, Coinwire Daily, Kitsune AI, MapTwo, B2B) dan bangun dari catatan verbatim | High |
| 5 | Homepage | Filter & sort proyek | Filter "All / Design / Motion / 3D / Code / AI", sorting "Newest / Oldest / A–Z / Z–A" | Tombol filter hanya mengubah state aktif (kategori tiap proyek tidak terekam, jadi filter tidak bisa diverifikasi); sorting A–Z/Z–A mengurutkan berdasarkan nama yang tercatat; Newest/Oldest hanya state aktif (tanggal tidak terekam) | Observasi ulang: catat kategori tiap proyek dan tanggalnya, lalu buat filter/sort bekerja sesuai perilaku asli | Medium |
| 6 | Homepage | Shortcut keyboard | Single-key shortcuts on by default; shortcut spesifik per tombol tidak terekam | Arrow keys menggeser canvas (pendekatan); tombol shortcut lain tidak diimplementasikan | Observasi ulang daftar shortcut (via "Help keys & gestures") dan implementasikan persis yang teramati | Medium |
| 7 | Homepage | Konflik bentuk situs (Fase 0 vs research) | Research: TV retro interaktif, bukan halaman scroll. Fase 0: halaman panjang dengan hero "hi, I'm Sora Takahashi Craft — a senior product designer", Selected projects, "What I do", Experience, Contact (hello@soratakahashicraft.example) | Replika mengikuti research (TV retro + canvas drag); section Fase 0 ("What I do", Experience, hero "hi, I'm Sora Takahashi Craft…") tidak dibangun; email yang dipakai "hello@soratakahashicraft.example" (research), bukan "hello@soratakahashicraft.example" (Fase 0) | Cek ulang di situs asli: apakah section Fase 0 ada di suatu tempat di canvas/halaman, atau catatan Fase 0 salah membaca struktur; tentukan email kontak mana yang tampil dan di mana | Medium |
| 8 | Homepage | Tautan sosial | LinkedIn, Instagram, Dribbble, Behance, Telegram, Product Hunt, GitHub, CodePen, X, Threads, YouTube (research) — URL tidak tertangkap | Nama-nama sosial tampil sebagai tautan href="#" (tautan mati/placeholder) | Observasi ulang dan catat URL tiap tautan sosial; ganti "#" dengan URL asli. (Fase 0 juga mencatat a résumé site — perlu dicek apakah ada.) | Medium |
| 9 | Homepage | Warna | Hitam + kuning terang + hijau "OPEN TO WORK" + kartu ungu; tidak ada hex yang terlihat di situs | Replika memakai hex perkiraan: kuning ~#F5E617, hijau ~#2EE66B, ungu kartu ~#5B3DF0 | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet. Bila nilai warna teridentifikasi dari sumber tepercaya, ganti | Low |
| 10 | Homepage | Tipografi | a rounded geometric sans sans | Font stack "a rounded geometric sans", "Avenir Next", "Helvetica Neue", Arial — fallback sistem bila a rounded geometric sans tidak terpasang | Bila a rounded geometric sans tersedia berlisensi, pakai; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 11 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika tidak punya layout tablet/mobile khusus — canvas dan TV berukuran tetap (pendekatan desktop) | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi | Medium |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Layar hitam awal: situs tampil hitam polos; TV baru muncul setelah klik halaman — replika sama (klik #black-screen memunculkan #stage).
- TV retro: scan lines, vignette, chromatic aberration di tepi — replika memakai CSS scan lines + radial vignette + text-shadow merah/biru.
- Teks hero verbatim: "HELLO MY NAME IS Sora Takahashi Craft AND I'M A SENIOR PRODUCT DESIGNER" dengan "Sora Takahashi Craft" kuning; kredit "ART BY @soratakahashicraft".
- Panel "MENU", kontrol channel, label "OPEN TO WORK" (stiker diamond hijau) — ada di replika.
- Model interaksi: canvas proyek BISA DI-DRAG (pointer drag + arrow keys), BUKAN scroll — halaman tidak bisa di-scroll (overflow hidden). Filter/sort dan label "Single-key shortcuts On / Help keys & gestures" tampil.
- Proyek terkunci: "Yeet" dan "Vault" tampil dengan "Request access" — hanya tampilan luar, tanpa isi.
- Kontak: "hello@soratakahashicraft.example" tampil verbatim.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, popup, banner cookie, newsletter, login, keranjang, harga, pagination, video player, pengalih bahasa, atau toggle gelap/terang.

## Sisa pekerjaan verifikasi
12. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, drag canvas section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
13. Observasi ulang untuk menutup item 1, 3, 4, 5, 6, 7, 8 (isi daftar proyek, isi MENU + kontrol channel, isi case study, kategori/tanggal proyek, daftar shortcut, konflik Fase 0, URL sosial).

## Batasan yang jujur
- Isi di balik "Request access" (proyek terkunci/NDA): tidak bisa direplikasi — hanya tampilan luarnya.
- Data live: tidak ada yang tercatat — konten statis.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 2).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 11), bukan ditebak.
