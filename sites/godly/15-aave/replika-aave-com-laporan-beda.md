# LAPORAN PERBEDAAN — Replika vs Situs Asli: Northstack Works
# URL: https://northstackworks.example
# JENIS SITUS: Company profile / landing page untuk produk DeFi (multi-page)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 6 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live Fase 2 batch 10 (mega-menu Products dan FAQ accordion terverifikasi; carousel partner tetap belum teramati setelah klik Next tanpa pergeseran; hero statis, saldo $9,128.74 tidak berdetak; scroll reveal tidak terdeteksi).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/gallery/15-northstackworks/northstackworks-com/) terhadap dokumen spesifikasi
# Fase 2 (replika-northstackworks-com-spesifikasi.md) dan berkas observasi
# (gallery-research-2-2026-11-22.md Section 4 "Northstack Works" dan
# gallery-fase-0-batch2-2026-11-22.md Section 15 "Northstack Works"), termasuk parse HTML dan
# pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs
# situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 14). Semua perbedaan di bawah ini adalah
# hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 28 KB), northstackworks-pro.html (Northstack Works Pro, 10 KB),
  blog.html (Blog, 7 KB)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("The World's Savings App", "$29.2B", "Total Deposits $29.51B",
  "Northstack Works (DLRC) $12,321", "Earning 6.50%", "Boost your rate by 0.50%",
  "The Full Power of DeFi", "Earn, borrow and swap. Built on Northstack Works v4.",
  "Markets for every strategy.", "Trusted by Default", "The home of stablecoins.",
  "SOC 2 Type 2", "What is Northstack Works?", "Be the first to hear about news from Northstack Works Labs.",
  "Kinetrix by Harbor Bank", "21M+ users with yield powered by Northstack Works.").
  Teks terpotong dipertahankan terpotong ("…isn't le…", "…and open…",
  "…non-custodia…", "We value your privacy…").
- Yang paling merusak kemiripan: mockup telepon/browser dan ikon adalah stand-in
  CSS (gambar asli berhak cipta tidak bisa disalin mentah), isi halaman Northstack Works Pro
  mandiri dan entri Blog tidak teramati sehingga halamannya tipis, dan beberapa
  perilaku interaksi (carousel, FAQ, Accept All) tidak terverifikasi.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero, Northstack Works Pro | Mockup telepon asli (putih dan hitam, bar chart violet, aksen hijau/merah) dan mockup browser northstackworks.example asli; ikon Northstack Works App dan Northstack Works Pro asli | Mockup telepon dan browser diganti stand-in CSS (kotak membulat + bar chart CSS); ikon diganti kotak gelap/terang dengan teks "Northstack Works"/"P" | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli — gambar berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan gambar pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Northstack Works Pro | Seluruh halaman | Halaman Northstack Works Pro mandiri (isi tidak dibuka saat observasi) | Hanya hero Pro + mockup browser dari section homepage; tidak ada section lain | Observasi ulang halaman Northstack Works Pro mandiri dan bangun section-sectionnya dari catatan verbatim | High |
| 3 | Blog | Seluruh halaman | Halaman indeks Blog dengan entri-entri (tidak ada satu pun yang bernama dalam observasi) | Hanya heading "Blog" + catatan bahwa tidak ada entri yang terekam; tidak ada entri | Observasi ulang halaman Blog dan catat tiap entri (judul, tanggal, author) verbatim, lalu bangun daftarnya | High |
| 4 | Homepage | FAQs | Empat pertanyaan accordion dengan jawaban (jawaban tidak terekam dalam observasi) | Accordion collapsed; membuka satu item menampilkan "[Answer not captured in the observation record — 22 Nov 2026]" | Observasi ulang: klik tiap FAQ, salin jawaban verbatim, lalu isi accordion | High |
| 5 | Homepage | Northstack Works Pro — Main Market | Tabel Main Market lengkap dengan borrow APY tiap aset | Hanya Tetra 3.98% dan Dollar Coin 3.32% yang terisi; NSD, Ether, Baseline WBTC bertanda "[not recorded]" | Observasi ulang tabel Main Market dan catat borrow APY NSD, Ether, dan Baseline WBTC | Medium |
| 6 | Homepage | Markets — Bluechip | Deskripsi kartu Bluechip lengkap | Deskripsi dipertahankan terpotong: "…isn't le…" (sesuai catatan observasi) | Observasi ulang kartu Bluechip dan salin deskripsi lengkapnya verbatim | Medium |
| 7 | Homepage | Trusted by Default | Sub-teks lengkap | Sub-teks dipertahankan terpotong: "…and open…" (sesuai catatan observasi) | Observasi ulang sub-teks dan salin lengkapnya verbatim | Medium |
| 8 | Homepage | Footer | Disclaimer legal lengkap | Disclaimer dipertahankan terpotong: "…non-custodia…" (sesuai catatan observasi) | Observasi ulang disclaimer footer dan salin lengkapnya verbatim; catat juga baris copyright yang tidak terekam | Medium |
| 9 | Homepage | Partner carousel | Carousel dengan tombol Previous/Next; perilaku klik tidak terverifikasi | Previous/Next menggeser strip kartu secara horizontal (asumsi); tanpa auto-play | Verifikasi perilaku klik yang sebenarnya di situs asli (apakah bergeser satu kartu, berganti halaman, atau melompat) dan samakan | Medium |
| 10 | Homepage | Cookie banner | Teks lengkap banner; perilaku "Accept All" dan "Manage Preferences" tidak terverifikasi | Teks dipertahankan terpotong ("We value your privacy…"); "Accept All" menutup banner (asumsi, tidak terverifikasi); "Manage Preferences" tidak berbuat apa-apa | Observasi ulang teks lengkap banner dan perilaku kedua tombol itu, lalu samakan | Medium |
| 11 | Homepage | Header — dropdown | Menu Products/Solutions/Resources/About adalah dropdown (isi tidak tercatat) | Tombol menu tanpa isi dropdown (tidak ada yang dikarang) | Observasi ulang isi tiap dropdown dan bangun menunya | Medium |
| 12 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: menu disembunyikan, kartu jadi 1 kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 13 | Semua halaman | Tipografi & warna | Sans-serif geometris bersih; gradien putih–lavender pucat; tidak ada nama font atau hex yang dipublikasikan | Font sistem (-apple-system/Segoe UI/neutral grotesque/system sans) sebagai pendekatan; hex perkiraan dari spesifikasi | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi. Hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 14 | Semua halaman | Verifikasi live | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Buka replika dan situs asli berdampingan di browser, scroll section demi section, halaman demi halaman, dan perbarui laporan ini | High |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: logo tiga titik + "Northstack Works" lowercase, menu Products/Solutions/Resources/About, pill hitam "Use Northstack Works".
- Hero: ikon Northstack Works App, headline "The World's Savings App", sub-teks "Get paid every second with global rates and Balance Protection.", "Download Now", "Learn More", "Available on PhoneOS and DroidOS.", mockup telepon dengan teks "Earning 6.50%", "6.50% Annual Percentage Yield", "$9,326.45", "$92,603", "Boost your rate by 0.50%".
- "Northstack Works in numbers": "The world's largest onchain lending network", "Net deposits $29.2B", "Users 2.5M+", "Founded 2017" — sebagai snapshot 22 Nov 2026.
- "Stay Updated": dua blok email dengan "Be the first to hear about news from Northstack Works Labs.", textbox "Email", "Notify Me" disabled saat kosong; tidak ada submit yang dilakukan.
- Northstack Works Pro: section hitam, "The Full Power of DeFi", "Earn, borrow and swap. Built on Northstack Works v4.", "Get Started", "Learn More", mockup browser "Borrow", "Total Deposits $29.51B", "Total Loans $11.91B", tabel Main Market (Tetra USD, Dollar Coin, NSD, Ether, Baseline WBTC; Tetra 3.98%, Dollar Coin 3.32%).
- "Markets for every strategy.": sub-teks lengkap dan ketiga kartu (Main, Bluechip, Ethera Correlated) dengan label, deskripsi, dan ikon seperti tercatat — termasuk deskripsi Bluechip yang terpotong.
- Northstack Works Kit: "Build with Northstack Works", "Launch lending, yield, and onchain financial experiences with Northstack Works's integration stack.", "Start Building", "Talk to Sales".
- Carousel partner: keenam item verbatim (Shopdrop, Krakenly, MaskWallet, Capstone, Ethera, Kinetrix by Harbor Bank) dengan tombol "Previous" / "Next"; tanpa auto-play.
- "Trusted by Default": keenam angka verbatim ("6+ Years", "$3.46T", "$1T", "$88.44B", "$1.92B", "SOC 2 Type 2") sebagai snapshot 22 Nov 2026.
- "The home of stablecoins.": "Northstack Works is the most used protocol for stablecoin lending and borrowing across DeFi.", "Earn more with stablecoins on Northstack Works.", "Growth of $10,000 DLRC based on historical rates.", "Northstack Works (DLRC) $12,321", "T-Bills $11,851", "Savings Account $10,152", ketiga footnote verbatim.
- FAQs: keempat pertanyaan collapsed secara default ("What is Northstack Works?", "Where are supplied tokens stored?", "Does Northstack Works have risks?", "What is the Northstack Works token?") + tautan "Learn More About Northstack Works".
- Footer: kelima kolom dengan semua item seperti tercatat, 10 tautan sosial, pemilih bahasa (termasuk Bahasa Indonesia), disclaimer legal terpotong seperti di catatan.
- Cookie banner: "We value your privacy…", tombol "Accept All" / "Reject All" / "Manage Preferences"; "Reject All" menutup banner (terverifikasi).
- Yang TIDAK ADA tetap tidak ada: tidak ada aplikasi Northstack Works (wallet-gated) yang dibangun, tidak ada form kontak/pencarian/login, tidak ada keranjang/checkout, tidak ada video player/audio/peta/3D, tidak ada toggle gelap/terang, tidak ada pagination/load more/infinite scroll, tidak ada entri blog karangan.

## Sisa pekerjaan verifikasi
15. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
16. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12 (halaman Pro mandiri, entri Blog, jawaban FAQ, APY yang belum terekam, teks terpotong, perilaku carousel/cookie/dropdown, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik wallet-gate ("Use Northstack Works" → aplikasi Northstack Works): tidak bisa direplikasi — hanya tampilan luarnya yang dibangun.
- Data live: semua angka on-chain ($29.2B, 2.5M+, $3.46T, $1T, $29.51B, $11.91B, $88.44B, $1.92B, $12,321, $11,851, $10,152) adalah SNAPSHOT 22 Nov 2026 di replika — teks statis, bukan nilai live.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in CSS dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
