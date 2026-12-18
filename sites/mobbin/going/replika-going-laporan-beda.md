# LAPORAN PERBEDAAN — Replika vs Situs Asli: Driftwood Stay (driftwoodstay.example)
# URL: https://driftwoodstay.example
# Mobbin: https://driftwoodstay.example
# JENIS SITUS: Blog / media — halaman discovery artikel travel ("Get Driftwood Stay"), bagian dari
# situs layanan travel/deal penerbangan (flight deal alerts / membership)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:23 WIB |
# Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex di replika adalah PERKIRAAN VISUAL dari capture Fase 0, bukan nilai
# dari stylesheet dan bukan nilai yang dipublikasikan Driftwood Stay. Deskripsi warna third-party
# reported ("white page canvas, dark navy ink, warm saturated accent") TIDAK dipakai
# sebagai nilai hex.
#
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 9 belum teramati).
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/mobbin/06-going/Driftwood Stay/index.html) terhadap dokumen
# spesifikasi Fase 2 (replika-going-spesifikasi.md) dan kedua berkas sumber (prompt.md Tole
# + mobbin-fase-0-batch1-2026-11-22.md, section 6), termasuk parse HTML dan pengecekan
# string verbatim otomatis (rendered text). Perbandingan berdampingan LIVE (replika vs
# situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 12). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: Driftwood Stay/index.html (satu layar, 14 KB, self-contained, inline CSS+JS — tanpa JS fungsional karena tidak ada interaksi yang terverifikasi)
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di index.html
  (header "Driftwood Stay™", "DEALS", "ON THE FLY", "User (Premium)"; heading "Get Driftwood Stay";
  label "Destinations" 3×; ketiga judul artikel lengkap verbatim; "Aug 11, 2023 / 7 min read" 2×;
  "Aug 9, 2023 / 7 min read" 1×; "VIEW ALL →").
- Cek negatif lolos: TIDAK ADA satu pun tambahan dari generation prompt lama Tole di replika
  ("Never overpay", "10 million", "200+", "500+", "$49", "$199", "Sign up free",
  "Flight Deals", "Price Drop", "Is Driftwood Stay legit", "40–90%", "Limited", "Premium and Elite" — 0× semua).
- Yang paling merusak kemiripan: ketiga foto kartu adalah stand-in SVG (gunakan mockup atau gambar generated sebagai pengganti foto
  tidak bisa disalin), dan banyak detail layout (posisi lingkaran biru, posisi tombol VIEW ALL,
  jarak/padding, ilustrasi bawah yang terpotong) hanya pendekatan dari deskripsi Fase 0 —
  bukan pengukuran dari capture.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Layar "Get Driftwood Stay" | Kartu 1–3 — foto | gunakan mockup atau gambar generated sebagai pengganti foto. Perbaikan terbaik: gunakan mockup atau gambar generated dengan komposisi dan pencahayaan serupa
| 2 | Layar "Get Driftwood Stay" | Latar — lingkaran biru pucat | Lingkaran besar biru pucat di latar krem (pusat/diameter persis tidak tercatat) | Lingkaran 780px, posisi pendekatan (tengah, bergeser ke kanan, top 24px) | Ukur pusat/diameter lingkaran dari capture dan samakan; verifikasi apakah lingkaran berada di belakang heading, kartu, atau keduanya | Medium |
| 3 | Layar "Get Driftwood Stay" | Tombol VIEW ALL | Tombol outline "VIEW ALL →" di bawah kartu (posisi horizontal persis tidak tercatat) | Tombol outline di bawah kartu, rata kiri (pendekatan) | Verifikasi posisi horizontal tombol di capture (kiri/tengah/kanan) dan samakan | Medium |
| 4 | Layar "Get Driftwood Stay" | Ilustrasi bawah | Ilustrasi bawah (figur kedua/anjing) TERPOTONG di bawah capture — bentuk lengkap tidak terverifikasi | Bentuk sebagian (kepala anjing bertelinga, terpotong di tepi bawah) sebagai pendekatan dari yang tampak | Observasi ulang capture/layar dan tentukan figur sebenarnya (orang kedua? anjing? keduanya?); ganti pendekatan bila salah | Medium |
| 5 | Layar "Get Driftwood Stay" | Ilustrasi kiri-bawah | Ilustrasi kecil seseorang memegang peta (gaya/warna/ukuran persis tidak tercatat) | Ilustrasi SVG pendekatan (figur dark-teal + peta putih, 170×150px) | Verifikasi gaya, warna, dan ukuran ilustrasi dari capture; samakan | Medium |
| 6 | Layar "Get Driftwood Stay" | Layout umum | Lebar container, padding sisi, jarak antar-kartu, jarak heading–kartu (tidak tercatat) | Pendekatan: padding sisi 64px, gap kartu 32px, heading 56px, margin heading–kartu 48px | Ukur dari capture dan samakan nilai layoutnya | Medium |
| 7 | Layar "Get Driftwood Stay" | Kartu — latar/radius/bayangan | Latar kartu, radius sudut foto/kartu, bayangan kartu (tidak tercatat) | Kartu tanpa latar terpisah; foto radius 12px; tanpa bayangan | Verifikasi dari capture apakah kartu berlatar (putih/krem) dan berapa radius/bayangannya; samakan | Low |
| 8 | Semua | Warna & tipografi | Palet dan font situs asli | Hex (#F2A06B, #FBF3E4, #C6DEF2, #10494B) adalah PERKIRAAN VISUAL dari capture; nama font TIDAK terverifikasi (hanya deskripsi "clean, rounded geometric sans-serif" dari Tole); berat font TIDAK terverifikasi | Tidak ada perbaikan tanpa sumber tepercaya — nilai perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet. Bila hex/font teridentifikasi dari sumber tepercaya, ganti | Medium |
| 9 | Layar "Get Driftwood Stay" | Interaksi | Tujuan klik kartu artikel / nav / "VIEW ALL →" (tidak tercatat; halaman artikel tidak dibuka) | Tautan statis (href "#") tanpa halaman tujuan yang dibangun | Buka halaman artikel + tujuan nav + arsip "VIEW ALL" di live site; bangun halaman tujuan bila termasuk lingkup | Low |
| 10 | Semua | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: kartu menumpuk di ≤900px) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 11 | Layar "Get Driftwood Stay" | Di luar capture | Konten di bawah capture (selain ilustrasi terpotong) TIDAK terlihat; footer TIDAK terlihat | Tidak ada konten di bawah kartu selain ilustrasi — SAMA dengan yang terlihat di capture | Observasi scroll ke bawah di live site bila lingkup diperluas ke homepage utuh; untuk pass satu-layar ini, tidak ada yang ditambah | Low |
| 12 | Semua | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: pita peach/oranye dengan "Driftwood Stay™", "DEALS", "ON THE FLY", "User (Premium)" — urutan dan teks sesuai Fase 0.
- Heading: "Get Driftwood Stay" verbatim.
- Tiga kartu artikel: label "Destinations" di tiap kartu; ketiga judul lengkap verbatim
  ("Montana: The US State Known by Locals As the 'Last Best Place'",
  "Lisbon: The Seaside City That's the Second-Oldest Capital in Europe",
  "18 Underrated US Destinations for a Summer Trip"); meta "Aug 11, 2023 / 7 min read →" (2 kartu)
  dan "Aug 9, 2023 / 7 min read →" (1 kartu).
- Tombol outline "VIEW ALL →" di bawah kartu.
- Latar krem + lingkaran besar biru pucat + teks dark-teal + ilustrasi kecil kiri-bawah
  (seseorang memegang peta).
- Yang TIDAK ADA tetap tidak ada: tidak ada hero, trust strip, kartu deal, FAQ, tabel membership,
  harga, form signup/airport picker, footer, video/audio/peta/3D, pengalih bahasa, toggle tema,
  kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter — dan TIDAK ADA
  elemen Chrome Mobbin (Save/Copy, "See similar", rail layar serupa).
- Penyimpangan SADAR dari generation prompt Tole (format lama): prompt Tole menyuruh MENAMBAH
  hero ("Never overpay for a flight again"), deal cards, savings band, pricing ($49/$199),
  FAQ accordion, final CTA, dan animasi (staggered fade-up, count-up, accordion, airport
  autocomplete). Aturan Moy melarang menambah elemen — replika mengikuti layar yang di-capture,
  bukan rekomendasi audit/generation prompt lama. Bukan bug; jangan "diperbaiki" dengan menambah
  satu pun dari daftar itu.

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll
    section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
14. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 9, 10 (posisi lingkaran, posisi tombol,
    ilustrasi bawah yang terpotong, ilustrasi peta, nilai layout, latar kartu, tujuan klik,
    layout tablet/mobile).
15. Bila lingkup diperluas dari satu layar ke homepage utuh: observasi posisi section
    "Get Driftwood Stay" di dalam homepage dan verifikasi nav capture ("DEALS", "ON THE FLY") terhadap
    nav homepage — lihat konflik di spesifikasi §12.

## Batasan yang jujur
- Perbandingan berdampingan LIVE tidak dilakukan pada pass ini.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in SVG/gradien yang
  paling mirip, dan mencatatnya sebagai perbedaan (item 1).
- Hex adalah perkiraan visual dari capture, bukan nilai stylesheet; nama dan berat font tidak
  terverifikasi (item 8).
- Tanggal/waktu baca kartu adalah snapshot observasi 22 Nov 2026.
- Isi di balik "User (Premium)" (area member) tidak teramati, tidak dibangun.
- Isi homepage driftwoodstay.example di luar layar yang di-capture (hero, deal feed, FAQ, pricing, footer)
  tercatat sebagian di catatan Tole tapi tidak terverifikasi secara visual dan bukan bagian
  dari layar ini — tidak dibangun pada pass ini.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat
  sebagai perbedaan (item 10), bukan ditebak.
