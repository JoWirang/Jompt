# Spesifikasi — Halcyon Co 44 (batch 225, #1121)

Situs: halcyonco44.example (redirect ke halcyonco44.example). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: halaman krem/emas pucat dengan latar emas bergelombang; logo "Halcyon Co 44" emas kiri atas + navigasi "Gold", "Silver", "FDs", "Blogs", "Get The App", "About Us", "More" + "Download App" + "Login"; hero ilustrasi batangan emas/sertifikat ("The Gold Standard", "PURE INVESTMENT GRADE", "999.9 FINE GOLD", "999.9", "10g"); H1 "Nothing but Gold. Sealed in Trust." + sub-copy + tombol "Start Owning Real Gold"; strip harga "LIVE", "Gold Price ₹13,890 /gram", "24K Gold 999 Purity"; banner cookie kiri bawah (tidak ditutup).
- H2 (11, termasuk 3 H2 footer): "The Gold Standard", "Buy & sell gold in 3 simple steps", "Why smart investors choose Halcyon Co 44", "Gold with no hidden costs", "Real Gold. Real Ownership.", "Still Curious?", "Explore Our Blog", "Invest In Gold", "Discover everything", "Halcyon Co 44", "Disclaimer". H3 (6 fitur + 4 biaya + 1 "Own Gold. Your Way." + 8 FAQ). H5: tiga kutipan blog (teks tidak tercatat di laporan observasi).
- Harga: batangan 1g ₹13,890 / 5g ₹69,450 / 10g ₹138,900 / 20g ₹277,800 / 50g ₹694,500; 0% Buying Fee, 0% Selling Fee, 0% Storage Fee; pengiriman flat ₹500; GST 3%; minimum ₹100.
- Testimoni: TIDAK ADA. Kontak footer: TIDAK ADA (tanpa email/telepon/alamat).
- /pricing, /about, /blog, /contact, /careers: semuanya teks polos putih "HTTP Status: 404 (not found)" — TANPA heading, tanpa nav, tanpa konten; tab title "Not Found" di kelima halaman. Homepage redirect halcyonco44.example → halcyonco44.example 5 sub-path TIDAK redirect.
- Video: 0 di listing; 3 `<video>` mentah. Iframe: 0 di listing; 0 mentah.

## §2 Struktur halaman
- `index.html` — homepage (header + hero + gold standard + 3 langkah + why choose + biaya + ownership/produk + FAQ + blog + CTA + footer + cookie banner).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — teks 404 polos ("HTTP Status: 404 (not found)", tanpa heading).
- `style.css`, `script.js` — gaya + FAQ toggle.

## §3 Homepage
- Header: logo "Halcyon Co 44"; "Gold", "Silver", "FDs", "Blogs", "Get The App", "About Us", "More"; "Download App"; "Login". Header tetap terlihat saat scroll (position:fixed terverifikasi di CSS).
- Hero (panel berlabel — ilustrasi batangan emas/sertifikat): "The Gold Standard", "PURE INVESTMENT GRADE", "999.9 FINE GOLD", "999.9", "10g".
- H1 "Nothing but Gold. Sealed in Trust." (di HTML mentah terbelah dua span: "Nothing but Gold." + "Sealed in Trust.").
- Sub-copy: "We believe gold isn't just an asset, it is a legacy. Now, own digital gold that is 100% backed by 24K physical gold, secured and stored in insured Vaultline vaults."; tombol "Start Owning Real Gold".
- Strip harga: "LIVE", "Gold Price ₹13,890 /gram", "24K Gold 999 Purity"; "Gold rate today at ₹13,890 per gram."
- H2 "The Gold Standard" + ringkasan (emas sebagai warisan; emas digital didukung penuh emas fisik 24K di brankas Vaultline yang diasuransikan; tanpa biaya pembuatan/penyimpanan/tersembunyi); label: "100% 24K Pure Gold", "100% Secure", "100% Purity", "100% Physical Gold", "100% Insured", "100% Real Gold", "Sealed In Trust".
- H2 "Buy & sell gold in 3 simple steps" + H3 "1. Create your free account", "2. Add money in your Halcyon Co 44 wallet", "3. Buy & sell gold, anytime"; ringkasan (buat akun gratis, tambah uang ke dompet Halcyon Co 44, beli/jual kapan saja).
- H2 "Why smart investors choose Halcyon Co 44" + H3 "24K pure gold", "Earn 3% cashback", "Zero making charges", "Secured by Vaultline", "Easy to buy & sell", "Easy delivery"; ringkasan (kemurnian, cashback, tanpa biaya pembuatan, keamanan Vaultline, jual-beli mudah, pengiriman mudah); "No making charges.", "No storage charges.", "No lock-in."
- H2 "Gold with no hidden costs" + H3 "Buying" (0% Buying Fee, 3% GST), "Selling" (0% Selling Fee), "Delivery" (flat ₹500), "Storage" (0% Storage Fee); ringkasan (tanpa biaya beli/jual/simpan; pengiriman flat ₹500; GST 3%).
- H2 "Real Gold. Real Ownership." + H3 "Own Gold. Your Way." + ringkasan (batangan dan koin fisik, pengiriman, penukaran emas digital menjadi emas fisik); produk: "1 gram 24K Gold Bar" ₹13,890; "5 grams 24K Gold Bar" ₹69,450; "10 grams 24K Gold Bar" ₹138,900; "20 grams 24K Gold Bar" ₹277,800; "50 grams 24K Gold Bar" ₹694,500; "Buy Gold At ₹13,890 /gram", "Buy 10 Grams At ₹138,900"; "Minimum Buy ₹100", "Minimum Sell ₹100", "Min. investment ₹100", "Min. redemption ₹100"; tombol "Buy Now", "Buy & Sell Gold", "Start Investing with as little as ₹ 100"; "Know More", "Start investing".
- Label "Frequently Asked Questions" + H2 "Still Curious?" + 8 H3 pertanyaan (jawaban hanya listing-only — topik: emas digital, keamanan, minimum, penjualan, pengecekan harga, kemurnian, cara membeli, biaya; hanya pertanyaan yang dibangun): "What is Digital Gold?", "Is Halcyon Co 44 safe?", "What is the minimum amount I can invest in Digital Gold?", "How can I sell my digital gold?", "How can I check the current gold price?", "What is the purity of Halcyon Co 44?", "How do I buy gold with Halcyon Co 44?", "What are the charges for buying Digital Gold?"; "Have questions", "Read about it".
- H2 "Explore Our Blog" + 3 artikel (H5 kutipan — teks tidak tercatat di laporan observasi, dibangun sebagai heading tanpa teks kutipan + panel catatan); "Visit our Blog".
- H2 "Invest In Gold" + tombol "Download The App".
- Footer: H2 "Discover everything"; H2 "Halcyon Co 44"; tautan "Invest in Gold", "Invest in Silver", "FDs", "Gold Rate Today", "Silver Rate Today", "Blogs", "Halcyon Co 44", "Halcyon Co 44 Money", "Financial Tools", "Gold Rate Calculator", "Silver Rate Calculator", "FD Calculator", "EMI Calculator", "SIP Calculator", "Home Loan Calculator", "Personal Loan Calculator", "Company", "About Us", "Careers", "Contact Us", "Halcyon Co 44 Community", "Privacy Policy", "Terms of Service", "Get the App", "Download The App"; H2 "Disclaimer" + ringkasan (hanya informasi, bukan nasihat investasi; harga emas tunduk pada risiko pasar). TIDAK ADA email/telepon/alamat.
- Banner cookie kiri bawah (tidak ditutup — dibangun sebagai panel): "Cookie Preferences" — "We use cookies to personalize content, run ads, and analyze traffic." + "Reject", "Accept", "Cookie Settings".

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: dibuka via URL langsung di halcyonco44.example (TIDAK redirect) — semuanya teks polos putih "HTTP Status: 404 (not found)" saja; tanpa heading, tanpa nav, tanpa konten. Tab title "Not Found" di kelima halaman.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 3 `<video>` mentah (satu file mp4 yang sama, muted, playsinline, preload="none", tanpa autoplay/loop). Iframe: 0 di listing; 0 mentah. Gambar mentah: 77 `<img>`.
- Animasi terukur (terminal): TIDAK ADA @halcyonco44 di CSS; TIDAK ADA deklarasi animation di CSS; TIDAK ADA aturan transition di CSS — animasi site-builder JS-driven (builder-appear ×9, data-builder-appear ×6); header position:fixed (terverifikasi di CSS); TIDAK ADA elemen loader di HTML mentah.
- Gerakan teramati (browser): tidak ada gerakan yang jelas teramati di screenshot; durasi tidak dinyatakan. Gambar pending transient mid-scroll (2 pending, lalu 8–9 decoded, 0 pending) — teratasi, bukan failure.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Mira Sans" / "Mira Sans Variable", "Nordic Sans", "Plainly Variable" (font service).
- Warna token: latar #fdfdfc; emas H1 gradient rgb(166, 142, 56) → rgb(207, 189, 99); krem #fdf8ec.
- `prefers-reduced-motion: reduce` TIDAK ADA di CSS.

## §7 Animasi — ringkasan
- Keyframes: TIDAK ADA di CSS.
- Deklarasi animation: TIDAK ADA di CSS.
- Transisi: TIDAK ADA aturan transition di CSS.
- site-builder JS-driven: builder-appear ×9, data-builder-appear ×6 (durasi/easing tidak tercatat di CSS).
- Header position:fixed (3 aturan di CSS).
- Loader: TIDAK ADA di HTML mentah.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi site-builder JS-driven (builder-appear ×9) | tidak tercatat (site-builder JS-driven) | tidak tercatat (site-builder JS-driven) | Terverifikasi |
| 2 | Tidak ada @halcyonco44 di CSS | tidak ada @halcyonco44 di CSS | tidak ada @halcyonco44 di CSS | Terverifikasi |
| 3 | Tidak ada deklarasi animation di CSS | tidak ada deklarasi animation di CSS | tidak ada deklarasi animation di CSS | Terverifikasi |
| 4 | Tidak ada aturan transition di CSS | tidak ada aturan transition di CSS | tidak ada aturan transition di CSS | Terverifikasi |
| 5 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 6 | 3 `<video>` di HTML mentah | 3 `<video>` di HTML mentah | 3 `<video>` di HTML mentah | Terverifikasi |
| 7 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 8 | 77 `<img>` di HTML mentah | 77 `<img>` di HTML mentah | 77 `<img>` di HTML mentah | Terverifikasi |
| 9 | Header position:fixed (terverifikasi di CSS) | header position:fixed (terverifikasi di CSS) | header position:fixed (terverifikasi di CSS) | Terverifikasi |
| 10 | Tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 16/20.

## §9 Media
- Video: 0 di listing; 3 `<video>` mentah (satu mp4, muted, playsinline, preload="none"). Iframe: 0 di listing; 0 mentah. Gambar mentah: 77 `<img>`.

## §10 Testimoni
- TIDAK ADA testimoni di homepage — tidak ada nama dan tidak ada teks kutipan.

## §11 Harga
- "1 gram 24K Gold Bar" — ₹13,890; "5 grams 24K Gold Bar" — ₹69,450; "10 grams 24K Gold Bar" — ₹138,900; "20 grams 24K Gold Bar" — ₹277,800; "50 grams 24K Gold Bar" — ₹694,500. Harga live: "Gold Price ₹13,890 /gram"; "Gold rate today at ₹13,890 per gram." Biaya: 0% Buying Fee, 0% Selling Fee, 0% Storage Fee; pengiriman flat ₹500; GST 3%; minimum ₹100. Ditulis apa adanya dengan simbol "₹".

## §12 Catatan dan perbedaan
- **Raw vs browser — video:** 3 `<video>` mentah (satu mp4, muted, playsinline, preload="none") vs 0 video di listing browser. Build memakai 0 panel video sesuai browser; menunggu verifikasi Moy.
- **Raw vs browser — heading:** H2 mentah ×9 unik (masing-masing ×6): "Certified Real Gold.", "Digital Convenience.", "Built with Institutions.", "Designed for Ownership.", "Frequently Asked Questions", "The Gold Standard,", "Explained.", "Real Gold.", "Real Ownership." — BERBEDA dari H2 listing browser. H3 mentah 6 pertanyaan FAQ BERBEDA dari 8 pertanyaan listing browser (mentah soal emas DAN perak, termasuk UAE: "What is Halcyon Co 44 and Silver?", "Can I buy real gold and silver digitally in the UAE?", "What purity of gold and silver does Halcyon Co 44 offer?", "Is the gold or silver backed by real physical metal?", "How is the price of gold and silver determined?", "Where is the gold or silver stored?"). Build memakai heading sesuai browser; menunggu verifikasi Moy.
- **Raw vs browser — blog H5:** kutipan blog ADA di HTML mentah (satu soal harga emas menembus 5.000 dolar per ounce, satu soal bank sentral yang terus membeli emas) — teks lengkap tidak dibangun verbatim (disiplin kutipan); build memakai H5 tanpa teks kutipan sesuai perintah brief; menunggu verifikasi Moy.
- **Raw — harga live:** "13,890" TIDAK ADA di HTML mentah — harga live diambil via JS; build memakai harga dari laporan browser.
- **Raw HTML (terminal):** homepage 1.220.515 byte; H1 mentah terbelah dua span ("Nothing but Gold." + "Sealed in Trust."); H2 ×54; H3 ×12; H5 ×26; 3 `<video>`; 0 `<iframe>`; 77 `<img>`; CSS: font service 1.272 karakter + 5 blok `<style>` inline (229.864 karakter); TIDAK ADA elemen loader; banner cookie ADA di HTML mentah.
- **Tab title:** homepage "Halcyon Co 44 | Own Real Gold, At The Best Price"; /pricing, /about, /blog, /contact, /careers "Not Found".
- **§8A counts:** V=10, B=0, X=0. Filled: 16/20.
