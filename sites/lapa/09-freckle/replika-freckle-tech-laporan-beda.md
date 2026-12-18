# LAPORAN PERBEDAAN — Replika vs Situs Asli: Traceline Studio
# URL: https://tracelinestudio.example
# JENIS SITUS: Company profile / landing page (produk ponsel anak — satu halaman panjang, borderline e-commerce, langkah beli eksternal)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (6 gerakan terdokumentasi, 2 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live batch 28 (12 gerakan terdokumentasi, 6 belum teramati) — intro terverifikasi pinned/scroll-driven dan belum bisa dipakai pada 15 detik; klaim "tidak ada video" TIDAK terverifikasi (section "Mute video" memutar).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/lapa/09-freckle/freckle-tech/) terhadap dokumen spesifikasi
# Fase 2 (replika-freckle-tech-spesifikasi.md) dan kedua berkas observasi
# (design-prompts/lapa-research-2026-11-22.md bagian "9. Traceline Studio" dan
# replika-website/lapa-fase-0-batch1-2026-11-22.md bagian "9. Traceline Studio"), termasuk
# parse HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
# itu sisa pekerjaan yang tercatat di bawah (item 15). Semua perbedaan di bawah ini
# adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, ~19 KB), privacy.html (~2 KB)
- Parse HTML: kedua file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("A kids phone built for real-world adventure", "For kids who love to touch grass.",
  "The Case for a Kids Phone", "If your kid's at the park, they're at the park",
  "Tougher Than Your Kid's Shoes", "No Open App Store, No Browser",
  "The Traceline Studio device is $199, and Traceline Studio Wireless is $25/month",
  "Traceline Studio Technologies, Inc. © 2026", "Designed for kids, not for feeds",
  "Meet the Device", "The Traceline Studio OS", "Traceline Studio Wireless", "What's in the Box",
  "December 2026", "Parent-approved contacts only", "4 Traceline Studio Dots",
  "2GB of data", "Parent Dashboard", "Traceline Studio Store", kelima judul poin Case list).
  Tautan "Pre-Order" ke https://tracelinestudio.example muncul 3 kali
  (header, hero, "Get yours") — toko eksternal TIDAK dibangun, sesuai spesifikasi.
- Yang paling merusak kemiripan: karakter clay 3D dan gambar ponsel asli diganti
  stand-in CSS-SVG (tidak bisa disalin mentah — render 3D berhak cipta), isi carousel
  7 slide tidak tercatat sehingga slide hanya menampilkan nomor + ponsel stand-in,
  dan isi Reviews / Privacy / "Designed for kids, not for feeds" / "Get yours" tidak
  tercatat sehingga ditandai sebagai celah, bukan diisi karangan.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Intro, hero, seluruh halaman | Karakter clay oranye render-3D (mata krem besar, senyum kecil, tali ransel biru) dan gambar ponsel asli | Karakter clay diganti stand-in SVG (blob oranye + mata krem + tali biru, dibuat dari deskripsi) dan ponsel diganti bentuk rounded-rectangle CSS | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa aset asli — render 3D berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan aset pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | Hero — carousel 01–07 | 7 slide dengan isi gambar/teks masing-masing (tidak tercatat di observasi) | 7 slide hanya menampilkan nomor "01"–"07" + ponsel stand-in yang sama; panah prev/next berfungsi, indikator "01 / 07" | Observasi ulang: buka tiap slide 01–07 dan catat gambar/teksnya verbatim, lalu isi tiap slide | High |
| 3 | Homepage | Reviews | Section "Reviews" dengan isi ulasan (teks, pengulas, rating — tidak tercatat) | Hanya judul "Reviews" + penanda "[Reviews content not captured in observation…]" | Observasi ulang section Reviews dan salin isi ulasannya verbatim, lalu isi section | High |
| 4 | Privacy | Seluruh halaman | Halaman /privacy dengan judul dan isi (tidak tercatat sama sekali) | Hanya judul "Privacy" + penanda "[Privacy content not captured verbatim…]" + header/footer yang sama | Observasi ulang halaman /privacy dan salin isinya verbatim, lalu isi halaman | High |
| 5 | Homepage | "The Case for a Kids Phone" | 5 poin dengan judul + teks isi (hanya judul dan satu kutipan poin 01 yang tercatat) | Judul 01–05 lengkap + kutipan poin 01; poin 02–05 berisi penanda "[Body text not captured in observation]" | Observasi ulang dan salin teks isi poin 02–05 (dan isi poin 01 selain kutipan) verbatim | High |
| 6 | Homepage | Urutan section | Urutan section research vs nama section DOM tidak sepenuhnya sama (posisi "Designed for kids, not for feeds", "Get yours", "Specs", "Reviews" relatif terhadap section research tidak terverifikasi) | Replika mengikuti urutan research dengan section DOM disisipkan: Hero → "Designed for kids, not for feeds" → Case → "Meet the Device" → OS → Wireless → Box → "Get yours" → Specs → FAQ → Reviews | Verifikasi urutan section yang sebenarnya di situs asli (scroll penuh dari atas ke bawah) dan susun ulang bila berbeda | High |
| 7 | Homepage | "Meet the Device" / showcase | Warna perangkat Green, Blue, Orange (research) vs 4 tab showcase Blue, Lilac, Lime, Pink (DOM) — konflik tidak terselesaikan di observasi | Kedua daftar dicatat: fakta perangkat mencantumkan Green/Blue/Orange, tab showcase memakai Blue/Lilac/Lime/Pink | Cek ulang di situs asli: apakah tab showcase memang 4 warna itu dan apakah warna perangkat memang 3 warna itu; samakan setelah terverifikasi | Medium |
| 8 | Homepage | FAQ | Jawaban "Is Traceline Studio a phone or a toy?" (tidak tercatat) | Pertanyaan ditampilkan; jawabannya penanda "[Answer not captured in observation]" | Observasi ulang FAQ dan salin jawaban pertanyaan ke-6 verbatim | Medium |
| 9 | Homepage | Hero — "Learn More" | Tombol "Learn More" dengan tujuan tautan yang tidak tercatat | Tombol "Learn More" memakai href="#" (tautan mati, seperti placeholder) | Verifikasi tujuan tautan "Learn More" di situs asli dan ganti href-nya | Medium |
| 10 | Homepage | Footer — sosial | Tautan X / Photos / Clips / VideoTube (URL tujuan tidak tercatat) | Tautan memakai href="#" (tautan mati); "Privacy" menaut ke privacy.html | Verifikasi URL tiap tautan sosial di situs asli dan isi href-nya | Medium |
| 11 | Homepage | Intro | Animasi intro PANJANG: wordmark "Traceline Studio" digambar outline lalu terisi; durasi persis tidak tercatat | Intro SVG: outline digambar ~2,2 dtk, terisi setelahnya, karakter mengintip, intro menghilang setelah ~3,6 dtk | Verifikasi durasi dan urutan frame intro di situs asli; samakan timing bila berbeda | Medium |
| 12 | Homepage | Scroll-journey | Maskot clay oranye naik/berjalan saat scroll; kecepatan/posisi tidak tercatat | Maskot SVG fixed kiri-bawah, naik hingga 90 px mengikuti progres scroll | Verifikasi perilaku maskot (posisi, kecepatan, apakah berjalan/berubah pose) dan samakan | Medium |
| 13 | Homepage | Responsif | Layout tablet/mobile belum terverifikasi | Replika punya fallback responsif dasar (media query ≤640 px: section menyempit, maskot mengecil) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 14 | Semua halaman | Tipografi & warna | Typeface rounded sans (Rounded Fonts); hex adalah perkiraan visual | Font sistem rounded ("rounded sans", ui-rounded, system-ui) sebagai pendekatan — rounded sans tidak tersedia di sistem; hex perkiraan yang sama dari spesifikasi | Bila rounded sans tersedia dari sumber tepercaya, pakai font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi. Hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Intro: latar putih, wordmark raksasa "Traceline Studio" lowercase membulat hijau terang yang digambar outline lalu terisi, karakter clay oranye mengintip dari bawah layar (mata krem besar, senyum kecil, tali ransel biru).
- Header: tanpa menu navigasi — hanya tombol "Pre-Order" yang menaut ke toko eksternal https://tracelinestudio.example (toko TIDAK dibangun).
- Hero: headline verbatim "A kids phone built for real-world adventure", CTA "Pre-Order" dan "Learn More", carousel 7 slide (01–07) dengan panah prev/next yang berfungsi.
- "Designed for kids, not for feeds" + "For kids who love to touch grass." — kedua teks verbatim ada di replika.
- "The Case for a Kids Phone": kelima judul poin verbatim (01 Real-World Safety, 02 No Doomscrolling, 03 Built for Play, 04 Freedom from Distraction, 05 You Set the Rules) + kutipan poin 01 "If your kid's at the park, they're at the park".
- "Meet the Device": "Tougher Than Your Kid's Shoes", layar full-color, 4.1-inch, usia 7+, warna Green/Blue/Orange, tekstur matte, baterai bisa diganti; showcase 4 tab warna (Blue, Lilac, Lime, Pink) yang berfungsi mengganti warna ponsel.
- "The Traceline Studio OS": calling, messaging, camera, maps, calendar + "No Open App Store, No Browser".
- "Traceline Studio Wireless": 2GB of data, Parent Dashboard, Traceline Studio Store.
- "What's in the Box": Traceline Studio phone, Traceline Studio Case, 4 Traceline Studio Dots.
- FAQ accordion (klik untuk buka/tutup) dengan 6 pertanyaan verbatim dan 5 jawaban verbatim, termasuk harga "The Traceline Studio device is $199, and Traceline Studio Wireless is $25/month, including 2GB of data, with 1 month free" dan "December 2026" — angka/harga/tanggal tidak diubah. Tidak ada halaman pricing terpisah, sesuai aslinya.
- Footer: "Traceline Studio Technologies, Inc. © 2026" dengan X / Photos / Clips / VideoTube / Privacy dipisah tanda dash.
- Yang TIDAK ADA tetap tidak ada: tidak ada menu navigasi, form, popup, banner cookie, newsletter, login, keranjang, video player, audio, peta, embed sosial, pengalih bahasa, toggle gelap/terang, pagination, atau tombol "back to top". Toko/checkout tetap eksternal dan tidak dibangun.

## Asumsi yang dibuat di replika (dicatat, bukan disembunyikan)
- A1. Urutan section mengikuti urutan research dengan section DOM disisipkan (lihat item 6) — belum terverifikasi terhadap scroll penuh situs asli.
- A2. Fakta perangkat (layar full-color, 4.1-inch, 7+, matte, baterai bisa diganti) ditempatkan sebagai isi section "Specs" — sumber tidak memastikan fakta itu berada di "Specs" atau di "Meet the Device".
- A3. "For kids who love to touch grass." ditempatkan tepat di bawah judul "Designed for kids, not for feeds" — sumber mencatat keduanya tanpa memastikan keduanya satu section.
- A4. Accordion FAQ semua tertutup saat halaman dimuat — keadaan awal tidak tercatat.
- A5. Durasi intro (~3,6 dtk) dan gerakan maskot (naik 90 px mengikuti progres scroll) adalah pendekatan — tidak ada angka yang tercatat.
- A6. Judul tab browser (title tag) "Traceline Studio — A kids phone built for real-world adventure" dan "Privacy — Traceline Studio" tidak tercatat di observasi — keduanya adalah metadata halaman, bukan teks halaman yang terlihat.

## Sisa pekerjaan verifikasi
15. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
16. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12 (isi carousel, Reviews, Privacy, isi Case 02–05, urutan section, konflik warna, jawaban FAQ ke-6, tujuan "Learn More", URL sosial, durasi intro, perilaku maskot, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada konten dinamis yang tercatat di situs ini (harga/stok live ada di toko eksternal tracelinestudio.example, bukan di halaman ini) — harga di replika adalah teks statis dari FAQ saat observasi.
- Foto/gambar berhak cipta (karakter clay 3D, gambar ponsel) tidak disalin mentah — replika memakai stand-in CSS-SVG dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 13), bukan ditebak.
- Observasi dasar (research) mencatat scroll-journey ini hanya ter-render sebagian di sesi observasi — detail yang tidak ada di kedua sumber observasi tidak dikarang, melainkan ditandai sebagai celah (item 2–5, 8).
