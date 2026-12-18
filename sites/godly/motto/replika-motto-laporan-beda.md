# LAPORAN PERBEDAAN — Replika vs Situs Asli: OrbitDesk Press (orbitdeskpress.example)
# URL: https://orbitdeskpress.example
# JENIS SITUS: Company profile / landing page (agensi brand strategy & design global)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:44–21:46 WIB
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (4 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov: §8A animasi diperbarui dari observasi live 23 Nov 2026 (Environment 2) — 14 gerakan terverifikasi, 6 belum teramati; semua video "Unable to play media" dan dropdown Insights tidak menutup dengan Escape dicatat sebagai cacat live (lihat §8A / §12 spesifikasi).
# (browser, Environment 2 — setelah Environment 1 diblokir Cloudflare Turnstile)
# Tanggal verifikasi: 22 Nov 2026
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan situs ini — semua hex di
# replika adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/godly/19-motto/OrbitDesk Press/) terhadap dokumen spesifikasi
# Fase 2 (replika-motto-spesifikasi.md) dan kedua berkas sumber (prompt.md Tole +
# godly-fase-0-batch2-2026-11-22.md bagian 8), termasuk parse HTML dan pengecekan
# string verbatim otomatis (rendered-text, case-insensitive untuk heading display yang
# di-uppercase oleh CSS). Perbandingan berdampingan LIVE (replika vs situs asli dibuka
# bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang
# tercatat di bawah (item 19). Semua perbedaan di bawah ini adalah hasil pemeriksaan
# terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 20 KB), work.html (Case Studies, 13 KB),
  motto-method.html (Method, 11 KB), programs.html (Programs, 19 KB)
- Parse HTML: keempat file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada —
  H1 "IDEAS WORTH RALLYING AROUND ®", subhead lengkap, "IDEAS THAT SHAPE FUTURE" /
  "Built for people." / "Ready for AI." + subheading + paragraf intro lengkap,
  kesembilan filter dengan jumlahnya (All Projects (33), AI (8), Architecture (2),
  Fintech (3), Gaming (2), Sports (3), Tech (13), Wellness (2), Archived (27)),
  "(CHOOSE YOUR PURPOSE)" + copy thought leadership, "Praise from clients" /
  "What leaders say about working with OrbitDesk Press®" + counter "1 — 10", ketiga quote
  lengkap (Bryan Harper, Allie Kuzyk, Annie Wang), ketujuh nama testimoni lain,
  "Turning bold vision into brand impact." + copy + "Learn the OrbitDesk Press® method",
  "About OrbitDesk Press®" + kalimat 0.01% / 21 tahun, "WORK" + paragraf, "METHOD" + paragraf
  + langkah (01)–(04), "PROGRAMS" + paragraf + kelima program dengan deskriptornya
  + counter "1 — 16", footer 3 kolom + teks signup + "© 2005—2026 OrbitDesk Press® | NYC | DAL | LDN".
- Cek negatif lolos: ketujuh quote lengkap versi catatan Tole (Annie Pei, Nathan Hallmark,
  Hicham Chahine, Camilla Cornwell, Blake Eastman, Russell Banzon, Amber Fetterman)
  muncul 0× di replika — build mengikuti Fase 0 yang memotong ketujuh quote itu;
  tidak ada nama case study karangan (kartu hanya penanda); tidak ada nama testimoni
  karangan di Programs ("Testimonial 1…" sempat tertulis saat build, sudah dihapus
  dan diganti penanda sebelum selesai); tidak ada selected-work strip tambahan,
  tidak ada judul artikel thought-leadership, tidak ada halaman Services/About/
  Insights yang dibangun dari konten terindeks.
- Yang paling merusak kemiripan: isi tiap case study tidak tercatat (33 kartu hanya
  penanda), ketujuh quote testimoni homepage tidak dikutip lengkap (mengikuti Fase 0),
  foto portrait/kantor dan semua video hanya stand-in/penanda, dan halaman Services,
  About, Insights, serta halaman footer-only tidak dibangun.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage, /work | Case-study grid | Grid berisi 33 case study nyata (judul, klien, gambar/video) | 33 kartu penanda "[Case title not recorded…]" — judul dan klien tidak dibangun; filter mengganti jumlah kartu sesuai hitungan teramati | Observasi ulang /work dan salin judul + klien + kategori tiap case verbatim, lalu bangun kartu aslinya | High |
| 2 | Homepage | Testimonials | Carousel 10 testimoni, 10 quote lengkap (menurut text/DOM fetch Tole) | 3 quote lengkap + 7 item nama + perusahaan saja + penanda "Quote text truncated in live view" | KONFLIK SUMBER: observasi ulang live dan tentukan apakah ketujuh quote itu memang tampil lengkap; bila ya, tambahkan ketujuh quote verbatim dari catatan Tole | High |
| 3 | Semua halaman | Foto & video | Portrait testimonial, foto kantor London/NYC, gambar/video case-study asli | Blok stand-in abu netral berinisial + penanda video "[Unable to play media…]" | Tidak ada perbaikan tanpa aset asli — foto/video berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: pakai aset asli berlisensi atau tangkapan observasi, dan catat tetap sebagai perbedaan | High |
| 4 | — | Services, About, Insights, halaman footer-only | Halaman-halaman tersebut ada di situs asli (tautan di nav/footer) | TIDAK dibangun — hanya tautan "#" dengan komentar penjelas | Observasi tiap halaman live dan salin isinya verbatim, lalu bangun | High |
| 5 | Homepage | Urutan section | Urutan section live | Urutan sintesis (Tole + Fase 0): grid case-study setelah statement, sebelum thought leadership | Verifikasi posisi grid di homepage live; pindahkan bila berbeda | Medium |
| 6 | Homepage | Testimonial carousel — kontrol | Carousel (10 item, counter "1 — 10") | Carousel dengan tombol prev/next + counter; TANPA auto-advance | Kontrol prev/next dan auto-advance TIDAK terverifikasi di kedua sumber — tombol di replika adalah pendekatan agar carousel dapat dioperasikan, bukan klaim observasi. Amati kontrol asli live (panah? dot? pause? auto-advance?) dan samakan | Medium |
| 7 | /work, /motto-method, /programs | Heading marquee | Heading "WORK" / "METHOD" / "PROGRAMS" marquee scrolling berulang | Teks heading diulang 4× dan digerakkan horizontal (animasi CSS 22 detik) | Kecepatan, arah, dan jumlah pengulangan marquee TIDAK tercatat — amati live dan samakan | Medium |
| 8 | /motto-method | Empat langkah | (01) Idea Worth Rallying Around®, (02) Vision, (03) Culture, (04) Brand — beserta deskripsinya | Hanya nama langkah + penanda "[Step description not recorded…]" | Observasi ulang /motto-method dan salin deskripsi tiap langkah verbatim | Medium |
| 9 | /programs | Lima program | Foundation®, Flagship®, Framework®, FastTrack®, VisionCamp® — beserta deskripsinya | Hanya nama + deskriptor dalam kurung + penanda "[Program description not recorded…]" | Observasi ulang /programs dan salin deskripsi tiap program verbatim. Catatan: detail Flagship®/FullSail® di catatan Tole berasal dari halaman /services/*, JANGAN dipindah ke halaman ini tanpa verifikasi | Medium |
| 10 | /programs | Testimonial carousel (16) | Carousel 16 testimoni | Penanda jumlah + 16 slide penanda (nama/quote tidak tercatat) | Observasi ulang /programs dan salin nama + quote ke-16 testimoni verbatim | Medium |
| 11 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#f4f2ee, #111111, #6b6b6b, #d8d5cf) adalah PERKIRAAN VISUAL; font adalah tumpukan sans-serif sistem (tidak ada nama font yang dipublikasikan) | Tidak ada perbaikan tanpa sumber tepercaya — jangan klaim sebagai nilai stylesheet. Bila hex/font teridentifikasi dari sumber tepercaya, ganti | Medium |
| 12 | Homepage | Hero — CTA & tagline | CTA "Explore our engagements" + tagline strip (hanya catatan Tole) | Keduanya dibangun dari catatan Tole | Verifikasi keberadaan dan posisi persis CTA + tagline strip di live site (tidak disebut di Fase 0) | Medium |
| 13 | Semua halaman | Footer — form signup | Field email + tombol submit (label tidak tercatat) | Field email + tombol berlabel penanda "[Submit button label not recorded…]" | Observasi ulang footer dan salin label tombol + placeholder field verbatim | Low |
| 14 | Semua halaman | Footer — tautan | Tautan footer (Company/Discover/Learn + sosial) | Label sesuai Fase 0; URL hanya untuk halaman yang dibangun, sisanya "#" | Observasi ulang footer dan catat URL tiap tautan | Low |
| 15 | Semua halaman | Responsif | Layout tablet/mobile live | Fallback responsif dasar (media query: nav disembunyikan, kolom ditumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 16 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 17 | Semua halaman | Header saat scroll | Perilaku header saat scroll tidak tercatat | Header statis (tidak fixed) | Amati perilaku header saat scroll di live site; samakan | Low |
| 18 | Homepage | Thought leadership, method teaser, About | Section-section ini (hanya catatan Tole) | Dibangun dari catatan Tole apa adanya | Verifikasi keberadaan, urutan, dan posisi persis ketiga section ini di live site (tidak disebut di Fase 0) | Medium |
| 19 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/nav: wordmark "OrbitDesk Press®", tautan Case Studies, Method, Programs, Services,
  Insights, About, "Work with us" (mengikuti Fase 0, bukan daftar nav Tole yang
  tidak terverifikasi).
- Hero: H1 "IDEAS WORTH RALLYING AROUND ®" + subhead lengkap verbatim + CTA
  "Explore our engagements" + tagline strip lengkap.
- Statement/intro: "IDEAS THAT SHAPE FUTURE" / "Built for people." / "Ready for AI." +
  subheading + paragraf lengkap verbatim.
- Filter grid: kesembilan filter dengan jumlah persis (33/8/2/3/2/3/13/2/27); filter
  mengubah jumlah kartu yang tampil.
- Testimonials homepage: heading, sub-heading, counter "1 — 10", ketiga quote lengkap
  verbatim, ketujuh nama + perusahaan lain tanpa quote karangan.
- Method teaser: heading + copy lengkap verbatim + CTA "Learn the OrbitDesk Press® method"
  menuju /motto-method.
- About: heading + kalimat 0.01% / 21 tahun verbatim + dua kartu kantor (London, NYC).
- /work: marquee "WORK" + paragraf pertama verbatim + grid filter yang sama.
- /motto-method: marquee "METHOD" + paragraf pertama verbatim + langkah (01)–(04).
- /programs: marquee "PROGRAMS" + paragraf pertama verbatim + kelima program dengan
  deskriptornya + carousel 16 item (penanda) + counter "1 — 16".
- Footer: tiga kolom (Company/Discover/Learn) dengan label sesuai Fase 0, teks signup
  + teks persetujuan verbatim, "© 2005—2026 OrbitDesk Press® | NYC | DAL | LDN".
- Tema terang; tidak ada toggle gelap/terang; tidak ada pengalih bahasa; tidak ada login.
- Yang TIDAK ADA tetap tidak ada: tidak ada selected-work strip tambahan, tidak ada
  judul artikel thought-leadership, tidak ada kontrol pause/dot carousel, tidak ada
  popup/modal/banner cookie, tidak ada kolom pencarian/keranjang/checkout, tidak ada
  pemutar video/audio yang berfungsi.
- Perbaikan audit format lama Tole (tambah selected-work strip, tambah judul artikel,
  tambah kontrol carousel) SENGAJA tidak diterapkan — aturan Moy: tiru situs apa
  adanya, jangan tambah/ubah. Penyimpangan sadar dari generation prompt Tole ini
  dicatat di sini, bukan bug.

## Sisa pekerjaan verifikasi
20. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser,
    scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini.
    Lakukan sebelum menyatakan replika final.
21. Observasi ulang untuk menutup item 1, 2, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15,
    16, 17, 18 (isi case study, ketujuh quote, halaman anak yang belum dibangun,
    urutan grid, kontrol carousel, marquee, deskripsi langkah/program, testimoni
    Programs, CTA/tagline hero, form signup, URL footer, layout tablet/mobile,
    section Tole-only).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada login/paywall yang teramati — tidak ada yang
  dibangun di baliknya.
- Data live: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot
  observasi 22 Nov 2026 (mis. "1,200+ brands", "© 2005—2026").
- Foto/gambar/video berhak cipta tidak disalin mentah — replika memakai blok stand-in
  netral dan penanda video, dan mencatatnya sebagai perbedaan (item 3).
- Semua hex adalah perkiraan visual dan nama font tidak dipublikasikan — dicatat
  sebagai perbedaan (item 11), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan
  dicatat sebagai perbedaan (item 15), bukan ditebak.
- Observasi Fase 0 dilakukan dalam 1 menit di Environment 2 setelah Environment 1
  diblokir Cloudflare Turnstile — cakupan halaman anak terbatas pada /work,
  /motto-method, /programs.
