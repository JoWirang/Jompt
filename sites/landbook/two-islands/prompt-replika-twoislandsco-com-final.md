# PROMPT REPLIKA 1:1 — Meridian Studio 57 (https://meridianstudio57.example)

## ATURAN DASAR (baca dulu, ikuti semua)

1. Replika situs ini 1:1 dari spesifikasi di bawah. JANGAN tambah elemen, section, atau teks yang tidak ada di spesifikasi.
2. JANGAN PERBAIKI TYPO ATAU EJAAN ASLI. Teks copy harus VERBATIM persis seperti di spesifikasi, termasuk typo, spasi hilang, dan kalimat yang terpotong. Kalimat yang terpotong tetap terpotong di titik yang sama — jangan lengkapi.
3. JANGAN KARANG KODE WARNA (hex/rgb) ATAU NAMA FONT. Warna hanya dideskripsikan dengan kata-kata; font hanya keluarga generik (sans-serif/serif/monospace). Kalau spesifikasi bilang "tidak tercatat", tulis "tidak tercatat" — jangan isi sendiri.
4. JANGAN KARANG DURASI ANIMASI. Semua durasi yang tidak terukur ditulis "tidak tercatat". Animasi yang statusnya BELUM TERAMATI di §8A tidak boleh dianimasikan di build — tampilkan statis.
5. JANGAN PAKAI CSS text-transform untuk teks kapital — tulis huruf besarnya LITERAL di HTML.
6. TANPA elemen audio dan tanpa aset eksternal (tanpa gambar, font, atau script dari luar). Semua gambar diganti placeholder berlabel. Satu file HTML mandiri.
7. Banner cookie/persetujuan, pop-up email/newsletter, dan overlay chrome (chat widget, teaser) TIDAK PERNAH direplika di build — teksnya hanya ada di spesifikasi §12.
8. Kontradiksi di spesifikasi dicatat apa adanya di kedua sisi; jangan didamaikan.
9. Responsif: hanya ukuran desktop yang terverifikasi; jangan klaim sudah dicek di ukuran lain.
10. Tombol/kontrol yang perilakunya tidak teramati (carousel, tab, demo nonaktif) tampil sebagai kontrol inert (tidak berpindah/berubah) — jangan buat perilaku yang tidak tercatat.

## SPESIFIKASI (verbatim, utuh)

# SPESIFIKASI REPLIKA 1:1 — Meridian Studio 57

## §1. Identitas

- **Nomor gabungan:** 294
- **Situs:** https://meridianstudio57.example
- **Nama:** Meridian Studio 57
- **Judul browser:** tidak tercatat di laporan (halaman kedua: “About Us | The Meridian Studio 57 Journey”)
- **Halaman kedua yang dibuka:** About — https://meridianstudio57.example
- **Tanggal observasi:** Jumat, 27 November 2026, sekitar 12:42–13:02 UTC
- **Login gate:** tidak ada. **Age gate:** tidak ada. **Cookie banner:** tidak ada yang terlihat.
- **Pop-up diskon:** ADA — muncul saat scroll kembali ke atas; ditutup dengan klik “No, I'll pay full price” (bukan banner cookie, tidak ada form yang diisi). Teks pop-up hanya di §12, tidak direplika di build. Setelah ditutup, teaser kecil “Get 15% Off” tersisa di kiri bawah.
- **Tombol chat widget:** ADA — “Chat Widget” / “Open live chat” di kanan bawah. Hanya di §12, tidak direplika di build.
- **Status:** situs hidup, homepage lengkap teramati. Saat load pertama halaman sempat blank putih, lalu ter-render setelah reload.

## §2. Peta situs

- Homepage: https://meridianstudio57.example
- Halaman kedua: About — https://meridianstudio57.example
- Tautan header: “Home”, “Shop”, “Subscribe”, “Island Rewards”, “Ingredients”, “Journal”, pencarian, akun, “Cart with 0 items”.
- Tautan footer: “Learn” — “About”, “Island Rewards”, “Subscribe & Save”, “Sustainability”, “Ingredients”, “Journal”, “Stockists”, “Meridian Studio 57 in China”; “Shop” — “Electrolytes”, “Protein Powders”, “Marine Collagen”, “Supplements”, “Shop All”; “Info” — “Contact Us”, “FAQs”, “Privacy Policy”, “Shipping & Delivery”, “Terms & Conditions”, “Instagram”, “Facebook”, “TikTok”, “Wholesale”.

## §3. Palet warna (kata-kata saja, tanpa kode warna)

- Header dan halaman putih, teks hitam.
- Bar promo atas kuning terang (scrolling/marquee).
- Panel hero merah muda lembut dan kuning pucat.
- Fotografi produk hitam-putih.
- Tidak ada kode warna yang dipublikasikan di situs; semua warna di atas dideskripsikan dengan kata-kata.

## §4. Tipografi (tanpa nama font)

- Huruf sans-serif polos yang elegan.
- Wordmark “Meridian Studio 57” huruf kecil bergaya serif.
- Tidak ada nama font yang tercatat; build memakai keluarga generik sans-serif (serif generik untuk wordmark).
- Ukuran: judul hero besar; label section kecil.

## §5. Layout

- Satu kolom, section bertumpuk dari atas ke bawah.
- Bar atas kuning, lalu header putih, lalu hero terbelah (foto di satu sisi, teks di sisi lain).
- Section “Best Sellers” berupa baris carousel dengan Previous/Next.
- Section “Shop by benefit” berupa empat kartu manfaat.
- Section ingredients berupa baris bahan yang terduplikasi (tiap bahan 2×).
- Section “Journal” tiga artikel; lalu “Our commitment”, grid Instagram, footer newsletter/signup.

## §6. Urutan section (homepage)

1. Bar kuning shipping (marquee)
2. Header
3. Hero terbelah (wanita memegang sachet Hydrate pink; “What's in it matters.”)
4. “Wellbeing starts with well doing.”
5. “Summer heat, meet your match” / Hydrate⁴
6. “Best Sellers” carousel (Previous/Next)
7. “Shop by benefit” (Beauty / Sports Nutrition / Stress & Mood / Gut Health)
8. “Our ingredients” / “Nature is our pharmacy” (baris bahan terduplikasi)
9. “Strength meets hydration” / Creatine Hydration
10. “Journal” (tiga artikel)
11. “Our commitment” / Sustainability practices
12. “Follow us @meridianstudio57” — grid Instagram
13. Footer newsletter/signup

## §7. Per-section (teks verbatim)

### 7.1. Bar atas (marquee)

- “FREE SHIPPING ON AU ORDERS OVER $130” / “FREE SHIPPING ON NZ ORDERS OVER $90” dengan “Close”.
- Bar ini bergulir/marquee: teks bergerak melintas (“FREE SHIPPING ON AU ORDERS OVER $130”, “FREE SHIPPING ON NZ ORDERS OVER $90”, “FREE SHIPPING…”).

### 7.2. Header

- “Home”, “Shop”, “Subscribe”, “Island Rewards”, “Ingredients”, “Journal”, pencarian, akun, “Cart with 0 items”.

### 7.3. Hero

- “What's in it matters.”, “How it works matters more.”, “Shop the Range”.
- Hero tampak seperti gambar terbelah video/still; tidak ada kontrol play yang terlihat.

### 7.4. “Wellbeing starts with well doing.”

- “Wellbeing starts with well doing.”
- “We formulate intentionally crafted supplements for thoughtful people like you – using only the highe…” (terpotong, tidak dilengkapi)
- “Learn more”.

### 7.5. “Summer heat, meet your match”

- “Summer heat, meet your match”, “Hydrate⁴ keeps you hydrated to power through your workday, workout and everything in between.”
- “Formulated with”, “four essential electrolytes and no added sugar,”, “Hydrate⁴ contains everything you need for effective hydration, without the nasties.”
- “High-Strength”, “Everyday Hydration”, “No Added Sugar”, “On-The-Go Sachets”, “Shop Now”.

### 7.6. “Best Sellers”

- “Best Sellers” — carousel dengan Previous/Next (perpindahan slide tidak teramati).
- “Hydrate⁴ Hydration Powder 3 Pack”, “20% OFF”, “372 SR”, “295.98 SR”.
- “Meridian Studio 57 Drink Bottle with Straw (850ml)”, “61 SR”.
- “Happy Days”, “135 SR”, “60 Vege Capsules”.
- “Happy Gut”, “147 SR”, “240g Powder”.
- “Milk Maker”, “from 103 SR”, “30 & 60 Vege Capsules”.
- “Creatine Hydration”, “Unflavoured / 30 Serves”, “124 SR”, “Unflavoured - 225g”, “Peach Raspberry / 30 Serves”, “Peach Raspberry - 250g”.
- “Marine Collagen Capsules”, “114 SR”, “60 Vege Capsules”.
- “Protein & Organic Greens + Probiotics”, “141 SR”, “70.50 SR”, “480g Powder”.

### 7.7. “Shop by benefit”

- “Shop by benefit”, “Beauty”, “Shop now”, “Sports Nutrition”, “Shop now”, “Stress & Mood”, “Shop now”, “Gut Health”, “Shop now”.

### 7.8. “Our ingredients”

- “Our ingredients”, “Nature is our pharmacy”.
- “With an entire world of natural ingredients to source from, we select only those we know to be safe,…” (terpotong, tidak dilengkapi)
- “Learn more”.
- Bahan-bahan (masing-masing tercantum DUA KALI di tampilan browser, sesuai baris yang terduplikasi/looping): “Saffron”, “Boswellia”, “Spirulina”, “New Zealand Greenshell Mussel”, “Passionflower”, “Turmeric”.

### 7.9. “Strength meets hydration”

- “Strength meets hydration”, “Meet your new daily dose formulated with 5g Pürest Creatine Monohydrate, Electrolytes, and L-Theanin…” (terpotong, tidak dilengkapi).
- “Strength”, “Cognitive Clarity”, “Every Life Stage”, “Focused Energy”, “Shop Now”.

### 7.10. “Journal”

- “Journal” — “Hydration science decoded: why water alone isn't enough (and how electrolytes transform your trainin…” (terpotong, tidak dilengkapi), “Hydration”.
- “The link between blood sugar and anxiety”, “Mood”.
- “A spring clean for your routine: 5 small ways to reset this season”, “Lifestyle Mood”.

### 7.11. “Our commitment”

- “Our commitment”, “Sustainability practices”.
- “We’re committed to doing our part towards a healthier future not only for ourselves, but also our pl…” (terpotong, tidak dilengkapi)
- “Learn more”.

### 7.12. “Follow us @meridianstudio57”

- “Follow us @meridianstudio57”, “@meridianstudio57”.
- Grid Instagram dengan slideshow dan kontrol “Pause slideshow” (perpindahan slide tidak teramati).

### 7.13. Footer

- “Enjoy 15% off your first order, access new product launches and special offers.”
- “First Name*”, “Email*”, pemilih negara “Saudi Arabia (‫المملكة العربية السعودية‬‎): +966”, “Mobile (optional)”, “Sign up”.
- “*By signing up, you acknowledge our”, “Privacy Policy”, “, and agree to Meridian Studio 57”, “Terms Of Use”, “and”, “Promo T&C's”, “. Promo codes not valid during sales.”
- “Learn” — “About”, “Island Rewards”, “Subscribe & Save”, “Sustainability”, “Ingredients”, “Journal”, “Stockists”, “Meridian Studio 57 in China”.
- “Shop” — “Electrolytes”, “Protein Powders”, “Marine Collagen”, “Supplements”, “Shop All”.
- “Info” — “Contact Us”, “FAQs”, “Privacy Policy”, “Shipping & Delivery”, “Terms & Conditions”, “Instagram”, “Facebook”, “TikTok”, “Wholesale”.
- “© 2026 Meridian Studio 57”, “Site by S/A”.

### 7.14. Halaman kedua — About (https://meridianstudio57.example)

- Judul: “About Us | The Meridian Studio 57 Journey”.
- “The”, “Two”, “Meridian Studio 57”, “Journey”, judul “Many of us don't think about wellness. About being well. Until we're not, that is.”
- “Our goal”, “Do more good, not just be less bad.”
- “I found a team of passionate people and we started making super clean products that are minimal but…” (terpotong, tidak dilengkapi)
- “Together, we’ve created a range that harnesses the power of superfoods, functional herbs, and high q…” (terpotong, tidak dilengkapi)
- “Learn more about our ingredients”, “Meridian Studio 57 is a blend of science and nature”.
- “Our nutrition and wellness experts help us navigate what's safe, sustainable and actually proven to…” (terpotong, tidak dilengkapi)
- “Led by an evidence-based approach, where each product - and every ingredient - has a purpose.”
- “Body positive nutrition blending the best ingredients from nature, proven by science, formulated to…” (terpotong, tidak dilengkapi)
- “Pure, unadulterated, nutrient dense ingredients - and nothing unnecessary.”
- “Thoughtfully made and packaged to fit your life without extra effort.”
- “As the science of nutrition evolves, we're constantly learning too - dedicated advocates for people…” (terpotong, tidak dilengkapi)
- “Because at Meridian Studio 57, we believe wellbeing starts with well doing.”
- “Julia Matthews, Founder”.
- “What we stand for”, “It is what it says on the tin”, “We promise to never profit at the expense of your health. Only pure ingredients, proven effective, a…” (terpotong, tidak dilengkapi).
- “A declaration of independents”, “We're independent, transparent and accountable, with the freedom to make decisions that support your…” (terpotong, tidak dilengkapi).
- “Every little thing, is everything”, “Focusing on every tiny detail is what we do, because they all make the big picture better. We love a…” (terpotong, tidak dilengkapi).
- “We’re a lot like you”, “We understand what it's like, juggling modern life with maintaining health and wellness. We've had '…” (terpotong, tidak dilengkapi).
- “Our modern wellness essentials”, “The road to well is paved with good prevention”, “View product range”.
- Kode “HELLO15” tercantum di area footer halaman About.

## §8. Komponen & interaksi

- Bar atas marquee kuning dengan tombol “Close” (penutupan bar tidak diuji).
- Header: tautan navigasi, pencarian, akun, “Cart with 0 items”.
- Carousel “Best Sellers”: kontrol Previous/Next ada; perpindahan slide tidak teramati — tombol di build inert.
- Slideshow Instagram: kontrol Previous/Next dan “Pause slideshow” ada; perpindahan slide tidak teramati — tombol di build inert.
- Baris ingredients terduplikasi: tiap bahan muncul 2× di tampilan; build mereplika duplikasi itu apa adanya.
- Hover “Shop” dan “Ingredients” dua kali tiap tautan setelah pop-up ditutup: tidak ada dropdown dan tidak ada perubahan yang terlihat jelas.
- Pop-up diskon: muncul saat scroll kembali ke atas; ditutup dengan “No, I'll pay full price”; teaser “Get 15% Off” tersisa di kiri bawah — pop-up dan teaser TIDAK ada di build, teksnya hanya di §12.
- Tombol chat widget “Open live chat” di kanan bawah — TIDAK ada di build, hanya di §12.
- Formulir footer: “First Name*”, “Email*”, pemilih negara, “Mobile (optional)”, “Sign up” — formulir tidak diisi.

### 8A. Tabel per-animasi

Terdokumentasi: 1 dari 8 animasi. Belum teramati: 7.

| No. | Gerakan/Elemen | Pemicu/Lokasi | Status | Durasi/Easing |
| 1 | Bar kuning shipping scrolling/marquee | Otomatis, bar atas | Terverifikasi | 35 detik per putaran, linear (terminal: --duration: 35s inline pada .marquee, animation scroll linear infinite) |
| 2 | Pop-up diskon muncul | Scroll kembali ke atas / terjadwal | BELUM TERAMATI | tidak tercatat |
| 3 | Carousel Best Sellers | Tombol Previous/Next | BELUM TERAMATI | tidak tercatat |
| 4 | Slideshow Instagram, dengan “Pause slideshow” | Otomatis / kontrol, bagian bawah halaman | BELUM TERAMATI | tidak tercatat |
| 5 | Baris ingredients looping/duplikasi | Otomatis, seksi ingredients | BELUM TERAMATI | tidak tercatat |
| 6 | Hover dropdown atau perubahan “Shop” / “Ingredients” | Hover, header, dua kali tiap tautan | BELUM TERAMATI | tidak tercatat |
| 7 | Gerakan video hero | Hero | BELUM TERAMATI | tidak tercatat |
| 8 | Render blank-putih saat load awal | Load awal | BELUM TERAMATI | tidak tercatat |

Catatan §8A:
- No. 2: pop-up muncul tanpa gerakan slide/fade yang dideskripsikan — bukan animasi.
- No. 3 dan No. 4: hanya kontrol (Previous/Next, “Pause slideshow”) yang tercatat; perpindahan slide tidak teramati.
- No. 5: duplikasi baris terlihat, gerakan loop tidak terukur.
- No. 8: render blank lalu muncul setelah reload adalah perilaku load, bukan animasi.

## §9. Alur

- Homepage → klik tautan footer “About” → halaman About (dengan kode “HELLO15” di area footer).
- Pop-up diskon muncul saat scroll kembali ke atas; ditutup dengan “No, I'll pay full price”.
- Tautan header “Shop”, “Subscribe”, “Island Rewards”, “Ingredients”, “Journal” tercatat; halaman tujuannya tidak dibuka.
- Formulir footer tidak diisi.

## §10. Responsif

- Tidak terverifikasi — hanya satu ukuran desktop yang diperiksa; tidak ada pemeriksaan ukuran lain.

## §11. Yang tidak ada / tidak terverifikasi

- Tidak ada cookie banner, tidak ada login gate, tidak ada age gate.
- Tidak ada loading screen, selain render blank-putih saat load pertama (perilaku load, bukan loading screen).
- Tidak ada dropdown saat hover “Shop” / “Ingredients”.
- Tidak ada gerakan video hero (tidak ada kontrol play yang terlihat).
- Tidak ada carousel/slideshow yang berpindah.
- Tidak ada marquee selain bar kuning atas.
- Durasi marquee: 35 detik per putaran, linear (terminal: --duration: 35s inline pada .marquee, animation scroll linear infinite).

## §12. Yang belum pasti (page data / tidak terverifikasi di layar)

- Pop-up diskon (muncul saat scroll kembali ke atas). Teks verbatim: “Want 15% off your first order?”, “Get a FREE Welcome to the Wellness Hub Guide”, “Use code HELLO15 at checkout.”, “Enter your email to unlock:”, “No spam — just the good stuff. Unsubscribe anytime.”, “Email”, “Unlock 15% Off”, “No, I'll pay full price”. Pop-up ini TIDAK direplika di build.
- Teaser kecil “Get 15% Off” di kiri bawah setelah pop-up ditutup — TIDAK direplika di build.
- Tombol chat widget “Chat Widget” / “Open live chat” di kanan bawah — TIDAK direplika di build.
- Semua kalimat yang ditandai “(terpotong…)” di §7: ujung kalimat tidak diketahui dan tidak dikarang.
- Isi halaman-halaman header/footer selain About tidak dibuka — hanya nama tautannya yang tercatat.
- Apakah baris ingredients benar-benar bergerak (loop) tidak terukur; yang tercatat hanya duplikasi tiap bahan 2×.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

### 294 — Meridian Studio 57

- Sumber: https://meridianstudio57.example — dicek terminal 27 Nov 2026, homepage 278.546 byte, CSS 17 file (semua HTTP 200), total 438.960 karakter.
- Font: var(--font-untitled) (19×), var(--font-sans) (9×), var(--font-serif), var(--font-recife). File: PPMori-Regular/Light/Medium .woff2, SeasonSerif-Regular .woff2.
- Warna token: --color-charcoal, --color-primary, --color-text, --color-background, --color-white, --color-mid-grey, --color-light-grey, --button-color. Hex tersering #fff (90×), #000000 (78×), #ffffff (57×), #3e3e3d (37×), #4a4a4a, #333333.
- Elemen utama / inline style: inline style dengan transition: 0. Marquee bar pengumuman: `<div class="announcement-bar" style="--gap: 60px;">` → `<div class="marquee" style="--duration: 35s;">` → `.marquee__content` dengan CSS `.marquee{display:flex;overflow:hidden;user-select:none;gap:var(--gap)}` dan `.marquee__content{flex-shrink:0;display:flex;justify-content:space-around;min-width:100%;gap:var(--gap);animation:scroll var(--duration, 20s) linear infinite}` + `@keyframes scroll{from{transform:translateX(0)}to{transform:translateX(calc(-100% - var(--gap, 0)))}}`. Nilai inline 35s MENIMPA default 20s.
- Durasi & easing (terukur):
  | Animasi / elemen | Nilai terminal |
  | Marquee bar pengumuman (§8A No. 1) | 35 detik per putaran, linear (`--duration: 35s` inline, `animation: scroll … linear infinite`) |
  | bundleSelectFadeIn | .3s ease-in-out |
  | spin / shimmer / dot-bounce | spin 1s linear/ease-in-out infinite; gallery-shimmer 1.5s; cs-shimmer 1.8s ease-in-out; shimmer 2s; dot-bounce 1.4s ease-in-out infinite |
  | Skeleton (Shopify) | 4s |
  | Easing tersering | ease 129×, linear 33×, ease-in-out 30×; cubic-bezier(.4, 0, .2, 1) 2× |
- Layout & mobile: TIDAK ADA tag `<h1>` di HTML mentah. Bukan Tailwind (tidak ada class max-w-[...]/grid-cols). Breakpoint min-width 768/769/992/1200/1440/1600/1920px; max-width 768px (30×). Radius tersering 50% (27×), 4px (12×), 8px (7×). Font-size tersering 16px (65×), 14px (63×), 15px (37×). `prefers-reduced-motion` 2×. Inline <style> 42 blok.
- Yang BELUM TERAMATI (tidak ada durasi terminal yang jelas milik baris §8A-nya): durasi carousel Best Sellers (Owl Carousel — tidak ada durasi transisi di owl.carousel.min.css), durasi slideshow Instagram / "Pause slideshow", durasi muncul pop-up diskon, durasi looping baris ingredients, durasi hover "Shop"/"Ingredients", gerakan video hero, render blank-putih. Satu-satunya perubahan §8A batch ini: No. 1 marquee → 35 detik linear; build diubah mengikuti (CSS 12s → 35s, interval JS 4000 ms → 35000 ms).
