# LAPORAN PERBEDAAN — Replika vs Situs Asli: SignalOps 24 (signalops24.example)
# URL: https://signalops24.example
# JENIS SITUS: SaaS / blockchain landing page ("The Data Layer")
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (live text fetch — hanya hero yang ter-render) |
# Fase 0: 22 Nov 2026, 21:20–21:30 WIB (browser) | Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL — tidak ada hex atau nama font yang
# dipublikasikan di sumber mana pun.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/lapa-ninja/05-irys/SignalOps 24/) terhadap dokumen
# spesifikasi Fase 2 (replika-irys-spesifikasi.md) dan kedua berkas sumber (prompt.md
# Tole + lapa-fase-0-batch1-2026-11-22.md), termasuk parse HTML dan pengecekan string
# verbatim otomatis (rendered-text) serta cek negatif terhadap konten rekonstruksi
# generation prompt Tole. Perbandingan berdampingan LIVE (replika vs situs asli dibuka
# bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang
# tercatat di bawah (item 13). Semua perbedaan di bawah ini adalah hasil pemeriksaan
# terhadap spesifikasi, bukan tebakan.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live 23 Nov (batch 33) — 12 gerakan terverifikasi, 9 belum teramati; perilaku hover-bukan-klik nav dan label-tab-vs-kontrol-progress dicatat sebagai perilaku teramati, bukan cacat; klaim "gambar hero animasi" dibantah live (hero statis).

## Ringkasan
- File replika: SignalOps 24/index.html (homepage), SignalOps 24/ecosystem.html, SignalOps 24/community.html
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada —
  eyebrow "THE DATA LAYER", H1 "The Data Layer", subhead lengkap, "START BUILDING" /
  "READ THE DOCS", ketiga counter ("1,000+ TB DATA STORED", "17,000,000+ TRANSACTIONS",
  "5,200,000+ DATA UPLOADS"), "ECOSYSTEM", "70 DAPPS", kedelapan kategori filter,
  "Show only featured", "LET'S GET SOCIAL", intro Community lengkap, "© SignalOps 24 2026",
  footer "Report Abuse", dan title tag "SignalOps 24 - The Data Layer | Storage, Execution,
  and Verification in One Chain".
- Cek negatif lolos: TIDAK ADA konten yang hanya ada di generation prompt Tole tapi
  tidak terobservasi — 0 kemunculan "Programmable Data", "IrysVM", "Multi-Ledger",
  "Submit Ledger", "Publish Ledger", "Hybrid PoW", "low-cost storage",
  "AI coordination", "verifiable compute", "first Layer-1 programmable datachain",
  "model versioning", "AI agents", "Use cases". (Satu-satunya hit case-insensitive
  untuk "Storage, execution, and verification in one chain" adalah title tag
  terverifikasi, bukan section CTA.)
- Yang paling merusak kemiripan: sumber observasi sangat tipis — Tole hanya
  memverifikasi hero homepage (text fetch tidak me-render apa pun di bawah hero),
  dan Fase 0 hanya mencatat heading/intro/counter/footer. Akibatnya seluruh isi
  homepage di bawah counter, seluruh 70 entri direktori Ecosystem, dan seluruh
  daftar komunitas Community tidak tercatat dan hanya berupa penanda di replika.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Di bawah counter | Section-section live (isi tidak tercatat — text fetch Tole tidak me-render apa pun di bawah hero; Fase 0 tidak mencatat section di bawah hero/counter) | Penanda "[Sections below this point were not recorded…]" — isi tidak dibangun | Observasi ulang homepage di browser, scroll dari atas sampai bawah section demi section, salin semua teks verbatim, lalu bangun section yang hilang | Critical |
| 2 | Ecosystem | Direktori | Direktori 70 dapp dengan nama, deskripsi, logo, dan tautan tiap entri | Toolbar filter/pencarian/toggle + penanda — 70 entri tidak dibangun | Observasi ulang /ecosystem, catat tiap entri (nama, deskripsi, logo, tautan, status featured), lalu bangun kartu direktori | Critical |
| 3 | Community | Daftar komunitas | Daftar komunitas termasuk komunitas berbahasa China/Korea, dengan nama dan tautan | H1 + intro + penanda — nama dan tautan komunitas tidak dibangun | Observasi ulang /connect-hub, catat tiap komunitas (nama, bahasa, tautan), lalu bangun daftarnya | Critical |
| 4 | Semua halaman | Header / nav | Label nav, urutan, dan ada/tidaknya CTA header di situs live | Header dibangun dari inventaris halaman terverifikasi (Ecosystem, Community, Learn Hub, Blog, Docs) — label/urutan TIDAK terverifikasi | Observasi ulang header di browser dan catat label + urutan + CTA persis; samakan nav | High |
| 5 | Homepage | Hero — gambar animasi | Gambar hero animasi (isi dan gerakannya tidak dideskripsikan di sumber mana pun) | Stand-in visual abstrak (grid + glow ungu beranimasi halus) | Amati gambar hero animasi live (isi, framing, gerakan) dan ganti stand-in dengan visual yang paling mirip; catat tetap sebagai perbedaan bila memakai stand-in | High |
| 6 | Homepage | Counter on-chain | Counter LIVE (nilai berubah mengikuti data on-chain) | Nilai statis — SNAPSHOT 22 Nov 2026 ("1,000+", "17,000,000+", "5,200,000+") | Tidak ada perbaikan tanpa sumber data live — nilai snapshot memang batasnya; bila data live dibutuhkan, hubungkan ke sumber data SignalOps 24 dan catat | High |
| 7 | Homepage | Loader | Layar "0%", homepage macet ~10 detik sebelum ter-render (latar, posisi, elemen lain tidak tercatat) | Layar gelap "0%" di tengah yang memudar saat load (durasi dipersingkat — fade setelah load + fallback 3 detik) | Amati loader dari frame pertama (reload 2×), catat latar/posisi/elemen persis; samakan tampilan dan pertimbangkan durasi ~10 detik bila replikasi penuh diminta | Medium |
| 8 | Homepage | Hero — eyebrow vs H1 | Kemungkinan eyebrow "THE DATA LAYER" dan H1 "The Data Layer" adalah DUA elemen — atau SATU elemen dengan perbedaan pencatatan kapitalisasi (Tole vs Fase 0) | Dua elemen: eyebrow kapital semua + H1 title case | Verifikasi live apakah eyebrow dan H1 adalah dua elemen terpisah atau satu; hapus/satukan bila ternyata satu elemen | Medium |
| 9 | Homepage | Hero — CTA | Dua tombol "START BUILDING" dan "READ THE DOCS" (keduanya ke signalops24.example); gaya visual tombol TIDAK tercatat | Satu tombol fill aksen + satu outline (pendekatan pola dual-CTA standar) | Amati gaya kedua tombol live (fill/outline/warna) dan samakan | Medium |
| 10 | Semua halaman | Footer | Lima kolom + "© SignalOps 24 2026"; URL tiap tautan TIDAK tercatat (kecuali Ecosystem, Community, Docs) | Lima kolom + copyright; tautan tanpa URL tercatat memakai href="#" | Observasi ulang footer, catat URL tiap tautan (Learn Hub, Blog, Whitepaper, Faucet, Report Abuse, Terms, Privacy, Security, Cookies, X/Twitter, Discord); ganti "#" | Medium |
| 11 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#050505, #7c5cff, dst.) adalah PERKIRAAN VISUAL; font memakai system sans stack (tidak ada nama font yang diklaim sebagai font asli) | Tidak ada perbaikan tanpa sumber tepercaya — perkiraan visual memang batasnya; jangan klaim sebagai nilai stylesheet. Bila hex/font teridentifikasi dari sumber tepercaya, ganti | Medium |
| 12 | Semua halaman | Responsif | Layout tablet/mobile live | Fallback responsif dasar (nav disembunyikan sebagian, kolom ditumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 13 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Hero: eyebrow "THE DATA LAYER", H1 "The Data Layer", subhead lengkap verbatim,
  dua CTA "START BUILDING" / "READ THE DOCS" ke signalops24.example.
- Counter on-chain: ketiga nilai snapshot verbatim ("1,000+ TB DATA STORED",
  "17,000,000+ TRANSACTIONS", "5,200,000+ DATA UPLOADS").
- Ecosystem: H1 "ECOSYSTEM", "70 DAPPS", kedelapan kategori filter (Agent Layer, AI,
  DeFi, Identity, Infra, NFT, RWA, Social), kotak pencarian, toggle "Show only featured".
- Community: H1 "LET'S GET SOCIAL", intro lengkap verbatim.
- Footer: lima kolom dengan heading (CONNECT, PRODUCT, LEARN, DEVELOPERS, COMPANY),
  semua label tautan, "© SignalOps 24 2026".
- Tema gelap; tidak ada toggle terang/gelap; tidak ada testimonial/quote di homepage;
  tidak ada form, newsletter, popup, banner cookie, harga, atau login.
- Konten rekonstruksi generation prompt Tole (tiga pilar, diagram arsitektur,
  use cases, explainer plain-language, CTA ulangan) SENGAJA tidak dibangun —
  aturan Moy: tiru situs apa adanya, jangan tambah/karang.

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 7, 8, 9, 10, 12 (isi bawah-hero homepage, entri direktori, daftar komunitas, label nav, gambar hero, loader, gaya CTA, URL footer, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada login/paywall yang terlihat; tidak ada batasan ini.
- Data live: counter on-chain adalah data live — nilai di replika adalah snapshot observasi 22 Nov 2026, bukan nilai live.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in visual abstrak untuk gambar hero animasi, dan mencatatnya sebagai perbedaan (item 5).
- Hex dan nama font adalah perkiraan visual — tidak ada hex atau nama font yang dipublikasikan di sumber mana pun, dan dicatat sebagai perbedaan (item 11), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
- Observasi Tole hanya me-render hero (text fetch); semua di bawah hero tidak terverifikasi dari sumber itu — batas observasi ini dicatat di spesifikasi §12 dan laporan item 1, bukan ditutup-tutupi.
