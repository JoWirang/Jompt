# LAPORAN PERBEDAAN — Replika vs Situs Asli: Alder Systems Group
# URL: https://aldersystemsgroup.example
# JENIS SITUS: Company profile / brand landing page (brand makanan pedas, oleh Honest Pantry Foods)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (3 gerakan terdokumentasi, 3 belum teramati).
# Revisi 23 Nov 2026: §8A animasi diperbarui dari observasi live batch 24 (9 gerakan terdokumentasi, 8 belum teramati; klaim loader lama TIDAK terverifikasi — load seketika tanpa preloader, hero tanpa autoplay; teks marquee lengkap terverifikasi).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/cssda/09-aldersystemsgroup-said/aldersystemsgroup-example/)
# terhadap dokumen spesifikasi Fase 2
# (replika-aldersystemsgroup-example-spesifikasi.md) dan berkas observasi
# (cssda-research-2026-11-22.md bagian 9; cssda-fase-0-batch1-2026-11-22.md bagian 09),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan
# LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini
# — itu sisa pekerjaan yang tercatat di bawah (item 15). Semua perbedaan di bawah ini
# adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, ~19 KB), scandal-pages.html, our-story.html
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("SCANDALOUSLY SPICY SNACKS", "SCANDALOUSLY SPICY", "TASTE THE SCANDAL",
  "Taste the scandal", "Jumbo roasted peanuts", keempat nama flavours grid,
  kedelapan nama produk, klaim "7g protein, 2g fiber, 2g carbs" / "Wing flavoured" /
  "Vegan" / "Keto" / "XL Virginia peanuts", "It was a religious experience",
  "So good, I felt guilty", "Your new favorite way to procrastinate",
  "The science of spice", "image too spicy! CENSORED",
  "our spicy selves are on the shelves", marquee lengkap
  "GLUTEN FREE • VEGAN INGREDIENTS • ZERO… • PLANT-BASED PROTEIN • NO ARTIFICIAL FLAVORS",
  menu HOME / SCANDAL PAGES / OUR STORY / PRESS / CONTACT US, "OUR PRODUCTS",
  "Alder Systems Group").
- Yang paling merusak kemiripan: karakter kacang, pack produk, dan foto artikel diganti
  stand-in bentuk/gradien (tidak bisa disalin mentah — berhak cipta); isi halaman
  Scandal Pages dan Our Story tidak terekam sehingga hanya berupa marker; dan sejumlah
  teks (display section kuning, 2 testimoni, 2 judul artikel, label newsletter) tidak
  terekam sehingga ditandai marker, bukan dikarang.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero, section kuning, flavours grid | Karakter kacang raksasa berkacamata oranye, kacang melayang, pack produk (foto/gambar asli) | Karakter kacang, kacang melayang, dan pack diganti stand-in SVG/gradien (siluet kacang + kacamata oranye, pack bentuk) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli — gambar berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan gambar pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Scandal Pages | Seluruh halaman | Halaman /scandal-pages (terverifikasi ada) dengan isi artikel | Hanya heading "SCANDAL PAGES" + marker "[Page content not captured verbatim…]" — isi halaman tidak dibangun | Observasi ulang halaman /scandal-pages dan salin isinya verbatim, lalu bangun halamannya | High |
| 3 | Our Story | Seluruh halaman | Halaman /our-story (pola URL, tidak diverifikasi satu per satu) dengan isi cerita brand | Hanya heading "OUR STORY" + marker "[Page content not captured verbatim…]" — isi halaman tidak dibangun | Observasi ulang halaman /our-story (verifikasi URL-nya juga) dan salin isinya verbatim, lalu bangun halamannya | High |
| 4 | Homepage | Section kuning | Display type putih raksasa + pack produk | Pack stand-in ada; display type diganti marker "[Huge white display text in this yellow section was not captured verbatim…]" | Observasi ulang section kuning dan salin teks display-nya verbatim, lalu ganti marker dengan teks asli | High |
| 5 | Homepage | Testimoni | 4 testimoni dengan teks lengkap | 2 teks verbatim ("It was a religious experience", "So good, I felt guilty"); 2 kartu berisi marker "[Testimonial 3/4 text not captured verbatim…]" | Observasi ulang section testimoni dan salin teks ke-3 dan ke-4 verbatim (beserta attribution bila ada), lalu ganti marker | High |
| 6 | Homepage | Section artikel "Scandal Pages" | 4 artikel dengan judul lengkap (+ tanggal/author/ringkasan) | 2 judul verbatim ("Your new favorite way to procrastinate", "The science of spice"); 2 kartu berisi marker "[Article 3/4 title not captured verbatim…]"; tanpa tanggal/author/ringkasan | Observasi ulang section artikel dan salin judul ke-3 dan ke-4 verbatim (beserta tanggal/author/ringkasan bila tampil), lalu ganti marker | High |
| 7 | Homepage | Loader | Preloader frame cream membulat + border pink-salmon + logo tengah + "100%" kiri-bawah; di sesi ini MACET di 100% karena gambar hero gagal dimuat | Loader menghitung 0→100% lalu menghilang (perilaku yang dimaksud) | Tidak ada perbaikan — perilaku macet di 100% adalah kegagalan muat sesi observasi, bukan perilaku yang dimaksud. Bila situs asli ternyata memang menahan loader sampai aset termuat, samakan dengan menahan loader sampai hero termuat | Medium |
| 8 | Homepage | Hero | Hero live tidak ter-render penuh di sesi ini (gambar hero besar gagal dimuat); tampilan yang dimaksud diambil dari CSSDA capture | Hero dibangun dari CSSDA capture (latar salmon, headline, karakter kacang stand-in, kacang melayang parallax, marquee) | Verifikasi ulang hero live saat situs termuat penuh (posisi headline vs karakter, jumlah/posisi kacang melayang, letak marquee) dan samakan | Medium |
| 9 | Homepage | Flavours grid vs Our Products | Tercatat grid 4 produk (Ancho Kimchi, Nashville Hot Chicken, Buffalo, Lemon Pepper) DAN daftar 8 produk (Original, Mango Habanero, Strawberry Reaper, Pineapple Jalapeno, Raspberry Chipotle, Blueberry Ghost, Blackberry Serrano, Cranberry Cayenne) — hubungan keduanya belum pasti | Replika membangun keduanya sebagai dua section terpisah (grid 4 setelah intro "Taste the scandal"; section "Our Products" 8 produk) | Observasi ulang: apakah grid 4 dan daftar 8 adalah satu section yang sama atau dua section berbeda, dan urutan section yang benar; samakan struktur bila berbeda | Medium |
| 10 | Homepage | Blok "image too spicy! CENSORED" | Blok interaktif — model interaksi persisnya tidak terekam | Blok tampil dengan teks "image too spicy! CENSORED"; klik tidak melakukan apa pun | Observasi ulang interaksi blok ini (klik/hover: apa yang berubah/tampil) dan samakan model interaksinya | Medium |
| 11 | Semua halaman | Header — tombol search pink | Tombol search pink ada di nav; perilaku kliknya tidak teramati | Tombol ada; klik tidak melakukan apa pun | Observasi ulang perilaku tombol search (membuka overlay/panel pencarian?) dan samakan | Medium |
| 12 | Semua halaman | Header — Press / Contact Us | Menu PRESS dan CONTACT US ada di nav (URL pola /press, /contact-us, tidak diverifikasi satu per satu); halaman Press dan Contact Us tidak dibangun pada pass ini | Tautan nav mengarah ke /press dan /contact-us (pola asli) — halaman itu tidak ada di folder replika sehingga tautan tidak resolve secara lokal | Bangun halaman Press dan Contact Us dari observasi (atau, bila di luar scope, catat sebagai halaman yang belum direplikasi) | Medium |
| 13 | Homepage | Footer — newsletter | Signup newsletter ada di footer (tidak disubmit); field, label, dan teks tombol tidak terekam | Form email + tombol berlabel marker "[newsletter button label not captured]" | Observasi ulang footer dan salin label field + teks tombol verbatim, lalu ganti marker | Medium |
| 14 | Semua halaman | Tipografi | Display condensed extra-bold + sans kecil; tidak ada nama font yang dipublikasikan | Font sistem (Arial Narrow/grotesque Condensed/Impact + grotesque/Arial) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 15 | Semua halaman | Warna | Hex adalah perkiraan visual dari screenshot/capture | Replika memakai hex perkiraan yang sama dari spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 16 | Homepage | Marquee | Butir "ZERO…" tercatat terpotong dengan elipsis di sumber observasi | Marquee memakai "ZERO…" persis seperti tercatat | Observasi ulang marquee dan salin butir lengkapnya bila terbaca (kemungkinan "ZERO SUGAR" atau sejenis — JANGAN dikarang sebelum terverifikasi) | Low |
| 17 | Homepage | Responsif | Layout tablet/mobile tidak teramati; ukuran viewport observasi tidak tercatat | Replika punya fallback responsif dasar (media query: grid 2 kolom, menu disembunyikan di bawah 900 px) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Loader: frame cream membulat, border pink-salmon, logo "Alder Systems Group" tengah, persen kiri-bawah.
- Header: nav bar putih, logo di tengah, menu HOME / SCANDAL PAGES / OUR STORY / PRESS / CONTACT US, tombol hitam "OUR PRODUCTS" (href "#" ke section), tombol search pink.
- Hero: latar pink salmon, "SCANDALOUSLY SPICY SNACKS" putih ultra-bold condensed raksasa, karakter kacang berkacamata oranye (stand-in), kacang melayang parallax, strip marquee "GLUTEN FREE • VEGAN INGREDIENTS • ZERO… • PLANT-BASED PROTEIN • NO ARTIFICIAL FLAVORS" (dengan "ZERO…" persis seperti tercatat, tidak dikarang).
- Section kuning: latar kuning cerah + pack produk (stand-in).
- Intro + flavours grid: "Taste the scandal", "Jumbo roasted peanuts", 4 produk (Ancho Kimchi, Nashville Hot Chicken, Buffalo, Lemon Pepper), klaim "7g protein, 2g fiber, 2g carbs", "Wing flavoured", "Vegan", "Keto", "XL Virginia peanuts".
- Our Products: 8 produk (Original, Mango Habanero, Strawberry Reaper, Pineapple Jalapeno, Raspberry Chipotle, Blueberry Ghost, Blackberry Serrano, Cranberry Cayenne).
- Testimoni: 2 teks verbatim yang terekam ("It was a religious experience", "So good, I felt guilty"); 2 lainnya ditandai marker, bukan dikarang.
- Section artikel: 2 judul verbatim yang terekam ("Your new favorite way to procrastinate", "The science of spice"); 2 lainnya ditandai marker, bukan dikarang.
- Blok "image too spicy! CENSORED" tampil dengan teks verbatim.
- CTA "OUR PRODUCTS" tampil dan menaut ke section produk.
- Footer: signup newsletter (tidak disubmit — form replika juga tidak mengirim ke mana pun), "our spicy selves are on the shelves", "SCANDALOUSLY SPICY" raksasa, "TASTE THE SCANDAL".
- Yang TIDAK ADA tetap tidak ada: tidak ada keranjang, checkout, harga jual, form kontak, popup, banner cookie, akun/login, pagination, video player, audio, peta, penampil 3D, pengalih bahasa, atau toggle gelap/terang.

## Sisa pekerjaan verifikasi
18. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final — terutama untuk hero (item 8) dan struktur section produk (item 9).
19. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 10, 11, 12, 13, 16, 17 (isi Scandal Pages/Our Story/Press/Contact Us, teks display kuning, testimoni 3–4, judul artikel 3–4, interaksi CENSORED dan search, label newsletter, butir marquee "ZERO…", layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada yang teramati — konten tercatat statis.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 1).
- Hero live tidak ter-render penuh di sesi observasi (gambar hero gagal dimuat; loader macet di 100%) — tampilan hero yang dimaksud diambil dari CSSDA capture, bukan render live, dan dicatat sebagai perbedaan (item 7, 8).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 17), bukan ditebak.
