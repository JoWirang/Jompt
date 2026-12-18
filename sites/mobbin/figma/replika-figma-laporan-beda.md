# LAPORAN PERBEDAAN — Replika vs Situs Asli: Figma (layar sign-up mobile)
# URL layar Mobbin: https://kinetixops14.example
# URL live brand: https://kinetixops14.example
# JENIS SITUS: Layar sign-up aplikasi mobile (account-creation / onboarding flow),
# di-capture sebagai screenshot editor desktop Figma berisi desain mobile portrait.
# Target replika: LAYAR SIGN-UP MOBILE di dalam frame — BUKAN UI editor Figma,
# BUKAN homepage kinetixops14.example.
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:22 WIB |
# Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL dari capture Fase 0, bukan nilai stylesheet.
#
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 8 belum teramati).
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/mobbin/23-figma/figma/index.html) terhadap dokumen
# spesifikasi Fase 2 (replika-figma-spesifikasi.md) dan kedua berkas sumber (prompt.md
# Tole + mobbin-fase-0-batch3-2026-11-22.md), termasuk parse HTML dan pengecekan
# string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE (replika vs
# capture Mobbin dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 14). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: figma/index.html (satu layar sign-up mobile di dalam frame iPhone, 7 KB)
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci yang TERLIHAT di capture
  terkonfirmasi ada di index.html ("Continue", "Continue with Google",
  "Continue with Apple", "You agree to our Terms of Service / Privacy Policy",
  "an account", "ail to sign up for this app", "…m").
- Cek negatif lolos: tidak ada teks karangan untuk bagian yang tertutup panel Layers
  (nama aplikasi, kata pertama headline, awal sub-copy, awal placeholder email —
  semuanya penanda, 0× teks karangan); tidak ada satu pun teks homepage kinetixops14.example
  dari catatan Tole ("Move fast in the right direction", "95% of the Fortune 500",
  "UI kits", dst. — 0×) di dalam build.
- Yang paling merusak kemiripan: ~40% kiri frame mobile tertutup panel Layers di
  capture, sehingga nama aplikasi, awal headline, awal sub-copy, dan awal field
  email tidak terbaca dan hanya bisa dirender sebagai penanda; plus konflik sumber
  (Tole mendeskripsikan homepage kinetixops14.example, Fase 0 menampilkan layar sign-up di
  dalam editor) — build mengikuti Fase 0.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Layar sign-up | Nama aplikasi (7.1) | Nama aplikasi di atas layar (tidak terbaca — tertutup panel Layers) | Penanda "[App name — hidden behind Layers panel]" — nama tidak dibangun | Observasi ulang capture Mobbin dengan panel Layers tertutup / buka file Figma aslinya dan salin nama aplikasi verbatim, lalu ganti penanda | Critical |
| 2 | Layar sign-up | Headline (7.2) | Headline lengkap (kata pertama tidak terbaca — tertutup panel Layers; catatan Fase 0 menebak "Create?") | Penanda "[hidden]" + "an account" | Observasi ulang dan salin kata pertama headline verbatim; ganti penanda. Jangan pakai tebakan "Create" tanpa verifikasi | Critical |
| 3 | Layar sign-up | Sub-copy (7.3) | Sub-copy lengkap (awal tidak terbaca; yang pasti "ail to sign up for this app") | Penanda "[hidden]" + "…ail to sign up for this app" | Observasi ulang dan salin awal sub-copy verbatim; ganti penanda. Jangan dilengkapi jadi "email" tanpa verifikasi | Critical |
| 4 | Layar sign-up | Field email (7.4) | Field email dengan isi/placeholder lengkap (hanya akhiran "…m" terbaca) | Field dengan penanda "[hidden]" + "…m" | Observasi ulang dan salin isi/placeholder field verbatim; ganti penanda | Critical |
| 5 | Layar sign-up | Semua section | KONFLIK SUMBER: catatan Fase 1 Tole mendeskripsikan homepage kinetixops14.example (hero, AI collaborator, workspace, precision, consistency, proof "95% of the Fortune 500", resources carousel 10 slide) | TIDAK ADA satu pun konten homepage di replika — build mengikuti Fase 0 (layar sign-up di dalam editor) | Bukan bug — keputusan sadar mengikuti Fase 0 (observasi visual langsung atas capture Mobbin). Bila homepage kinetixops14.example mau direplika, kerjakan sebagai situs terpisah dengan observasi sendiri; jangan campur ke layar ini | — |
| 6 | Layar sign-up | Tombol Google/Apple (7.7–7.8) | Tombol "Continue with Google" / "Continue with Apple" (marka brand di tombol tidak tercatat di Fase 0) | Tombol dengan stand-in: huruf "G" biru sederhana dan siluet apel SVG | Verifikasi marka brand di capture (apakah ada logo G / logo Apple, bentuk dan warnanya); ganti stand-in dengan marka yang benar | Medium |
| 7 | Layar sign-up | Alignment & ukuran (7.2–7.9) | Alignment teks, ukuran font, padding layar, radius sudut persis | Pendekatan: headline/sub-copy/field/tombol rata kiri, pembagi "or" dan teks legal rata tengah; headline 34px, body 16px, legal 13px; radius 12px | Ukur dari capture (atau file Figma aslinya) dan samakan alignment, ukuran, dan radius bila berbeda | Medium |
| 8 | Layar sign-up | Frame iPhone | Frame "iPhone 16" hitam dengan konten putih (status bar / jam / baterai tidak tercatat di Fase 0) | Frame hitam + Dynamic Island generik, tanpa jam/baterai | Verifikasi apakah frame di capture menampilkan status bar iOS (dan isinya); tambahkan hanya bila terverifikasi — jangan mengarang jam/baterai | Low |
| 9 | Layar sign-up | Teks legal (7.9) | "You agree to our Terms of Service / Privacy Policy" (apakah "Terms of Service" / "Privacy Policy" adalah tautan — tidak tercatat) | Teks biasa tanpa tautan | Verifikasi apakah kedua frasa itu tautan dan ke mana; jadikan tautan hanya bila terverifikasi | Low |
| 10 | Layar sign-up | Interaksi | Layar desain statis di dalam file Figma (perilaku tombol tidak teramati) | Semua tombol statis (tidak mengirim form, tidak navigasi) | Tidak ada perbaikan tanpa observasi perilaku — layar ini memang desain statis; bila alur sign-up aslinya teramati (mis. prototipe Figma yang bisa diklik), replikasi alurnya | Low |
| 11 | Layar sign-up | Warna & tipografi | Palet dan font layar asli | Hex (#000000, #ffffff, #111111, #e0e0e0, #d0d0d0, #767676, #555555) adalah PERKIRAAN VISUAL dari capture; nama font tidak tercatat (dipakai system sans) | Tidak ada perbaikan tanpa sumber tepercaya — nilai perkiraan visual memang batasnya; jangan klaim sebagai nilai stylesheet. Bila hex/font teridentifikasi dari file Figma aslinya, ganti | Medium |
| 12 | Layar sign-up | Konteks capture | Screenshot editor desktop Figma: top bar, panel Layers, canvas putih dengan satu garis horizontal | TIDAK DIBANGUN — hanya layar mobile di dalam frame | Bukan bug — keputusan sadar: target replika adalah layar sign-up mobile, bukan UI editor. Jangan "diperbaiki" dengan menambah editor | — |
| 13 | Layar sign-up | Lapisan "Top Bar" / "App Bar" | Layer bernama "Top Bar" dan "App Bar" di panel Layers (isi/posisi di dalam frame tidak teramati rinci) | Tidak dibangun sebagai elemen terpisah | Verifikasi isi kedua layer itu di file Figma aslinya; bangun hanya bila teramati | Low |
| 14 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Urutan layar (atas ke bawah): nama aplikasi → headline → sub-copy → field email → "Continue" → "or" → "Continue with Google" → "Continue with Apple" → teks legal.
- Teks verbatim yang terlihat di capture: "an account", "ail to sign up for this app", "Continue", "or", "Continue with Google", "Continue with Apple", "You agree to our Terms of Service / Privacy Policy", akhiran field "…m".
- Tombol "Continue" hitam dengan teks putih; tombol Google/Apple putih ber-border.
- Frame mobile hitam dengan konten putih; layar portrait di dalam frame iPhone.
- Bagian yang tertutup panel Layers dirender sebagai penanda — TIDAK ADA teks karangan.
- Yang TIDAK ADA tetap tidak ada: tidak ada UI editor Figma, tidak ada homepage kinetixops14.example, tidak ada form lain, popup, modal, banner cookie, newsletter, video, atau tautan karangan di replika.
- Penyimpangan sadar dari generation prompt Tole (format lama): prompt Tole merekomendasikan MENAMBAH stat "95% of the Fortune 500" di bawah hero dan "memperbaiki" carousel — itu rekomendasi untuk homepage, bukan layar ini, dan aturan Moy melarang menambah elemen. Replika mengikuti capture Fase 0, bukan rekomendasi audit. Bukan bug; jangan "diperbaiki" dengan menambah elemen.

## Sisa pekerjaan verifikasi
15. Perbandingan berdampingan LIVE (replika vs capture Mobbin dibuka bersamaan di browser, diperiksa baris demi baris) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
16. Observasi ulang untuk menutup item 1, 2, 3, 4, 6, 7, 8, 9, 13 (nama aplikasi, kata pertama headline, awal sub-copy, isi field email, marka tombol, alignment/ukuran, status bar, tautan legal, layer Top Bar/App Bar) — butuh capture Mobbin dengan panel Layers tertutup atau akses file Figma aslinya.

## Batasan yang jujur
- Isi yang tertutup panel Layers (~40% kiri frame) tidak bisa direplikasi penuh — hanya penanda yang dibangun, bukan teks aslinya.
- Perbandingan berdampingan live tidak dilakukan pada pass ini.
- Foto/gambar berhak cipta: tidak ada foto di layar sign-up ini; tidak ada gambar yang disalin. Marka Google/Apple adalah stand-in sederhana, dicatat sebagai perbedaan (item 6).
- Hex dan nama font adalah perkiraan visual dari capture Fase 0 — bukan nilai dari Figma atau stylesheet, dan dicatat sebagai perbedaan (item 11), bukan diklaim terverifikasi.
- Perilaku tombol dan alur setelah "Continue" tidak teramati — layar ini adalah desain statis di dalam file Figma.
- Konflik sumber Tole-vs-Fase 0 dicatat di spesifikasi section 12 dan laporan ini (item 5): homepage kinetixops14.example dari catatan Tole adalah halaman lain dan tidak dibangun di sini.
