# LAPORAN PERBEDAAN — Replika vs Situs Asli: Bramble & Oak Works
# URL: https://brambleoakworks.example
# JENIS SITUS: Company profile / landing page (layanan terapi untuk individu neurodivergen)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (3 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live (8 gerakan terverifikasi, 6 belum teramati — 3 klaim lama TIDAK terverifikasi: awan drifting, pinned scroll-journey/parallax hero, panah hero sebagai carousel; hero live statis saat diam, panah hero link ke /programs/3-to-18).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/lapa/03-maxima-therapy/maximatherapy-com/) terhadap
# dokumen spesifikasi Fase 2 (replika-maximatherapy-com-spesifikasi.md) dan kedua berkas
# sumber (design-prompts/lapa-research-2026-11-22.md §3 dan
# replika-website/lapa-fase-0-batch1-2026-11-22.md §3), termasuk parse HTML dan
# pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs
# situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 13). Semua perbedaan di bawah ini adalah
# hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 16 KB), programs.html (indeks Programs, 6 KB),
  program-aba.html (halaman program ABA, 4,6 KB), contact.html (4,5 KB)
- Parse HTML: keempat file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di build
  ("The journey of a different kind of mind.",
  "We don't treat disabilities. We support differences, from birth to golden age.",
  "GET STARTED IN 3 SIMPLE STEPS", "See life from a different angle",
  "hello@brambleoakworks.example", "+1 555 0142", "Harbor City",
  "THE FIRST YEARS MATTER MOST", "THE CHILDHOOD & SCHOOL YEARS",
  "ADOLESCENCE & BEYOND", ketiga langkah "Tell us about your child" /
  "We build your child's journey" / "Begin your first session",
  "ADAPTIVE SKILLS TRAINING", keempat kartu "0–3 Years" / "3–7 Years" /
  "7–14 Years" / "14+ Years" + "See all programs", keempat nama program,
  "Donate", "Find a Service", "Bramble & Oak Works School", "Early Intervention",
  pagination carousel "1/5").
- Yang paling merusak kemiripan: ilustrasi hero asli tidak terverifikasi penuh
  (area krem kosong saat capture) sehingga replika memakai ilustrasi datar
  pengganti; dan sebagian besar isi teks (deskripsi section, isi kartu program,
  isi testimoni, isi halaman Programs/ABA/Contact) tidak tercatat verbatim di
  sumber mana pun, sehingga replika menandainya "[Not captured verbatim…]"
  alih-alih mengarang.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero | Ilustrasi animasi scroll-journey penuh (langit krem, awan putih, anak di sepeda merah, pohon pensil raksasa, orang membaca, balon bergelombang merah/pink, panel oranye "ADAPTIVE SKILLS TRAINING") | Ilustrasi datar SVG pengganti yang hanya memakai elemen yang tercatat di rekaman Lapa; langit krem + awan putih melayang (drifting) dibuat dengan CSS | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa ilustrasi asli — ilustrasi berhak cipta tidak bisa disalin mentah, dan capture sesi ini hanya merender awan. Perbaikan terbaik: observasi ulang hero sampai ilustrasi penuh terverifikasi, lalu ganti stand-in dengan pengganti yang lebih dekat | High |
| 2 | Homepage | Hero | Hero tampil sebagai area krem kosong saat capture — sifat pinned scroll-journey dan urutan kemunculan elemen ilustrasi tidak terverifikasi penuh | Replika menampilkan seluruh ilustrasi pengganti sekaligus di bawah headline, dengan awan yang melayang terus | Observasi ulang hero di browser: catat urutan elemen yang muncul saat scroll dan apakah hero benar-benar pinned; sesuaikan build | High |
| 3 | Homepage | Carousel testimoni | 5 slide testimoni dengan isi kutipan, nama, dan peran | 5 slide berfungsi (prev/next + pagination "1/5") tetapi isi tiap slide adalah penanda "[Testimonial N of 5 — text not captured verbatim…]" | Observasi ulang section testimoni dan salin isi kelima slide verbatim, lalu isi carousel | High |
| 4 | Homepage | Section kelompok usia | Judul + (kemungkinan) paragraf deskripsi per section dan isi tiap kartu program | Hanya judul section, label "Early Intervention", kartu kelompok usia, dan "See all programs" — deskripsi ditandai "[Program details … not captured verbatim]" | Observasi ulang ketiga section kelompok usia; salin paragraf dan isi kartu verbatim | High |
| 5 | Programs | Indeks Programs | Judul + teks pengantar + isi kartu keempat program | Judul "Programs" + keempat kartu nama program saja; pengantar dan deskripsi ditandai "[not captured verbatim]" | Observasi ulang /programs/; salin judul, pengantar, dan isi kartu verbatim | High |
| 6 | Program ABA | Halaman /programs/aba | Deskripsi program, detail layanan, jadwal/harga (bila ada) | Hanya nama "ABA Bramble & Oak Works" + penanda "[not captured verbatim]" — tidak ada isi yang dikarang | Observasi ulang /programs/aba; salin isi halaman verbatim | High |
| 7 | Contact | Halaman /contact/ | Field form, alamat kantor, jam, peta (bila ada) | Hanya kontak footer yang terverifikasi (email, telepon, Harbor City); TIDAK ada form yang ditambahkan karena field-nya tidak terverifikasi | Observasi ulang /contact/; catat field form dan detail kontak verbatim, lalu bangun | High |
| 8 | Homepage | Header | Isi menu BERBEDA antara dua sumber: Lapa mencatat "Programs/About/FAQ/Shop" + "Donate" + "Find a Service" + "Bramble & Oak Works School"; Fase 0 mencatat "Programs (dropdown)/About/Service Areas/Contact" + "Contact Us" | Replika memakai versi Lapa (Programs/About/FAQ/Shop + Donate + Find a Service + Bramble & Oak Works School) + ikon toggle speaker/audio dari Fase 0; "Service Areas" dan "Contact" hanya ada di footer | Cek ulang header di situs asli dan samakan: menu mana yang benar, apakah ada dropdown Programs, dan isi dropdown-nya | High |
| 9 | Semua halaman | Header — tombol | Href dan halaman tujuan "Find a Service" dan "Bramble & Oak Works School" TIDAK terverifikasi | "Find a Service" menaut ke index.html (homepage), "Bramble & Oak Works School" ke programs.html — penafsiran, bukan fakta terverifikasi; "Donate" juga menaut ke index.html (URL /donate/ terverifikasi di Fase 0 tapi file donate.html tidak dibangun di pass ini) | Verifikasi href ketiga tombol dan bangun halaman Donate bila dalam cakupan; ganti tautan penafsiran dengan href asli | Medium |
| 10 | Homepage | Hero — panah prev/next putih | Panah melingkar putih tercatat di rekaman Lapa sebagai bagian dari hero/scroll-journey; fungsinya tidak tercatat | Panah dirender sebagai elemen visual statis di bawah ilustrasi (tanpa handler) | Verifikasi fungsi panah hero di situs asli (apakah menggeser journey / scroll) dan samakan perilakunya | Medium |
| 11 | Semua halaman | Footer — tautan legal/login | Employee Login, Privacy Policy, Terms of Use, Accessibility Statement tercatat di footer; URL persis TIDAK terverifikasi | Keempat tautan memakai href="#" (tautan mati) dan dicatat sebagai belum terverifikasi | Verifikasi URL keempat tautan dari footer situs asli; ganti "#" dengan URL asli (dan bangun halamannya bila dalam cakupan) | Medium |
| 12 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: header membungkus, grid 1 kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 13 | Semua halaman | Tipografi & warna | Typefaces grotesk sans + rounded display sans; Colours Multiple/Green/Yellow (Lapa) | Font sistem (rounded sans / sans-serif / sans-serif + ui-sans) sebagai pendekatan — nama font asli tidak tersedia sebagai webfont di build ini; hex adalah perkiraan visual dari deskripsi Lapa | Bila font grotesk sans / rounded display sans tersedia berlisensi, pakai font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi. Hex perkiraan memang batasnya — jangan klaim sebagai nilai stylesheet | Low |
| 14 | Homepage | Header — toggle speaker/audio | Ikon toggle speaker/audio ada di header (Fase 0); perilaku audio TIDAK terverifikasi | Ikon ditampilkan sebagai tombol tanpa perilaku audio (tidak ada audio yang dikarang) | Verifikasi apakah toggle memutar audio / mengubah state; samakan bila ada perilaku teramati | Low |
| 15 | Homepage | Marquee | Teks berjalan; arah, kecepatan, pengulangan TIDAK tercatat | Marquee CSS bergerak kontinu kiri, teks diulang 2× | Verifikasi arah/kecepatan marquee di situs asli dan samakan bila berbeda | Low |
| 16 | Homepage | Header — perilaku scroll | Perilaku header saat scroll (fixed/menyusut/hilang) TIDAK terverifikasi | Header memakai position: sticky (tetap di atas saat scroll) — asumsi | Verifikasi perilaku header saat scroll di situs asli dan samakan | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: logo "Bramble & Oak Works" lowercase dengan titik merah pada "i", menu Programs/About/FAQ/Shop (versi Lapa), pill merah "Donate", tombol "Find a Service" dan "Bramble & Oak Works School", ikon toggle speaker/audio.
- Hero: langit krem dengan awan putih datar yang melayang, headline verbatim "The journey of a different kind of mind.", panel oranye membulat "ADAPTIVE SKILLS TRAINING" (huruf krem condensed rounded), elemen ilustrasi terbatas pada yang tercatat di Lapa (anak di sepeda merah, pohon pensil raksasa, orang membaca, balon bergelombang merah/pink, panah prev/next melingkar putih).
- Marquee: teks verbatim "We don't treat disabilities. We support differences, from birth to golden age." — berjalan kontinu.
- Section kelompok usia: ketiga judul verbatim ("THE FIRST YEARS MATTER MOST", "THE CHILDHOOD & SCHOOL YEARS", "ADOLESCENCE & BEYOND"), label "Early Intervention", keempat kartu "0–3 Years" / "3–7 Years" / "7–14 Years" / "14+ Years" masing-masing dengan "See all programs".
- "GET STARTED IN 3 SIMPLE STEPS": judul + ketiga langkah verbatim berurutan (1 "Tell us about your child", 2 "We build your child's journey", 3 "Begin your first session"), tampil sekaligus — bukan accordion/carousel/tab.
- Carousel testimoni: model interaksi sesuai yang teramati — prev/next + pagination "1/5" (5 slide), berfungsi.
- Footer: "See life from a different angle", "hello@brambleoakworks.example", "+1 555 0142", "Harbor City".
- Peta situs: homepage + indeks Programs + satu halaman program (ABA Bramble & Oak Works) + Contact, dengan navigasi antar-halaman yang berfungsi; keempat program anak dengan URL yang terverifikasi di Fase 0.
- Yang TIDAK ADA tetap tidak ada: tidak ada halaman pricing, tidak ada form di homepage, tidak ada popup/modal/banner cookie, tidak ada video player/peta/3D/embed sosial, tidak ada pengalih bahasa, tidak ada toggle gelap/terang, tidak ada newsletter, tidak ada harga di mana pun.

## Sisa pekerjaan verifikasi
17. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
18. Observasi ulang untuk menutup item 1–9 dan 11 (ilustrasi hero penuh, isi testimoni, deskripsi section/kartu, isi halaman Programs/ABA/Contact, header yang benar, href tombol, URL footer legal/login).

## Batasan yang jujur
- Isi di balik login: Employee Login adalah halaman gated — hanya tampilannya dari luar yang dicatat (tautan footer); isinya tidak direplikasi.
- Data live: blog adalah satu-satunya konten yang diperbarui rutin — tidak direplikasi di pass ini; tidak ada harga/stok live di situs ini.
- Foto/ilustrasi berhak cipta tidak disalin mentah — replika memakai stand-in bentuk datar dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
- Bagian yang tidak tercatat verbatim di sumber mana pun ditandai "[Not captured verbatim…]" di replika dan TIDAK diisi karangan — ini disengaja, bukan kelalaian.
