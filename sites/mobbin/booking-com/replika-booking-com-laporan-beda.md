# LAPORAN PERBEDAAN — Replika vs Situs Asli: ridgelinetrails.example (ridgelinetrails.example)
# URL layar Mobbin: https://ridgelinetrails.example
# URL situs live: https://ridgelinetrails.example
# JENIS SITUS: Marketplace / direktori — travel booking (homepage pencarian)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:22 WIB |
# Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL dari capture Mobbin, bukan nilai stylesheet.
# Yang direplikasi adalah SATU LAYAR homepage 1440×900 seperti di capture Mobbin,
# bukan seluruh situs ridgelinetrails.example.
#
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 8 belum teramati).
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/mobbin/24-booking-com/booking-com/index.html)
# terhadap dokumen spesifikasi Fase 2 (replika-booking-com-spesifikasi.md) dan kedua
# berkas sumber (prompt.md Tole + mobbin-fase-0-batch3-2026-11-22.md), termasuk parse
# HTML dan pengecekan string verbatim otomatis (rendered-text). Perbandingan
# berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK
# dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 15).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi,
# bukan tebakan.

## Ringkasan
- File replika: booking-com/index.html (satu layar homepage, ~9,5 KB)
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di
  index.html ("ridgelinetrails.example", "USD", "List your property", "Register", "Sign in",
  keenam tab "Stays, Flights, Flight + Hotel, Car rental, Attractions, Airport taxis",
  "Find your next stay", "Search deals on hotels, homes, and much more...",
  "Where are you going?", "Check-in date — Check-out date",
  "2 adults · 0 children · 1 room", "Search", "Continue your search",
  "Toronto, Canada, Apr 10 — Apr 13, 2 adults", "Popular destinations",
  "Travellers love these destinations", "Toronto, Canada", "New York, United States",
  "Los Angeles, United States", "San Francisco, United States", "Trending destinations",
  "Most popular choices for travellers from Canada", "Montreal, Canada",
  "Banff, Canada", "Browse by property type", "Explore stays in Toronto, Canada",
  "Hotels", "Apartments", "Resorts", "Villas", "Cabins",
  "About ridgelinetrails.example", "Terms & conditions", "How We Work",
  "Privacy & Cookie Statement", "Help Center").
- Cek negatif lolos: TIDAK ADA banner Black Friday (0× "Black Friday"), TIDAK ADA section
  deals/Genius (0× "Genius", 0× "Promotions, deals"), TIDAK ADA layar profil akun
  (0× "My Account"), TIDAK ADA "I'll reserve" — semua itu hanya ada di catatan Tole,
  tidak terlihat di capture Fase 0, dan sengaja tidak dibangun.
- Yang paling merusak kemiripan: (1) foto destinasi asli diganti stand-in gradien;
  (2) konflik sumber tentang jenis layar (Tole: "My Account & Profile" vs Fase 0:
  homepage) — build mengikuti Fase 0, tapi bila Tole benar maka replika ini
  mereplikasi layar yang salah; (3) interaksi search (date/guest picker, saran
  destinasi) tidak terverifikasi dan replika statis.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Popular destinations, Trending destinations, Browse by property type | Foto kota/properti sungguhan berwarna (foto berhak cipta) | Stand-in gradien CSS berbeda warna per kartu, tanpa foto | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto destinasi berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: pakai foto berlisensi atau tangkapan layar observasi, dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | Seluruh layar | Jenis layar menurut catatan Tole: "My Account & Profile" (side nav, avatar, edit profil) | Homepage pencarian travel (mengikuti Fase 0, observasi visual langsung atas URL layar yang sama) | KONFLIK SUMBER: buka ulang halaman detail Mobbin dan tentukan layar mana yang benar-benar di-capture; bila ternyata layar akun, replika ini harus dibangun ulang dari nol sebagai layar akun | High |
| 3 | Homepage | Hero — search bar | Field interaktif: date picker, guest picker, saran destinasi saat mengetik ("Popular destinations nearby" menurut Tole) | Tiga field teks statis + tombol "Search" yang tidak mengarah ke mana pun | Amati interaksi search di live site (atau capture interaktif) dan replikasi perilaku picker/saran bila terverifikasi; bangun halaman hasil pencarian bila alurnya diverifikasi | High |
| 4 | Homepage | Di bawah fold | Menurut catatan Tole (bukti pencarian, bukan observasi): banner Black Friday, deals, Genius, flights/cars/experiences — mungkin ada di bawah frame 1440×900 | TIDAK dibangun — tidak terlihat di capture Fase 0 | Observasi homepage penuh (scroll sampai bawah) di live site dan tentukan apakah section-section itu ada; bangun yang terverifikasi | Medium |
| 5 | Homepage | Top bar, tab kategori | Bentuk persis tombol "Sign in" (outline vs fill) dan penanda aktif tab "Stays" | Tombol "Sign in" outline putih (pendekatan); penanda aktif berupa garis bawah putih (pendekatan) | Verifikasi bentuk persis kedua elemen di capture/live site; samakan bila berbeda | Medium |
| 6 | Homepage | Continue your search | Baris pencarian tersimpan dengan ikon/tombol/pemisah tertentu | Baris teks sederhana ("Toronto, Canada, Apr 10 — Apr 13, 2 adults") tanpa ikon/tombol | Verifikasi detail tampilan baris ini; tambahkan ikon/tombol bila teramati | Medium |
| 7 | Homepage | Popular destinations | Label kartu "New York, United States" dan "Los Angeles, United States" | Label lengkap ditulis penuh (mengikuti maksud catatan Fase 0) | Verifikasi live bahwa label lengkapnya memang begitu — di capture keduanya sebagian terpotong ("New York", "Los Angeles") | Medium |
| 8 | Homepage | Footer | Footer lengkap (kolom, copyright, sosial) | Hanya strip tautan yang terpotong di capture | Observasi footer lengkap di live site dan bangun bila terverifikasi | Medium |
| 9 | Homepage | Tab kategori | Klik tab berpindah ke bagian/halaman terkait | Tab statis (href "#") | Verifikasi perilaku klik tiap tab; bangun navigasi bila terverifikasi | Low |
| 10 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#003580, #0071c2, dst.) adalah PERKIRAAN VISUAL dari capture; font memakai sans-serif sistem sebagai pengganti (nama font tidak dipublikasikan) | Tidak ada perbaikan tanpa sumber tepercaya — jangan klaim sebagai nilai stylesheet. Bila hex/font teridentifikasi dari sumber tepercaya, ganti | Low |
| 11 | Semua halaman | Responsif | Layout tablet/mobile live | Fallback responsif dasar (media query: grid menumpuk) — ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 12 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 13 | Homepage | Hero — CTA | TIDAK ADA tombol CTA lain di hero selain "Search" | TIDAK ADA — SAMA dengan aslinya | PENYIMPANGAN SADAR dari generation prompt Tole (format lama): prompt Tole merekomendasikan header sticky, tab dikelompokkan dengan search form, memotong modul di atas fold, saran destinasi live, hover lift kartu deal, countdown banner Black Friday, dan photo-picker avatar. Aturan Moy melarang menambah/mengubah — replika mengikuti capture, bukan rekomendasi audit. Bukan bug; jangan "diperbaiki" dengan menambah elemen | — |
| 14 | Homepage | Header saat scroll | Perilaku header saat scroll tidak tercatat (catatan Tole menyebut nav "non-sticky" dari audit pihak ketiga, bukan observasi langsung) | Header statis (tidak sticky) | Verifikasi perilaku scroll di live site; samakan bila berbeda | Low |
| 15 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Top bar: logo "ridgelinetrails.example", "USD", ikon bendera, "List your property", "Register", "Sign in".
- Tab kategori: keenam tab dengan urutan persis, "Stays" aktif.
- Hero: headline "Find your next stay" + sub-copy "Search deals on hotels, homes, and much more..." + search bar dengan ketiga field dan tombol "Search" verbatim.
- "Continue your search" + baris "Toronto, Canada, Apr 10 — Apr 13, 2 adults".
- "Popular destinations" / "Travellers love these destinations" + 4 kartu dengan label lengkap.
- "Trending destinations" / "Most popular choices for travellers from Canada" + 3 kartu.
- "Browse by property type" / "Explore stays in Toronto, Canada" + 5 kartu (Hotels, Apartments, Resorts, Villas, Cabins).
- Strip footer: kelima tautan dengan urutan persis.
- Tema terang (latar putih, header biru gelap); tidak ada video/audio/peta/3D; tidak ada pengalih bahasa yang teramati selain "USD" + ikon bendera.
- Yang TIDAK ADA tetap tidak ada: tidak ada banner Black Friday, deals, Genius, layar profil, kartu properti/harga/review score, "I'll reserve", form, keranjang, checkout, popup, modal, banner cookie, newsletter, pemutar video/audio.
- Perbaikan audit format lama Tole (header sticky, gabung tab dengan search, declutter, hover lift, countdown, photo-picker) SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
16. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
17. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 14 (jenis layar yang benar, interaksi search, isi di bawah fold, detail top bar/tab, baris saved search, label kartu, footer lengkap, perilaku tab, layout tablet/mobile, loader, perilaku header saat scroll).

## Batasan yang jujur
- Isi di balik login/paywall: layar akun/profil — konflik sumber (item 2); tidak teramati di capture ini, tidak dibangun.
- Data live: tanggal "Apr 10 — Apr 13" dan "2 adults" adalah snapshot observasi 22 Nov 2026, bukan live.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in gradien dan mencatatnya sebagai perbedaan (item 1).
- Hex adalah perkiraan visual dari capture Mobbin, bukan nilai stylesheet; nama font tidak dipublikasikan dan tidak dikarang (item 10).
- Live homepage ridgelinetrails.example tidak bisa dibuka di sesi Tole (fetch diblokir policy) — tidak ada verifikasi live atas homepage saat ini di luar capture Mobbin.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 11), bukan ditebak.
