# SPESIFIKASI REPLIKA — Beacon Labs 82 (#782, Lapa, batch 157)

## 1. IDENTITAS
- Situs: Beacon Labs 82 — https://beaconlabs82.example
- Nomor: #782 (fase 2 Lapa)
- Folder: `lapa/Beacon Labs 82/`
- Judul tab homepage: "Home | beaconlabs82.example"

## 2. RINGKASAN
Beacon Labs 82 menjual perawatan anjing berbahan lumpur ("dog wash made from actual Beacon Labs 82"). Homepage: banner pengiriman gratis, header dengan weather pill Montreal, hero "EVERYDAY ESSENTIALS FOR OUTDOOR DOGS", press strip, klaim produk, rutinitas 3 langkah, produk + bundle, press/review, newsletter. Pop-up Black Friday memblokir pass pertama (hilang setelah reload). Cookie bar hitam di semua halaman. /pricing, /contact, /careers semuanya 404 "OOPS" yang identik; /about dan /blog live. TIDAK ADA video/iframe yang teramati di browser (1 &lt;video&gt; ada di HTML mentah).

## 3. STRUKTUR NAVIGASI
- Header: logo "Beacon Labs 82™", weather pill "MONTREAL, 2°C, LIGHT RAIN", "SHOP ALL", "ABOUT", "FAQ", "MAGAZINE", "ACCOUNT", "BAG 0".
- Banner atas: "FREE UK SHIPPING ON ORDERS £30+".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS Tailwind): #111827, #9ca3af, #374151, #d1d5db, #e5e7eb, #4b5563, #e5e5e5, #6b7280, #f3f4f6, #000101; desain: bar hitam, header putih, section krem/beige, area press/review hitam.
- Font (terminal): DenimINKWD, SimonMono.
- Ukuran teks tersering (terminal): 16px, 14px, 12px, 42px, 22px, 18px, 26px. Radius tersering: 20px, .375rem, 10px. Breakpoint: 640 / 1080 / 1240 / 1728 / 1780. prefers-reduced-motion: 0 aturan.
- H1 (terminal): 2 H1 di HTML mentah, class text-heading-1 uppercase sm:w-2/3 md:w-[45%]: "Everyday Essentials<br>for Outdoor Dogs" dan "We don't mess with their nose". Observasi browser 1 H1 homepage ("EVERYDAY ESSENTIALS FOR OUTDOOR DOGS"); build memakai 1 H1 di homepage.

## 5. URUTAN SECTION HOMEPAGE
1. Banner: "FREE UK SHIPPING ON ORDERS £30+".
2. Header (logo, weather pill, nav, "BAG 0").
3. Hero: H1 "EVERYDAY ESSENTIALS FOR OUTDOOR DOGS"; "Clean, wild and kind to skin. Beacon Labs 82 is everyday care for dogs who live outside the lines."; tombol "SHOP Beacon Labs 82 — £26" dan "READ OUR STORY"; "★ 4.9 | 7,000+ MUDDY PAWS WASHED".
4. "AS SEEN IN" press strip.
5. "CLEAN SMARTER, NOT HARDER".
6. "WHY Beacon Labs 82 MAKES THE WORLD'S BEST SHAMPOO FOR YOUR DOG'S SKIN".
7. "HOW DO I USE Beacon Labs 82?" / "Beacon Labs 82'S 3-STEP MAGIC".
8. "THE 3-STEP ROUTINE" — "STEP 1 — THE Beacon Labs 82 WASH", "STEP 2 — THE SHAMPOO BAR", "STEP 3 — THE PAW BALM".
9. "OUR FAVOURITES" (produk, carousel dengan panah kiri/kanan).
10. "THE PACK" / "THE FULL BUNDLE" — £80 → £60.49, "SAVE £19.51", "FREE Beacon Labs 82 TOWEL WITH EVERY ORDER".
11. "WILD BATHING, EXPLAINED".
12. "SEE US IN THE PRESS" (marquee kutipan press berulang).
13. Reviews (nama + "VERIFIED BUYER"; teks review TIDAK tercatat).
14. "JOIN THE DIRTY REVOLUTION" newsletter.
15. Footer.

## 6. HARGA & STATISTIK
- Harga: "£26" (Daily Beacon Labs 82 Wash, 250ml), "£24" (Everyday Beacon Labs 82 Shampoo Bar), "£20" (Everyday Paw Balm), "£18" (Everyday Brush); bundle: "£24, £26, £20 & £18", "£80", "£60.49", "SAVE £19.51". Tombol hero: "SHOP Beacon Labs 82 — £26".
- Statistik/klaim: "4.9", "7,000+ MUDDY PAWS WASHED", "8,000+ FIVE-STAR REVIEWS", "100% NATURAL INGREDIENTS", "100% PLASTIC-FREE", "98%+ DOGS HAD ZERO IRRITATION IN OUR TRIALS", "100% VEGAN", "0% PLASTIC", "100% Beacon Labs 82".
- Mata uang: £ (pound) ditulis apa adanya; TIDAK ADA kode mata uang.

## 7. DETAIL HOMEPAGE
- H1: "EVERYDAY ESSENTIALS FOR OUTDOOR DOGS" (level 1, split dua baris).
- Copy pendek (persis): "DOG WASH ISN'T SUPPOSED TO BE A BATTLE."; "IT'S THE WORLD'S ONLY DOG WASH MADE FROM ACTUAL Beacon Labs 82."; "SKIP THE SOAP. USE Beacon Labs 82."; "Our shampoo doesn't just clean — it nourishes."; "NO SLS. NO PARABENS. NO SYNTHETIC FRAGRANCE. NO PLASTIC."; "Beacon Labs 82 DOESN'T FIGHT DIRT. IT ABSORBS IT."; "THE SCIENCE BEHIND THE Beacon Labs 82"; "THE PACK"; "THE FULL BUNDLE"; "SAVE £19.51"; "FREE Beacon Labs 82 TOWEL WITH EVERY ORDER"; "DOGS ARE MEANT TO GET MUDDY"; "GET 20% OFF YOUR FIRST ORDER".
- Produk: "Daily Beacon Labs 82 Wash", "Everyday Beacon Labs 82 Shampoo Bar", "Everyday Paw Balm", "Everyday Brush", "Beacon Labs 82 Towel".
- Press strip: "A GENIUS WAY TO WASH YOUR DOG" (COUNTRY LIVING); "DOG WASH, REINVENTED" (THE GUARDIAN); "THE FUTURE OF DOG CARE" (PET INDUSTRY NEWS); "WE TESTED IT. IT WORKS." (WOMAN & HOME); "THE SHAMPOO BAR WE CAN'T STOP TALKING ABOUT" (DOGS TODAY); "A BEAUTIFULLY BRUTAL BRAND" (HYPEBEAST).
- Review: nama "SOPHIE, LONDON", "JAMES, MANCHESTER", "EMMA, BRISTOL", "LUCY, EDINBURGH", "TOM, LEEDS" + "VERIFIED BUYER" — teks review TIDAK tercatat, dibangun sebagai panel nama + catatan "quote text not verified".
- Pop-up Black Friday (pass pertama, hilang setelah reload): "YOU'VE GOT 30% OFF + FREE GIFT", "BLACK FRIDAY IS HERE", "GET 30% OFF THE FULL BUNDLE + A FREE Beacon Labs 82 TOWEL WITH EVERY ORDER", field email, "CLAIM MY 30% OFF", "NO THANKS, I'D RATHER PAY FULL PRICE", tombol close. Dibangun sebagai panel dialog berlabel.
- Cookie bar (semua halaman): "We use cookies to improve your web experience. By using this website, you agree to our use of cookies." + "LEARN MORE" dan "ACCEPT". Tidak di-dismiss.
- Loading: teks "Loading..." singkat di kiri atas saat load pertama; logo/hero pending lalu ter-decode setelah reload. Weather pill tetap "MONTREAL, 2°C, LIGHT RAIN".
- Animasi: press-quote strip berulang (marquee); kartu produk dalam carousel dengan panah. TIDAK ADA video autoplay atau gerakan lain yang jelas.
- Footer: misi "Beacon Labs 82™ EXISTS TO HONOUR THE WILD IN EVERY DOG. BECAUSE REAL CARE ISN'T ABOUT MAKING THEM FIT INTO OUR WORLD. IT'S ABOUT HELPING THEM THRIVE IN THEIRS."; kolom "QUICK LINKS" (Store, Magazine, FAQ, About Us), "CONNECT" (Contacts, Instagram, Are.na), "LEGAL STUFF" (Term&Conditions, Privacy Policy), "ABOUT" (About Us, FAQs, Terms&Conditions, Privacy Policy); newsletter "JOIN THE DIRTY REVOLUTION" — "Be the first to hear about new drops, filthy ideas, and the products your dog actually needs. Plus, get 20% off your first order." field "Email" dan "Your dog's name", tombol "SIGN UP"; "All rights reserved ©2026, Beacon Labs 82™".

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Teks "Loading..." | teramati singkat saat load pertama; durasi tidak tercatat | tidak tercatat | terverifikasi |
| 3 | Marquee press strip | marquee teramati di browser; keyframe marquee tidak ada di CSS; durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 4 | Accordion | animation accordion-down/up .2s ease-out ada di CSS | ease-out | terverifikasi |
| 5 | Pulse | animation pulse 2s cubic-bezier(.4,0,.6,1) infinite ada di CSS | cubic-bezier(.4,0,.6,1) | terverifikasi |
| 6 | Spin | animation spin 1s linear infinite ada di CSS (Tailwind); spinner tidak teramati di browser | linear | terverifikasi |
| 7 | Tombol / hover | duration-100/200/300/500 ada di CSS; transition-duration .15s tersering | tidak tercatat | terverifikasi |
| 8 | Video | 1 <video> di HTML mentah (autoplay, loop, muted, playsinline); video tidak teramati di browser | tidak tercatat | tidak terverifikasi |
| 9 | Gambar pending | logo/hero pending lalu ter-decode setelah reload; gambar besar /about pending (panel abu-abu) (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Pop-up Black Friday | muncul di pass pertama, hilang setelah reload (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Carousel produk dengan panah kiri/kanan (panel berlabel).
- Marquee press strip (teks berulang).
- Pop-up Black Friday sebagai panel dialog berlabel.
- Cookie bar di semua halaman.
- Review: panel nama + catatan (tanpa teks quote).

## 9. SUBPAGE
- /pricing — 404. TIDAK ADA H1/H2. Judul tab kosong. Gambar "OOPS" hitam glossy, lalu "YOU'VE WANDERED OFF THE TRAIL.", "NOT YOUR FAULT.", "WE'LL HELP YOU FIND YOUR WAY BACK.", "hello@beaconlabs82.example", "OTHERWISE, HEAD BACK AND KEEP EXPLORING.", tombol "CONTACT SUPPORT" dan "GO HOME". Header, footer, dan newsletter standar. Gambar "OOPS" sempat pending (hanya sliver atas terlihat), lalu ter-decode.
- /about — TIDAK ADA H1. Heading utama level 2: "We didn't want to make a dog brand". Heading lain: "What we're doing differently", "A tribute to East London.", footer "JOIN THE DIRTY REVOLUTION". Copy: "We wanted to make a brand for dogs."; "Beacon Labs 82 was born on the muddy banks of the River Lea in East London, where our founder spent every weekend walking his dog through the marshes."; "Beacon Labs 82 is what happens when you stop fighting the dirt and start using it."; "We're not here to sell you a product. We're here to change the way you think about dog care."; "We're not here to make your dog smell like a spa. We're here to make them feel like a dog."; manifesto "get muddy", "stay wild", "smell like rain", "and roll in som…" (terpotong di tampilan). Layout: teks hero kiri + foto anjing besar kanan (panel berlabel), manifesto panjang, dua foto + "A tribute to East London.", footer standar. Gambar hero besar (1.129 × 837) sempat pending — panel abu-abu kosong di bagian bawah saat scroll.
- /blog — TIDAK ADA H1 yang terlabel; judul halaman "Beacon Labs 82 MAGAZINE" di bawah eyebrow "WELCOME TO THE". "TOPICS" (ALL, GROOMING, ADVENTURE, SCIENCE, CULTURE); "FEATURED"; "LATEST ARTICLES". Copy: "Stories from the wild side of dog care. Grooming tips, muddy adventures, and the science behind the dirt."; "OUR LATEST ARTICLES"; "EVERYTHING YOU NEED TO KNOW ABOUT MUDDY PAWS"; "READ MORE →". Featured: "THE SCIENCE OF Beacon Labs 82: WHY DIRT IS GOOD FOR YOUR DOG" — "DOG CARE" — "DECEMBER 14, 2025". Latest: "WHY YOUR DOG SHOULD GET DIRTY EVERY DAY" (Dec 14, 2025); "THE BEST DOG WALKS IN EAST LONDON" (Dec 10, 2025); "HOW TO WASH YOUR DOG WITHOUT THE DRAMA" (Dec 05, 2025); "THE HISTORY OF Beacon Labs 82 BATHING" (Nov 28, 2025); "5 SIGNS YOUR DOG'S SKIN NEEDS Beacon Labs 82" (Nov 20, 2025); "THE Beacon Labs 82 TOWEL: WHY YOUR DOG NEEDS ONE" (Nov 15, 2025); "WHY WE MADE Beacon Labs 82" (Apr 05, 2025); "THE SCIENCE OF Beacon Labs 82" (Apr 03, 2025).
- /contact — 404 identik dengan /pricing (bukan halaman kontak). Judul tab kosong. TIDAK ADA H1/H2, TIDAK ADA form/alamat/telepon (selain email support di teks 404).
- /careers — 404 identik dengan /pricing. Judul tab kosong. TIDAK ADA H1/H2, TIDAK ADA lowongan.

## 10. FOOTER
- Lihat §7.

## 11. ALUR PENGGUNA
- Hero → press strip → klaim → rutinitas 3 langkah → produk/bundle → press → review → newsletter → footer. /pricing, /contact, /careers → 404 "OOPS"; /about dan /blog live.

## 12. YANG BELUM PASTI
- 2 H1 di HTML mentah (hero + "We don't mess with their nose"); observasi browser 1 H1 di homepage — build memakai 1 H1.
- 1 &lt;video&gt; di HTML mentah (autoplay, loop, muted, playsinline, hero background); video TIDAK teramati di browser — TIDAK dibangun sebagai video.
- 7 hit "loader" dan 2 hit "cookie" di HTML mentah.
- H1 counts: 1/0/0/0/0/0 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (7V/2B/1X); sel Durasi/Easing terisi: 9.
