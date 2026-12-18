# LAPORAN PERBEDAAN — Replika vs Situs Asli: Cairn Provisions Digital (cairnprovisionsdigital.example)
# URL: https://cairnprovisionsdigital.example
# JENIS SITUS: Toko online / e-commerce (fashion brand, hosted-commerce)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (fetch 09:57 UTC, partial render) | Fase 0: 22 Nov 2026, 21:20–21:31 WIB | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (4 gerakan terdokumentasi, 9 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live Fase 2 batch 2 (autoplay slideshow DIBANTAH — tidak maju >10 detik; manual advance, mega-menu SHOP, video playlist slide terverifikasi; video FW26 belum terverifikasi).
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan/terverifikasi untuk situs ini —
# warna dan font di replika adalah pendekatan deskriptif, bukan nilai stylesheet.
# Entri galeri Godly berjudul "Cairn Provisions Digital" (pengalaman 3D cairnprovisionsdigital.example); replika ini
# mengikuti TOKO LIVE https://cairnprovisionsdigital.example bukan pengalaman 3D tersebut.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/godly/22-kidsuper-world/kidsuper-world/) terhadap
# dokumen spesifikasi Fase 2 (replika-kidsuper-world-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + godly-fase-0-batch3-2026-11-22.md §1), termasuk parse HTML dan
# pengecekan string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu
# sisa pekerjaan yang tercatat di bawah (item 14). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage), aw26.html (koleksi AW26), beis.html (koleksi VÉRO x Cairn Provisions Digital), about.html (About)
- Parse HTML: keempat file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada —
  "Free Shipping on Orders Over $150", "VÉRO x Cairn Provisions Digital Out Now", "Shop Now",
  keempat nama produk dengan harga $595.00 / $495.00 / $428.00 / $120.00 dan ukuran
  XS–XXL / S–XXL untuk dua produk pertama, "Join our email list — Get exclusive deals,
  new drops and updates", "©2026, Cairn Provisions Digital", "Terms and Policies", "AW26", "129 products",
  filter Availability/Price/Product Type/Size/Color/Artist/Collection, sort
  "Alphabetically, A-Z" dkk., kedua kutipan verbatim About (2011 + Strider/Maison Atelier Group/Apex/Paris
  Fashion Week sejak 2019), "VÉRO X Cairn Provisions Digital".
- Cek negatif lolos: 0× "Enter Cairn Provisions Digital", 0× "Skip intro", 0× quick-add / "Add to cart",
  0× "Shop Cairn Provisions Digital X Halden Motors" sebagai CTA hero, 0× "founded 2013" di build
  (satu-satunya penyebutan tahun 2013 ada di spesifikasi §12 sebagai catatan konflik, bukan di build).
- Yang paling merusak kemiripan: sebagian besar isi situs tidak terekam di kedua sumber —
  teks slide hero 2–7, seluruh homepage di bawah produk unggulan, daftar 129 produk AW26,
  isi koleksi VÉRO selain 1 produk, dan teks lengkap About — sehingga bagian itu hanya
  penanda; plus dua konflik sumber (slide 1 hero, tahun pendirian) yang diputuskan mengikuti Fase 0.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero, di bawah produk unggulan | Homepage lengkap: foto campaign full-bleed + section koleksi/story/lookbook di bawah produk unggulan | Hanya hero + 4 produk unggulan + footer; di bawahnya penanda "[Sections below the featured products were not recorded]" | Observasi ulang homepage live (scroll penuh, screenshot tiap section) dan salin tiap section verbatim, lalu bangun | High |
| 2 | Homepage | Hero slide 1 | Slide 1 live (foto campaign + teks + CTA) | "VÉRO x Cairn Provisions Digital Out Now" + "Shop Now" + stand-in blok warna (bukan foto campaign asli) | KONFLIK SUMBER: Tole (fetch 09:57 UTC) mencatat CTA "Shop Cairn Provisions Digital X Halden Motors®" + foto Halden Motors (Spanyol); Fase 0 (browser 21:20–21:31 WIB) mengamati VÉRO + "Shop Now". Build mengikuti Fase 0. Observasi ulang live untuk memastikan slide 1 saat ini (kemungkinan carousel berotasi) | High |
| 3 | Homepage | Hero slide 2–7 | Slide 2–7 dengan teks + foto campaign masing-masing | Slide 2–7 hanya penanda "[Slide N text not recorded]" + stand-in abu-abu | Observasi ulang hero dan salin teks tiap slide verbatim + deskripsikan fotonya | High |
| 4 | AW26 | Grid produk | 129 produk dengan foto, nama, harga | Hanya H1 "AW26", "129 products", kontrol filter/sort; grid produk hanya penanda (tidak ada produk yang dibangun) | Observasi halaman /collections/aw26 dan catat produk (nama, harga, foto) — minimal produk di atas fold — lalu bangun gridnya | High |
| 5 | VÉRO x Cairn Provisions Digital | Grid produk | Koleksi collab lengkap (jumlah item tidak tercatat) | Hanya 1 produk terekam (Trunk Check-In Roller, $428.00); sisanya penanda | Observasi halaman koleksi VÉRO dan catat semua produk + jumlah total + URL persis halaman | High |
| 6 | About | Teks | Teks About penuh | Dua kutipan verbatim (pembuka 2011 + kalimat Strider/Maison Atelier Group/Apex/Paris Runway Week 2019) + penanda untuk teks di antaranya | Observasi ulang /pages/about dan salin teks lengkap verbatim, lalu ganti penanda | High |
| 7 | Semua halaman | Foto/gambar | Foto campaign + foto produk asli (store CDN) | Stand-in blok warna + label deskriptif di semua gambar | Tidak ada perbaikan tanpa gambar asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: gunakan mockup atau gambar generated dengan komposisi dan pencahayaan serupa
| 8 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Warna pendekatan deskriptif (putih kertas hangat, hitam, blok warna cat pada stand-in); font sistem sans bold untuk display | Tidak ada perbaikan tanpa sumber tepercaya — tidak ada hex/nama font yang dipublikasikan (Tole menyatakan eksplisit). Jangan klaim sebagai nilai stylesheet. Bila hex/font teridentifikasi dari sumber tepercaya, ganti | Medium |
| 9 | Semua halaman | Header — logo, perilaku scroll | Wordmark Cairn Provisions Digital; perilaku header saat scroll | Wordmark teks "Cairn Provisions Digital" (bentuk logo persis tidak tercatat); header statis (perilaku scroll tidak tercatat) | Observasi ulang header: bentuk logo persis + fixed/menyusut/hilang saat scroll | Medium |
| 10 | Semua halaman | Search / Account / Cart | Panel/drawer search, halaman akun, isi keranjang | Hanya tautan teks "Search / Account / Cart" (href "#", isi tidak dibangun) | Observasi isi panel search, halaman akun (dari luar, tanpa login), dan drawer keranjang; bangun tampilannya sebatas yang teramati | Medium |
| 11 | Semua halaman | Footer — sosial, tombol signup | Tautan sosial (platform persis) + tombol signup email (label persis) | Tautan sosial hanya penanda "[Social links — platforms not recorded]"; tombol signup "Join" (label mengikuti wording "Join our email list", BUKAN label terverifikasi) | Observasi ulang footer: nama platform sosial + label tombol signup + placeholder field email persis | Low |
| 12 | Homepage | Produk — ukuran, quick-add | Ukuran produk 3–4; ada/tidaknya quick-add di kartu produk | Ukuran produk 3–4 ditandai "[Sizes not recorded]"; TIDAK ADA quick-add (sesuai fetch — tidak ada yang terekam) | Observasi ulang kartu produk: ukuran tiap produk + apakah ada quick-add/add-to-cart saat hover/klik | Low |
| 13 | Semua halaman | Responsif, loader | Layout tablet/mobile live; loader (bila ada) | Fallback responsif dasar (media query: grid 4→2→1 kolom, nav disembunyikan ≤900px) — layout ini ASUMSI, bukan hasil observasi; tidak ada loader | Amati situs asli di viewport tablet/mobile + reload 2× untuk loader; bangun layout persisnya; hapus asumsi fallback | Medium |
| 14 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Bar pengumuman: "Free Shipping on Orders Over $150".
- Header/nav: SHOP, COLLABS, WORLD, search, account, cart; isi menu SHOP (New Arrivals, All, Outerwear, Tops, Bottoms, Shirts, Accessories, Sale + 11 koleksi/collab), COLLABS (VÉRO x Cairn Provisions Digital, Cairn Provisions Digital x Stella Marlowe, Cairn Provisions Digital x Strider), WORLD (ABOUT, RUNWAY, STORES, ARTISTS, LOOKBOOKS, MUSIC, FILM).
- Hero: carousel 7 slide dengan indikator bernomor 1–7; slide 1 "VÉRO x Cairn Provisions Digital Out Now" + "Shop Now" (mengikuti Fase 0).
- Produk unggulan: 4 nama produk verbatim dengan harga snapshot 22 Nov 2026 ($595.00 / $495.00 / $428.00 / $120.00) dan ukuran XS–XXL / S–XXL untuk dua produk pertama.
- AW26: H1 "AW26", tanpa paragraf intro, "129 products", filter Availability/Price/Product Type/Size/Color/Artist/Collection, sort Featured/Most relevant/Best selling/A–Z/Z–A/Price/Date.
- About: H1 "ABOUT" + dua kutipan verbatim (didirikan Rory Delane 2011; Strider/Maison Atelier Group/Apex + Paris Runway Week sejak 2019).
- Footer: TANPA heading kolom; "©2026, Cairn Provisions Digital", Account, Contact, Terms and Policies, "Join our email list — Get exclusive deals, new drops and updates".
- Tema terang; Inggris saja; USD ($); tidak ada toggle gelap/terang; tidak ada pemilih bahasa/mata uang.
- Yang TIDAK ADA tetap tidak ada: tidak ada testimonial/quote, tidak ada video/audio/peta/3D di toko, tidak ada paragraf intro AW26, tidak ada heading kolom footer, tidak ada quick-add, tidak ada popup/banner cookie, tidak ada pengalaman 3D Cairn Provisions Digital (paint-reveal, jukebox, ruangan) di replika toko.
- Penyimpangan SADAR dari generation prompt Tole (format lama): prompt Tole merekomendasikan MENAMBAH entry "Enter Cairn Provisions Digital", tombol "Skip intro — Enter the store", quick-add, story strip "Brooklyn-born, painted by hand, worn everywhere", dan membangun SATU halaman yang menggabungkan toko + World sebagai hero. Itu rekomendasi audit, bukan situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK menerapkan satu pun rekomendasi itu. Bukan bug; jangan "diperbaiki" dengan menambahkannya.

## Sisa pekerjaan verifikasi
15. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
16. Observasi ulang untuk menutup item 1–6 dan 9–13 (sisa homepage, slide hero 2–7 + konflik slide 1, daftar produk AW26/VÉRO, teks lengkap About, logo + perilaku header, search/account/cart, footer sosial + tombol signup, ukuran produk 3–4, layout tablet/mobile, loader).

## Batasan yang jujur
- Isi di balik login: tautan "Account" tidak dibuka — isi akun tidak teramati, tidak dibangun; hanya tautan headernya yang direplikasi.
- Data live: harga/stok adalah snapshot 22 Nov 2026 (kisaran carousel $95–$950; AW26 = 129 item), bukan nilai live.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in blok warna + label deskriptif, dan mencatatnya sebagai perbedaan (item 7).
- Tidak ada hex atau nama font yang dipublikasikan — warna/font replika adalah pendekatan deskriptif, dicatat sebagai perbedaan (item 8), bukan diklaim terverifikasi.
- Pengalaman imersif Cairn Provisions Digital (cairnprovisionsdigital.example, Lowfloor Studio — paint-reveal, ruangan, jukebox) tidak diamati secara visual di kedua sumber dan tidak dibangun; deskripsinya hanya dicatat di spesifikasi §8/§12 supaya tidak dicampur dengan toko.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 13), bukan ditebak.
- Godly detail page tidak bisa dibuka 22 Nov 2026 (redirect ke another gallery domain); tidak ada skor/deskripsi galeri Godly yang terverifikasi.
