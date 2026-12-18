# LAPORAN PERBEDAAN — Replika vs Situs Asli: OrbitDesk Studio (orbitdeskstudio.example) — layar home/create app
# URL live: https://orbitdeskstudio.example
# Mobbin: https://orbitdeskstudio.example
# JENIS SITUS: SaaS / web app — layar home/create aplikasi web OrbitDesk Studio
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:23 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL dari capture layar, bukan nilai stylesheet
# OrbitDesk Studio. Tidak ada hex atau nama font yang dipublikasikan OrbitDesk Studio.
#
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 9 belum teramati).
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/mobbin/05-runway/OrbitDesk Studio/index.html) terhadap dokumen
# spesifikasi Fase 2 (replika-runway-spesifikasi.md) dan kedua berkas sumber (prompt.md
# Tole + mobbin-fase-0-batch1-2026-11-22.md), termasuk parse HTML dan pengecekan string
# verbatim otomatis (rendered text). Perbandingan berdampingan LIVE (replika vs situs
# asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan
# yang tercatat di bawah (item 13). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: OrbitDesk Studio/index.html (satu layar, 11 KB, self-contained)
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di
  index.html (banner promo lengkap "For a limited time, get 15% off when you upgrade to
  any paid plan with code GEN45. See terms" + "Upgrade"; rel kiri Tool/App/Chat/Workflow/
  Live/Assets; "What do you want to create?", "Describe your creation or search apps",
  "Video"/"Image"/"Audio"; "Collections", "Explore Gen-4.5" + sub-teks, ketiga kartu Apps;
  "Models" + keempat model termasuk badge "New" pada Gen-4.5 dan "Veo 3.1 / Video + Audio";
  "Recently used"; "Untitled session", "246 credits", "Get credits"; "Introducing Gen-4.5
  Image to Video", "Explore with new Apps and Presets below.", kelima pil; "1. crash zoom",
  "2. whip pan", "Motion Sketch", "Try it now").
- Cek negatif lolos: isi homepage marketing Tole ("Intelligent tools for scaling content
  and teams", "OrbitDesk Studio Creative", "OrbitDesk Studio Dev", "OrbitDesk Studio Robotics", "60m+", "Try free",
  "Praxis") muncul 0×; chrome Mobbin ("See similar", "Save") muncul 0×.
- Yang paling merusak kemiripan: gambar featured asli diganti stand-in SVG (foto berhak
  cipta tidak bisa disalin), dan banyak detail perilaku/keadaan (item rel aktif, tab
  terpilih, pil terpilih, isi "Recently used", perilaku klik) tidak tercatat di sumber
  sehingga replika menampilkannya statis.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Home/create | Gambar featured Motion Sketch | Foto/gambar AI asli: dua orang di samping robot pink besar di bawah langit biru, dengan anotasi "1. crash zoom" (kotak merah) dan "2. whip pan" (kotak hijau) | Stand-in SVG (langit biru gradien, robot pink, dua figur) dengan anotasi yang sama | Tidak ada perbaikan tanpa gambar asli berlisensi — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: pakai gambar asli berlisensi atau tangkapan layar observasi, dan catat tetap sebagai perbedaan | High |
| 2 | Home/create | Banner promo | Banner promo live (warna latar tidak tercatat di Fase 0) | Bar netral terang (#ececea, perkiraan visual) sebagai pendekatan | Observasi ulang capture dan catat warna latar banner persis (perkiraan visual yang lebih akurat); samakan | Medium |
| 3 | Home/create | Rel kiri | Item rel (Tool/App/Chat/Workflow/Live/Assets); satu item aktif dengan penanda visual; tiap item punya ikon | Label teks saja; tidak ada ikon; tidak ada penanda item aktif (item aktif tidak tercatat) | Observasi ulang: catat ikon tiap item dan item mana yang aktif + penandanya; tambahkan | Medium |
| 4 | Home/create | Recently used | Heading + item-item yang terpotong di bawah capture | Hanya heading; tidak ada item | Observasi ulang dengan scroll: catat isi "Recently used" (judul, tipe, tanggal) lalu bangun | Medium |
| 5 | Home/create | Collections | Kartu Apps dalam baris; kartu kedua di tepi kanan sebagian terpotong (ada kemungkinan kartu keempat / scroll horizontal) | Tiga kartu dalam baris dengan kartu ketiga terpotong di tepi kolom (overflow hidden) | Observasi ulang: tentukan apakah ada kartu keempat atau area scroll horizontal; samakan perilaku potong/scroll | Medium |
| 6 | Home/create | Prompt kreasi, tab, pil, kartu, model | Tab Video/Image/Audio, pil filter, kartu Apps, baris Models, tombol "Upgrade"/"Get credits"/"Try it now" — semuanya interaktif di app asli (tujuan/perilaku klik tidak teramati) | Semua ditampilkan statis (bukan tautan/tombol berfungsi) | Amati perilaku tiap kontrol di live app (tab terpilih, pil terpilih, tujuan klik); replikasi interaksinya bila terverifikasi | Medium |
| 7 | Home/create | Prompt kreasi | Tab terpilih di antara Video/Image/Audio tidak tercatat | "Video" ditampilkan sebagai tab terpilih (gaya gelap) — ASUMSI, bukan observasi | Observasi ulang dan samakan tab terpilih; hapus asumsi bila salah | Medium |
| 8 | Home/create | Pil filter | Pil terpilih di antara Motion Sketch/Character Swap/Camera/Movement/Action tidak tercatat | "Motion Sketch" ditampilkan sebagai pil terpilih (gaya gelap) — ASUMSI, bukan observasi | Observasi ulang dan samakan pil terpilih; hapus asumsi bila salah | Medium |
| 9 | Semua | Warna & tipografi | Palet dan font situs asli | Semua hex adalah perkiraan visual dari capture (#f5f5f4, #2563eb, dst.); font memakai sistem sans-serif sebagai pengganti netral (nama font tidak dipublikasikan OrbitDesk Studio) | Tidak ada perbaikan tanpa sumber tepercaya — nilai perkiraan visual memang batasnya; jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 10 | Home/create | Seluruh layar | Nilai dinamis live (kredit, promo, daftar model) | "246 credits", "15% off" + kode "GEN45" ditampilkan sebagai snapshot observasi 22 Nov 2026 | Nilai ini memang snapshot — bukan bug. Bila replika dihubungkan ke data live, ganti dengan nilai live dan catat tanggalnya | Low |
| 11 | Home/create | Responsif | Layout tablet/mobile live | Replika dibangun untuk desktop 1440×900; tidak ada layout tablet/mobile (tidak diobservasi) | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; jangan ditebak | Medium |
| 12 | Home/create | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah app punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 13 | Home/create | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Banner promo: teks lengkap verbatim + "See terms" + tombol "Upgrade".
- Rel kiri: keenam label dalam urutan persis (Tool, App, Chat, Workflow, Live, Assets).
- Prompt kreasi: "What do you want to create?", placeholder "Describe your creation or search apps", tab Video/Image/Audio.
- Collections: "Explore Gen-4.5" + "Try our new collection of Gen-4.5 Image to Video Apps." + ketiga kartu Apps dengan judul dan sub-teks verbatim.
- Models: keempat model dengan tipe media verbatim ("Video", "Image", "Video + Audio", "Image") + badge "New" pada Gen-4.5.
- Recently used: heading ditampilkan; isi tidak dikarang.
- Bar sesi: "Untitled session", "246 credits", tombol biru "Get credits".
- Panel featured: "Introducing Gen-4.5 Image to Video", "Explore with new Apps and Presets below.", kelima pil dalam urutan persis.
- Gambar featured: anotasi "1. crash zoom" (kotak merah) dan "2. whip pan" (kotak hijau), judul "Motion Sketch", tombol biru "Try it now".
- Tema terang (abu terang/putih, CTA biru); tidak ada footer, form, checkout, popup, banner cookie, atau pemutar video/audio di layar ini.
- Yang TIDAK ADA tetap tidak ada: homepage marketing Tole (hero gelap, tiga platform, berita, pricing strip, showreel, kalkulator kredit) SENGAJA tidak dibangun — itu halaman berbeda, bukan layar yang di-capture. Perbaikan audit format lama Tole (tambah showreel, pricing strip, CTA per-kartu) SENGAJA tidak diterapkan — aturan Moy: tiru layar apa adanya, jangan tambah/ubah.
- Chrome Mobbin (Save/Copy, "See similar", rail layar serupa) tidak dibangun.

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 11, 12 (warna banner, ikon + item aktif rel, isi Recently used, kartu Collections keempat/scroll, perilaku kontrol, tab/pil terpilih, layout tablet/mobile, loader).

## Batasan yang jujur
- Isi di balik login/paywall: seluruh app OrbitDesk Studio di balik akun — selain capture ini, isi tidak teramati dan tidak dibangun; hanya layar home/create ini yang direplikasi.
- Data live: "246 credits", promo "15% off" + kode "GEN45" adalah snapshot observasi 22 Nov 2026, bukan nilai live.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in SVG dan mencatatnya sebagai perbedaan (item 1).
- Hex adalah perkiraan visual dari capture, bukan nilai stylesheet; nama font tidak dipublikasikan OrbitDesk Studio — dicatat sebagai perbedaan (item 9), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 11), bukan ditebak.
- KONFLIK SUMBER: catatan Tole mendeskripsikan homepage marketing OrbitDesk Studio (halaman berbeda); spesifikasi dan build ini mengikuti Fase 0 (layar app home/create). Isi homepage Tole tidak dibangun di sini — apakah homepage itu juga perlu direplika sebagai layar terpisah adalah keputusan level proyek, di luar tugas layar ini.
