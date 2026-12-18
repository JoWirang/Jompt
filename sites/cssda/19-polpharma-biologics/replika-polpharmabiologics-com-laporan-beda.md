# LAPORAN PERBEDAAN — Replika vs Situs Asli: ArcadeNine Two
# URL: https://arcadeninetwo.example
# JENIS SITUS: Company profile / landing page (pengembang & produsen biosimilar global) — multi-page
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov: §8A direvisi dari observasi live 23 Nov 2026 (Environment 1) — 13 baris: 8 Terverifikasi, 5 BELUM TERAMATI, 0 TIDAK terverifikasi; tidak ada preloader, bubble hero diam saat idle, stat "2"/"12+" teks statis (bukan counter), scroll lambat + zoom bubble hero, nav pinned, dropdown "Company" terverifikasi; tombol accordion homepage dan link "Explore the pipeline" belum teramati.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/cssda/19-arcadenine-two/arcadenine/)
# terhadap dokumen spesifikasi Fase 2
# (replika-arcadenine-spesifikasi.md) dan berkas observasi
# (cssda-research-2-2026-11-22.md §9 dan cssda-fase-0-batch2-2026-11-22.md §19),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan
# berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK
# dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 12).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi,
# bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 16 KB), pipeline.html (11 KB), insights.html (10 KB)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua 33 teks kunci terkonfirmasi ada di index.html
  ("ArcadeNine Two", "Biosimilarity isn't discovered. It's engineered.",
  "Precision in every molecule.", kelima stat lengkap, intro "What we do",
  keempat pilar, keempat langkah Lifecycle, kelima molekul pipeline + reference
  product-nya, "Elias Varga", "Nora Lindqvist", "09/07/2026",
  "Want to build the future of ArcadeNine Two with us?", "hello@arcadeninetwo.example",
  "Made by Studio Lumen").
- Yang paling merusak kemiripan: halaman Company/Partnerships/Careers/Contact,
  halaman detail pipeline/tim/insight individual, dan halaman legal footer tidak
  dibangun (isinya tidak terverifikasi — sengaja tidak dikarang), dan foto vial
  diganti stand-in gradien teal.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Semua halaman | Header — nav | Nav: Company (dropdown — About us, What we do), Pipeline, Partnerships, Insights, Careers, Contact | Company dropdown ada (About us, What we do); Pipeline dan Insights menaut ke halaman replika; Partnerships, Careers, Contact, About us, What we do memakai href "#" (placeholder) karena URL-nya tidak terverifikasi | Observasi ulang nav dan catat URL tiap item; ganti placeholder "#" dengan URL asli | High |
| 2 | Homepage | Hero | Foto vial (capture Design Gallery kedua: vial dengan tutup teal) — tidak diverifikasi terpisah sebagai visual berbeda dalam scroll live | Foto diganti stand-in gradien teal dengan caption "Stand-in gradient — vial photograph not reproduced" | Verifikasi apakah foto vial memang tampil di halaman live dan di posisi mana; bila ya, ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas | High |
| 3 | /pipeline, /insights | Struktur halaman | Struktur section halaman /pipeline dan /insights di luar tabel pipeline dan daftar insights tidak terverifikasi | Kedua halaman hanya berisi tabel/daftar yang terverifikasi + header/footer yang sama | Observasi ulang kedua halaman dan bangun section lain yang ada di sana | High |
| 4 | — | Halaman detail pipeline individual | Homepage menaut ke program pipeline individual | Tidak dibangun — halaman detail tidak dibuka saat observasi | Buka tiap program pipeline, catat isinya verbatim, lalu bangun halamannya | High |
| 5 | — | Halaman detail insight individual | Homepage menaut ke artikel Insights/berita bertanggal | Tidak dibangun — artikel individual tidak dibuka saat observasi | Buka tiap artikel, catat isi verbatim, lalu bangun halamannya | High |
| 6 | — | Halaman Company / Partnerships / Careers / Contact | Halaman-halaman ini ada di nav | Tidak dibangun — isinya tidak terverifikasi | Observasi tiap halaman dan bangun dari spesifikasi | High |
| 7 | — | Halaman legal footer | Cookie center, Terms of use, Imprint, Privacy policy, Cookies policy, Code of conduct, Third-party code of conduct | Tidak dibangun — hanya nama tautan di footer, href "#" | Observasi tiap halaman legal dan bangun dari spesifikasi | Medium |
| 8 | Homepage | Header — nav (konflik catatan) | Research file bagian layout menulis pill navigasi "About, Pipeline, Partnerships, Insights, Careers"; Fase 0 menulis "Company (dropdown — About us, What we do)" | Replika memakai bentuk Fase 0 (Company + dropdown) | Cek ulang di situs asli: apakah nav menampilkan "Company" atau "About" | Medium |
| 9 | Homepage | Stat vs footer (konflik lokasi) | Stat: "Operating from — Altmoor, Helvaria"; footer: "Office — Lindhaven, Helvaria" | Keduanya dicatat verbatim apa adanya, tidak disamakan | Cek ulang di situs asli mana lokasi yang benar di tiap tempat | Medium |
| 10 | Homepage | Pipeline — footnote | Footnote "*** In development." tidak punya baris tabel bertanda "***" | Dicatat apa adanya, tidak diperbaiki | Cek ulang tabel di situs asli: apakah ada baris bertanda "***" yang terlewat | Medium |
| 11 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: nav disembunyikan, grid 2 kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 12 | Semua halaman | Tipografi & warna | Serif ringan elegan + sans ringan bersih; hex perkiraan visual dari screenshot | Font sistem (serif/Times + neo-grotesque sans/sans-serif) sebagai pendekatan; hex perkiraan yang sama dari spesifikasi | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; hex perkiraan memang batasnya — jangan klaim sebagai nilai stylesheet | Low |
| 13 | Semua halaman | Animasi & hover | Tags Design Gallery: "Animated, Fullscreen, Parallax" — animasi spesifik tidak dicatat; styling hover tidak diverifikasi sistematis | Replika tidak memberi animasi scroll/parallax atau styling hover khusus (selain dropdown Company) | Amati animasi dan hover tiap elemen dan samakan bila berbeda | Low |
| 14 | Semua halaman | Header saat scroll | Perilaku header saat scroll (fixed/menyusut/hilang) tidak terverifikasi | Header statis di atas halaman (tidak fixed) | Verifikasi perilaku header saat scroll dan samakan | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: logo "ArcadeNine Two", nav pill dengan styling connected/chain-link, dropdown Company (About us, What we do), pill merah "Contact".
- Hero: gradient teal gelap (tepi) ke aqua terang (tengah) dengan gelembung kaca tembus cahaya, headline "Biosimilarity isn't discovered. It's engineered." dan "Precision in every molecule." putih, tanpa tombol CTA di hero.
- Baris stat: kelima blok verbatim, termasuk "Operating from — Altmoor, Helvaria" yang tidak disamakan dengan footer.
- "What we do": intro verbatim + empat pilar lengkap dengan teksnya.
- "The Lifecycle": empat langkah bernomor dengan seluruh sub-item 1.1–4.3, tampil sekaligus (bukan accordion).
- "Pipeline": tabel 5 kolom × 5 baris verbatim + ketiga footnote verbatim, termasuk "*** In development." yang tidak diperbaiki.
- "The Team": ketujuh anggota dengan nama dan jabatan verbatim, termasuk aksen Polandia (Elias Varga, Nora Lindqvist, Ines Duarte, Adrian Kole).
- "Insights": ketiga item bertanggal verbatim dengan format tanggal DD/MM/YYYY dipertahankan.
- "Careers": "Want to build the future of ArcadeNine Two with us?" + "Explore open roles".
- Footer: "ArcadeNine Two — Global Biosimilar Developer & Manufacturer", "Office — Lindhaven, Helvaria", "hello@arcadeninetwo.example", ketujuh tautan legal, "Made by Studio Lumen".
- Arsitektur: multi-page dipertahankan — homepage + /pipeline + /insights sebagai halaman terpisah, bukan satu halaman panjang.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, popup, banner cookie, newsletter, login, keranjang, video player, pengalih bahasa, toggle gelap/terang, pagination, atau tombol "back to top".

## Sisa pekerjaan verifikasi
15. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
16. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11 (URL nav, foto vial, struktur /pipeline dan /insights, halaman detail, halaman Company/Partnerships/Careers/Contact/legal, konflik nav dan lokasi, footnote "***", layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: kartu Insights bertanggal (2026) dan tabel pipeline adalah yang paling dekat dengan data dinamis; di replika nilainya adalah snapshot observasi 22 Nov 2026, bukan live.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in gradien teal dan mencatatnya sebagai perbedaan (item 2).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 11), bukan ditebak.
- Halaman detail individual dan halaman Company/Partnerships/Careers/Contact/legal sengaja TIDAK dibangun karena isinya tidak terverifikasi — mengarangnya akan melanggar aturan verbatim.
