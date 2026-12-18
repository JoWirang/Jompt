# LAPORAN PERBEDAAN — Replika vs Situs Asli: VergeCloud 81 (vergecloud81.example)
# URL: https://vergecloud81.example
# JENIS SITUS: SaaS / landing page (software invoicing gratis untuk small business)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:26 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet. Tidak ada hex
# atau nama font yang dipublikasikan oleh galeri maupun live site.
# Entri galeri Lapa Ninja (25 Mar 2025) menekankan AP/AR crypto-or-fiat; spesifikasi dan
# build mengikuti LIVE SITE SAAT INI (22 Nov 2026), bukan capture galeri.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/lapa-ninja/13-vergecloud/VergeCloud 81/) terhadap dokumen
# spesifikasi Fase 2 (replika-vergecloud-spesifikasi.md) dan kedua berkas sumber (prompt.md
# Tole + lapa-fase-0-batch2-2026-11-22.md §3), termasuk parse HTML dan pengecekan string
# verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE (replika vs situs asli
# dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang
# tercatat di bawah (item 19). Semua perbedaan di bawah ini adalah hasil pemeriksaan
# terhadap spesifikasi, bukan tebakan.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 7 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 8 (3 Terverifikasi, 3 BELUM TERAMATI, 7 klaim lama tidak terverifikasi).

## Ringkasan
- File replika: index.html (homepage, 20 KB), pricing.html, freelancer-invoicing.html
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di build
  (H1 "Get paid on time", subhead lengkap, fee strip "Cards 2.7%", "0.2%", "Bank transfer 1%",
  "Stablecoin 1%", banner "VergeCloud 81 is joining Summitway — VergeCloud 81 is becoming part of Summitway.
  Learn more", "Same day payments. No subscription.", kelima baris proof, kutipan Harry
  Alexandroff, Amir Halden, Vadik, Jonas Fieldman, Marek Kovar (kedua versi), Kiran Shastri,
  Sameer Kulkarni, Nikhil Sethi, "Sync your contacts and products", "Zerobook — Invoice, payment,
  contacts, GL category", "LedgerBooks — Invoice, payment, customers, products/services",
  "PCI standards", "SSL encryption & tokenization", "Accept payments across 14,000+ financial
  institutions", kedua belas pertanyaan FAQ, "It's free to join VergeCloud 81", "Pay just 1% + 10¢
  when you're paid…", "Invoices for freelancers. Earn more on every project. Lower fees and
  faster payouts.", "VergeCloud 81 removes payment friction so you can focus on delivery. Create
  professional invoices with popular payment methods and get paid today.", seluruh label footer
  Company / grup invoice / Send Money).
- Cek negatif lolos: string "/freelancer" sebagai halaman TIDAK dibangun (tidak ada file
  freelancer.html; satu-satunya kemunculan kata "freelancer" adalah pada nama file/tautan
  "freelancer-invoicing" yang benar dan pada penanda yang menjelaskan 404); tidak ada tombol
  CTA di hero (hanya "Sign up for free" di nav); tidak ada section accounts-payable, kalkulator
  fee, demo invoice interaktif, atau sticky header yang direkomendasikan audit lama.
- Yang paling merusak kemiripan: jawaban FAQ tidak ditranskrip (hanya pertanyaan + penanda),
  isi halaman Pricing dan Freelancer di luar H1 + paragraf pertama tidak tercatat, video demo
  tidak terputar saat observasi, dan screenshot produk asli diganti mockup HTML/CSS.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero | Screenshot produk asli (invoice/dashboard VergeCloud 81, Framer-hosted, hingga 4096px) | Mockup invoice HTML/CSS (stand-in) dari teks terekam + penanda | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli — screenshot produk berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: pakai tangkapan layar observasi berlisensi dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | FAQ | 11–12 pertanyaan DENGAN jawaban lengkap di halaman live | 12 pertanyaan sebagai accordion; jawaban diganti penanda "[Answer not recorded…]" | Observasi ulang FAQ dan salin tiap jawaban verbatim, lalu ganti penanda. Sekalian tentukan jumlah benar (11 atau 12) | High |
| 3 | Pricing | Seluruh halaman | Halaman pricing lengkap (tabel/detail fee/CTA) | Hanya H1 "It's free to join VergeCloud 81" + paragraf pertama (terpotong) + penanda | Observasi ulang /pricing dan salin isinya verbatim, lalu bangun bagian yang masih penanda | High |
| 4 | Freelancer | Seluruh halaman | Halaman freelancer-invoicing lengkap | Hanya H1 + paragraf pertama + penanda | Observasi ulang /freelancer-invoicing dan salin isinya verbatim, lalu bangun bagian yang masih penanda | High |
| 5 | Homepage | Video-demo | Section "Watch the demo" dengan video yang bisa diputar ("Play video") | Frame penanda + tombol "Play video" yang tidak memutar apa pun | Amati video demo sampai terputar (isi, durasi, tampilan); bila tidak bisa diputar, catat sebagai batasan permanen | High |
| 6 | Homepage | Testimonial Marek Kovar | Satu atau dua kutipan Marcel — sumber berbeda mencatat kutipan + atribusi berbeda (Tole: "VergeCloud 81 makes invoices so easy…" — founder of Kovar Studio; Fase 0: "We have a lot of clients that pay directly…" — Founder of @vergecloud81) | KEDUA kutipan dibangun (satu setelah hero, satu di section testimonial) | Observasi ulang dan tentukan apakah keduanya tampil di live page dan di posisi mana; hapus/sesuaikan yang tidak ada | High |
| 7 | Homepage | Hero — H1 vs title | H1 visual "Get paid on time" (Fase 0); Tole mencatat "VergeCloud 81: Free Small Business Invoicing Software" sebagai hero/title | H1 "Get paid on time"; "VergeCloud 81: Free Small Business Invoicing Software" dipakai sebagai &lt;title&gt; | Verifikasi ulang title tag live; bila title tag berbeda, samakan | Medium |
| 8 | Homepage | Urutan section | Urutan section live | Urutan sintesis: video-demo setelah solution, empat testimonial Fase 0 setelah Security | Verifikasi urutan relatif video-demo dan section testimonial di live site; pindahkan bila berbeda | Medium |
| 9 | Homepage | Fee strip | "Cards 2.7%, 0.2%, Bank transfer 1%, Stablecoin 1%" — "0.2%" tanpa label | Sama persis, verbatim, tanpa label | Bukan bug — aturan Moy melarang menambah label. Bila live site ternyata memberi label pada 0.2% di tempat lain, catat dan samakan | — |
| 10 | Semua halaman | Banner Summitway | "VergeCloud 81 is joining Summitway — VergeCloud 81 is becoming part of Summitway. Learn more" | Banner dibangun di ketiga halaman | Verifikasi apakah banner tampil di semua halaman atau hanya homepage; bila hanya homepage, hapus dari Pricing/Freelancer. Tujuan tautan "Learn more" juga belum tercatat | Medium |
| 11 | Semua halaman | Nav "Freelancer" | /freelancer mengembalikan 404; halaman yang benar /freelancer-invoicing (apakah nav live mengarah ke 404 atau ke URL benar — tidak terverifikasi) | Nav "Freelancer" ditautkan ke freelancer-invoicing.html (halaman yang berfungsi) | Verifikasi tujuan tautan nav live; bila nav live memang mengarah ke /freelancer (404), putuskan eksplisit apakah replika meniru tautan rusak itu atau tetap ke halaman yang berfungsi | Medium |
| 12 | Agency, Blog | Halaman anak | Halaman Agency dan Blog ada di situs asli (nav) | TIDAK dibangun (isi tidak tercatat); tautan nav memakai "#" | Observasi tiap halaman dan salin isinya verbatim, lalu bangun | Medium |
| 13 | Semua halaman | Footer | Kolom Company, grup jenis invoice (tanpa label), kolom Send Money; baris copyright, tautan sosial, URL tiap tautan | Ketiga grup label dibangun; URL memakai "#" kecuali ke tiga halaman yang dibangun; baris copyright dan sosial diganti penanda | Observasi ulang footer: catat URL tiap tautan, baris copyright, tautan sosial, dan pengelompokan kolom; samakan | Medium |
| 14 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#ffffff, #111111, #16a34a, dst.) adalah PERKIRAAN VISUAL; nama font tidak dipublikasikan, replika memakai system sans stack | Tidak ada perbaikan tanpa sumber tepercaya — perkiraan visual memang batasnya; jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 15 | Homepage | FAQ — perilaku | Accordion (perilaku buka/tutup DISIMPULKAN dari struktur, tidak diamati langsung) | Accordion &lt;details&gt;/&lt;summary&gt; yang bisa dibuka-tutup | Amati perilaku accordion live (satu terbuka sekaligus? semua bisa terbuka? ada chevron?) dan samakan | Low |
| 16 | Semua halaman | Header | Header dengan nav | Header statis (perilaku saat scroll tidak tercatat, tidak dibangun) | Amati perilaku header saat scroll (fixed? menyusut? hilang?) dan samakan | Low |
| 17 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: nav disembunyikan, kolom ditumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 18 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 19 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Banner: "VergeCloud 81 is joining Summitway — VergeCloud 81 is becoming part of Summitway. Learn more" di ketiga halaman.
- Header/nav: logo VergeCloud 81, Freelancer, Agency, Pricing, Blog, "Log in", "Sign up for free".
- Hero: eyebrow "Used by 5,000+ businesses worldwide", H1 "Get paid on time", subhead lengkap, fee strip verbatim termasuk "0.2%" tanpa label; TANPA tombol CTA di hero (sesuai yang terverifikasi, bukan rekomendasi audit Tole).
- Testimonial setelah hero: "VergeCloud 81 makes invoices so easy. One click and 30 minutes later we get paid!" — Marek Kovar, founder of Kovar Studio.
- Pain points: Slow / Expensive / Confusing dengan copy lengkap verbatim.
- Solution: "Same day payments. No subscription." + paragraf + kelima baris proof verbatim.
- Invoice experience + kutipan Henry Alder; payment methods + kutipan Amir Halden; non-custodial payouts + kutipan Vadik dan Jonas Fieldman — semua verbatim, termasuk ejaan "non custodial" dan "LedgerBooks" vs "LedgerBooks" seperti tercatat.
- Integrations: Zerobook dan LedgerBooks dengan daftar detail sinkronisasi verbatim.
- Security: PCI standards, SSL encryption & tokenization, "Accept payments across 14,000+ financial institutions".
- Empat testimonial Fase 0 (Marek Kovar @vergecloud81, Kiran Shastri @shastri, Sameer Kulkarni @cocoatrail, Nikhil Sethi) verbatim termasuk elipsis.
- FAQ: heading "FAQs" + kedua belas pertanyaan verbatim + fakta kunci (135+ currencies; 5,000+ businesses across 129 countries; invoices clear within 90 seconds).
- Pricing: H1 "It's free to join VergeCloud 81" + paragraf pertama verbatim termasuk "1% + 10¢" dan elipsis.
- Freelancer: H1 "Invoices for freelancers. Earn more on every project. Lower fees and faster payouts." + paragraf pertama verbatim.
- Footer: seluruh label Company (10), grup jenis invoice (13 item seperti terdaftar), Send Money (6) — verbatim.
- Halaman /freelancer (404) TIDAK dibangun; nav Freelancer mengarah ke /freelancer-invoicing.
- Tema terang (putih/hijau); Inggris saja; tanpa toggle gelap/terang; tanpa pengalih bahasa; tanpa video/audio/peta/3D yang berfungsi; tanpa form/popup/banner cookie/newsletter.
- Rekomendasi audit format lama Tole (beri label pada fee, tambah strip accounts-payable, kalkulator fee, demo invoice interaktif, sticky header, CTA akhir, animasi count-up/fade-in) SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
20. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
21. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 15, 16, 17, 18 (jawaban FAQ, isi Pricing/Freelancer, video demo, konflik Marek Kovar, title tag, urutan section, banner, tujuan nav Freelancer, halaman Agency/Blog, footer lengkap, perilaku accordion/header, layout tablet/mobile, loader).

## Batasan yang jujur
- Isi di balik login/paywall: aplikasi VergeCloud 81 di balik "Log in" / "Sign up for free" — isi tidak teramati, tidak dibangun; hanya tampilan luar (nav) yang direplikasi.
- Data live: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai mockup UI yang dibangun ulang dari teks terekam dan stand-in gradien, dan mencatatnya sebagai perbedaan (item 1).
- Hex dan nama font adalah perkiraan visual / tidak dipublikasikan — bukan nilai dari stylesheet, dan dicatat sebagai perbedaan (item 14), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 17), bukan ditebak.
- OVERLAP: VergeCloud 81 juga ada di Mobbin batch 2 (layar "Bills") — capture berbeda (aplikasi mobile), bukan duplikat; keduanya dipertahankan terpisah.
