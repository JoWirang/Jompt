# SPESIFIKASI REPLIKA — Pebble Craft One

- URL: https://pebblecraftone.example
- JENIS SITUS: Toko online / e-commerce daging pasture-raised (daging sapi, ayam, babi, domba)
- Tanggal observasi: 27 Nov 2026 (10:52–10:53 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Pebble Craft One
- URL: https://pebblecraftone.example (tanpa redirect)
- Judul tab homepage: "Grass-Fed & Pasture-Raised Meats Delivered | Pebble Craft One"
- Bahasa: Inggris.
- Jenis: toko online daging pasture-raised — corn-free, soy-free, dikirim beku ke depan pintu.

## §2. PETA SITUS

- / (homepage).
- /pricing — 404 bermerek (satu 404 bersama dengan /about, /blog, /careers).
- /about — 404 bermerek (satu 404 bersama). Catatan: nav header memang menaut ke "About Us", tapi URL /about langsung adalah 404; tautan nav TIDAK diklik.
- /blog — 404 bermerek (satu 404 bersama). Catatan: homepage menampilkan posting blog + tautan "VIEW ALL POSTS", tapi URL /blog langsung adalah 404; tautan TIDAK diklik.
- /contact — 404 polos BERBEDA (tanpa merek, tanpa header/footer).
- /careers — 404 bermerek (satu 404 bersama).
- Navigasi header: kiri "Shop", "About Us", "The Farm", "FAQs", "Blog", "Build-A-Box"; tengah wordmark "Pebble Craft One"; kanan 3 tombol ikon sage bulat — search, account ("My Account"), cart ("Open cart"). Skip link ada di struktur ("Skip to navigation", "Skip to footer", "Skip to content") — TIDAK diklik.

## §3. DESAIN GLOBAL

- Latar: krem / off-white (#F5F0E6 perkiraan) untuk header dan konten; sage / hijau-abu (#9CAF88 perkiraan) untuk announcement bar dan aksen; putih untuk kartu.
- Teks: hitam / coklat gelap di atas krem; huruf kapital untuk label section.
- Font: sans-serif bersih untuk isi; serif untuk sebagian heading.
- Layout: konten tengah dengan lebar maksimum; grid produk 4 kolom.
- Radius sudut: kecil untuk tombol dan kartu.

## §4. HEADER / NAVIGASI / ANNOUNCEMENT

- Announcement bar (sage): "Our warehouse will be closed through 11/30. Happy Thanksgiving!" Bar ini TIDAK sticky — hilang setelah scroll dimulai.
- Header (krem) di bawah announcement bar: nav kiri, wordmark "Pebble Craft One" di tengah, 3 ikon sage bulat kanan (search, account, cart). Header STICKY — tetap terlihat di atas viewport di setiap screenshot saat scroll sebelum pop-up muncul; setelah pop-up muncul pun header tetap terlihat di atas halaman yang meredup.
- Pop-up survey — TIDAK ada saat load pertama maupun beberapa langkah scroll awal; muncul sendiri sekitar langkah scroll ke-6 (area reviews/comparison), tanpa klik:
  - Dialog modal di tengah ("POPUP Form" di struktur), tombol tutup "×" kanan atas (TIDAK diklik).
  - Latar: foto sapi hitam di padang rumput di bawah langit biru berawan.
  - H1 (satu-satunya H1 di halaman, ada di DALAM dialog): "Answer one quick question for 10% off your first order."
  - Pertanyaan: "What's most important to you when you're buying meat?"
  - 6 tombol jawaban: "Corn-Free", "Soy-Free", "Regenerative", "Pasture-Raised", "Product of USA", "Something Else..."
  - MEMBLOKIR scroll visual: scroll lanjutan TIDAK menggerakkan viewport; halaman di belakang meredup.
  - Setelah reload, pop-up langsung hadir di tampilan yang sama (posisi scroll dipulihkan) dan tetap memblokir scroll.
- TIDAK ADA loader dan TIDAK ADA cookie banner.

## §5. URUTAN SECTION HOMEPAGE

1. Announcement bar — "Our warehouse will be closed through 11/30. Happy Thanksgiving!"
2. Header — seperti §4.
3. Trust line — "Trusted by families across America" (h3) / "★★★★★" / "100,000+ orders shipped, 4,000+ five-star reviews."
4. Hero Black Friday — "BLACK FRIDAY DEALS" / "24 Hours Only" / "Free shipping on orders over $300, plus buy 2, get 2 free chicken wings." / "Today only, no code required." / tombol "SHOP NOW". Small print: "Free shipping on orders of $300+ within the contiguous US. Offers can't be combined with other disco…" (TERPOTONG).
5. Best Sellers — intro "Corn-free, soy-free, pasture-raised meat. Shipped frozen, straight to your doorstep" / tautan "SHOP BEST SELLERS". 4 produk (lihat §6/§7).
6. Perbandingan ayam — "Pebble Craft One vs. store-bought organic chicken" (h2). Ayam Pebble Craft One: deep pink, lebih ramping, burung berjalan/foraging harian; store-bought: pucat, oversized, white striping. "Lab results highlights": "Less polyunsaturated fat", "Better omega ratio", "More DHA", "More iron". Catatan: "Independent lab testing by Edacious: Pebble Craft One chicken thigh compared with conventional retail". Tautan "SEE THE FULL LAB RESULTS →", "SHOP CHICKEN →".
7. Shop by Protein Type — 4 tile (lihat §7).
8. "What customers are saying..." (h2) — carousel review dengan tombol "Previous slide" / "Next slide" (TIDAK diklik). Sekitar 21 ekstrak review bintang 5 — hanya nama + produk yang terverifikasi (lihat §7); isi review TERPOTONG.
9. Tabel perbandingan — "See exactly how we compare to the “organic” chicken in your grocery store." (h2). Kolom "Pebble Craft One" / "USDA ORGANIC" / "NON-ORGANIC", 6 baris (lihat §7). Footnote: "USDA Organic and conventional practices vary by producer." Tautan "SHOP CHICKEN".
10. FAQ — "WHAT YOU NEED TO KNOW" (h2) / "Frequently Asked Questions" (h2). 11 pertanyaan collapsed (jawaban TIDAK terverifikasi). Tautan "MORE ANSWERS →".
11. "A NOTE FROM ROB" — catatan dari Rob McDaniel, "Founder, Pebble Craft One". Paragraf TERPOTONG (ringkasan: keluarga memulai Pebble Craft One 2012 dengan tujuan beternak daging paling bersih; belasan tahun kemudian hewan diternak di padang terbuka dan bisnis bermitra dengan peternakan lain; ia mengundang pertanyaan dan berharap pembaca merasakan bedanya).
12. The Farm — "at Pebble Craft One", "MURRIETA, CALIFORNIA". Membership-based, certified organic u-pick farm dan ruang komunitas. Tautan "SCHEDULE A TOUR→".
13. Blog — 3 posting, semua "By Alexandra Rains" (lihat §7). Tautan "VIEW ALL POSTS".
14. Marquee strip — "4,000+" / "★★★★★" / "REVIEWS" / "BORN, RAISED AND HARVESTED IN THE USA" berulang; badge melingkar "THE Pebble Craft One STANDARD" dan "NUTRITIOUS / HUMANE".
15. Footer — lihat §9.
- CATATAN JUJUR: seksi bawah homepage (FAQ, Rob, farm, blog, marquee, footer) TIDAK terlihat visual di tab homepage setelah pop-up muncul — isinya dari page text; footer juga terlihat visual di keempat halaman 404 bermerek.

## §6. HARGA & STATISTIK

- Harga (hanya 4 produk Best Sellers): Bone-In Ham "From $67.00" (LOW INVENTORY, 4.41 stars 17 reviews); Ground Pork Italian Sausage "$17.99" (4.81, 32); Ribeye Steak "$29.89" (4.20, 60); Beef Short Ribs "$79.00" (4.75, 4).
- Juga: "Free shipping on orders over $300" / "Free shipping on orders of $300+".
- Statistik: "100,000+ orders shipped, 4,000+ five-star reviews."; marquee "4,000+" / "★★★★★" / "REVIEWS"; "BORN, RAISED AND HARVESTED IN THE USA".
- TIDAK ADA harga lain di homepage.

## §7. DETAIL HOMEPAGE

- Best Sellers (4 produk):
  - "Bone-In Ham" — "LOW INVENTORY" — "Pasture-raised, bone-in, sugar-free, and naturally smoked to perfection" — "4.41 stars 17 reviews" — "From $67.00". Kontrol "QUICK BUY" (TIDAK diklik).
  - "Ground Pork Italian Sausage" — "Pre-seasoned with Italian herbs and ready to go. Use it in pasta or meatballs." — "4.81 stars 32 reviews" — "$17.99".
  - "Ribeye Steak" — "The most marbled steak in the lineup, with fat woven through the muscle and a bold flavor." — "4.20 stars 60 reviews" — "$29.89".
  - "Beef Short Ribs" — "Bone-in, best braised long and slow for tender, fall-off-the-bone meat." — "4.75 stars 4 reviews" — "$79.00".
- Shop by Protein Type (4 tile):
  - "Pasture Raised Beef" — "Grass-fed and grass-finished California beef. Corn-free and soy-free." — "SHOP BEEF →"
  - "Pastured Chicken" — "Pasture-raised in mobile coops. Organic feed, no corn, soy or vaccines." — "SHOP CHICKEN"
  - "Pastured Pork" — "100% pasture raised pork. No corn, soy, no vaccines. No confinement." — "SHOP PORK →"
  - "Pastured Lamb" — "Grass-fed and grass-finished lamb raised on lush pasture. No corn, no soy." — "SHOP LAMB →"
- Review carousel — nama + produk yang terverifikasi (isi review TERPOTONG, JANGAN dikarang): "Katja" / "Filet Mignon"; "Anonymous" / "Wild King Salmon"; "Anonymous" / "Marrow Bones"; "scott" / "Pork Bratwurst"; "Chrissy R." / "Chicken Bones"; "Anonymous" / "Ground Beef Patties"; "Randi B." / "Canadian Bacon"; "Deb" / "Pork Bratwurst"; "Diana" / "Ground Beef 85/15"; "Anonymous" / "Chicken Breast Tenders"; "Diana" / "Beef Chuck Roast"; "Anonymous" / "Maple Bacon Ends"; "Emily L." / "Standing Prime Rib Roast"; "Shelli H." / "Chicken Drumsticks"; "Anonymous" / "Boneless Skinless Chicken Thighs"; "Chrissy R." / "Ground Italian Beef"; "Chrissy R." / "Beef Bones"; "Chrissy R." / "Grass Fed Beef Liver"; "Chrissy R." / "Ground Beef 85/15"; "Randall S." / "Maple Cured Bacon".
- Tabel perbandingan (6 baris):
  - "LOCATION": "Moved to fresh grass daily" / "Minimal 'outdoor access'" / "Raised indoors"
  - "FEED": "Organic - no corn or soy" / "Organic corn and soy" / "GMO corn and soy"
  - "ANTIBIOTICS": "Never" / "Never" / "Yes"
  - "VACCINES": "None" / "Yes" / "Yes"
  - "GMO'S": "None" / "None" / "Typically used"
  - "SOURCE": "Our farm in Coolidge, TX" / "Can vary" / "Can vary"
- FAQ — 11 pertanyaan collapsed (jawaban TIDAK terverifikasi): "Do you ship nationwide?"; "Is your farm organic?"; "How much is shipping?"; "What do you feed your chickens?"; "What makes Pebble Craft One chicken different?"; "Do you vaccinate your animals?"; "Is the meat fresh or frozen?"; "Do you use bleach or chlorine to process your chicken?"; "Is your beef 100% grass-fed AND grass-finished?"; "Where are your animals raised?"; "What is the Pebble Craft One Standard?"
- Blog — 3 posting "By Alexandra Rains": "How to Cook a Pasture-Raised Turkey: Chef Austin's 4-Step Guide" — "October 21, 2026"; "Raised on Grass, With Love: 24 Hours at Avenales Ranch" — "August 05, 2026"; "The Ultimate Guide to Meat & Egg Labels: What "Grass-Fed," "Pasture-Raised," "Free-Range," and "Orga…" (judul TERPOTONG) — "August 03, 2026".
- Homepage TIDAK PUNYA H1 di konten utama — satu-satunya H1 ada di dalam pop-up survey. Karena itu index.html TIDAK dibangun dengan tag <h1>; headline hero "BLACK FRIDAY DEALS" dibangun sebagai teks besar BUKAN h1.

## §8. SUBPAGE

- /pricing + /about + /blog + /careers — SATU 404 bermerek bersama (tanpa redirect; judul tab "404 Not Found – Pebble Craft One"):
  - H1: "Oops, something isn’t working."
  - Teks: "This page does not exist."
  - Tombol: "RETURN TO HOME" (TIDAK diklik).
  - 404 bermerek: header + announcement bar + footer yang sama seperti homepage, latar sage, diikuti marquee yang sama dan footer penuh.
  - Announcement bar di halaman ini berbunyi: "BLACK FRIDAY - FREE SHIPPING ON ORDERS OVER $300 + BUY 2, GET 2 FREE CHICKEN WINGS - no code required".
- /contact — 404 polos BERBEDA (tanpa redirect; judul tab "404 Not Found" TANPA suffix "– Pebble Craft One"):
  - TANPA H1. Latar putih, ikon segitiga peringatan kuning, teks "Something went wrong.", heading h3 "What happened?", teks "404 Not Found", heading h3 "What can I do?", tautan bullet "Return to the previous page." (TIDAK diklik).
  - TANPA header, navigasi, marquee, atau footer situs.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header sticky | Scroll | Header krem (wordmark "Pebble Craft One" di tengah, nav kiri, 3 ikon sage kanan) tetap terlihat di atas viewport di setiap screenshot saat scroll sebelum pop-up muncul | 0,3 detik ease (showCompactHeader/hideCompactHeader) | Terverifikasi |
| 2 | Announcement bar hilang saat scroll | Scroll | Announcement bar sage "Our warehouse will be closed through 11/30. Happy Thanksgiving!" hanya terlihat di atas halaman; hilang dari pandangan setelah scroll dimulai | tidak tercatat | Terverifikasi |
| 3 | Pop-up survey muncul saat scroll | Scroll | Pop-up "Answer one quick question for 10% off your first order." TIDAK ada saat load pertama; muncul sendiri sekitar langkah scroll ke-6 (area reviews/comparison), tanpa klik | tidak tercatat | Terverifikasi |
| 4 | Pop-up memblokir scroll visual | Scroll | Setelah pop-up muncul, percobaan scroll (termasuk 2× scroll 1 layar penuh) TIDAK menggerakkan viewport — halaman di belakang meredup dan tengahnya tertutup dialog | tidak tercatat | Terverifikasi |
| 5 | Pop-up muncul lagi segera setelah reload | Reload | Setelah reload, pop-up langsung hadir di tampilan yang sama (posisi scroll dipulihkan ke area reviews/comparison) dan tetap memblokir scroll | tidak tercatat | Terverifikasi |
| 6 | Marquee strip bergerak | Load / scroll | Strip marquee "4,000+ ★★★★★ REVIEWS / BORN, RAISED AND HARVESTED IN THE USA" terlihat sebagai teks berulang; gerakannya TIDAK terukur sebagai gerakan yang teramati | marquee speed 50 (data-marquee-speed=50, ticker.js) | BELUM terverifikasi |
| 7 | Carousel review auto-advance / geser | Scroll / waktu | Carousel "What customers are saying..." punya tombol "Previous slide" / "Next slide" yang TIDAK diklik; gerakan geser TIDAK terverifikasi | 0,6 detik cubic-bezier(.36,.66,.04,1) (transform); opacity 0,2–0,5 detik | BELUM terverifikasi |
| 8 | Jawaban FAQ 11 pertanyaan | Klik | 11 pertanyaan FAQ semuanya collapsed dan TIDAK diklik — jawabannya TIDAK terverifikasi | tidak tercatat | BELUM terverifikasi |
| 9 | Pemicu / waktu muncul pop-up survey | Scroll / waktu | Apakah pop-up dipicu kedalaman scroll atau jeda waktu TIDAK terukur — hanya terlihat absen saat load dan hadir sejak sekitar langkah scroll ke-6 | tidak tercatat | BELUM terverifikasi |
| 10 | Form newsletter footer di-submit | Isi | Field email "Your email" + tombol "SIGN UP" di footer TIDAK diisi / dikirim — hasil submit TIDAK terverifikasi | tidak tercatat | BELUM terverifikasi |
| 11 | Animasi fade-in saat load / scroll | Load / scroll | Tidak ada gerakan fade-in yang terlihat jelas di screenshot; tidak bisa dikesampingkan dari foto diam | 0,7 detik ease-in-out (hero); headingFade 2 detik linear; fadeInUp 0,2–0,8 detik | BELUM terverifikasi |
| 12 | Loader / splash screen | Load | Tidak ada spinner, progress bar, atau layar loading saat load pertama maupun reload | Tidak ada | TIDAK ada |
| 13 | Cookie banner / dialog | Load | Tidak ada banner persetujuan cookie di homepage maupun kelima path selama observasi | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 6 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §9. FOOTER

- Kolom "Our Mission": "We're not food suppliers. We're not a shipping company, either. And we don't just sell meat. We're regenerative farmers, creating change from the ground up. We work with small family farms who do things the right way, which is often the harder way because we believe in food that heals."
- Kolom "The Boring Stuff": "Contact Us", "Terms of Service", "Manage Your Account", "Refund Policy", "Shipping Policy", "Accessibility Statement", "Download the Official Pebble Craft One App", "Privacy Policy", "Cookie Preference", "Cookie Preferences".
- Kolom "Helpful Links": "Your Account", "Contact Us", "Frequently Asked Questions", "Returns", "Blog", "Loyalty + Rewards".
- Kolom "Join the Pebble Craft One Family": "Save 10% on your first order and be first to know about new products, restocks and more." — field email "Your email" — tombol "SIGN UP" (TIDAK diisi).
- Baris bawah: "© 2026, Pebble Craft One."
- TANPA email, telepon, atau alamat di footer.

## §10. KOMPONEN & INTERAKSI

- Header sticky; announcement bar scrolls away.
- Pop-up survey: muncul saat scroll (~langkah ke-6), memblokir scroll, muncul lagi segera setelah reload.
- Carousel review: tombol "Previous slide" / "Next slide" TIDAK diklik.
- FAQ accordion: 11 pertanyaan collapsed, TIDAK diklik.
- Kontrol "QUICK BUY" / "Quick Buy" produk TIDAK diklik.
- Tautan "SHOP NOW", "SHOP BEST SELLERS", "SEE THE FULL LAB RESULTS →", "SHOP CHICKEN →", "MORE ANSWERS →", "SCHEDULE A TOUR→", "VIEW ALL POSTS", "RETURN TO HOME" — TIDAK diklik.
- Form newsletter footer TIDAK diisi.
- TIDAK ADA loader dan TIDAK ADA cookie banner.

## §11. ALUR

- Load homepage → announcement sage + header krem → scroll: announcement hilang, header tetap → Best Sellers → perbandingan ayam → protein → review → pop-up survey muncul (~langkah ke-6) dan mengunci scroll → reload: pop-up langsung hadir, posisi scroll dipulihkan.
- /pricing, /about, /blog, /careers → 404 bermerek sage ("Oops, something isn’t working.") → "RETURN TO HOME".
- /contact → 404 polos berbeda (tanpa H1, tanpa header/footer) → "Return to the previous page."

## §12. YANG BELUM PASTI / CATATAN

- Footer di tab homepage TIDAK terlihat visual (pop-up mengunci scroll sebelum footer tampil) — wording dari page text dan terlihat visual di keempat halaman 404 bermerek.
- Seksi bawah homepage (FAQ, Rob, farm, blog, marquee, footer) hanya dari page text setelah pop-up muncul.
- Isi review carousel TERPOTONG — hanya nama + produk yang terverifikasi; isi review JANGAN dikarang.
- Small print Black Friday TERPOTONG ("Offers can't be combined with other disco…").
- Paragraf "A NOTE FROM ROB" TERPOTONG; judul blog ke-3 TERPOTONG.
- Pemicu/waktu pasti pop-up TIDAK terukur (scroll vs waktu).
- Gerakan marquee TIDAK terukur sebagai gerakan yang teramati.
- TIDAK ADA email, telepon, atau alamat bisnis yang terlihat di mana pun.
- TIDAK ADA loader dan TIDAK ADA cookie banner.
- Homepage TIDAK PUNYA H1 di konten utama — index.html TIDAK memakai tag <h1>.
