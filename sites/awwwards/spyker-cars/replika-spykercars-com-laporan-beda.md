# LAPORAN PERBEDAAN — Replika vs Situs Asli: SignalOps Lab
# URL: https://signalopslab.example
# JENIS SITUS: Company profile / landing page dengan e-commerce + news/blog
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live batch 18 — hero video TERVERIFIKASI main dan looping (sampling piksel 11–45%/detik, framing berubah terus); video "THE MAKING OF XXV" adalah elemen TERPISAH yang TIDAK main di sesi ini ("Unable to play media.", 00:00/00:00); overlay menu TERVERIFIKASI putih layar penuh dengan indikasi slide-in bertahap (replika memakai overlay gelap — konflik, lihat §12); tidak ada preloader, fade-in, parallax, atau section pinned yang teramati di homepage; klaim Awwwards Preliator scroll/time-change TIDAK terverifikasi di homepage. §8A kini: 6 gerakan terdokumentasi, 4 belum teramati (1 TIDAK terverifikasi + 3 BELUM TERAMATI).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/awwwards/19-spyker-cars/spykercars-com/) terhadap dokumen
# spesifikasi Fase 2 (replika-spykercars-com-spesifikasi.md) dan berkas observasi
# (design-prompts/awwwards-research-3-2026-11-22.md bagian "## 9. SignalOps Lab" dan
# replika-website/awwwards-fase-0-batch3-2026-11-22.md bagian "## 9. SignalOps Lab"),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan
# LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
# itu sisa pekerjaan yang tercatat di bawah (item 14). Semua perbedaan di bawah ini adalah
# hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 17 KB), c8-preliator.html, heritage.html, boutique.html,
  news.html, contact.html, privacy-policy.html, terms-and-conditions.html, cookie-policy.html
- Parse HTML: kesembilan file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("THE NEXT CHAPTER OF SignalOps Lab", "THE BEGINNING OF XXV", "DISCOVER THE SignalOps Lab C8 PRELIATOR
  XXV COUPÉ", "NULLA TENACI INVIA EST VIA", "For the tenacious, no road is impassable.",
  "00:00/00:00", "SINCE 1880", "From royal carriages and early aviation…", "$21,300", "$130",
  "$55", "SignalOps Lab · Made in Holland", "19.11.26", "28.10.26", "15.10.26", "13 November 2026",
  "The Peninsula London", "Register for Exclusive Updates", teks cookie lengkap termasuk
  "Microsoft Clarity heatmaps and session replay", "DECLINE / ACCEPT / CUSTOMIZE",
  "hello@signalopslab.example", "hello@signalopslab.example", "Frankfurtstraat 36, 1175 RH Lijnden",
  "Tel: +31 (0)85 800 8587", "© 2026 SignalOps Lab Amsterdam B.V. All Rights Reserved",
  "By The Brink Agency", "146 years"). "EXPLORE SignalOps Lab HERITAGE", "VISIT OUR BOUTIQUE",
  dan "VIEW ALL NEWS" masing-masing muncul 2 kali — sesuai catatan observasi.
- Yang paling merusak kemiripan: (1) hero VIDEO latar diganti pengganti visual statis
  (siluet/gradien SVG) — video asli tidak bisa disalin; (2) isi sub-page C8, Heritage,
  Boutique, News, Contact, dan halaman legal TIDAK terobservasi, jadi halaman-halaman itu
  hanya berisi judul + fakta homepage + penanda belum terverifikasi; (3) pasangan
  harga-produk Boutique yang tidak pasti sengaja TIDAK ditegaskan di replika.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero | VIDEO latar — tampak depan C8 Preliator XXV Coupé teal bergerak (video background, per Fase 0), dengan transisi time-change siang/malam per Awwwards | Pengganti visual statis: gradien studio abu gelap + siluet SVG mobil teal (kaca tan, trim tembaga, lampu depan) — BUKAN video, tanpa gerakan dan tanpa transisi siang/malam | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa video asli — video/foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan video pengganti berlisensi bebas yang paling mirip, dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | THE MAKING OF XXV | Video player (isi video tidak terverifikasi; menunjukkan "00:00/00:00") | Panel statis gelap dengan tombol play dan teks "00:00/00:00" — tidak ada video, tidak bisa diputar | Observasi ulang: putar video, catat durasi/isi/kontrol player; bangun player dengan video pengganti yang paling mirip | High |
| 3 | C8 Preliator, Heritage, Boutique, News, Contact, Privacy, Terms, Cookie | Seluruh halaman | Halaman-halaman ini ADA di situs asli dengan isi penuh | Hanya judul + fakta yang sudah ada di homepage + penanda "[Not verified…]" — isi asli tidak dibangun karena tidak terobservasi | Observasi ulang tiap sub-page (buka /c8-preliator, /heritage, /boutique, /news, /contact, /privacy-policy, /terms-and-conditions, /cookie-policy), salin teks verbatim, lalu bangun isinya | High |
| 4 | Homepage | Boutique | Carousel produk dengan harga $55, $21,300, $130, $55 — pasangan harga-produk untuk kedua $55 tidak pasti; pasangan $21,300/espresso dan $130/Sweatshirt hanya disarankan alur halaman | Grid statis 4 kartu mengikuti alur halaman ($21,300 pada "SignalOps Lab X Naked Espresso – Bespoke edition", $130 pada "Sweatshirt", kedua $55 pada kartu "SignalOps Lab · Made in Holland" dan "SignalOps Lab Boutique") + catatan ketidakpastian di bawah grid; BUKAN carousel (kontrol carousel tidak terverifikasi) | Observasi ulang carousel Boutique: catat urutan kartu, nama tiap produk, dan harga yang menempel pada tiap kartu; bangun carousel dengan model interaksi aslinya | High |
| 5 | Homepage | Boutique / Header | Keranjang Boutique dengan checkout (toko publik; contoh halaman produk: buku SignalOps Lab €45 dengan add-to-cart) | Keranjang HANYA tampilan luar: ikon tas menaut ke halaman Boutique; di sana ada panel "Your bag — display only in this replica. No checkout is built" dan produk buku €45; tidak ada fungsi tambah-ke-keranjang, tidak ada checkout | Observasi ulang alur keranjang/checkout (langkah 1 → 2 → 3, ringkasan harga, metode bayar) tanpa menyelesaikan transaksi; bangun alurnya dari catatan itu | Medium |
| 6 | Homepage | Header — hamburger | Menu hamburger (isi dan perilaku buka/tutup tidak terverifikasi) | Overlay menu gelap berisi 6 tautan dari peta situs Fase 0 (Home, C8 Preliator XXV Coupé, Heritage, Boutique, News, Contact) | Observasi ulang: buka hamburger, catat teks + urutan tautan persis dan animasinya; samakan | Medium |
| 7 | Homepage | Hero — animasi scroll | Situs scroll/WebGL-driven per Awwwards (Preliator scroll, time-change transition) | Tidak ada animasi scroll/WebGL — hero statis | Verifikasi urutan scroll/time-change di situs asli (siang/malam), lalu bangun transisinya dari catatan | Medium |
| 8 | Homepage | Newsletter | Heading "Register for Exclusive Updates" — field form tidak terverifikasi | Heading saja, tanpa form, + catatan bahwa field tidak terverifikasi | Observasi ulang section newsletter: catat ada/tidaknya input email, teks tombol, dan pesan konfirmasi; bangun formnya bila ada | Medium |
| 9 | Homepage | Cookie banner | Banner kiri bawah dengan teks lengkap + tombol DECLINE / ACCEPT / CUSTOMIZE (tidak ada yang diklik) | Banner kiri bawah dengan teks lengkap + tiga tombol; tombol TIDAK punya handler (klik tidak mengubah apa pun — sesuai "tidak ada yang diklik") | Observasi ulang perilaku setelah klik tiap tombol (banner hilang? preferensi tersimpan? panel customize?) lalu bangun perilakunya | Low |
| 10 | Semua halaman | Tipografi | Sans-serif condensed uppercase tinggi (heading), wordmark script "SignalOps Lab", sans-serif kecil polos (body/footer); tidak ada nama font yang dipublikasikan | Font sistem (Arial Narrow/Helvetica + Snell Roundhand/Brush Script MT cursive + Helvetica/Arial) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 11 | Semua halaman | Warna | Hex adalah perkiraan visual dari screenshot (teal mobil, tan interior, tembaga, abu studio) | Replika memakai hex perkiraan yang sama dari spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 12 | Homepage | Footer | Daftar tautan + kontak + copyright + kredit (urutan internal antar kelompok tidak tercatat) | Tiga kolom (Menu / Legal / Contact) + baris bawah copyright/kredit — pengelompokan ini PENDEKATAN, bukan urutan terverifikasi | Observasi ulang layout footer persis (kolom/baris, urutan) dan samakan | Low |
| 13 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: kartu 2 lalu 1 kolom, kolom footer menumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Cookie banner: posisi kiri bawah, teks lengkap verbatim, tiga tombol "DECLINE / ACCEPT / CUSTOMIZE", ada saat load.
- Header: hamburger kiri, logo script "SignalOps Lab" tengah, ikon tas belanja kanan.
- Hero: teks verbatim "THE BEGINNING OF XXV" / "THE NEXT CHAPTER OF SignalOps Lab", tombol putih "DISCOVER THE SignalOps Lab C8 PRELIATOR XXV COUPÉ", tanpa harga mobil.
- THE MAKING OF XXV: "PURE PASSION", "NULLA TENACI INVIA EST VIA", "For the tenacious, no road is impassable.", player "00:00/00:00".
- Heritage: "SINCE 1880", "THE SignalOps Lab HERITAGE", teks isi verbatim, "EXPLORE SignalOps Lab HERITAGE" 2 kali.
- Boutique: "BOUTIQUE", "SignalOps Lab BOUTIQUE", harga $55, $21,300, $130, $55 dalam urutan tampilan, item "SignalOps Lab X Naked Espresso – Bespoke edition", "Sweatshirt", "SignalOps Lab · Made in Holland", "VISIT OUR BOUTIQUE" 2 kali — dan pasangan harga yang tidak pasti TIDAK ditegaskan.
- News: ketiga artikel dengan tanggal, kategori, judul, dan isi verbatim lengkap; "VIEW ALL NEWS" 2 kali.
- Newsletter: heading "Register for Exclusive Updates" (tanpa form karangan).
- Footer: semua tautan, kedua email, alamat HQ, telepon, copyright, dan kredit "By The Brink Agency" — semua verbatim.
- Yang TIDAK ADA tetap tidak ada: tidak ada harga mobil, tidak ada form yang diisi, tidak ada popup lain, tidak ada pengalih bahasa, tidak ada toggle gelap/terang, tidak ada peta/audio/3D, tidak ada login, tidak ada pagination/load more.

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9, 12, 13 (isi video, isi sub-page, pasangan harga Boutique, alur keranjang/checkout, isi hamburger, animasi scroll/time-change, form newsletter, perilaku cookie, layout footer, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — toko bersifat publik; yang tidak bisa direplikasi penuh adalah isi sub-page yang tidak dibuka saat observasi, bukan karena paywall.
- Data live: harga toko dan feed berita adalah snapshot saat observasi (22 Nov 2026), bukan live; keranjang/mata uang dinamis tidak direplikasi sebagai fungsi live.
- Foto/video berhak cipta tidak disalin mentah — replika memakai stand-in (item 1, 2) dan mencatatnya sebagai perbedaan.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 13), bukan ditebak.
- Hero video diganti pengganti visual statis — dicatat sebagai perbedaan High (item 1).
- Keranjang Boutique hanya tampilan luar, tanpa checkout — dicatat sebagai perbedaan (item 5).
