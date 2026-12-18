# LAPORAN PERBEDAAN — Replika vs Situs Asli: BeaconStack Collective
# URL: https://beaconstackcollective.example
# JENIS SITUS: Company profile / landing page (robot pengantar trotoar)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (4 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live (8 gerakan terdokumentasi, 6 belum teramati — 1 klaim lama TIDAK terverifikasi: video hero autoplay).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/lapa/07-serve-robotics/serverobotics-com/) terhadap
# dokumen spesifikasi Fase 2 (replika-serverobotics-com-spesifikasi.md) dan dua berkas
# sumbernya (design-prompts/lapa-research-2026-11-22.md §7 dan
# replika-website/lapa-fase-0-batch1-2026-11-22.md §7), termasuk parse HTML dan
# pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs
# situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 13). Semua perbedaan di bawah ini adalah
# hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 15 KB), robot.html, safety.html, company.html (masing-masing ~6 KB)
- Parse HTML: keempat file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("The future is here", "( BeaconStack Collective )", "Delivery robots are coming",
  "Meet the cutest low-emissions delivery robot known to humans", "~0 G/KM CO₂",
  "~13 GAL cargo", "~11 MPH", "@beaconstackcollective", "hello@beaconstackcollective.example",
  "©2026 BeaconStack Collective, Inc.", "Harbor City, CA", ketujuh nama partner,
  "2,000", "100,000+", "9M+").
- Yang paling merusak kemiripan: (1) isi halaman /robot, /safety, /company TIDAK
  terekam dalam observasi — halaman-halaman itu hanya kerangka; (2) hero video dan
  foto asli diganti stand-in gradien + siluet robot; (3) konflik navigasi antara
  dua catatan observasi (nav pill vs header dropdown) belum terselesaikan.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | The Robot, Safety, Company | Seluruh halaman | Halaman /robot, /safety, /company berisi konten lengkap (teks, gambar, section) | Hanya kerangka: header + footer + judul halaman + penanda "[Content of this page was not captured…]" — isi TIDAK ADA | Observasi ulang ketiga halaman dan salin tiap section verbatim, lalu bangun isinya. Jangan mengarang | Critical |
| 2 | Homepage | Hero | Video full-screen robot pengantar (Fase 0); foto frame ter-render blur di sesi research | Panel gradien + siluet robot SVG (stand-in), tanpa video | Tidak ada perbaikan yang menghilangkan perbedaan ini tanpa aset asli — video/foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan video/foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 3 | Homepage | Header/nav | KONFLIK: research mencatat nav pill mengambang (Robot, Delivery, Company, News, Careers, BeaconStack Collective + "Let's talk"); Fase 0 mencatat header Solutions/About/Our Brands (dropdown) + News eksternal + "Contact Us" | Replika memakai nav pill visual (research) sebagai nav utama; struktur dropdown Fase 0 hanya muncul sebagai kelompok tautan footer | Observasi ulang header di situs asli (apakah nav pill dan header dropdown adalah dua keadaan yang sama — mis. sebelum/sesudah scroll — atau perubahan situs antar sesi) dan samakan; jangan gabung dua struktur tanpa verifikasi | High |
| 4 | Homepage | Hero/Photos | Foto asli robot di trotoar + foto-foto grid Photos | Semua foto diganti panel gradien + siluet robot SVG generik yang sama di tiap sel grid | Observasi ulang isi tiap gambar grid (jumlah dan subjek) dan ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas | High |
| 5 | Homepage | Intro — section putih | Teks pengantar/penjelas lengkap di sekitar "Delivery robots are coming" (jika ada paragraf lain) | Hanya dua kalimat copy + partner + statistik yang terekam | Observasi ulang section ini dan salin paragraf lain yang ada secara verbatim | Medium |
| 6 | Homepage | Counter armada | Counter armada (2.000 robot akhir 2025; 100.000+ pengiriman; 9M+ menit berkendara) — posisi dan format label persis tidak terekam | Replika menampilkannya sebagai band gelap terpisah setelah section putih, dengan label "robots by end of 2025" / "deliveries" / "minutes driven" (redaksi label mengikuti fakta Fase 0, bukan verbatim) | Observasi ulang: posisi section, label persis, dan apakah counter menghitung naik saat scroll atau statis; samakan | Medium |
| 7 | Homepage | Header — tautan | Href persis tiap tautan nav (Delivery → ? Careers → ? BeaconStack Collective → ? "Let's talk" → ?) tidak terverifikasi satu per satu; hanya /robot, /safety, /company, /contact yang terverifikasi | Delivery, Careers, BeaconStack Collective, dan "Let's talk" memakai href "#" (tautan mati) | Verifikasi href tiap tautan dari situs asli dan ganti "#" dengan URL aslinya | Medium |
| 8 | Homepage | Splash screen | Splash teal gelap + mark dua cincin; durasi dan cara hilangnya tidak tercatat | Splash memudar setelah 900 ms (pilihan build, bukan hasil observasi) | Amati durasi/transisi splash di situs asli dan samakan | Medium |
| 9 | Homepage | Header — perilaku scroll | Perilaku nav saat scroll (fixed? menyusut? hilang?) tidak tercatat | Nav pill fixed di atas (tetap terlihat saat scroll) | Amati perilaku nav saat scroll di situs asli dan samakan | Medium |
| 10 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query ≤900 px: nav diperkecil, grid 2 kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 11 | Semua halaman | Tipografi | Font geometric grotesk sans (dipublikasikan Lapa); berat persis tidak tercatat | Font sistem (sans-serif/sans-serif) sebagai pendekatan — geometric grotesk sans tidak tersedia di lingkungan build | Bila geometric grotesk sans tersedia dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 12 | Semua halaman | Warna | Hex adalah perkiraan visual dari screenshot | Replika memakai hex perkiraan yang sama dari spesifikasi; warna latar footer diasumsikan teal gelap seperti splash (tidak terverifikasi terpisah) | Tidak ada perbaikan — hex perkiraan memang batasnya; verifikasi warna footer di observasi ulang | Low |
| 13 | Semua halaman | Footer | Alamat "Harbor City, CA" (jalan/nomor/kode pos tidak terekam); tautan sosial footer tidak terekam | Footer hanya menampilkan "Harbor City, CA" + email; tidak ada tautan sosial | Observasi ulang footer: alamat lengkap dan tautan sosial; tambahkan hanya yang terverifikasi | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Splash screen: latar teal gelap ~#0E2E2B + mark logo dua cincin, satu layar penuh.
- Nav pill mengambang tersegmentasi: pill logo (mark dua cincin), pill tautan (Robot, Delivery, Company, News, Careers, BeaconStack Collective — urutan persis), pill "Let's talk".
- Hero: eyebrow "( BeaconStack Collective )" mint/teal + headline raksasa putih "The future is here" kiri bawah, tanpa tombol lain yang tercatat.
- Section putih: latar putih, teks teal gelap, dua cincin mint-hijau blur raksasa sebagai grafis latar dengan teks menimpanya.
- Copy verbatim: "Delivery robots are coming", "Meet the cutest low-emissions delivery robot known to humans".
- Partner: ketujuh nama (QuickEats, Burger Shack, Corner Mart 24, ChipForge, Axle Parts, RoverLab, Wabi Lane).
- Statistik verbatim: "~0 G/KM CO₂", "~13 GAL cargo", "~11 MPH".
- Grid Photos: label "Photos" + handle "@beaconstackcollective".
- Footer: alamat Harbor City, CA, hello@beaconstackcollective.example, "©2026 BeaconStack Collective, Inc.", kelompok tautan Solutions / About / Our Brands sesuai Fase 0 (termasuk BeaconStack Collective → beaconstackcollective.example, Veloway → veloway.example, News → beaconstackcollective.example).
- Yang TIDAK ADA tetap tidak ada: tidak ada pricing, form, popup, banner cookie, newsletter, login, keranjang, audio, peta, 3D, embed sosial, pengalih bahasa, toggle gelap/terang, pagination, atau tombol "back to top".

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 1, 3, 5, 6, 7, 8, 9, 10, 13 (isi /robot, /safety, /company; konflik navigasi; paragraf section putih; counter armada; href nav; durasi splash; perilaku nav saat scroll; layout tablet/mobile; footer lengkap).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs utama — tidak berlaku.
- Data live: section press/news dan counter armada akan berubah seiring waktu; nilai di replika adalah snapshot observasi 22 Nov 2026.
- Foto/video berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 2, 4).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 10), bukan ditebak.
- Halaman /robot, /safety, /company dibangun sebagai kerangka dengan penanda jujur (item 1) — bukan konten karangan.
