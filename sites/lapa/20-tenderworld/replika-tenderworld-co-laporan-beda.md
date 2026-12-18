# LAPORAN PERBEDAAN — Replika vs Situs Asli: Alba Botanicals North
# URL: https://albabotanicalsnorth.example
# JENIS SITUS: e-commerce (toko studio produk)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov: §8A direvisi dari observasi live 23 Nov 2026 (inspeksi animasi Fase 2 batch 30) — 8 gerakan terdokumentasi, 5 belum teramati; situs terverifikasi praktis statis saat diam (dua screenshot 5 detik identik, tanpa preloader, tanpa pinned/parallax/marquee, section press grid statis); tidak ada klaim animasi lama yang terbantah.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/lapa/20-albanorth/albanorth-co/) terhadap dokumen
# spesifikasi Fase 2 (replika-albanorth-co-spesifikasi.md) dan berkas observasi
# (lapa-research-2-2026-11-22.md §10, lapa-fase-0-batch2-2026-11-22.md §10), termasuk
# parse HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
# itu sisa pekerjaan yang tercatat di bawah (item 12). Semua perbedaan di bawah ini
# adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage/toko, ~17 KB), poetry-camera.html (halaman detail
  produk verse camera, ~4 KB)
- Parse HTML: kedua file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di build
  ("objects for your inner child", "$699", "$349", "black friday sale · free U.S.
  shipping above $200", "sold out", "let the robots do the boring stuff",
  "Alba Botanicals North is a product studio based in northport and harborview",
  "promptable instant camera that writes poems, and more.",
  "made with rowan mallory & ezra shin kale", "glowstone lamp · 3-stone edition",
  "3d-printed base $119 $99", "walnut base $139 $129", "sculpt and order your own
  custom stacking lamp.", "business poetry for business customers.",
  "modular stacking lamp. stack it, spin it, style it.", "get newsletter updates",
  "subscribe →", "occasional letters about what we're making, who we're making it
  with, and early access to drops.", "read past letters", dan kedelapan kutipan pers
  verbatim). Kartu 5-stone TIDAK diberi harga dan TIDAK diberi tombol add-to-cart —
  benar, sesuai situs live.
- Yang paling merusak kemiripan: foto asli (hero + foto produk + logo outlet pers)
  diganti stand-in SVG/gradien (tidak bisa disalin mentah — berhak cipta), dan harga
  adalah snapshot 22 Nov 2026, bukan harga live.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero, Shop | Foto asli: gadis berlari di ladang bunga (hijau/kuning, bunga merah, gaun biru muda, kain pink/putih); foto produk: kamera putih-merah, tiga batu bercahaya di base walnut, bowl lamp oranye, empat kamera custom, lima batu bertumpuk | Semua foto diganti stand-in SVG/gradien (siluet figur berlari di gradien ladang bunga; bentuk kamera/batu sederhana) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | Press | Kutipan pers ditampilkan dengan logo outlet (Swift Ledger, The Margin, TechBeat, Lens Planet, Maker Journal, Ping Pong Daily, GadgetScope, Device Weekly) | Nama outlet ditulis sebagai teks; logo outlet tidak direplikasi | Ganti nama outlet teks dengan logo outlet bila logo berlisensi bebas tersedia; bila tidak, tetap sebagai teks dan catat sebagai perbedaan | Medium |
| 3 | Homepage | Shop — harga | Harga sale live (bisa berubah): verse camera $699 → $349; 3-stone from $119 → $99; base 3D-printed $119/$99, walnut $139/$129 | Harga dibangun sebagai snapshot 22 Nov 2026 (statis) | Tidak ada perbaikan dalam replika statis ini — harga live hanya bisa diverifikasi ulang di situs asli pada tanggal baru dan snapshot diperbarui dengan tanggalnya | Medium |
| 4 | Homepage | Shop — Autumn Moon | Kartu "autumn moon" menaut ke customiser ("customize now") | Tautan "customize now" hanya tampil (href "#"); customiser tidak dibangun | Observasi ulang customiser Autumn Moon (langkah, harga, hasil) lalu bangun sesuai observasi; jangan dikarang | Medium |
| 5 | Detail produk | verse camera | Halaman detail produk asli (isi di luar fakta kartu homepage tidak tercatat) | Hanya dibangun dari fakta kartu homepage: nama, badge "free shipping", harga $699 → $349, deskripsi, "made with rowan mallory & ezra shin kale", tombol "add to cart" | Observasi ulang halaman detail verse camera (galeri, deskripsi panjang, varian, review, produk terkait) lalu lengkapi; jangan dikarang | Medium |
| 6 | Semua halaman | Footer — Policies | Tautan "shipping", "returns", "warranty", "privacy" menuju halaman Policies | Tautan hanya tampil (href "#"); isi halaman Policies tidak dibangun | Observasi ulang halaman Policies dan bangun isinya verbatim; URL persisnya tidak tercatat — jangan ditebak | Medium |
| 7 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (kartu menumpuk di layar sempit) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 8 | Homepage | Warna & tipografi | Hex adalah perkiraan visual; typeface menurut Lapa: Generic Sans, Georgia, Display Serif; berat font tidak terverifikasi spesifik | Replika memakai hex perkiraan yang sama dan font sistem (Generic Sans/Helvetica/Arial + Georgia) sebagai pendekatan | Bila nama/berat font teridentifikasi dari sumber tepercaya, samakan; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 9 | Homepage | Shop — badge | Warna/latar badge sale ("free shipping", "$20 off", "now available") tidak terverifikasi di catatan | Badge dibangun sebagai pill putih dengan teks gelap (perkiraan netral) | Amati warna badge asli dan samakan bila berbeda | Low |
| 10 | Homepage | Newsletter | Form email (required) + "subscribe →"; perilaku setelah submit tidak terverifikasi | Form tidak mengirim ke mana-mana (submit dicegah) | Benar sesuai spesifikasi (tidak disubmit saat observasi = jangan dibangun alurnya). Bila alur konfirmasi terverifikasi, tambahkan | Low |
| 11 | Homepage | Nav/footer — href | Href persis tautan "photo feed" dan halaman Policies tidak terverifikasi di catatan | "photo feed" dan tautan Policies memakai href "#" (tautan mati); email memakai mailto:hello@albabotanicalsnorth.example | Verifikasi href asli tiap tautan dan ganti "#" dengan URL yang benar; jangan ditebak | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Top bar: latar hitam, teks putih, "black friday sale · free U.S. shipping above $200" verbatim.
- Hero: logo "Alba Botanicals North" kiri-atas (lowercase, serif lembut, putih); nav kanan-atas "about", "newsletter", "photo feed", "hello@albabotanicalsnorth.example"; h1 tengah "Alba Botanicals North"; overlay "objects for your inner child"; link "shop ↓" gaya tulisan tangan.
- Shop: kelima kartu dengan teks verbatim lengkap — verse camera ($699 dicoret → $349, badge "free shipping", "promptable instant camera that writes poems, and more.", "made with rowan mallory & ezra shin kale", "add to cart"); glowstone Lamp 3-stone (badge "$20 off", "from $119" dicoret → "$99", "modular stacking lamp.", "made to order in northport, ships within 1 week.", "made with amelia lund", base selector 3D-printed $119/$99 pressed + walnut $139/$129, "add to cart"); Autumn Moon (badge "now available", "sculpt and order your own custom stacking lamp.", "made with jonah pell", "customize now", tanpa harga dan tanpa add-to-cart); verse camera custom batch ("business poetry for business customers.", "inquire", tanpa harga dan tanpa add-to-cart); glowstone Lamp 5-stone ("modular stacking lamp. stack it, spin it, style it.", "made with amelia lund", "sold out" — TANPA harga dan TANPA add-to-cart).
- Base selector: state pressed pada "3d-printed base"; mengklik opsi memindahkan state pressed dan mengubah harga yang tampil — model interaksi selector dipertahankan, bukan diubah.
- Press: judul "our work in the press" + kedelapan kutipan verbatim dengan outletnya.
- About: seluruh paragraf huruf kecil dipertahankan verbatim, ditandatangani "Kerin".
- Newsletter: "get newsletter updates", textbox email (required), tombol "subscribe →", teks "occasional letters about what we're making, who we're making it with, and early access to drops.", link "read past letters".
- Footer: "shipping", "returns", "warranty", "privacy", "hello@albabotanicalsnorth.example" — tanpa copyright/alamat/kredit tambahan yang dikarang.
- Yang TIDAK ADA tetap tidak ada: tidak ada loader, tidak ada pencarian/filter/sort, tidak ada keranjang/checkout sungguhan, tidak ada popup, banner cookie, pengalih bahasa, toggle gelap/terang, video player, audio, peta, 3D, pagination, atau tombol "back to top".

## Sisa pekerjaan verifikasi
12. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
13. Observasi ulang untuk menutup item 4, 5, 6, 7, 11 (customiser Autumn Moon, isi halaman detail verse camera, halaman Policies, layout tablet/mobile, href tautan).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: harga sale dan status stok/sold-out adalah snapshot 22 Nov 2026 di replika ini — harga live di situs asli bisa sudah berubah; bukan harga permanen.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 1, 2).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 7), bukan ditebak.
