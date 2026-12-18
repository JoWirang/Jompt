# LAPORAN PERBEDAAN — Replika vs Situs Asli: Oakhaven Studio West (oakhavenstudiowest.example)
# URL: https://oakhavenstudiowest.example
# JENIS SITUS: Portfolio (creative developer / motion)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:34 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: TIDAK ADA hex atau nama font yang terverifikasi dari sumber mana pun.
# Semua hex di replika adalah PERKIRAAN VISUAL dari deskripsi Fase 0 ("latar krem/off-white,
# tipe ungu/biru", "lanskap merah") — bukan nilai stylesheet.
# Entri galeri Lapa Ninja mengkurasi situs ini per Januari 2025; spesifikasi dan build mengikuti
# LIVE SITE SAAT INI (22 Nov 2026), bukan snapshot 2025.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/lapa-ninja/23-cyd-stumpel/cyd-stumpel/) terhadap
# dokumen spesifikasi Fase 2 (replika-cyd-stumpel-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + lapa-fase-0-batch3-2026-11-22.md), termasuk parse HTML dan pengecekan
# string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE (replika vs
# situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 17). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (3 gerakan terdokumentasi, 3 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live batch 34 (10 gerakan terdokumentasi, 2 belum teramati; flip kartu WEB DEVELOPMENT + siklus heading peran terverifikasi; label NEXT SPEAKING EVENT 13 Nov 2026 sudah basi).

## Ringkasan
- File replika: index.html (homepage, 19 KB), about.html (7 KB), archive.html (9 KB)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada
  (hero "Cyd" + "I build joyful experiences for the web", "✦ Available November 2026",
  paragraf intro lengkap, baris intro Speaking dengan "focussing", copy Web Development
  lengkap dengan "creative"/"accessible", copy Consultancy lengkap, copy Speaking lengkap,
  ketiga garis marquee verbatim, "Latest blogs" + "October 12, 2026" + "CSS New features" +
  "My picks for interop 2027", "Have a project in mind?" + "Copy email" +
  "hello@oakhavenstudiowest.example" + "Oakhaven Studio West", "About Oakhaven Studio West" + paragraf pertama lengkap,
  ketiga talk Selected talks dengan event, "ALL WORK").
- Urutan work list terkonfirmasi mengikuti Fase 0 (Club NAR → Rotgans → De Visdeurbel →
  Sophie Zwartkruis → BROED → Ride Out Amsterdam → The KOTAVERSE → Studio Sallali →
  Talpa Studios → Studio MOAN), dengan baris intro Speaking setelah baris ke-2.
- Cek negatif lolos: deskripsi galeri Lapa ("parttime teacher", "award winning") muncul 0×
  sebagai copy situs; tidak ada deskripsi proyek tambahan (0× teks karangan per proyek);
  tidak ada blog post tambahan; tidak ada "Lorem".
- Yang paling merusak kemiripan: ilustrasi hero animasi, ilustrasi service, dan thumbnail
  proyek adalah pengganti (aslinya tidak terekam dan berhak cipta); isi halaman Speaking,
  Blogs, Contact, dan halaman proyek /work/* tidak tercatat sehingga tidak dibangun;
  dan urutan work list berbeda antara catatan Tole dan Fase 0.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero — ilustrasi | Ilustrasi animasi/mirip video: mobil di lanskap merah yang distilisasi, mobil/karakter animasi | Ilustrasi SVG pengganti (mobil sederhana di lanskap merah berlapis) dengan animasi bob lembut sebagai pendekatan | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli — ilustrasi berhak cipta tidak bisa disalin mentah, dan komposisi/gerak persisnya tidak tercatat. Perbaikan terbaik: observasi ulang live, catat komposisi dan gerak persisnya, lalu bangun ulang SVG-nya | High |
| 2 | Homepage | Hero — posisi elemen | Posisi relatif ilustrasi vs heading "Cyd" vs subhead vs "✦ Available November 2026" vs paragraf intro di live site | Urutan: heading → subhead → ketersediaan → paragraf → ilustrasi (mengikuti urutan tercantum Fase 0) | Observasi ulang live dan samakan posisi/letak ilustrasi terhadap teks hero | High |
| 3 | Homepage | Daftar work — urutan | Urutan live (Fase 0): Club NAR, Rotgans Media House, De Visdeurbel, … | Urutan Fase 0 — SAMA dengan Fase 0 | KONFLIK SUMBER: catatan Tole (text/DOM fetch) mengurutkan Rotgans Media House dulu, lalu Club NAR, De Visdeurbel, Studio Sallali, BROED, The KOTAVERSE. Observasi ulang live dan tentukan apakah urutan berubah atau fetch menangkap urutan DOM yang berbeda dari urutan visual | High |
| 4 | Speaking, Blogs, Contact, /work/* | Halaman anak | Halaman-halaman tersebut ada di situs asli | TIDAK dibangun (isi tidak tercatat); tautan nav memakai href="#" dengan komentar penjelas | Observasi tiap halaman dan salin isinya verbatim, lalu bangun halamannya | High |
| 5 | About | "What I do", "Selected writing" | Section ada dengan isi | Hanya heading + penanda "[Content not recorded…]" — isi tidak dibangun | Observasi ulang halaman About dan salin isi kedua section verbatim, lalu ganti penanda | High |
| 6 | Homepage, Archive | Work — tag 4 proyek | Tag tiap proyek (format "YEAR / DEV / GSAP / MOTION") | Sophie Zwartkruis, Ride Out Amsterdam, Talpa Studios, Studio MOAN hanya menampilkan tahun + penanda "[tags not recorded]" | Observasi ulang (home + archive) dan catat tag keempat proyek; ganti penanda | Medium |
| 7 | Homepage | Service — ilustrasi | Tiga ilustrasi SVG abstrak (Group-151, Group-158, Group-156), kemungkinan beranimasi GSAP | Tiga ilustrasi SVG pengganti (bentuk geometris sederhana), statis | Observasi ulang dan catat isi tiap ilustrasi + geraknya; bangun ulang mendekati aslinya | Medium |
| 8 | Archive | Heading — kotak animasi | Kotak animasi kecil dengan ikon pixel di samping "ALL WORK" | Kotak kecil berikon pixel (motif kotak-kotak) dengan denyut lembut sebagai pendekatan | Observasi ulang dan catat bentuk ikon pixel + animasi persisnya; samakan | Medium |
| 9 | Homepage | Daftar work — penempatan baris intro | Baris intro Speaking di antara baris work | Setelah baris ke-2 (Rotgans Media House), sebelum De Visdeurbel | KONFLIK: Tole menempatkannya setelah proyek ke-2 dalam urutan fetch-nya (setelah Club NAR). Verifikasi live apakah posisinya setelah Club NAR atau setelah baris ke-2; pindahkan bila salah | Medium |
| 10 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#f6f1e7, #352a6e, #d9503c, dst.) adalah PERKIRAAN VISUAL dari deskripsi Fase 0; font memakai stack sans-serif sistem (tidak ada nama font yang terverifikasi) | Tidak ada perbaikan tanpa sumber tepercaya — jangan klaim sebagai nilai stylesheet. Bila hex/font teridentifikasi dari sumber tepercaya, ganti | Medium |
| 11 | Semua halaman | Header — logo | Logo/wordmark header di live site | Tautan teks "Oakhaven Studio West" sebagai pendekatan minimal (bentuk logo tidak tercatat) | Observasi ulang header dan catat bentuk logo/wordmark persisnya; samakan | Medium |
| 12 | Semua halaman | Footer — "Copy email" | Tombol "Copy email" (perilaku klik tidak tercatat rinci) | Menyalin hello@oakhavenstudiowest.example ke clipboard + label berubah "Copied" 2 detik | Amati perilaku klik di live site (apakah ada konfirmasi visual, dan seperti apa); samakan | Low |
| 13 | Semua halaman | Header — perilaku scroll | Perilaku header saat scroll di live site | Header statis (tidak fixed) — perilaku tidak tercatat, jadi tidak dibangun | Amati apakah header fixed/menyusut/hilang saat scroll; samakan | Low |
| 14 | Homepage | Daftar work — huruf kapital | Nama proyek tampil huruf kapital semua (Fase 0) | Teks sumber campuran ("Club NAR", "Rotgans Media House") dengan uppercase via CSS | Verifikasi apakah huruf kapital berasal dari text-transform CSS atau teks sumbernya memang kapital semua; samakan bila berbeda | Low |
| 15 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: baris work menumpuk, grid 1 kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 16 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 17 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/nav: About, Archive, Speaking, Blogs, Contact + home (urutan header mengikuti Fase 0; urutan footer About, Archive, Blogs, Speaking, Contact mengikuti Fase 0).
- Hero: heading "Cyd", subhead "I build joyful experiences for the web", "✦ Available November 2026", paragraf intro lengkap verbatim; TANPA tombol CTA (sesuai situs asli, bukan rekomendasi audit Tole).
- Daftar work: 10 proyek dengan tahun + tag yang tercatat (Club NAR 2026 Dev/GSAP/Motion; Rotgans Media House 2026 Dev/Motion; De Visdeurbel 2025 Dev/GSAP/Motion; BROED 2024 Dev/GSAP/Motion/Three.JS; The KOTAVERSE 2024 Dev/GSAP/Three.JS; Studio Sallali 2023 Dev/GSAP/Motion) + baris intro Speaking verbatim dengan tautan "Speaking".
- Latest blogs: heading "Latest blogs" + satu item tercatat ("October 12, 2026", "CSS New features", "My picks for interop 2027") — TANPA blog post tambahan.
- Tiga service: garis marquee verbatim ("Service Available November 2026 Creative development front-end development"; "Service Web Development Accessibility Animation GSAP Three.js Modernizing native tech stacks (New) CSS techniques"; "Conferences Meetups Workshops Company talks") + copy lengkap verbatim + tautan "Contact me" (Consultancy) dan "Learn more" (Speaking); Web Development tanpa tautan (sesuai catatan).
- Footer: "Have a project in mind?" + "Copy email" / "hello@oakhavenstudiowest.example" + nav + sosial Github, Codepen, Bluesky, Mastodon, Instagram, LinkedIn, RSS + wordmark raksasa "Oakhaven Studio West".
- About: heading "About Oakhaven Studio West" + paragraf pertama lengkap verbatim + "Selected talks" (3 talk dengan event: Web Directions, CSS Day, JSWorld).
- Archive: heading "ALL WORK" TANPA paragraf intro + grid 10 proyek dengan tag format "YEAR / DEV / GSAP / MOTION".
- Tema terang (krem/off-white, tipe ungu/biru); tidak ada toggle gelap/terang; tidak ada video/audio/peta/3D; tidak ada pengalih bahasa.
- Yang TIDAK ADA tetap tidak ada: tidak ada tombol CTA di hero, tidak ada deskripsi per proyek, tidak ada blog post tambahan, tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter, testimonial, atau login.
- Perbaikan audit format lama Tole (tambah deskripsi per proyek, tampilkan minimal tiga blog post, bangun hero dari deskripsi galeri Lapa "parttime teacher…") SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
18. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
19. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 15, 16 (ilustrasi hero, posisi hero, urutan work, isi halaman anak, isi "What I do"/"Selected writing", tag 4 proyek, ilustrasi service, ikon pixel Archive, penempatan baris intro, logo header, perilaku "Copy email", perilaku header saat scroll, layout tablet/mobile, loader).

## Batasan yang jujur
- Isi halaman Speaking, Blogs, Contact, dan halaman proyek /work/* tidak teramati isinya — tidak dibangun pada pass ini; hanya dicatat sebagai batasan.
- Data live: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026 (termasuk "✦ Available November 2026" dan "Service Available November 2026").
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai ilustrasi SVG pengganti dan blok warna, dan mencatatnya sebagai perbedaan (item 1, 7, dan thumbnail Archive).
- Hex dan nama font: tidak ada yang terverifikasi — semua hex adalah perkiraan visual dari deskripsi Fase 0, dan font memakai stack sistem; dicatat sebagai perbedaan (item 10), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 15), bukan ditebak.
