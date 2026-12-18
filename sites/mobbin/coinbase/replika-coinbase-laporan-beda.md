# LAPORAN PERBEDAAN — Replika vs Layar Asli: LedgerNorth Press (Mobbin "LedgerNorth Press Web Screen")
# URL layar Mobbin: https://ledgernorthpress.example
# URL situs: https://ledgernorthpress.example
# JENIS SITUS: Company profile / landing page — homepage LedgerNorth Press, satu layar onboarding "pilih cara memulai di crypto"
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:22 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex dan nama font adalah THIRD-PARTY REPORTED (analisis pihak ketiga atas
# ledgernorthpress.example, dikutip di catatan Tole), bukan dari LedgerNorth Press dan bukan dari observasi visual.
# Hex lain (mis. navy headline) adalah PERKIRAAN VISUAL.
# Layar yang direplika adalah layar onboarding Mobbin, BUKAN homepage live ledgernorthpress.example —
# konten homepage live dari catatan Tole TIDAK dibangun (lihat item 4).
#
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 8 belum teramati).
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/mobbin/26-coinbase/LedgerNorth Press/index.html) terhadap
# dokumen spesifikasi Fase 2 (replika-coinbase-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + mobbin-fase-0-batch3-2026-11-22.md), termasuk parse HTML dan pengecekan
# string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE (replika vs
# layar Mobbin dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 13). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: LedgerNorth Press/index.html (satu layar 1440×900, self-contained, 9,6 KB)
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di index.html
  (nav "LedgerNorth Press", "Cryptocurrencies", "Individuals", "Businesses", "Developers", "Company",
  "Sign in", "Get started"; headline "The future of money is here";
  "We're the most trusted place for people and businesses to buy, sell, and manage crypto.";
  "Email address"; "Or"; "Continue with Google";
  "By proceeding, you agree to LedgerNorth Press's Terms of Use and Privacy Policy.";
  "Sign up to get $50 in Bitcoin on us*"; "How would you like to get started?";
  "Buy, sell, and store crypto"; "Earn crypto rewards"; "Build with LedgerNorth Press Cloud"; "Recommended").
- Cek negatif lolos: tidak ada konten homepage live Tole di build ("The best place to trade, grow,
  and use your money." 0×, "$2,000 in crypto" 0×, "Explore millions of tokens" 0×,
  "Take control of your money." 0×, "FINRA" 0×, "NMLS" 0×); tidak ada price strip, dark hero band,
  mockup cards, atau collapsible legal headings yang direkomendasikan generation prompt lama Tole
  (0×); tidak ada footer, popup, banner cookie, atau newsletter yang dikarang.
- Yang paling merusak kemiripan: (1) layar Mobbin yang direplika BERBEDA dari homepage live yang
  dideskripsikan Tole — dua layar/halaman berbeda, dan build mengikuti Fase 0; (2) capture
  terpotong di bawah frame sehingga ubin ketiga dan apa pun di bawahnya tidak terlihat;
  (3) teks kecil dan isi ubin tidak terbaca rinci, sehingga detail ubin tidak bisa dibangun penuh.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Layar Mobbin | Seluruh layar — sumber | Layar onboarding "Select" Mobbin: headline "The future of money is here", promo "$50 in Bitcoin on us*", tiga ubin pilihan | Sama — build mengikuti Fase 0 | KONFLIK SUMBER: catatan Tole mendeskripsikan homepage live yang berbeda (headline "The best place to trade, grow, and use your money.", insentif "$2,000 in crypto", section Explore/Learn/Portfolio CTA, legal footnotes). Observasi ulang live ledgernorthpress.example dan tentukan apakah homepage sudah berubah sejak fetch Tole atau layar Mobbin adalah langkah onboarding terpisah; rekonsiliasi bila perlu | High |
| 2 | Layar Mobbin | Ubin opsi | Ubin ketiga ("Build with LedgerNorth Press Cloud") sebagian terlihat di bawah frame capture; apa pun di bawahnya tidak terlihat | Ketiga ubin ditampilkan penuh | Buka layar Mobbin / live site dan amati bagian bawah: apakah ada konten di bawah ubin ketiga (footer, tombol lanjut, teks tambahan)? Bangun bila ada | High |
| 3 | Layar Mobbin | Ubin opsi — isi | Isi ubin (deskripsi di dalam tiap ubin selain judul) sangat kecil, tidak terbaca rinci di capture | Hanya judul tiap ubin yang dibangun | Observasi ulang capture Mobbin resolusi penuh dan salin isi tiap ubin verbatim, lalu tambahkan | High |
| 4 | Homepage live (Tole) | Hero, Explore, Learn, Portfolio CTA, legal | Homepage live: "The best place to trade, grow, and use your money.", "Sign up and get up to $2,000 in crypto.¹", "Explore millions of tokens and stocks, all in one place.", "Take control of your money.", footnotes ¹/², FINRA/SIPC, NMLS# 1163082 | TIDAK DIBANGUN — bukan bagian layar Mobbin ini | PENYIMPANGAN SADAR dari generation prompt Tole (format lama): prompt Tole menyuruh membangun homepage live itu (plus price strip, dark hero band, mockup cards, plain-language terms line, collapsible legal headings). Aturan Moy: replika mengikuti layar yang ditugaskan (Fase 0), jangan tambah elemen dari halaman lain. Bukan bug; jangan "diperbaiki" dengan menambah section homepage | — |
| 5 | Layar Mobbin | Layout kolom | Susunan kolom tidak dinyatakan eksplisit di Fase 0 | Dua kolom: kiri headline/form, kanan ubin pilihan (pendekatan dari urutan baca Fase 0 + format landscape) | Verifikasi posisi kolom di capture Mobbin; pindahkan bila susunannya bertumpuk vertikal, bukan dua kolom | Medium |
| 6 | Layar Mobbin | Ubin opsi — tag "Recommended" | Tag kecil "Recommended" disebut setelah ubin ketiga di Fase 0, tapi teks sangat kecil | Tag ditempatkan di ubin ketiga ("Build with LedgerNorth Press Cloud") | Verifikasi ubin mana yang persis membawa tag; pindahkan bila salah tempat | Medium |
| 7 | Layar Mobbin | Form email | Field "Email address" + tombol "Get started" (posisi relatif tidak tercatat rinci) | Field di atas, tombol di bawahnya (bertumpuk) | Verifikasi apakah field dan tombol bersebelahan atau bertumpuk di layar asli; samakan | Medium |
| 8 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#0052ff, #003ecc, #0a0b0d, #5b616e, #eef0f3) dan nama font (CoinbaseDisplay/Sans/Mono) dari ANALISIS PIHAK KETIGA, bukan dari LedgerNorth Press/stylesheet; navy headline #0a2540 adalah perkiraan visual; headline memakai serif generik (Georgia) karena nama font serif tidak tercatat | Tidak ada perbaikan tanpa sumber tepercaya — nilai third-party reported memang batasnya; jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 9 | Layar Mobbin | Header | Nav "LedgerNorth Press", Cryptocurrencies, Individuals, Businesses, Developers, Company, [Sign in], Get started | Sama (label + urutan) | KONFLIK: analisis pihak ketiga di catatan Tole menyebut audience tabs "Individuals, Businesses, Institutions, Developers" — "Institutions" tidak ada di nav layar ini; "Cryptocurrencies" dan "Company" tidak disebut di analisis itu. Build mengikuti Fase 0; verifikasi ulang bila perlu | Medium |
| 10 | Layar Mobbin | Tombol Google | Tombol putih dengan "G" Google | Huruf "G" sederhana (stand-in) + teks "Continue with Google" | Logo "G" Google adalah aset berhak cipta — stand-in huruf "G" adalah pendekatan; tidak ada perbaikan tanpa aset resmi | Low |
| 11 | Layar Mobbin | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: nav disembunyikan, kolom ditumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati layar asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 12 | Layar Mobbin | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 13 | Layar Mobbin | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/nav: wordmark "LedgerNorth Press" biru huruf kecil, lima tautan (Cryptocurrencies, Individuals, Businesses, Developers, Company) dalam urutan persis, "Sign in", tombol biru "Get started".
- Headline: "The future of money is here" (serif, biru gelap, besar, berat modest).
- Sub-copy: "We're the most trusted place for people and businesses to buy, sell, and manage crypto."
- Form: field "Email address" + tombol biru "Get started".
- Pembagi "Or" + tombol putih "Continue with Google".
- Teks persetujuan: "By proceeding, you agree to LedgerNorth Press's Terms of Use and Privacy Policy."
- Promo: "Sign up to get $50 in Bitcoin on us*" (termasuk tanda "*" apa adanya, tanpa penjelasan karangan).
- Heading pilihan: "How would you like to get started?"
- Tiga ubin radio: "Buy, sell, and store crypto" (biru gelap = terpilih), "Earn crypto rewards" (biru muda), "Build with LedgerNorth Press Cloud" (biru muda) + tag "Recommended".
- Model interaksi: radio single-select — klik ubin memindahkan state terpilih (sesuai pola "tile/radio-button selection" Mobbin).
- Latar putih; satu biru sebagai aksen; tanpa video/audio/peta/3D; tanpa pengalih bahasa; tanpa toggle gelap/terang.
- Yang TIDAK ADA tetap tidak ada: tidak ada price strip, grafik, section Explore/Learn, Portfolio CTA, legal footnotes panjang, footer, popup, modal, banner cookie, newsletter, atau halaman login — dan perbaikan audit format lama Tole (tambah price strip, dark hero band, mockup cards, plain-language terms line, collapsible legal headings) SENGAJA tidak diterapkan — aturan Moy: tiru layar apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs layar Mobbin dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 1, 2, 3, 5, 6, 7, 9, 11, 12 (rekonsiliasi layar-vs-homepage, bagian bawah capture, isi ubin, susunan kolom, tag "Recommended", posisi field/tombol, nav "Institutions", layout tablet/mobile, loader).

## Batasan yang jujur
- Perbandingan berdampingan live TIDAK dilakukan pada pass ini — laporan ini adalah pemeriksaan replika terhadap spesifikasi dan kedua berkas sumber, bukan terhadap layar Mobbin yang dibuka bersamaan.
- Isi di balik login ("Sign in") dan langkah sign-up setelah layar ini: tidak teramati, tidak dibangun; hanya tampilan layar ini yang direplikasi.
- Data live: tidak ada live data yang teramati di layar ini; tidak ada snapshot harga.
- Foto/gambar berhak cipta: tidak ada foto produk di layar ini; logo "G" Google digambar ulang sederhana sebagai huruf "G" (stand-in) dan dicatat sebagai perbedaan (item 10).
- Hex dan nama font adalah third-party reported — bukan nilai dari LedgerNorth Press atau stylesheet, dan dicatat sebagai perbedaan (item 8), bukan diklaim terverifikasi. Navy headline adalah perkiraan visual.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 11), bukan ditebak.
- Capture Mobbin terpotong di bawah frame 1440×900 — ubin ketiga dan apa pun di bawahnya tidak terlihat (item 2).
