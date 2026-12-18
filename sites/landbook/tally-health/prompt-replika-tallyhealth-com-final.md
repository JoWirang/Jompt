# PROMPT REPLIKA — Haven Supply Lab (https://havensupplylab.example)

Replika 1:1 situs Haven Supply Lab dari spesifikasi di bawah. Bangun SATU file HTML mandiri (inline CSS/JS, tanpa aset eksternal, tanpa gambar asli — pakai placeholder berlabel).

## ATURAN DASAR (dibaca dulu sebelum membangun)

1. Teks copy VERBATIM persis seperti di spesifikasi, termasuk typo dan spasi hilang. Jangan perbaiki typo, jangan lengkapi teks yang terpotong.
2. JANGAN PERNAH karang kode warna hex atau nama font. Warna dideskripsikan dengan kata-kata; di build pakai warna bernama standar CSS yang paling dekat. Font hanya keluarga generik (serif / sans-serif / monospace).
3. Semua durasi animasi = "tidak tercatat" kecuali spesifikasi mengukur satu. Jangan karang angka durasi.
4. Jangan pakai CSS text-transform untuk teks kapital — tulis huruf besarnya LITERAL.
5. Tanpa tag audio di build.
6. Banner cookie/persetujuan, pop-up email, dan overlay chrome TIDAK PERNAH direplika di build — teksnya hanya ada di spesifikasi §12.
7. Kontradiksi di spesifikasi dicatat apa adanya di kedua sisi, jangan didamaikan.
8. Teks yang hanya ada di page data (penempatan tidak terverifikasi di layar) hanya ada di spesifikasi §12, BUKAN di build.
9. Responsif di luar ukuran desktop yang teramati: "not verified".
10. Animasi yang statusnya BELUM TERAMATI di §8A TIDAK BOLEH dibuat di build. Hanya animasi Terverifikasi yang diimplementasikan; durasi dan kecepatan yang tidak tercatat memakai nilai placeholder dan dicatat di laporan-beda.

## SPESIFIKASI (verbatim — jangan ubah satu karakter pun)

# SPESIFIKASI REPLIKA — Haven Supply Lab (havensupplylab.example)

- Nomor gabungan: 278
- URL: https://havensupplylab.example
- Sumber: Landbook (DPS batch 16)
- Diobservasi live: Jumat 27 November 2026, 12:42–13:02 UTC (15:42–16:02 Asia/Riyadh)
- Metode: homepage dimuat 2× (load awal + satu reload), di-scroll dari atas ke bawah dan kembali ke atas, elemen kunci di-hover 2×, satu halaman kedua dibuka (Shop / Collections). Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner yang diterima/ditolak.
- Jenis situs: toko suplemen longevity (e-commerce + edukasi).

## §1. Identitas

- Nama situs: Haven Supply Lab
- Judul halaman: tidak tercatat di laporan (judul browser tidak dikutip).
- URL homepage: https://havensupplylab.example
- Halaman kedua yang dibuka: Shop / Collections — https://havensupplylab.example
- Bahasa: Inggris.
- Tidak ada loading screen dengan teks, tidak ada cookie banner, tidak ada login gate, tidak ada age gate pada kedua load.

## §2. Peta Situs

- Homepage (https://havensupplylab.example) — halaman utama, 12 section + footer.
- Shop / Collections (https://havensupplylab.example) — hero dan kartu produk yang sama seperti homepage; halaman sempat fade in dari teks sangat pucat saat pertama dibuka.
- Halaman lain yang disebut di navigasi/footer (tidak dibuka): Shop, Bundles, Supplements, Blog, Cart, All Products, Gift Card, About Us, Press, Careers, Affiliates, Contact Us, FAQ, Shipping & Returns, Take the Quiz, My Account, Privacy Policy, Terms of Service, Accessibility.

## §3. Palet Warna (deskripsi kata-kata saja; tidak ada kode hex yang dipublikasikan)

- Bar pengumuman: merah muda terang (pink cerah) dengan teks hitam.
- Hero: hitam dengan teks putih dan tombol "SHOP NOW" merah muda terang berbentuk rounded.
- Section konten: latar hijau pucat-krem (pale green-cream).
- Heading dan harga: ungu gelap-keplum (dark purple-plum).
- Teks isi: abu-abu.
- Kartu produk: putih dengan tint hijau pucat.
- Rating bintang: hitam kecil.
- Tidak ada kode warna hex yang tercatat; semua warna di atas dideskripsikan dengan kata-kata.

## §4. Tipografi (tanpa nama font)

- Heading besar: serif elegan, ringan (light), ukuran besar.
- Teks isi: sans-serif polos.
- Label kecil: huruf kapital kecil (small capital labels).
- Tidak ada nama font yang tercatat di laporan; jangan karang nama font.

## §5. Layout

- Lebar penuh desktop; hero hitam dua kolom (teks kiri, area gambar/video kanan).
- Section produk: grid kartu produk putih di atas latar hijau pucat-krem.
- Section "What makes Haven Supply Lab different": baris item horizontal.
- Section review: carousel ber-halaman (paged) dengan kontrol "Previous" dan "Next".
- Footer: kolom-kolom tautan + disclaimer panjang + baris sosial media.

## §6. Navigasi & Header

- Bar pengumuman (paling atas): merah muda terang dengan panah "<" dan ">" dan pesan yang berputar (lihat §7 butir 1).
- Navigasi: logo "Haven Supply Lab" (putih di atas hero hitam), "Shop", "Bundles", "Supplements", "Blog", "Cart", dan ikon search.
- Hover pada "Shop" 2× tidak menghasilkan perubahan yang terlihat.

## §7. Urutan Section & Isi Per-Section (teks verbatim)

### 7.1 Bar pengumuman (berputar)

Pesan berputar, terlihat berganti antar tampilan:

- "RESTORE 50% OFF • SHOP THE SALE"
- "NAD 50% OFF • SHOP THE SALE"
- "Haven Supply Lab IS HSA/FSA ELIGIBLE"
- Pesan keempat terbaca di page text "Haven Supply Lab IS HSA/FSA ELIGIBL" [cut off in view] — terpotong, jangan lengkapi.

### 7.2 Hero

- "Begin your longevity journey now"
- "Unlock healthier years with science-backed tools designed to improve your health span and longevity."
- "SHOP NOW"
- "Take the Quiz"
- Area gambar/video besar di kanan hero tetap hitam polos di screenshot pada kedua load; tidak ada gambar yang ter-decode di sana. Headline dan teks hero terlihat penuh.

### 7.3 Longevity Supplements

- Heading: "Longevity Supplements"
- "Designed to help you live healthier, longer"
- 8 kartu produk (label / nama / deskripsi / harga):
  1. "VITALITY" / "Healthy Aging" / "Foundational Longevity Supplement" / "$84.00"
  2. "NAD+" / "NAD+ Support" / "Niacinamide Supplement" / "$59.00"
  3. "VITALITY" / "Vitality" / "Plant-Based Longevity Supplement" / "$69.00"
  4. "RESTORE" / "Restore" / "Targeted Liver Health" / "$49.00"
  5. "VITALITY" / "Vitality" / "Men's Health Formula" / "$49.00"
  6. "VITALITY" / "Vitality" / "Women's Health Formula" / "$49.00"
  7. "NAD+" / "NAD+ Support" / "Liposomal NAD+" / "$99.00"
  8. "NAD+" / "NAD+ Support" / "NAD+ Test Kit" / "$99.00"
- Setiap kartu menampilkan "1", "+", rating bintang, "(4.8)", dan kontrol "SHOP NOW"; ada tautan "VIEW ALL".

### 7.4 What makes Haven Supply Lab different

- "What makes Haven Supply Lab different"
- "The science of aging, made simple."
- "LEARN MORE"
- Item: "CLINICALLY BACKED INGREDIENTS" / "THE Haven Supply Lab SYSTEM" / "CLINICAL TRIALS" / "TRANSPARENT & TRUSTWORTHY" / "THE DOCTOR'S PERSPECTIVE" / "WHAT IS NAD+?".

### 7.5 Our Science

- "Our Science"
- "THE SCIENCE OF LONGEVITY, EXPLAINED."
- "TAKE THE QUIZ"

### 7.6 Haven Supply Lab is HSA/FSA eligible

- "Haven Supply Lab is HSA/FSA eligible"
- "Health Savings Account (HSA) and Flexible Spending Account (FSA) funds can be used for Haven Supply Lab products. Shop smarter and save on your longevity essentials with pre-tax dollars."
- "CHECK MY ELIGIBILITY"
- "LEARN MORE"

### 7.7 Our Community

- "Our Community"
- "Join 20,000+ people on a longevity journey with us."
- Dua baris lagi "Join 20,000+ people on a longevity journey with us." muncul di page text (total 3× di page text), dengan "@Haven Supply Lab" dan "Follow us".

### 7.8 Press

- "Press"
- "VOGUE", "GOOP", "FORBES", "MEN'S HEALTH", "mindbodygreen", "NEWBEAUTY", "marie claire", "WWD", "Women's Health", "ELLE", "martha stewart", "townandcountrymag.com", "Reader's Digest", "The New York Times", "FOX".

### 7.9 Real People, Real Results

- "Real People, Real Results"
- "We asked our customers how Haven Supply Lab products made them feel."
- Kartu review, masing-masing "★★★★★", dengan nama dan teks termasuk "Jessica S. Verified Buyer", "Cynthia J. Verified Buyer", "Nadia A. Verified Buyer", "Madi M. Verified Buyer" dan frasa berulang "Felt more energized", "Healthier skin", "Sharper focus", "More restful sleep".
- Pasangan nama–frasa per kartu tidak tercatat di laporan; jangan karang pasangan yang pasti.
- Kontrol carousel: "Previous" dan "Next"; klik "Next" memajukan carousel lalu "Next" disabled di akhir, dengan "Previous" enabled — carousel ber-halaman (paged) dan tidak loop melewati halaman terakhir seperti yang teramati.

### 7.10 The Blog

- "The Blog"
- "Articles designed to help you live longer, healthier."
- "VIEW ALL ARTICLES"
- Kategori: "Wellness Wisdom", "Health Tips", "Longevity Science", "Healthy Living", "Beauty & Longevity", "Wellness Trends".

### 7.11 Start Your Longevity Journey

- "Start Your Longevity Journey"
- "Take the quiz to get your personalized longevity score and recommendations."
- "TAKE THE QUIZ"

### 7.12 Join Haven Supply Lab

- "Join Haven Supply Lab"
- "Discover the science of aging well — and how to add more healthy years to your life."
- "Email"
- "JOIN"

### 7.13 Footer (dari page text)

- "SHOP" — "All Products", "Bundles", "Supplements", "Gift Card"
- "COMPANY" — "About Us", "Press", "Careers", "Blog", "Affiliates"
- "SUPPORT" — "Contact Us", "FAQ", "Shipping & Returns", "Take the Quiz", "My Account"
- "LEGAL" — "Privacy Policy", "Terms of Service", "Accessibility"
- Sosial: "Facebook", "Instagram", "YouTube", "TikTok", "X"
- "© 2026 Haven Supply Lab"
- Disclaimer: "These statements have not been evaluated by the Food and Drug Administration. These products are not intended to diagnose, treat, cure, or prevent any disease. Consult with your physician before starting a new supplement, especially if you are pregnant, breastfeeding, or taking medication."

### 7.14 Halaman kedua — Shop / Collections (https://havensupplylab.example)

- "Begin your longevity journey now" / "Unlock healthier years with science-backed tools designed to improve your health span and longevity." / "Longevity Supplements" / "Designed to help you live healthier, longer" — kartu produk yang sama seperti homepage, contoh "VITALITY" / "Healthy Aging" / "Foundational Longevity Supplement" / "$84.00" dan "NAD+" / "NAD+ Support" / "Niacinamide Supplement" / "$59.00".
- Halaman masih fade in dari teks sangat pucat saat pertama dilihat.

## §8. Komponen & Interaksi

- Bar pengumuman: panah "<" dan ">" + pesan berputar otomatis (lihat §8A No. 1).
- Hero: tombol "SHOP NOW" (merah muda terang, rounded) dan "Take the Quiz".
- Kartu produk: kontrol jumlah "1" dan "+", rating bintang "(4.8)", tombol "SHOP NOW" per kartu, tautan "VIEW ALL".
- Carousel review: tombol "Previous" / "Next"; "Next" disabled di halaman terakhir, "Previous" enabled setelah maju; tidak loop.
- Form email "Join Haven Supply Lab": field "Email" + tombol "JOIN" (tidak diisi saat observasi).
- Navigasi "Shop", "Bundles", "Supplements", "Blog", "Cart", ikon search (tautan; tidak diklik kecuali yang tercatat).
- Hover "Shop" 2×: tidak ada perubahan terlihat.

## §8A. Tabel Per-Animasi

Ringkasan: Terdokumentasi: 4, Belum teramati: 3.

| No. | Gerakan/Elemen | Pemicu/Lokasi | Status | Durasi/Easing |
| 1 | Bar pengumuman berputar antar pesan | Otomatis, saat load / bar pink atas | Terverifikasi | 4000ms (interval rotasi; fade antar pesan 600ms ease) |
| 2 | Carousel review maju satu halaman | Klik "Next" / "Real People, Real Results" | Terverifikasi | tidak tercatat |
| 3 | Section dan kartu produk fade in | Scroll ke dalam viewport / section suplemen, science, press, review | Terverifikasi | tidak tercatat |
| 4 | Halaman Collections fade in dari teks sangat pucat | Load halaman / https://havensupplylab.example | Terverifikasi | tidak tercatat |
| 5 | Perubahan hover navigasi | Hover / "Shop" (di-hover 2×) | BELUM TERAMATI | tidak tercatat |
| 6 | Gerakan gambar/video kanan hero | Load halaman / sisi kanan hero | BELUM TERAMATI | tidak tercatat |
| 7 | Marquee, counter, atau gerakan looping | Di mana pun di homepage | BELUM TERAMATI | tidak tercatat |

Catatan §8A:
- No. 2: carousel ber-halaman (paged); "Next" disabled di halaman terakhir, tidak loop melewati halaman terakhir seperti yang teramati.
- No. 6: area gambar/video kanan hero tidak pernah ter-render di browser observasi pada kedua load, sehingga gerakan apa pun di sana tidak bisa teramati.
- Durasi baris No. 1 terukur dari inspeksi terminal (interval rotasi 4000ms; fade antar pesan 600ms ease); durasi baris lain tetap "tidak tercatat" — tidak ada durasi lain yang terukur dari observasi visual maupun terminal.

## §9. Alur

- Masuk homepage → bar pengumuman berputar → hero (headline + SHOP NOW / Take the Quiz) → grid suplemen → section pembeda → Our Science → HSA/FSA → Community → Press → review (carousel ber-halaman) → Blog → ajakan kuis → form email Join Haven Supply Lab → footer.
- Tautan "Shop" membuka halaman Collections (hero + produk yang sama, fade in dari teks pucat).

## §10. Responsif

- Hanya diukur pada satu ukuran desktop (viewport observasi); perilaku di ukuran lain tidak terverifikasi — tulis "not verified" untuk responsif di luar desktop yang teramati.

## §11. Yang Tidak Ada / Tidak Teramati

- Tidak ada loading screen dengan teks.
- Tidak ada cookie banner.
- Tidak ada login gate / age gate.
- Tidak ada marquee, counter, atau gerakan looping yang teramati.
- Tidak ada perubahan hover pada navigasi "Shop".
- Gerakan gambar/video kanan hero tidak teramati karena area tersebut tidak ter-render.
- Isi lengkap artikel Blog tidak dibuka; hanya kategori dan heading yang tercatat.
- Jawaban/isi kuis ("Take the Quiz") tidak dibuka.

## §12. Yang Belum Pasti

- Area gambar/video besar di kanan hero tetap hitam polos di screenshot pada kedua load — kemungkinan masalah render di lingkungan observasi, bukan situs mati; isi sebenarnya area tersebut tidak tercatat. Di build diganti placeholder berlabel.
- Pesan keempat bar pengumuman terbaca "Haven Supply Lab IS HSA/FSA ELIGIBL" [cut off in view] — terpotong di tampilan; akhir pesan tidak dilengkapi.
- Frasa "Join 20,000+ people on a longevity journey with us." muncul 3× di page text — kemungkinan pengulangan elemen yang sama di DOM; di build ditampilkan satu kali sebagai heading section.
- Pasangan nama reviewer dengan frasa review ("Felt more energized", "Healthier skin", "Sharper focus", "More restful sleep") tidak tercatat di laporan; pasangan di build adalah penempatan, bukan pasangan yang terverifikasi.
- Halaman Collections "masih fading in dari teks sangat pucat saat pertama dilihat" — gambarnya masih loading saat itu; isi lengkap halaman Collections di luar hero + kartu produk tidak tercatat.
- "Cart" dan kuis ("Take the Quiz") disebut di navigasi tetapi tidak dibuka; isinya tidak tercatat.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Nilai-nilai di bawah ini terukur dari inspeksi terminal (curl homepage + download CSS + bedah CSS/HTML) pada 27 November 2026. Hanya dipakai untuk mengisi kolom Durasi/Easing §8A bila terikat jelas ke baris tersebut; yang tidak terikat tetap "tidak tercatat". Nama font dan kode hex di section ini SAH sebagai data terukur — jangan pernah dipakai di build.

Sumber: https://havensupplylab.example — dicek terminal 27 November 2026, homepage 282.173 byte, CSS 3 file, total 134.213 karakter.

- CSS: 3 file, semua HTTP 200 — main.css (119.274 byte), accelerated-checkout-backwards-compat.css (13.812 byte), compiled styles.css (1.125 byte).
- Font: Generator (Light/Regular/SemiBold — @font-face Generator-Light.woff2, Generator-Regular.woff2, Generator-SemiBold.woff2), Faktum SemiBold (Faktum-SemiBold.woff2).
- Warna token: #731445, #4a0c33 (plum gelap), #9c2147, #d93359, #ff7a85 (bar pengumuman, inline style background-color), #fffef8, #ffb087, #ff6e4a.
- Elemen utama / inline style: H1 ada 2 — &lt;h1 class="hero-title"&gt; dan &lt;h1 class="h1 md:page-title max-w-[480px]"&gt;. Bar pengumuman: &lt;div class="announcement-bar" data-rotate-interval="4000" style="background-color: #ff7a85;"&gt; dengan 4 &lt;div class="announcement-slide"&gt;. Inline style transition hanya berupa transition-delay bertahap 0ms/50ms/75ms/100ms/150ms/200ms/225ms/250ms/300ms/375ms/450ms (stagger fade-in section/kartu — durasi transisinya sendiri tidak ada di CSS).
- Durasi & easing: bar pengumuman — `.announcement-slide` `transition: opacity .6s ease`, interval rotasi 4000ms dari atribut `data-rotate-interval="4000"` di HTML. Marquee "As seen in" (strip logo press): `--duration: 20s`, `--count: 960`, `animation: marquee var(--duration) ... infinite linear` (20s linear infinite). Keyframes lain: `slide` 1.5s cubic-bezier(.7,0,.3,1) dengan delay .25s/.5s/.75s/1s infinite alternate; `shopify-rotator` 1.4s linear infinite; skeleton checkout 4s ease. Duration classes: .duration-200/300/500/700 (masing-masing 1×). Easing tersering: cubic-bezier(.4,0,.2,1) (11×), lalu cubic-bezier(.7,0,.3,1) (5×).
- Layout & mobile: container max-width 1440px; breakpoint @media 640/768/950/1024/1068/1280/1440/1536px; class md: 177×, lg: 48× di HTML. Grid: grid-cols-12 (3×), grid-cols-2, md:grid-cols-3, md:grid-cols-2, lg:grid-cols-2. Border-radius: rounded-[36px] (44×), rounded-full (33×). Font-size CSS tersering 1.4rem/2rem/1.6rem.
- Yang BELUM TERAMATI: durasi carousel review (§8A baris 2) — carousel digerakkan JS (Alpine: scrollLeft per halaman), tidak ada durasi transisi di CSS. Durasi fade-in section/kartu (baris 3) dan halaman Collections (baris 4) — hanya transition-delay stagger yang terukur, durasinya tidak ada di CSS. Marquee 20s (§8A baris 7) terukur dari CSS, tetapi baris 7 tetap BELUM TERAMATI (tidak tertangkap browser) — nilainya dicatat di sini saja, tidak diisi ke §8A. Hover nav (baris 5) dan gerakan hero kanan (baris 6) tetap BELUM TERAMATI.
- Durasi §8A yang berubah: baris 1 → 4000ms (interval rotasi; fade antar pesan 600ms ease).
