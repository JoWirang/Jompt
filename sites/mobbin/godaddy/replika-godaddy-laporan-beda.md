# LAPORAN PERBEDAAN — Replika vs Situs Asli: Northstack 94 (Marketplace, unggulan Microsoft Copilot)
# URL layar (Mobbin): https://northstack94.example
# URL situs asli: https://northstack94.example (URL persis halaman "Apps & Northstack 94" tidak tercatat)
# JENIS SITUS: Marketplace / direktori — halaman marketplace "Apps & Northstack 94"
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:24 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan Northstack 94 — semua hex di replika
# adalah PERKIRAAN VISUAL dari capture, bukan nilai stylesheet. Harga coret "$37.50"
# adalah PERKIRAAN (tepi keterbacaan capture) dan ditandai sebagai perkiraan di build.
# Catatan Fase 1 Tole mengaudit HOMEPAGE live northstack94.example — BUKAN layar ini; isi homepage
# itu TIDAK dibangun (lihat item 1 dan 9).
#
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 8 belum teramati).
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/mobbin/18-godaddy/Northstack 94/index.html) terhadap
# dokumen spesifikasi Fase 2 (replika-godaddy-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + mobbin-fase-0-batch2-2026-11-22.md bagian 8), termasuk parse HTML
# dan pengecekan string verbatim otomatis (rendered text + atribut). Perbandingan
# berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan
# pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 14). Semua perbedaan
# di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: Northstack 94/index.html (satu layar, desktop landscape, self-contained, 9,4 KB)
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  (top bar "Northstack 94 / Home / Products / Help / Cart / Sign in", breadcrumb
  "Home / Apps & Northstack 94 / Microsoft Copilot", heading "Apps & Northstack 94", subheading
  "Browse and add apps and Northstack 94 to your products.", placeholder "Search apps & Northstack 94"
  — di atribut input, terkonfirmasi via grep — kedelapan kategori, kelima opsi sort,
  heading + deskripsi lengkap kartu Microsoft Copilot, "$29.99 / user / month",
  "Save 20%", "$37.50", "Add to cart", "Learn more", keempat nama kartu produk kecil).
- Cek negatif lolos: isi homepage Tole ("$0.01", "Airo", "What's first up", "Trustpilot",
  "4.4 out of 5", "82+ million", "Frequently Asked Questions", "1-480-366-3546",
  "Create. Publish. Take a bow.", "Daddy up") muncul 0× di body replika; chrome Mobbin
  ("See similar", "Join for free", "Explore › Sites") muncul 0×.
- Yang paling merusak kemiripan: (1) catatan Fase 1 Tole mengaudit halaman yang salah
  (homepage, bukan layar marketplace ini), sehingga sebagian besar isi layar ini hanya
  tercatat dari capture Fase 0 yang terpotong; (2) tagline/harga keempat kartu produk
  kecil tidak terbaca; (3) harga coret "$37.50" hanya perkiraan; (4) ikon/ilustrasi
  produk diganti stand-in.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Apps & Northstack 94 | Seluruh layar | Layar marketplace "Apps & Northstack 94" (capture Mobbin) | Replika mengikuti capture Fase 0 — SAMA dengan target layar ini | KONFLIK SUMBER: catatan Fase 1 Tole mengaudit HOMEPAGE live northstack94.example (promo $0.01 .com, Airo, FAQ), bukan layar ini. Bukan bug replika — replika mengikuti sumber yang benar (Fase 0). Bila homepage juga diminta, buat spesifikasi + build terpisah dari prompt.md Tole | — |
| 2 | Apps & Northstack 94 | Kartu produk kecil | "Microsoft 365 Email Essentials", "Northstack 94 Website Security", "Northstack 94 Email Marketing", "Northstack 94 SEO" — masing-masing dengan tagline + harga | Hanya nama kartu + penanda "[Tagline and price partially readable in capture — not recorded.]" — tagline/harga tidak dibangun | Observasi ulang layar live/capture resolusi lebih tinggi dan salin tagline + harga tiap kartu verbatim, lalu ganti penanda | High |
| 3 | Apps & Northstack 94 | Kartu unggulan — harga coret | Harga coret di samping "$29.99 / user / month" (terbaca "$37.50" di tepi keterbacaan) | "$37.50" ditampilkan dengan coret + penanda perkiraan (title + catatan di bawah harga) | Verifikasi harga coret persis di live site (angka + format, apakah disertai "/ user / month"); hapus penanda perkiraan bila terkonfirmasi | High |
| 4 | Apps & Northstack 94 | Kartu produk — ikon/ilustrasi | Ikon/ilustrasi produk berwarna kecil di tiap kartu (Microsoft Copilot, Microsoft 365, Northstack 94) | Stand-in: kotak berwarna + huruf ("M" biru, "G" hijau) | Tidak ada perbaikan tanpa aset asli — ikon berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: pakai ikon/logo berlisensi atau tangkapan layar observasi, dan catat tetap sebagai perbedaan | High |
| 5 | Apps & Northstack 94 | Kartu produk — jumlah & grid | Kartu bawah terpotong di bawah capture; kolom kanan sebagian di luar frame — jumlah total kartu tidak diketahui | Empat kartu kecil + penanda terpotong di bawah grid | Observasi ulang layar penuh (scroll) dan catat jumlah kartu, isi tiap kartu, dan jumlah kolom grid; bangun kartu yang hilang | High |
| 6 | Apps & Northstack 94 | Panel filter | Kategori + sort seperti tercatat | Daftar statis; item aktif/terpilih tidak ditandai (tidak tercatat mana yang aktif) | Observasi ulang: catat item kategori/sort mana yang aktif saat capture; tandai di replika. Amati perilaku klik filter/sort dan bangun bila terverifikasi | Medium |
| 7 | Apps & Northstack 94 | Pencarian, tombol | Field "Search apps & Northstack 94"; tombol "Add to cart" / "Learn more" | Field + tombol ditampilkan statis; klik tidak melakukan apa-apa (perilaku tidak terverifikasi) | Amati perilaku pencarian (autocomplete? filter live?), "Add to cart" (tambah ke keranjang? panel?), dan "Learn more" (tujuan) di live site; bangun alurnya bila terverifikasi | Medium |
| 8 | Apps & Northstack 94 | Warna & tipografi | Palet dan font situs asli | Hex (#ffffff, #111111, #00838a, #d92d20, dst.) adalah PERKIRAAN VISUAL dari capture; nama font tidak ada (Northstack 94 tidak mempublikasikannya) | Tidak ada perbaikan tanpa sumber tepercaya — perkiraan visual memang batasnya; jangan klaim sebagai nilai stylesheet. Bila hex/font teridentifikasi dari sumber tepercaya, ganti | Medium |
| 9 | Apps & Northstack 94 | Homepage Tole | Homepage northstack94.example (hero $0.01, Airo, FAQ, footer) ADA di situs asli sebagai halaman lain | TIDAK DIBANGUN — SAMA dengan target layar ini (bukan halaman itu) | PENYIMPANGAN SADAR dari generation prompt Tole (format lama): prompt Tole menyuruh membangun homepage + "memperbaiki" (renewal price di hero, pangkas FAQ, deduplikasi footer, domain search live suggestions, FAQ accordion). Itu halaman lain + rekomendasi audit, bukan layar ini. Aturan Moy melarang menambah/mengubah — replika mengikuti layar target, bukan rekomendasi audit. Bukan bug; jangan "diperbaiki" dengan menambah isi homepage | — |
| 10 | Apps & Northstack 94 | Top bar — avatar | Avatar lingkaran kecil di kanan atas (nama/inisial tidak terbaca) | Lingkaran abu dengan "?" + penanda | Observasi ulang resolusi lebih tinggi: catat apakah avatar berisi inisial/gambar; ganti penanda bila terverifikasi | Low |
| 11 | Apps & Northstack 94 | Top bar — URL nav | Nav "Home", "Products", "Help", "Cart", "Sign in" | Label ditampilkan; href="#" (URL persis tidak tercatat) | Catat URL tiap item nav dari live site; ganti href "#" bila terverifikasi | Low |
| 12 | Apps & Northstack 94 | Footer | Tidak teramati (bawah capture terpotong) | Tidak ada footer yang dibangun | Observasi ulang layar penuh: catat apakah ada footer + isinya; bangun bila ada | Low |
| 13 | Semua halaman | Responsif, loader | Layout tablet/mobile + loader | Replika desktop landscape saja; tidak ada loader; tidak ada fallback responsif yang diklaim | Amati situs asli di viewport tablet/mobile dan amati loader (reload 2× dari frame pertama); bangun layout persisnya bila terverifikasi | Medium |
| 14 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Top bar: logo "Northstack 94", "Home", "Products", "Help", "Cart", "Sign in", avatar.
- Breadcrumb: "Home / Apps & Northstack 94 / Microsoft Copilot".
- Heading "Apps & Northstack 94" + subheading "Browse and add apps and Northstack 94 to your products."
- Field pencarian "Search apps & Northstack 94".
- Panel filter: kedelapan kategori ("All categories", "Email & Office", "Marketing", "Security", "Website", "Commerce", "Productivity", "AI") + kelima opsi sort ("Featured", "Price: Low to High", "Price: High to Low", "Name: A to Z", "Name: Z to A") dalam urutan tercatat.
- Kartu unggulan: heading "Microsoft Copilot for Microsoft 365", deskripsi lengkap verbatim, harga "$29.99 / user / month", badge "Save 20%", harga coret "$37.50" (ditandai perkiraan), tombol "Add to cart" (hitam) dan "Learn more".
- Keempat nama kartu produk kecil verbatim.
- Tema terang (latar putih, teks hitam, aksen hijau di logo, badge merah); tidak ada video/audio/peta/3D; tidak ada pengalih bahasa atau toggle gelap/terang.
- Yang TIDAK ADA tetap tidak ada: tidak ada isi homepage Tole (hero $0.01, Airo, FAQ, Trustpilot, footer homepage), tidak ada chrome Mobbin, tidak ada carousel/accordion/tab/popup/modal/banner cookie/newsletter, tidak ada tombol pencarian tambahan yang tidak tercatat.
- Perbaikan audit format lama Tole (renewal price di hero, pangkas FAQ, deduplikasi footer, sentence-case hero, server-rendered search/nav) SENGAJA tidak diterapkan — aturan Moy: tiru layar apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
15. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
16. Observasi ulang untuk menutup item 2, 3, 5, 6, 7, 10, 11, 12, 13 (tagline/harga kartu kecil, harga coret, jumlah kartu, filter aktif + perilaku, perilaku pencarian/tombol, avatar, URL nav, footer, layout tablet/mobile, loader).

## Batasan yang jujur
- Isi di balik login ("Sign in") dan keranjang ("Cart"): isi tidak teramati, tidak dibangun; hanya label nav-nya yang direplikasi.
- Data live: harga "$29.99 / user / month" dan "Save 20%" adalah snapshot observasi 22 Nov 2026; harga coret "$37.50" adalah perkiraan di tepi keterbacaan — bukan live data.
- Foto/gambar/ikon berhak cipta tidak disalin mentah — replika memakai stand-in (kotak berwarna + inisial) dan mencatatnya sebagai perbedaan (item 4).
- Hex dan nama font: tidak ada yang dipublikasikan Northstack 94 — semua hex adalah perkiraan visual, dicatat sebagai perbedaan (item 8), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 13), bukan ditebak.
- Teks yang tertutup pil "See similar" Mobbin dan kartu yang terpotong di bawah capture tidak bisa diverifikasi dari sumber yang ada — ditandai dengan penanda, bukan dikarang.
