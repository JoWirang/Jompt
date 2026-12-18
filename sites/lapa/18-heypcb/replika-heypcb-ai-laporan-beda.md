# LAPORAN PERBEDAAN — Replika vs Situs Asli: MetricFlow Two
# URL: https://metricflowtwo.example
# JENIS SITUS: SaaS/dashboard (AI PCB designer), dengan Store (elemen e-commerce)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live batch 17 (7 gerakan terverifikasi, 6 belum teramati) — carousel hero terbukti maju otomatis, section pipeline ter-pinned, kartu Circuit World mengipas; klaim 'tidak ada animasi bergerak' dan 'rotasi carousel tidak terverifikasi' dibantah.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/lapa/18-metricflowtwo/metricflowtwo-ai/) terhadap dokumen spesifikasi
# Fase 2 (replika-metricflowtwo-ai-spesifikasi.md) dan berkas observasi
# (lapa-research-2-2026-11-22.md section "## 8. MetricFlow Two" dan
# lapa-fase-0-batch2-2026-11-22.md section "## 8. MetricFlow Two"), termasuk parse HTML dan
# pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs situs
# asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan
# yang tercatat di bawah (item 13). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 16.602 byte), pricing.html (13.257 byte),
  circuit-world.html (10.647 byte)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Build something real.", "FIG. 01 · TWIN-ENGINE JET", "$60 /mo", "RECOMMENDED",
  "HARDWARE CHALLENGE $2,000", "CLOSES NOV 30", "Describe your board",
  "Start building →", "Import a project — BoardCAD · Layora · Hawk · QuickEDA",
  "GET STARTED FOR FREE", banner challenge lengkap, keempat harga "$20 /mo",
  "$60 /mo", "$200 /mo", "$500 /mo", kedua penawaran free dev board,
  "Build the future.", "Your name on MetricFlow Two", "metricflowtwo.example",
  "Lowercase letters, numbers and hyphens.", "Schematic to fab files, in a
  workspace you keep.", dan seluruh isi paket pricing).
- Yang paling merusak kemiripan: figure hero asli tidak render di capture sehingga
  replika memakai placeholder (bukan gambar asli), dan isi halaman Circuit World
  tidak teramati sama sekali sehingga halamannya hanya shell.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero — figure | Area board/jet antara subcopy dan caption "FIG. 01 · TWIN-ENGINE JET" — gambar asli (isi tidak terverifikasi karena tidak render di capture) | Placeholder figure: garis SVG jet + board PCB di atas latar putih, dengan caption "FIG. 01 · TWIN-ENGINE JET" | Observasi ulang situs asli sampai figure render, catat isinya (board/jet seperti apa, framing, warna), lalu ganti placeholder dengan pengganti paling mirip | High |
| 2 | Circuit World | Seluruh halaman | Halaman komunitas Circuit World (isi tidak teramati di pass ini) | Hanya shell: header + judul halaman "Circuit World" + footer, tanpa isi body | Observasi ulang halaman Circuit World dan bangun isi aslinya (feed/kartu/komponen) dari catatan verbatim | High |
| 3 | Pricing | Seluruh halaman | Halaman Pricing live (apakah identik dengan section pricing homepage tidak terverifikasi) | Section pricing homepage direplikasi utuh (heading "Build your hardware today." + 4 kartu + "Need more for your team?" / "Enterprise") | Observasi ulang halaman Pricing live; samakan heading/urutan/elemen tambahan bila berbeda dari section homepage | High |
| 4 | Homepage | Hero — headline | Headline tampil TERDISTORSI (glyph acak) saat capture Fase 0; teks DOM "Build something real." | Headline tampil normal sebagai teks DOM "Build something real." (dengan "real." miring serif) | Cek ulang di situs asli: apakah distorsi itu animasi scramble transien (yang akhirnya jadi teks normal) atau glitch render; bila scramble, bangun animasi yang berakhir di teks normal — JANGAN membekukan glyph acak | Medium |
| 5 | Homepage | Hero — carousel | 6 dots (pertama terisi hitam); rotasi dan isi figure 02–06 tidak terverifikasi | 6 dots statis, dot pertama terisi hitam; tidak ada rotasi, tidak ada handler klik | Observasi ulang: apakah carousel berotasi otomatis / dots bisa diklik / apa isi figure 02–06; bangun model interaksi yang teramati | Medium |
| 6 | Homepage | Header/footer — tautan | Dashboard, Store, Editor, Multiplayer, Comment, Blog, Contact, Privacy, Terms, Enterprise, dan banner challenge adalah tautan (tujuan/slug tidak tercatat) | Semua tautan itu memakai href="#" (tautan mati) | Verifikasi slug/URL tiap tautan dari situs asli dan pasang href yang benar; Dashboard/Editor di balik login — jangan membangun isinya | Medium |
| 7 | Homepage | Footer — layout | Kolom "Site", tagline "Schematic to fab files, in a workspace you keep.", kolom "Legal" — posisi persis tiap elemen tidak dicatat | Footer: brand + tagline di kiri, kolom "Site" di tengah, kolom "Legal" di kanan | Observasi ulang posisi persis elemen footer dan samakan | Low |
| 8 | Semua halaman | Tipografi | Headline serif bold + "real." italic; body/nav sans-serif (Gallery: neutral grotesque sans); label kecil uppercase mono-style | Headline: Georgia/Times serif (pendekatan — nama serif asli tidak dipublikasikan); body: stack sistem (neutral grotesque sans bila tersedia, kalau tidak Helvetica/Arial) | Bila nama serif headline teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 9 | Semua halaman | Warna | Hex adalah perkiraan visual dari screenshot | Replika memakai hex perkiraan yang sama dari spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 10 | Homepage | Prompt card / klaim — alur | Klik "Start building →", "+ Blank board", "Folder", ".zip or single file", dan "Claim" mengarah ke Editor/akun (di balik login); langkah lanjutan tidak terverifikasi | Tombol-tombol itu tidak menavigasi ke mana pun; tombol "Claim" disabled saat textbox kosong dan aktif saat ada isi (sesuai state teramati) | Verifikasi alur lanjutan dari luar login bila memungkinkan; tanpa akses login, alur tidak bisa direplikasi penuh — catat sebagai batasan | Low |
| 11 | Homepage | Pemilih bahasa | Opsi: English, 日本語, 简体中文 · Beta, ไทย · Beta, Español · Beta, Русский · Beta | Dropdown menampilkan keenam opsi persis; memilih opsi tidak mengganti bahasa (terjemahan tidak dibangun) | Verifikasi perilaku pemilih bahasa di situs asli; bila terjemahan memang tersedia, itu pekerjaan terpisah — jangan membangun terjemahan penuh di pass ini | Low |
| 12 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: kartu pricing menumpuk, headline mengecil, badge jadi statis) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: "Dashboard", "Circuit World" kiri; logo kotak hitam + "MetricFlow Two" tengah;
  "Store", "Pricing", ikon globe + "English" kanan; pemilih bahasa berisi keenam
  opsi verbatim.
- Hero: badge merah miring "HARDWARE CHALLENGE $2,000" / "CLOSES NOV 30";
  headline "Build something real." dengan "real." miring serif; subcopy "From idea
  to hardware. Schematic, board, case and firmware, all in one place."; caption
  "FIG. 01 · TWIN-ENGINE JET"; 6 dots dengan dot pertama terisi hitam.
- Prompt card: textbox "Describe your board", "+ Blank board" kiri, pill hitam
  "Start building →" kanan, "Import a project — BoardCAD · Layora · Hawk · QuickEDA"
  dengan tombol "Folder" dan ".zip or single file"; di bawah kartu
  "GET STARTED FOR FREE".
- Challenge banner: teks lengkap "Join the MetricFlow Two Hardware Challenge: $2,000 in
  prizes, entries close November 30, 2026 · 11:59 PM PT."
- Pricing: heading "Build your hardware today.", subcopy "Pick a plan, switch
  anytime, cancel whenever.", keempat kartu dengan harga "$20 /mo", "$60 /mo",
  "$200 /mo", "$500 /mo", semua "Billed monthly", label "RECOMMENDED" di Pro,
  seluruh isi paket verbatim, kedua penawaran free dev board verbatim
  ("A free Ember dev board, shipped to you — Until Nov 30, 2026." dan
  "Choose a free Ember, Obelisk, or Cinder dev board, shipped to you —
  Until Nov 30, 2026."), tombol "Get Starter" / "Get Pro" / "Get Max" /
  "Get Ultra", dan "Need more for your team?" — "Enterprise".
- "Build the future." — "The boards you design here leave the screen. They fly,
  drive, and launch."
- Klaim username: "Your name on MetricFlow Two", "metricflowtwo.example" + textbox
  ("Lowercase letters, numbers and hyphens.") + tombol "Claim" yang disabled
  saat kosong.
- Footer: kolom "Site" (Editor, Circuit World, Pricing, Multiplayer, Comment,
  Blog, Contact), tagline "Schematic to fab files, in a workspace you keep.",
  kolom "Legal" (Privacy, Terms).
- Yang TIDAK ADA tetap tidak ada: tidak ada loader, form kontak, kotak pencarian,
  newsletter, popup, banner cookie, tombol login/register di header, baris
  copyright, alamat/telepon/sosial di footer, pagination, video player, audio,
  peta, atau toggle gelap/terang.

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser,
    scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum
    menyatakan replika final.
14. Observasi ulang untuk menutup item 1, 2, 3, 4, 5 (figure hero, isi Circuit World,
    halaman Pricing live, sifat distorsi headline, rotasi carousel) dan item 12
    (layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall (Dashboard/Editor, Login, Register, klaim username
  lanjutan) tidak bisa direplikasi penuh — hanya tampilan luarnya yang dibangun.
- Halaman Store dan Blog namanya terverifikasi tapi isinya tidak teramati — TIDAK
  dibangun di pass ini.
- Data live (harga, penawaran dev board "Until Nov 30, 2026") adalah snapshot saat
  observasi 22 Nov 2026, bukan live.
- Figure hero berhak cipta / tidak render di capture — replika memakai placeholder
  dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan
  dicatat sebagai perbedaan (item 12), bukan ditebak.
- Terjemahan multi-bahasa TIDAK dibangun — homepage replika tetap Bahasa Inggris,
  pemilih bahasa hanya menampilkan opsi.
