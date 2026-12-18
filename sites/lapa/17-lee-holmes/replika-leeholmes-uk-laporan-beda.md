# LAPORAN PERBEDAAN — Replika vs Situs Asli: Camille Laurent Nine
# URL: https://camillelaurentnine.example
# JENIS SITUS: Portfolio (desainer UI/UX freelance untuk fashion & music brands)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (3 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live batch 17 (6 gerakan terverifikasi, 4 belum teramati); testimoni Tess Marlow dan FAQ + gambar mengambang Collaboration terverifikasi, video Work/showreel belum teramati.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/lapa/17-lee-laurent/camillelaurentnine-uk/index.html) terhadap
# dokumen spesifikasi Fase 2 (replika-camillelaurentnine-uk-spesifikasi.md) dan berkas observasi
# (~/workspace/design-prompts/lapa-research-2-2026-11-22.md section 7 dan
# ~/workspace/replika-website/lapa-fase-0-batch2-2026-11-22.md section 7), termasuk
# parse HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
# itu sisa pekerjaan yang tercatat di bawah (item 14). Semua perbedaan di bawah ini
# adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 20 KB) — satu halaman panjang, self-contained.
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("WEBSITES AND APPS FOR CLOTHING BRANDS THAT HAVE OUTGROWN THEIR SETUP",
  "DESIGNER & DEVELOPER — 9+ YEARS EXPERIENCE", "How long does a project take?",
  "©2026 Camille Laurent Nine", "UI/UX DESIGN FOR CLOTHING BRANDS", "Book a call with Cam →",
  "(SCROLL)", "NIGHT SHIFT CLOTHING", "WELLSPRING", kedua deskripsi case yang terpotong,
  keempat langkah PROCESS yang terpotong, ketiga blok SERVICES, "Rory Vale",
  "Mr. Camille Laurent Nine (Cam)", "(EST. 2017)", kedelapan pertanyaan FAQ beserta jawaban awal
  yang tercatat, "Outgrown your setup? Let's talk", "This website uses Cookies",
  "Back to top", "◆ (AVAILABLE FOR NEW PROJECTS)", "Send email →", "1 — 2",
  "+ NIGHT SHIFT CLOTHING +").
  "8+ years" muncul 0 kali — benar, replika mengikuti situs live (9+), bukan Gallery.
- Yang paling merusak kemiripan: foto/gambar asli diganti placeholder berlabel
  (berhak cipta, tidak bisa disalin mentah), banyak kalimat terpotong di data observasi
  sehingga replika menampilkan kalimat yang terpotong apa adanya, dan isi kutipan
  testimoni tidak tercatat sehingga tidak ditampilkan sama sekali.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero, Clients, Work, Services, Testimonials, About | Foto/gambar asli: potret Camille Laurent Nine, logo Night Shift Clothing, gambar interface aplikasi product-management, gambar/video Night Shift Product Management app, potret Rory Vale | Semua gambar diganti placeholder ber-border dengan label teks sesuai deskripsi ("Portrait of Camille Laurent Nine", "Product-management app interface", "Night Shift Product Management app", "Portrait of Rory Vale") | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti placeholder dengan gambar pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | Hero — showreel | Area showreel kanan-bawah berupa persegi panjang ber-border kosong di capture; video "Camille Laurent Nine showreel" ada di page data tapi "Unable to play media" | Placeholder ber-border kosong berlabel "Camille Laurent Nine showreel" (bukan video yang bisa diputar) | Observasi ulang: putar showreel di situs asli dan catat isinya; bila video, bangun sebagai video; bila gambar, pakai gambar pengganti | High |
| 3 | Homepage | Work — kartu case | Deskripsi NIGHT SHIFT CLOTHING dan WELLSPRING terpotong di page data ("…") | Deskripsi ditampilkan terpotong persis seperti di data ("…") — benar sesuai aturan verbatim, tetapi kalimat tidak lengkap | Observasi ulang halaman dan salin kelanjutan kalimat verbatim, lalu lengkapi deskripsi | Medium |
| 4 | Homepage | Process — 4 langkah | Keempat langkah terpotong di page data ("…"); perilaku klik tidak tercatat | Langkah ditampilkan terpotong apa adanya sebagai tombol; klik tidak mengubah apa pun (tidak ada perilaku yang dikarang) | Observasi ulang: salin teks lengkap tiap langkah dan catat apa yang terjadi saat diklik, lalu samakan | Medium |
| 5 | Homepage | Services — blok 1 & 3 | Deskripsi "WEBSITES AND STOREFRONTS" dan "THE TOOLS BEHIND THE SCENES" terpotong ("…") | Deskripsi ditampilkan terpotong apa adanya — benar sesuai aturan verbatim, tetapi kalimat tidak lengkap | Observasi ulang dan salin kelanjutan kalimat verbatim | Medium |
| 6 | Homepage | Testimonials | Testimoni Rory Vale / Night Shift Clothing dengan tombol "Previous testimonial" / "Next testimonial"; ISI KUTIPAN tidak tercatat di observasi | Hanya nama "Rory Vale" + "Night Shift Clothing" yang ditampilkan, tanpa kutipan; tombol Prev/Next ada tetapi tidak mengganti konten apa pun (tidak ada testimoni lain yang tercatat) | Observasi ulang: salin isi kutipan testimoni dan jumlah total testimoni, lalu bangun carousel dengan konten yang benar | Medium |
| 7 | Homepage | FAQ — jawaban 1 & 6 | Jawaban "How long does a project take?" terpotong ("The exact timeline d…"); jawaban "How does payment work?" terpotong ("25% is due when the…") — tonggak 25% tidak lengkap | Jawaban ditampilkan terpotong apa adanya — benar sesuai aturan verbatim | Observasi ulang: buka kedua item dan salin jawaban lengkap verbatim, termasuk tonggak pembayaran 25% | Medium |
| 8 | Homepage | About — paragraf | Dua paragraf terpotong ("…") | Paragraf ditampilkan terpotong apa adanya — benar sesuai aturan verbatim | Observasi ulang dan salin kelanjutan paragraf verbatim | Medium |
| 9 | Homepage | Arsitektur — Work/Services/About/Testimonials | Fase 0 TIDAK memverifikasi apakah menu atas adalah halaman terpisah atau anchor dalam homepage | Dibangun sebagai SATU homepage panjang dengan anchor in-page (Home → atas, Work → #work, Services → #services, About → #about) | Verifikasi di situs asli apakah Work/Services/About/Testimonials adalah halaman terpisah; bila ya, bangun halaman-halaman itu | High |
| 10 | Homepage | Header — menu | Research file mencatat item menu "WORK", "SERVICES", "ABOUT" (tanpa "Home"); Fase 0 menyebut menu "(Home, Work, Services, About)" | Replika menampilkan keempat item (Home, Work, Services, About) sebagai anchor, mengikuti instruksi tugas; "Home" menaut ke atas halaman | Verifikasi apakah "Home" adalah item menu terpisah di situs asli; bila tidak, hapus dari nav | Low |
| 11 | Homepage | Header — perilaku scroll | Perilaku header saat scroll (fixed/menyusut/hilang) tidak tercatat | Header statis di atas halaman (tidak fixed) — pilihan paling tidak berasumsi | Amati perilaku header saat scroll di situs asli dan samakan | Low |
| 12 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query ≤900 px: kolom menumpuk, nav membungkus) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 13 | Semua halaman | Tipografi & warna | Headline condensed serif-style raksasa; wordmark ornate serif; label sans-serif kecil kapital; body sans-serif regular. Gallery mencantumkan neutral grotesque (tidak terverifikasi live). Hex tidak tercatat — hanya "white page, black text, black pill buttons, faint light-grey plus/cross marks, black cookie dialog" | Font sistem (Georgia/Times serif untuk headline & wordmark, Helvetica/Arial untuk isi) sebagai pendekatan; hex perkiraan ~#FFFFFF / ~#000000 / ~#111111 / ~#E8E8E8 | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi. Hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 14 | Homepage | Tautan & tujuan tombol | Tujuan href tombol "Book a call with Cam →", "Start a project →", "Book a call →", "Send email →" dan tautan footer (sosial, "Book a call", "Send email", "WhatsApp") tidak tercatat di research file | Semua tautan yang tujuannya tidak terverifikasi memakai href "#" | Observasi ulang: catat href tiap tombol/tautan dan samakan | Low |
| 15 | Homepage | Case study lain | Fase 0 menyebut case study di halaman: Volt Next, Rota (Health Service), Skyline (Roxie), Tourly, Marlow Bank, Barrow Bank — tanpa detail apa pun di research file | Replika TIDAK membuat kartu untuk keenamnya (hanya NIGHT SHIFT CLOTHING dan WELLSPRING yang detailnya tercatat) | Observasi ulang keenam case study (judul, deskripsi, gambar) dan tambahkan kartunya bila memang tampil di homepage | Medium |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: wordmark "Camille Laurent Nine" kiri, "◆ (AVAILABLE FOR NEW PROJECTS)" tengah, menu WORK / SERVICES / ABOUT, pill hitam "Start a project →" kanan.
- Hero: label "UI/UX DESIGN FOR CLOTHING BRANDS" (rata kanan), headline verbatim lengkap, subcopy verbatim lengkap, pill hitam "Book a call with Cam →", "(SCROLL)", badge "DESIGNER & DEVELOPER — 9+ YEARS EXPERIENCE", area showreel ber-border kosong.
- Angka pengalaman: "9+ years" di mana-mana mengikuti situs live — "8+ years" (Gallery) TIDAK dipakai di mana pun.
- Clients: "CLIENTS", "1 — 2", logo Night Shift Clothing, "+ NIGHT SHIFT CLOTHING +", potret Camille Laurent Nine, video showreel tercatat.
- Work: "(WORK)", "Send email →", kartu "NIGHT SHIFT CLOTHING" dan "WELLSPRING" dengan deskripsi terpotong verbatim (tidak dilengkapi).
- Process: "(PROCESS)", 4 langkah yang bisa diklik dengan teks terpotong verbatim, "Sound good?" + "Book a call →".
- Services: "(SERVICES)", 3 blok dengan judul dan deskripsi verbatim (blok 2 lengkap; blok 1 dan 3 terpotong apa adanya).
- Testimonials: "(TESTIMONIALS)", potret Rory Vale, "Night Shift Clothing", tombol "Previous testimonial" / "Next testimonial" — tanpa kutipan karangan.
- About: "(ABOUT)", "(EST. 2017)", "Hey, I'm Camille Laurent Nine, a designer with 9+ years of experience.", "Mr. Camille Laurent Nine (Cam)", dua paragraf terpotong verbatim.
- FAQ: "(FAQ)", "Got more questions?", "Book a call with Cam →", 8 pertanyaan dengan jawaban awal yang tercatat verbatim; item pertama expanded, 7 lainnya collapsed; accordion tetap accordion (klik membuka/menutup, satu terbuka dalam satu waktu).
- Contact/footer: "(CONTACT) Outgrown your setup? Let's talk (CONTACT)", kolom (NAVIGATION) Home, Work, About, Services, Testimonials; (SOCIALS) YouTube, Instagram, LinkedIn, X/Twitter, TikTok; (LET'S CHAT) Book a call, Send email, WhatsApp; "©2026 Camille Laurent Nine", "Back to top".
- Cookie dialog kanan-bawah: "This website uses Cookies" + tombol "Accept" (klik Accept menutup dialog).
- Yang TIDAK ADA tetap tidak ada: tidak ada daftar harga tetap (harga per proyek), tidak ada form, popup lain, newsletter, login, keranjang, checkout, pagination, filter/sort/search, peta, 3D, pengalih bahasa, atau toggle gelap/terang.
- Tidak ada teks yang diparafrase, typo yang "diperbaiki", atau angka yang diubah; tidak ada section/halaman/teks/tombol/form/popup tambahan.

## Sisa pekerjaan verifikasi
16. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
17. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 15 (isi showreel, kelanjutan kalimat terpotong, isi testimoni, arsitektur halaman vs anchor, layout tablet/mobile, href tombol/tautan, keenam case study lain).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada harga live/stok/feed yang terverifikasi; video showreel dan case study tidak bisa diputar saat observasi ("Unable to play media") — nilainya adalah snapshot saat observasi 22 Nov 2026.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai placeholder berlabel dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
