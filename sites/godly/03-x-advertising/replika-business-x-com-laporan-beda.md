# LAPORAN PERBEDAAN — Replika vs Situs Asli: Threadline Nine (Threadline Business)
# URL: https://threadlinenine.example
# JENIS SITUS: Company profile / landing page (produk Threadline Nine Threadline; landing yang berdekatan dengan SaaS, bukan dashboard)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov: §8A direvisi dari observasi live batch 18 (7 gerakan terdokumentasi, 4 belum teramati) — chart hero terverifikasi menggambar masuk saat load, dropdown "Basics" terverifikasi mengembang, panel hero live menampilkan chart (bukan diagram lingkaran preview Godly dan bukan kosong seperti 22 Nov 2026); durasi/easing/keyframes tidak tercatat.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/godly/03-x-advertising/threadlinenine-example/) terhadap dokumen
# spesifikasi Fase 2 (replika-threadlinenine-example-spesifikasi.md) dan sumber observasi
# (design-prompts/godly-research-2026-11-22.md bagian 3 + replika-website/
# godly-fase-0-batch1-2026-11-22.md bagian 03), termasuk parse HTML dan pengecekan
# string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs situs asli
# dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan
# yang tercatat di bawah (item 13). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage/Introduction, 11.106 byte), Threadline Nine.html (7.644 byte), products.html (7.629 byte)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Increase sales with Threadline Ads", "Get started", "Talk to an Ads expert",
  "Start your next ad", "Grow on Threadline", "Real-time conversations.",
  "Where ideas move forward.", "Where everything happens first.",
  "Reach high-intent audiences, participate in real-time conversations, and drive
  measurable business results with Threadline Ads.", "Create ads", "Explore",
  "Threadline Corp. © 2026").
- Yang paling merusak kemiripan: isi halaman Threadline Nine dan Products TIDAK tercatat
  sama sekali dalam sumber, sehingga kedua halaman itu hanya berisi judul +
  penanda "[Content not captured verbatim…]"; dan konten tengah homepage
  (embed @threadlinenine, case study) juga hanya placeholder karena isinya tidak terekam.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Threadline Nine | Seluruh halaman | Halaman/section Threadline Nine dengan isi lengkap (copy, heading, tautan) | Hanya judul "Threadline Nine" + penanda "[Content not captured verbatim…]" — tidak ada isi | Observasi ulang halaman Threadline Nine di situs live dan salin seluruh isinya verbatim, lalu bangun halamannya | Critical |
| 2 | Products | Seluruh halaman | Halaman/section Products dengan isi lengkap (copy, heading, tautan) | Hanya judul "Products" + penanda "[Content not captured verbatim…]" — tidak ada isi | Observasi ulang halaman Products di situs live dan salin seluruh isinya verbatim, lalu bangun halamannya | Critical |
| 3 | Homepage | Konten tengah — embed @threadlinenine | Embed live post Threadline dari @threadlinenine dengan isi post yang tampil | Placeholder statis "[Live Threadline post embed from @threadlinenine — static snapshot placeholder, 22 Nov 2026]" — tanpa isi post | Observasi ulang dan catat isi post yang ter-embed (teks, tanggal, author) verbatim, lalu bangun sebagai snapshot statis | High |
| 4 | Homepage | Konten tengah — case study | Case study bertanggal (mis. Jul 2024, Jan 2026) dengan judul dan isi | Placeholder "[Case studies — content not captured verbatim]" — hanya tanggal contoh yang tercatat | Observasi ulang dan catat judul + isi tiap case study verbatim, lalu bangun | High |
| 5 | Homepage | Hero — panel diagram | Panel abu muda besar TETAP KOSONG di sesi live 22 Nov 2026 (diagram lingkaran tidak muncul) | Panel menampilkan diagram lingkaran (SVG) sesuai dokumentasi preview Godly, dengan catatan kecil bahwa panel live kosong | Verifikasi ulang di situs live: bila diagram memang sudah dihapus, kosongkan panel di replika; bila hanya gagal render di sesi itu, diagram ini sudah benar. Jangan putuskan dari tebakan | High |
| 6 | Homepage | Footer | Kolom footer dengan tautan-tautan di dalamnya + legal note lengkap | Hanya judul kolom Company / Products / Resources / Insights dan "Threadline Corp. © 2026" — tautan dan teks legal note tidak tercatat | Observasi ulang footer homepage dan catat semua tautan + legal note verbatim | High |
| 7 | Homepage | Footer — konflik catatan | Dua catatan berbeda: research = kolom Company/Products/Resources/Insights; Fase 0 = grup Threadline Platform, Threadline Corp, Help, Developer resources, Business resources, Legal | Replika memakai versi research (live homepage); versi Fase 0 hanya dicatat di spesifikasi §12 | Tentukan di halaman mana tiap versi footer tampil (homepage vs halaman dokumen), lalu bangun footer tiap halaman sesuai versinya | Medium |
| 8 | Semua halaman | Sidebar — dropdown | Dropdown Basics / Threadline Nine / Products / Resources dengan isi item masing-masing | Dropdown bisa dibuka, tapi isinya hanya tautan halaman (Threadline Nine/Products) atau penanda "[Content not captured verbatim…]" | Observasi ulang isi tiap dropdown dan lengkapi item-itemnya | Medium |
| 9 | Semua halaman | Sidebar — pemilih bahasa & toggle tema | Pemilih bahasa (Inggris ditampilkan) dan toggle System / Light / Dark (System dipilih) di posisi yang teramati | Keduanya ada (select "English" + tombol System/Light/Dark, System aktif) tapi diletakkan di bawah sidebar — posisinya TIDAK tercatat dan belum terverifikasi | Verifikasi posisi persis kedua kontrol di situs asli dan pindahkan bila berbeda | Medium |
| 10 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: sidebar menyempit, headline mengecil) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 11 | Homepage | Hero — animasi & perilaku | Situs memakai Motion (stack tercatat); animasi persis tidak tercatat | Replika tidak punya animasi masuk/scroll (selain toggle tema) | Amati animasi hero/panel di situs asli dan samakan bila ada yang teramati | Low |
| 12 | Semua halaman | Tipografi & warna | Sans hitam bold; tanpa nama font dan tanpa hex yang dipublikasikan | Font sistem (sans/system sans) bold + hex perkiraan dari spesifikasi | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi. Hex perkiraan memang batasnya — jangan klaim sebagai nilai stylesheet | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Arsitektur multi-page: homepage/Introduction + halaman Threadline Nine + halaman Products, dengan navigasi sidebar yang berfungsi antar-halaman.
- Sidebar kiri: logo Threadline di atas, menu vertikal berurutan Introduction / Basics / Threadline Nine / Products / Resources / Help Center / Blog / Premium Business / Sign In; Help Center, Blog, Premium Business sebagai tautan eksternal (tab baru); item aktif ditandai bold.
- Top bar: "Explore" + pill "Create ads".
- Hero live: headline "Increase sales with Threadline Ads" (bukan headline lama "Real-time conversations. / Real results" — headline lama hanya muncul di catatan panel yang ditandai sebagai preview Godly).
- Copy hero verbatim: "Reach high-intent audiences, participate in real-time conversations, and drive measurable business results with Threadline Ads." + pill hitam "Get started" + link "Talk to an Ads expert".
- Panel hero: abu muda besar; diagram lingkaran beririsan + sumbu + titik Threadline hitam + kotak label "Where ideas move forward." dan "Where everything happens first." sesuai dokumentasi preview Godly (dengan catatan jujur bahwa live panel kosong — lihat item 5).
- Section gelap: "Start your next ad" / "Grow on Threadline".
- Footer: kolom Company / Products / Resources / Insights + "Threadline Corp. © 2026".
- Palet: hanya hitam/putih/abu; tanpa aksen warna.
- Yang TIDAK ADA tetap tidak ada: tidak ada embed Viewtube/map; tidak ada harga; tidak ada popup/banner cookie yang ditambahkan; tidak ada teks/section karangan di luar penanda placeholder yang ditandai eksplisit.

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
14. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 (isi Threadline Nine/Products, isi embed dan case study, status diagram panel, isi footer, isi dropdown, posisi kontrol bahasa/tema, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login (Ads Manager / Sign In): hanya tampilan luar yang bisa direplikasi — tidak ada isi di balik login yang dibangun.
- Data live: embed post Threadline dari @threadlinenine dan case study adalah dinamis — di replika berupa snapshot/placeholder bertanggal 22 Nov 2026, bukan live.
- Foto/gambar berhak cipta (logo Threadline, diagram): tidak disalin mentah — replika memakai pengganti yang paling mirip (karakter 𝕏 dan diagram SVG sesuai deskripsi) dan mencatatnya sebagai perbedaan.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 10), bukan ditebak.
- Tidak ada observasi Fase 1 tertulis yang terpisah untuk situs ini — spesifikasi dibangun HANYA dari research Godly dan catatan Fase 0; semua kekosongan dicatat di spesifikasi §12, bukan diisi karangan.
