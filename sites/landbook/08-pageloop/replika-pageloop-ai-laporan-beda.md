# LAPORAN PERBEDAAN — Replika vs Situs Asli: RelayFlow Prime
# URL: https://relayflowprime.example
# JENIS SITUS: SaaS / landing page (multi-page kecil: homepage + Pricing + Blog)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (5 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live batch 14 (8 gerakan terverifikasi, 8 belum teramati — termasuk kata headline berputar, timeline rilis scroll-linked, geser carousel testimoni, dan filter tab Inbox "Assigned 3"; banner cookie ternyata ada, bertentangan dengan §11 lama).
# Catatan: hex #2E58B3 … #001157 adalah yang dipublikasikan Pagefolio (verbatim);
# hex kuning aksen adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/pagefolio/08-relayflowprime/relayflowprime/) terhadap dokumen
# spesifikasi Fase 2 (replika-relayflowprime-spesifikasi.md), termasuk parse HTML dan
# pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs
# situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 14). Semua perbedaan di bawah ini adalah
# hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, ~26 KB), pricing.html (~19 KB), blog.html (stub, ~6 KB)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci yang TERCATAT terkonfirmasi ada di
  index.html / pricing.html ("Finally, documentation your users can trust.",
  "RelayFlow Prime wrote its own docs. Read them", "Support ticket: Exports over 10k rows
  fail", "Missing article: Export limits", "Your product ships 4x faster",
  "But your docs don't keep up", "+900%", "~70%", "PL-963", "PL-002", "PL-1020",
  "Open 12", "Assigned 3", "Resolved 1", "Archived 1", "Built around how your team
  works", "Every release leaves a gap in your docs. RelayFlow Prime fills it.",
  "Ask AI about RelayFlow Prime", "Build docs that everyone trusts",
  "Unlimited team members on every plan. No per-seat pricing.",
  "Free for 30 days with every integration. No card to start.",
  "$150", "$1,800", "$500", "$6,000", "2 months free", "SOC 2", "GDPR",
  "Atomly", "OpsHarbor", "Planloft", "Changewell", "Chatwave", "Tickra", "Lineal",
  "Codehub", "Helpdeskr", "Salesloom", "Assistant A", "Assistant B", "Assistant C", "Assistant D",
  "Assistant E", "01", "Migrate", "02", "Connect", "Git-native",
  "Customize-the-agent", "MCP").
- Yang paling merusak kemiripan: sebagian besar isi teks situs TIDAK TERCATAT dalam
  sumber observasi (research + Fase 0), sehingga banyak section hanya bisa dibangun
  sebagai kerangka dengan penanda "[Not captured verbatim]" — bukan karena replika
  salah, melainkan karena sumbernya tidak merekam teks tersebut. Item 1–6 di bawah
  adalah kesenjangan observasi, bukan kesalahan build.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Empat kartu fitur; case study Aerolane; publish; integrasi; testimoni; fitur trio; onboarding; keamanan; FAQ; CTA | Judul, isi, kutipan, pertanyaan/jawaban asli (tidak tercatat di sumber) | Kerangka section + penanda "[Not captured verbatim]" (judul kartu fitur, isi testimoni, pertanyaan FAQ, teks CTA, deskripsi fitur/onboarding/keamanan) | Observasi ulang tiap section dan salin SEMUA teks verbatim, lalu ganti penanda dengan teks asli. Jangan mengarang | High |
| 2 | Blog | Seluruh halaman | Artikel blog asli (judul, tanggal, author, ringkasan) | Stub saja: header + footer + penanda "[Blog content not captured verbatim]" | Observasi https://relayflowprime.example catat isinya verbatim, lalu bangun halaman penuh | High |
| 3 | Pricing | Tabel Compare | Tabel Compare lengkap dengan semua baris | Tabel parsial: hanya 8 baris dari fitur plan yang tercatat; sel "—" dan kolom Enterprise adalah placeholder, bukan data situs | Observasi tabel Compare dan salin semua baris verbatim | High |
| 4 | Homepage | Hero — sub-teks; trusted-by — label/heading + urutan logo; footer — copyright/alamat/email/telepon/sosial | Sub-teks hero, label trusted-by, baris copyright dan kontak footer (tidak tercatat) | Tidak ada sub-teks hero; tidak ada label trusted-by; footer memakai penanda "[Copyright line not captured verbatim]" | Observasi ulang dan catat verbatim; tambahkan hanya yang terverifikasi | High |
| 5 | Homepage | Mockup Inbox — tabel tiket | Tabel tiket lengkap (judul tiket, nilai prioritas, kolom lain) | Hanya ID PL-963, PL-002, PL-1020 + kolom Priority berisi "[priority not captured verbatim]"; tab hanya mengganti active state (apakah tab memfilter tabel tidak tercatat) | Observasi mockup lengkap: catat judul/nilai prioritas/kolom lain + perilaku klik tab, lalu samakan | Medium |
| 6 | Pricing | Toggle Monthly/Yearly | Perilaku toggle + harga Monthly saat Monthly dipilih | Toggle berfungsi (Yearly terpilih saat load, sesuai observasi); saat Monthly dipilih, baris "billed $… yearly" disembunyikan karena total bulanan tidak tercatat terpisah | Observasi harga/tampilan saat Monthly dipilih dan samakan | Medium |
| 7 | Semua halaman | Header — logo, perilaku scroll; menu Customers | Bentuk logo persis; perilaku header saat scroll; href Customers | Logo teks "RelayFlow Prime." (bentuk ikon tidak tercatat); header sticky (perilaku scroll tidak tercatat = asumsi); Customers menaut ke #customers (href tidak terverifikasi) | Verifikasi bentuk logo, perilaku scroll header, dan href Customers dari situs asli | Medium |
| 8 | Semua halaman | Footer — tautan | Href tiap tautan footer + tujuan "Book a Demo" | Tautan footer yang href-nya tidak terverifikasi menunjuk "#"; "Ask AI about RelayFlow Prime" menunjuk "#" (bukan URL AI yang dikarang); "Book a Demo" menunjuk "#" | Verifikasi tiap href dari elemen tautan situs asli dan isi dengan URL aslinya | Medium |
| 9 | Homepage | Hero — tumpukan 3D | Tumpukan isometrik 3D blok biru + label mengambang (hanya 2 label tercatat) | Rekonstruksi CSS: 3 blok biru + 2 label mengambang yang tercatat; label lain (bila ada) tidak ada | Observasi tumpukan 3D lengkap: jumlah blok, label mengambang lain, dan samakan | Medium |
| 10 | Homepage | Hero — animasi reveal | Headline tampil dengan spasi kata lebar di capture (mid-reveal) lalu jadi teks normal | Headline tampil langsung dengan spasi normal (keadaan akhir yang benar); animasi reveal kata-per-kata tidak direkonstruksi | Bila ritme reveal teramati, tambahkan animasi reveal yang berakhir di teks normal; jangan bekukan spasi lebar | Low |
| 11 | Semua halaman | Tipografi & warna | Nama font dan hex stylesheet asli; hex kuning aksen | Font sistem (Inter/Helvetica/Arial); hex biru dari palet Pagefolio yang dipublikasikan; hex kuning ~#ffd60a adalah perkiraan visual | Bila nama font/hex teridentifikasi dari sumber tepercaya, ganti; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 12 | Semua halaman | Responsif | Layout tablet/mobile asli | Fallback responsif dasar (media query: menu disembunyikan, kartu 1–2 kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 13 | Semua halaman | Di balik login | Aplikasi RelayFlow Prime (Log In) | "Log In" menunjuk "#" — aplikasi TIDAK dibangun | Sudah sesuai spesifikasi (catat sebagai batasan, bukan perbedaan yang bisa diperbaiki tanpa akses login) | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: logo RelayFlow Prime, menu Product (/#product) / Customers / Pricing (/pricing) / Docs (https://relayflowprime.example), tombol "Log In" biru dan "Book a Demo" pill putih dengan chip panah kuning.
- Hero homepage: gradien vertikal biru gelap-ke-terang, pola grid "+" samar, garis hairline vertikal, pill kuning "NEW" ("RelayFlow Prime wrote its own docs. Read them"), headline "Finally, documentation your users can trust." (spasi normal = keadaan akhir, bukan spasi lebar mid-reveal), tombol "Book a Demo" + "Log In", tumpukan isometrik 3D blok biru dengan label "Support ticket: Exports over 10k rows fail" dan "Missing article: Export limits".
- Trusted-by: Atomly, OpsHarbor, Planloft, Changewell.
- Section "Your product ships 4x faster / But your docs don't keep up" dengan empat kartu (judul/isi kartu adalah penanda — lihat item 1).
- Case study Aerolane: "+900% KB updates", "~70% AI support resolution".
- Publish: WYSIWYG editor, MCP, Git.
- Integrasi: Chatwave, Tickra, Lineal, Codehub, Helpdeskr, Salesloom, help center.
- Carousel testimoni: 6 cerita, navigasi arrow keys + tombol Previous/Next (bukan scroll-pinned, bukan auto-play).
- "Built around how your team works": tab Inbox Open 12 / Assigned 3 / Resolved 1 / Archived 1, tabel tiket PL-963 / PL-002 / PL-1020.
- Fitur: Git-native, Customize-the-agent, MCP. Onboarding: 01 Migrate / 02 Connect. Keamanan: SOC 2, GDPR.
- FAQ accordion: item pertama expanded saat load.
- Footer: big type "Every release leaves a gap in your docs. RelayFlow Prime fills it." + blok "Ask AI about RelayFlow Prime" (Assistant A, Assistant B, Assistant C, Assistant D, Assistant E) + tautan footer (Home, Pricing, Integrations, Customer stories, Blog, Changelog, Book a demo; Security, FAQs; Privacy, Terms, Cookie, Trust Center).
- Pricing: hero gradien biru yang sama ("Build docs that everyone trusts"), toggle Monthly/Yearly (Yearly = 2 months free, terpilih), catatan "Unlimited team members on every plan. No per-seat pricing." dan "Free for 30 days with every integration. No card to start.", Starter $150/mo ditagih $1,800 yearly (hingga 100 artikel, 2 sumber), Pro $500/mo ditagih $6,000 yearly (unlimited artikel dan sumber, automatic screenshot refresh with annotation, scheduled publishing, analytics coming soon), Enterprise Custom (SAML SSO dan SCIM, audit log, SLA), tiap kartu diatapi blok 3D kuning kecil, tombol "Book a Demo" kartu Pro di-highlight biru.
- Harga Pricing adalah snapshot 22 Nov 2026 (dicatat di halaman dan spesifikasi).
- Yang TIDAK ADA tetap tidak ada: tidak ada video/audio/peta/embed, tidak ada mode gelap/terang, tidak ada pengalih bahasa, tidak ada form/popup/banner cookie/newsletter, tidak ada pagination/load more/infinite scroll, tidak ada filter/sort/search.

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 6, 7, 8, 9, 12 (semua teks yang tidak tercatat, isi Blog, baris Compare, href, logo, perilaku scroll, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login (aplikasi RelayFlow Prime): tidak dibangun — hanya tampilan luarnya yang dicatat (item 13).
- Data harga: snapshot 22 Nov 2026, bukan harga live.
- Mockup UI produk dan screenshot di homepage adalah gambar produk berhak cipta — replika memakai rekonstruksi CSS dari data yang tercatat dan mencatatnya sebagai perbedaan (item 5, 9).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
- Sumber observasi untuk situs ini (research + Fase 0) tidak merekam sebagian besar teks isi — replika memakai penanda "[Not captured verbatim]" yang jujur di tempat teks itu berada, bukan karangan.
