# Prompt Replika Final — LedgerNorth

- **URL:** https://ledgernorth.example (dimuat langsung di alamat itu, trailing slash)
- **JENIS SITUS:** Company profile / landing page (Fintech — homepage panjang + halaman Cashback)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, viewport 1919 × 998)
- **Catatan:** warna dideskripsikan dengan kata-kata saja, tanpa kode hex ("described, no hex published"); nama font tidak dicatat, hanya jenis huruf secara umum.

## Ringkasan audit / observasi

LedgerNorth (ledgernorth.example) adalah landing page fintech berlatar hitam. Banner atas biru: "New here? LedgerNorth is now MiCA licensed! Learn more about MiCA". Hero: carousel headline berputar ("Beyond money" tetap + "UP TO 20% CASHBACK" / "SAVING PLANS WITH UP TO 8% APY" / "TRADE +18,000 TOKENS" / "REAL ACCOUNTS NO BORDERS"), ponsel hero miring/berputar, video bermain di seksi produk, konten fade/slide in saat scroll. CATATAN LEGIBILITAS: screenshot setelah scroll sangat blur/tidak terbaca di gambar (hanya banner cookie tajam); teks dikutip dari data halaman dan sepenuhnya terbaca di sana. Testimoni dengan typo dipertahankan verbatim ("LedgerNorth offers a very a smooth onboarding flow for me.", "where could expect it to fail in other apps", "When your in the crypto world", "Get setup instantly"). Kontradiksi dicatat kedua sisi: tabungan 8% APY/AER vs FAQ 4% APY USD; cashback 20% headline vs testimoni 2% cap $10 vs rincian FAQ; 18.000 token vs "thousands of assets". Halaman Cashback: kartu kategori (Restaurants 1%, Supermarkets 1%, Rides 3%, Streaming 20%, Food delivery 3%, AI 20%, Gaming 20%, Everything else 1%) dengan CACAT raw key i18n pada kartu Restaurants/Supermarkets/Everything else (contoh key "offersCards.restaurantsCard.title-offersCards.restaurantsCard.subtitle-0"); "Cashback with LedgerNorth is paid inUSDC" (spasi hilang); kalkulator default "$350" → "$4"; 3 langkah (langkah 01 terpotong); aturan FAQ Cashback (ambang €200/30 hari, tanggal 10 Nov 2026 / 10 Des 2026, kedaluwarsa 67/37 hari, 5 penarikan/30 hari, limit per kategori — Gaming terpotong "Nintendo €4, Stea…"); heading "Unlimited cashback" bertentangan dengan cap + ambang €200. Banner cookie ada di homepage, TIDAK ADA di halaman Cashback. Observasi hanya di satu ukuran desktop; perilaku tablet/mobile BELUM TERAMATI.

## Peta situs

- **Banyak halaman.** Halaman yang ditiru: homepage (https://ledgernorth.example) + halaman Cashback (https://ledgernorth.example dicapai lewat nav "Products" / "Cashback").
- Halaman lain yang disebut di nav/footer tapi TIDAK dibuka saat observasi (hanya namanya yang tercatat, isinya BELUM TERAMATI): Card, Trade, Savings, Brazilian account, Crypto Card, Compare cards, Explore crypto, Blog, Events, Careers, Legal, Ambassadors, Help, Status, Contact us, Legal Agreements, Pricing Disclosure, Conflict of Interest Policy, Risk Disclosure, Privacy Policy, Cookie Settings.
- Tidak ada halaman di balik login yang dibuka; "Sign Up" hanya tercatat sebagai tombol di header, tidak diklik.

## Spesifikasi lengkap

### 1. IDENTITAS

- **Nama situs:** LedgerNorth
- **URL:** https://ledgernorth.example
- **JENIS SITUS:** Company profile / landing page (Fintech)
- **Tanggal observasi:** Kamis 26 Nov 2026

### 2. PETA SITUS

- **Banyak halaman.** Halaman yang ditiru: homepage (https://ledgernorth.example) + halaman Cashback (https://ledgernorth.example dicapai lewat nav "Products" / "Cashback").
- Halaman lain yang disebut di nav/footer tapi TIDAK dibuka saat observasi (hanya namanya yang tercatat, isinya BELUM TERAMATI): Card, Trade, Savings, Brazilian account, Crypto Card, Compare cards, Explore crypto, Blog, Events, Careers, Legal, Ambassadors, Help, Status, Contact us, Legal Agreements, Pricing Disclosure, Conflict of Interest Policy, Risk Disclosure, Privacy Policy, Cookie Settings.
- Tidak ada halaman di balik login yang dibuka; "Sign Up" hanya tercatat sebagai tombol di header, tidak diklik.

### 3. PALET WARNA

Warna dideskripsikan dengan kata-kata saja, tanpa kode hex (described, no hex published):

- Latar utama: hitam.
- Teks utama: putih.
- Banner atas: biru terang.
- Aksen: biru terang (banner atas, latar gambar hero dengan token/chip biru).
- Tombol pill: putih (teks hitam) dan gelap.
- Kartu: putih, hitam, dan biru (kartu ditampilkan dalam tiga warna itu).
- Banner cookie: kartu abu gelap membulat.

### 4. TIPOGRAFI

Nama font tidak dicatat (tidak ada nama font yang dipublikasikan). Yang teramati:

- Heading: sans-serif geometris bersih, besar, tebal.
- Body copy: sans-serif geometris, regular.
- Label kecil: sans-serif.
- Berat font yang teramati: heading tebal, body regular.

### 5. LAYOUT UMUM

- Homepage satu halaman panjang, scroll vertikal, lebar desktop (viewport observasi 1919 × 998), latar hitam.
- Load 1: layar hitam dulu, lalu hero muncul setelah beberapa detik. Load 2 (reload): konten identik, banner cookie yang sama; reload mempertahankan posisi scroll (tengah halaman, testimoni).
- Banner atas biru di atas header: "New here? LedgerNorth is now MiCA licensed! Learn more about MiCA".
- Header: logo putih "LedgerNorth" kiri atas; tengah pill gelap dengan "Products", "Tools", "About us"; kanan "EN" dengan bendera Union Jack dan tombol pill putih "Sign Up".
- Hero: headline carousel berputar ("Beyond money" tetap + baris bergantian), subtext, dua tombol ("Get the app" putih, "Explore the card" gelap), gambar ponsel dengan kartu LedgerNorth di atas latar biru dengan token/chip biru.
- Seksi-seksi berurutan dari atas ke bawah (lihat §6); konten fade/slide in saat scroll.
- CATATAN LEGIBILITAS: di screenshot yang diambil setelah scrolling, seluruh konten halaman utama tampil sangat blur/lembut dan tidak terbaca di gambar (hanya banner cookie yang tetap tajam); blur ini bertahan setelah menunggu. Teks yang dikutip di spesifikasi ini dibaca dari data halaman, di mana teks itu sepenuhnya terbaca.
- Banner cookie kartu abu gelap membulat di kiri bawah, muncul lagi setelah reload, masih ada di bawah halaman.
- Halaman Cashback: hero foto perempuan muda ber-headphone memegang kantong kertas berisi roti di samping mobil kuning; kartu kategori; kalkulator; 3 langkah; FAQ Cashback. TIDAK ADA banner cookie yang terlihat di halaman Cashback.

### 6. URUTAN SECTION PER HALAMAN

### Homepage (https://ledgernorth.example)

1. Banner atas biru ("New here? LedgerNorth is now MiCA licensed! Learn more about MiCA")
2. Header/nav (logo "LedgerNorth"; pill gelap "Products", "Tools", "About us"; "EN" + bendera Union Jack; pill putih "Sign Up")
3. Hero (headline carousel: "Beyond money" + "UP TO 20% CASHBACK" / "SAVING PLANS WITH UP TO 8% APY" / "TRADE +18,000 TOKENS" / "REAL ACCOUNTS NO BORDERS"; subtext; tombol "Get the app" dan "Explore the card"; gambar ponsel)
4. "Why LedgerNorth" (heading + intro + 4 fitur)
5. Seksi video produk (video besar seseorang memegang ponsel)
6. Seksi kartu ("Your card is ready. Your money should work for you too")
7. "Powerful features, all in one app" (7 fitur)
8. "Our community believes in us" (testimoni, rating bintang "4.8")
9. Strip partner (Bitvavo, X, Bitpanda, Chainlink, Visa, Ripple, Mastercard, Ethereum, Kraken, Circle)
10. "Join 100,000+ people who have chosen LedgerNorth" (tombol app "Download on the App Store" dan "Get it on Google Play")
11. FAQ (17 pertanyaan, jawaban tertutup)
12. Footer ("Beyond money"; kolom Products / Tools / About us / Social Media; baris legal; "© LedgerNorth LTD 2026. All rights reserved.")
13. Banner cookie (kiri bawah, tetap ada)

### Halaman Cashback (https://ledgernorth.example)

1. Hero foto (perempuan muda ber-headphone, kantong kertas roti, mobil kuning) + heading "Unlimited cashback, every time you spend" + teks + tombol "Get your card today"
2. Kartu kategori (8 kartu: Restaurants, Supermarkets, Rides, Streaming, Food delivery, AI, Gaming, Everything else)
3. "Cashback in USDC, not points"
4. Kalkulator (default "$350" spend bulanan → "$4" cashback)
5. "Start earning in 3 simple steps" (01, 02, 03)
6. FAQ Cashback (aturan penarikan, tanggal, kedaluwarsa, limit per kategori)
7. Footer (sama dengan homepage — tidak tercatat berbeda)
8. TIDAK ADA banner cookie di halaman ini

### 7. PER SECTION

### Homepage — Banner atas

- Banner biru: "New here? LedgerNorth is now MiCA licensed! Learn more about MiCA".

### Homepage — Header/nav

- Logo putih "LedgerNorth" kiri atas.
- Tengah pill gelap dengan "Products", "Tools", "About us".
- Kanan "EN" dengan bendera Union Jack dan tombol pill putih "Sign Up".

### Homepage — Hero

- Latar hitam, teks putih.
- Carousel headline berputar — "Beyond money" adalah baris tetap, bergantian dengan "UP TO 20% CASHBACK", "SAVING PLANS WITH UP TO 8% APY", "TRADE +18,000 TOKENS", "REAL ACCOUNTS NO BORDERS".
- Subtext verbatim: "Account, card and crypto in one app. Built by the team behind the first card that gave cashback in crypto."
- Tombol: putih "Get the app" dan gelap "Explore the card".
- Gambar hero: ponsel yang menampilkan kartu LedgerNorth di atas latar biru dengan token/chip biru; di load kedua ponsel ditampilkan di tengah rotasi/miring dengan layarnya tidak terbaca.

### Homepage — "Why LedgerNorth"

- Heading "Why LedgerNorth".
- Intro verbatim: "LedgerNorth is the smart money app that combines a real account, a crypto wallet and a cashback card — giving you a new way to manage your money, all in one place."
- 4 fitur:
  - "A card that gives back" ("Earn up to 20% cashback…")
  - "Your money, always working" ("Earn up to 8% AER on savings plans…")
  - "Trade beyond limits" ("Buy and sell over 18,000 tokens across the leading networks…")
  - "Built for real life" ("Multi-currency accounts for everyday banking needs…")
- Body fitur di atas terpotong di laporan dengan elipsis ("…") — tulis sampai titik terpotong, jangan dilengkapi.

### Homepage — Seksi video produk

- Video besar seseorang memegang ponsel; video bermain (teramati).
- Screenshot seksi ini dan semua seksi scroll berikutnya keluar sangat blur/lembut dan tidak terbaca di gambar, sementara teks halaman tetap terbaca di data halaman dan banner cookie tetap tajam.

### Homepage — Seksi kartu

- Heading: "Your card is ready. Your money should work for you too" — cashback dibayar dalam USDC, "no points, no fuss".
- "Up to 20% back on the things you love"
- "Use it anywhere in the world, with zero FX fees"
- "Get setup instantly" [sic — "setup" untuk "set up"]
- Kartu ditampilkan putih, hitam dan biru.

### Homepage — "Powerful features, all in one app"

- "Apple Pay and Google Pay"
- "Zero FX fees" ("Spend abroad without the markups…")
- "Instant transfers" ("Send money instantly and with no fees between LedgerNorth users or with your IBAN account.")
- "Get paid earlier" ("Receive your salary up to 2 days earlier with Early Pay.")
- "Multi-currency accounts" ("Hold, send, and spend in EUR, GBP, BRL and USD.")
- "24/7 human support" ("Get help from real humans — not bots — whenever you need it, day or night.")
- "Licensed and secure" ("Licensed by the Bank of Lithuania and backed by best-in-class security.")

### Homepage — "Our community believes in us"

- Rating bintang "4.8" ditampilkan di atas testimoni.
- "Trust in LedgerNorth is earned" — testimoni verbatim (typo dipertahankan):
  - "LedgerNorth offers a very a smooth onboarding flow for me." [sic — "a" ganda]
  - "LedgerNorth helped me manage my finances and crypto together, where could expect it to fail in other apps, LedgerNorth actually works." [sic — subjek hilang]
  - "When your in the crypto world" [sic — "your" untuk "you're"]
  - "Cashback is 2% with a cap of $10"
- Testimoni lain verbatim:
  - "I like how easy it is to use LedgerNorth. I use it for everyday spend and have my LedgerNorth card with me all the time."
  - "LedgerNorth offers a very smooth onboarding flow for me."
  - "I trust LedgerNorth to manage my money and crypto in one place. I really appreciate how transparent they are about everything."
  - "The card is great for travel — no FX fees and rewards on everything I buy. I've tried other fintech apps, but LedgerNorth is the one that stuck."

### Homepage — Strip partner

- "Bitvavo, X, Bitpanda, Chainlink, Visa, Ripple, Mastercard, Ethereum, Kraken, Circle" (ditampilkan sebagai logo).

### Homepage — "Join 100,000+ people who have chosen LedgerNorth"

- Teks: "More than 100,000 users trust LedgerNorth…"
- Tombol app: "Download on the App Store" dan "Get it on Google Play".

### Homepage — FAQ

- 17 pertanyaan verbatim, jawaban tertutup:
  1. "What is LedgerNorth?"
  2. "Which countries is LedgerNorth available in?"
  3. "Is LedgerNorth regulated?"
  4. "What is the LedgerNorth Card and how do I get one?"
  5. "What are the cashback rates and limits?"
  6. "How much cashback can I earn?"
  7. "Do I earn cashback on every purchase?"
  8. "What does the cashback cover?"
  9. "What rewards are there?"
  10. "Is there a fee for the LedgerNorth Card?"
  11. "Does LedgerNorth charge FX fees?"
  12. "Do savings plans have a minimum balance?"
  13. "How do Savings plans work and how much can I earn?"
  14. "What crypto can I buy on LedgerNorth?"
  15. "Is LedgerNorth a bank?"
  16. "Do I need to verify my identity to use LedgerNorth?"
  17. "How does LedgerNorth protect my money?"
- Teks jawaban yang terlihat (verbatim, terpotong di laporan dengan elipsis):
  - "LedgerNorth is available in the EEA (European Economic Area) and the UK. It's designed for individuals who live in the EU and UK…"
  - "LedgerNorth is fully regulated and supervised by the Bank of Lithuania. LedgerNorth operates under a crypto-asset service provider license and is MiCA licensed."
  - "Up to 20% cashback on select merchants, 3% cashback on rides and food delivery, and 1% on all other spending…"
  - "You can earn up to 4% APY on USD balances."
  - "LedgerNorth works like a bank account, but it's not a bank. Your funds are protected…"
  - "Yes, you can use your card for online and in-store purchases anywhere Mastercard is accepted."

### Homepage — Footer

- "Beyond money"
- Products: Card, Cashback, Trade, Savings, Brazilian account, Crypto Card.
- Tools: Compare cards, Explore crypto, Blog, Events.
- About us: Careers, Legal, Ambassadors, Help, Status, Contact us.
- Social Media: Twitter, Instagram, LinkedIn, TikTok, Telegram, YouTube.
- Baris legal: Legal Agreements, Pricing Disclosure, Conflict of Interest Policy, Risk Disclosure, Privacy Policy, Cookie Settings.
- "© LedgerNorth LTD 2026. All rights reserved."

### Halaman Cashback — Hero

- Foto hero: perempuan muda ber-headphone memegang kantong kertas berisi roti di samping mobil kuning.
- Heading: "Unlimited cashback, every time you spend"
- Teks verbatim: "Different types of spending earn different rates across categories, merchants, and subscriptions, with a base rate everywhere else. There are no opt-ins, no promo windows, and no hoops to jump through."
- Tombol: "Get your card today".

### Halaman Cashback — Kartu kategori

- Restaurants 1%
- Supermarkets 1%
- Rides 3% (Bolt, Uber)
- Streaming 20% (Disney+, Amazon Prime, Netflix, YouTube)
- Food delivery 3% (Just Eat, Deliveroo, Uber Eats, +2)
- AI 20% (ChatGPT, Claude, Gemini)
- Gaming 20% (Xbox, Twitch, Playstation, +2)
- Everything else 1%
- CACAT: kartu Restaurants, Supermarkets dan Everything else menampilkan raw key teks yang belum diterjemahkan di data halaman, mis. "offersCards.restaurantsCard.title-offersCards.restaurantsCard.subtitle-0". Key contoh itu dipertahankan verbatim di build pada kartu Restaurants; key untuk kartu Supermarkets dan Everything else tidak tercatat verbatim di laporan (jangan invent).

### Halaman Cashback — "Cashback in USDC, not points"

- Teks verbatim: "Cashback with LedgerNorth is paid inUSDC, directly to your on-chain balance." [sic — spasi hilang]

### Halaman Cashback — Kalkulator

- Default "$350" spend bulanan menghasilkan "$4" cashback.

### Halaman Cashback — "Start earning in 3 simple steps"

- "01 Download the App — Sign-up using your email and phone number. In less than a minute you're ready to start the identity…" [terpotong di sini — sisanya BELUM TERAMATI]
- "02 Complete your identity verification — Open the app → Card and follow the instructions to upload your documents."
- "03 Activate your virtual LedgerNorth Card — Go to Card → Activate your virtual card → Start earning cashback on your transactions"

### Halaman Cashback — FAQ Cashback (aturan)

- Penarikan butuh €200 everyday spending dalam 30 hari terakhir.
- "If you join LedgerNorth on or after 10 November 2026, the new rules apply from your first card payment."
- "If you joined LedgerNorth before 10 November 2026, they apply from 10 December 2026."
- Kedaluwarsa "67 days from your first card payment" jika tidak pernah mencapai €200, "37 days" jika turun di bawah €200.
- "you've already made 5 cashback withdrawals in the last 30 days"
- Limit:
  - "Everyday (all eligible merchants): 1%, up to €600 per transaction and €3,000 per month"
  - "Rides (Uber, Bolt): 3%, up to €60 per transaction and €600 per month"
  - "Food delivery (Just Eat, Deliveroo, Uber Eats, Glovo, Bolt Food): 3%, up to €60 per transaction and…" [terpotong di sini — sisanya BELUM TERAMATI]
  - "Streaming: 20%, per month up to Netflix €24, YouTube Premium €16, Amazon Prime €5, Disney+ €16"
  - "AI: 20%, per month up to ChatGPT €23, Gemini €23, Claude €22"
  - "Gaming: 20%, per month up to Xbox Game Pass €35, Twitch €35, PlayStation Plus €19, Nintendo €4, Stea…" [terpotong di tampilan yang ditangkap — sisanya BELUM TERAMATI]
- Heading "Unlimited cashback" ini bertentangan dengan cap per transaksi/per bulan dan ambang €200 itu — kedua sisi dicatat, tidak direkonsiliasi.

### Kontradiksi (dicatat kedua sisi, tidak direkonsiliasi)

1. Rate tabungan: hero dan "Why LedgerNorth" bilang "UP TO 8% APY" / "up to 8% AER", tapi jawaban FAQ bilang "You can earn up to 4% APY on USD balances."
2. Cashback: headline "up to 20%" vs testimoni "Cashback is 2% with a cap of $10" dan rincian FAQ 20% hanya di merchant terpilih, 3% di rides/food delivery, 1% di tempat lain.
3. "Trade +18,000 tokens" / "over 18,000 tokens" vs kata-kata FAQ "thousands of assets" / token apa pun di Solana, Base atau Arbitrum.

### 8. KOMPONEN & INTERAKSI

- Carousel headline hero berputar di antara baris cashback/savings/trade (teramati).
- Ponsel hero miring/berputar (teramati di load kedua: ponsel di tengah rotasi/miring dengan layar tidak terbaca).
- Video bermain di seksi produk (teramati).
- Konten fade/slide in saat scroll (teramati).
- Banner cookie: kartu abu gelap membulat di kiri bawah dengan heading "We use cookies" dan teks "We use cookies to improve your browsing experience, analyse site traffic and personalise content. You can accept all cookies or reject non-essential cookies. For more information, please read our Cookie Policy." dan tiga tombol "Accept All", "Reject Non-Essential", "Manage Settings". Banner muncul lagi setelah reload dan masih ada di bawah halaman. TIDAK ADA banner cookie yang terlihat di halaman Cashback.
- FAQ homepage: 17 pertanyaan, jawaban tertutup; efek kliknya BELUM TERAMATI.
- Kalkulator Cashback: default "$350" → "$4"; perilaku saat nilai diubah BELUM TERAMATI.
- Klik "Get the app", "Explore the card", nav "Products" / "Tools" / "About us", "Sign Up", "EN", banner "Learn more about MiCA", "Get your card today", kartu kategori cashback, tombol app store, link footer, dan tombol cookie: efek kliknya BELUM TERAMATI.
- Tidak ada form, keranjang, atau checkout di situs ini.
- Angka yang dipublikasikan: cashback "up to 20%"; tabungan "up to 8% APY" dan "up to 8% AER"; "over 18,000 tokens"; "100,000+" pengguna; rating bintang "4.8"; "2% with a cap of $10" (testimoni).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Carousel headline hero berputar (baris cashback / savings / trade bergantian) | Load — hero | Terverifikasi | tidak tercatat |
| 2 | Ponsel hero miring/berputar | Load — hero | Terverifikasi | tidak tercatat |
| 3 | Video bermain di seksi produk | Load / scroll — seksi video | Terverifikasi | tidak tercatat |
| 4 | Konten fade/slide in saat scroll | Scroll — homepage | Terverifikasi | tidak tercatat |
| 5 | Banner cookie tampil di kiri bawah (homepage) | Load — kiri bawah (homepage) | BELUM TERAMATI | tidak tercatat |
| 6 | Klik "Get the app" | Klik — hero | BELUM TERAMATI | tidak tercatat |
| 7 | Klik "Explore the card" | Klik — hero | BELUM TERAMATI | tidak tercatat |
| 8 | Klik nav "Products" / "Tools" / "About us" | Klik — header | BELUM TERAMATI | 200 ms ease-in-out (rotasi chevron drawer nav, terukur dari inline style) |
| 9 | Klik "Sign Up" | Klik — header | BELUM TERAMATI | tidak tercatat |
| 10 | Klik "EN" (pilihan bahasa) | Klik — header | BELUM TERAMATI | tidak tercatat |
| 11 | Klik banner "Learn more about MiCA" | Klik — banner atas | BELUM TERAMATI | tidak tercatat |
| 12 | Klik "Get your card today" (Cashback) | Klik — halaman Cashback | BELUM TERAMATI | tidak tercatat |
| 13 | Klik kartu kategori cashback | Klik — halaman Cashback | BELUM TERAMATI | tidak tercatat |
| 14 | Kalkulator cashback (ubah nilai spend) | Interaksi — halaman Cashback | BELUM TERAMATI | tidak tercatat |
| 15 | Klik "Download on the App Store" / "Get it on Google Play" | Klik — homepage | BELUM TERAMATI | tidak tercatat |
| 16 | Klik pertanyaan FAQ (17 pertanyaan, jawaban tertutup) | Klik — FAQ homepage | BELUM TERAMATI | tidak tercatat |
| 17 | Klik link footer (Products / Tools / About us / Social Media / legal) | Klik — footer | BELUM TERAMATI | tidak tercatat |
| 18 | Klik tombol cookie "Accept All" / "Reject Non-Essential" / "Manage Settings" | Klik — banner cookie | BELUM TERAMATI | tidak tercatat |
| 19 | Klik nav "Cashback" → halaman Cashback | Klik — header | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 4 Terverifikasi, 15 Belum teramati. Durasi terukur dari inspeksi terminal: baris 8 (200 ms ease-in-out); durasi lain masih "tidak tercatat".

### 9. ALUR (jika ada)

- Tidak ada alur form / keranjang / checkout / pencarian di situs ini.
- Alur "Start earning in 3 simple steps" di halaman Cashback (langkah 01 → 02 → 03) — lihat §7; langkah 01 terpotong.

### 10. RESPONSIF

- Observasi hanya di satu ukuran desktop (viewport 1919 × 998); perilaku tablet/mobile BELUM TERAMATI.

### 11. YANG TIDAK ADA

- Tidak ada harga plan / biaya berlangganan yang dipublikasikan (hanya angka cashback, rate tabungan, dan jumlah token/pengguna).
- Tidak ada form, keranjang, atau checkout.
- Tidak ada banner cookie di halaman Cashback.
- Tidak ada popup selain banner cookie di homepage.

### 12. YANG BELUM PASTI

- Efek klik semua tombol dan link (lihat §8A baris 5–19).
- Body fitur "Why LedgerNorth" terpotong dengan elipsis di laporan ("Earn up to 20% cashback…", dst.) — kelanjutannya BELUM TERAMATI.
- Jawaban FAQ homepage sebagian besar tertutup; hanya jawaban yang terlihat yang dikutip di §7.
- Langkah 01 "Start earning in 3 simple steps" terpotong ("…you're ready to start the identity…").
- Limit "Food delivery" terpotong ("…up to €60 per transaction and…"); limit "Gaming" terpotong ("…Nintendo €4, Stea…").
- Key i18n mentah pada kartu Supermarkets dan Everything else tidak tercatat verbatim di laporan (hanya contoh key kartu Restaurants).
- Perilaku kalkulator Cashback saat nilai diubah.
- Perilaku responsif tablet/mobile.
- Screenshot setelah scroll sangat blur/tidak terbaca di gambar (hanya banner cookie tajam); teks dikutip dari data halaman dan sepenuhnya terbaca di sana.

## Instruksi build

Bangun replika 1:1 dari spesifikasi di atas sebagai satu file HTML mandiri (inline CSS/JS, tanpa aset eksternal, tanpa gambar eksternal). Dua halaman (homepage + Cashback) dalam satu file, ganti view lewat nav "Cashback" (nav lain data-dead). Aturan keras:

- SALIN TEKS VERBATIM — jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil atau tanda baca. Teks yang terpotong di laporan ditulis persis sampai titik terpotong, jangan dilengkapi (body fitur "Why LedgerNorth" berakhir "…", langkah 01 berakhir "…you're ready to start the identity…", limit Food delivery berakhir "…up to €60 per transaction and…", limit Gaming berakhir "…Nintendo €4, Stea…", jawaban FAQ berakhir "…").
- JANGAN PERBAIKI TYPO/EJAAN ASLI ("LedgerNorth offers a very a smooth onboarding flow for me.", "where could expect it to fail in other apps", "When your in the crypto world", "Get setup instantly", "paid inUSDC" dipertahankan). JANGAN UBAH ANGKA, HARGA, TANGGAL. Kontradiksi disimpan kedua sisi: tabungan 8% APY/AER vs FAQ 4% APY USD; cashback 20% vs testimoni 2% cap $10 vs rincian FAQ; 18.000 token vs "thousands of assets"; heading "Unlimited cashback" vs cap + ambang €200.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, badge, atau label yang tidak ada di spesifikasi. Banner cookie HANYA di view homepage, TIDAK ADA di view Cashback. Key i18n mentah kartu Supermarkets dan Everything else TIDAK dicatat verbatim di laporan — jangan invent key-nya; hanya key contoh kartu Restaurants yang dirender verbatim.
- JANGAN UBAH MODEL INTERAKSI: carousel headline hero berputar; ponsel hero miring/berputar; video bermain di seksi produk; konten fade/slide in saat scroll; FAQ jawaban tertutup; kalkulator menampilkan default "$350" → "$4" (perilaku saat nilai diubah BELUM TERAMATI — jangan invent hasil kalkulasi lain); semua tombol/link yang efek kliknya BELUM TERAMATI dibuat data-dead.
- JANGAN UBAH ARSITEKTUR HALAMAN. JANGAN PINDAH ELEMEN.
- Warna dideskripsikan dengan kata-kata saja, tanpa kode hex ("described, no hex published"); jangan mengarang kode hex atau nama font. Teks huruf kapital ditulis langsung kapital (JANGAN andalkan CSS text-transform: uppercase).
- Jangan mengarang durasi animasi — durasi "tidak tercatat", kecuali rotasi chevron drawer nav 200 ms ease-in-out (§8A baris 8, terukur dari inline style).
- Foto hero, foto Cashback, dan gambar kartu adalah gambar asli yang tidak bisa dipakai ulang: ganti dengan panel placeholder deskriptif berwarna (berlabel "[photo]" / "[image]"), dan catat sebagai perbedaan di laporan verifikasi.

## Catatan verifikasi

- §8A spek ↔ prompt: identik byte-per-byte (dicek programatik); durasi terukur dari inspeksi terminal: baris 8 (200 ms ease-in-out); durasi lain masih "tidak tercatat".
- `node --check` JS inline: lolos.
- Nol kode hex, nol rgba/rgb, nol nama font di semua 4 file (hanya font generik sans-serif / serif).
- Verbatim spot-check: LedgerNorth spek 52/52, LedgerNorth build 46/46 (6 jawaban FAQ hanya di spek §7, jawaban tertutup di build).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

## #172 — LedgerNorth (ledgernorth.example)

- **Sumber:** https://ledgernorth.example — dicek terminal 27 Nov 2026, homepage 1.157.030 byte, CSS 1 file, total 22.583 karakter (kecil — sebagian besar gaya ada di JS/styled-components, tidak terunduh sebagai CSS).
- **Font:** Inter, Instrument Serif, nbInternationalProFont (22 @font-face).
- **Warna token:** hex tersering #fff (3×), #000 (3×), #0f0f0f; aksen #00d294, #8d54ff.
- **Elemen utama / inline style:** 8 inline style transition: chevron drawer nav `transform:rotate(0deg); transition:transform 0.2s ease-in-out` (tombol "Expand Products / Tools / About us") dan panah "Learn More" `rotate(-90deg); transition:transform 0.2s ease-in-out`; header `transition:height 0.3s ease, min-height 0.3s ease`. Tidak ada tag <form>. H1 class `styles__Title-sc-9cab3fcd-2 gezBjC`.
- **Durasi & easing:**
  - Default transition: `--default-transition-duration: .15s` = 150 ms.
  - Chevron nav Products/Tools/About us: rotasi **200 ms ease-in-out** (inline style terverifikasi, elemen = tombol expand drawer nav) → §8A baris 8.
  - Header: tinggi 0.3s ease (tidak ada baris header di §8A) → tidak diklaim.
  - @keyframes: TIDAK ADA di CSS yang diunduh.
  - Easing: cubic-bezier(.4,0,.2,1) 2×; ease-out 1×, ease-in-out 1×.
- **Layout & mobile:** breakpoint 768 px; class md: 4× di HTML. Radius var(--radius-lg/xl).
- **Yang BELUM TERAMATI (dari terminal):** durasi carousel headline hero, ponsel hero miring/berputar, video produk, fade/slide-in saat scroll, FAQ accordion, kalkulator cashback, dan durasi §8A lain (animasi utama di JS, tidak ada di CSS yang diunduh).
