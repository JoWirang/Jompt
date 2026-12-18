# LAPORAN PERBEDAAN — Replika vs Situs Asli: Forma Studio Lab (formastudiolab.example)
# URL: https://formastudiolab.example
# JENIS SITUS: TIDAK DAPAT DITENTUKAN — situs TIDAK TERVERIFIKASI live
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (fetch gagal HTTP 429) | Fase 0: 22 Nov 2026
#   (browser — halaman error Netlify, dikonfirmasi lewat reload) | Tanggal verifikasi: 22 Nov 2026
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan untuk situs ini — semua nilai
#   warna/tipografi di replika adalah ARAH DESAIN dari audit Tole (bukan nilai observasi).
#   Satu-satunya copy terverifikasi adalah kalimat galeri Lapa Ninja.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
#   (~/workspace/replika-website-tole/lapa-ninja/02-tiwd/Forma Studio Lab/index.html) terhadap
#   dokumen spesifikasi Fase 2 (replika-tiwd-spesifikasi.md) dan kedua berkas sumber
#   (prompt.md Tole + lapa-fase-0-batch1-2026-11-22.md, bagian 2), termasuk parse HTML
#   dan pengecekan string verbatim otomatis (rendered-text). Perbandingan berdampingan
#   LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass
#   ini — situs asli TIDAK BISA DIBUKA (error Netlify, situs di-pause) — itu sisa
#   pekerjaan utama yang tercatat di bawah (item 12). Semua perbedaan di bawah ini adalah
#   hasil pemeriksaan terhadap spesifikasi dan sumber, bukan tebakan.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live Chrome Jo — situs termuat (tidak lagi paused), 8 gerakan terverifikasi, 11 belum teramati; kontradiksi paused-vs-live dicatat di §12 spesifikasi.

## Ringkasan
- File replika: Forma Studio Lab/index.html (satu halaman, self-contained, inline CSS+JS)
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): kalimat galeri terverifikasi lengkap
  terkonfirmasi ada di index.html — "Master typography driven web layouts and become a
  more confident designer by learning editorial style web design to master grids,
  typography, artdirection, hierarchy, spacing and more. Course by Gil Huybrecht."
  (termasuk "artdirection" satu kata, persis seperti di galeri); kelima kata skill
  (grids, typography, artdirection, hierarchy, spacing) ada; "Forma Studio Lab" ada; "Gil Huybrecht" ada.
- Cek negatif lolos: TIDAK ADA harga di halaman (0× "$", 0× harga karangan); TIDAK ADA
  judul lesson karangan; TIDAK ADA bio instruktur karangan; TIDAK ADA teks copyright
  karangan; TIDAK ADA deskripsi skill karangan; TIDAK ADA animasi entrance/stagger
  (0× IntersectionObserver, 0× animasi word-by-word); TIDAK ADA nama font yang diklaim
  sebagai font asli.
- Yang paling merusak kemiripan: SELURUH situs tidak terverifikasi live — tidak ada satu
  pun section, warna, font, atau struktur yang pernah diamati di situs asli. Replika ini
  adalah rekonstruksi dari satu kalimat galeri + instruksi generation prompt Tole, dan
  TIDAK BISA dinyatakan final tanpa observasi live ulang.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Semua halaman | Semua | Situs live https://formastudiolab.example (isi tidak diketahui) | Replika dibangun HANYA dari deskripsi galeri Lapa Ninja + rekonstruksi Tole | Observasi ulang live setelah situs kembali online (saat ini di-pause Netlify: "Site not available — This site has been paused as it reached its usage limits"); ganti seluruh rekonstruksi dengan fakta observasi | Critical |
| 2 | Homepage | Arsitektur | Satu halaman vs banyak halaman TIDAK DIKETAHUI | Dibangun sebagai satu halaman (mengikuti rekonstruksi Tole) | Tentukan arsitektur live saat observasi ulang; bila multi-page, bangun ulang sebagai multi-page | Critical |
| 3 | Homepage | Top bar | Nav asli TIDAK DIKETAHUI (label, urutan, CTA, perilaku scroll) | Top bar rekonstruksi: wordmark "Forma Studio Lab", tautan Course / Curriculum / Instructor / Enrol, tombol "Enrol" | Observasi nav live dan ganti seluruh top bar dengan label/urutan/CTA yang terverifikasi | Critical |
| 4 | Homepage | Hero | Headline/subhead asli TIDAK DIKETAHUI | Kalimat galeri penuh ditampilkan verbatim sebagai headline + satu tombol "Enrol" | Observasi hero live (teks persis, pembagian headline/subhead, ada/tidak ada tombol, gambar) dan bangun ulang sesuai observasi | Critical |
| 5 | Homepage | "What you will master" | Section ini TIDAK DIKETAHUI apakah ada di situs asli; deskripsi per skill TIDAK DIKETAHUI | Heading "What you will master" + lima nama skill + penanda "[One-line description not recorded — not verified live]" per item | Observasi apakah section ini ada, salin deskripsi tiap skill verbatim, ganti penanda | High |
| 6 | Homepage | Curriculum | Daftar lesson asli TIDAK DIKETAHUI (judul, jumlah, format) | Heading "Curriculum" + penanda saja — TIDAK ADA lesson yang dibangun | Observasi curriculum live, salin judul lesson verbatim, bangun daftarnya | High |
| 7 | Homepage | Instructor | Bio dan foto instruktur TIDAK DIKETAHUI | Nama "Gil Huybrecht" + kotak penanda kosong + penanda "[Instructor bio not recorded…]" | Observasi blok instruktur live, salin bio verbatim, tentukan foto/portrait | High |
| 8 | Homepage | Enrolment CTA | CTA asli TIDAK DIKETAHUI (copy, tombol, harga) | Pengulangan kalimat galeri + tombol "Enrol", TANPA harga | Observasi section enrolment live (copy persis, harga bila ada) dan bangun ulang | High |
| 9 | Homepage | Footer | Footer asli TIDAK DIKETAHUI (tautan, copyright, kontak) | Wordmark "Forma Studio Lab" + penanda copyright + satu baris anotasi replika berlabel | Observasi footer live, salin teks copyright dan tautan verbatim, HAPUS baris anotasi replika bila sudah terverifikasi | High |
| 10 | Semua halaman | Warna & tipografi | Palet dan font asli TIDAK DIKETAHUI | Arah desain Tole: paper #f7f4ee, ink #141414, aksen muted #a33b2e (semua PERKIRAAN, bukan nilai asli); sans-serif sistem, tanpa nama font yang diklaim | Identifikasi hex dan font dari live site saat observasi ulang; ganti seluruh nilai perkiraan | High |
| 11 | Semua halaman | Animasi & interaksi | Perilaku asli TIDAK DIKETAHUI | TIDAK ADA animasi yang dibangun (sengaja — instruksi animasi Tole tidak terobservasi) | Amati animasi/interaksi live (reveal, stagger, hover, scroll); bangun hanya yang terverifikasi | Medium |
| 12 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini (situs tidak bisa dibuka) | Lakukan sebelum menyatakan replika final — situs harus kembali online dulu | — |
| 13 | Semua halaman | Responsif | Layout tablet/mobile live TIDAK DIKETAHUI | Fallback responsif dasar (fluid type clamp + satu kolom menyempit) — ASUMSI BUILD, bukan observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 14 | Semua halaman | Loader | Tidak diketahui apakah situs punya loader | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama) saat situs kembali online; bila ada, bangun sesuai observasi | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Kalimat galeri terverifikasi ditampilkan verbatim dan lengkap, termasuk ejaan "artdirection" satu kata dan "Course by Gil Huybrecht" sebagai bagian kalimat yang sama.
- Kelima kata skill (grids, typography, artdirection, hierarchy, spacing) disalin persis dari kalimat galeri.
- TIDAK ADA harga, judul lesson, bio, deskripsi skill, atau teks copyright yang dikarang — semua yang tidak tercatat hanya berupa penanda berlabel jelas.
- TIDAK ADA animasi yang tidak terobservasi; TIDAK ADA form, pencarian, keranjang, checkout, popup, modal, banner cookie, atau newsletter yang ditambahkan.
- TIDAK ADA gambar/foto yang dipakai — visual hero adalah tipografi itu sendiri, sesuai rekomendasi audit Tole.
- Penyimpangan sadar dari generation prompt Tole (aturan Moy menang):
  - Generation prompt Tole membagi kalimat galeri menjadi headline + supporting line dan mengubah "by learning" menjadi "Learn" — replika menampilkan kalimat penuh verbatim.
  - Generation prompt Tole meminta animasi word-by-word, stagger on scroll, dan hover-shift pada baris curriculum — replika TIDAK membangun satu pun, karena tidak ada yang terobservasi live.
  - Generation prompt Tole meminta deskripsi satu baris per skill dan daftar lesson — isinya tidak tersedia di sumber mana pun, jadi tidak dikarang; hanya penanda.
  - Generation prompt Tole meminta "bio placeholder and portrait space" — replika tidak mengarang bio; hanya nama + penanda.
  - Semua penyimpangan ini BUKAN bug; jangan "diperbaiki" dengan mengikuti generation prompt lama.

## Sisa pekerjaan verifikasi
15. Observasi live ulang https://formastudiolab.example setelah situs kembali online (saat ini di-pause Netlify) — menutup item 1–11, 13, 14.
16. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) — item 12 — lakukan sebelum menyatakan replika final.

## Batasan yang jujur
- Isi di balik login/paywall: tidak diketahui apakah ada — tidak ada halaman yang bisa diamati.
- Data live: tidak ada live data yang teramati; tidak ada snapshot yang bisa diambil.
- Foto/gambar berhak cipta: tidak ada foto situs asli yang tersedia — replika tidak memakai gambar sama sekali.
- Hex dan nama font: TIDAK ADA yang terverifikasi — semua nilai warna di replika adalah perkiraan/arah desain dari audit Tole, dan tipografi memakai tumpukan sans-serif sistem tanpa mengklaim nama font; dicatat sebagai perbedaan (item 10), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 13), bukan ditebak.
- Replika ini TIDAK BISA dinyatakan final tanpa observasi live ulang — status ini dinyatakan di spesifikasi (§12), di laporan ini (item 1), dan di prompt final.
