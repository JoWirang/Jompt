# LAPORAN PERBEDAAN — Replika vs Situs Asli: Northstack East (northstackeast.example)
# URL: https://northstackeast.example
# JENIS SITUS: Company profile / landing page (SaaS marketing/landing site — payments infrastructure & data security)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:26 WIB | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 7 belum teramati).
# Revisi 23 Nov: §8A direvisi dari observasi live batch 9 — 15 gerakan (4 Terverifikasi, 11 belum teramati): feed transaksi live + tooltip "Toggle BIN Lookup" + mega-menu Products terverifikasi; logo row, string terenkripsi, dan scroll reveal BELUM TERAMATI; klaim lama Tole (fade tabel, string mengetik, glow/drift, fade/rise) tetap TIDAK terverifikasi; konflik baru dicatat di §12 spec (set toggle BIN Lookup vs Fase 0, nilai tabel live, isi dropdown Products).
# Catatan: semua hex dan nama font adalah THIRD-PARTY REPORTED (pengukuran live-DOM
# ala Emblematic/getdesign.md; BestSaaSWebDesigns, Nov 2026), bukan dari Northstack East
# dan bukan dari observasi visual. Green badge = perkiraan visual (no hex published).
# Entri galeri Godly mengkurasi positioning lama ("Effortless Encryption for Developers");
# spesifikasi dan build mengikuti LIVE SITE SAAT INI (22 Nov 2026), yang memimpin dengan payments.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/godly/08-evervault/Northstack East/) terhadap dokumen
# spesifikasi Fase 2 (replika-evervault-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + godly-fase-0-batch1-2026-11-22.md §7), termasuk parse HTML dan
# pengecekan string verbatim otomatis (rendered-text) plus cek negatif terhadap
# karangan dari generation prompt format lama Tole. Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
# itu sisa pekerjaan yang tercatat di bawah (item 17). Semua perbedaan di bawah ini
# adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 27 KB), pricing.html (7 KB, kerangka), customers.html (7 KB, kerangka)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di index.html
  (headline "Take control of your payments", subhead Fase 0 lengkap, keempat toggle Fase 0,
  badge "APPROVED", kedua blok product line lengkap, heading + paragraf "Modular components for
  modern payments", keenam nama grid, string token terenkripsi persis seperti tercatat (terpotong),
  "Built for developers" + "Easy to integrate and operate at scale", kedua quote Ramp lengkap
  dengan atribusi, "See how teams use Northstack East", "Explore more ways to use Northstack East" + ketiga
  tile, "Build your optimal payment setup" + sub-teksnya, newsletter "Subscribe to our newsletter"
  + "Sign up to get access to the latest product insights.", keempat heading footer + semua
  tautan footer, "All systems normal", "© 2026 Northstack East Inc. All rights reserved.",
  "Log in" / "Get Started", badge "PCI DSS 4.0.1 Level One" / "SOC 2 Type II").
  Satu "MISS" awal pada subhead hero ternyata hanya perbedaan encoding apostrof
  (&rsquo; vs ') — teks terkonfirmasi hadir verbatim lewat grep langsung.
- Pengecekan pricing/customers: H1 + paragraf pertama terkonfirmasi di kedua halaman
  ("Pricing" / "Usage-based pricing."; "Customers" / "Companies using Northstack East to take
  control of their payments stack.").
- Cek negatif lolos: tidak ada satu pun karangan generation prompt lama Tole di build
  (0× subhead versi Tole, 0× "$995"/"$395"/"$600"/"$295"/"$0.03"/"$0.25",
  0× "Start free in the sandbox", 0× "Talk to sales",
  0× label payload "Encrypted card payload — this is what your servers see",
  0× deskripsi grid karangan, 0× teks announcement karangan, 0× "BIN Lookup").
- Yang paling merusak kemiripan: banyak isi tidak tercatat di kedua sumber (nilai tabel
  transaksi, deskripsi grid, isi code snippet, judul case-study, isi /pricing dan
  /customers, teks announcement), sehingga bagian itu hanya penanda — dan dua konflik
  sumber (subhead hero, toggle demo) yang diselesaikan mengikuti Fase 0.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero — demo pembayaran | Tabel transaksi dengan card ID, processor tag, badge "APPROVED", total volume, acceptance rate hijau; isi tabel per toggle | Pola tabel terekam (5 baris stand-in + badge "APPROVED") + penanda total volume/acceptance rate tidak tercatat; toggle hanya mengubah state aktif | Observasi ulang homepage dan salin nilai baris, total volume, angka acceptance rate, dan isi per toggle verbatim, lalu ganti stand-in/penanda | High |
| 2 | Homepage | Hero — subhead | Subhead live | Subhead Fase 0: "The payments infrastructure that puts you back in control. Process payments, cut costs, and reduce risk by routing smarter and keeping your customers' data secure." | KONFLIK SUMBER: catatan Tole mencatat subhead lain ("Collect, store, and forward card data without exposing raw data to your infrastructure, cutting PCI requirements by up to 95%."). Observasi ulang live dan tentukan mana yang tampil saat ini (atau apakah keduanya tampil di posisi berbeda) | High |
| 3 | Homepage | Hero — demo toggle | Toggle demo live | Toggle Fase 0: "Fraud & risk", "Network tokens", "Smart routing", "3D Secure" | KONFLIK SUMBER: catatan Tole mencatat ("Encryption", "Relay", "BIN Lookup", "3D Secure"). Observasi ulang live dan tentukan set toggle yang benar; bila toggle berganti isi tabel, catat isi per toggle | High |
| 4 | Pricing, Customers | Halaman anak | Halaman-halaman tersebut ada di situs asli dengan isi lengkap | Pricing/Customers hanya kerangka (H1 + paragraf pertama + penanda); Docs/Company/halaman produk TIDAK dibangun | Observasi tiap halaman dan salin isinya verbatim, lalu bangun halaman yang masih kerangka/tidak ada | High |
| 5 | Pricing | Harga | Harga live di /pricing | TIDAK ADA harga di replika (sengaja) | Observasi ulang /pricing live dan salin harga saat ini verbatim. JANGAN pakai angka pihak ketiga yang bertentangan ($995/mo Enigma Vault vs $395/mo G2) sebagai harga saat ini | High |
| 6 | Homepage | Hero — announcement bar | Thin bar dengan pill violet "New" + satu baris pengumuman | Pill "New" + penanda teks tidak tercatat | Observasi ulang dan salin teks pengumuman verbatim, lalu ganti penanda | Medium |
| 7 | Homepage | Product grid | Grid tiga kolom dengan judul + deskripsi satu baris per produk | Enam nama produk + penanda deskripsi tidak tercatat | Observasi ulang grid dan salin deskripsi tiap item + jumlah total item verbatim | Medium |
| 8 | Homepage | Card-data model | Visual payload + server/function code snippet + payments logo | Token string (terpotong seperti tercatat, aria-hidden) + panel code berisi penanda | Observasi ulang dan salin isi code snippet + identifikasi payments logo; lengkapi panel code | Medium |
| 9 | Homepage | Card-data model — badge sertifikasi | Empat badge sertifikasi di homepage | Enam badge teks (PCI DSS 4.0.1 Level One, SOC 2 Type II, CSA STAR, EMVCo 3D Secure, GDPR, HIPAA) — third-party reported | Verifikasi set persis keempat badge yang tampil di homepage live; samakan jumlah dan namanya | Medium |
| 10 | Homepage | Built for developers | Code sample (encrypt call) | Panel code berisi penanda | Observasi ulang dan salin isi code sample verbatim | Medium |
| 11 | Homepage | Case studies | Tiga kartu case-study dengan judul + isi | Tiga kartu berisi penanda | Observasi ulang dan salin judul + isi ketiga kartu verbatim | Medium |
| 12 | Homepage | Testimonial | Quote Ramp di homepage | Dua quote Ramp (Kevin McHale + Eli Block) di satu section testimonial | Verifikasi apakah kedua quote tampil di homepage yang sama / posisi yang sama, atau satu di antaranya dari halaman lain; pindahkan bila salah tempat | Medium |
| 13 | Homepage | Explore tiles | Tiga tile dengan mockup + tombol panah violet | Tiga tile (judul + mockup stand-in + panah) | Verifikasi deskripsi tiap tile + target tautan tombol panah; ganti mockup stand-in dengan visual yang sesuai bila tersedia | Medium |
| 14 | Homepage | Closing CTA | "Build your optimal payment setup" + sub-teks (+ tombol?) | Heading + sub-teks, tanpa tombol | Verifikasi apakah section ini punya tombol CTA di live site; bila ada, salin labelnya verbatim dan tambahkan | Medium |
| 15 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#040318 / #010314, #6633ee, #17252a) dan nama font (Roobert, Inter) dari ANALISIS PIHAK KETIGA, bukan dari Northstack East/stylesheet; hijau badge = perkiraan visual | Tidak ada perbaikan tanpa sumber tepercaya — nilai third-party reported memang batasnya; jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 16 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: nav disembunyikan, kolom ditumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 17 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |
| 18 | Homepage | Hero — headline rotasi | Headline "Take control of your payments" + "encryption" sebagai state kedua (rotasi/bergantian, per fetch Tole) | Kedua state berganti tiap 4 detik; keadaan akhir selalu teks yang bisa dibaca | Verifikasi apakah "encryption" memang berotasi, berapa lama tiap state, dan apakah ada state lain; samakan timing bila berbeda | Low |
| 19 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 20 | Homepage | Header | Perilaku header saat scroll | Header statis di replika | Amati apakah header fixed/menyusut/hilang saat scroll; samakan bila berbeda | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/nav: wordmark Northstack East, Products, Customers, Pricing, Docs, Company, "Log in", "Get Started"; nav pill floating.
- Hero: headline "Take control of your payments", subhead Fase 0 lengkap verbatim, demo toggle + tabel dengan badge "APPROVED".
- Product line: blok "payments" dan "Compliance" lengkap verbatim.
- "Modular components for modern payments": heading + paragraf lengkap verbatim; keenam nama produk tercatat.
- Card-data model: heading + token string terenkripsi persis seperti tercatat (terpotong, aria-hidden, dengan padanan teks).
- "Built for developers": heading + "Easy to integrate and operate at scale".
- Testimonial: kedua quote Ramp lengkap verbatim dengan atribusi.
- "See how teams use Northstack East" dan "Explore more ways to use Northstack East": heading + ketiga tile ("Embedded finance", "Wallet recovery", "Sensitive data").
- Closing CTA: "Build your optimal payment setup" + "You define the strategy. We provide the infrastructure to power it."
- Footer: newsletter "Subscribe to our newsletter" + "Sign up to get access to the latest product insights." (form tampilan saja, tidak berfungsi); empat kolom PRODUCTS / COMPANY / RESOURCES / LEGAL dengan semua tautan tercatat; "Status — All systems normal"; "© 2026 Northstack East Inc. All rights reserved."
- /pricing: H1 "Pricing" + "Usage-based pricing." /customers: H1 "Customers" + "Companies using Northstack East to take control of their payments stack."
- Tema ungu gelap/hitam; tidak ada toggle gelap/terang; tidak ada video/audio/peta/3D; tidak ada pengalih bahasa.
- Yang TIDAK ADA tetap tidak ada: tidak ada harga yang dikarang, tidak ada tombol hero/CTA yang dikarang, tidak ada teks announcement karangan, tidak ada popup/modal/banner cookie, tidak ada kolom pencarian/keranjang/checkout, tidak ada login di landing publik.
- Penyimpangan sadar dari generation prompt format lama Tole (tambah teks announcement, tombol "Get started"/"Talk to sales", baris sandbox, label payload, deskripsi grid karangan, judul case-study karangan) SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah. Bukan bug; jangan "diperbaiki" dengan menambahkannya.

## Sisa pekerjaan verifikasi
21. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
22. Observasi ulang untuk menutup item 1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16, 18, 19, 20 (nilai tabel + isi per toggle, subhead, set toggle, harga, announcement, deskripsi grid, code snippet, badge, code sample dev, kartu case-study, posisi quote, tile, tombol CTA, layout tablet/mobile, rotasi headline, loader, perilaku header).

## Batasan yang jujur
- Isi di balik login/paywall: halaman di balik "Log in" / "Get Started" — isi tidak teramati, tidak dibangun; hanya tampilan luar (tautan header) yang direplikasi.
- Data live: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai mockup yang dibangun ulang dari teks terekam dan stand-in gradien (tabel transaksi, token string, mockup tile), dan mencatatnya sebagai perbedaan (item 1, 8, 13).
- Hex dan nama font adalah third-party reported (pengukuran live-DOM ala Emblematic/getdesign.md; BestSaaSWebDesigns, Nov 2026) — bukan nilai dari Northstack East atau stylesheet, dan dicatat sebagai perbedaan (item 15), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 16), bukan ditebak.
- Harga pihak ketiga yang bertentangan ($995/mo vs $395/mo dkk.) sengaja TIDAK ditampilkan di replika — menampilkannya sebagai harga saat ini akan menjadi karangan.
