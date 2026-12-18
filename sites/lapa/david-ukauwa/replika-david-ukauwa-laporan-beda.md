# LAPORAN PERBEDAAN — Replika vs Situs Asli: Monolith Atelier Two (monolithateliertwo.example)
# URL: https://monolithateliertwo.example
# JENIS SITUS: Portofolio — design engineer
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:26 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai stylesheet. Tidak ada hex atau
# nama font yang dipublikasikan oleh galeri maupun situs live.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/lapa-ninja/18-david-ukauwa/david-ukauwa/) terhadap
# dokumen spesifikasi Fase 2 (replika-david-ukauwa-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + lapa-fase-0-batch2-2026-11-22.md §8), termasuk parse HTML dan
# pengecekan string verbatim otomatis (rendered text). Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu
# sisa pekerjaan yang tercatat di bawah (item 17). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 34 — 7 gerakan terverifikasi (typewriter hero, keadaan load abu terang + garis vertikal, Pong, diam setelah intro, oval glow statis, sidebar pinned, hover Work), 8 belum teramati; tidak ada kontradiksi live.

## Ringkasan
- File replika: index.html (homepage), work.html (indeks /work), work-grip.html (case study Grip)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada —
  H1 hero "I design products you feel something about," (teks lengkap ada di JS typewriter
  dan berakhir pada teks lengkap), subhead lengkap, "davee02", "591 contributions in the last year",
  ke-8 nama proyek /work (Grip, Genie Studio, Grain, SalonCentric, Inter V, California Pizza
  Kitchen, Albertsons, A11y), H1 Grip "Making business relationships happen at the world's
  biggest events.", paragraf pertama Grip lengkap termasuk "…", meta "Sole designer" /
  "Grip (grip.events)" / "Design systems across 4 products" / "Aug 2023 to present",
  "hello@monolithateliertwo.example", "© 2026 Monolith Atelier Two. All rights reserved.",
  "Where I've been", "Awards I've picked up along the way", "I've got your back with…".
- Cek negatif lolos: "@monolithateliertwo" muncul 0× di build (build mengikuti Fase 0: "davee02");
  tidak ada teks karangan (judul lagu Spotify, pitch Inter V/Albertsons/A11y, isi section
  Grip) — semuanya penanda.
- Yang paling merusak kemiripan: banyak isi tidak tercatat di kedua sumber (judul 5 lagu
  Spotify, isi 5 section case study Grip, pitch 3 proyek /work, isi 7 halaman case study
  lain), sehingga bagian itu hanya penanda — dan ada 4 konflik sumber Tole-vs-Fase 0
  (username GitHub, teks About, arsitektur single-vs-multi-page, footer) yang diputuskan
  mengikuti Fase 0 dan perlu cek ulang live.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Spotify "Last played" | Widget dengan 5 lagu terakhir (judul + artis) | Bingkai widget + heading "Last played" + 5 baris penanda — judul lagu tidak dibangun | Observasi ulang widget Spotify dan salin 5 judul + artis verbatim (sebagai snapshot), lalu ganti penanda | High |
| 2 | /work/grip | Overview / The Challenge / Approach / The Tools / Outcome | Lima section case study berisi konten | Hanya nama section + penanda — isi tidak dibangun | Observasi ulang /work/grip dan salin isi tiap section verbatim, lalu bangun | High |
| 3 | /work | Inter V, Albertsons, A11y | Tiga proyek dengan pitch/metadata masing-masing | Hanya nama proyek + penanda — pitch/metadata tidak dibangun | Observasi ulang indeks /work dan salin pitch/metadata ketiga proyek verbatim, lalu bangun | High |
| 4 | Homepage | Pong, Spotify | Widget Pong dan Spotify di posisi tertentu di halaman | Pong setelah hero; Spotify sebelum footer — posisi adalah PENDEKATAN, bukan observasi | Observasi ulang homepage dan catat posisi persis kedua widget; pindahkan bila salah tempat | High |
| 5 | Homepage | About | Paragraf About live (satu versi) | Paragraf Fase 0 | KONFLIK SUMBER: Tole merekam blok About berbeda ("Hello, I'm Monolith Atelier Two. Thanks for stopping by." + 4 paragraf + "Cheers, Monolith Atelier Two" + "Design Engineer · Manchester, UK"). Observasi ulang dan tentukan apakah keduanya ada di halaman yang sama atau salah satunya kedaluwarsa; samakan build bila perlu | High |
| 6 | Homepage | Building in the open | Widget GitHub dengan username live | Username "davee02" + "591 contributions in the last year" + grafik snapshot | KONFLIK SUMBER: Tole merekam "@monolithateliertwo". Observasi ulang profil GitHub live dan tentukan username yang benar; samakan bila perlu. Grafik kontribusi adalah snapshot deterministik, bukan data commit asli | High |
| 7 | Homepage | Hero, video proyek, Dribbble | Video hero proyek (hero.mp4), shot Dribbble asli, gambar tanda tangan | Stand-in gradien/SVG + teks "stand-in" | Tidak ada perbaikan tanpa aset asli — gambar/video berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: pakai aset asli berlisensi atau tangkapan observasi, dan catat tetap sebagai perbedaan | Medium |
| 8 | /work/grip, /work/<slug> lain | Case study lain | Halaman case study Genie Studio, Grain, SalonCentric, Inter V, California Pizza Kitchen, Albertsons, A11y | Hanya /work/grip yang dibangun; kartu proyek lain menaut ke work.html (bukan ke halaman case study-nya) | Observasi tiap halaman case study dan bangun masing-masing; perbaiki tautan kartu | Medium |
| 9 | Homepage | Pong | Game Pong live (aturan skor/menang-kalah, perilaku not 8-bit) | Game canvas sederhana yang bisa dimainkan (skor sampai 5, paddle mouse/arrow keys); label "8-bit music" statis tanpa audio | Amati aturan skor dan perilaku audio live; samakan bila berbeda; JANGAN tambah audio yang tidak terverifikasi | Medium |
| 10 | Semua halaman | Ask Jinx | Tombol asisten AI dengan perilaku tertentu | Tombol statis + penanda (tanpa perilaku AI) | Amati apa yang terjadi saat "Ask Jinx" diklik di live site; bangun perilakunya bila terverifikasi; jangan karang perilaku AI | Medium |
| 11 | Semua halaman | Header | Perilaku header saat scroll (fixed? menyusut?) | Header statis (tidak fixed) — perilaku tidak tercatat | Amati perilaku header saat scroll di live site; samakan | Low |
| 12 | Semua halaman | Footer sosial | Tautan sosial GitHub, LinkedIn, X, Dribbble, Spotify, YouTube (URL persis) | Label sosial dengan href "#" — URL tidak dikarang | Catat URL persis tiap profil sosial dari live site; ganti "#" dengan URL tersebut | Low |
| 13 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#ffffff, #111111, #6b6b6b, #e5e5e5) adalah PERKIRAAN VISUAL; font adalah system sans-serif stack (nama font tidak dipublikasikan) | Tidak ada perbaikan tanpa sumber tepercaya — jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Low |
| 14 | Semua halaman | Responsif | Layout tablet/mobile live | Fallback responsif dasar (kolom menumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 15 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 16 | /work/grip | Role Grip | "Senior Product Designer" (paragraf case study) vs "Senior Design Engineer" (riwayat karier) | Keduanya dicatat apa adanya di tempatnya masing-masing | Verifikasi jabatan yang benar di live site; jangan samakan diam-diam tanpa sumber | Low |
| 17 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/nav: "Monolith Atelier Two · Design Engineer", Work / About / Contact, "Read my book" (eksternal monolithateliertwo.example), "Ask Jinx" (tombol statis + penanda).
- Hero: H1 typewriter yang berakhir pada teks lengkap "I design products you feel something about," + subhead lengkap verbatim; TANPA tombol CTA di hero.
- Latest work: 5 kartu dengan pitch + metadata + detail lengkap verbatim + "See all work →" ke /work.
- About: paragraf Fase 0 lengkap verbatim.
- Building in the open: "…and I build in the open, too." + "591 contributions in the last year" + label bulan "Jul Aug Sep Oct Nov Dec Jan Feb Mar Apr May Jun" + grafik snapshot.
- Where I've been: 6 baris karier lengkap verbatim. Awards: 5 baris lengkap verbatim.
- Services: "I've got your back with…" + "Craft that makes products feel considered, from the first pixel to the shipped code." + 9 layanan verbatim + grid 9 shot Dribbble (stand-in).
- Indeks /work: heading "All work / projects" + 8 proyek (nama lengkap, pitch untuk 5 yang tercatat).
- Case study Grip: H1 + paragraf pertama lengkap (termasuk "…") + meta 4 baris + 5 nama section + tombol "Read aloud" (berfungsi membacakan teks case study yang tampil).
- Footer: satu kolom — "Monolith Atelier Two — Design Engineer", navigasi, hello@monolithateliertwo.example, 6 sosial, "© 2026 Monolith Atelier Two. All rights reserved."
- Tema terang; Inggris saja; tanpa toggle gelap/terang; tanpa login/paywall.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter, video latar, peta, 3D, testimonial/quote, section film/fotografi.
- Penyimpangan sadar dari generation prompt format lama Tole (single-page + tambah contact block placeholder + tambah strip film/fotografi + beri caption Dribbble) SENGAJA tidak diterapkan — aturan Moy: situs asli multi-page (Fase 0), kontak yang dibangun adalah yang terverifikasi (bukan placeholder), dan tidak ada section/caption yang ditambahkan.

## Sisa pekerjaan verifikasi
18. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
19. Observasi ulang untuk menutup item 1–6, 8–12, 14–16 (judul lagu Spotify, isi section Grip, pitch 3 proyek, posisi widget, teks About, username GitHub, halaman case study lain, perilaku Ask Jinx/Pong/header, URL sosial, layout tablet/mobile, loader, jabatan Grip).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada — situs ini tanpa login/paywall.
- Data live: widget GitHub dan Spotify adalah snapshot observasi 22 Nov 2026, bukan live — lagu terakhir dan commit BUKAN data live.
- Foto/gambar/video berhak cipta tidak disalin mentah — replika memakai stand-in gradien/SVG, dicatat sebagai perbedaan (item 7).
- Hex dan nama font: tidak ada yang dipublikasikan — semua hex adalah perkiraan visual, nama font tidak diklaim (item 13).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 14), bukan ditebak.
- Perilaku "Ask Jinx" (asisten AI) tidak teramati — hanya tombol statis + penanda (item 10).
