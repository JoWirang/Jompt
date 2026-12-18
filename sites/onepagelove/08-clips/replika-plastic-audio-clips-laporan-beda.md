# LAPORAN PERBEDAAN — Replika vs Situs Asli: NightRun Collective (NightRun Collective Audio)
# URL: https://nightruncollective.example
# JENIS SITUS: Company profile / landing page (satu halaman panjang, aplikasi lyric-video maker Mac/Windows)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (4 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live cloud (10 gerakan terdokumentasi, 5 belum teramati) — halaman statis (0 px berubah ~7 detik), klik Glow terverifikasi, looping 28 video BELUM TERAMATI (semua video "Unable to play media." di sesi ini).
# Catatan: TIDAK ADA hex yang terlihat di situs — warna di replika adalah perkiraan visual.
# Harga adalah SNAPSHOT 22 Nov 2026 (termasuk Black Friday $59, was $99, sampai 1 Desember 2026).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/onepagelove/08-clips/NightRun Collective/index.html) terhadap dokumen
# spesifikasi Fase 2 (replika-plastic-audio-clips-spesifikasi.md) dan berkas observasi
# (onepagelove-research-2026-11-22.md bagian 8 + onepagelove-fase-0-batch1-2026-11-22.md
# bagian 08), termasuk parse HTML dan pengecekan string verbatim otomatis.
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser)
# TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 22).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: NightRun Collective/index.html (homepage saja, 36.103 byte, self-contained kecuali font a search giant Fonts CDN)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Find the part of your song that sells it.", "SO I FLY INTO THE SKY",
  "AND WHEN I DO, I FEEL SO GOOD", "Black Friday: $59 (was $99) until 1 December",
  "Stop cutting. Start testing.", "NightRun Collective 1.6 — Lip-sync for video is here",
  "video editor", "StageFlow", "Hypeloop", "Kian Waller", "© 2026 Made by NightRun Collective",
  "hello@nightruncollective.example", 11 tombol efek, 4 preset, 28 kartu video, 7 item FAQ).
- Yang paling merusak kemiripan: 28 video lirik looping asli diganti kartu statis;
  isi FAQ, baris tabel perbandingan, dan kutipan testimoni TIDAK TERCATAT dalam
  observasi sehingga tampil sebagai penanda (bukan teks asli); dan beberapa URL
  (pembelian, footer) tidak terverifikasi sehingga tautan memakai href="#".

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Grid demo | 28 video lyric vertikal yang LOOP TERUS (autoplay) di atas foto lapangan lavender | 28 kartu statis stand-in (gradien + baris lirik), tidak bergerak, tidak ada video | Tidak ada perbaikan tanpa video asli — video berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan klip video pengganti berlisensi bebas yang mirip, dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | FAQ | Accordion 7 pertanyaan + jawaban (isi tidak tercatat) | Accordion 7 item berfungsi, tapi pertanyaan/jawaban berupa penanda "[FAQ question N — not captured in observation]" | Observasi ulang halaman dan salin ketujuh pertanyaan + jawaban verbatim, lalu isi accordion | High |
| 3 | Homepage | Tabel perbandingan | Tabel Yes/No NightRun Collective vs. video editor vs. StageFlow vs. Hypeloop dengan baris kriteria (tidak tercatat) | Hanya header 4 kolom; satu baris penanda "[Comparison rows not captured…]" | Observasi ulang dan salin tiap baris kriteria + nilai Yes/No verbatim | High |
| 4 | Homepage | Testimoni | Testimoni dari Kian Waller (isi kutipan tidak tercatat) | Nama "Kian Waller" + penanda "[Testimonial text not captured…]" | Observasi ulang dan salin kutipan testimoni verbatim | High |
| 5 | Homepage | Grid demo | 28 video dengan lirik masing-masing | Hanya 2 baris lirik yang tercatat ("SO I FLY INTO THE SKY", "AND WHEN I DO, I FEEL SO GOOD") diulang 14× tiap baris di 28 kartu | Observasi ulang grid dan catat lirik tiap video; ganti pengulangan dengan lirik asli. Jangan mengarang lirik | Medium |
| 6 | Homepage | Pricing | Tiga tier "Free $0" / "Artist $59 once" / "Label $299" (fitur per tier + CTA per tier tidak tercatat) | Kartu hanya berisi nama + harga, tanpa fitur dan tanpa tombol | Observasi ulang dan salin fitur tiap tier + teks tombol CTA verbatim | Medium |
| 7 | Homepage | Footer | Tautan Support, Free tools, Guides, Privacy, Terms, Refunds, Cookie settings, Changelog, Photogram, Chirp (URL tidak terverifikasi kecuali Support) | Semua tautan kecuali Support memakai href="#" (placeholder) | Verifikasi URL tiap tautan footer di situs asli dan isi href-nya; jangan ditebak | Medium |
| 8 | Homepage | Hero / Header / CTA akhir | "Buy NightRun Collective $59" / "Buy $59" → tautan pembelian eksternal; "Try it free" → tautan coba/unduh (URL tidak tertangkap saat Fase 0) | Semua tombol Buy/Try memakai href="#" (placeholder) | Verifikasi URL pembelian dan unduh di situs asli dan isi href-nya | Medium |
| 9 | Homepage | Demo / Bento / How it works / Testimoni | Heading "Watch a full song become a video", "Made for music", "Built to move with the music", "For artists of every kind" tercatat di Fase 0 tapi posisi persisnya tidak dipastikan | Build memetakan keempat heading itu ke section demo, bento, How it works, dan testimoni — pemetaan ini INFERENSI | Verifikasi posisi persis tiap heading di situs asli; pindahkan bila pemetaan salah | Medium |
| 10 | Homepage | Urutan section | Urutan research: Pricing SEBELUM FAQ. Urutan Fase 0: FAQ SEBELUM Pricing (bertentangan) | Build mengikuti urutan research (Pricing → FAQ) | Verifikasi urutan sebenarnya di situs asli dan samakan bila berbeda | Medium |
| 11 | Homepage | Hero — subhead | Subhead lengkap (catatan research terpotong: "Turn your songs into scroll-stopping lyric videos…") | Subhead tampil dengan "…" persis seperti di catatan observasi | Observasi ulang hero dan salin subhead lengkap verbatim; ganti "…" dengan teks aslinya | Medium |
| 12 | Homepage | Hero — headline | Kata aksen Italic Serif F italic "with the" dan "part of" (penempatan "with the" tidak tercatat) | Hanya "part of" yang di-italic di headline; "with the" tidak ditampilkan di mana pun | Verifikasi di mana "with the" muncul di halaman dan tempatkan sesuai aslinya | Low |
| 13 | Homepage | Header | Tombol "NightRun Collective, all apps" membuka app switcher NightRun Collective Audio (isi switcher tidak terverifikasi) | Panel switcher hanya berisi "NightRun Collective" + catatan penanda | Verifikasi isi app switcher di situs asli dan isi panelnya | Medium |
| 14 | Homepage | How it works — preset | "66 color presets" (hanya 4 tercatat: Original, Lagoon Night, Torch Fire, Jet Mono) | Hanya 4 tombol preset | Observasi ulang dan catat ke-66 preset (atau sebanyak yang tampil) | Low |
| 15 | Homepage | How it works — slider | Slider "Strength 3" (rentang min–maks tidak tercatat) | Slider memakai rentang 0–10 (ASUMSI), nilai awal 3 | Verifikasi rentang slider di situs asli dan samakan | Low |
| 16 | Homepage | Warna | TIDAK ADA hex yang terlihat di situs (research menegaskan) | Replika memakai nilai hex aproksimasi (near-black #0c0c0c, lime #c8f542, kuning #ffd900, lavender #b9a7e6, dst.) | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 17 | Homepage | Tipografi | Font Condensed Display D, Grotesk Body E, Italic Serif F, Body Sans C (nama dipublikasikan di Gallery) | Font dimuat dari a search giant Fonts CDN (dengan fallback sistem) — bukan sepenuhnya self-contained bila offline | Bila diperlukan offline penuh, unduh file font berlisensi dan self-host; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 18 | Homepage | Responsif | Layout tablet/mobile belum terverifikasi | Replika punya fallback responsif dasar (media query: grid menyusut, nav disembunyikan) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 19 | Homepage | Header | Perilaku header saat scroll (fixed/menyusut/hilang) tidak tercatat | Header dibuat fixed (pill mengambang tetap di atas) — ASUMSI | Verifikasi perilaku header saat scroll di situs asli dan samakan | Low |
| 20 | Homepage | Title tag | Judul halaman tidak tercatat | Title dibuat dari headline: "NightRun Collective — Find the part of your song that sells it." | Verifikasi title tag situs asli dan samakan | Low |
| 21 | Homepage | Bento — "Make 15 ads at once" | Gambar 15 video (isi detail tidak tercatat) | Panel 15 mini-tile berisi fragmen dua baris lirik yang tercatat | Observasi ulang gambar 15 video dan ganti mini-tile dengan deskripsi/pengganti yang sesuai | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: floating pill, logo NightRun Collective dengan ikon lime, menu "How it works" / "Pricing", pill lime "Buy $59", tombol "NightRun Collective, all apps".
- Hero: pengumuman "NightRun Collective 1.6 — Lip-sync for video is here", headline "Find the part of your song that sells it." ("sells it" lime, "part of" Italic Serif F italic), subhead, pill "Buy NightRun Collective $59" + "Try it free", catatan "Black Friday: $59 (was $99) until 1 December · macOS 14 · Windows 10/11".
- Grid demo: 28 kartu vertikal, latar gradien lavender (pengganti foto lapangan lavender), pill "Play with sound", baris lirik kuning Condensed Display D kapital semua.
- Bento: "Make 15 ads at once" (dengan gambar 15 video), "Yours for $59 — one-time payment", "Works offline", "No sign-up, no accounts".
- How it works: empat langkah bernomor ("Drop in your song" / "Pick an effect" / "Choose a preset" / "Export the best part"), timeline lagu "Verse 1 / Pre Chorus / Chorus", "124 BPM", "3:52", "1:02", "1:33", 11 tombol efek, slider "Strength 3" yang bisa digeser, "66 color presets" (Original, Lagoon Night, Torch Fire, Jet Mono).
- Interaksi effect-picker: tombol efek dan preset mengubah preview; slider strength bisa digeser dan mengubah nilai + intensitas preview.
- FAQ: model accordion dipertahankan (klik untuk buka/tutup), 7 item.
- Pricing: "Free $0" / "Artist $59 once" / "Label $299" — harga snapshot 22 Nov 2026, tidak diubah.
- CTA akhir: hitam, "Stop cutting. Start testing.", "Buy NightRun Collective $59" + "Try it free".
- Footer: "© 2026 Made by NightRun Collective", "Support" (mailto:hello@nightruncollective.example — satu-satunya href terverifikasi), "Free tools", "Guides", "Privacy", "Terms", "Refunds", "Cookie settings", "Changelog", "Photogram", "Chirp".
- Yang TIDAK ADA tetap tidak ada: tidak ada form, popup, banner cookie, newsletter, login, keranjang, checkout, pengalih bahasa, toggle gelap/terang, pagination, filter/sort/search, pemutar audio-only, peta, 3D, atau embed.
- Tidak ada teks yang diparafrase, tidak ada typo yang "diperbaiki", tidak ada angka/harga/tanggal yang diubah, tidak ada section/halaman/tombol/form yang ditambahkan di luar spesifikasi.

## Sisa pekerjaan verifikasi
22. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
23. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 18, 19, 20 (isi FAQ, baris perbandingan, kutipan testimoni, lirik 26 video, fitur pricing, URL footer/pembelian, posisi heading Fase 0, urutan Pricing/FAQ, subhead lengkap, penempatan "with the", isi app switcher, 62 preset lain, rentang slider, layout tablet/mobile, perilaku header, title tag).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: harga adalah snapshot 22 Nov 2026 (termasuk Black Friday $59, was $99, sampai 1 Desember 2026) — bukan harga live; catat tanggal snapshot di spesifikasi.
- Foto/video berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 1, 5, 21).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 18), bukan ditebak.
- URL tautan footer (kecuali Support) dan URL pembelian/unduh tidak terverifikasi — memakai href="#" placeholder dan dicatat sebagai perbedaan (item 7, 8), bukan ditebak.
