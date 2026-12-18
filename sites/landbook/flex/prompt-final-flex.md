Bangun ulang website Flex (crestlinetreasury.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — FLEX

- URL: https://crestlinetreasury.example (termuat sebagai https://crestlinetreasury.example)
- Jenis situs: Company profile / landing page fintech — private banking untuk pemilik bisnis
- Tanggal observasi: 27 Nov 2026 (08:04–08:06 +03), viewport desktop 1919×998; homepage discroll penuh lalu direload sekali; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Flex
- URL: https://crestlinetreasury.example — termuat sebagai https://crestlinetreasury.example
- Jenis situs: Company profile / landing page fintech — "Flex: Private Banking For Business Owners"
- Bahasa: Inggris
- Tanggal observasi: 27 Nov 2026 (08:04–08:06 +03), viewport desktop 1919×998

## §2. PETA SITUS

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (sebagai crestlinetreasury.example) |
| Pricing | /pricing | Termuat |
| About | /about | 404 (halaman 404 hijau gelap) |
| Blog | /blog | 404 (identik dengan /about) |
| Contact | /contact | Termuat |
| Careers | /careers | 404 (identik dengan /about) |

- /about, /blog dan /careers memakai SATU 404.html bersama.
- Footer homepage juga terlihat, dalam bentuk yang sama, di /pricing dan /contact.

## §3. DESAIN GLOBAL

- Latar putih; teks hitam; aksen hijau gelap (halaman 404); tombol gelap; modal "Flex Elite" putih.
- Tipografi sans-serif; H1 besar; label kecil mono untuk breadcrumb ("Pricing").
- Header sticky/fixed; wordmark "Flex" besar di bawah footer.
- TIDAK ADA loader; TIDAK ADA dialog cookie.

## §4. HEADER / NAVIGASI

- Sticky / fixed. Header tetap terlihat di atas di setiap screenshot scroll homepage dan di /pricing dan /contact.
- Header, kiri ke kanan: wordmark/logo "Flex" (tautan "home"), "Business" (tombol, collapsed, ada popup), "Personal" (tombol, collapsed, ada popup), "Resources" (tombol, collapsed, ada popup), "Log in", "Get started ↗" (digarisbawahi di tampilan hero). Menu dropdown TIDAK dibuka — isinya TIDAK terverifikasi.

## §5. POPUP — MODAL "FLEX ELITE"

- Modal "Flex Elite" muncul di homepage. Ada sejak langkah scroll pertama dan tetap di tengah dan fixed selama semua scroll pra-reload, meredupkan halaman di belakangnya; TIDAK diklik atau ditutup, termasuk kontrol close "X"-nya.
- Teks terlihat persis: "Flex Elite", "Private banking for business owners, elevated.", "Join the waitlist to unlock the next era of financial management.", "Early access • Exclusive benefits", field email "Enter your email", tombol "Join the waitlist", dan di bawahnya "By continuing, you agree to receive marketing emails from Flex. You may unsubscribe at any time."
- Setelah satu kali reload homepage, popup TIDAK muncul lagi di screenshot yang diambil di footer dan setelah kembali ke atas. Pemicu dan timing pastinya TIDAK terverifikasi.

## §6. HOMEPAGE — URUTAN SECTION

1. Hero. H1: "The financial home for business owners globally". Subheadline, lengkap seperti terlihat: "Flex manages every transaction, from business revenue to your personal* spend, so you can optimize your whole life in one seamless platform." Field email: "Enter your email". Tombol: "Get started". Gambar hero: wanita berambut pendek gelap memakai blazer gelap dan blus putih, dalam cahaya/bayangan kuat, dengan figur blur di kiri.
2. "Built for the business owner with boundless ambition" (H2). Label terlihat: "Global", "Business", "Personal". Teks isi dimulai "Most financial platforms were designed for one entity, one jurisdiction, one currency. Flex is desig…" dan "Flex brings together four products under one platform: Global Banking for local-currency accounts an…" — keduanya terpotong di tampilan teks halaman; kata lengkap TIDAK terverifikasi.
3. "See what Flex products are available where you operate" (H2). Catatan: "Availability subject to change. Personal products coming soon." Field pencarian: "Search a country...". Prompt: "Where are you based? (If business, pick your country of incorporation)". Baris produk, masing-masing berlabel "Business" dan "Personal" kecuali disebut: "Banking & Treasury", "Credit Card", "Reward Card", "Working Capital", "Multi-Currency Accounts & Payments", "Stablecoins", "Global Card", "Global Expense Management", "Bill Pay (AP)", "Estimates & Invoices (AR)", "Pay by Card" (hanya Business dalam daftar seperti terlihat), "Accept Payments & Processing", "Travel", "Family Office & Trusts Suite". TIDAK ADA negara yang dicari dan TIDAK ADA hasil ketersediaan untuk negara mana pun yang terlihat.
4. "Private credit solutions for compounding ambition" (H3). Isi dimulai "Realize your vision for growth with the financial home built for the ambitious. With deep expertise…" — terpotong; kata lengkap TIDAK terverifikasi. Catatan kaki dimulai "¹Flex is a financial technology company and is not a bank. The Net60 Credit Card is issued by Lead B…" — terpotong. Daftar: "Net60 Credit Card", "1", "Accounts Payable Financing", "Revenue Based Financing", "Business Lines of Credit", "Personal Lines of Credit*", "Accounts Receivable Financing". Gambar: "City skyline at sunset with tall buildings casting long shadows, featuring a mix of modern glass sky…" (alt text terpotong).
5. Kartu audiens, berurutan: "Scaling businesses" (H3) — "Generational businesses operating at scale with complex financial needs and operations."; "The multinational operator" (H3) — "For businesses operating across multiple countries, Flex consolidates financial operations onto a si…" (terpotong); "The cross-border payments business" (H3) — "Your business has entities in two or more countries. Consolidating your financial operations under o…" (terpotong); "The internet native operator" (H3) — "You sell globally, you source globally, and you need a financial platform that moves as fast as your…" (terpotong). Gambar di sampingnya antara lain siluet di depan dinding ubin, wanita berjaket coklat panjang berjalan di jalan, dan siluet pria berkacamata di depan dinding pola grid (alt text terpotong).
6. Section penutup: "Your business already operates globally. Your financial platform should too." (H3). Teks: "Flex is built for the most ambitious business owners. One platform, wherever your business takes you…" (terpotong). Tombol/tautan: "Get started".
- Harga di homepage: TIDAK ADA yang terlihat. Statistik di homepage: TIDAK ADA, selain "Net60" / "60" di nama produk dan angka "1" di daftar kredit di atas.
- Animasi dan gerakan yang benar-benar teramati: TIDAK ADA dengan durasi terukur. Header tetap fixed saat scroll; modal Flex Elite tetap fixed di tengah saat halaman scroll di belakangnya. TIDAK ADA gerakan carousel otomatis, fade, atau animasi lain yang teramati di screenshot diam, dan TIDAK ADA durasi yang dinyatakan di sini. Tampilan teks halaman homepage TIDAK mendaftar carousel testimoni atau logo; /pricing mendaftar logo carousel (lihat di bawah), yang TIDAK diklik.
- Reload homepage: direload sekali. Reload mengembalikan posisi scroll di footer; menekan Home kembali ke tampilan hero atas, bersih, tanpa popup dan tanpa dialog cookie di screenshot itu.

### Footer homepage (juga terlihat, dalam bentuk yang sama, di /pricing dan /contact)

- Kolom: "Business" — "Net-60 Card", "Capital", "Pay by Card", "Flex Global Banking", "Global Dollar", "Reward Card", "Expense Management", "Invoicing", "Accounts Receivable Suite", "Global Payments"; "Personal" — "Flex Elite", "Flex Beacon"; "About" — "Company", "Careers", "Legal", "Help Center"; "Resources" — "Resource Hub", "Product Releases", "Partnerships", "Support"; "Policies" — "Privacy Policy", "Terms of Service", "Legal", "Your Privacy Choices"; "Follow" — "X", "LinkedIn", "Instagram", "YouTube".
- Badge aplikasi: "Download Flex on the App Store" dan "Get Flex on Google Play". Wordmark "Flex" besar di paling bawah.
- TIDAK ADA alamat pos, nomor telepon, atau alamat email yang terlihat di footer homepage itu sendiri.
- Paragraf legal / disclosure di bawah terpotong di tampilan teks halaman (awal yang terlihat antara lain "Flexbase Technologies, Inc. (“Flex”) is a financial technology company, not a bank. Flex Business Ba…", "Payment Services: Payment services for U.S. customers are provided through Airwallex US, LLC (NMLS #…", "Flex Capital refers to financing products offered by Flexbase Technologies, Inc. Financing may be st…", "Pay by Card is a product of Flexbase Technologies, Inc. and is subject to eligibility and approval.", "Apple, the Apple logo, iTunes, iPad, iPhone and iPod touch are trademarks of Apple Inc., registered…", "Android is a trademark of Google Inc. Google Play is a trademark of Google Inc."). Teks legal lengkap TIDAK terverifikasi.
- Copyright seperti terlihat: "©2026 Flexbase Technologies, Inc., all rights reserved. Flex products may not be available to all cu…" (terpotong) dan tautan "Flex Terms of Service" dengan baris "for details. Terms are subject to change."

## §7. /PRICING — TERMUAT

- URL tetap https://crestlinetreasury.example Judul: "Pricing | Flex". Breadcrumb/label: "Pricing". H1: "Free for Every Business Owner." Subheadline: "Streamline cashflow and maximize savings — all in one free sophisticated platform."
- Area logo carousel di atas mendaftar grup "1 of 7" sampai "7 of 7", termasuk "Roam Logo", "Betr Logo", "Banana Capital Logo", "Sharma Brands logo" dan tiga logo lain yang namanya terpotong di tampilan ("A…", "L…", "X…" / serupa). TIDAK ADA kontrol carousel yang diklik dan TIDAK ADA pergantian slide yang teramati.
- Section: "Banking & Financial Management" — H2: "Simplify Financial Management. Scale Without Limits." Kartu: "High-Yield Business Banking & Financial Management", harga "$0/ Month", tautan "Learn More". Daftar "Includes:", dengan nilai di samping tiap item: "Interest-bearing business checking account" — "Free"; "Unlimited physical and virtual cards" — "Free"; "Built-in expense management" — "Free"; "Automated accounting integrations" — "Free"; "Same-day ACH transfers" — "Free"; "Domestic wire transfers" — "Free"; "International wire transfers" — "1% Currency Fee"; "Net-60 on all purchases" — "Free"; "Flexible credit limits" — "Included"; "24/7 concierge customer support" — "Included"; "Automated fraud protection" — "Included"; "FDIC insurance available for funds on deposit through Thread Bank, Member FDIC." — "Up to $3M*". Kartu kedua menampilkan logo "Flex Elite", "Coming Soon." dan "Best for high-spending clients." TIDAK ADA harga Flex Elite yang ditampilkan.
- Section: H2 "Pay Less. Get Much More." Tabel berjudul "Compare Prices", kolom "Flex" dan "The Others". Baris: "Expense Management", "ACH transfers", "Business checking", "Wire transfers", "Rewards & Cash Back¹", "Unlimited virtual cards", "Automated accounting integrations", "Vendor payments", "Fraud protection", "Flexible credit limits", "Net-60 terms on purchases", "24/7 Support", "FDIC insurance available for funds on deposit through Thread Bank, Member FDIC". Di screenshot, Flex bertanda centang (✓) di setiap baris; "The Others" bertanda centang hanya di empat baris pertama (Expense Management, ACH transfers, Business checking, Wire transfers) dan kosong di baris sisanya. TIDAK ADA harga di tabel ini.
- Section: H2 "Frequently Asked Questions". Pertanyaan terlihat (jawaban TIDAK dibuka): "What does Flex cost? Flex is free to set up and use."; "What are the terms of Flex’s 0% interest rate? Streamline cash flow with net-60 on all purchases mad…" (terpotong); "How much interest do I earn on my deposits? Flex customers earn up to 2.47% APY** interest on your c…" (terpotong); "Are my deposits insured?" — jawaban dimulai "Your deposits qualify for up to $3,000,000 in FDIC insurance coverage when placed at program banks i…" (terpotong), dengan dua tautan "here"; "How does Flex make money? Flex generates revenue primarily through your use of the Flex Card. Each t…" (terpotong) dan "For businesses seeking enhanced features and advanced financial tools, Flex Elite offers an optional…" (terpotong); "Are all virtual employee cards free? Yes. Flex offers unlimited employee cards to banking customers." — "Yes. Flex offers unlimited employee cards to banking customers. Once issued, you can set spend limit…" (terpotong).
- Section penutup: H2 "Accelerate your growth with Flex." Tautan/tombol: "Get Started". Gambar: "Flex card".
- Catatan kaki footer pricing (terpotong di tampilan): "¹Rewards points may be redeemed for cash back. See the Flex Rewards Program T&Cs for more details."; "*Your deposits qualify for up to $3,000,000 in FDIC insurance coverage when Thread Bank places them…" (terpotong); "**Annual Percentage Yield (APY) of up to 2.47% for Tier 3 accounts and up to 1.37% APY for Tier 2 ac…" (terpotong). Copyright: "©2026 Flexbase Technologies, Inc., all rights reserved. Flex products may not be available to all cu…" (terpotong).
- Harga terlihat di /pricing, persis seperti ditampilkan: "$0/ Month", "Free", "Included", "1% Currency Fee", "Up to $3M*", "up to 2.47% APY**", "up to 1.37% APY" (Tier 2), "up to $3,000,000 in FDIC insurance coverage". TIDAK ADA harga lain yang terlihat. Tanda "$" dipakai seperti ditampilkan; TIDAK ADA nama mata uang yang ditambahkan.

## §8. /ABOUT, /BLOG, /CAREERS — 404 (SATU HALAMAN 404 BERSAMA)

- URL tetap https://crestlinetreasury.example (dan /blog, /careers). Judul tab browser: "Not Found". Halaman hijau gelap layar penuh, wordmark "Flex" di tengah, heading (H3): "This Page Doesn't Exist, But Flexible Terms Do." Tautan: "Learn more about the Flex Credit Card. →". Tombol: "Go Home". TIDAK ADA header, nav, atau footer di halaman ini. Tombol "Go Home" dan tautan kartu kredit TIDAK diklik.
- Catatan: footer homepage sendiri mendaftar tautan "Careers" di bawah "About", tapi tautan itu TIDAK diklik, sesuai tugas observasi.

## §9. /CONTACT — TERMUAT

- URL tetap https://crestlinetreasury.example Judul: "Contact Us | Flex". H1: "Contact Us". Intro: "We’re here to help! Reach out for general inquiries, partnership opportunities, or media requests." dan "Fill out the form below and our team will get back to you shortly." Field "How can we help? *" dengan opsi "General Inquiries", "Partnerships", "Media Inquiries". Field lain: "Name *", "Work Email *", "Company Name *", "Phone Number *", "Company HQ Country" (dropdown, TIDAK dibuka), "Message *". Tombol: "Submit". TIDAK ADA field yang diisi dan form TIDAK disubmit.
- Detail kontak di bawah form: "Phone number: (833) 353-9267", "Email: hello@crestlinetreasury.example", "To chat with us, visit our Support page."
- Setelah scroll ke bawah di /contact, tampilan teks halaman juga mendaftar "Verification failed", tautan "Troubleshoot", dan tautan "Cloudflare", "Privacy" dan "Help" — tampaknya dari widget verifikasi terkait form. Widget itu hanya tampak sebagai potongan putih tipis di tepi atas screenshot pada posisi scroll itu; tampilan penuh dan kata-katanya TIDAK terverifikasi, dan TIDAK ADA yang diklik di dalamnya.
- Footer di /contact sama dengan kolom footer homepage (Business / Personal / About / Resources / Policies / Follow), dengan wordmark "Flex" besar di bawah.

## §10. KOMPONEN & INTERAKSI

- Header sticky/fixed; dropdown Business/Personal/Resources collapsed (isi TIDAK terverifikasi).
- Modal "Flex Elite": muncul di homepage, fixed di tengah; TIDAK ditutup saat observasi; TIDAK muncul lagi setelah reload.
- Pencarian negara di homepage: field "Search a country..." — TIDAK ADA pencarian yang dilakukan.
- Logo carousel /pricing: grup "1 of 7"–"7 of 7" — TIDAK ADA slide yang diklik.
- Tabel perbandingan /pricing: centang statis (Flex semua baris; Others 4 baris pertama).
- FAQ /pricing: accordion — jawaban TIDAK dibuka (kecuali jawaban pertama yang terlihat di teks halaman: "Flex is free to set up and use.").
- Form kontak: field TIDAK diisi; submit TIDAK dilakukan.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header sticky / fixed | Scroll | Header tetap terlihat di atas di setiap screenshot scroll homepage dan di /pricing dan /contact | tautan nav 0.3 detik; chevron dropdown 200ms ease; judul menu opacity 200ms; ikon bintang menu 0.6s ease | Terverifikasi |
| 2 | Modal "Flex Elite" muncul dan tetap fixed di tengah | Load / scroll | Modal ada sejak langkah scroll pertama dan tetap di tengah dengan halaman meredup di belakangnya selama semua scroll pra-reload | opacity 0.3 detik ease (#promo-popup, modal Flex Elite) | Terverifikasi |
| 3 | Modal "Flex Elite" tidak muncul lagi setelah reload | Reload | Setelah satu kali reload homepage, modal tidak muncul lagi di screenshot footer maupun setelah kembali ke atas | Tidak ditiming | Terverifikasi |
| 4 | Logo carousel /pricing (1 of 7) berganti slide | Otomatis / klik | Area carousel terdaftar "1 of 7" sampai "7 of 7"; TIDAK ADA kontrol yang diklik dan TIDAK ADA pergantian slide yang teramati | Tidak ditiming | BELUM terverifikasi |
| 5 | Animasi carousel / fade lain di homepage | Scroll / otomatis | TIDAK ADA gerakan carousel, fade, atau animasi lain yang teramati di screenshot diam | Tidak ditiming | BELUM terverifikasi |
| 6 | Loader / spinner saat load | Load | Tidak ada loader atau spinner | Tidak ada | TIDAK ada |
| 7 | Dialog cookie muncul | Load | Tidak ada dialog cookie | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 2 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://crestlinetreasury.example — dicek terminal 27 Nov 2026, homepage 258.270 byte, CSS 1 file, total 406.110 karakter (staging-flexone.shared.7927c7a9f.min.css, Webflow) + 22 blok <style> inline.
- Font: PP Neue Montreal (display/body) + Reflex (serif display) + Redaction. File woff2: PPNeueMontreal-Light/Regular/SemiBold/Bold, Reflex-Regular/Bold/Italic.
- Warna token: #071c14 (38x, hijau gelap), #191818, #a1bead, #223f2e, #f6f3ee (krem), #437e5b.
- Prompt box / elemen utama: form email hero — underline focus: transform 0.3s ease (scaleX 0→1); H1 .text-h1 clamp(36px, 18.95px + 4.55vw, 64px).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  | Transisi umum | 0.2 detik (17x) / 0.3 detik (10x) / 0.35 detik (5x) | ease (default) | shared.css |
  | Tautan nav | 0.3 detik | (all) | navbar_link, shared.css |
  | Chevron dropdown nav | 200ms | ease | .navnew-toggle-chevron, inline <style> |
  | Judul menu nav | 200ms | (opacity) | .navnew_menu-title, inline <style> |
  | Ikon bintang menu | 0.6 detik | ease (transform) | inline <style> |
  | Link konten menu | 0.2 detik | ease (all) | .navnew_menu-content-link, inline <style> |
  | Modal Flex Elite (#promo-popup) | 0.3 detik | ease (opacity) | #promo-popup, inline <style> |
  | Menu konteks (klik kanan) | 120ms | ease (opacity + transform) | .flex-ctx-menu, inline <style> |
  | Underline input form | 0.3 detik | ease (transform scaleX) | .form-wrapper, inline <style> |
  | Reveal nilai [data-vr] | 0.9 detik (default var(--vr-dur,.9s)) | cubic-bezier(.5,1,.89,1) | .home_value-wrapper, inline <style> — DICATAT, TIDAK dipetakan ke §8A (elemen tidak teramati bergerak live; preseden Idealworks batch 65) |
  | Spinner Webflow | 0.8 detik | linear infinite | spin, shared.css |
  | Transisi warna tautan | 0.575 detik | (color) | shared.css |
  | Tinggi (height) | 0.5 detik | — | shared.css |
- Layout & mobile: container-large max-width 80rem (1280px); container-xlarge 75rem (1200px); H1 36px → 64px (clamp); breakpoint max-width 479/767/991px, min-width 768/1440px; radius tersering 1rem (14x), 50%, .5rem; prefers-reduced-motion TIDAK ADA (0 aturan).
- Yang BELUM TERAMATI: durasi carousel logo /pricing (halaman /pricing, bukan homepage — tidak diukur; nilai halaman lain sengaja tidak dipetakan); durasi kemunculan modal Flex Elite di load pertama (hanya fade opacity .3s yang terukur; pemicu/timing kemunculan JS); durasi reveal [data-vr] 0.9s ada di code tapi elemen tidak teramati bergerak live — dicatat di atas, tidak dipetakan ke §8A; durasi loader (tidak ada loader — spin .8s hanya spinner generik Webflow).

## §11. ALUR

- Form kontak: "How can we help?" → "Name *" → "Work Email *" → "Company Name *" → "Phone Number *" → "Company HQ Country" (dropdown) → "Message *" → "Submit". TIDAK diuji sampai submit.

## §12. RESPONSIF

- Hanya viewport desktop 1919×998 yang diamati. Perilaku tablet/mobile BELUM terverifikasi.

## §13. YANG TIDAK ADA

- TIDAK ADA loader.
- TIDAK ADA dialog cookie.
- TIDAK ADA harga di homepage.
- TIDAK ADA harga Flex Elite.
- TIDAK ADA alamat pos di footer homepage.
- TIDAK ADA halaman About, Blog, atau Careers yang termuat (ketiganya 404).

## §14. YANG BELUM PASTI

- Kata lengkap beberapa paragraf panjang dan catatan kaki di homepage, /pricing, dan footer yang terpotong di tampilan teks halaman (ditandai "…" di atas).
- Isi dropdown header "Business", "Personal", dan "Resources"; isi dropdown "Company HQ Country" di /contact; jawaban item FAQ /pricing (accordion TIDAK dibuka); slide apa pun di luar carousel logo /pricing yang terlihat; hasil ketersediaan untuk negara mana pun di homepage; apa yang terjadi setelah "Get started", "Join the waitlist", atau "Go Home" (TIDAK diklik); pemicu/timing pasti popup Flex Elite; tampilan penuh elemen verifikasi Cloudflare di /contact; durasi animasi apa pun; dan section apa pun di bawah footer di halaman mana pun.
- TIDAK ADA harga, selain yang terdaftar di /pricing, dan TIDAK ADA statistik yang terlihat di homepage; TIDAK ADA harga Flex Elite.
