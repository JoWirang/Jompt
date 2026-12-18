# LAPORAN PERBEDAAN — Replika vs Asli: SynthDrive Lab
# Mobbin: https://synthdrivelab.example
# Live: https://synthdrivelab.example — DIBLOKIR Cloudflare
# JENIS: SATU SCREEN aplikasi iOS — SynthDrive Lab (BUKAN website)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 6 belum teramati).
# Catatan: hex adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/mobbin/18-ifood/index.html) terhadap dokumen
# spesifikasi Fase 2 (replika-ifood-spesifikasi.md) dan berkas sumber
# (mobbin-research-2-2026-11-22.md §6 dan mobbin-fase-0-batch2-2026-11-22.md §18),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan
# berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK
# dilakukan pada pass ini — dan untuk screen ini TIDAK MUNGKIN dilakukan dari
# jaringan/browser ini karena synthdrivelab.example diblokir Cloudflare (lihat item 8).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi,
# bukan tebakan.

## Ringkasan
- File replika: index.html (SATU screen portrait, ~13 KB, self-contained)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Restaurantes", "Mercados", "Farmácias", "Moedas", "Promoções", "Bebidas",
  "Cupons", "Gourmet", "É TUDO PRA MIM", "tudo por R$ 0,99", "SynthDrive Lab já!",
  "almoço no precinho por até R$ 25", "entrega grátis aqui",
  "vem que aqui tem promoções", "Farmácias com…", "Ver mais", "Início",
  "Busca", "Pedidos", "Perfil", "9:41").
- Yang paling merusak kemiripan: semua foto makanan asli diganti stand-in
  gradien/siluet (tidak bisa disalin mentah — berhak cipta), dan sebagian screen
  terpotong di capture asli sehingga isinya memang tidak bisa direplika.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Screen | Grid kategori, banner hero, tile promo | Foto asli: burger, tas belanja, kotak farmasi, koin emas, tas merah, botol, tiket hijau, piring sushi/udang, dua flatbread isi, piring, burger+minuman | Semua foto diganti stand-in gradien/siluet (dengan emoji/simbol sederhana sebagai penanda ikon) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Screen | Banner hero kedua | Banner merah kedua, terpotong di tepi kanan capture — isinya tidak terbaca | Strip merah polos di tepi kanan (tanpa teks/gambar) | Observasi ulang dari sumber yang menampilkan banner kedua secara penuh; isi dengan konten aslinya. Jangan mengarang isi banner | High |
| 3 | Screen | Tile promo keempat | Tile merah keempat terpotong — hanya "cu… até R$…" yang terbaca | Tile merah terpotong dengan teks "cu… até R$…" persis seperti teramati | Observasi ulang untuk membaca copy lengkap tile keempat; ganti teks terpotong dengan teks lengkapnya | High |
| 4 | Screen | Listing apotek | Listing apotek di bawah heading "Farmácias com…" terpotong di tepi bawah — isinya tidak terbaca | Kartu abu-abu polos terpotong di tepi bawah (tanpa teks/nama apotek) | Observasi ulang untuk membaca isi listing; isi kartu dengan nama/detail apotek yang teramati. Jangan mengarang nama apotek | High |
| 5 | Screen | Baris atas — alamat | Alamat pengiriman diburamkan/di-grey-out di capture — tidak bisa dibaca | Bar abu-abu blur tanpa teks | Tidak ada perbaikan tanpa sumber yang menampilkan alamatnya (alamat adalah data pribadi pengguna capture — kemungkinan besar memang tidak bisa diperoleh). Biarkan blur | Medium |
| 6 | Screen | Status bar | "9:41" di kiri; isi sisi kanan (sinyal/Wi-Fi/baterai) tidak dicatat dalam research | Hanya "9:41" di kiri; sisi kanan kosong | Amati capture ukuran penuh dan catat isi sisi kanan status bar; tambahkan bila teramati | Low |
| 7 | Screen | Tipografi | Sans-serif seperti tampak di capture; tidak ada nama font yang dipublikasikan Mobbin | Font sistem (-apple-system/Helvetica/Arial) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 8 | Screen | Warna | Hex adalah perkiraan visual dari screenshot | Replika memakai hex perkiraan yang sama dari spesifikasi (putih, abu pucat ~#F5F5F5, merah ~#EA1D2C) | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 9 | Screen | Interaksi (tile, bel, carousel, tab bar) | Perilaku ketuk tiap elemen tidak teramati — capture statis | Replika statis; tidak ada handler interaksi | Tidak ada perbaikan dari capture ini — butuh observasi aplikasi live, yang saat ini tidak bisa diakses (situs diblokir; aplikasi iOS tidak dibuka) | Low |
| 10 | Screen | Kapitalisasi "por/POR" | Konflik kecil antar sumber: research Fase 1 menulis "tudo por R$ 0,99" dan "almoço no precinho por até R$ 25"; file Fase 0 menulis "tudo POR R$ 0,99" dan "almoço no precinho POR R$ 25" (tanpa "até") | Replika mengikuti research Fase 1 ("tudo por R$ 0,99", "almoço no precinho por até R$ 25") | Cek ulang capture Mobbin ukuran penuh: apakah "por" tampil kapital semua dan apakah kata "até" ada pada tile pertama; samakan dengan yang teramati | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Status bar: "9:41".
- Baris atas: alamat diburamkan + chevron, ikon bel di kanan.
- Grid kategori 4 × 2: kedelapan label verbatim dalam urutan yang benar
  ("Restaurantes", "Mercados", "Farmácias", "Moedas" / "Promoções", "Bebidas",
  "Cupons", "Gourmet"), tile abu-abu pucat, label kecil bold hitam.
- Titik carousel: pill gelap + dua titik di bawah grid.
- Banner hero merah: "É TUDO PRA MIM" kecil di kiri atas, "tudo por R$ 0,99"
  putih bold sangat besar, badge "SynthDrive Lab já!", banner kedua terpotong di kanan.
- Tile promo merah: "almoço no precinho por até R$ 25", "entrega grátis aqui",
  "vem que aqui tem promoções", tile keempat "cu… até R$…" terpotong.
- Heading section: "Farmácias com…" hitam kecil + tautan merah "Ver mais".
- Listing apotek terpotong di bawah (tanpa karangan isi).
- Tab bar bawah: "Início" (rumah, aktif hitam), "Busca" (kaca pembesar),
  "Pedidos" (struk), "Perfil" (orang).
- Layout portrait satu screen ponsel, tanpa frame ponsel.
- Yang TIDAK ADA tetap tidak ada: tidak ada logo SynthDrive Lab besar, kolom pencarian,
  form, keranjang, checkout, popup, banner cookie, header/footer web, video,
  peta, 3D, pengalih bahasa, toggle gelap/terang, FAB, lencana angka pada bel.
- Semua teks Bahasa Portugis verbatim — tidak diterjemahkan, tidak diperbaiki,
  angka/harga tidak diubah ("R$ 0,99", "R$ 25" adalah snapshot 22 Nov 2026).

## Sisa pekerjaan verifikasi
11. Perbandingan berdampingan LIVE tidak mungkin dilakukan pada pass ini:
    synthdrivelab.example diblokir Cloudflare ("Sorry, you have been blocked",
    Ray ID a5e6eea47f8885bc; reload 2x dengan jeda 30 detik tetap sama; tidak
    ada checkbox/puzzle/tombol untuk diselesaikan). Lakukan bila blokir
    terangkat atau bila aplikasi iOS dapat dibuka dan diamati langsung.
12. Observasi ulang capture Mobbin ukuran penuh untuk menutup item 6 dan 10
    (isi sisi kanan status bar; kapitalisasi "por/POR" dan kata "até") dan
    item 2, 3, 4 (isi banner kedua, tile keempat, listing apotek — bila ada
    sumber/capture yang menampilkannya penuh).

## Batasan yang jujur
- Situs live diblokir Cloudflare — SynthDrive Lab tidak bisa dimuat/diverifikasi;
  replika meniru capture Mobbin SAJA.
- Data promo (harga "R$ 0,99", "R$ 25") adalah snapshot 22 Nov 2026, bukan live.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in
  gradien/siluet dan mencatatnya sebagai perbedaan (item 1).
- Perilaku interaksi dan ukuran layar lain tidak teramati — ditulis
  "unverified" di spesifikasi, bukan ditebak.
- Isi di balik login/paywall: tidak dapat ditentukan dari satu capture ini.
