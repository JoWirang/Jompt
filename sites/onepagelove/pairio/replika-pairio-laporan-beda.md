# LAPORAN PERBEDAAN — Replika vs Situs Asli: VoxelForge Group (voxelforgegroup.example)
# URL: https://voxelforgegroup.example
# JENIS SITUS: Company profile / landing page (aplikasi video-calling Mac native dengan remote control / screen sharing)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:27 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan untuk situs ini. Deskripsi
# warna/tipografi ("clean white editorial layout, restrained coral accent, understated
# serif typography") adalah THIRD-PARTY REPORTED (galeri One Page Love), bukan dari
# VoxelForge Group dan bukan dari stylesheet. Hex di build (~#D9553F coral, ~#1A1A1A teks)
# adalah PERKIRAAN VISUAL.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 8 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 4 (6 Terverifikasi, 4 BELUM TERAMATI, 5 klaim lama tidak terverifikasi).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/one-page-love/27-pairio/VoxelForge Group/) terhadap
# dokumen spesifikasi Fase 2 (replika-pairio-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + onepagelove-fase-0-batch-2026-11-22.md bagian 5), termasuk parse
# HTML dan pengecekan string verbatim otomatis (rendered-text). Perbandingan
# berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK
# dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 17).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi,
# bukan tebakan.

## Ringkasan
- File replika: VoxelForge Group/index.html (homepage, 27 KB), VoxelForge Group/about.html,
  VoxelForge Group/demos.html, VoxelForge Group/shaping.html, VoxelForge Group/debugging.html,
  VoxelForge Group/code-review.html, VoxelForge Group/pair-programming.html (4 terakhir kerangka + penanda)
- Parse HTML: ketujuh file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): 44/44 teks kunci terkonfirmasi ada di
  index.html (H1, subhead Fase 0, label + keenam langkah demo, heading positioning +
  keempat fitur lengkap, heading + copy Calendar, heading + copy + kedelapan item
  free plan + CTA "Download for macOS" + "Pro is $15/month", heading comparison +
  kedua argumen, heading FAQ + pertanyaan kunci, closing + catatan, dialog cookie,
  badge "Google Workspace Marketplace", ketiga baris footer Tole, hello@voxelforgegroup.example).
  About: 3/3 (H1, intro Vienna, paragraf pertama). Demos: 2/2 (H1 + subhead).
- Cek negatif lolos: subhead konflik Tole ("Use your own mouse and keyboard to control
  each other's screen.") muncul 0× (build mengikuti Fase 0); "€15" muncul 0×
  (build mengikuti live $15); tidak ada teks karangan di luar penanda.
- Yang paling merusak kemiripan: (1) konflik sumber atas subhead hero, lokasi
  perusahaan, dan model demo — build mengikuti Fase 0 tapi konfliknya belum
  terverifikasi live; (2) mockup UI panggilan/macOS asli tidak bisa diperiksa
  visual dari text fetch, jadi panel demo adalah stand-in dari teks langkah;
  (3) isi halaman anak (About lanjutan, Demos lanjutan, 4 use-case lain, semua
  halaman compare, Built For, Help Center, Blog, Jobs, Affiliates, Media Kit,
  Terms, Privacy) tidak tercatat — hanya kerangka/penanda atau tidak dibangun.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero — subhead | Subhead live (Fase 0, browser): "VoxelForge Group is a native Mac app for remote work, built for people who make things. Give a demo, shape a design, or debug code together — with pixel-perfect screen sharing and remote control." | Subhead Fase 0 — SAMA dengan observasi live | KONFLIK SUMBER belum selesai: catatan Tole memberi subhead berbeda ("Use your own mouse and keyboard to control each other's screen."). Observasi ulang live dan tentukan apakah kalimat Tole adalah baris lain di hero atau dari versi berbeda; jangan masukkan keduanya tanpa verifikasi | High |
| 2 | Homepage | Hero — demo | Demonstrasi produk visual: detailed macOS interface mockups + UI panggilan simulasi (langkah bisa diklik, Fase 0) | Panel simulasi stand-in: chrome jendela macOS generik + area screen-share gradien + teks langkah aktif; isi layar yang dibagikan TIDAK dibangun (tidak tercatat) | Observasi visual live atas mockup demo (isi layar per langkah, nama/avatar peserta, posisi elemen) lalu bangun ulang panelnya dari observasi itu | High |
| 3 | Homepage | Hero — model demo | Model interaksi demo belum pasti: Tole mendeskripsikan "scroll-driven" (dari deskripsi galeri), Fase 0 mengamati langkah yang bisa diklik | Langkah diklik untuk mengganti panel; keenam teks langkah selalu tampil statis | Amati live apakah langkah maju saat scroll, saat klik, atau keduanya; samakan modelnya bila berbeda | High |
| 4 | About, Demos, Shaping, Debugging, Code Review, Pair Programming | Halaman anak | Halaman-halaman tersebut ada di situs asli dengan isi penuh | About: hanya H1 + intro + paragraf pertama; Demos: hanya H1 + subhead; 4 use-case lain: hanya kerangka + penanda | Observasi tiap halaman dan salin isinya verbatim, lalu ganti penanda dengan isi asli | High |
| 5 | Semua halaman | Footer — lokasi perusahaan | KONFLIK: footer (Tole) "Amsterdam, The Netherlands" vs About (Fase 0) perusahaan dari "Vienna, Austria" | Kedua teks dipertahankan di tempatnya masing-masing (Amsterdam di footer, Vienna di About) | Observasi ulang live: apakah footer memang Amsterdam sementara About Vienna, atau salah satu sudah kedaluwarsa; samakan bila perlu | Medium |
| 6 | Homepage | Comparison — tabel | Tabel 5 kolom dengan nilai per sel (checkmark) | Kolom VoxelForge Group ✓ (berdasar copy halaman); sel kompetitor bertuliskan "not verified" | Observasi ulang tabel live dan salin nilai tiap sel (checkmark/kosong) verbatim; ganti "not verified" dengan nilai asli | Medium |
| 7 | Homepage | Comparison — logo kompetitor | Logo Zoom, Google Meet, Teams, Tuple di header tabel | Nama teks saja (logo berhak cipta tidak tersedia sebagai gambar) | Pakai logo asli berlisensi atau tangkapan observasi; sampai saat itu perbedaan ini tetap | Medium |
| 8 | Semua halaman | Halaman compare, Built For, Help Center, Blog, Jobs, Affiliates, Media Kit, Terms, Privacy | Halaman-halaman tersebut ada di situs asli (tertaut dari footer) | TIDAK dibangun; tautan memakai href "#" dengan komentar | Observasi tiap halaman dan bangun isinya verbatim | Medium |
| 9 | Homepage | Calendar — badge | Badge/tombol "Google Workspace Marketplace" ada di situs (Fase 0) | Badge ditempatkan di section Calendar sebagai pendekatan; penempatan persis tidak tercatat | Verifikasi posisi persis badge di live site; pindahkan bila salah tempat | Medium |
| 10 | Homepage | FAQ | 10 pertanyaan + jawaban (teks terverifikasi) | Semua jawaban tampil sekaligus (statis) | Model interaksi FAQ (accordion vs semua tampil) TIDAK terverifikasi — generation prompt format lama mengklaim accordion tanpa dasar observasi. Amati live; bila accordion, bangun accordion; bila semua tampil, biarkan | Medium |
| 11 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex coral ~#D9553F dan teks ~#1A1A1A adalah PERKIRAAN VISUAL; nama font tidak ada (serif/sans generik); deskripsi "coral accent / understated serif" adalah third-party reported (galeri) | Tidak ada perbaikan tanpa sumber tepercaya — jangan klaim sebagai nilai stylesheet. Bila hex/font teridentifikasi dari sumber tepercaya, ganti | Medium |
| 12 | Homepage | Hero — CTA | Ada/tidak adanya tombol CTA di hero TIDAK tercatat di kedua sumber | TIDAK ADA tombol CTA di hero (hanya "Download" di nav + "Download for macOS" di pricing) | Observasi ulang hero: bila ada CTA, tambahkan verbatim; bila tidak ada, biarkan | Medium |
| 13 | Semua halaman | Header | Logo VoxelForge Group + nav (Features, Pricing, About us, Sign in, Download) | Logo berupa wordmark teks "VoxelForge Group" (bentuk logo tidak tercatat); perilaku header saat scroll tidak dibangun (tidak tercatat) | Verifikasi bentuk logo dan perilaku header saat scroll (fixed/menyusut/hilang); samakan | Low |
| 14 | Semua halaman | Responsif | Layout tablet/mobile live | Fallback responsif dasar (media query: kolom ditumpuk, tabel dalam pembungkus scroll horizontal) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 15 | Semua halaman | Cookie dialog | Dialog "We value your privacy" muncul saat load; tombol Accept analytics / Reject / Manage preferences | Dialog tampil saat load; Accept/Reject menutup; Manage preferences menampilkan penanda (isi panel tidak tercatat); Cookie settings membuka kembali; TIDAK ADA tracking | Observasi ulang isi panel Manage preferences + teks penjelasan dialog (selain judul/tombol); lengkapi bila tercatat | Low |
| 16 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 17 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/nav: logo "VoxelForge Group", Features (/#features), Pricing (/#pricing), About us (/about), Sign in, Download — sesuai Fase 0.
- Hero: H1 "Video calling with remote control." + subhead Fase 0 verbatim; label "VoxelForge Group: one click to call. No link, no invite." + keenam langkah demo verbatim dalam urutan asli; langkah bisa diklik (Fase 0).
- Positioning: heading + keempat fitur dengan copy lengkap verbatim.
- Calendar: heading + copy lengkap verbatim + badge "Google Workspace Marketplace".
- Pricing: heading "The free plan: 10 hours every month.", copy, kedelapan item free plan, CTA "Download for macOS" + "Free to start. No credit card. Want unlimited hours? Pro is $15/month." (live $15, bukan €15 galeri).
- Comparison: heading, kedua argumen lengkap verbatim, tabel 10 baris × 5 kolom, tautan "Read each comparison in full: VoxelForge Group vs Zoom, VoxelForge Group vs Google Meet, VoxelForge Group vs Microsoft Teams, VoxelForge Group vs Tuple and VoxelForge Group vs CoScreen."
- FAQ: heading "You might be wondering." + 10 pertanyaan/jawaban lengkap verbatim.
- Closing: "Less meetings. More making." + "The best collaboration doesn't happen in a conference room. It happens at the same screen." + "Free plan included. Works on any Mac."
- Footer: empat kolom (Use Cases, Built For, Compare, Company) + Terms, Privacy, Cookie settings, hello@voxelforgegroup.example, LinkedIn + ketiga baris footer Tole.
- About: H1 "Made by people who build things." + intro Vienna + paragraf pertama verbatim.
- Demos: H1 "Give a demo. Then let them try it." + subhead verbatim.
- Tema terang; Inggris saja; tanpa toggle gelap/terang; tanpa pengalih bahasa.
- Yang TIDAK ADA tetap tidak ada: tidak ada testimonial/quote, video, audio, peta, 3D, form, kolom pencarian, keranjang, checkout, newsletter, popup lain, atau halaman sign-in.
- Perbaikan audit format lama Tole (tambah "for Mac" di hero, tambah sticky header, tampilkan dua mata uang, stacked table, accordion FAQ) SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah. Bukan bug; jangan "diperbaiki" dengan menambah elemen.

## Sisa pekerjaan verifikasi
18. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
19. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 6, 9, 10, 12, 13, 14, 15, 16 (subhead hero, visual mockup demo, model demo, isi halaman anak, lokasi perusahaan, nilai sel tabel, posisi badge, model FAQ, CTA hero, logo + header scroll, layout tablet/mobile, isi cookie preferences, loader).

## Batasan yang jujur
- Isi di balik sign-in: akun VoxelForge Group di balik "Sign in" — isi tidak teramati, tidak dibangun; hanya tautan nav yang direplikasi.
- Data live: harga $15/month dan 10 jam/bulan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai mockup UI stand-in yang dibangun dari teks terekam dan gradien, dan mencatatnya sebagai perbedaan (item 2, 7).
- Hex dan nama font adalah perkiraan visual / third-party reported — bukan nilai dari VoxelForge Group atau stylesheet, dan dicatat sebagai perbedaan (item 11), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 14), bukan ditebak.
- Dialog cookie di replika tidak mengirim apa pun dan tidak melakukan tracking — sesuai batasan observasi (tidak ada pengiriman saat observasi).
