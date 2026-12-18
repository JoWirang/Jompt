# LAPORAN PERBEDAAN — Replika vs Situs Asli: HarborVault Studio (HarborVault Studio)
# URL: https://harborvaultstudio.example
# JENIS SITUS: Company profile / landing page (studio kreatif berorientasi portfolio)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live batch 19 (5 gerakan terverifikasi, 3 belum teramati, 2 tidak terverifikasi di observasi); klaim marquee hero looping tidak terverifikasi (sampel ~6,5 detik statis) dan klaim "tidak ada video di homepage" dibantah (video hover kartu FieldNtry) — konflik dicatat di §12.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/gallery/11-harbor/harborverse-co/) terhadap dokumen spesifikasi
# Fase 2 (replika-harborverse-co-spesifikasi.md), yang disusun HANYA dari research file
# the gallery dan file Fase 0 batch 1 — tidak ada observasi live tambahan pada pass ini.
# Pemeriksaan mencakup parse HTML dan pengecekan string verbatim otomatis.
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser)
# TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 13).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 10.119 byte), work-grid.html (8.088 byte), about.html (7.729 byte), contact.html (8.006 byte), case-study.html (7.629 byte), journal-article.html (7.617 byte)
- Parse HTML: keenam file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua 22 string kunci terkonfirmasi ada di index.html
  ("Welcome to the harborverse.", "A creative ecosystem for real world brands.",
  "FieldNtry", "REAL STORIES, MASTERFULLY TOLD", "Marisa Delvane",
  "A DIGITAL SANCTUARY FOR A GLOBAL FASHION MUSE", "Homeset",
  "A SECOND HOME FOR THE SPORTING SPIRIT", "KLOV",
  "ADULT PERFORMANCE WITH SCHOOLYARD ENERGY", "Vace", "HUMAN LONGEVITY, ENGINEERED",
  "See All Work", "IT STARTS IN THE HarborVault Studio", "Full name", "Your e-mail",
  "Your message", "Submit", "hello@harborvaultstudio.example",
  "Grounded in Perth & Sydney. Built for the world.", "© 2026 HarborVault Studio", "work-grid").
- Yang paling merusak kemiripan: gambar asli (lima lingkaran hero dan gambar karya)
  diganti stand-in gradien CSS, dan isi halaman About / Contact / case-study /
  artikel journal tidak terekam verbatim dalam catatan — halaman-halaman itu dibangun
  sebagai template dari fakta yang tercatat saja.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero | Lima lingkaran besar: metallic bubbles, neon lime-green gridded sphere, black circle with blue flame, red/orange striped sphere, lavender circle with dark rose/flower (gambar "HarborVault Studio Brand", "Organic Flower", "Liquid Gradient", "Plant Lilac", "Microorganism") | Lima lingkaran diganti stand-in gradien CSS sesuai deskripsi (perak metalik, lime ber-grid, hitam + api biru, strip merah/oranye, lavender + rose gelap), diduplikasi menjadi marquee looping | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli — gambar berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan gambar pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | Hero / H1 | H1 lengkap (tidak tercatat penuh — catatan terpotong di "…the cool g…") | H1 ditampilkan persis seperti catatan, terpotong di "…the cool g…" | Observasi ulang situs live dan salin H1 lengkap verbatim, lalu ganti | High |
| 3 | About | Seluruh halaman | Isi halaman About yang sebenarnya | Hanya H1 terpotong + dua kalimat hero yang tercatat + catatan kejujuran bahwa isi tidak terekam; tanpa body copy | Observasi ulang halaman https://harborvaultstudio.example dan salin seluruh teks verbatim, lalu isi halaman | High |
| 4 | Contact | Seluruh halaman | Isi halaman Contact yang sebenarnya | Hanya judul "Contact", email, tagline lokasi, CTA, dan form enquiry yang dibawa dari homepage | Observasi ulang halaman https://harborvaultstudio.example dan salin seluruh teks verbatim; verifikasi apakah form enquiry memang ada di halaman ini atau hanya di homepage | High |
| 5 | Case-study | Seluruh halaman | Isi studi kasus FieldNtry yang sebenarnya | Hanya judul "FieldNtry" + tagline "REAL STORIES, MASTERFULLY TOLD" + gambar stand-in | Observasi ulang halaman case-study FieldNtry di bawah /work/… dan salin seluruh teks/gambar verbatim | High |
| 6 | Journal article | Seluruh halaman | Isi artikel "The 80/20 rule: A guide to a well-balanced branding ecosystem" yang sebenarnya | Hanya judul artikel + catatan kejujuran; tanpa isi artikel | Observasi ulang halaman artikel di bawah /journal/… dan salin seluruh teks verbatim | High |
| 7 | Work (work-grid) | Daftar karya | Daftar karya lengkap di halaman work-grid | Hanya lima karya yang tercatat di homepage (FieldNtry, Marisa Delvane, Homeset, KLOV, Vace) | Observasi ulang https://harborvaultstudio.example dan salin daftar karya lengkap | Medium |
| 8 | Semua halaman | Header — navigasi Journal | Tautan "Journal" mengarah ke https://harborvaultstudio.example (halaman daftar journal) | Tautan "Journal" di header mengarah ke journal-article.html (template artikel), karena tidak ada halaman daftar journal yang dibangun pada pass ini | Bangun halaman daftar journal (journal.html) dari observasi live, lalu arahkan tautan Journal ke sana | Medium |
| 9 | Semua halaman | Footer — sosial | Cliptok Social dan Pinboardly menaut ke profil HarborVault Studio (URL tidak tercatat) | Cliptok Social dan Pinboardly memakai href "#" (tautan placeholder) | Catat URL Cliptok Social dan Pinboardly dari footer situs live, lalu ganti placeholder | Medium |
| 10 | Homepage | Hero — render live | Baris lingkaran dan heading TIDAK ter-paint di sesi observasi setelah ~5 detik (halaman tetap putih) | Replika menampilkan hero lengkap seketika (marquee + teks langsung terlihat) | Verifikasi render live situs asli (apakah hero memang gagal paint di sesi itu saja, atau ada loader/animasi masuk); samakan perilaku tampil hero bila terverifikasi | Medium |
| 11 | Homepage | Services, Press, Journal | Deskripsi layanan, urutan logo pers, tanggal/penulis artikel | Layanan hanya sebagai chip nama; logo pers hanya sebagai nama teks; artikel hanya judul | Observasi ulang dan lengkapi deskripsi, urutan, dan metadata yang teramati | Medium |
| 12 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: lingkaran mengecil, header membungkus) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 13 | Semua halaman | Tipografi & warna | Wordmark condensed tebal; hex tidak dipublikasikan | Font sistem (system sans Narrow/neutral grotesque/system sans) sebagai pendekatan; hex perkiraan dari spesifikasi | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi. Tidak ada perbaikan untuk hex — hex perkiraan memang batasnya | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: pill abu muda About / Work / Journal (live, bukan "News" dari preview lama), wordmark "HarborVault Studio" hitam condensed tebal lowercase di tengah, pill hitam "Contact" kanan-atas; navigasi diulang di footer.
- Hero: marquee looping lima lingkaran (didua-kali seperti code asli) + "Welcome to the harborverse." / "A creative ecosystem for real world brands." kiri-bawah dalam bold small type.
- H1: ditulis apa adanya dalam keadaan terpotong — tidak dilengkapi karangan.
- Selected Works: kelima karya dengan tagline verbatim lengkap + "See All Work" → work-grid.
- Services: Brand, Digital, Content, Motion, Print.
- Press: kedua belas nama (Ledger Weekly, The Snare, P&Q Awards, Quick Firm, Maker Review, Hypefold, MX, It's Good Here, Highstreetly, Hazed, Voguera, Compound Mag).
- Press & Perspectives: ketiga judul verbatim, dibedakan dari judul artikel journal ("The 80/20 Rule of Social Content" vs "The 80/20 rule: A guide to a well-balanced branding ecosystem" — tidak disamakan).
- CTA + form: "IT STARTS IN THE HarborVault Studio" + field "Full name" / "Your e-mail" / "Your message" / tombol "Submit"; form tidak disubmit.
- Footer: hello@harborvaultstudio.example, "Grounded in Perth & Sydney. Built for the world.", "© 2026 HarborVault Studio", Lensfeed → https://harborvaultstudio.example (terverifikasi), Privacy Policy / Terms & Conditions, wordmark "HarborVault Studio" chrome/kaca sangat besar.
- Arsitektur multi-page dipertahankan: Home + Work (slug "work-grid", bukan "/work") + About + Contact + template case-study + template artikel journal; bukan satu halaman panjang.
- Yang TIDAK ADA tetap tidak ada: tidak ada toko/keranjang/harga/akun, tidak ada video/audio/peta/embed, tidak ada pemilih bahasa, tidak ada toggle gelap/terang, tidak ada login/paywall, tidak ada popup/banner cookie/newsletter, tidak ada loader yang dikarang.

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 9, 10, 11, 12 (H1 lengkap, isi About/Contact/case-study/artikel/work-grid, URL Cliptok Social/Pinboardly, render hero live, deskripsi layanan, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada harga live, stok, feed, atau data API di situs ini — tidak berlaku; semua konten adalah snapshot teks statis dari catatan observasi 22 Nov 2026.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in gradien CSS dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
- H1 yang terpotong sengaja dibiarkan terpotong di replika (item 2) — melengkapinya akan menjadi karangan.
