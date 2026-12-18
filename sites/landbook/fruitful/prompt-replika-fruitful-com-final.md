# PROMPT FINAL — REPLIKA 1:1 SyncHarbor House (syncharborhouse.example)
# URL: https://syncharborhouse.example
# JENIS SITUS: Company profile / landing page (membership personal-finance berbayar; dashboard SaaS di balik login)
# Tanggal observasi: 22 Nov 2026 (Land-book detail Verified Nov 17, 2026)
# Catatan: semua hex adalah PERKIRAAN VISUAL. Spesifikasi lengkap:
# replika-fruitful-com-spesifikasi.md. Laporan perbedaan:
# replika-fruitful-com-laporan-beda.md. Replika hasil build:
# fruitful-com/index.html (+ pricing.html).
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
SyncHarbor House (https://syncharborhouse.example) agar SAMA PERSIS 1:1 dengan situs aslinya —
tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa
menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. Teks yang aslinya huruf kapital semua tetap huruf kapital semua.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Jangan ubah angka, harga, tanggal. "Free for 3 months,
  then $10/mo with annual billing" jangan diubah. "$999/year or $250/quarter" jangan
  diubah. "4.00% APY" jangan jadi "4% APY". "Trusted by 12,000+ members" jangan diubah.
  "© 2025 SyncHarbor House Financial, Inc. All rights reserved." jangan diubah tahunnya.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. Jangan membangun halaman Guidance /
  Save & Spend / Invest / Guides — isinya tidak tercatat.
- JANGAN UBAH MODEL INTERAKSI. Tab aslinya tab switching (klik mengganti konten) —
  jangan dibuat accordion. FAQ aslinya accordion — jangan dibuat semua jawaban tampil
  sekaligus. Frasa hero aslinya BEROTASI — jangan dibekukan menjadi satu frasa.
- JANGAN UBAH ARSITEKTUR HALAMAN. Homepage + halaman Pricing tetap dua halaman terpisah;
  jangan jadikan satu halaman panjang, jangan tambah halaman.
- JANGAN PINDAH ELEMEN. Baris "Featured in" muncul dua kali di homepage — tetap dua kali,
  di posisi yang tercatat. Kalimat pricing teaser tetap di section teaser, bukan di footer.
- JANGAN UBAH BERAT FONT. Headline aslinya bold (teramati) — jangan dibuat extra-bold/heavy.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Frasa hero harus terus berotasi melalui daftar 18 frasa.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. gunakan mockup atau gambar generated sebagai pengganti foto
  sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI. Jawaban FAQ yang tidak tercatat
  DITANDAI "[Answer not captured verbatim…]", bukan dikarang.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
SyncHarbor House — https://syncharborhouse.example — Company profile / landing page, membership
personal-finance berbayar (personal money system + real human guide). Dashboard anggota
(SaaS) di balik login di syncharborhouse.example — TIDAK dibangun isinya.
Land-book detail: https://syncharborhouse.example
(7 saves, Verified Nov 17; Category Landing; styles Pastel Colors, Animation, Big Footer;
industries Finance, Tech; typography Sans Serif; types SaaS, Mobile App, Software;
platform Webflow; Sections 11, Headlines 5).

## 2. PETA SITUS
Banyak halaman. Homepage — https://syncharborhouse.example — halaman primer.
Pricing — https://syncharborhouse.example — halaman sekunder yang ditiru.
Guidance (/guidance), Save & Spend (/cash-and-card), Invest, Guides (/guides) — TIDAK
DIBANGUN karena isinya tidak tercatat. Di balik login/paywall: dashboard anggota di
https://syncharborhouse.example + membership berbayar — TIDAK DIBANGUN.
KONFLIK HEADER (dua versi tercatat — jangan pilih diam-diam): Fase 0 — Membership
(dropdown → Guidance, Save & Spend, Invest), Guides, Log in, Get started. Research live —
Products, Why SyncHarbor House, Resources, Learn, Log in, "Get SyncHarbor House" button. Build memakai
versi research live; ketidakpastian dicatat di §12 spesifikasi.
Footer: Pricing (/pricing), Membership/Company/Compare (vs Financial Advisors, vs Banks),
legal. Konten sebagian besar STATIS; dinamis: frasa hero berotasi, diagram "Money Map"
animasi, prompt goal-chat; 4 video testimoni di DOM ("Unable to play media"); branding
Trustpilot. Bahasa Inggris saja. Tema mint terang; tanpa toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual — disalin VERBATIM dari Land-book)
#EAF1F2, #BFC7C8, #9CA1A1, #C8E9E3, #73797A, #525657, #BBD8D2, #517B6F, #3E4040, #669285.
Latar hero gradien mint/biru pucat (#EAF1F2, #C8E9E3, #BBD8D2); body copy hijau gelap
(#517B6F, #3E4040, #525657); teks sekunder abu (#73797A, #9CA1A1, #BFC7C8); aksen hijau
(#517B6F, #669285) pada tombol panah lingkaran hijau dan CTA; footer hijau gelap
(perkiraan visual ~#1E3B34 — tidak ada di palet Land-book).

## 4. TIPOGRAFI
Sans Serif saja (Land-book). Tidak ada nama font-family yang dipublikasikan — jangan
karang nama font. Live: clean geometric sans; headline besar, rapat (tight), hitam,
bold (teramati); label eyebrow kecil huruf kapital semua; body copy hijau gelap di atas
latar mint/biru-abu pucat. Radius membulat — tombol dan input berbentuk pill, kartu
bersudut membulat lembut. Bayangan lembut pada kartu dan pill.

## 5. LAYOUT UMUM
Container dengan lebar maksimum; top bar pengumuman di atas header; header satu baris
(logo kiri, menu tengah, "Log in" + tombol CTA kanan); hero gradien mint/biru pucat,
teks rata kiri; section tab bernomor; footer hijau gelap dengan kolom-kolom tautan
(Company, Products, Resources, Legal) + baris copyright.

## 6. URUTAN SECTION (homepage, atas ke bawah)
Top bar → Header → Hero ("Your money, finally figured out.") → "Featured in" (logo media)
→ "Built for your whole financial life." (5 tab) → "Powered by better-for-you financial
products." → Tab 1–3 ("Your money is organized." / "Your goals get a plan." /
"Your future starts now.") → Reviews (4.9 stars, 700+ member reviews, 3 kutipan) →
"This is your financial dream machine." (3 kartu langkah) → "We don't just show you what
to do. We make it happen." (3 item) + "Never stress again." → How it works (4 langkah) →
Pricing teaser → Testimonial (Arielle) → "No one should have to worry about money."
(Anthony Denaro) → "Featured in" (pengulangan) → FAQ (7 pertanyaan + form "Ask a question")
→ CTA → Footer.
Halaman Pricing: Top bar + Header → heading "Free for 3 months, then $10/mo with annual
billing." → dua paket (Free "$0 forever" / Premium "$999/year or $250/quarter") →
"Free forever, no credit card required." → FAQ pricing (7 pertanyaan) → Footer.
CATATAN: screenshot halaman pricing tampil putih kosong di browser observasi; teks dibaca
dari page text, bukan screenshot — urutan visual section pricing TIDAK terverifikasi.

## 7. PER SECTION (teks verbatim)
### Top bar
"SyncHarbor House Named one of Fast Company's Most Innovative Companies of 2025" + panah.
Tujuan tautan tidak tercatat.

### Header (versi research live)
Kiri: logo "SyncHarbor House". Menu berurutan: "Products" / "Why SyncHarbor House" / "Resources" / "Learn".
Kanan: "Log in" (→ https://syncharborhouse.example) + tombol "Get SyncHarbor House".
Isi dropdown Products / Resources / Learn TIDAK TERCATAT.

### Hero (latar gradien mint/biru pucat)
Headline: "Your money, finally figured out."
Copy: "Our membership gives you a personal money system and a real human guide — so you can
feel calm, clear, and confident about every dollar."
Input pill putih: "I want to focus on…" + tombol panah lingkaran hijau.
Frasa BEROTASI (daftar persis, duplikat dipertahankan — "retirement" dan "spending less"
tercatat dua kali): retirement, homeownership, spending less, having a baby, paying off
credit card debt, getting out of debt, your kid's college, travel, retirement, money stress,
investing, financial planning, being debt free, spending less, saving more, building wealth,
retiring early, making money work.
5 pill tujuan putih: "I want to… be debt free" / "I want to… save more" / "I want to…
build wealth" / "I want to… make money work" / "I want to… retire early".
Avatar stack + "Trusted by 12,000+ members". Laurel: "4.9 | Excellent (2025)" dan
"MONEY APP OF THE DAY". Foto hero masih "pending" saat load pertama — isinya tidak
terverifikasi. Tidak ada tombol lain yang tercatat di hero.

### "Featured in" (dua kali di homepage)
Label: "Featured in". Logo berurutan: Forbes, The New York Times, TechCrunch, Fortune,
Bloomberg, Yahoo Finance, Fast Company, Business Insider, TIME, WSJ.

### "Built for your whole financial life." — 5 tab dengan panah (tab switching)
1. "Spend and save" — "Your own personal banking account and routing number, with high-yield
   cash, instant transfers, and rewards."
2. "Invest" — "Automated investing built for your goals, your risk tolerance and your life."
3. "Borrow" — "The best rates on personal loans, home equity lines of credit and credit cards."
4. "Plan" — "Goals, budgets and a personal guide, all in one place."
5. "Protect" — "Estate planning, insurance, wills and more."
Visual per tab TIDAK TERCATAT.

### "Powered by better-for-you financial products."
"High-Yield Cash Account" dengan "4.00% APY" dan "no minimum balance"; "Rewards";
"Custom card" dengan "3% rewards"; "Personal loans".
Kalimat: "Everyday spending is easy. Smart rewards for the things you love. A new kind of
credit card designed around your life."

### Tab 1–3 (tab switching)
1. "Your money is organized." — "Automated banking, real-time spending insights, and instant
   transfers."
2. "Your goals get a plan." — "Goals, budgets, and a guide — all in one place."
3. "Your future starts now." — "Investing, borrowing, and planning made easy."

### Reviews
"4.9" stars, "700+ member reviews". 3 kutipan: "SyncHarbor House actually helped me pay off my
credit card debt." / "I feel like I have a real plan for the first time." / "It's like
having a financial coach in my pocket." Nama berurutan: "Arielle, member since 2023",
"Morgan, member since 2024", "Jordan, member since 2023". Pemetaan kutipan-ke-nama mengikuti
urutan pencantuman — pemetaan eksplisit TIDAK TERVERIFIKASI.

### "This is your financial dream machine."
3 kartu langkah: 1 "Tell us your goals." / 2 "Your guide builds your system." /
3 "Watch your money work." Deskripsi tambahan per kartu TIDAK TERCATAT.

### "We don't just show you what to do. We make it happen." + "Never stress again."
3 item: "Meet your financial goals" / "Get the best products" / "Feel confident about money".
Heading berikutnya: "Never stress again."

### How it works
4 langkah: 1 "Make your plan." / 2 "Automate it." / 3 "Watch it work." / 4 "Live your life."

### Pricing teaser (homepage)
"Free for 3 months, then $10/mo with annual billing" — heading pengiring:
"Your money, finally figured out."

### Testimonial — Arielle
"I paid off $15,000 in credit card debt in 11 months." — Arielle, member since 2023.
Video terkait "Unable to play media" — isinya tidak terverifikasi.

### "No one should have to worry about money."
"No one should have to worry about money." — Anthony Denaro, SyncHarbor House Founder & CEO.

### FAQ (homepage) — ACCORDION
1. "How much does SyncHarbor House cost?" 2. "What products does SyncHarbor House offer?" 3. "Is SyncHarbor House
   a bank?" 4. "Who is SyncHarbor House for?" 5. "What is a guide?" 6. "Is my money safe?"
7. "How do I get started?" ISI JAWABAN TIDAK TERCATAT — jangan dikarang.
Form "Ask a question" ada (tidak disubmit); field dan label tombol TIDAK TERCATAT.

### CTA
"Your money, finally figured out." + tombol "Get started today" + "3-month free trial".

### Footer (hijau gelap)
Kolom: Company, Products, Resources, Legal. Social icons (jaringannya tidak tercatat).
Tautan terverifikasi: Pricing (/pricing); Compare — "vs Financial Advisors", "vs Banks".
Nama tautan individual lain TIDAK TERCATAT. Membership disclosure text ADA tetapi isinya
TIDAK TERCATAT verbatim. Copyright: "© 2025 SyncHarbor House Financial, Inc. All rights reserved."

### Halaman Pricing — paket
Heading: "Free for 3 months, then $10/mo with annual billing."
Free — "$0 forever" — "For a taste of SyncHarbor House." — High-Yield Cash Account, Spending
insights, Goals & budgets — tombol "Get started free".
Premium — "$999/year or $250/quarter" — "For the full SyncHarbor House experience." —
"Everything in Free, plus:" Guide (real human), Investing, Borrowing, Planning,
Protection, Rewards — tombol "Start free trial".
"Free forever, no credit card required."
FAQ pricing (7 pertanyaan — "What is a guide?" tercatat DUA KALI, jangan hapus duplikatnya):
"How much does SyncHarbor House cost?" / "What is a guide?" / "Is SyncHarbor House a bank?" /
"Who is SyncHarbor House for?" / "What is a guide?" / "Is my money safe?" / "How do I get started?"
Isi jawaban TIDAK TERCATAT.

### Headline Land-book yang lokasinya belum terkonfirmasi (TIDAK DIBANGUN)
"Turn every paycheck into peace of mind. Get a personalized money system that automatically
puts every dollar to work. Bills, spending, savin…" (terpotong seperti diterbitkan
Land-book) dan "It's all built for you. Just turn it on, and watch it work." — lokasi di
halaman TIDAK TERCATAT.

## 8. KOMPONEN & INTERAKSI

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 14 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Rotasi frasa hero | auto | Frasa tujuan berganti otomatis (daftar 18 frasa di §7.3: retirement, homeownership, spending less, having a baby, paying off credit card debt, getting out of debt, your kid's college, travel, money stress, investing, financial planning, being debt free, saving more, building wealth, retiring early, making money work); ritme/interval rotasi tidak tercatat | tidak tercatat | Terverifikasi (sumber: riset) |
| 2 | Chip goal "Save more" — navigasi sign-up | klik | Klik chip "Save more" bernavigasi seketika (tidak ada transisi terlihat) ke https://syncharborhouse.example (form sign-up; browser kembali seketika tanpa memasukkan apa pun); chip TIDAK memfilter konten di halaman — ia keluar dari situs | tidak tercatat | Terverifikasi (sumber: observasi live batch 26, 23 Nov 2026) |
| 3 | Chip goal "Save more" — hover | hover | Chip berubah abu muda saat hover | tidak tercatat | Terverifikasi (sumber: observasi live batch 26, 23 Nov 2026) |
| 4 | Tab "Built for your whole financial life." | klik | 5 tab bernomor dengan panah; klik tab mengganti konten (Spend and save / Invest / Borrow / Plan / Protect) | tidak tercatat | Terverifikasi (sumber: riset) |
| 5 | Tab fitur kedua | klik | 3 tab ("Your money is organized." / "Your goals get a plan." / "Your future starts now."); klik tab mengganti konten | tidak tercatat | Terverifikasi (sumber: riset) |
| 6 | FAQ "What is SyncHarbor House?" — accordion | klik | Mengembang seketika, jawaban terungkap ("SyncHarbor House is a membership…") dan chevron membalik; partikel daun hijau kecil muncul pada klik ini; durasi transisi persis tidak tercatat (perubahan sudah selesai di screenshot pertama setelah klik) | tidak tercatat | Terverifikasi (sumber: observasi live batch 26, 23 Nov 2026) |
| 7 | Input goal hero | klik | Pill putih "I want to focus on…" + tombol panah lingkaran hijau; perilaku setelah input tidak tercatat | tidak tercatat | Terverifikasi (sumber: riset) |
| 8 | "Money Map" — ponsel pinned/sticky saat scroll | scroll | Mockup ponsel "Money Map" di kanan tetap pinned/sticky sementara langkah-langkah kiri scroll melewatinya ("Set your paycheck split" → "Keep scrolling" → "$50 saved per month, automatically") | tidak tercatat | Terverifikasi (sumber: observasi live batch 26, 23 Nov 2026) |
| 9 | "Money Map" — "Pay off debt" | klik | Ponsel pinned seketika berganti ke tampilan "Debt free in 1 year" ($7,525/month, "Pay off debt $20,000 MAR 2028"), tombol mendapat border hijau dan checkmark, dan partikel daun hijau kecil muncul di dekat tombol; durasi transisi persis tidak tercatat (perubahan sudah selesai di screenshot pertama setelah klik) | tidak tercatat | Terverifikasi (sumber: observasi live batch 26, 23 Nov 2026) |
| 10 | Reveal section bawah + garis konektor hijau | scroll | Section bawah ("Your plan adapts with you", "Make every dollar do more") fade/slide-in saat masuk tampilan, dengan garis konektor hijau yang tumbuh antar kartu langkah; heading di-render dengan spasi huruf di DOM ("W e d o n ' t …") dan tampak menyatu begitu ter-reveal | tidak tercatat | Terverifikasi (sumber: observasi live batch 26, 23 Nov 2026) |
| 11 | Load hero — tanpa preloader | load | Tidak ada preloader; screenshot pertama sepenuhnya putih kosong (DOM ada, 5 gambar masih pending); setelah tunggu 5 detik hero penuh terlihat ("Your money, finally figured out" dengan tumpukan kartu "Guides" dan blob warna blur di belakangnya); load ke bisa dipakai dalam 5 detik dari tampilan kosong pertama, waktu persis tidak tercatat; saat kembali dari halaman sign-up hero muncul lagi seketika (cached) | tidak tercatat | Terverifikasi (sumber: observasi live batch 26, 23 Nov 2026) |
| 12 | Tanpa gerakan kontinu saat diam; blob latar blur | auto (diam) | Tidak ada gerakan kontinu yang terlihat dalam dua rest 5 detik; blob latar blur tidak bergerak/drift secara perseptibel dalam jendela itu (drift sangat lambat tidak bisa dikesampingkan, tidak tercatat); tidak ada marquee, ticker, atau video autoplay | tidak tercatat | Terverifikasi (sumber: observasi live batch 26, 23 Nov 2026) |
| 13 | Form "Ask a question" (FAQ) | klik | Form ada di FAQ, tidak disubmit; field/label tombol tidak tercatat | tidak tercatat | Terverifikasi (sumber: riset) |
| 14 | App-store buttons | klik | Tercatat sebagai komponen di research file; label dan lokasinya tidak tercatat | tidak tercatat | Terverifikasi (sumber: riset) |
| 15 | Dropdown "Membership" di nav atas — hover | hover | Hover tombol nav atas "Membership" TIDAK membuka dropdown-nya di frame yang teramati, meski tampak seperti dropdown; klik tidak dicoba dan isi dropdown tidak teramati | tidak tercatat | TIDAK terverifikasi di observasi (sumber: observasi live batch 26, 23 Nov 2026 — klaim dropdown Fase 0 dibantah untuk hover) |
| 16 | Video testimoni (4 video) | klik | 4 video testimoni ada di DOM; "Unable to play media" di browser observasi, isinya tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: putar tiap video testimoni dan catat perilaku pemutarannya |
| 17 | Hover / active state tab | hover | Aturan persis penanda tab aktif tidak tercatat; hover tidak diverifikasi sistematis | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover dan penanda aktif tiap tab dan tombol |
| 18 | Alur "Get started" / sign-up di luar landing page; "Log in" | klik | Alur sign-up di luar landing page tidak dimasuki; "Log in" tidak diklik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: jalani alur "Get started" dan klik "Log in", catat tiap langkah |
| 19 | Isi dropdown "Membership" (klik) dan link "Get the app" | klik | Isi dropdown membership tidak teramati (hover tidak membukanya, klik tidak dicoba); link "Get the app" tidak diklik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "Membership" dan catat isi dropdown; klik link "Get the app" dan catat tujuannya |
| 20 | Durasi / easing reveal dan transisi klik | scroll / klik | Durasi dan easing persis reveal scroll dan transisi klik (FAQ, "Pay off debt", chip) tidak tercatat — semua perubahan sudah selesai di screenshot pertama setelah pemicu | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ukur durasi/easing tiap reveal dan transisi dari kode (DevTools: keyframes) atau perekaman frame |

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pembelian. Alur tercatat: navigasi — menu header →
halaman/section; "Log in" → https://syncharborhouse.example (dashboard, di balik login);
"Pricing" di footer → https://syncharborhouse.example tombol paket pricing
("Get started free" / "Start free trial") → alur pendaftaran (langkahnya TIDAK TERCATAT;
tidak ada transaksi yang diselesaikan saat observasi). Form "Ask a question" dan input goal
hero TIDAK DISUBMIT — alur setelah submit TIDAK TERCATAT.

## 10. RESPONSIF
Ukuran viewport desktop observasi TIDAK DICATAT angkanya. Layout tablet/mobile BELUM
TERVERIFIKASI — jangan ditebak dari desktop.

## 11. YANG TIDAK ADA
Tidak ada loader/preloader yang tercatat; tidak ada popup, modal, banner cookie; tidak ada
newsletter signup yang tercatat; tidak ada keranjang, checkout, harga jual produk; tidak ada
pagination, "load more", infinite scroll, filter/sort/search, peta, 3D, embed sosial yang
tercatat; tidak ada pengalih bahasa; tidak ada toggle gelap/terang. Halaman Guidance /
Save & Spend / Invest / Guides TIDAK ADA di replika (isinya tidak tercatat). Dashboard
anggota di balik login TIDAK DIBANGUN.

## 12. YANG BELUM PASTI
- KONFLIK HEADER (Fase 0 vs research live) — build memakai versi research live.
- Isi dropdown Products / Why SyncHarbor House / Resources / Learn — TIDAK TERCATAT.
- Isi jawaban FAQ homepage dan Pricing — TIDAK TERCATAT.
- Field dan label tombol form "Ask a question" — TIDAK TERCATAT.
- Isi halaman Guidance, Save & Spend, Invest, Guides — TIDAK TERCATAT; halaman-halaman
  itu TIDAK DIBANGUN.
- Dashboard anggota (syncharborhouse.example) — TIDAK DIBANGUN.
- Visual/gambar per tab — TIDAK TERCATAT.
- Pemetaan kutipan-ke-nama di Reviews — mengikuti urutan pencantuman, tidak terverifikasi.
- Penempatan persis dan interval frasa hero berotasi — TIDAK TERCATAT.
- Headline Land-book 1 dan 4 — lokasi TIDAK TERCATAT; TIDAK DIBANGUN.
- Diagram "Money Map" — isi/lokasi sebagian TERAMATI 23 Nov 2026 (batch 26): mockup ponsel pinned/sticky di kanan section Money Map, langkah kiri scroll, tombol "Pay off debt" mengganti tampilan ponsel (lihat §8A baris 8–9); build belum diperbarui untuk temuan ini (revisi ini hanya dokumen).
- App-store buttons — label/lokasi TIDAK TERCATAT; TIDAK DIBANGUN.
- Nama tautan individual footer, jaringan sosial footer, isi membership disclosure text —
  TIDAK TERCATAT verbatim.
- Deskripsi tambahan kartu "dream machine", item §7.10, langkah How it works — TIDAK TERCATAT.
- Urutan visual section halaman Pricing — TIDAK TERVERIFIKASI (screenshot putih kosong).
- Layout tablet/mobile — belum terverifikasi.
- Href top bar, "Get SyncHarbor House", "Get started today", tombol paket pricing — TIDAK TERCATAT
  (kecuali Log in → syncharborhouse.example).
- 4 video testimoni — "Unable to play media"; isinya TIDAK TERVERIFIKASI.
- Nama font-family — TIDAK DIPUBLIKASIKAN (Land-book hanya "Sans Serif").
- Foto berhak cipta: tidak bisa disalin mentah — pakai pengganti paling mirip
  (gradien/siluet) dan catat sebagai perbedaan.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk
"menambah-nambah" di luar spesifikasi.
- Homepage: satu halaman panjang sesuai urutan section di atas (index.html).
- Halaman Pricing: halaman terpisah (pricing.html) dengan header/footer yang sama dan
  dua paket + FAQ (duplikat "What is a guide?" dipertahankan).
- Halaman Guidance / Save & Spend / Invest / Guides: JANGAN dibangun (isinya tidak tercatat).
- Dashboard login: JANGAN dibangun.
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Frasa hero: rotasi otomatis melalui 18 frasa (duplikat dipertahankan).
- Tab: tab switching; FAQ: accordion.
- Foto berhak cipta: pakai pengganti paling mirip (gradien/siluet sesuai deskripsi),
  catat sebagai perbedaan di laporan verifikasi.
- Jawaban FAQ yang tidak tercatat: tandai "[Answer not captured verbatim…]" — jangan dikarang.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section
demi section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman |
Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur
salah, tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen
karangan yang harus dihapus; (3) teks diparafrase, typo yang "diperbaiki", angka berubah;
(4) detail kecil: spasi, tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-fruitful-com-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-fruitful-com-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-fruitful-com-final.md` — file ini.
4. Replika hasil build: `fruitful-com/index.html`, `fruitful-com/pricing.html`.

- KONFLIK — chip goal hero (observasi live batch 26, 23 Nov 2026): chip "Save more" TIDAK memfilter konten di halaman — ia bernavigasi seketika ke https://syncharborhouse.example dan keluar dari situs (lihat §8A baris 2).
- KONFLIK — dropdown "Membership" (observasi live batch 26, 23 Nov 2026): hover TIDAK membuka dropdown meski tampak seperti dropdown; klaim dropdown Fase 0 TIDAK terverifikasi untuk hover. Klik tidak dicoba dan isi dropdown tidak teramati (lihat §8A baris 15 dan 19).
