# LAPORAN PERBEDAAN — Replika vs Situs Asli: Henrik Solberg Systems (henriksolbergsystems.example)
# URL: https://henriksolbergsystems.example
# JENIS SITUS: Portofolio (art director / designer — luxury branding)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (live fetch GAGAL — HTTP 429,
# NOT VERIFIED) | Fase 0: 22 Nov 2026, 21:20–21:34 WIB (browser, live) |
# Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL dari deskripsi kata-kata Fase 0
# ("hijau sage pucat, tipe hitam, aksen merah") — bukan nilai stylesheet dan
# bukan third-party reported. Tidak ada hex atau nama font yang dipublikasikan
# di mana pun.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file
# replika (~/workspace/replika-website-tole/lapa-ninja/25-m-rodzik/m-rodzik/)
# terhadap dokumen spesifikasi Fase 2 (replika-m-rodzik-spesifikasi.md) dan
# kedua berkas sumber (prompt.md Tole + lapa-fase-0-batch3-2026-11-22.md),
# termasuk parse HTML dan pengecekan string verbatim otomatis (rendered-text).
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di
# browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat
# di bawah (item 14). Semua perbedaan di bawah ini adalah hasil pemeriksaan
# terhadap spesifikasi, bukan tebakan.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov: §8A animasi diperbarui dari observasi live 23 Nov 2026 (batch 35) — 8 gerakan terdokumentasi, 5 belum teramati (preloader "&", hero fade-in, scroll-reveal gambar, header pinned, hover baris menu, panel menu "+", tanpa gerakan kontinu; klaim loader putih kosong TIDAK terverifikasi).

## Ringkasan
- File replika: index.html (homepage), clinic-les-cimes.html (halaman proyek
  lengkap), pelletier.html, sunmark.html, kerran.html, lorevia.html,
  alpbridge.html, valcour-constance.html (kerangka).
- Parse HTML: kedelapan file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi
  ada — overlay About lengkap (4 blok verbatim), ketujuh nama proyek berurutan,
  footer "hello@henriksolbergsystems.example" + "INSTAGRAM" / "LINKEDIN", heading
  "CLINIC LES CIMES", tag "Art direction / Brand identity / UI/UX / 2026",
  intro terpotong "…weaving togeth…", caption "FIG 1. Steinmal: … safe
  passae through difficult…" (typo "passae" dipertahankan), dan
  "NEXT / PELLETIER".
- Cek negatif lolos: "Henrik" 0×, "Lindau-am-See" 0×, "Work" 0×, "Contact" 0×,
  "Henrik Solberg Systems" (wordmark format lama) 0×, "passage through" (typo diperbaiki)
  0×, "weaving together" (truncation dilengkapi) 0× — build mengikuti Fase 0,
  bukan catatan/generation prompt lama Tole.
- Semua tautan internal antar-halaman resolve ke file yang ada.
- Yang paling merusak kemiripan: semua gambar adalah stand-in (isi/subjek foto
  asli tidak tercatat di sumber mana pun), dan 6 dari 7 halaman proyek hanya
  kerangka karena isinya tidak tercatat. Selain itu ada konflik sumber yang
  belum terselesaikan (Lindau-am-See vs Velden, intro "Henrik" vs copy overlay About,
  grayscale vs sage) — semuanya mengikuti Fase 0 dan dicatat di spesifikasi
  §12.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage, Clinic Les Cimes | Hero, gambar proyek, FIG 1 | Foto/gambar proyek asli berhak cipta (hero full-bleed, gambar tiap proyek, foto FIG 1 Steinmal) | Blok gradien stand-in bernuansa sage/abu + alt-text deskriptif; subjek foto asli TIDAK tercatat di sumber mana pun sehingga stand-in tidak mengklaim menyerupai subjeknya | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: observasi ulang live, catat subjek tiap foto, lalu pakai foto berlisensi/tangkapan observasi yang paling mirip | High |
| 2 | Pelletier, Sunmark, Kerran, Lorevia, Alpbridge, Valcour Constance | Halaman proyek | Halaman-halaman tersebut ada di situs asli dengan isi (judul, tag, intro, gambar, caption, NEXT) | Hanya kerangka: heading nama proyek huruf kapital + penanda "[Project page content not recorded…]"; Pelletier–Alpbridge punya tautan NEXT mengikuti urutan homepage, Valcour Constance tanpa NEXT | Observasi tiap halaman proyek live dan salin isinya verbatim (heading, tag, intro, caption, jumlah figure, NEXT), lalu bangun halaman yang masih kerangka | High |
| 3 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#DDE4D6 sage, #111111, #C8102E merah) adalah PERKIRAAN VISUAL dari deskripsi kata-kata Fase 0; nama font tidak ada — dipakai sans-serif sistem, berat normal | Tidak ada perbaikan tanpa sumber tepercaya — jangan klaim sebagai nilai stylesheet. Bila hex/font teridentifikasi dari sumber tepercaya, ganti | Medium |
| 4 | Homepage | Hero | Gambar hero full-bleed (subjek tidak tercatat) + nama/logo saja, tanpa subhead | Blok gradien stand-in setinggi 100vh tanpa teks | Observasi ulang hero live dan catat subjek foto + apakah ada teks/nama di atas gambar; ganti stand-in dengan gambar yang paling mirip | Medium |
| 5 | Homepage | Loader / intro | Halaman ter-render putih kosong beberapa detik sebelum hero muncul | Layar putih yang memudar ~2,2 detik setelah load (meniru perilaku teramati) | Amati durasi dan perilaku persisnya di live site (reload 2×, dari frame pertama); samakan durasi bila berbeda. Catatan: tidak dapat dibedakan dari catatan apakah ini loader yang dirancang atau sekadar gambar yang lambat dimuat | Low |
| 6 | Semua halaman | Header | Logo "M ." + tombol "ABOUT" (posisi persis tidak tercatat rinci) | Logo kiri-atas + ABOUT kanan-atas (pendekatan mengikuti pola minimal yang umum) | Observasi ulang dan catat posisi/jarak persis logo dan tombol; samakan bila berbeda | Low |
| 7 | Semua halaman | Overlay About | Overlay fullscreen berisi 4 blok teks verbatim; cara menutup + latar overlay TIDAK tercatat | Overlay fullscreen dengan 4 blok verbatim; latar sage sama dengan halaman (pendekatan); ditutup dengan tombol "ABOUT" yang sama (toggle) + Escape — TIDAK ada tombol CLOSE berteks (tidak tercatat) | Amati cara menutup overlay di live site (tombol CLOSE? klik di luar? tombol ABOUT lagi?) dan latar overlay; samakan bila berbeda | Medium |
| 8 | Homepage | Footer | Email "hello@henriksolbergsystems.example" + "INSTAGRAM" / "LINKEDIN" (URL tujuan tidak tercatat) | Email sebagai mailto + INSTAGRAM/LINKEDIN sebagai href="#" (placeholder) | Observasi ulang footer dan catat URL tujuan kedua tautan sosial; ganti placeholder | Medium |
| 9 | Clinic Les Cimes | Intro & caption | Intro terpotong ("…weaving togeth…") dan caption terpotong ("…through difficult…"); ada/tidaknya figure lain (FIG 2, dst.) TIDAK tercatat | Intro + caption FIG 1 direproduksi terpotong persis seperti tercatat; hanya FIG 1 yang dibangun | Observasi ulang halaman Clinic dan salin kelanjutan intro/caption + catat ada/tidaknya figure lain; lengkapi bila terverifikasi (JANGAN lengkapi dari tebakan) | Medium |
| 10 | Semua halaman | Responsif | Layout tablet/mobile live | Fallback responsif dasar (gambar full-width menumpuk satu kolom di layar sempit) — ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 11 | Semua halaman | Header saat scroll | Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat | Header fixed di replika (pendekatan) | Amati perilaku header saat scroll di live site; samakan bila berbeda | Low |
| 12 | Semua halaman | Judul halaman (title tag) | Title tag TIDAK tercatat di kedua sumber | Title "Henrik Solberg Systems" (homepage) / "<Proyek> — Henrik Solberg Systems" (halaman proyek) — pendekatan dari nama situs | Observasi ulang dan catat title tag persis tiap halaman; samakan bila berbeda | Low |
| 13 | Semua halaman | Aksen merah | Aksen merah teramati (tema terang, tipe hitam, aksen merah) — posisi pemakaian persisnya TIDAK tercatat | Aksen merah didefinisikan sebagai variabel CSS tapi TIDAK dipakai di elemen mana pun (tidak ada posisi pemakaian yang tercatat untuk ditiru) | Observasi ulang dan catat di mana saja aksen merah dipakai (tautan? hover? detail?); terapkan hanya di posisi terverifikasi | Low |
| 14 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Arsitektur multi-page: homepage + satu halaman per proyek (7 proyek),
  BUKAN satu halaman seperti rekomendasi format lama Tole.
- Header minimal: logo "M ." + tombol "ABOUT" saja — TANPA menu nav atas,
  TANPA tautan Work/About/Contact (klaim generation prompt lama Tole).
- Hero: gambar full-bleed, nama/logo saja, TANPA subhead, TANPA tombol CTA.
- Overlay About: keempat blok teks verbatim lengkap, termasuk
  "BASED IN VELDEN, NORTHMERE." (mengikuti Fase 0, bukan "Lindau-am-See" dari
  galeri) dan daftar selected clients lengkap.
- Daftar proyek homepage: 7 proyek berurutan (Clinic Les Cimes, Pelletier,
  Sunmark, Kerran, Lorevia, Alpbridge, Valcour Constance) — bukan 6
  seperti generation prompt lama Tole.
- Footer homepage: hanya "hello@henriksolbergsystems.example" + "INSTAGRAM" / "LINKEDIN",
  tanpa heading kolom, tanpa baris copyright yang tercatat.
- Clinic Les Cimes: heading "CLINIC LES CIMES", tag
  "Art direction / Brand identity / UI/UX / 2026", intro TERPOTONG persis
  ("…weaving togeth…" — tidak dilengkapi), caption FIG 1 verbatim dengan typo
  asli "passae" (tidak diperbaiki), tautan "NEXT / PELLETIER", TANPA footer
  terpisah.
- Palet mengikuti Fase 0: latar hijau sage pucat, tipe hitam, aksen merah —
  BUKAN grayscale dari catatan Tole.
- Kutipan galeri "My name is Henrik, I live and work in Lindau-am-See…" TIDAK
  dibangun (tidak teramati live di Fase 0) — dicatat di spesifikasi §12.
- Yang TIDAK ADA tetap tidak ada: tidak ada halaman About terpisah, tidak ada
  form, kolom pencarian, keranjang, checkout, popup, banner cookie,
  newsletter, video/audio/peta/3D, pengalih bahasa, toggle gelap/terang,
  testimonial/quote, atau baris copyright.
- Perbaikan audit format lama Tole (header Work/About/Contact, satu halaman,
  grid 6 proyek + caption sektor+tahun, sectors line, section About terpisah,
  footer "Contact" + "Lindau-am-See, Northmere") SENGAJA tidak diterapkan —
  aturan Moy: tiru situs apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
15. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di
    browser, scroll section demi section) belum dilakukan pada pass ini.
    Lakukan sebelum menyatakan replika final.
16. Observasi ulang untuk menutup item 1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 12, 13
    (subjek foto, isi 6 halaman proyek, hex/font, posisi header, cara tutup
    overlay, URL sosial, kelanjutan intro/caption + figure lain, layout
    tablet/mobile, perilaku header saat scroll, title tag, posisi aksen merah).
17. Penyelesaian konflik sumber (spesifikasi §12): Lindau-am-See vs Velden, intro
    "Henrik" vs copy overlay About, grayscale vs sage — perlu cek ulang live
    apakah situs berubah atau salah satu sumber mengutip versi lama.

## Batasan yang jujur
- Catatan Fase 1 Tole untuk situs ini secara eksplisit LIVE NOT VERIFIED
  (fetch kena rate-limit 429) — seluruh isi catatan Tole tentang situs live
  tidak terverifikasi; Fase 0 (browser live) adalah sumber utama dan menang
  bila konflik.
- Isi 6 halaman proyek tidak tercatat di sumber mana pun — hanya kerangka
  yang dibangun, bukan isi.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in
  gradien dan mencatatnya sebagai perbedaan (item 1).
- Hex dan nama font: tidak ada nilai tepercaya — hex adalah perkiraan visual,
  nama font tidak diklaim (item 3).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di
  spesifikasi dan dicatat sebagai perbedaan (item 10), bukan ditebak.
- Data live: tidak ada live data yang teramati; nilai yang ditampilkan adalah
  snapshot observasi 22 Nov 2026.
