# LAPORAN PERBEDAAN — Replika vs Situs Asli: Beacon Labs 166
# URL: https://beaconlabs166.example
# JENIS SITUS: Company profile / landing page — situs program penghargaan (Beacon Labs 166 International Typographic Awards 2024)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (3 gerakan terdokumentasi, 7 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 6 (6 Terverifikasi, 7 BELUM TERAMATI, 1 klaim lama tidak terverifikasi).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/siteinspire/08-beaconlabs166-awards/beaconlabs166/) terhadap
# dokumen spesifikasi Fase 2 (replika-beaconlabs166-spesifikasi.md) dan berkas sumber
# (siteinspire-research-2026-11-22.md §8 dan siteinspire-fase-0-batch1-2026-11-22.md
# §08), termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan
# berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan
# pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 12). Semua perbedaan
# di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, ~12 KB), about.html, categories.html
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("THE CHANGING SHAPE OF LANGUAGE", "INTERNATIONAL SOCIETY OF TYPOGRAPHIC
  DESIGNERS", "OF TYPOGRAPHIC", "Recognising and rewarding typographic excellence
  since 1992", "WE CHAMPION THE CHANGING SHAPE OF LANGUAGE", daftar previous judges
  lengkap sampai "Erik Spielmann", delapan kategori, "Early bird members £75 /
  non-members £95; members £95 / non-members £125", keempat key dates, semua nama
  sponsor/partner, "Follow us on:", "Terms & Conditions", "Privacy Policy",
  "beaconlabs166.example"). Teks terpotong dibiarkan terpotong ("sets o…",
  "cele…", "the 2024 Beacon Labs 166 International Typographic…") — tidak dilengkapi.
- Yang paling merusak kemiripan: hero Lottie asli diganti animasi CSS sederhana
  (gerak dan komposisi persis tidak tercatat), dan halaman About/Categories dibangun
  hanya dari materi homepage karena isi halaman-halaman itu tidak terobservasi.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero | Animasi Lottie fullscreen asli — huruf I, S, T, D dan frasa bergerak dengan gerak, durasi, dan loop persis seperti aslinya; satu frasa diagonal, satu vertikal, posisi persis tiap huruf/frasa tercatat | Animasi CSS sederhana: huruf raksasa + frasa bergeser halus (drift) dan fade-in setelah load singkat; posisi huruf/frasa adalah pendekatan dari deskripsi "tersebar di sekitar, di antara dan menembus" | Observasi ulang hero live: catat posisi persis tiap huruf dan frasa, frasa mana yang diagonal/vertikal, durasi dan pola gerak Lottie; samakan animasi | High |
| 2 | About | Seluruh halaman | Isi halaman /about yang sebenarnya (tidak terobservasi di pass ini) | Halaman dibangun hanya dari materi homepage yang terverifikasi (teks intro + eligibility + "WE CHAMPION THE CHANGING SHAPE OF LANGUAGE" + Why Enter) — isi asli /about mungkin berbeda/lebih lengkap | Observasi ulang halaman /about dan bangun dari isinya yang sebenarnya | High |
| 3 | Categories | Seluruh halaman | Isi halaman /categories yang sebenarnya, termasuk deskripsi tiap kategori bila ada (tidak terobservasi di pass ini) | Halaman hanya berisi daftar delapan kategori dari homepage — tanpa deskripsi per kategori | Observasi ulang halaman /categories dan tambahkan isi yang sebenarnya (deskripsi, gambar, tautan) | High |
| 4 | Homepage | Intro, Why Enter | Paragraf lengkap (intro dan kedua paragraf Why Enter) | Teks dibiarkan terpotong persis seperti di sumber ("the 2024 Beacon Labs 166 International Typographic…", "sets o…", "cele…") | Observasi ulang dan salin paragraf lengkap verbatim, lalu ganti teks terpotong | High |
| 5 | Semua halaman | Menu overlay | Tujuan tautan tiap item menu (kecuali ABOUT, CATEGORIES, JUDGES 2024, ENTER NOW) dan perilaku tutup overlay | WINNERS 2024, FAQS, CONTACT memakai href "#" (placeholder); tutup via tombol "MENU" dan Esc — perilaku tutup asli tidak terverifikasi | Verifikasi tujuan tiap tautan menu dan perilaku tutup overlay dari situs asli, lalu samakan | Medium |
| 6 | Homepage | Judges 2024 | Daftar lengkap judges 2024 (nama, foto, peran) | Hanya Paul Barrow (PB) dan Astra Stavely yang bernama; nama lain tidak ada — sesuai sumber, tapi halaman Judges (/judges) tidak dibangun | Observasi ulang halaman /judges dan bangun daftar judges lengkap | Medium |
| 7 | Homepage | Sponsors & Partners | Logo tiap partner (gambar logo asli) | Nama partner sebagai teks (Iris Magazine, Grafika Weekly, Visorama, Kiln Type, dst.) — bentuk logo tidak tercatat dalam sumber | Verifikasi bentuk tampilan logo tiap partner; bila berupa gambar logo, pakai pengganti paling mirip dan catat | Medium |
| 8 | Semua halaman | Footer, Intro, How to Enter | Tujuan tautan "HERE" (information pack), "READ MORE", "READ OUR FAQS", "FIND OUT MORE ABOUT THE 2024 JUDGES", tautan footer (FAQs, Contact, Credits, Terms & Conditions, Privacy Policy) dan sosial (Instagram, X, Facebook) | "HERE" information pack dan tautan-tautan itu memakai href "#" (placeholder); "HERE" langkah 4 diarahkan ke https://beaconlabs166.example (dugaan dari Fase 0, belum terverifikasi sebagai target tautan itu); "READ MORE" diarahkan ke about.html (belum terverifikasi) | Verifikasi tiap tujuan tautan dari situs asli dan samakan; hapus placeholder "#" | Medium |
| 9 | Semua halaman | Responsif | Layout tablet/mobile situs asli | Replika punya fallback responsif dasar (huruf hero mengecil, daftar kategori satu kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 10 | Semua halaman | Tipografi, warna | Font dan hex asli (tidak dipublikasikan) | Serif sistem (generic serif) untuk huruf raksasa + sans sistem (generic sans/generic sans) untuk body; hitam ~#000000 dan off-white ~#F5F2EA sebagai perkiraan visual | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 11 | Homepage | Hero | First paint: layar hampir seluruhnya hitam dengan hanya "MENU" terlihat sementara Lottie dimuat; render penuh setelah load singkat | Hero memakai fade-in ~0,35–0,55 detik (MENU langsung terlihat, huruf/frasa muncul setelahnya) — ritme load persis tidak tercatat | Verifikasi durasi load hero di situs asli dan samakan ritme fade-in bila berbeda | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Hero: latar hitam penuh, huruf raksasa I, S, T, D off-white tersebar, ketiga frasa ("THE CHANGING SHAPE OF LANGUAGE", "BEACON SOCIETY OF TYPE DESIGNERS", "OF TYPOGRAPHIC") di sekitar/di antara/menembus huruf, satu frasa diagonal dan satu vertikal, "MENU" kanan atas, huruf dan kata bergerak (animasi berjalan, berakhir pada komposisi yang bisa dibaca — bukan frame transien yang dibekukan).
- Menu overlay: fullscreen dengan 12 item persis berurutan (HOME, ABOUT, WHY ENTER, JUDGES 2024, WINNERS 2024, CATEGORIES, HOW TO ENTER, ELIGIBILITY, KEY DATES, FAQS, CONTACT, ENTER NOW).
- Intro: teks verbatim termasuk yang terpotong, fakta eligibility (1 January 2022–31 December 2023; student work not eligible), "Download an information pack HERE and enter your work now.", Beacon Labs 166 membership discount, "WE CHAMPION THE CHANGING SHAPE OF LANGUAGE" + "READ MORE".
- Why Enter: kedua paragraf verbatim yang terpotong + "READ MORE".
- Judges 2024: Paul Barrow (PB), Astra Stavely, daftar previous judges lengkap verbatim, "FIND OUT MORE ABOUT THE 2024 JUDGES".
- Categories: delapan kategori persis + "LEARN MORE ABOUT THE CATEGORIES HERE".
- How to Enter: empat langkah bernomor yang tampil sekaligus (bukan accordion), harga £75 / £95 / £125 persis, tanggal 6 December 2023 dan 14 February 2024 persis, "READ OUR FAQS".
- Key Dates: blok besar "ENTER NOW" + keempat tanggal persis (6 December 2023, 14 February 2024, 21 May 2024, 18 October 2024) + "READ OUR FAQS".
- Sponsors & Partners: 3 Media Partners + 12 Supporting Partners, nama persis.
- Footer: "Beacon Labs 166 INTERNATIONAL TYPOGRAPHIC AWARDS 2024", tautan About / Judges / Categories / FAQs / Contact / Credits, Terms & Conditions, Privacy Policy, "Follow us on:" Instagram, X, Facebook, "ENTER NOW" terakhir.
- ENTER NOW eksternal: https://beaconlabs166.example (4 kemunculan terverifikasi di index.html).
- Yang TIDAK ADA tetap tidak ada: tidak ada form, popup, banner cookie, newsletter, login di domain ini, keranjang, video player, pengalih bahasa, toggle gelap/terang, pagination, atau tombol CTA di hero selain "MENU".

## Sisa pekerjaan verifikasi
12. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
13. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 6, 7, 8 (gerak/posisi hero Lottie, isi /about dan /categories, paragraf lengkap, tujuan tautan, daftar judges, bentuk logo sponsor, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: platform pendaftaran eksternal https://beaconlabs166.example (akun/pembayaran) — hanya tampilan luarnya yang bisa direplikasi; isi platform tidak direplikasi di pass ini.
- Data live: tidak ada elemen live yang teramati di domain ini; harga/tanggal adalah snapshot 22 Nov 2026.
- Foto/gambar berhak cipta: tidak ada foto yang tercatat di situs ini — desainnya murni tipografi; tidak ada foto yang perlu diganti.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 9), bukan ditebak.
- Hex dan nama font tidak dipublikasikan — semua nilai di replika adalah perkiraan visual (item 10).
