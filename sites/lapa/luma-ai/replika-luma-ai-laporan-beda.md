# LAPORAN PERBEDAAN — Replika vs Situs Asli: LatticeCore Digital (latticecoredigital.example)
# URL: https://latticecoredigital.example
# JENIS SITUS: SaaS / dashboard landing page (agen AI untuk pekerjaan kreatif — video/gambar/audio)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:30 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet LatticeCore Digital.
# Tidak ada nama font yang dipublikasikan LatticeCore Digital atau galeri Lapa Ninja.
# Entri galeri Lapa Ninja mengkurasi situs per Maret 2025; spesifikasi dan build mengikuti
# LIVE SITE SAAT INI (22 Nov 2026), bukan capture galeri 2025.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/lapa-ninja/10-luma-ai/luma-ai/) terhadap
# dokumen spesifikasi Fase 2 (replika-luma-ai-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + lapa-fase-0-batch1-2026-11-22.md), termasuk parse HTML, cek sintaks JS,
# dan pengecekan string verbatim otomatis (rendered-text + source). Perbandingan
# berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan
# pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 17). Semua perbedaan
# di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live batch 33 (11 gerakan terverifikasi, 9 belum teramati — termasuk video hero start tertunda ~10 detik dan dua video "Deliver all formats" yang menampilkan "Unable to play media." [disabled]).

## Ringkasan
- File replika: index.html (homepage), pricing.html, news.html — self-contained, inline CSS+JS.
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray). Sintaks JS ketiga file OK (node --check).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada —
  "LatticeCore Digital is your creative partner", "You have the idea. LatticeCore Digital helps make it real.",
  "The fastest creative teams in the world make here.", "Where ideas become the work",
  "Ten directions before the morning standup. Fifty variants by end of day.",
  "The Open Physical AI Lab", "RAY3.2" (+ badge "new"), "UNI-1",
  "Everything we can imagine should be real.", "Plans & Pricing",
  "Save up to 20% with yearly", "Plus $30/month", "Pro $90/month", "Ultra $300/month",
  "10,000 credits", "40,000 credits", "150,000 credits",
  "4x usage with the LatticeCore Digital Agents", "15x usage", "Contact us",
  intro News lengkap, "AI Christmas Ads: What Coca-Cola's AI Holiday Spots Got Right, and How to Make One",
  "Nov 22, 2026", "Subscribe to Press Updates", "hello@latticecoredigital.example",
  banner "It's here! LatticeCore Digital is now in Claude and ChatGPT →".
  "What's due this week?" ada di build sebagai placeholder + aria-label input (2× di source) —
  terlihat di browser, tetapi bukan body text sehingga tidak muncul di ekstraksi rendered-text.
- Cek negatif lolos: baris misi TIDAK dilengkapi ("operate in the physical world" 0×);
  tidak ada CTA karangan ("Start creating"/"Get started" 0×); tidak ada tombol close/dismiss
  banner (0×); tidak ada testimonial (0×); tidak ada baris copyright karangan (0×);
  tidak ada heading kolom footer (0× h3/h4 di dalam footer); tidak ada harga yearly karangan
  ($24/$72/$240 = 0×); hanya SATU artikel News yang dibangun (1× `<article>`).
- Yang paling merusak kemiripan: banyak isi tidak tercatat di kedua sumber (harga yearly,
  baris tabel biaya kredit, ratusan entri News, field form subscribe, detail paket Team,
  isi halaman Product/API/Enterprise/MCP/Join Us dan halaman footer), sehingga bagian itu
  hanya penanda; dan gambar produk sinematik asli diganti stand-in gradien.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero, Recent News, model cards | Gambar produk sinematik asli (still besar via Sanity CDN, sampai 3840w; 12 gambar di fetch) | Stand-in gradien CSS (hero visual + 4 gambar news) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli — gambar berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: pakai gambar asli berlisensi atau tangkapan layar observasi, dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | Mission line | Baris misi lengkap (menurut text fetch Tole: "...operate in the physical world") | Baris misi TERPOTONG seperti tercatat di Fase 0: "...operate in t…" | KONFLIK SUMBER: Fase 0 (ekstraksi browser) terpotong vs Tole (text fetch) lengkap. Observasi ulang live dan tentukan kalimat lengkap yang benar, lalu samakan | High |
| 3 | Pricing | Toggle Monthly/Yearly | Harga yearly per bulan tampil saat Yearly aktif | Penanda "[yearly price not recorded]" saat Yearly aktif | Observasi ulang /pricing dalam mode Yearly dan salin harga per bulan verbatim, lalu ganti penanda | High |
| 4 | Pricing | Credit cost table | Tabel detail biaya kredit (kategori: Cost Per Video/Image/Audio Generation, Utilities) | Penanda dengan nama kategori saja — tanpa baris tabel | Observasi ulang /pricing dan salin SEMUA baris tabel verbatim, lalu bangun tabelnya | High |
| 5 | News | Article index | Indeks ratusan artikel | SATU artikel verbatim ("AI Christmas Ads…", Nov 22, 2026) + penanda item Arab tanpa judul + penanda indeks lengkap tidak tercatat | Observasi ulang /news dan salin judul/tanggal/kategori tiap artikel yang mau direplikasi; jangan karang entri | High |
| 6 | Product, API, Enterprise, MCP, Join Us + halaman footer (Ray, UNI-1, Case Studies, Learning Center, Creative Partner Program, Education Program, Media kit, Terms, Privacy, Cookie Policy, Subprocessors) | Halaman anak | Halaman-halaman tersebut ada di situs asli | TIDAK dibangun; tautan nav/footer memakai href "#" | Observasi tiap halaman dan salin isinya verbatim, lalu bangun halaman yang belum ada | High |
| 7 | Homepage | Hero — CTA | TIDAK ADA tombol CTA di hero (hanya kotak prompt interaktif) | TIDAK ADA tombol CTA di hero — SAMA dengan aslinya | PENYIMPANGAN SADAR dari generation prompt Tole (format lama): prompt Tole merekomendasikan MENAMBAH hero CTA ("Start creating") sebagai "fix" audit. Aturan Moy melarang menambah elemen — replika mengikuti situs live, bukan rekomendasi audit. Bukan bug; jangan "diperbaiki" dengan menambah tombol | — |
| 8 | Homepage | Announcement banner | Banner tautan (tujuan tidak diikuti saat observasi) | Banner tautan dengan href "#" | PENYIMPANGAN SADAR dari generation prompt Tole: prompt Tole menyuruh banner bisa di-dismiss dengan tombol close + crossfade hero + hover lift kartu + badge pulse. Tidak ada satu pun yang terverifikasi di observasi — replika TIDAK membangunnya. Bukan bug; jangan "diperbaiki" dengan menambahkannya | — |
| 9 | Homepage | Hero — prompt box | Kotak prompt interaktif "What's due this week?" + 3 chip saran | Kotak input + 3 chip; klik chip mengisi kotak (perilaku standar) | Perilaku klik chip TIDAK terverifikasi rinci di kedua sumber. Amati perilaku chip di live site (mengisi kotak? mengirim? membuka halaman?) dan samakan bila berbeda | Medium |
| 10 | Homepage | Social proof + marquee | Marquee logo klien (8 nama) | Marquee CSS dengan 8 nama (duplikat aria-hidden untuk loop) | Posisi persis marquee (setelah baris social proof) dan kecepatan/arahan geraknya TIDAK terverifikasi. Observasi ulang dan samakan posisi/gerak bila berbeda | Medium |
| 11 | Homepage | Hero — susunan | H1 + subhead + kotak prompt + visual sinematik | H1 + subhead + kotak prompt + visual stand-in di bawahnya | Susunan persis elemen hero TIDAK tercatat rinci. Observasi ulang dan samakan susunan bila berbeda | Medium |
| 12 | Pricing | Business — Team | Paket Team (isi/harga tidak tercatat) | Penanda "[Team details not recorded…]" | Observasi ulang /pricing dan salin detail Team verbatim, lalu ganti penanda | Medium |
| 13 | News | Subscribe form | Form "Subscribe to Press Updates" (field tidak tercatat) | Judul form + penanda, tanpa field | Observasi ulang /news dan catat field form (label/placeholder/urutan), lalu bangun formnya; JANGAN kirim form saat observasi | Medium |
| 14 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#0b0b0c, #ffffff, #111111, #5f6368, #e5e5e5) adalah PERKIRAAN VISUAL; font memakai tumpukan sans sistem tanpa nama | Tidak ada perbaikan tanpa sumber tepercaya — jangan klaim hex/nama font sebagai nilai stylesheet. Bila teridentifikasi dari sumber tepercaya, ganti | Medium |
| 15 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: nav disembunyikan, kolom ditumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 16 | Semua halaman | Loader, header saat scroll, title tag | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun; perilaku header saat scroll tidak dibangun; title tag memakai headline (pendekatan) | Amati apakah situs punya loader (reload 2×, dari frame pertama), perilaku header saat scroll, dan title tag; bila ada, bangun sesuai observasi | Low |
| 17 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Banner: "It's here! LatticeCore Digital is now in Claude and ChatGPT →" (tanpa tombol close, sesuai observasi).
- Header/nav: wordmark "LatticeCore Digital", Product, Pricing, API, Enterprise, MCP, News, Join Us, "Sign In" (tanpa CTA "Start creating" karangan).
- Hero: H1 + subhead verbatim, kotak prompt "What's due this week?" + 3 chip saran verbatim, hero gelap.
- Mission line: dibiarkan TERPOTONG seperti tercatat di Fase 0 (bukan dilengkapi dari catatan Tole).
- Social proof: "The fastest creative teams in the world make here." + 8 nama klien marquee.
- "Where ideas become the work" + copy lengkap verbatim.
- Agents block: heading "LatticeCore Digital" + copy lengkap verbatim ("Ten directions before the morning standup. Fifty variants by end of day.").
- Research: heading "Research" + copy lengkap verbatim.
- Model cards: The Open Physical AI Lab, RAY3.2 (+ badge "new"), UNI-1 — ketiganya dengan copy lengkap verbatim.
- Recent News: judul + sub-copy verbatim; keempat kartu TANPA headline karangan (penanda).
- Team & Community: "Everything we can imagine should be real." + kartu Careers dan Learning Center dengan copy lengkap verbatim.
- Pricing: H1 "Plans & Pricing", subhead "Save up to 20% with yearly", toggle Monthly/Yearly, Plus $30/month (10,000 credits), Pro $90/month (40,000 credits, 4x usage with the LatticeCore Digital Agents), Ultra $300/month (150,000 credits, 15x usage), Enterprise "Contact us".
- News: H1 "News", intro lengkap verbatim, filter All/Company/Product/Engineering/Guides, kotak "Search articles…", satu artikel verbatim (Nov 22, 2026), form "Subscribe to Press Updates" (tidak dikirim), Media Inquiries hello@latticecoredigital.example.
- Footer: tiga kolom TANPA heading dengan 7 + 7 + 5 label dalam urutan tercatat Fase 0, logo LatticeCore Digital, sosial Instagram/YouTube/X/TikTok/LinkedIn; TANPA baris copyright karangan.
- Tema: hero gelap + body terang, tanpa toggle gelap/terang; Inggris saja; tidak ada video/audio/peta/3D di homepage; tidak ada testimonial/quote.
- Yang TIDAK ADA tetap tidak ada: tidak ada CTA hero, tidak ada tombol close banner, tidak ada crossfade hero, tidak ada hover lift/pulse, tidak ada form/keranjang/checkout, tidak ada popup/modal/banner cookie, tidak ada newsletter selain form Press Updates yang tercatat, tidak ada pengalih bahasa.
- Perbaikan audit format lama Tole (tambah hero CTA, dismiss banner, crossfade, hover lift, badge pulse) SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
18. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
19. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 9, 10, 11, 12, 13, 15, 16 (baris misi lengkap, harga yearly, baris tabel kredit, indeks News, halaman anak, perilaku chip, marquee, susunan hero, detail Team, field form subscribe, layout tablet/mobile, loader/header/title tag).

## Batasan yang jujur
- Isi di balik Sign In: aplikasi LatticeCore Digital di balik login — isi tidak teramati, tidak dibangun; hanya tautan "Sign In" yang direplikasi.
- Data live: harga dan tanggal artikel adalah snapshot observasi 22 Nov 2026, bukan live.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in gradien, dan mencatatnya sebagai perbedaan (item 1).
- Hex adalah perkiraan visual dan nama font tidak dipublikasikan — dicatat sebagai perbedaan (item 14), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 15), bukan ditebak.
- Galeri Lapa Ninja (Mar 2025) menggambarkan framing lama ("Creative Intelligence", "multimodal general intelligence"); replika mengikuti live site 22 Nov 2026 ("AI Agents for Creative Work", "unified general intelligence").
