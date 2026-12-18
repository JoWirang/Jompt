# Spesifikasi Replika — Morrow Objects House

- URL situs: https://morrowobjectshouse.example
- JENIS SITUS: Toko online / e-commerce (skincare hypochlorous acid / HOCl)
- Tanggal observasi: Kamis, 26 November 2026, 12:52–12:55 +03 (observasi visual live desktop, viewport 1919×998)
- Sumber observasi: `~/workspace/replika-website-270/inspeksi-visual-batch28-2026-11-26.md`, section "Morrow Objects House"
- Catatan: nilai hex di bawah ini adalah perkiraan visual, bukan nilai dari stylesheet.

## 1. IDENTITAS

- Nama situs: Morrow Objects House
- URL: https://morrowobjectshouse.example
- Judul halaman homepage: "Morrow Objects House | Morrow Objects House"
- Jenis situs: e-commerce skincare hypochlorous acid (HOCl). Bukan produk SaaS — tidak ada halaman pricing-plan, link sign-in, free plan, atau free trial di mana pun yang teramati.
- Tanggal observasi: 26 November 2026.

## 2. PETA SITUS

Situs banyak halaman. Halaman utama yang ditiru:

| Halaman | URL | Status saat observasi | Cara dicapai |
|---|---|---|---|
| Home | https://morrowobjectshouse.example | Live | — |
| Shop | https://morrowobjectshouse.example | Live | Link header "Shop" / tombol "Shop All" |
| About | https://morrowobjectshouse.example | Live (redirect trailing-slash dari /about) | Link header "About" |
| Journal | https://morrowobjectshouse.example | Live | Link header "Journal" |
| Contact | https://morrowobjectshouse.example | Live (redirect dari /contact) | Link footer "Contact Us" |
| Pricing | https://morrowobjectshouse.example | 404 situs | URL langsung |
| Blog | https://morrowobjectshouse.example | 404 situs | URL langsung |
| Careers | https://morrowobjectshouse.example | 404 situs | URL langsung |
| Who It Helps | https://morrowobjectshouse.example | Link terverifikasi, halaman tidak dibuka | Link header "Who It Helps" |
| Halaman 404 | (semua URL tak dikenal) | Live sebagai halaman 404 situs | — |

Halaman 404 situs: judul "Page not found - Morrow Objects House", H1 "Nothing here", teks "It looks like nothing was found at this location. Maybe try a search?" + kotak "Search…" dan tombol "Search".

Padanan yang setara:
- Pricing → /shop/ (3 produk, "Showing all 3 results"). Tidak ada nama plan, toggle billing, free plan, atau trial.
- Blog → /journal/ (9 artikel).
- Contact → /contact-us/.
- Careers → TIDAK ada pengganti. Tidak ada link jobs di header, footer, atau halaman mana pun yang teramati.

Halaman yang ter-link tapi TIDAK dibuka saat observasi (tidak direplikasi sebagai halaman, cukup link dengan catatan jujur): halaman produk individual (3 produk), /who-it-helps/, FAQ, Shipping & Returns, 30-Day Guarantee, Privacy Policy, Terms of Service, artikel Journal individual, "Subscribe & Save", "Complete Routine Bundle".

## 3. PALET WARNA (perkiraan visual)

- Latar utama: cream / off-white hangat, perkiraan #FAF6EF.
- Latar section gelap / kartu gelap: coklat gelap / hampir hitam, perkiraan #2B2118.
- Footer: coklat gelap, perkiraan #3A2A1E.
- Teks utama: coklat-hitam gelap, perkiraan #241A12.
- Teks sekunder: coklat abu-abu, perkiraan #6B5D4F.
- Aksen / tombol utama: hitam / coklat sangat gelap (pill hitam), perkiraan #1C1510.
- Aksen harga coret / badge diskon: merah/marun lembut untuk badge "Save", perkiraan #A33B2E (perkiraan visual).
- Garis pemisah: coklat muda, perkiraan #E5DCCB.
- Blok pengganti foto produk: latar cream gelap dengan label, perkiraan #EFE7D8.

## 4. TIPOGRAFI

- Font display (judul besar / H1 / H2): serif, berat medium (teramati), ukuran besar, rata kiri di sebagian besar section.
- Font isi: sans-serif, berat regular, ukuran isi biasa, line-height nyaman dibaca.
- Font label / eyebrow / chip: sans-serif kapital semua, berat medium, ukuran kecil, tracking lebar.
- Alignment: sebagian besar rata kiri; hero dan beberapa band (guarantee, newsletter) rata tengah atau rata kiri sesuai section.
- Berat font tidak ditebak di luar yang teramati; judul tidak dibuat extra-bold.

## 5. LAYOUT UMUM

- Container tengah dengan padding sisi; section bertumpuk vertikal dari atas ke bawah.
- Announcement bar gelap di paling atas; header putih sticky di bawahnya.
- Kartu produk/artikel dalam grid (3 kolom di desktop untuk produk dan artikel).
- Radius sudut: kecil–sedang pada kartu dan tombol pill (tombol berbentuk pill membulat).
- Garis pemisah tipis antar section tertentu; strip ✦ satu baris di bawah hero.
- Foto produk asli diganti blok berlabel CSS (bukan foto asli) — lihat laporan beda.

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Home (https://morrowobjectshouse.example)
1. Announcement bar
2. Header / navigasi
3. Hero
4. Strip ✦ (satu baris manfaat)
5. "WHO Morrow Objects House IS FOR"
6. "BEST SELLERS"
7. "THE SCIENCE"
8. "THE Morrow Objects House DIFFERENCE"
9. Reviews (testimoni)
10. "SAVE 15%" — "The Complete Calm Routine." (bundle)
11. "HYPOCHLOROUS ACID — AS FEATURED IN" (press)
12. "THE FINE PRINT MOST BRANDS SKIP" (tabel perbandingan)
13. Guarantee band
14. Newsletter
15. Footer

### 6.2 Shop (/shop/)
1. Announcement bar + header (sama seperti home)
2. Judul halaman shop + "Showing all 3 results"
3. Grid 3 produk
4. Footer

### 6.3 About (/about/)
1. Announcement bar + header
2. Eyebrow "ABOUT US", H1 "Born from the biology inside you.", intro
3. Statistik (4 angka)
4. "OUR ORIGIN — The question that started it all." + quote
5. "Made in the USA", "Metal-Free Packaging", "No Unnecessary Ingredients"
6. "WHAT WE STAND FOR — Three principles. Non-negotiable."
7. "THE Morrow Objects House DIFFERENCE — Why the details matter."
8. "OUR COMMITMENT — We want to earn your trust." + tombol "Shop the Collection"
9. "30-Day Satisfaction Guarantee", "Real Human Support", "Made in the USA", "Transparent Ingredients"
10. Footer

### 6.4 Journal (/journal/)
1. Announcement bar + header
2. H1 "The Journal", subtext, "VOLUME I 2026"
3. Filter + kotak "Search articles..."
4. Daftar 9 artikel (01–09)
5. Tombol "Load more articles"
6. Blok newsletter "The science, in your inbox."
7. Footer

### 6.5 Contact (/contact-us/)
1. Announcement bar + header
2. Eyebrow "CONTACT US", H1 "We're here for your skin.", intro
3. Kartu kontak: EMAIL, SUPPORT HOURS, QUICK ANSWERS
4. Form kontak ("Tell us what's on your mind.")
5. "BEFORE YOU WRITE — Many answers are already here." (link FAQ)
6. Footer

### 6.6 Halaman 404
1. Announcement bar + header
2. H1 "Nothing here", teks 404, kotak "Search…" + tombol "Search"
3. Footer

## 7. PER SECTION

### 7.1 Announcement bar (semua halaman)
Teks: "Free shipping on orders $30+ | First order — use code BLOOME10 for 10% off | Shop now →". Bar gelap di atas header.

### 7.2 Header / navigasi
- Logo: "Morrow Objects House*" (wordmark, kiri).
- Link tengah: "Shop", "Who It Helps", "Journal", "About".
- Kanan: ikon shopping-bag dan tombol pill hitam "Shop All".
- Tidak ada link sign-in / akun.
- Saat scroll: announcement bar bergeser menjauh, header putih tetap sticky di atas.

### 7.3 Hero (home)
- Eyebrow: "POWERED BY HYPOCHLOROUS ACID"
- H1: "Your body makes this. We perfect it."
- Subtext (seperti ditampilkan, terpotong di tampilan live): "Made with the highest HOCl concentrations formulated for facial skincare — matched to the pH of heal…" — kelanjutannya tidak tercatat; replika memakai teks itu apa adanya.
- Tombol: "Shop Morrow Objects House" dan "See the science →"
- Rating: "★★★★★ 4.9 stars 2,400+ verified reviews"
- Stat chip: "HIGHEST HOCL CONCENTRATION 0.05% — Face formula concentration"
- Gambar hero: botol Morrow Objects House amber di latar cream (di replika diganti blok berlabel CSS).

### 7.4 Strip ✦ (home, di bawah hero)
Satu baris teks: "Highest Concentration Formulas ✦ pH 5.7 — Matched to Healthy Skin ✦ Stable for Months, Not Days ✦ 30-Day Satisfaction Guarantee ✦ Dermatologist Tested". Gerakannya TIDAK teramati — replika statis, jangan klaim marquee.

### 7.5 "WHO Morrow Objects House IS FOR" (home)
- H2: "Finally. A formula that works the way your skin does."
- 6 kartu use-case:
  1. ROSACEA — "My face no longer controls my day."
  2. ACNE + BREAKOUTS — "Breakouts clear before they ever fully form."
  3. SENSITIVE SKIN — "My skin finally tolerates something."
  4. BLEPHARITIS + DRY EYES — "My eyelids stopped itching after two days."
  5. POST-PROCEDURE — "My esthetician told me to keep this on hand."
  6. AGING + NECK TEXTURE — "The area I always forget finally gets attention."
- Tombol: "Shop Daily Calm Mist →" (×4), "Shop Lash + Lid Rescue →", "Shop Lift + Calm Serum →".

### 7.6 "BEST SELLERS" (home)
- H2: "Purpose-built for every use case." Link "View all products →".
- 3 produk (harga persis seperti tertulis; mata uang ditampilkan sebagai "$"):
  1. Daily Calm Mist / Face & Spray — $27.99 → $22.00, badge "Save 21%", tombol "Add to Cart".
  2. Lift + Calm Serum — $29.99 → $24.00, badge "Save 20%", tombol "Add to Cart".
  3. Lash + Lid Rescue — $24.99 → $19.00, badge "Save 24%", tombol "Add to Cart".

### 7.7 "THE SCIENCE" (home)
- H2: "Why hypochlorous acid works when nothing else does."
- Statistik:
  - "0.05% — HOCl concentration in face formulas — the Verify with supporting evidence or revise." [sic — frasa ini muncul verbatim di teks halaman live; tulis persis, jangan diperbaiki]
  - "5.7 — Formula pH — identical to healthy skin. Zero barrier disruption"
  - "6mo+ — Shelf stability via metal-free packaging — competitors last days"
  - "3 — Purpose-built formulas: face + body, face + neck, and eyes"
- Kartu gelap: "100% — Preservative-free. No alcohol. No synthetic antimicrobials."

### 7.8 "THE Morrow Objects House DIFFERENCE" (home)
- H2: "Three things that set Morrow Objects House apart."
- "01 Highest Concentration", "02 Matched to Your Skin", "03 Stable for Months". Detail isi ketiga poin tidak tercatat kata per kata di luar judulnya — jangan dikarang.

### 7.9 Reviews (home)
- "4.9 ★★★★★ From 2,400+ verified reviews", carousel dengan panah "‹" "›".
- 3 reviewer tercatat (semuanya 5 bintang):
  - Kathryn F. — Verified Purchase · Daily Calm Mist — ROSACEA
  - Sarah M. — Verified Purchase · Lift + Calm Serum — SENSITIVE SKIN
  - Jason L. — Verified Purchase · Lash + Lid Rescue — BLEPHARITIS
- Isi kutipan tiap reviewer tidak tercatat kata per kata — jangan dikarang. Auto-advance TIDAK teramati.

### 7.10 "SAVE 15%" — bundle (home)
- H2: "The Complete Calm Routine."
- "Your complete AM & PM skincare routine in three steps."
- Checklist: "Daily Calm Mist — Morning & Evening reset", "Lift + Calm Serum — Face and neck glow layer", "Lash + Lid Rescue — Daily eye health support".
- "$55" (was "$65"), "Save $10"; tombol "Add Bundle to Cart".
- "Or subscribe for 15% off every order. Cancel anytime."
- Catatan: bundle ini TIDAK muncul di /shop/ (shop hanya menampilkan 3 produk).

### 7.11 "HYPOCHLOROUS ACID — AS FEATURED IN" (home)
- Nama media: Allure, Byrdie, Harper's Bazaar, Glamour, InStyle, Marie Claire.
- Quote pers yang diatribusikan ke CLEVELAND CLINIC, HEALTHLINE, REAL SIMPLE, REFINERY29, masing-masing dengan "Read article →". Isi kutipan pers tidak tercatat kata per kata — jangan dikarang.

### 7.12 "THE FINE PRINT MOST BRANDS SKIP" (home)
- H2: "Hypochlorous acid isn't one-size-fits-all."
- Tabel perbandingan "Most HOCl Sprays" vs "Morrow Objects House", antara lain: "Diluted to ~0.01% — barely active" dan "Loses potency in days" (Most HOCl Sprays) vs "Formulated up to 0.05% — the highest available for facial use" dan "Stays active for 6+ months on your shelf" (Morrow Objects House). Baris tabel lainnya tidak tercatat kata per kata — jangan dikarang.

### 7.13 Guarantee band (home)
- H2: "Try it for 30 days. If your skin disagrees, we refund you." Link "Shop with confidence".

### 7.14 Newsletter (home)
- H2: "Skincare intel worth opening."
- "Join 18,000+ readers who get science-backed skincare insights, early access to new products, and exc…" (terpotong di tampilan live — kelanjutannya tidak tercatat).
- Field email placeholder "hello@morrowobjectshouse.example", tombol "Get 10% Off".
- Catatan (tulis persis, jangan perbaiki): "After Submiting Please Check Your Mail For The Discount Code." [sic]

### 7.15 Footer (semua halaman)
- Latar coklat gelap. Logo "Morrow Objects House*".
- "Your body makes hypochlorous acid. We perfect it — for face, neck, eyes and body."
- "Instagram", "Facebook" (link ikon).
- Kolom SHOP: "Daily Calm Mist", "Lift + Calm Serum", "Lash + Lid Rescue", "Complete Routine Bundle", "Subscribe & Save".
- Kolom LEARN: "Who Morrow Objects House Helps", "Journal", "FAQ", "About Us".
- Kolom SUPPORT: "Shipping & Returns", "30-Day Guarantee", "Contact Us", "Privacy Policy", "Terms of Service".
- Bawah: "© 2026 Morrow Objects House. All rights reserved." dan "Made with care for your skin."
- TIDAK ada email / telepon / alamat di footer.

### 7.16 Shop (/shop/)
- "Showing all 3 results".
- (i) "Morrow Objects House Hypochlorous Acid Face & Spray, 0.05%, (4 Ounces)" — "Clears breakouts, calms redness, and Helps support and strengthen the skin barrier every single day." (nama marketing: "Daily Calm Mist") — $27.99 → $22.00, "Save 21%".
- (ii) "Morrow Objects House Hypochlorous Acid Face & Neck Serum, 0.05% (1.7 Ounces)" — "Firms, brightens and soothes from cheekbone to collarbone…" (nama marketing: "Lift + Calm Serum") — $29.99 → $24.00, "Save 20%".
- (iii) "Morrow Objects House Hypochlorous Acid Eyelid & Lash Solution, 0.02% (1.7 Ounces)" — "The only HOCl formula made for eyes. Soothes blepharitis and Helps support healthier-looking lashes." (nama marketing: "Lash + Lid Rescue") — $24.99 → $19.00, "Save 24%".
- Dropdown sort di /shop/ ada di halaman tapi perilakunya tidak terverifikasi — jangan dikarang.

### 7.17 About (/about/)
- Eyebrow "ABOUT US"; H1 "Born from the biology inside you."
- Intro: "Morrow Objects House was built on a simple realisation: your body already makes the most powerful skincare ingredient on earth. We just learned how to stabilise it — and put it in a bottle."
- Statistik:
  - "0.05% — Highest-concentration stable HOCl formula on the market"
  - "5.7pH — Formulated to match healthy skin's natural pH exactly"
  - "4-6 ingredients — Everything our formulas need — nothing they don't"
  - "30 days — Every product guaranteed — no exceptions, no conditions"
- Section: "OUR ORIGIN — The question that started it all."; quote "Your body already knows how to heal. We just made sure you never run out." — The idea behind Morrow Objects House; "Made in the USA", "Metal-Free Packaging", "No Unnecessary Ingredients".
- "WHAT WE STAND FOR — Three principles. Non-negotiable." ("01 Honest Concentration", "02 Genuine Gentleness", "03 Real Accountability").
- "THE Morrow Objects House DIFFERENCE — Why the details matter."
- "OUR COMMITMENT — We want to earn your trust."; tombol "Shop the Collection"; "30-Day Satisfaction Guarantee", "Real Human Support", "Made in the USA", "Transparent Ingredients".
- INKONSISTENSI INTERNAL (dokumentasikan apa adanya, jangan "perbaiki"): About menyatakan "We formulate at 0.05% for face and body and 0.05% for eyes", sementara homepage dan shop memberikan formula mata sebagai 0.02%.

### 7.18 Journal (/journal/)
- H1 "The Journal"; "Science, routines, and the truth about your skin."; "VOLUME I 2026".
- Filter: "All Articles", "Eyelid", "Hypochlorous acid", "Uncategorized"; kotak "Search articles...".
- 9 artikel (bernomor 01–09), September–November 2026, 4–8 min read:
  1. Feature: "Calming Spray for Redness Relief: A Gentle Way to Soothe Irritated Skin" (November 2026)
  2. "Soothing Spray for Sensitive Skin…" (4 min)
  3. "Best Soothing Facial Spray for Sensitive, Dry, and Irritated Skin" (8 min)
  4. "Eye & Lash Care Spray: Benefits for Sensitive Eyes" (8 min)
  5. "Blepharitis Eyelid Solution…" (6 min)
  6. "Eyelid And Lash Cleanser…" (8 min)
  7. "Gentle Skincare for Sensitive Skin…" (7 min)
  8. "Best Soothing Facial Spray for Calm, Comfortable, and Hydrated Skin" (8 min)
  9. "How Hypochlorous Acid Face Spray Can Help Calm Sensitive Skin" (7 min)
- Masing-masing dengan "Read article →". Tombol "Load more articles".
- Blok newsletter: H2 "The science, in your inbox." — "New research, condition deep-dives, and routine guides — twice a month. No sales emails. No fluff." Field "Your email address", tombol "Subscribe", "No sales emails. Unsubscribe any time."

### 7.19 Contact (/contact-us/)
- Eyebrow "CONTACT US"; H1 "We're here for your skin."
- "Questions about your order, your skin, or our formulas — we'd love to hear from you. Real people, real answers."
- "We respond to every message. Our team reads and replies to every enquiry within 24 hours on business days. No bots, no templates — just honest answers."
- Kartu kontak:
  - "EMAIL — hello@morrowobjectshouse.example — For order enquiries, returns, and general questions — Send an email →"
  - "SUPPORT HOURS — Mon – Fri, 9am – 5pm MT — We aim to respond within 24 hours on business days"
  - "QUICK ANSWERS — Visit our FAQ — Browse FAQ →"
- Form kontak (hanya diamati, TIDAK diisi): H2 "Tell us what's on your mind." Field — "FIRST NAME*" (placeholder "Jane"), "LAST NAME*" ("Smith"), "EMAIL ADDRESS*" ("hello@morrowobjectshouse.example"), "ORDER NUMBER (optional)" ("e.g. #1234"), "SUBJECT*" dropdown ("—Please choose an option—"; opsi: "Order status or tracking", "Return or refund request", "Subscription change or cancellation", "Product question or recommendation", "Damaged or missing item", "Wholesale or retail enquiry", "Press or partnership", "Other"), "MESSAGE*" ("Tell us what's going on — the more detail you share, the faster we can help."), tombol "Send Message".
- Catatan: "By submitting this form, you agree to our Privacy Policy. We will never share your information with third parties."
- H2 "BEFORE YOU WRITE — Many answers are already here." dengan link FAQ: "How does Subscribe & Save work? →", "What is your return policy? →", "How do I track my order? →", "Can I use Morrow Objects House on sensitive skin? →", "What makes HOCl different from other skincare? →".
- Tidak ada nomor telepon yang ditampilkan.

### 7.20 Halaman 404
- Judul "Page not found - Morrow Objects House", H1 "Nothing here", "It looks like nothing was found at this location. Maybe try a search?" + kotak "Search…" dan tombol "Search".

### 7.21 Cart drawer
- Hanya dibaca dari data halaman ("Your Cart (0)", "Your cart is empty.", "Continue Shopping") — tidak dibuka. Perilaku buka/tutup tidak terverifikasi.

## 8. KOMPONEN & INTERAKSI

- Announcement bar bergeser menjauh saat scroll; header putih tetap sticky.
- Section/konten halaman muncul saat halaman di-scroll (scroll-reveal).
- Carousel testimoni punya kontrol panah "‹" "›"; auto-advance TIDAK teramati; panah tidak diklik.
- Strip ✦ ada sebagai satu baris teks; gerakannya tidak teramati.
- Angka/statistik (4.9, 2,400+, 0.05%, 5.7, 6mo+) tampak statis; tidak ada animated counter yang teramati.
- Filter Journal, kotak "Search articles...", tombol "Load more articles", dropdown sort /shop/: ada di halaman, perilakunya tidak terverifikasi (tidak diklik/diisi).
- Form newsletter (home + Journal) dan form kontak: hanya diamati, TIDAK diisi/dikirim.
- Hover state: tidak diuji saat observasi.

### §8A

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Announcement bar bergeser menjauh saat scroll, header putih tetap sticky di atas | Scroll | Announcement bar keluar dari tampilan saat halaman di-scroll; header putih tetap terlihat di atas | tidak tercatat | V |
| 2 | Section/konten halaman muncul saat di-scroll (scroll-reveal) | Scroll | Section ter-render/muncul saat masuk viewport ketika halaman di-scroll dari atas ke bawah | 600ms ease (opacity + transform translateY 24px — scroll-reveal, inline <style> homepage) | V |
| 3 | Strip ✦ di bawah hero bergerak (marquee/ticker) | Otomatis / scroll | Strip ada sebagai satu baris teks; gerakannya tidak teramati | tidak tercatat | B |
| 4 | Carousel testimoni berganti slide lewat panah "‹" "›" | Klik panah | Panah ada di halaman; transisi slide tidak teramati (panah tidak diklik) dan auto-advance tidak teramati | tidak tercatat | B |
| 5 | Efek hover pada tombol, kartu, dan link | Hover | Tidak diuji saat observasi | 200ms (background) / 150ms (transform) tombol pill; 250ms (transform + box-shadow) kartu produk (.product-card) | B |
| 6 | Cart drawer terbuka/tertutup | Klik ikon shopping-bag | Isi drawer hanya dibaca dari data halaman ("Your Cart (0)", "Your cart is empty."); drawer tidak dibuka | 250ms ease (opacity + visibility, overlay mini-cart .hs-mini-cart-overlay, inline <style> homepage) | B |
| 7 | Feedback submit form newsletter dan form kontak | Submit form | Form hanya diamati; tidak ada form yang diisi atau dikirim, jadi pesan sukses/error tidak terverifikasi | tidak tercatat | B |
| 8 | Filter Journal, pencarian artikel, "Load more articles", dan dropdown sort di /shop/ mengubah isi halaman | Klik / ketik | Kontrol ada di halaman; perilakunya tidak terverifikasi (tidak diklik/diisi) | tidak tercatat | B |
| 9 | Loader / preloader saat load halaman | Load halaman | Tidak ada loader yang teramati; semua halaman langsung ter-render | tidak tercatat | X |
| 10 | Video autoplay / pemutaran video | Load halaman | Tidak ada elemen video, tombol play, autoplay, atau durasi video di halaman mana pun yang teramati | tidak tercatat | X |
| 11 | Animated counter / count-up angka statistik | Scroll ke section statistik | Angka/statistik tampak statis di setiap tampilan; tidak ada animated counter yang teramati | tidak tercatat | X |

Terdokumentasi: 2 gerakan. Belum teramati: 9 gerakan/elemen.

## 9. ALUR

- Alur belanja (teramati sebagian): pilih produk di home/shop → "Add to Cart" → cart drawer ("Your Cart (0)" saat kosong). Checkout dan pembayaran tidak teramati; tidak ada pembelian yang dilakukan.
- Alur langganan: hanya disebutkan sebagai "Subscribe & Save" / "subscribe for 15% off every order. Cancel anytime." — tidak ada harga langganan yang ditampilkan di halaman mana pun yang teramati.
- Alur kontak: isi FIRST NAME → LAST NAME → EMAIL ADDRESS → ORDER NUMBER (opsional) → SUBJECT (dropdown) → MESSAGE → "Send Message". Form tidak diisi/dikirim saat observasi.
- Alur newsletter: isi email → "Get 10% Off" (home) / "Subscribe" (Journal). Form tidak diisi/dikirim saat observasi.
- Alur pencarian 404: ketik di kotak "Search…" → tombol "Search". Tidak dijalankan saat observasi.

## 10. RESPONSIF

- Hanya viewport desktop (1919×998) yang teramati. Layout mobile/tablet tidak terverifikasi — jangan ditebak; di build dipakai layout responsif sederhana (grid mengecil, nav membungkus) dengan catatan bahwa perilaku mobile asli tidak tercatat.

## 11. YANG TIDAK ADA

- TIDAK ada loader / preloader di situs.
- TIDAK ada elemen <video> di situs (home, /about, /journal, /shop, /contact-us, halaman 404).
- TIDAK ada cookie banner / pop-up / modal di halaman mana pun yang teramati.
- TIDAK ada halaman pricing-plan, nama plan, toggle billing, free plan, atau free trial.
- TIDAK ada halaman blog (/blog 404) atau careers (/careers 404); tidak ada pengganti careers.
- TIDAK ada link sign-in / akun.
- TIDAK ada email, telepon, atau alamat di footer; TIDAK ada nomor telepon di mana pun di situs.
- TIDAK ada harga langganan yang ditampilkan di halaman mana pun yang teramati.
- TIDAK ada bundle "Complete Routine Bundle" di /shop/ (hanya di homepage).
- TIDAK ada preview gambar yang digenerate untuk replika ini (atas perintah Jo 25 Nov 2026).

## 12. YANG BELUM PASTI

- Kelanjutan subtext hero yang terpotong ("…matched to the pH of heal…") tidak tercatat.
- Kelanjutan teks newsletter homepage ("…and exc…") tidak tercatat.
- Isi kutipan tiap reviewer testimoni tidak tercatat kata per kata.
- Isi kutipan pers (CLEVELAND CLINIC, HEALTHLINE, REAL SIMPLE, REFINERY29) tidak tercatat kata per kata.
- Detail isi ketiga poin "THE Morrow Objects House DIFFERENCE" di luar judulnya tidak tercatat kata per kata.
- Baris tabel perbandingan selain yang dikutip di §7.12 tidak tercatat kata per kata.
- Halaman produk individual, /who-it-helps/, FAQ, Shipping & Returns, 30-Day Guarantee, Privacy Policy, Terms of Service, dan artikel Journal individual tidak dibuka.
- Perilaku klik: panah carousel testimoni, filter/sort/pencarian Journal dan /shop/, "Load more articles", link "Shop now →", "See the science →", "Read article →", "Shop with confidence", link Instagram/Facebook, hover state, cart drawer, dan submit form — semuanya tidak terverifikasi.
- Apakah strip ✦, announcement bar, atau elemen apa pun adalah marquee yang bergerak — gerakannya tidak teramati.
- Layout mobile/tablet tidak terverifikasi.
- Warna hex adalah perkiraan visual, bukan nilai dari stylesheet.
