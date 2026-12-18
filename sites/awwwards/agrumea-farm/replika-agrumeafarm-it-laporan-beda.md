# LAPORAN PERBEDAAN — Replika vs Situs Asli: Hearth & Mill
# URL: https://hearthmill.example
# JENIS SITUS: E-commerce / situs brand (selai, pesto, awetan Solmare; jualan via toko eksternal)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (3 gerakan terdokumentasi, 1 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live batch 22 — 7 gerakan terverifikasi, 1 klaim TIDAK terverifikasi ("SCROLL TO DISCOVER"), 2 belum teramati; DOM homepage tanpa section di bawah hero pinned (hanya 10 link produk); preloader berlatar krem, bukan burgundy.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/awwwards/13-agrumea-farm/agrumeafarm-it/) terhadap
# dokumen spesifikasi Fase 2 (replika-agrumeafarm-it-spesifikasi.md) dan berkas
# observasi (awwwards-research-3-2026-11-22.md bagian Hearth & Mill + Fase 0),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan
# berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK
# dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 13).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi,
# bukan tebakan.

## Ringkasan
- File replika: index.html (homepage), pantry.html, sliced-orange-marmalade.html
  (satu halaman produk), production.html, experience.html, about.html, contacts.html
- Parse HTML: ketujuh file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di replika
  (heading DOM "Hearth & Mill: Solmaran artisan marmalades, spreads and preserves",
  "SCROLL TO DISCOVER", "Privacy & Cookies", kesepuluh nama produk di DOM,
  "MARMELLATA DI ARANCE a fette", "Danza Antica", "Pesto Rosso", "FRAGOL…",
  "GELSI NERI", ejaan asli "Crema splamabile al pistacchio", "Bio", link menu
  HOME/PANTRY/PRODUCTION/EXPERIENCE/SHOP, tombol "Accept"/"Reject",
  https://hearthmill.example). Tidak ada string karangan yang terdeteksi
  ("spalmabile" yang diperbaiki, "MANPADS", "Our story", lorem — semuanya 0 kemunculan).
- Yang paling merusak kemiripan: (1) hero WebGL/Three.js asli diganti carousel
  stoples CSS yang digerakkan scroll dengan stoples gambar-pengganti; (2) isi
  halaman Pantry, Production, Experience, About, Contacts dan halaman produk
  TIDAK PERNAH dibuka saat observasi, jadi halaman-halaman itu di replika hanya
  berisi fakta terverifikasi + penanda "[Content not verified]" — bukan isi asli.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero | Hero WebGL full-screen (Three.js): stoples kaca 3D fotorealistis, bentuk burgundy, huruf serif oranye raksasa | Carousel stoples CSS (siluet/gradien) yang digerakkan scroll; stoples digambar dengan CSS, bukan foto | Tidak ada perbaikan yang menghilangkan perbedaan ini tanpa aset asli — foto/render 3D berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in CSS dengan render/foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Pantry, Production, Experience, About, Contacts | Seluruh halaman | Halaman-halaman ini ada dengan isi, judul, copy, dan gambar sendiri | Hanya nama halaman + penanda "[Content not verified — page not opened during observation]"; tidak ada copy/gambar asli | Observasi ulang: buka tiap halaman (/en/dispensa, /en/produzione, /en/experience, /en/chi-siamo, /en/contatti), salin teks verbatim dan deskripsikan gambar, lalu isi halaman | High |
| 3 | Halaman produk | Seluruh halaman | Halaman detail produk (mis. /en/dispensa/jam-of-blood-oranges) dengan judul, deskripsi, harga, berat, bahan, galeri | Hanya nama "Sliced Orange Marmalade", label "MARMELLATA DI ARANCE a fette" dan badge "Bio" yang terverifikasi; harga/berat/bahan ditandai "[Not recorded]" | Observasi ulang: buka halaman produk, catat harga/berat/bahan/deskripsi verbatim, lalu isi halaman | High |
| 4 | Homepage | Hero — kata latar raksasa | Kata serif oranye raksasa terpotong viewport; kata lengkapnya tidak terbaca ("PRE…" / "E·A…") | Replika menampilkan fragmen "PRE…" sebagai kata latar | Observasi ulang kata lengkapnya (mis. dengan viewport lebih lebar atau inspeksi DOM), lalu ganti fragmen dengan kata asli | High |
| 5 | Homepage | Cookie banner | Banner cookie dengan teks tentang cookie + tombol "Accept" dan "Reject" | Banner tampil dengan tombol "Accept"/"Reject", tapi isi teksnya penanda "[Cookie text not captured verbatim]" | Observasi ulang dan salin teks banner verbatim, lalu ganti penanda | Medium |
| 6 | Homepage | Top bar — tombol kanan | Tombol diamond/lingkaran burgundy di kanan atas (bentuk persisnya — diamond atau lingkaran — tidak dapat dipastikan dari catatan) | Replika memakai bentuk diamond (persegi diputar 45°) | Verifikasi bentuk persis tombol dari screenshot/situs asli dan samakan | Medium |
| 7 | Homepage | Top bar — pengalih bahasa | Pengalih IT/EN; EN aktif (pil oranye); perilaku klik dan isi versi IT tidak terverifikasi | IT/EN ditampilkan sebagai pil (EN aktif oranye) tanpa fungsi ganti bahasa | Observasi ulang perilaku klik dan isi versi IT (/it), lalu bangun pengalih yang berfungsi | Medium |
| 8 | Homepage | Menu overlay | Overlay oranye full-screen; tombol/ikon penutup persisnya tidak tercatat | Overlay oranye dengan link HOME/PANTRY/PRODUCTION/EXPERIENCE, SHOP kanan atas, About/Contacts/Shop di bawah; tombol "CLOSE" ditambahkan sebagai penutup | Verifikasi tombol/ikon penutup asli dan samakan; hapus "CLOSE" bila aslinya bentuk lain | Medium |
| 9 | Semua halaman | Tipografi | Serif kontras tinggi flared/old-style + sans-serif kecil polos; logo serif dengan ilustrasi petani berkeranjang; tidak ada nama font yang dipublikasikan | Font sistem (Georgia/Times + Helvetica/Arial) sebagai pendekatan; ilustrasi petani diganti karakter emoji petani | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; ganti ilustrasi petani dengan gambar pengganti paling mirip yang berlisensi bebas | Low |
| 10 | Semua halaman | Warna | Hex adalah perkiraan visual dari screenshot (kecuali #762530 dan #E94E1B dari palet Awwwards) | Replika memakai #762530, #E94E1B, dan krem pucat #F6F1E7 (perkiraan) | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 11 | Homepage | Hero — carousel | Carousel digerakkan scroll (stoples berbeda ke tengah, bentuk burgundy bergeser); durasi/kecepatan transisi tidak tercatat | Replika: scroll 320vh menggerakkan baris stoples; stoples tengah membesar; blob bergeser | Samakan ritme/kecepatan gerakan bila teramati lebih detail di situs asli | Low |
| 12 | Homepage | Responsif | Ukuran viewport observasi tidak tercatat; layout tablet/mobile belum terverifikasi | Replika punya fallback responsif dasar (media query ≤700px) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Preloader: layar burgundy gelap solid dengan "%" serif oranye, menghitung dari 0%.
- Top bar: pengalih IT/EN (EN aktif, pil oranye) di kiri; logo "Hearth & Mill" di tengah; tombol pil "MENU" dan tombol burgundy di kanan.
- Hero: satu hero full-screen (bukan halaman bertumpuk); stoples kaca bertutup perak, miring; bentuk burgundy besar di belakang stoples; huruf serif oranye raksasa; "Privacy & Cookies" kiri bawah; "SCROLL TO DISCOVER" tengah bawah.
- 10 nama produk di DOM, verbatim lengkap, termasuk ejaan asli "Crema splamabile al pistacchio" (tidak diperbaiki) dan label stoples "Danza Antica / Caponata Solmarana", "Pesto Rosso / Montano", "FRAGOL…", "MARMELLATA DI ARANCE a fette" + badge "Bio".
- Menu overlay: oranye terang full-screen, link serif raksasa "HOME", "PANTRY", "PRODUCTION", "EXPERIENCE" vertikal, "SHOP" kanan atas, "About", "Contacts", "Shop" di bawah.
- Cookie banner: tampil saat kunjungan, ditutup dengan "Reject" (dan "Accept").
- Interaksi: scrolling menggerakkan/memutar carousel stoples horizontal (bukan carousel klik); menu dibuka dan ditutup.
- Shop: tautan eksternal https://hearthmill.example (checkout di Hearth & Mill, bukan di domain ini).
- Yang TIDAK ADA tetap tidak ada: tidak ada section homepage lebih lanjut saat scroll; tidak ada harga/berat/bahan/keranjang/alamat di homepage; tidak ada form, newsletter, login, video, audio, peta, pagination, atau toggle gelap/terang.

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
14. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 12 (isi halaman Pantry/Production/Experience/About/Contacts, halaman produk, kata latar lengkap, teks cookie banner, bentuk tombol kanan, perilaku bahasa IT, tombol tutup menu, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di domain ini — tidak berlaku (checkout di Hearth & Mill, situs eksternal).
- Data live: tidak ada data live yang teramati; konten sebagian besar statis.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in CSS/siluet dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
- Halaman yang tidak dibuka saat observasi ditandai "[Content not verified]" di replika, bukan diisi karangan (item 2, 3).
