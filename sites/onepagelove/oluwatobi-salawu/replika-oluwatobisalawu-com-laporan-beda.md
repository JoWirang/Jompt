# LAPORAN PERBEDAAN — Replika vs Situs Asli: Henrik Solberg Group (henriksolberggroup.example)
# URL: https://henriksolberggroup.example
# JENIS SITUS: Portfolio (multi-page: homepage + Project archive 41 proyek)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (4 gerakan terdokumentasi, 6 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live Fase 2 batch 10 (marquee kiri kontinu, aura burst stickman, switch fun/boring mode, lights off/on, dan expand testimonial terverifikasi; klaim lama "lights off tidak berfungsi" dibantah; 7 gerakan terdokumentasi, 5 belum teramati, 1 klaim lama tidak terverifikasi).
# Catatan: hex adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/onepagelove/20-oluwatobi-salawu/oluwatobisalawu/)
# terhadap dokumen spesifikasi Fase 2 (replika-oluwatobisalawu-com-spesifikasi.md) dan
# berkas observasi (onepagelove-research-2-2026-11-22.md section 10 +
# onepagelove-fase-0-batch2-2026-11-22.md entri 10), termasuk parse HTML dan
# pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs
# situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 13). Semua perbedaan di bawah ini adalah
# hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage), project-archive.html (arsip 41 proyek)
- Parse HTML: kedua file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("things i've built.", "where i've been.", "kind words.", "scrapbook.", "say hi.",
  "i haven't updated this sh*t in a while", "56 days since i last touched this",
  "hello@henriksolberggroup.example", "last updated 2026-09-27", "your aura points: 100 (lowkey)",
  "psst: type 67", "TLevelled", "KeyLeak", "Pathera", "2,300+ visitors",
  "Spotted 12 exposed API security vulnerabilities in 24 hours", "7,000+ users!!",
  "loading contributions...", "Book an intro call", "Boring mode",
  "too much going on?!", "psst. you can poke me", "Poke the stickman",
  "Member of Technical Staff at SUNA", "or draw on my wall").
  "Project archive, 41 projects" dan "Archive (41)" terkonfirmasi ada di
  project-archive.html, beserta kelompok tahun 2026–2018.
- Yang paling merusak kemiripan: daftar 41 proyek di arsip tidak terekam (hanya
  struktur tahun yang dibangun), deskripsi SUNA terpotong, dan grafik GitHub tidak
  pernah ter-render di observasi — semuanya ditandai jujur, bukan dikarang.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Project archive | Daftar proyek | 41 proyek sejak 2018, dikelompokkan per tahun 2026–2018, tiap baris mengarah ke situs live ("visit") atau kode sumber | Hanya kelompok tahun 2026–2018 dengan penanda "[daftar proyek per tahun tidak terekam verbatim saat observasi]" di tiap kelompok | Observasi ulang halaman Project archive dan salin ke-41 proyek (nama, tahun, tautan) verbatim, lalu isi tiap kelompok tahun | High |
| 2 | Homepage | where i've been — SUNA | Deskripsi lengkap pekerjaan di SUNA | Deskripsi terpotong: "…from shipping landing page features to kee… [truncated in page data]" (apa adanya dari data observasi) | Observasi ulang entri SUNA dan salin deskripsi lengkapnya verbatim | High |
| 3 | Homepage | Grafik GitHub | Grafik kontribusi (tidak pernah ter-render saat observasi; tetap "loading contributions...") | Teks "loading contributions..." ditampilkan sebagai status | Observasi ulang sampai grafik ter-render dan catat angka/labelnya ("5,010 contributions in the last year on @henriksolberggroup" hanya dari screenshot OPL, belum terverifikasi live); bangun grafik sesuai tampilan asli | Medium |
| 4 | Homepage | kind words — isi catatan | Tiga testimoni collapsed dengan tombol "read the whole note" (teks lengkap catatan ada di balik tombol) | Klik tombol menampilkan penanda "[full note text was not recorded verbatim during observation]" | Observasi ulang: klik tiap "read the whole note" dan salin teks lengkapnya verbatim, lalu isi | Medium |
| 5 | Homepage | scrapbook — foto | Tiga foto Polaroid ("at SUNA", "coding at 2am", "Best Presenter, EY"); dua masih loading/blank saat observasi | Blok gradien pengganti bertuliskan "[photo — not fully rendered during observation]" di ketiga kartu | Observasi ulang sampai ketiga foto ter-render, deskripsikan isinya, dan ganti stand-in dengan pengganti paling mirip | Medium |
| 6 | Homepage | lights off | Tombol "lights off" — klik tidak menunjukkan perubahan saat observasi (toggle tidak terverifikasi berfungsi) | Tombol ditampilkan apa adanya; klik sengaja tidak mengubah apa pun | Uji ulang di situs asli (klik beberapa kali, amati perubahan tema/label); bila ternyata berfungsi, samakan perilakunya | Medium |
| 7 | Homepage | Boring mode / Poke / draw on my wall | Switch "Boring mode" (off), tombol "Poke the stickman" (2x), tombol "or draw on my wall ✎" — semuanya TIDAK diuji saat observasi | Switch tampil off; tombol poke hanya menggoyang doodle (tanpa perubahan teks/angka); tombol draw tidak punya perilaku | Uji tiap kontrol di situs asli dan samakan perilaku sebenarnya (termasuk efek "Boring mode" dan dinding gambar) | Medium |
| 8 | Homepage | Ticker — hitungan hari | "56 days since i last touched this" (snapshot 22 Nov 2026; screenshot OPL: 38 days); cara hitung tidak diverifikasi independen | Angka dihitung live dari "last updated 2026-09-27" (cocok: 56 hari pada 22 Nov 2026) — inferensi yang ditandai di spesifikasi | Verifikasi cara hitung yang sebenarnya di situs asli (apakah sejak last-updated atau sejak tanggal lain); samakan bila berbeda | Low |
| 9 | Homepage | Tautan Resume & sosial | Tautan Resume (PDF) dan GitHub/LinkedIn/YouTube/Instagram ada (Fase 0); URL persis dan posisi tautan Resume tidak terekam | Tautan Resume TIDAK dibangun; "I'm also on X, GitHub and LinkedIn." tampil sebagai teks biasa tanpa tautan | Observasi ulang: catat posisi dan URL tiap tautan, lalu tambahkan | Low |
| 10 | Homepage | Tautan proyek | Baris proyek mengarah ke situs live ("visit") atau kode sumber (URL persis tidak terekam) | Kartu proyek tanpa tautan keluar (tidak ada URL yang dikarang) | Observasi ulang: catat URL "visit"/sumber tiap proyek, lalu tambahkan tautan | Low |
| 11 | Semua halaman | Tipografi | Sans-serif bold polos + serif miring + script tulisan tangan; OPL lists Caveat, Instrument Serif, Inter | Font sistem (Helvetica/Arial + Georgia + Segoe Script/Comic Sans) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 12 | Semua halaman | Warna | Hex adalah perkiraan visual dari screenshot | Replika memakai hex perkiraan yang sama dari spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 13 | Semua halaman | Responsif | Layout tablet/mobile tidak terverifikasi | Replika memakai layout kolom tunggal yang menyempit di layar kecil (fallback dasar, bukan hasil observasi) | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Ticker: strip kuning pucat di atas, teks berulang "i haven't updated this sh*t in a while ✏️ 56 days since i last touched this." (disalin verbatim, termasuk kata kasar dan emoji).
- Stickman: doodle stickman biru gambar-tangan di kanan + anotasi "psst. you can poke me" + tombol "Poke the stickman".
- Profil: "Henrik Solberg Group" / "Member of Technical Staff at SUNA" + switch "Boring mode" (off) + anotasi "too much going on?!".
- Intro: kedua paragraf verbatim ("Building things people actually use. I'm on the founding team at SUNA, the wearable for your gut, working across web, mobile, backend, infra and AI." / "19, based in London. Skipped uni to build. Coding since 10, and I've won 4 of the 7 hackathons I've entered.") + jam live London ("London 09:39" saat observasi, dibangun sebagai jam live Europe/London) + tombol "lights off" + "say hi ↓".
- Grafik GitHub: status "loading contributions..." seperti yang teramati (tidak dikarang menjadi grafik jadi).
- CTA: "Building something? Let's talk." + tombol hitam "Book an intro call" + tautan "Send an email".
- "things i've built.": ketiga kartu pastel dengan teks verbatim lengkap (TLevelled kuning — 2,300+ visitors, 5,200+ page views, featured in FE Week — 2026; KeyLeak pink — Spotted 12 exposed API security vulnerabilities in 24 hours — 2026; Pathera biru pucat — 7,000+ users — 2025) + "Project archive, 41 projects — Archive (41)".
- "where i've been.": keenam entri dengan teks verbatim, termasuk deskripsi SUNA yang terpotong ("kee…") yang ditulis apa adanya dengan penanda terpotong — tidak dilengkapi.
- "kind words.": ketiga testimoni dengan kutipan, nama, peran, dan konteks verbatim lengkap + tombol "read the whole note" (collapsed, sesuai aslinya).
- "scrapbook.": tiga kartu Polaroid putih ber-selotip kuning pucat dengan caption verbatim ("at SUNA", "coding at 2am", "Best Presenter, EY").
- "say hi.": "Email is best: hello@henriksolberggroup.example" + tombol "copy" (menyalin email) + "I'm also on X, GitHub and LinkedIn." + tombol "or draw on my wall ✎".
- Footer: "last updated 2026-09-27", "your aura points: 100 (lowkey)", "psst: type 67", tombol "Poke the stickman" kedua, "bye", "+100 aura", anotasi "+1000 aura".
- Project archive: judul "Project archive, 41 projects" / "Archive (41)" + kelompok tahun 2026–2018; tidak ada proyek karangan.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, popup, banner cookie, newsletter, login, keranjang, pengalih bahasa, video player, peta, atau tombol "back to top".

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 13 (daftar 41 proyek, deskripsi SUNA lengkap, grafik GitHub, isi penuh testimoni, foto scrapbook, perilaku "lights off"/"Boring mode"/poke/draw, cara hitung ticker, tautan Resume/sosial/proyek, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: ticker hari dan jam London adalah live di situs asli; di replika dibangun sebagai nilai live juga (ticker dihitung dari 2026-09-27 — inferensi yang ditandai; jam dari zona Europe/London) — bukan snapshot statis, kecuali angka "56 days" yang tercatat sebagai snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in (blok gradien) dan mencatatnya sebagai perbedaan (item 5).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 13), bukan ditebak.
- Konten yang tidak terekam (daftar 41 proyek, isi penuh testimoni, deskripsi SUNA lengkap) TIDAK dikarang — ditandai dengan penanda jujur di replika dan dicatat di sini.
