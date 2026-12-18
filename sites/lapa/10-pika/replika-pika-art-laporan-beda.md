# LAPORAN PERBEDAAN — Replika vs Situs Asli: MetricFlow Craft
# URL: https://metricflowcraft.example
# JENIS SITUS: SaaS/dashboard landing page (alat kreatif AI untuk video, gambar & audio)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (4 gerakan terdokumentasi, 3 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live batch 28 (11 gerakan terdokumentasi, 6 belum teramati; klaim video hero/galeri dibantah — 14 video "MADE WITH MetricFlow Craft" "Unable to play media.", hero foto diam).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/lapa/10-metricflowcraft/metricflowcraft/) terhadap dokumen spesifikasi Fase 2
# (replika-metricflowcraft-spesifikasi.md) dan berkas observasi
# (design-prompts/lapa-research-2026-11-22.md bagian "10. MetricFlow Craft" dan
# replika-website/lapa-fase-0-batch1-2026-11-22.md bagian "10. MetricFlow Craft"), termasuk parse
# HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
# itu sisa pekerjaan yang tercatat di bawah (item 15). Semua perbedaan di bawah ini
# adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, ~9 KB), pricing.html (~22 KB), ai-video.html (~7 KB)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis (atas teks konten hasil parse): semua teks kunci terkonfirmasi
  ada ("AI CREATIVE TOOLS", "BUILT FOR CREATIVES", "TRY MetricFlow Craft", "SEE IT IN ACTION",
  "New Flowframes 2.0 — Real motion for your images", "We're committed to bringing you
  the best price always in market.", "FIND YOUR PLAN", "Last updated: October 28, 2026",
  "2,005 credits", "Creator $35/mo", "Most popular", "Best value", "Leave room for extra
  takes", "COMPARE PLANS", "WHAT YOUR MONTHLY CREDITS MAKE", "Seedline 2.5 720p 5s",
  "122 credits", "Nano Pear 2", "CREDIT PACKS", "ONE-TIME TOP UP", "60 credits per $1",
  "©2026 MetricFlow Craft", "Save 20%", "8,550 credits", "2,600 credits", "600 credits/month",
  tautan eksternal metricflowcraft.example metricflowcraft.example metricflowcraft.example).
- Yang paling merusak kemiripan: isi homepage di bawah hero dan isi halaman AI Video
  TIDAK terekam di observasi, sehingga replika memakai panel pengganti dan halaman
  produk minimal; video/gambar AI asli diganti stand-in gradien (tidak bisa disalin mentah).

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Section di bawah hero + galeri | Galeri contoh video/gambar hasil AI ADA, tapi urutan section, judul, jumlah item, dan caption TIDAK tercatat di research | Galeri 6 panel gradien dengan label "AI video output — stand-in" / "AI image output — stand-in", tanpa judul section | Observasi ulang homepage dari atas sampai bawah dan catat tiap section + isi galeri verbatim, lalu bangun ulang | High |
| 2 | AI Video | Seluruh halaman | Halaman produk AI Video ADA (via dropdown nav), isinya tidak terobservasi | Halaman minimal: heading "AI Video", 2 tombol, 3 panel stand-in, dan satu catatan bahwa isinya tidak terekam | Observasi ulang halaman AI Video dan bangun dari teks/struktur yang teramati | High |
| 3 | Homepage + Pricing | Header — logo | Logo ADA di situs asli, bentuk/teks/posisi TIDAK tercatat | Wordmark teks "MetricFlow Craft." (karangan netral sebagai placeholder) | Observasi ulang logo (bentuk, teks, posisi) dan ganti placeholder | High |
| 4 | Pricing | FAQ | FAQ 11 pertanyaan dengan isi pertanyaan + jawaban | Hanya heading "FAQ" + catatan bahwa 11 pertanyaan tidak terekam verbatim | Observasi ulang FAQ dan salin ke-11 pertanyaan + jawaban verbatim | High |
| 5 | Homepage | Hero — subhead | Subhead lengkap, tercatat hanya "Create anything your brain can imagine…" (dengan elipsis di catatan) | Subhead ditampilkan persis seperti catatan, termasuk "…" | Observasi ulang dan catat kalimat lengkap subhead | Medium |
| 6 | Pricing | Tabel COMPARE PLANS | Tabel perbandingan lengkap antar plan | Hanya baris yang terobservasi (harga monthly/yearly, credits, credits/$1, paralel, watermark, commercial license, Vanta 3.0, priority queue); sel yang tidak terobservasi ditandai "—" | Observasi ulang tabel dan isi baris yang masih kosong | Medium |
| 7 | Pricing | Tabel WHAT YOUR MONTHLY CREDITS MAKE | Tabel per model (banyak baris) | Hanya 2 baris terobservasi: Seedline 2.5 720p 5s = 122 credits; Nano Pear 2 = 7 credits | Observasi ulang tabel dan tambah semua baris model | Medium |
| 8 | Pricing | CREDIT PACKS | Tingkat pack lengkap | Hanya 2 titik ujung rentang: $25 → 1,500 credits; $1,000 → 66,000 credits | Observasi ulang dan catat semua tingkat pack | Medium |
| 9 | Semua halaman | Footer — pemetaan kolom + sosial | Kolom Product/Developers/Company/Resources + tautan sosial (platform/URL tidak tercatat) | 20 tautan footer dibagi ke 4 kolom mengikuti urutan daftar di research; tautan sosial tampil sebagai "X / Instagram / YouTube" (tebakan platform) | Observasi ulang footer: tautan mana di kolom mana, dan platform + URL sosial | Medium |
| 10 | Pricing | Kalkulator FIND YOUR PLAN | Chip use-case, slider Videos/Images + model picker, checkbox +25%, estimasi + rekomendasi | Estimasi dihitung dari model yang didokumentasikan: video × Seedline 2.5 (122 credits) + gambar × Nano Pear 2 (7 credits); default 15 video + 25 gambar = 2,005 credits → Creator $35/mo (sesuai snapshot observasi). Chip use-case hanya mengubah status aktif — pemetaan chip ke angka TIDAK terobservasi, jadi tidak dibuat. Model picker hanya berisi 2 model terobservasi | Observasi ulang: catat nilai default slider, biaya tiap model di picker, dan efek tiap chip use-case; lalu samakan model perhitungan | Medium |
| 11 | Pricing | Slider Fancy + ONE-TIME TOP UP | Slider Fancy 8.6k–79k credits, $95–$880; slider top-up 60 credits per $1 | Slider Fancy memakai interpolasi linear antara titik ujung terobservasi ($95 pada 8.6k → $880 pada 79k); harga Yearly = Monthly × 0.8. Rentang slider top-up TIDAK terobservasi — dipakai $1–$100 sebagai asumsi | Observasi ulang: catat langkah/nilai slider Fancy (apakah linear atau bertingkat) dan rentang slider top-up | Medium |
| 12 | Homepage | Hero — konflik catatan | Fase 0 menulis hero "fotografis terang/beige", research Fase 1 mencatat hero hampir hitam ~#1A1A1A | Replika mengikuti research Fase 1: hero gelap ~#1A1A1A | Cek ulang di situs asli: hero gelap atau terang — dan perbaiki bila perlu | Medium |
| 13 | Semua halaman | Tipografi | Font wide extended display sans (nama dipublikasikan Gallery) | Font sistem (Arial Narrow/Helvetica/Arial) sebagai pendekatan — wide extended display sans tidak tersedia offline; h1 "BUILT FOR CREATIVES" dipecah dua baris lewat span agar teks kontennya tetap utuh | Bila wide extended display sans tersedia berlisensi, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 14 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati | Fallback responsif dasar (media query ≤900px: nav disembunyikan, grid 2 kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: nav pill abu gelap mengambang di tengah atas (AI Video, AI Image, AI Audio, Pricing, Enterprise, Resources, Developers) + pill gelap "Login" + pill putih "Try MetricFlow Craft" di kanan; dropdown AI Video/AI Image/AI Audio ada (isinya tertutup di observasi, hanya AI Video menaut ke halaman yang dibangun).
- Hero: latar hampir hitam ~#1A1A1A, "AI CREATIVE TOOLS" kecil spasi lebar di atas "BUILT FOR CREATIVES" raksasa, subhead rata kanan "Create anything your brain can imagine…", pill putih "TRY MetricFlow Craft" + pill abu gelap "SEE IT IN ACTION" kiri bawah, kartu pengumuman kanan atas "New Flowframes 2.0 — Real motion for your images" + garis metalik vertikal + pill putih "TRY NOW".
- Pricing: latar krem/beige terang (kontras sengaja dengan homepage gelap), "PRICING" hitam raksasa dengan animasi reveal huruf staggered yang berakhir jadi kata lengkap, "We're committed to bringing you the best price always in market.", toggle Monthly / Yearly (Save 20%) yang berfungsi ($10→$8, $35→$28, Fancy $95→$76 dasar).
- Empat kartu plan dengan angka/harga verbatim: Free $0 (credit packs only, 2 video · 2 image + audio, no watermark, no commercial license), Starter $10/mo (600 credits/month, 60 credits/$1, 2 video · 8 image + audio, commercial license), Creator $35/mo "Most popular" (2,600 credits, 74 credits/$1, 8 video · 32 image + audio), Fancy $95/mo "Best value" (8,550 credits, 90 credits/$1, unlimited Vanta 3.0, unlimited parallel generations, priority queue, early access from $440/mo) + slider 8.6k–79k credits, $95–$880.
- Kalkulator "FIND YOUR PLAN": 8 chip use-case verbatim, slider Videos/Images + model picker, checkbox "Leave room for extra takes" +25%, estimasi awal 2,005 credits dan rekomendasi Creator $35/mo sesuai snapshot observasi.
- Enterprise Custom: provider Northwind, OpenMind Labs, Kestrel, MetricFlow Craft, Grove, Seedline + dedicated support.
- COMPARE PLANS: harga tahunan $8/$28/$76–$704 setelah −20%.
- WHAT YOUR MONTHLY CREDITS MAKE: Seedline 2.5 720p 5s = 122 credits; Nano Pear 2 = 7 credits.
- CREDIT PACKS: $25–$1,000 untuk 1,500–66,000 credits. ONE-TIME TOP UP: slider 60 credits per $1.
- Catatan "Last updated: October 28, 2026" di tempatnya (di atas footer halaman pricing).
- Footer: kolom Product/Developers/Company/Resources, 20 tautan footer verbatim, ©2026 MetricFlow Craft.
- Login/Signup menaut eksternal ke metricflowcraft.example (login/signup) — aplikasi gated tidak dibangun. Developers menaut ke https://metricflowcraft.example
- Yang TIDAK ADA tetap tidak ada: tidak ada form, popup, banner cookie, newsletter, pengalih bahasa, toggle gelap/terang, peta, 3D, embed YouTube/Instagram, pagination, atau tombol "back to top".

## Sisa pekerjaan verifikasi
15. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
16. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12 (isi homepage di bawah hero, halaman AI Video, logo, FAQ, subhead lengkap, tabel, pack, footer, kalkulator, slider, konflik hero gelap/terang).

## Batasan yang jujur
- Isi di balik login/paywall: aplikasi metricflowcraft.example gated — hanya tampilan luarnya yang ditiru; isi aplikasi tidak direplikasi.
- Data live: promo "Unlimited Vanta 3.0 this week" sensitif waktu — di replika, teks promo tampil sebagai snapshot observasi 22 Nov 2026.
- Foto/video berhak cipta: output video/gambar AI di hero dan galeri tidak disalin mentah — replika memakai stand-in gradien + label dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 14), bukan ditebak.
- Animasi "PRICING" staggered: keadaan akhirnya kata lengkap yang bisa dibaca — bukan frame tengah animasi yang dibekukan.
