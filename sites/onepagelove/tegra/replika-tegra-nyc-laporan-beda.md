# LAPORAN PERBEDAAN — Replika vs Situs Asli: Alder Systems 254
# URL: https://aldersystems254.example
# JENIS SITUS: Company profile / landing page (satu halaman)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (3 gerakan terdokumentasi, 2 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live batch 31 (10 gerakan terdokumentasi, 3 belum teramati; klik nama layanan TERBUKTI tidak mengganti service — hanya scroll; header live tidak pinned, bertentangan dengan replika sticky).
# Catatan: hex adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/onepagelove/11-aldersystems254/aldersystems254/index.html) terhadap
# dokumen spesifikasi Fase 2 (replika-aldersystems254-spesifikasi.md) dan berkas observasi
# (onepagelove-research-2-2026-11-22.md, section "=== 1. Alder Systems 254 ==="), termasuk parse
# HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini
# — itu sisa pekerjaan yang tercatat di bawah (item 9). Semua perbedaan di bawah ini
# adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, ~21 KB)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("A stronger interior starts here", "We provide construction, joinery and fit-out
  services for interior projects in NYC and London.", "What sets us apart", kelima
  pernyataan manifesto, "Crafted down to the last detail.", kesepuluh layanan,
  ke-26 alamat proyek, "Let's talk about your project.",
  "Get a tailored quote in 48 hours. We'll discuss scope, timeline and budget.",
  "+1 (347) 555-0111", "hello@aldersystems254.example", "77 Yarrow Place, New York, NY 10027",
  "Chat on WhatsApp", "Send Request", "© 2026 Alder Systems 254 Construction. All rights reserved.").
- Yang paling merusak kemiripan: foto interior asli diganti stand-in gradien/siluet
  (tidak bisa disalin mentah — berhak cipta), dan pemicu pergantian sorotan/foto
  Services tidak terverifikasi (scroll vs siklus berwaktu).

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero, Services, Projects | Foto asli: foto interior gelap dengan pekerja di atas tangga (hero), foto tiap trade (services), foto tiap proyek | Semua foto diganti stand-in gradien/siluet (panel gradien + siluet tangga/pekerja di hero) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | Services | Sorotan merah + foto berganti saat scroll; apakah dipicu posisi scroll atau siklus berwaktu TIDAK DITENTUKAN; tidak diuji klik | Replika memakai pemicu scroll: layanan yang paling dekat dengan tengah viewport menjadi aktif (merah) dan fotonya tampil | Observasi ulang: klik nama layanan dan amati apakah sorotan/foto berubah; amati juga apakah foto berganti sendiri tanpa scroll. Samakan pemicunya dengan yang teramati | High |
| 3 | Homepage | Projects | Kartu proyek dengan foto interior masing-masing (beberapa foto masih "pending" saat observasi) | Kartu memakai panel gradien generik yang sama untuk semua proyek (foto tiap proyek tidak terekam) | Observasi ulang tiap kartu proyek dan catat foto/isi tiap kartu; ganti stand-in dengan deskripsi/pengganti yang sesuai | Medium |
| 4 | Homepage | Contact — form | Form penawaran dengan field Name, Email, Project type, Budget, Message, tombol "Send Request" | Form tampil lengkap; submit dicegah (tidak ada pengiriman sungguhan) dan tidak ada pesan sukses/error | Benar sesuai spesifikasi (perilaku sukses tidak terverifikasi = jangan dibuat). Bila perilaku sukses/error terverifikasi, tambahkan | Medium |
| 5 | Homepage | Header — tombol "Let's build" | Catatan riset bertentangan: di satu tempat tombol disebut hitam, di tempat lain disebut merah | Replika memakai hitam (mengikuti catatan layout) | Observasi ulang warna tombol "Let's build" dan samakan; lihat spesifikasi section 12 item (3) | Medium |
| 6 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: nav disembunyikan, grid jadi satu kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 7 | Homepage | Header — menu | Tautan "Why Alder Systems 254, Services, Projects, Contact" (observasi live); Fase 0 mencatat "About #about" | Replika memakai label observasi live dengan anchor #why-aldersystems254 / #services / #projects / #contact | Observasi ulang label dan href anchor menu; samakan bila berbeda | Low |
| 8 | Semua halaman | Tipografi | Sans-serif sangat besar, heavy, rapat, all-caps untuk headline; sans-serif biasa untuk isi; tidak ada nama font yang terverifikasi | Font sistem (Helvetica/Arial) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 9 | Semua halaman | Warna | Hex adalah perkiraan visual dari screenshot | Replika memakai hex perkiraan yang sama dari spesifikasi (merah ~#E30613) | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: sticky, wordmark "Alder Systems 254" kiri, tautan "Why Alder Systems 254" / "Services" / "Projects" / "Contact", tombol "Let's build" kanan.
- Hero: headline "Alder Systems 254" / "A stronger interior starts here", baris label "NYC · LONDON", "Since 2017", "1 team · 10 trades", "Licensed & Insured", "Alder Systems 254", kalimat pengantar verbatim, tanpa tombol CTA di hero.
- Manifesto: blok merah solid dengan teks putih, label "WHY Alder Systems 254", headline "What sets us apart", kelima pernyataan bernomor 01–05 verbatim lengkap.
- Services: label "SERVICES", headline "Crafted down to the last detail.", kesepuluh layanan tampil sekaligus (BUKAN accordion), satu layanan disorot merah pada satu waktu, foto besar di samping yang berganti mengikuti layanan aktif.
- Projects: label "PROJECTS", headline "Projects", strip horizontal yang bisa di-scroll berisi ke-26 alamat proyek verbatim berurutan.
- Contact: blok hitam, headline "Let's talk about your project.", teks penawaran verbatim, detail kontak verbatim, tombol merah "Chat on WhatsApp", form dengan field dan opsi dropdown verbatim ("Full renovation", "Partial renovation", "New build", "Commercial fit-out", "Other"), tombol merah "Send Request".
- Footer: "Alder Systems 254 — A stronger interior starts here.", kolom Services / Company / Contact, "© 2026 Alder Systems 254 Construction. All rights reserved.", "Instagram" dan "LinkedIn".
- Yang TIDAK ADA tetap tidak ada: tidak ada halaman terpisah, login/paywall, video/audio/peta/3D/embed, pengalih bahasa, toggle gelap/terang, popup, banner cookie, newsletter, keranjang, checkout, pagination, atau tombol "back to top".

## Sisa pekerjaan verifikasi
10. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
11. Observasi ulang untuk menutup item 2, 3, 5, 6, 7 (pemicu interaksi Services, foto tiap proyek, warna tombol "Let's build", layout tablet/mobile, label/href menu).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada elemen dinamis yang tercatat di situs ini — tidak berlaku.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 1, 3).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 6), bukan ditebak.
- Href WhatsApp, Instagram, dan LinkedIn tidak terverifikasi — di replika ditulis sebagai tautan "#" (placeholder), bukan dikarang.
