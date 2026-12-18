# LAPORAN PERBEDAAN — Replika vs Situs Asli: Rule & Space Co
# URL: https://rulespaceco.example
# JENIS SITUS: Company profile / landing page (studio web-design; satu halaman panjang + indeks Work)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (7 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov: §8A direvisi dari observasi live 23 Nov 2026 (Fase 2 batch 30) — 17 gerakan terdokumentasi, 7 Terverifikasi, 1 TIDAK terverifikasi (gerak shader/hero saat diam di bawah default "Reduce lag: on" dibantah live — hero statis 5 detik), 9 BELUM TERAMATI (shader dengan "Reduce lag" OFF, scroll transform, Reviews berputar, tab Play, klik toggle/mode, link work, submit form, "Back to top").
# Catatan: hex adalah perkiraan visual. Research menegaskan tidak ada hex yang terlihat di situs.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/onepagelove/06-wowww-studio/rule-space-co/) terhadap dokumen
# spesifikasi Fase 2 (replika-wowww-art-spesifikasi.md) dan berkas observasi
# (onepagelove-research-2026-11-22.md bagian 6; onepagelove-fase-0-batch1-2026-11-22.md
# bagian 06), termasuk parse HTML dan pengecekan string verbatim otomatis.
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser)
# TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 14).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 15 KB), work.html (indeks Work, 5 KB)
- Parse HTML: kedua file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis (index.html): semua teks kunci terkonfirmasi ada
  ("we are a design studio", "Websites with the Rule & Space Co effect.", "Reduce lag: On",
  "Fold & send", "Taking projects for Q4 2026", "Got an idea? Let's make it wow.",
  "Open to new projects", "Selected work", "Reviews", "Services", "Start a project",
  "hello@rulespaceco.example", "Back to top", "How much does a website cost?",
  "How long does it take?", "$10k+", "Soundra", "Concavio", "rafatools & dump",
  "clarawren", "Madrid 08:54" sebagai nilai awal jam live).
- Yang paling merusak kemiripan: logo 3D "WWWM" asli (lettering pastel iridescent /
  liquid-chrome dengan anchor points vektor) diganti stand-in huruf gradien CSS,
  dan banyak isi tidak terekam verbatim sehingga hanya berisi penanda (kutipan Reviews,
  4 pertanyaan + semua jawaban FAQ, isi case-study, isi tampilan Play, deskripsi Services,
  isi section About/Pricing).

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero | Logo "WWWM" raksasa: W pertama gradien pastel pixelated (kuning/hijau/biru/pink), W kedua putih dengan anchor point vektor biru dan Bézier handles, M bawah liquid chrome/metal — lettering 3D asli | Stand-in huruf CSS: gradien pastel pada W pertama, W kedua putih dengan 3 kotak anchor biru, M gradien abu metalik — bukan 3D, bukan pixelated, tanpa Bézier handles | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa aset 3D asli — lettering berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: buat ulang lettering 3D yang paling mirip (atau pakai gambar pengganti berlisensi bebas) dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | Reviews | Nama klien berputar (clarawren, Joaquin, Greta, dst.) BESERTA kutipan tiap klien | Nama berputar (clarawren, Joaquin, Greta) — kutipan diganti penanda "[quote not captured verbatim — not invented]" | Observasi ulang section Reviews dan salin tiap kutipan verbatim, lalu isi | High |
| 3 | Homepage | FAQ | Accordion 6 pertanyaan collapsed beserta jawabannya | 2 pertanyaan terekam ("How much does a website cost?", "How long does it take?") + 4 pertanyaan berpenanda; SEMUA jawaban berpenanda "[answer not captured verbatim — not invented]" | Observasi ulang FAQ: salin 4 pertanyaan lainnya + keenam jawaban verbatim, lalu isi | High |
| 4 | Homepage | Selected work — tab Play | Tab "Play" mengganti tampilan work (isi tampilan Play tidak terekam) | Tab Play menampilkan catatan "There's more on the wall — A tennis net: show Play" + penanda isi tidak terekam | Observasi ulang tampilan Play dan bangun isinya verbatim | High |
| 5 | Homepage | Selected work vs /work | KONFLIK SUMBER: research mencatat Selected work = Soundra, Concavio, rafatools & dump; Fase 0 mencatat indeks /work = Lumis, Evergrove, Bird, Bennett Code, Jonah, Rafa | Replika mengikuti research untuk homepage dan Fase 0 untuk work.html, sesuai spesifikasi §12 | Cek ulang di situs asli: apakah homepage dan /work memang menampilkan daftar berbeda, atau salah satu catatan yang kedaluwarsa; samakan setelah terverifikasi | High |
| 6 | /work | Indeks Work + case-study | Indeks /work (Lumis, Evergrove, Bird, Bennett Code, Jonah, Rafa) + halaman case-study /work/… masing-masing | work.html hanya berisi nama keenam case-study + penanda "[case-study content not captured verbatim — not invented]" per entri; tidak ada halaman case-study individual | Observasi ulang /work dan tiap /work/…; salin judul/deskripsi/gambar verbatim, lalu bangun halaman case-study | High |
| 7 | Homepage | Loader + mode ringan | Layar hitam seluruhnya saat load awal (loading WebGL/3D); auto-detect lag → mode lebih ringan ("Reduce lag: On"); efek 3D/shader TIDAK berjalan di mode ringan | Overlay hitam yang memudar setelah 500 ms; pill "Reduce lag: On" statis; tidak ada WebGL/3D sama sekali | Tidak ada perbaikan yang bisa menyamakan tanpa mesin 3D asli — durasi loader asli juga tidak terekam. Catat tetap sebagai perbedaan; bila durasi loader teramati, samakan waktunya | Medium |
| 8 | Homepage | Scroll section "we are a design studio" | Scroll mentransformasi kalimat hero dan logo (transformasi persisnya tidak terekam) | Transformasi scroll sederhana: logo mengecil/bergeser dan kalimat bergeser mengikuti scroll (aproksimasi, bukan perilaku asli yang teramati) | Amati transformasi scroll persisnya (apa yang bergerak, seberapa jauh, kapan) lalu samakan | Medium |
| 9 | Homepage | Services | Daftar layanan Websites, Brand, Apps & tools, Motion & 3D (deskripsi tiap layanan tidak terekam) | Empat baris layanan tanpa deskripsi | Observasi ulang Services dan salin deskripsi tiap layanan verbatim bila ada | Medium |
| 10 | Homepage | About (#about) / Pricing (#pricing) | Anchor #about dan #pricing tercatat di Fase 0, tetapi isi section-nya tidak terekam | Tidak ada section About/Pricing di replika; anchor #about hanya dipasang pada section "we are a design studio" (asumsi penempatan, bukan isi terverifikasi) | Observasi ulang section About dan Pricing; bangun isinya verbatim bila ada; hapus asumsi penempatan anchor bila salah | Medium |
| 11 | Homepage | Top bar | Wordmark "Rule & Space Co", pill "Open to new projects", "Reduce lag: On", ikon aksesibilitas; tidak ada menu teks yang terekam | Sama seperti terekam; ikon aksesibilitas berupa tombol "♿" tanpa fungsi (fungsi/isi menu aksesibilitas tidak terekam) | Amati fungsi ikon aksesibilitas dan apakah top bar fixed saat scroll; samakan | Low |
| 12 | Semua halaman | Footer — sosial | Photogram, Chirp, ProLink, Shotboard (URL masing-masing tidak tertangkap di Fase 0) | Nama sosial tampil sebagai tautan href="#" (placeholder — URL tidak diverifikasi) | Verifikasi URL tiap tautan sosial dari footer asli, lalu ganti href="#" dengan URL asli | Low |
| 13 | Semua halaman | Tipografi & warna | Nama font tidak terekam; hex tidak terlihat di situs (perkiraan visual saja) | Font sistem (Helvetica/Arial) sebagai pendekatan; hex perkiraan dari spesifikasi | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi. Hex perkiraan memang batasnya — jangan klaim sebagai nilai stylesheet | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Loader: layar hitam seluruhnya saat load awal, lalu render; mode ringan aktif ditandai "Reduce lag: On".
- Top bar: wordmark "Rule & Space Co", pill "Open to new projects", pill kuning "Reduce lag: On", ikon aksesibilitas.
- Hero: logo "WWWM" raksasa (stand-in, lihat item 1) tanpa teks headline atau tombol CTA tambahan.
- "we are a design studio": judul verbatim huruf kecil, kata "design" disorot kotak seleksi biru dengan anchor points.
- "Selected work": judul verbatim, isi Soundra / Concavio / rafatools & dump, tab "Work / Play", catatan "There's more on the wall — A tennis net: show Play".
- "Reviews": judul verbatim, nama klien berputar (clarawren, Joaquin, Greta).
- "Services": judul verbatim, daftar Websites / Brand / Apps & tools / Motion & 3D.
- "Start a project": judul verbatim, field Name / Email / Company, checkbox Website / Brand / App / Motion / 3D / Other, opsi Budget $1–3k / $3–5k / $5–10k / $10k+, tombol submit "Fold & send".
- "Got an idea? Let's make it wow." dan "Taking projects for Q4 2026" — verbatim, pada posisi yang terekam.
- FAQ: accordion 6 pertanyaan, semuanya collapsed saat pertama tampil (bukan semua jawaban tampil sekaligus).
- Footer: "Websites with the Rule & Space Co effect.", jam live Madrid (nilai awal 08:54 seperti teramati), "hello@rulespaceco.example", "© 2026", "Back to top".
- Yang TIDAK ADA tetap tidak ada: tidak ada tombol CTA di hero, popup, banner cookie, newsletter, login, keranjang, checkout, pagination, filter/sort/search, pengalih bahasa, atau toggle gelap/terang.

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 8, 9, 10, 11, 12 (kutipan Reviews, FAQ lengkap, tampilan Play, konflik daftar work, isi case-study, transformasi scroll, deskripsi Services, section About/Pricing, fungsi aksesibilitas + perilaku top bar, URL sosial).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: jam Madrid di footer adalah live di situs asli; di replika dibangun sebagai jam live zona Europe/Madrid (nilai awal 08:54 = snapshot observasi 22 Nov 2026).
- Efek 3D/shader tidak berjalan di mode ringan yang aktif saat kunjungan — dinyatakan situs itu sendiri, bukan asumsi; replika tidak mencoba meniru efek 3D yang tidak teramati berjalan.
- Foto/gambar dan lettering 3D berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi, bukan ditebak.
