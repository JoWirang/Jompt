# LAPORAN PERBEDAAN — Replika vs Situs Asli: SynthDrive Systems (synthdrivesystems.example)
# URL: https://synthdrivesystems.example
# JENIS SITUS: Company profile / landing page — waitlist landing page aplikasi "fitness tracker for your mind" berbasis suara (Mac + iPhone)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (5 gerakan terdokumentasi, 2 belum teramati).
# Revisi 23 Nov: §8A direvisi dari observasi live batch 13 — 9 gerakan terverifikasi, 5 belum teramati; blur-to-sharp hero dan Features carousel TIDAK terverifikasi di observasi; headline live "Know your mind" konflik dengan spesifikasi, dicatat di §12.
# Catatan: hex adalah perkiraan visual. Tidak ada hex yang terlihat di situs — research menegaskan hal ini.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/onepagelove/01-soma/synthdrive-systems/) terhadap dokumen
# spesifikasi Fase 2 (replika-soma-health-co-spesifikasi.md) dan berkas observasi
# (design-prompts/onepagelove-research-2026-11-22.md bagian 1 SynthDrive Systems dan
# onepagelove-fase-0-batch1-2026-11-22.md bagian 01 SynthDrive Systems), termasuk parse HTML dan
# pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs situs
# asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan
# yang tercatat di bawah (item 12). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 15.525 byte), about.html (2.472 byte), science.html (2.598 byte)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup, tidak ada mismatch).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Feel your mind, finally.", "Join 24,000+ people", "Get early access to SynthDrive Systems",
  "Coming soon to iPhone", "Join waitlist", "An audio diary that helps you understand
  yourself", "Hear your mind", "Your voice tells the story of your mind",
  "Daily voice check-ins", "Smart voice diary", "Personalized insights",
  "What is my voice print?", "How it changes over time", "What it looks like in SynthDrive Systems",
  "The Science", "Voice prints").
- Yang paling merusak kemiripan: sebagian besar isi situs tidak terekam verbatim di
  catatan observasi (subhead hero terpotong, 6 dari 9 judul kartu Features, semua isi
  kartu, semua teks FAQ, isi halaman About dan Science) — replika menandai semua itu
  dengan penanda "[tidak terekam verbatim…]", bukan karangan. Video hero diganti
  stand-in (mockup perangkat + tombol play).

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero — subhead | Subhead lengkap ("SynthDrive Systems is a fitness tracker for your mind…") | Hanya awal kalimat yang terekam + penanda "[subhead lengkap tidak terekam verbatim…]" | Observasi ulang hero dan salin subhead lengkap verbatim, lalu ganti penanda | High |
| 2 | Homepage | Features carousel | 9 kartu fitur dengan judul + isi | Hanya 3 judul yang terisi ("Daily voice check-ins", "Smart voice diary", "Personalized insights"); 6 kartu berisi penanda judul + isi | Observasi ulang carousel (scroll horizontal) dan salin ke-9 judul + isi kartu verbatim | High |
| 3 | Homepage | FAQ accordion | Pertanyaan + jawaban accordion (topik: privacy, listening, data, how SynthDrive Systems helps, waitlist, launch) | Hanya label topik sebagai judul baris + penanda jawaban | Observasi ulang FAQ (klik tiap baris) dan salin tiap pertanyaan + jawaban verbatim | High |
| 4 | About (/about) | Seluruh halaman | Isi halaman About | Hanya header/footer + penanda "[Isi halaman About tidak terekam verbatim…]" | Observasi ulang halaman /about dan bangun isinya dari catatan verbatim | High |
| 5 | Science (/science) | Seluruh halaman | Isi halaman Science | Hanya header/footer + penanda "[Isi halaman Science tidak terekam verbatim…]" | Observasi ulang halaman /science dan bangun isinya dari catatan verbatim | High |
| 6 | Homepage | Video section | Video hero "SynthDrive Systems, in use" dengan kontrol Sound dan Pause | Stand-in: mockup Mac + iPhone monochrome + tombol play + tombol Sound/Pause (bukan video) | Tidak ada perbaikan yang menghilangkan perbedaan ini tanpa video asli — video berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan video pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 7 | Homepage | Header — nav | Nav asli (KONFLIK: research mencatat "The Science / Features / FAQ / Join waitlist"; Fase 0 mencatat Home / About / Science) | Replika memakai nav research ("The Science", "Features", "FAQ", "Join waitlist") + tautan footer Home/About/Science | Verifikasi nav yang benar di situs asli dan samakan; bila nav Fase 0 yang benar, ganti nav header replika | High |
| 8 | Homepage | "Hear your mind", Science, "Voice prints", Final CTA | Teks isi tiap section | Judul section saja + penanda "[Teks isi section ini tidak terekam verbatim…]" | Observasi ulang tiap section dan salin teks isi verbatim | Medium |
| 9 | Homepage | Footer | Teks footer lengkap (copyright, sosial, kontak) | Hanya tautan Privacy Policy (URL tidak tertangkap) + tautan Home/About/Science + penanda | Observasi ulang footer dan salin semua teks + tautan verbatim, termasuk URL Privacy Policy | Medium |
| 10 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: nav disembunyikan di ≤640 px, mockup diperkecil) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 11 | Semua halaman | Tipografi & warna | Font display Display Serif A; font isi dan berat font tidak terekam; hex tidak ada yang terlihat di situs | Font display Georgia (serif sistem) sebagai pendekatan Display Serif A; warna memakai perkiraan visual deskriptif (ivory, near-black, sage, pale purple/green) tanpa klaim hex stylesheet | Bila nama font isi teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; hex tetap perkiraan visual — jangan klaim sebagai nilai stylesheet | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: logo "SynthDrive Systems" dengan leaf/dot hijau kiri, nav kanan ("The Science", "Features", "FAQ", "Join waitlist" pill) — mengikuti research Fase 1.
- Hero: pill "Coming soon to iPhone", headline raksasa "Feel your mind, finally.", email capture pill (field email + tombol "Join waitlist"), teks "Join 24,000+ people", sticky waitlist pill dengan logo SynthDrive Systems merah + soundwave.
- Animasi load: hero text/elements blur-to-sharp reveal (blur lalu sharpen into focus).
- Email capture pill: floating/sticky saat scroll.
- Video section: latar sage green, judul "An audio diary that helps you understand yourself", small serif leaf "SynthDrive Systems", tombol play, kontrol Sound dan Pause.
- "Hear your mind": judul + device section dengan mockup monochrome.
- Science section: latar grey-green, judul "Your voice tells the story of your mind", ilustrasi botanical hitam-putih sebagai motif pola suara.
- Features: carousel scroll horizontal dengan 9 kartu (bukan carousel klik dengan panah/dot).
- "Voice prints": judul + kartu pale purple dan green dengan tiga judul verbatim.
- FAQ: accordion (klik untuk buka, sisanya tersembunyi) — model interaksi asli dipertahankan.
- Final CTA: judul "Get early access to SynthDrive Systems".
- Footer: tautan Privacy Policy.
- Yang TIDAK ADA tetap tidak ada: tidak ada parallax atau marquee, tidak ada popup, banner cookie, newsletter terpisah, harga jual, pengalih bahasa, toggle gelap/terang, peta, 3D, atau embed pihak ketiga.

## Sisa pekerjaan verifikasi
12. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
13. Observasi ulang untuk menutup item 1–5, 7, 8, 9 (subhead hero, isi Features, teks FAQ, isi About/Science, nav yang benar, isi section, footer lengkap).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — aplikasi berada di balik download/waitlist, bukan login; tidak berlaku.
- Data live: "Join 24,000+ people" adalah snapshot jumlah waitlist saat observasi (22 Nov 2026) — di replika tampil sebagai teks statis yang sama; bila angka berubah di situs asli, replika tidak mengikutinya.
- Foto/video berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 6).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 10), bukan ditebak.
- Hex: tidak ada hex yang terlihat di situs; semua warna di replika adalah perkiraan visual deskriptif — jangan diklaim sebagai nilai stylesheet.
