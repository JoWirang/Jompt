# Prompt Final Replika 1:1 — Northstack Prime

- **URL:** https://northstackprime.example
- **JENIS SITUS:** Fintech AI / landing page produk (homepage + halaman New Releases)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-22-lapa (laporan-inspeksi-batch-22.md) + replika-web-meetcleo-com-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

# PERAN

Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, dan membangun ulang website agar sama persis 1:1 dengan aslinya.

# TUJUAN

Bangun ulang website Northstack Prime (https://northstackprime.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Bangun HANYA dari spesifikasi di bawah ini. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.

# ATURAN DASAR

1. SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca. Teks yang TERPOTONG di spesifikasi tetap terpotong — jangan dilengkapi. Footnote 1 footer terpotong di "Direct Deposit banking servi…" — tampilkan terpotong seperti itu di footer homepage. Jawaban FAQ ke-4 berbunyi "You need to be at least 18 years old to apply for the Northstack Prime card ." — dengan spasi sebelum titik akhir — salin persis begitu. Emoji di chat ("My finances are hot garbage 🗑️🔥", "You say this every Sunday 🙂") adalah isi chat asli — salin persis.
2. JANGAN PERBAIKI TYPO/EJAAN ASLI.
3. JANGAN UBAH ANGKA, HARGA, TANGGAL. Diskrepansi internal dicatat KEDUA sisinya, jangan "diperbaiki": dialog legal-disclaimers memakai cicilan 63 USD dan total 260 USD (bagian-bagiannya dijumlahkan jadi 259 USD), footnote 1 New Releases memakai cicilan $62.50 dan total "$257.50"; kalimat suku bunga dialog menampilkan "effective as of [today's date]" dan menghilangkan angka bunga Pro/Builder, footnote 5 New Releases memberikan "2.91% interest, 2.95% APY (Pro/Builder tiers), effective as of September 17, 2026". Harga Northstack Prime Plus ($14.99/mo) / Northstack Prime Builder ($29.99/mo) dan angka "11,000 financial institutions" HANYA baris tampilan teks yang penempatannya tidak terverifikasi — JANGAN jadikan harga di seksi manapun; catat di bagian YANG BELUM PASTI.
4. JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau hiasan lain yang tidak ada di spesifikasi. Banner cookie ADA di spesifikasi (sticky di bawah layar, dibiarkan terbuka) — tampilkan persis seperti di spesifikasi. Dialog "Legal disclaimers" ADA di spesifikasi (dibuka dari "See legal disclaimers", ditutup "×") — tampilkan persis seperti di spesifikasi. TIDAK ADA age gate — jangan tambahkan. TIDAK ADA login wall — jangan tambahkan.
5. JANGAN TAMBAH TEKS. Paragraf kolom kiri "Money talks. Northstack Prime talks back." yang tertutup banner cookie TIDAK dikarang. Panel gradasi hijau-mint KOSONG — jangan diisi gambar atau teks. Snippet news yang terpotong dengan "…" tetap terpotong. Baris tampilan teks yang tidak terverifikasi penempatannya (paragraf "Let Northstack Prime's machine learning work its magic...", kutipan Jasmine P., harga Northstack Prime Plus/Builder, "11,000 financial institutions") TIDAK dimasukkan ke seksi manapun.
6. JANGAN UBAH MODEL INTERAKSI. Layar loading menggambar outline pill secara progresif lalu hero muncul. Video yang digerakkan scroll mengubah konten chat saat scroll. Tab Save / Northstack Prime Card* / Debt mengganti panel DAN foto latar saat diklik. Accordion FAQ membuka saat diklik dan menampilkan "×". Video hero New Releases autoplay. Panel video oranye "FALL '26" hanya frame statis — jangan dibuat jalan. Carousel review/news/New Releases punya tombol Previous/Next tapi tidak diklik — jangan buat konten tambahan di baliknya.
7. JANGAN UBAH ARSITEKTUR HALAMAN. Situs ini banyak halaman: homepage + halaman New Releases sebagai view terpisah dalam satu file (navigasi "Learn more" di bawah "FALL '26 NEW RELEASES" berpindah ke view New Releases; header, banner cookie, dan footer identik di kedua view). Jangan jadikan satu halaman panjang; jangan tambah halaman. Kartu "How Northstack Prime Works" / "Building Northstack Prime's Memory" adalah link YouTube di tab baru — bukan halaman situs.
8. JANGAN PINDAH ELEMEN. Teks yang aslinya di sebuah section tetap di section itu, bukan di footer. Banner cookie menutupi ~200 px bawah setiap screenshot — catat itu di laporan beda.
9. JANGAN UBAH BERAT FONT. Kalau aslinya medium, jangan dibuat extra-bold — font yang terlalu berat akan memecah kata dan mengubah layout.
10. JANGAN BEKUKAN ANIMASI TRANSIEN. Animasi yang teramati di §8A harus tetap berjalan di build (outline pill menggambar saat load; chat berubah saat scroll; reveal blur-ke-tajam; video New Releases autoplay; tab dan accordion berfungsi).
11. ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Deskripsikan foto/ilustrasi asli sedetail mungkin; kalau harus memakai pengganti, catat itu sebagai perbedaan di laporan verifikasi.
12. JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
13. JANGAN PERNAH mengarang kode hex warna atau nama font. Warna dan font hanya deskripsi kata-kata; kalau tidak terpublikasi tulis "described, no hex published".
14. Durasi/easing animasi HANYA kalau teramati; kalau tidak, tulis "tidak tercatat" — jangan karang milidetik.
15. Yang BELUM TERAMATI tetap BELUM TERAMATI — jangan diisi dengan tebakan. Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli, JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

# SPESIFIKASI

# Spesifikasi Replika 1:1 — Northstack Prime

- **URL:** https://northstackprime.example
- **JENIS SITUS:** Fintech AI / landing page produk (homepage + halaman New Releases)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×, Asia/Riyadh; observasi di Environment 2 — di Environment 1 situs ini terblokir Cloudflare Turnstile dan tidak teramati sama sekali, lihat §12)
- **Sumber:** laporan inspeksi batch-22-lapa (laporan-inspeksi-batch-22.md, bagian #106 "TERAMATI PENUH (Environment 2)")
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Northstack Prime
- URL: https://northstackprime.example
- Judul tab: "Northstack Prime | The AI financial assistant that makes money better"
- Jenis situs: Fintech AI / landing page produk (homepage + halaman New Releases)
- Tanggal observasi: 26 Nov 2026

## 2. PETA SITUS

- Banyak halaman. Homepage (https://northstackprime.example) + halaman kedua New Releases (https://northstackprime.example).
- Halaman utama yang ditiru dulu: homepage + halaman New Releases.
- Menu header: "Products" (tombol dropdown), "About" (tombol dropdown), "Learn" (link) — isi di balik dropdown "Products" / "About" dan link "Learn" BELUM TERAMATI (tidak dibuka saat observasi).
- Tombol header "Get the app" membuka dialog — dialog itu TIDAK dibuka saat observasi, isinya BELUM TERAMATI.
- Kartu "How Northstack Prime Works" / "Building Northstack Prime's Memory" adalah link yang membuka YouTube di tab baru (bukan halaman situs Northstack Prime).
- Halaman di balik login: tidak ada login wall yang teramati — northstackprime.example menyajikan homepage marketing publik. Tidak ada login yang dicoba.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Hero: langit berawan biru-abu gelap dengan teks putih.
- Seksi "Money talks": latar krem/beige dengan teks cokelat gelap.
- Scene chat: padang hijau terang dan langit biru pucat.
- Frame video: cokelat hangat.
- Panel "FALL '26 NEW RELEASES": cokelat gelap dengan video gradasi oranye/coral.
- Panel gradasi hijau-mint (kosong, tanpa gambar atau teks).
- Footer: cokelat gelap dengan teks krem.
- Aksen peach/oranye di heading halaman kedua.
- Bintang emas/kuning di kartu review.
- Tombol berbentuk pill, kebanyakan cokelat gelap/maroon dengan teks putih atau merah gelap, dengan beberapa pill putih transparan di atas foto.
- Header pill: gelap di atas hero gelap, terang/transparan di atas seksi terang.

## 4. TIPOGRAFI

(described, no font names published)

- Heading sangat besar, tebal dan membulat, putih atau cokelat gelap.
- Teks body lebih kecil, bobot regular, abu-cokelat gelap.
- Logo "Northstack Prime" huruf kecil putih di header.
- Chat di mock-up phone memakai teks kecil dengan emoji (emoji adalah isi chat asli, bukan hiasan).
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Header pill mengambang, sticky — tetap terlihat di atas di setiap screenshot yang di-scroll. Di atas halaman pill-nya gelap (nyaris hitam/cokelat gelap) dengan teks putih: di kiri pill gelap berisi logo huruf kecil "Northstack Prime" putih; di tengah pill gelap transparan berisi "Products" (tombol dropdown), "About" (tombol dropdown) dan "Learn" (link), dalam urutan itu; di kanan tombol pill gelap "Get the app". Tidak ada ikon search, cart, akun, atau bahasa di header. Setelah scroll ke bawah, pill tengah (Products / About / Learn) tidak lagi terlihat di screenshot — hanya pill logo "Northstack Prime" di kiri dan pill "Get the app" di kanan yang tersisa, sekarang di-render sebagai pill terang transparan dengan teks merah-cokelat gelap di atas latar terang (di atas video New Releases yang gelap pill-nya transparan dengan teks merah gelap). Latar pill header menyesuaikan seksi di belakangnya (gelap di atas hero gelap, terang/transparan di atas seksi terang).
- Hero: langit berawan gelap layar penuh dengan teks putih sangat besar di tengah.
- Section demi section dari atas ke bawah: scene chat yang digerakkan scroll (video), "Money talks. Northstack Prime talks back.", "TALK THERAPY FOR YOUR WALLET" (video-player), "Northstack Prime gets to know you (and your money).", "Let Northstack Prime's machine learning conquer your machine spending." + panel "FALL '26 NEW RELEASES", "Smart mind, smart mouth.", tab produk (Save / Northstack Prime Card* / Debt), Reviews, "Finally, a financial assistant without a fleece vest." (Northstack Prime'S FEATURES), "New features just dropped. See the latest.", "Northstack Prime in the news.", FAQs (accordion pill), CTA penutup, footer cokelat gelap.
- Banner cookie (Cookiebot by Usercentrics) ada di kedua load homepage dan di halaman kedua, sticky di bawah layar selama observasi; banner TIDAK ditutup dengan Accept — dibiarkan terbuka persis seperti tampil di setiap screenshot. Banner menutupi ~200 px bawah setiap screenshot, menyembunyikan strip bawah tiap seksi, termasuk bagian footer dan tepi bawah dialog legal-disclaimers.
- Dialog "Legal disclaimers": dibuka dengan mengklik "See legal disclaimers" (hanya observasi) dan ditutup dengan tombol "×" ("Close") bulat di kanan atas panel.
- Tidak ada age gate dan tidak ada popup lain yang muncul.

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://northstackprime.example)
1. Header pill mengambang (logo "Northstack Prime" + "Products" / "About" / "Learn" + "Get the app")
2. Hero layar loading (langit berawan gelap + outline pill putih yang menggambar dirinya sendiri) → hero termuat ("Northstack Prime makes money better" + "Scroll" + panah bawah vertikal bertitik)
3. Scene chat yang digerakkan scroll (video): padang hijau + mock-up smartphone putih besar (chat "Hey you" ...)
4. "Money talks. Northstack Prime talks back." (artikel "Talk about money, not numbers.")
5. "TALK THERAPY FOR YOUR WALLET" (video-player; smartphone putih naik dari bawah layar)
6. "Northstack Prime gets to know you (and your money)." (artikel "Get your money off your mind." + foto + panel gradasi hijau-mint + artikel "More personalized than most people.")
7. "Let Northstack Prime's machine learning conquer your machine spending." (video-player + panel "FALL '26 NEW RELEASES")
8. "Smart mind, smart mouth." (frame video kiri + panel krem kanan)
9. Tab produk ("Save" / "Northstack Prime Card*" / "Debt")
10. Reviews ("The internet has spoken (and it likes Northstack Prime).")
11. "Finally, a financial assistant without a fleece vest." ("Northstack Prime'S FEATURES" + 3 kartu)
12. "New features just dropped. See the latest." (2 kartu video — link YouTube)
13. "Northstack Prime in the news." (strip 9 kartu artikel)
14. "FAQs" (panel membulat abu terang; 4 accordion pill)
15. CTA penutup ("Get Northstack Prime for free now." + "App Store" / "Google Play" / "QR Code")
16. Footer cokelat gelap ("United States" + "Northstack Prime makes money better." + 3 kolom + kontak + "© Northstack Prime AI Ltd. 2026. All Rights Reserved." + footnote 1 dan 2)
17. Banner cookie (Cookiebot by Usercentrics) sticky di bawah layar — dibiarkan terbuka
18. Dialog "Legal disclaimers" (dibuka dari "See legal disclaimers", ditutup dengan "×")

### Halaman kedua — New Releases (https://northstackprime.example)
1. Header (identik dengan homepage)
2. Hero ("Your money deserves" / "a stacked lineup." + "Meet Northstack Prime's 2026 fall drop." + "Scroll to see what's new")
3. Area video-player membulat cokelat gelap (autoplay; pill transparan "Oh hey, it's you") + "See legal disclaimers" + "Get Northstack Prime"
4. Strip carousel (tombol pill berulang "View Save³ with Northstack Prime." / "View Meet Northstack Prime Pay Later.¹" / "View Invest² with Northstack Prime.")
5. "Meet Northstack Prime Pay Later.¹" (panel gradasi hijau gelap/zaitun + mock-up phone putih)
6. "Split up with credit cards." (heading lengkap + teks + "Explore Pay Later")
7. "Start investing, without spending hours learning how." ("Explore Invest")
8. "Think less, save more. Meet Northstack Prime Savings." ("Explore Savings" + "See legal disclaimers")
9. Seksi blog ("New ways to spend, save, and invest with Northstack Prime." + "Go under the hood." + 8 kartu artikel)
10. Baris penutup ("Download Northstack Prime and explore all-new features." + "Get Northstack Prime")
11. Footnote bernomor 1–5
12. Footer (identik dengan homepage)
13. Banner cookie (identik dengan homepage — dibiarkan terbuka)

## 7. PER SECTION

### 7.1 Header
- Header pill mengambang, sticky — tetap terlihat di atas di setiap screenshot yang di-scroll.
- Di atas halaman pill-nya gelap (nyaris hitam/cokelat gelap) dengan teks putih: di kiri pill gelap berisi logo huruf kecil "Northstack Prime" putih; di tengah pill gelap transparan berisi "Products" (tombol dropdown), "About" (tombol dropdown) dan "Learn" (link), dalam urutan itu; di kanan tombol pill gelap "Get the app" (membuka dialog — tidak dibuka).
- Tidak ada ikon search, cart, akun, atau bahasa di header.
- Setelah scroll ke bawah, pill tengah (Products / About / Learn) tidak lagi terlihat di screenshot — hanya pill logo "Northstack Prime" di kiri dan pill "Get the app" di kanan yang tersisa, sekarang di-render sebagai pill terang transparan dengan teks merah-cokelat gelap di atas latar terang (di atas video New Releases yang gelap pill-nya transparan dengan teks merah gelap).
- Latar pill header menyesuaikan seksi di belakangnya (gelap di atas hero gelap, terang/transparan di atas seksi terang).
- Dropdown "Products" / "About" tidak dibuka — isinya BELUM TERAMATI.

### 7.2 Hero
- Pada load pertama halaman menampilkan layar loading: langit berawan biru-abu gelap memenuhi seluruh layar dengan outline pill putih besar yang menggambar dirinya sendiri di tengah (di satu screenshot outline hampir lengkap dengan celah kecil di atas; setelah reload hanya ditampilkan sebagian tergambar — sisi kanan dan bawah — jadi outline menggambar secara progresif saat load).
- Hero yang sudah termuat adalah langit berawan gelap yang sama (awan abu-biru murung, lebih gelap di atas) dengan teks putih sangat besar, di tengah: "Northstack Prime makes money better".
- Di tengah bawah, teks putih kecil "Scroll" dengan panah bawah vertikal bertitik di bawahnya.
- Tidak ada sub-teks, tidak ada tombol, dan tidak ada foto orang di hero itu sendiri.
- Warna dominan adalah abu-biru gelap (langit) dan putih (teks).

### 7.3 Scene chat yang digerakkan scroll (video)
- Lanskap padang hijau cerah — rumput hijau, pohon tersebar, langit biru pucat, tiga orang kecil berjalan di kejauhan — dengan mock-up smartphone putih besar di tengah.
- Layar phone (status bar "9:41") menampilkan chat: "Hey you" / "My finances are hot garbage 🗑️🔥" / "You say this every Sunday 🙂" / "It's time to fix this financial broken record." / "I'll create a plan."
- Di bawah chat, baris input "Ask me anything..." dan bar navigasi bawah dengan empat ikon: "Spend" (panah kanan atas), "Ask Northstack Prime" (logo "C" melingkar), "Save" (panah bawah), "Request" (simbol "$").
- Konten chat di phone berubah saat scroll (lihat §8).

### 7.4 "Money talks. Northstack Prime talks back."
- Latar krem/beige, heading cokelat gelap besar di kiri: "Money talks. Northstack Prime talks back."
- Di bawahnya, artikel: heading "Talk about money, not numbers." dan teks "Northstack Prime speaks your language. The one with emojis, sarcasm, and honesty. No jargon, no judgement, just a financial assistant who actually gets you."
- Link "Get Northstack Prime" ada di seksi ini.
- CATATAN: paragraf kolom kiri di bawah heading sebagian tertutup banner cookie di screenshot; teks artikel di atas berasal dari struktur halaman untuk seksi ini — paragraf yang tertutup itu TIDAK dikarang.

### 7.5 "TALK THERAPY FOR YOUR WALLET"
- Area video-player. Smartphone putih naik dari bawah layar saat scroll, layarnya menampilkan chat yang berubah dengan posisi scroll: "I see you're spending" / "Unfortunately, your bank balance is falling." / bubble "Debt can't be my destiny..." / "It won't be...but we need to Saturn-return at least $20 per month to savings." / bubble "Phew" / input "Ask me anything..." / nav bawah "Spend / Ask Northstack Prime / Save / Request".
- Di satu tampilan layar phone berupa gradasi peach/krem kosong tanpa chat terlihat (frame video di antara status chat).
- Video player punya kontrol: "Play video", slider "Seek video" dan "Unmute video" (tidak dipakai).

### 7.6 "Northstack Prime gets to know you (and your money)."
- Heading: "Northstack Prime gets to know you (and your money)."
- Artikel "Get your money off your mind." dengan teks (terverifikasi lengkap): "Northstack Prime tracks your spending, helps you set and meet goals, and adjusts as life moves. No more anxiety or mental math."
- Gambar pendamping: foto dua wanita muda tersenyum di luar ruangan dengan latar langit biru (satu menggendong yang lain); panel gradasi hijau-mint polos (tidak ada gambar atau teks di dalamnya — lihat §12); dan foto bagian atas kepala orang berambut keriting dengan latar langit biru.
- Lalu artikel kedua di dalam area video-player: "More personalized than most people." dengan teks (terverifikasi lengkap): "Northstack Prime's always learning about you and building connection, so money conversations feel more personal (with real personality)."

### 7.7 "Let Northstack Prime's machine learning conquer your machine spending." + "FALL '26 NEW RELEASES"
- Heading: "Let Northstack Prime's machine learning conquer your machine spending."
- Lalu area video-player, lalu panel "FALL '26 NEW RELEASES": panel membulat cokelat gelap dengan label "FALL '26 NEW RELEASES" dan heading "Meet Northstack Prime's newest (and biggest) product drop." dengan tombol "Learn more" dan "See legal disclaimers".
- Di bawahnya panel video gradasi oranye/coral dengan pola tanda plus kecil, dua kartu transparan bertuliskan "5% · $250" dan "3% · $175", dan teks putih sangat besar huruf kecil "every payday".
- Panel oranye menampilkan frame statis di screenshot dan tidak terlihat jalan.

### 7.8 "Smart mind, smart mouth."
- Frame video di kiri (smartphone terbaring miring di latar gradasi cokelat hangat, dengan kartu putih kecil di atasnya) dan panel krem di kanan dengan heading "Smart mind, smart mouth." dan paragraf (terverifikasi lengkap dari screenshot): "Northstack Prime's intelligent enough to optimize every dollar, and sharp enough to destroy your bad spending habits." plus tombol pill "Get Northstack Prime".

### 7.9 Tab produk
- Tiga tab berderet, "Save" (terpilih default, pill gelap), "Northstack Prime Card*" dan "Debt" (pill terang). Mengklik tab mengganti konten panel DAN foto latar.
- Panel Save: label "SAVE", heading "Say yes to saving more.", teks "Commit to a savings¹ goal, and Northstack Prime does the rest. Save automatically, earn high interest, and hit your target on your timeline.", link "Learn more"; foto latar adalah hutan dan danau dengan pepohonan hijau.
- Panel Northstack Prime Card*: label "Northstack Prime CARD*", heading "Give yourself more credit.", teks "Start building credit habits." lalu nomor langkah "2" dengan teks "Add a security deposit to set your limit and manage your balance with confidence.", link "Learn More"; foto latar adalah close-up mata dan dahi wanita muda dengan latar langit biru pucat.
- Panel Debt: label "DEBT", heading "End the debt spiral.", teks "Debt's going D-O-W-N. Track everything you owe, get a personalized plan, and take back control.", link "Learn More"; foto latar adalah dua pria muda dengan latar langit biru pucat (satu berambut keriting gelap profil, satu berambut pirang pendek).
- CATATAN: superscript "¹" setelah "savings" dan asterisk setelah "Northstack Prime Card" merujuk ke footnote footer/legal.

### 7.10 Reviews
- Heading: "The internet has spoken (and it likes Northstack Prime)." dengan tombol "Go to previous slide" / "Go to next slide" (tidak diklik).
- Lima kartu review, masing-masing dengan lima bintang emas/kuning, kutipan, nama, dan toko ("App Store" atau "Play Store"), verbatim:
  1. "I absolutely love this app! Northstack Prime is definitely on my level when it comes to budgeting. She speaks my language too which makes me feel like I personally know her! 5 stars!!!" — "Ashley Smith" / "App Store"
  2. "this app is everything! entertaining and educational! I love the roasts! they let you know exactly where you're messing up! keep up the great work Northstack Prime!" — "C Whitworth" / "App Store"
  3. "Definitely a fun way to keep track of your finances. Northstack Prime is funny, but informative! Really enjoying it and the credit building function is really nice!" — "Cody Mobley" / "Play Store"
  4. "I love Northstack Prime, she's been a big help in keeping me on track. Every morning I open her and get a rundown of my money, the good and the bad. She's like having a financial friend who gets me." — "Kimberly Kunkenmueller" / "App Store"
  5. "Northstack Prime has helped me save money in such a great way. She's like a personal assistant that helps me pay bills and also reminds me of my spending. Love the roasts and the budgeting too." — "Kekola" / "App Store"
- Kartu-kartu adalah strip yang di-scroll horizontal; foto review adalah headshot melingkar kecil.

### 7.11 "Finally, a financial assistant without a fleece vest." — "Northstack Prime'S FEATURES"
- Heading: "Finally, a financial assistant without a fleece vest."
- Lalu seksi berlabel "Northstack Prime'S FEATURES": baris "24/7, 365. Talk to Northstack Prime anytime. She'll never leave you hanging, on hold, or on read. No bank-speak." dan tiga kartu:
  - "Unlike your bank, Northstack Prime has a good personality. Talk to her like a human."
  - "Real feedback. Northstack Prime gives you the smart, brutally honest spending advice you need to hear."
  - "Money on airplane mode. Set, forget, and get to your goals."

### 7.12 "New features just dropped. See the latest."
- Dua kartu video berdampingan.
- Kiri: foto wanita berambut cokelat panjang dengan blazer merah/burgundy duduk di sofa kulit cokelat dengan laptop, lampu oranye dan tanaman di belakangnya; caption "How Northstack Prime Works" / "Inside Northstack Prime's personalized AI."
- Kanan: foto pria di meja kayu dengan laptop dan mug ungu, tanaman di belakangnya; caption "Building Northstack Prime's Memory" / "The tech behind AI memory."
- Kedua kartu adalah link yang membuka YouTube di tab baru (terverifikasi untuk yang pertama: membuka https://northstackprime.example judul "From Code to Conversation – Inside Northstack Prime's Personalized AI - YouTube", durasi "3:47", dan video mulai jalan otomatis di "0:01 / 3:47" dengan frame menampilkan wanita yang sama di sofa dan teks putih besar "From code to conversation". Tab YouTube itu segera ditutup tanpa ditonton; tidak dihitung sebagai halaman kedua situs.)

### 7.13 "Northstack Prime in the news."
- Strip horizontal 9 kartu artikel (tombol Previous/Next, tidak diklik), masing-masing dengan nama publikasi, tanggal, dan judul (beberapa dengan snippet pendek, terpotong dengan "…" di tampilan):
  1. "The Guardian" / "Jan 20, 2026" / "How Smart Finance Could Help Close The Wealth Gap" / snippet "The wealth gap is one of the defining stories of our time. In the United States, the top 10% of hous..."
  2. "Forbes" / "Jan 13, 2026" / "Women are saving far less than men — and feeling the stress, report finds" / snippet "Women are Saving Far Less ..."
  3. "The Times" / "Dec 11, 2025" / "‘It’s risky to be in the UK’ – Northstack Prime founder on unicorn status and City regulation" / snippet "Barney Hussey-Yeo owes a lot to the advice that helped him create a firm that just this year sealed..."
  4. "The Times" / "Dec 10, 2025" / "My $1bn fintech wants to float — but London’s out of the question" / snippet "The London Stock Exchange is not fit for purpose, with stifling listings and tax rules, says Barney..."
  5. "TechCrunch" / "Dec 9, 2025" / "Northstack Prime Becomes the First AI Money Coach That Speaks, Thinks and Remembers" / snippet "Northstack Prime, the world’s first AI financial assistant, today launched its most advanced product yet: Northstack Prime 3.0."
  6. "Fast Company" / "Sep 30, 2025" / "The Psychology Of Better Choices: How Startups Are Rewiring Our Habits"
  7. "The Independent" / "Sep 21, 2025" / "UK Consumers Say They Are Confident With Money, Yet Hidden Anxiety and Gender Divides Tell a Different Story" / snippet "Young Britons say they feel confident managing their money, yet financial stress runs deep. A new st..."
  8. "Finextra" / "Jul 29, 2025" / "AI Steps In as Young Savers Struggle to Get Ahead" (teks snippet kartu mengulang judul yang sama)
  9. "Finextra" / "May 2, 2025" / "Northstack Prime AI: AI-Powered Financial Guidance Addressing the Young Adult Savings Gap"

### 7.14 "FAQs"
- Panel membulat abu terang besar. Empat pertanyaan, masing-masing tombol accordion berbentuk pill. Yang pertama diperluas default; tiga lainnya diklik hingga terbuka (hanya observasi, untuk membaca jawabannya) dan keempatnya tetap diperluas:
  1. "What banks does Northstack Prime support?" [diperluas] — jawaban: "To keep your bank info safe, your accounts are linked through Plaid, an API provider." / "You can check if Plaid supports your bank by following this link:" / "Select Launch Demo" / "Select Continue" / "Search for your bank name" / "If you don't see your bank here, it can't be connected just yet."
  2. "Do you store any of my bank details?" [diperluas] — "No, your bank details are never stored." / "To keep your info safe, your accounts are handled by Plaid, a trusted API provider that complies with PCI DSS requirements." ("PCI DSS" adalah link)
  3. "How do I contact customer support?" [diperluas] — "The fastest way to get help is by asking Northstack Prime." / "Go to Ask Northstack Prime and type out your issue, or just ask for help. You'll be directed to the right place based on your specific problem. If your problem can't be solved in Ask Northstack Prime, you'll be given a link to the customer support team." / "Alternatively, you can send the team an email (hello@northstackprime.example) or open a live chat within the app. You should receive a reply within a few hours."
  4. "Who is eligible for a Northstack Prime Card?" [diperluas] — "What age do I need to be to apply for the Northstack Prime Card?" / "You need to be at least 18 years old to apply for the Northstack Prime card ." (di-render dengan spasi sebelum titik akhir) / "Do I need to be a US citizen (or resident of a particular state)?" / "While you don't need to be a US citizen to apply for the Northstack Prime Card, you need a valid SSN, birthdate, and address in order to be approved."
- Tiap pertanyaan yang diperluas menampilkan tombol tutup "×" kecil.

### 7.15 CTA penutup
- Heading: "Get Northstack Prime for free now." dengan link "App Store" dan "Google Play" dan gambar "QR Code" (kode QR untuk aplikasi; tidak di-scan).
- Tombol "Get Northstack Prime" muncul di beberapa seksi (tidak diklik).

### 7.16 Footer
- Latar cokelat gelap, teks krem.
- Tombol pemilih negara "United States" (dropdown tertutup, tidak dibuka).
- Baris "Northstack Prime makes money better."
- Tiga kolom:
  - "Work At Northstack Prime" — "Company", "Careers"
  - "Information" — "FAQs", "Policies", "Terms & Conditions"
  - "Address" — "Northstack Prime AI" / "300 Delaware Ave," / "Suite 210" / "Wilmington DE," / "19801"
  - "Contact" — "hello@northstackprime.example", "hello@northstackprime.example"
- Baris copyright, verbatim: "© Northstack Prime AI Ltd. 2026. All Rights Reserved."
- Lima link lain tanpa label teks (link sosial hanya-ikon — tujuannya tidak diidentifikasi).
- Dua footnote:
  - "1." — "Northstack Prime is a financial technology company and is not an FDIC-insured bank. Direct Deposit banking servi…" (terpotong di tampilan — kalimat lengkap tidak terlihat di footer; kalimat setara di halaman kedua berbunyi "Northstack Prime is a financial technology company and is not an FDIC-insured bank. Banking services provided by Thread Bank, Member FDIC.")
  - "*Northstack Prime Card issued by WebBank, Member FDIC. Subject to approval. $1 minimum deposit required."
  - "2." — "Credit outcomes vary based on individual behavior and credit profile."

### 7.17 Banner cookie (Cookiebot by Usercentrics)
- Ada di kedua load homepage dan di halaman kedua, sticky di bawah layar selama observasi.
- Verbatim: heading "This website uses cookies" — "We use cookies to personalise content and ads, to provide social media features and to analyse our traffic. We also share information about your use of our site with our social media, advertising and analytics partners who may combine it with other information that you've provided to them or that they've collected from your use of their services."
- Tombol: gelap "OK", putih "Do not sell or share my personal information", dan link "Show details" dengan panah.
- Di kiri: kotak gelap dengan logo "Northstack Prime" putih dan "Cookiebot by Usercentrics" di bawahnya.
- Banner TIDAK ditutup dengan Accept — dibiarkan terbuka persis seperti tampil di setiap screenshot.
- Banner menutupi ~200 px bawah setiap screenshot, menyembunyikan strip bawah tiap seksi, termasuk bagian footer dan tepi bawah dialog legal-disclaimers.

### 7.18 Dialog "Legal disclaimers"
- Dibuka dengan mengklik "See legal disclaimers" (hanya observasi) dan ditutup dengan tombol "×" ("Close") bulat di kanan atas panel.
- Panel membulat cokelat gelap tinggi berjudul "Legal disclaimers" dengan lima paragraf, verbatim:
  1. "Northstack Prime Pay Later Virtual Cards are issued by WebBank pursuant to a license VISA U.S.A. Inc. See User Agreement for details. Northstack Prime provides access to financing in the form of installment loans. Northstack Prime is not a bank."
  2. "Northstack Prime Pay Later loans are originated by WebBank and subject to credit approval. For example, for a 250 USD Pay Later Loan, you would make one 70 USD payment due at purchase, which includes the 7.5 USD Finance Charge (Transaction Fee). Assuming the second installment payment of 63 USD is due 18 days after purchase, you would make that payment, followed by two additional payments of 63 USD due every two weeks. The Total of Payments would be 260 USD at an Annual Percentage Rate (APR) of 47.0%. Actual terms, fees, and payment dates are provided after final loan amount determination. Late fees may apply. For covered borrowers under the Military Lending Act, no Finance Charge (Transaction Fee) or late fee applies. Certain merchant, product, goods, and service restrictions apply. See the Northstack Prime Pay Later Loan Agreement and FAQs for complete terms and details."
  3. "Northstack Prime is a financial technology company and is not an FDIC-insured bank. Banking services provided by Thread Bank, Member FDIC."
  4. "The interest rate on your account is 2.64% with an Annual Percentage Yield (APY) of 2.67% (Free tier) / 2.74% interest, 2.78% APY (Plus tier) / 2.95% APY (Pro/Builder tiers), effective as of [today's date]. Rate is variable, based on your subscription tier, and is subject to change after account opening. Minimum deposit of $1.00 is required to open your account. Fees may reduce earnings."
  5. "Northstack Prime is paid by Atomic Invest for referrals, which creates a conflict of interest. Content provided for informational purposes only and not intended as investment advice. All investments involve risk, including possible loss of principal. Investment services provided by Atomic Invest, an SEC-registered investment adviser. Brokerage services provided by Atomic Brokerage, member FINRA/SIPC. More info: www.atomicinvest.com."
- CATATAN DISKREPANSI (lihat §12): contoh Pay Later di dialog ini memakai cicilan 63 USD dan total 260 USD (yang bagian-bagiannya dijumlahkan jadi 259 USD), sementara footnote 1 halaman New Releases memakai cicilan $62.50 dan total "$257.50"; kalimat suku bunga dialog secara harfiah menampilkan "effective as of [today's date]" dan menghilangkan angka bunga Pro/Builder ("2.95% APY (Pro/Builder tiers)"), sementara footnote 5 New Releases memberikan "2.91% interest, 2.95% APY (Pro/Builder tiers), effective as of September 17, 2026". Kedua sisi dicatat apa adanya, tidak dikoreksi.

### 7.19 Halaman kedua — New Releases (https://northstackprime.example)
- Dicapai dengan mengklik "Learn more" di bawah "FALL '26 NEW RELEASES" di homepage. Judul tab "New releases and features | Northstack Prime". Header, banner cookie, dan footer identik dengan homepage.
- Hero: heading cokelat gelap sangat besar "Your money deserves" dengan baris kedua "a stacked lineup." berwarna peach/oranye; sub-teks "Meet Northstack Prime's 2026 fall drop."; tombol pill "Scroll to see what's new" dengan panah bawah bertitik.
- Di bawah, area video-player membulat cokelat gelap yang BENAR-BENAR autoplay: video menampilkan pill transparan di tengah bertuliskan "Oh hey, it's you" dengan teks putih besar, dan kontrolnya berubah dari "Play video" menjadi "Pause video" dengan slider "Seek video" yang maju (3, lalu 14.8) saat video jalan; tombol "Unmute video" juga ada.
- Tombol "See legal disclaimers" dan tombol "Get Northstack Prime" ada di bawah video.
- Lalu strip carousel dengan tombol "Go to previous slide" / "Go to next slide" dan tiga tombol pill berulang — "View Save³ with Northstack Prime.", "View Meet Northstack Prime Pay Later.¹", "View Invest² with Northstack Prime." — masing-masing diulang 10 kali di struktur halaman (rendering infinite-loop carousel).
- Seksi produk:
  - "Meet Northstack Prime Pay Later.¹" — "Buy now and pay when you're paid." — "Learn more" — "Get Northstack Prime". Panel Pay Later adalah area gradasi hijau gelap/zaitun besar dengan mock-up phone putih di atas (menampilkan nav bawah "Spend / Plan / Ask Northstack Prime / Save / Request" dan baris pill "FAQs") dan heading "Meet Northstack Prime Pay Later.¹" dengan "Buy now and pay when you're paid." dan tombol pill transparan "Learn more" dan "Get Northstack Prime".
  - Heading berikutnya (terlihat blur di tengah reveal saat di-scroll ke tampilan): "Split up with credit cards." dengan heading lengkap "Split up with credit cards. Split up payments with Northstack Prime Pay Later." dan teks "Buy what you need now, and sync payments to your payday." — link "Explore Pay Later".
  - Berikutnya: "Start investing, without spending hours learning how." — "Get an expert-built portfolio designed around your preferences, managed automatically." — link "Explore Invest".
  - Berikutnya: "Think less, save more. Meet Northstack Prime Savings." — "Your money deserves a better way to save." — link "Explore Savings" (dengan tombol kedua "See legal disclaimers").
- Seksi blog: "New ways to spend, save, and invest with Northstack Prime." — link "Read the blog"; "Go under the hood." dengan tombol "Previous" / "Next" dan 8 kartu artikel, judul verbatim:
  1. "NEW WAYS TO SPEND, SAVE, AND INVEST WITH Northstack Prime" — "Now you can pay later, save, and invest with Northstack Prime. All with your AI financial assistant by your side to help you make sense of your money."
  2. "WHY WE BUILT PAY LATER WITH PAY SCHEDULES IN MIND" — "The standard pay-in-four schedule can put repayments on the wrong side of payday, so we designed Northstack Prime's version to consider when users get paid."
  3. "HOW WE REBUILT RECURRING BILL DETECTION AT Northstack Prime" — "Rebuilding detection around merchant and amount nearly tripled the share of users for whom we catch every single bill."
  4. "THE DIFFERENCE BETWEEN GIVING FINANCIAL ADVICE AND CHANGING FINANCIAL BEHAVIOR" — "Northstack Prime's in-house financial expert, Robinson Torres, explains why good advice alone rarely changes behavior and how to make better money habits stick."
  5. "HOW WE TAUGHT Northstack Prime TO TALK BACK" — "When extending Northstack Prime's chat engine to real-time voice, we needed to keep Northstack Prime's personality and tone while maintaining high accuracy and low latency."
  6. "FINE-TUNING A SMALLER MODEL FOR QUICK REPLIES" — "Northstack Prime's quick replies only help if they arrive before users start typing, so we fine-tuned a specialized small model to reduce latency."
  7. "INTRODUCING Northstack Prime'S CUSTOM ROUTER, TRAINED ON OUR OWN DATA" — "It's part of a larger system that keeps message classification accurate as user behavior shifts and new agents come online."
  8. "INSIDE Northstack Prime'S MULTI-AGENT ARCHITECTURE" — "Specialization lets us match the right agent to each task."
- Baris penutup: "Download Northstack Prime and explore all-new features." dengan tombol "Get Northstack Prime" (tidak diklik).
- Footnote bernomor 1–5 di bawah, verbatim:
  1. "Northstack Prime Pay Later loans are originated by WebBank and subject to credit approval. For example, for a $250.00 Pay Later Loan, the Amount Financed would be $250.00. You would make one $70.00 payment due at purchase, which includes the $7.50 Finance Charge (Transaction Fee). The second installment payment of $62.50 is due on your next pay date that is at least 18 days following the purchase date, followed by two payments of $62.50 due every two weeks on your corresponding pay dates. The Total of Payments would be $257.50 at an Annual Percentage Rate (APR) of 47.0%. Actual terms, fees, and payment dates are provided after final loan amount determination. Late fees may apply. For covered borrowers under the Military Lending Act, no Finance Charge (Transaction Fee) or late fee applies. Certain merchant, product, goods, and service restrictions apply. See the Northstack Prime Pay Later Loan Agreement and FAQs for complete terms and details."
  2. "Northstack Prime has engaged Atomic Invest LLC ("Atomic"), an SEC-registered investment adviser, to bring you the opportunity to open an investment advisory account with Atomic. Companies which are engaged by Atomic receive compensation of 0% to 1.15% of assets under management annualized, payable monthly, for each referred client who opens an Atomic account and may receive a percentage of margin and free cash interest earned by clients, which creates a conflict of interest. See the Atomic Invest Promoter Disclosure Statement. Images are for illustrative purposes only. Does not represent actual client performance or predict future results."
  3. "Brokerage services for Atomic are provided by Atomic Brokerage LLC, a registered broker-dealer and member of FINRA and SIPC, and an affiliate of Atomic, which creates a conflict of interest. For more details about Atomic, please see the Form CRS, Form ADV Part 2A, and Privacy Policy. For more details about Atomic Brokerage, please see the Form CRS, General Disclosures, and fee schedule. You can check the background of Atomic Brokerage on FINRA's BrokerCheck. Neither Atomic Invest nor Atomic Brokerage, nor any of their affiliates is a bank. Investments in securities: Not FDIC Insured, Not Bank Guaranteed, May Lose Value. Investing involves risk, including the possible loss of principal. Before investing, consider your investment objectives and the fees and expenses charged. Advisory services through Atomic are not to be construed as tax advice or financial planning and do not take into consideration investments that clients may hold outside of Atomic."
  4. "Northstack Prime is a financial technology company and is not an FDIC-insured bank. Banking services provided by Thread Bank, Member FDIC."
  5. "The interest rate on your account is 2.64% with an Annual Percentage Yield (APY) of 2.67% (Free tier) / 2.74% interest, 2.78% APY (Plus tier) / 2.91% interest, 2.95% APY (Pro/Builder tiers), effective as of September 17, 2026. Rate is variable, based on your subscription tier, and is subject to change after account opening. Minimum deposit of $1.00 is required to open your account. Fees may reduce earnings. Images are for illustrative purposes only. Does not represent actual client performance or predict future results."

## 8. KOMPONEN & INTERAKSI

- Animasi loading: outline pill putih di tengah langit hero gelap menggambar dirinya sendiri secara progresif saat load — teramati.
- Video yang digerakkan scroll: konten chat mock-up phone berubah saat scroll — chat padang, phone "TALK THERAPY FOR YOUR WALLET" (yang naik dari bawah layar dan bubble-nya berubah), dan foto panel tab berganti saat tab diklik — teramati.
- Reveal blur-ke-tajam: heading "Split up with credit cards." di halaman New Releases terlihat blur saat di-scroll ke tampilan dan menajam saat menetap — teramati.
- Video autoplay: video hero New Releases jalan sendiri (kontrolnya berubah menjadi "Pause video" dan slider seek maju dari 3 ke 14.8). Video YouTube "How Northstack Prime Works" juga mulai jalan otomatis (0:01 / 3:47) saat tab barunya dibuka — teramati.
- Komponen tab: tab Save / Northstack Prime Card* / Debt mengganti heading panel, teks, dan foto latar saat diklik (terverifikasi dengan mengklik masing-masing) — teramati.
- Accordion FAQ: mengklik pill pertanyaan memperluasnya dan menampilkan tombol tutup "×" kecil (terverifikasi untuk ketiga pertanyaan yang tertutup) — teramati.
- Header: pill nav tengah menghilang dari tampilan setelah scroll ke bawah dan pill yang tersisa berubah terang/transparan di atas seksi terang — teramati.
- Carousel review dan news: tombol Previous/Next ada tapi tidak diklik — BELUM TERAMATI.
- Strip carousel halaman New Releases: tombol "Go to previous slide" / "Go to next slide" tidak diklik — BELUM TERAMATI.
- Panel video oranye "FALL '26": hanya frame statis ("5% · $250" / "3% · $175" / "every payday") dan tidak terlihat jalan — BELUM TERAMATI apakah video itu jalan.
- Banner cookie: statis di bawah layar; tombol "OK" / "Do not sell or share my personal information" / "Show details" tidak diklik — BELUM TERAMATI.
- Tombol header "Get the app" (membuka dialog) tidak dibuka — BELUM TERAMATI.
- Dropdown "Products" / "About" tidak dibuka — BELUM TERAMATI.
- Link yang tujuannya belum teramati (tidak dibuka/diklik): "Products", "About", "Learn", "Get the app", "Get Northstack Prime" (semua seksi), "Learn more" (tab produk, panel Pay Later), "Learn More" (tab Northstack Prime Card*, tab Debt), "Explore Pay Later", "Explore Invest", "Explore Savings", "Read the blog", "App Store", "Google Play", "QR Code", semua link footer ("Company", "Careers", "FAQs", "Policies", "Terms & Conditions"), 5 link sosial hanya-ikon footer, "United States" (pemilih negara footer), "See legal disclaimers" (dibuka hanya untuk membaca — dialognya didokumentasikan di §7.18).
- Tidak ada age gate.
- Tidak ada form yang diisi.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Outline pill putih menggambar dirinya sendiri secara progresif di tengah langit hero gelap (layar loading) | Load — hero homepage | Terverifikasi | tidak tercatat |
| 2 | Video yang digerakkan scroll: konten chat mock-up phone berubah saat scroll (chat padang; phone "TALK THERAPY FOR YOUR WALLET" naik dari bawah layar dan bubble-nya berubah: "I see you're spending" → "Unfortunately, your bank balance is falling." → "Debt can't be my destiny..." → "It won't be...but we need to Saturn-return at least $20 per month to savings." → "Phew") | Scroll — scene chat + "TALK THERAPY FOR YOUR WALLET" | Terverifikasi | tidak tercatat |
| 3 | Reveal blur-ke-tajam: heading "Split up with credit cards." terlihat blur saat di-scroll ke tampilan dan menajam saat menetap | Scroll — halaman New Releases | Terverifikasi | tidak tercatat |
| 4 | Video hero New Releases autoplay (kontrol berubah "Play video" → "Pause video", slider "Seek video" maju 3 → 14.8) | Load — halaman New Releases | Terverifikasi | tidak tercatat |
| 5 | Tab Save / Northstack Prime Card* / Debt mengganti heading panel, teks, dan foto latar | Klik — tab produk homepage | Terverifikasi | tidak tercatat |
| 6 | Accordion FAQ: klik pill pertanyaan memperluasnya dan menampilkan tombol tutup "×" kecil | Klik — seksi "FAQs" | Terverifikasi | tidak tercatat |
| 7 | Header: pill nav tengah (Products / About / Learn) menghilang setelah scroll ke bawah; pill yang tersisa berubah terang/transparan di atas seksi terang | Scroll — header | Terverifikasi | tidak tercatat |
| 8 | Video YouTube "How Northstack Prime Works" autoplay di tab baru (0:01 / 3:47) | Klik kartu "How Northstack Prime Works" (link YouTube) | Terverifikasi | tidak tercatat |
| 9 | Carousel review (tombol "Go to previous slide" / "Go to next slide") | Klik — seksi Reviews | BELUM TERAMATI | tidak tercatat |
| 10 | Carousel news "Northstack Prime in the news." (tombol Previous/Next) | Klik — seksi news | BELUM TERAMATI | tidak tercatat |
| 11 | Strip carousel halaman New Releases (tombol "Go to previous slide" / "Go to next slide") | Klik — halaman New Releases | BELUM TERAMATI | tidak tercatat |
| 12 | Panel video oranye "FALL '26" ("5% · $250" / "3% · $175" / "every payday") — hanya frame statis di screenshot | Load/scroll — panel "FALL '26 NEW RELEASES" | BELUM TERAMATI | tidak tercatat |
| 13 | Banner cookie (tombol "OK" / "Do not sell or share my personal information" / "Show details") | Klik — banner cookie | BELUM TERAMATI | tidak tercatat |
| 14 | Dialog "Get the app" terbuka | Klik — tombol header "Get the app" | BELUM TERAMATI | tidak tercatat |
| 15 | Dropdown "Products" / "About" terbuka | Klik — header | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 8 gerakan. Belum teramati: 7 gerakan/elemen.

## 9. ALUR

1. Buka homepage (https://northstackprime.example) → layar loading (langit berawan gelap + outline pill putih menggambar dirinya sendiri) → hero ("Northstack Prime makes money better" + "Scroll" + panah bawah bertitik) → scene chat yang digerakkan scroll (padang hijau + mock-up phone, chat berubah saat scroll) → "Money talks. Northstack Prime talks back." ("Talk about money, not numbers.") → "TALK THERAPY FOR YOUR WALLET" (phone naik dari bawah layar, bubble chat berubah) → "Northstack Prime gets to know you (and your money)." ("Get your money off your mind." + foto + panel gradasi hijau-mint + "More personalized than most people.") → "Let Northstack Prime's machine learning conquer your machine spending." + panel "FALL '26 NEW RELEASES" ("Meet Northstack Prime's newest (and biggest) product drop." + "Learn more" / "See legal disclaimers" + panel oranye "5% · $250" / "3% · $175" / "every payday") → "Smart mind, smart mouth." → tab produk (Save terpilih default; klik Northstack Prime Card* / Debt mengganti panel + foto latar) → Reviews (5 kartu) → "Finally, a financial assistant without a fleece vest." ("Northstack Prime'S FEATURES" + 3 kartu) → "New features just dropped. See the latest." (2 kartu video — link YouTube) → "Northstack Prime in the news." (9 kartu) → "FAQs" (4 accordion pill; pertama diperluas default) → CTA penutup ("Get Northstack Prime for free now." + "App Store" / "Google Play" / "QR Code") → footer → banner cookie sticky di bawah layar (dibiarkan terbuka).
2. Klik "Learn more" di bawah "FALL '26 NEW RELEASES" → halaman New Releases (https://northstackprime.example) → hero ("Your money deserves" / "a stacked lineup." + "Meet Northstack Prime's 2026 fall drop." + "Scroll to see what's new") → video-player autoplay ("Oh hey, it's you"; kontrol "Play video" → "Pause video", slider 3 → 14.8) → strip carousel (tombol pill berulang 10×) → "Meet Northstack Prime Pay Later.¹" (panel gradasi hijau gelap/zaitun + mock-up phone) → "Split up with credit cards." (reveal blur-ke-tajam) → "Start investing, without spending hours learning how." → "Think less, save more. Meet Northstack Prime Savings." → seksi blog ("Go under the hood." + 8 kartu) → "Download Northstack Prime and explore all-new features." → footnote 1–5 → footer identik; banner cookie tetap terlihat.
3. Klik "See legal disclaimers" → dialog "Legal disclaimers" (5 paragraf) → ditutup dengan tombol "×".
4. Alur klik "Products", "About", "Learn", "Get the app", "Get Northstack Prime", "Learn more" / "Learn More" (tab produk, panel Pay Later), "Explore Pay Later", "Explore Invest", "Explore Savings", "Read the blog", "App Store", "Google Play", "QR Code", semua link footer, 5 link sosial footer, "United States", tombol Previous/Next carousel (Reviews, news, New Releases), tombol banner cookie ("OK" / "Do not sell or share my personal information" / "Show details"): BELUM TERAMATI (tidak diklik / tidak dibuka).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- TIDAK ADA age gate di situs ini.
- TIDAK ADA login wall — northstackprime.example menyajikan homepage marketing publik (di Environment 2; di Environment 1 situs ini terblokir Cloudflare Turnstile — lihat §12).
- TIDAK ADA ikon search, cart, akun, atau bahasa di header.
- TIDAK ADA sub-teks, tombol, atau foto orang di hero.
- TIDAK ADA form yang diisi (tidak ada pengisian form).
- TIDAK ADA transaksi / pembelian.
- TIDAK ADA popup selain banner cookie dan dialog "Legal disclaimers".

## 12. YANG BELUM PASTI

- Observasi di Environment 1 GAGAL TOTAL: situs terblokir Cloudflare Turnstile ("Just a moment...", heading "northstackprime.example", "Performing security verification", "This website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot.", Ray ID pertama "a607247d2d530f98", "Performance and Security by Cloudflare"); checkbox "Verify you are human" diklik berkali-kali tapi selalu reset ke checkbox kosong dengan Ray ID baru; tidak ada konten situs apa pun yang tercapai. Di Environment 2 cek Turnstile TIDAK MUNCUL sama sekali dan situs langsung termuat. Seluruh isi spek ini berasal dari observasi Environment 2 saja; arsip percobaan Environment 1 ada di akhir laporan inspeksi dan BUKAN konten situs.
- Paragraf kolom kiri di bawah heading "Money talks. Northstack Prime talks back." sebagian tertutup banner cookie di screenshot — paragraf yang tertutup itu TIDAK dikarang.
- Panel gradasi hijau-mint di samping foto dua wanita tidak berisi gambar atau teks — tampak seperti panel gradasi kosong (atau frame video yang tidak pernah memuat gambar).
- Layar phone "TALK THERAPY" berupa gradasi peach kosong di satu tampilan dan menampilkan bubble chat di tampilan lain (frame video yang digerakkan scroll).
- Panel video oranye "FALL '26" hanya menampilkan frame statis di screenshot — apakah video itu jalan BELUM TERAMATI.
- Footnote 1 footer terpotong di tampilan pada "Direct Deposit banking servi…" — kalimat lengkap tidak terlihat di footer itu sendiri; kalimat setara di halaman New Releases (footnote 4) berbunyi "Northstack Prime is a financial technology company and is not an FDIC-insured bank. Banking services provided by Thread Bank, Member FDIC."
- Empat snippet kartu news terpotong dengan "…" di tampilan (wealth-gap, unicorn-status, float/London, UK-consumers) — tetap terpotong.
- Lima link sosial footer hanya-ikon tanpa label teks — tujuannya tidak diidentifikasi.
- Baris berikut muncul di ekstraksi teks halaman tapi TIDAK BISA diverifikasi penempatan terlihat persisnya di screenshot yang di-render, jadi dicatat di sini terpisah dan TIDAK diatribusikan ke seksi tertentu: "Let Northstack Prime's machine learning work its magic. Northstack Prime's AI engine works across all of your accounts to find hidden savings, make smarter moves with your money, and give you advice that adapts to your life as it changes." (heading yang terlihat di seksi itu adalah "Let Northstack Prime's machine learning conquer your machine spending."); "Northstack Prime's the financial buddy I never knew I needed. It's like having a money-savvy best friend who tells it like it is—without the awkwardness. I'm actually saving money for the first time in my life, and I'm not even mad about it." — "Jasmine P." / "Verified Northstack Prime User"; "Northstack Prime is free to download and use, with optional upgrades to Northstack Prime Plus ($14.99/mo) or Northstack Prime Builder ($29.99/mo) for advanced features."; "Yes! Northstack Prime connects to over 11,000 financial institutions...". Harga-harga ini ($14.99/mo, $29.99/mo) dan angka "11,000 financial institutions" dikutip hanya sebagai baris tampilan teks, bukan sebagai seksi yang terkonfirmasi di layar — JANGAN jadikan harga di hero/seksi manapun.
- DISKREPANSI antara kedua halaman (dikutip seperti terlihat, tidak dikoreksi): dialog legal-disclaimers homepage contoh Pay Later-nya memakai cicilan 63 USD dan total 260 USD (yang bagian-bagiannya dijumlahkan jadi 259 USD), sementara footnote 1 New Releases memakai cicilan $62.50 dan total "$257.50"; kalimat suku bunga dialog secara harfiah menampilkan "effective as of [today's date]" dan menghilangkan angka bunga Pro/Builder ("2.95% APY (Pro/Builder tiers)"), sementara footnote 5 New Releases memberikan "2.91% interest, 2.95% APY (Pro/Builder tiers), effective as of September 17, 2026". Kedua sisi dicatat apa adanya.
- Isi di balik link yang tidak dibuka ("Products", "About", "Learn", "Get the app", "Get Northstack Prime", "Learn more" / "Learn More", "Explore Pay Later", "Explore Invest", "Explore Savings", "Read the blog", "App Store", "Google Play", "QR Code", semua link footer, 5 link sosial footer, "United States", tombol Previous/Next carousel, tombol banner cookie) BELUM TERAMATI.
- Durasi semua animasi: tidak tercatat (tidak ada milidetik yang dikarang).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://northstackprime.example — dicek terminal 27 Nov 2026.
- Homepage: 403  homepage: 5524 byte.
- BELUM TERAMATI — terminal diblokir/tidak bisa diakses: homepage HTTP 403 (Cloudflare "Just a moment...", 5.524 byte), 0 href CSS. STOP sesuai aturan (tanpa retry, tanpa bypass). Semua nilai di bawah ini kosong karena tidak ada data.
