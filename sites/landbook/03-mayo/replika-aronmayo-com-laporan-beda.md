# LAPORAN PERBEDAAN — Replika vs Situs Asli: Lina Bergstrom Group (Lina Lina Bergstrom Group)
# URL: https://linabergstromgroup.example
# JENIS SITUS: Portofolio (desainer Lina Lina Bergstrom Group — brand & product design)
# Tanggal observasi: 22 Nov 2026 (research 15:08–15:18 WIB; Fase 0 19:31–19:34 WIB)
# Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (7 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live batch 25 (14 gerakan terdokumentasi, 6 belum teramati) — klaim lama "tidak ada gerakan scroll-triggered" TERBANTAH (hero pinned + gambar case slide-up teramati live); baris animasi di "Yang SUDAH SAMA" kini kedaluwarsa; isi dialog Contact kini tercatat (§8A baris 12–13).
# Catatan: hex yang dipublikasikan Pagefolio ditulis verbatim; semua hex lain
# adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/pagefolio/03-mayo/linabergstromgroup/) terhadap dokumen
# spesifikasi Fase 2 (replika-linabergstromgroup-spesifikasi.md) dan berkas observasi
# (pagefolio-research-2026-11-22.md §3 dan pagefolio-fase-0-batch1-2026-11-22.md §03),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan
# berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK
# dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 13).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi,
# bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 14 KB), about.html (kerangka, 5 KB),
  linkfield.html (kerangka, 6 KB)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("FEARLESS BRAND & PRODUCT DESIGNED FOR TOMORROW", "Lina Bergstrom Group", "Let's work together.
  Get in touch via ProNet", "PROJECTS" / "ABOUT" / "CONTACT", kesembilan nama
  proyek grid — Linkfield, Hyperform, Thanksly, Kismo, Dwellnest, Zigrail, Torana Motors, Arnhaven,
  Civic Rights Council — "Back to top", "Loading", "#work", "about.html",
  "linkfield.html", hex Pagefolio #080A07 dan #4E2270).
- Yang paling merusak kemiripan: isi halaman About dan case study Linkfield TIDAK
  tercatat di observasi, jadi keduanya hanya dibangun sebagai kerangka dengan
  penanda eksplisit; dan semua gambar proyek asli diganti stand-in SVG/gradien.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | About (about.html) | Seluruh isi | Halaman About dengan isi sebenarnya (tidak tercatat) | Hanya kerangka header/footer/nav + penanda "[About page content not captured verbatim…]" | Observasi ulang about.html dan salin seluruh isinya verbatim, lalu bangun halamannya | High |
| 2 | Case study Linkfield (linkfield.html) | Seluruh isi | Halaman case study Linkfield dengan isi sebenarnya (tidak tercatat) | Hanya gambar hero stand-in (ungu + bola basket, sesuai deskripsi tercatat) + nama "Linkfield" + penanda "[Linkfield case-study content not captured verbatim…]" | Observasi ulang linkfield.html dan salin seluruh isinya verbatim, lalu bangun halamannya | High |
| 3 | Homepage | Grid proyek | Foto/gambar asli tiap kartu proyek (hanya Linkfield yang dideskripsikan: on purple with basketball) | Semua gambar diganti stand-in SVG/gradien dari palet Pagefolio (Linkfield: ungu #4E2270 + bola basket; 8 kartu lain: warna palet sebagai pengganti) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli — gambar berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: observasi ulang tiap kartu, catat deskripsi gambarnya, ganti stand-in dengan pengganti paling mirip | High |
| 4 | Homepage | Grid proyek — kartu teks | Tiap kartu teks berisi isi sebenarnya (deskripsi/peran/tahun/kategori — tidak tercatat) | Kartu teks hanya berisi nama proyek (satu-satunya yang tercatat) | Observasi ulang tiap kartu teks dan salin isinya verbatim | High |
| 5 | Semua halaman case study lain | Unibank Co, Airvault, Aftonly, Oystera, Zellar, Lumora, Paddlo, Kikora, Mooly, Upward, dan lainnya | Halaman case-study *.html dengan isi masing-masing | TIDAK DIBANGUN — isi tidak tercatat, dan mengarang dilarang | Observasi tiap halaman case study, catat isinya verbatim, lalu bangun satu per satu | High |
| 6 | Homepage | Hero | Jumlah baris headline, ukuran relatif, posisi persis script "Lina Bergstrom Group" yang tumpang tindih, berat font persis, tujuan tautan tombol panah melingkar | Headline satu blok dengan ukuran clamp + script "Lina Bergstrom Group" miring di dekatnya + tombol panah tanpa tautan (tujuan tidak tercatat, jadi tidak dibuat) | Observasi ulang hero (screenshot + struktur) dan samakan posisi/ukuran/tujuan tautan | Medium |
| 7 | Homepage | Loader | Layar intro "Loading"; homepage butuh ~15 detik untuk render saat Fase 0; warna latar dan posisi teks tidak tercatat | Overlay hitam bertuliskan "Loading" yang memudar saat halaman selesai dimuat (~15 detik adalah waktu render di browser Fase 0, bukan durasi animasi yang terukur) | Observasi ulang loader (warna latar, posisi teks, durasi) dan samakan | Medium |
| 8 | Semua halaman | Dialog Contact | Dialog Contact dengan isi sebenarnya (tidak tercatat) | Dialog hanya berisi baris kontak tercatat dari hero ("Let's work together. Get in touch via ProNet") | Observasi ulang: buka dialog Contact dan salin isinya verbatim | Medium |
| 9 | Homepage | Grid proyek — urutan | Urutan persis proyek di grid 2 kolom | Urutan mengikuti urutan penyebutan di research (Linkfield, Hyperform, Thanksly, Kismo, Dwellnest, Zigrail, Torana Motors, Arnhaven, Civic Rights Council) — urutan grid tidak terverifikasi | Observasi ulang grid dan samakan urutannya | Medium |
| 10 | Homepage | Footer | Footer mengulang lockup hero (bentuk persis pengulangan tidak tercatat) + "Back to top" + ProNet | Footer mengulang headline + script "Lina Bergstrom Group" penuh + "Back to top" + tautan "ProNet" (href "#" — URL ProNet persis tidak tercatat) | Observasi ulang footer dan samakan bentuk lockup serta URL ProNet | Medium |
| 11 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: hero 1 kolom, grid 1 kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 12 | Semua halaman | Tipografi | Sans condensed besar + script handwritten + serif; tidak ada nama font yang dipublikasikan | Font sistem (Arial Narrow/Helvetica + Georgia + Segoe Script/Brush Script MT) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Arsitektur multi-page kecil: homepage + About (about.html) + case study Linkfield
  (linkfield.html), sesuai peta situs Fase 0.
- Header: tiga tombol pill outline "PROJECTS" / "ABOUT" / "CONTACT"; PROJECTS =
  anchor #work dalam halaman; ABOUT = about.html; CONTACT = membuka dialog,
  bukan halaman.
- Hero split-screen hitam tegas: kiri headline display condensed cream
  "FEARLESS BRAND & PRODUCT DESIGNED FOR TOMORROW" + script cream "Lina Bergstrom Group" yang
  tumpang tindih + tombol panah melingkar (→ dalam lingkaran outline); kanan baris
  serif "Let's work together. Get in touch via ProNet" (underlined); dipisah
  hairline vertikal tipis.
- Grid proyek 2 kolom dengan garis hairline grid yang terlihat; tiap proyek kartu
  gambar dipasangkan kartu teks; gambar mengisi kartu edge-to-edge tanpa border radius.
- Footer mengulang lockup hero dengan "Back to top".
- Desain gelap (hitam) seluruhnya — tanpa mode terang atau toggle.
- Animasi: hanya fade-in saat load; tanpa marquee, parallax, atau gerakan
  scroll-triggered.
- Yang TIDAK ADA tetap tidak ada: tidak ada pricing, form, popup, banner cookie,
  newsletter, login, keranjang, video player, pengalih bahasa, toggle gelap/terang,
  pagination, atau filter/sort/search.
- Palet: hex Pagefolio dipakai verbatim (#080A07 latar, #4E2270 kartu Linkfield,
  dan seluruh palet yang dipublikasikan tercantum di spesifikasi).

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser,
    scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini.
    Lakukan sebelum menyatakan replika final.
14. Observasi ulang untuk menutup item 1, 2, 4, 5, 6, 7, 8, 9, 10, 11 (isi About,
    isi Linkfield, isi kartu teks, halaman case study lain, detail hero, loader,
    dialog Contact, urutan grid, footer, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada — konten statis seluruhnya.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in dan
  mencatatnya sebagai perbedaan (item 3).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi
  dan dicatat sebagai perbedaan (item 11), bukan ditebak.
- Isi About, isi Linkfield, isi kartu teks, dan halaman case study lain yang tidak
  tercatat TIDAK dikarang — halaman yang bersangkutan dibangun sebagai kerangka
  dengan penanda eksplisit atau tidak dibangun sama sekali (item 1, 2, 4, 5).
