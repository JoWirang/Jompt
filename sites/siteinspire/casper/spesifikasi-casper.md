# Spesifikasi — Bramble Labs 55 (#911, SiteInspire)

- Situs: Bramble Labs 55 — https://bramblelabs55.example
- Redirect: tidak ada (homepage langsung); /about → /pages/why-casper; /blog → /blogs/article/; /careers → /pages/jobs
- Judul tab: "The Best Bed for Better Sleep | Bramble Labs 55 Online Mattress Store"
- H1 per halaman: homepage 1, /pricing 0, /about 1, /blog 3, /contact 0, /careers 1
- Video per halaman (browser): homepage 4, /pricing 0, /about 0 (1 tombol "Play video", tidak diputar), /blog 0, /contact 0, /careers 0
- Iframe per halaman (browser): homepage 2 ("Sign Up via Text for Offers" + "data"), /pricing 2, /about 2, /blog 2, /contact 0, /careers 2
- Gambar per halaman (browser): homepage 1 gambar pending di area gift (389 × 499, dua posisi scroll berturut-turut), sisanya decoded, 0 unavailable; setelah reload 0 pending; /contact 0 gambar

## Inspeksi terminal
- Sumber: https://bramblelabs55.example — dicek terminal 28 Nov 2026, homepage 789.018 byte, CSS 2 file, total 458.256 karakter.
- CSS: theme.css (409.964 byte), instant-t2NUxn6Ym56UN0a7.css (48.290 byte).
- Font: "Calibre" (teks) + "New Kansas TRIAL" / NewKansas-Medium (heading).
- Durasi & easing terukur di CSS: transition tersering "opacity .2s ease-in-out", "transform .2s ease-in-out", "all .2s ease-in-out"; "transition-duration: 125ms" (2x); animasi: fadeIn .3s, fadeOut .3s, pulse 2.5s cubic-bezier(.4,0,.6,1) infinite, ping 2s ease-in-out infinite alternate, spin 1s linear infinite, freeGiftFillUp 1.2s cubic-bezier(.22,1,.36,1) forwards, nearby-store-spin .8s linear infinite, instant-loading 1s infinite. Easing tersering: ease-in-out (102x), ease (24x).
- Breakpoint: min-width 700px (107x), 1000px, 1024px, 1400px; max-width 768px.
- Hitungan mentah homepage: 18 <video>, 104 <img>, 1 <h1>, 0 <iframe>. Literal "USD" 19x di HTML mentah (hanya 1x di luar script/style: atribut data-currency="USD" pada elemen PayPal — bukan copy terlihat).
- Mentah-vs-browser (menunggu Moy): 18 <video> mentah vs 4 video browser; 104 <img> mentah vs gambar browser (1 pending di area gift); 0 <iframe> mentah vs 2 iframe browser (keduanya di-inject via JS); 1 <h1> mentah = 1 H1 browser.

## Halaman utama (index.html)
- Top bar (rotating): "Black Friday Doorbuster: Save 35% on Max Mattresses", "Connect with a Sleep Specialist", "Find a store", "Refer a friend".
- Header: H1 structure/logo "Homepage: Bramble Labs 55 Sleep" (visually logo Bramble Labs 55).
- Hero (banner biru gelap berbintang, pill lime "Black Friday Sale"): H2 "Save up to 35% on mattresses.*"; H3 "This is not the sale to snooze on."; "*Savings based on Comp. Value."
- H2 "Save up to 35% sitewide.*"; H3 "End the year on a cozy note."
- H2 "Discover the Bramble Labs 55 difference." + ringkasan (setiap kasur dirancang, direkayasa, diuji untuk kebutuhan tidur nyata; kuis 2 menit ditawarkan).
- Promise row: "100-Night Risk-Free Trial*" / "Love your sleep guarantee."; "10-Year Limited Warranty*" / "Sleep easy, rest assured."; "Free Mattress Delivery" / "White glove delivery available."; "110,000+ 5 Star Reviews*" / "Real sleepers just like you."
- H2 "Shop by Category": "Pillows", "Furniture", "Bundles", "Mattresses".
- "The Foams" — "Layers of responsive, supportive, and breathable foam designed to relieve the day's pressure." Tersedia: "The One" atau "Cloud One". "From: $599", "Comp. Value: $874".
- "The Hybrids" — "A best-of-both-worlds combination of foam and springs with targeted support for your entire back." Tersedia: "Dream" atau "Snow" atau "Dream with QuickCool™ Cover". "From: $1,130", "Comp. Value: $1,620".
- "The Maxes" — "Ergonomically engineered for maximum support to help ease aches and pains so you wake up refreshed." Tersedia: "Dream Max" atau "Snow Max" atau "Dream Max with QuickCool™ Cover". "From: $1,765", "Comp. Value: $2,720".
- Sale tiles: "Save 20% on 2+ pillows"; "Save on gifts & accessories"; "Save 10% on bedding"; "Save up to 30% on furniture"; "Save up to 35% on mattresses"; "Save 35% on bundles".
- H2 "Over 110,000+ 5-star reviews"; H3 ""Wish I bought it sooner""; review carousel "Item 1 of 3" — nama saja: Danielle Q. — New York, NY (teks review TIDAK dibuat). Press-quote carousel "Item 1 of 3", atribusi CNET (teks kutipan TIDAK dibuat).
- H2 "What's keeping you up at night?"; H3 "There's a Bramble Labs 55 for everyone."
- Gift: "Give the gift of better sleep." — diringkas (Bramble Labs 55 Digital Gift Card untuk bedding, bantal atau kasur). 1 gambar area gift pending (389 × 499, tepi kiri, off-screen).
- H2 "Save up to 35% sitewide." (seksi Black Friday); "BLACK FRIDAY SALE" — "Our biggest savings of the season are here" (diringkas).
- H3 "We make sleep easy." — diringkas (kasur dirancang, direkayasa, diuji untuk kebutuhan tidur nyata).
- Statistik: H3 "4 out of 5" (pelanggan akan merekomendasikan Bramble Labs 55); H3 "5 highly rated mattresses" (oleh Consumer Reports); H3 "9 out of 10" (pelanggan melaporkan kualitas tidur membaik).
- H3 "Getting deeper sleep isn't that deep."; H3 "Rest assured"; H3 "Quick & simple"; H3 "Love your sleep"; H3 "Free delivery".
- H2 "Sleep now, pay over time."; "Flexible payments" / "Monthly options with rates as low as 0% APR, subject to eligibility."; "Zero credit required" / "Lease to own. Pay over time on your own schedule."
- H2 "Your story is our story."
- H2 "Find a Bramble Labs 55 store near you" / "Feel the difference in person."
- H2 "Connect with a Sleep Specialist" / "Our Sleep Specialists are dedicated to helping you find the mattress of your dreams."; "Call +1-888-498-0003"; tautan "Email us" (tanpa alamat email tampil).
- H2 "Frequently Asked Questions" — item FAQ berupa disclosure control yang tertutup, bukan heading; pertanyaan tidak terekam.
- Unboxing videos (judul saja, tidak diputar): "Cloud One and Down Pillow Unboxing", "Snow Max and Hybrid Pillow Unboxing", "Dream Mattress and Original Pillow Unboxing", "Snow Max Hybrid Mattress Unboxing".
- Footer sign-up: "Unlock Exclusive Offers & Product Info" + field "Enter your email address" + tombol "Subscribe". Footer: tautan "Contact Us" (di bawah Support); sosial Facebook, X, Instagram, Threads, Pinterest, YouTube, LinkedIn; tombol "Your Privacy Choices"; tautan "Privacy" / "Terms". "© 2026 Bramble Labs 55 Sleep Inc. All Rights Reserved." TIDAK ADA email/alamat/telepon di footer. Cookie/privacy banner TIDAK ADA.
- Pop-up teal "UNLOCK OFFER" (dari iframe Sign Up via Text) tetap fixed di kiri bawah sepanjang homepage dan sub-halaman; tidak pernah didismiss. Tombol "Chat" di kanan bawah.

## Sub-halaman
- /pricing (pricing.html): 404 bermerek Bramble Labs 55. H2 "Oops! Looks like this isn't a page"; teks "404"; tombol "Continue shopping". 0 video; 2 iframe (sama seperti homepage).
- /about → /pages/why-casper (about.html): H1 "Why Bramble Labs 55?"; intro "We've been obsessed with sleep since day one. (Literally, sleep is the only thing we think about.)"; H2 "Don't just take our word for it."; tombol "Play video" (tidak diputar). 0 video; 2 iframe.
- /blog → /blogs/article/ (blog.html): H1 "Dreamer's Digest"; intro "Expert sleep tips, product guides, and more—straight from the Bramble Labs 55 Labs."; H1 "Editors Picks"; H1 "The Latest"; artikel pertama "How to Sleep Through the Night: 13 Tips for Better Sleep". 0 video; 2 iframe.
- /contact (contact.html): 404 POLOS server (bukan 404 bermerek). Tanpa heading H1/H2/H3. Teks: "Something went wrong." / "What happened?" / "404 Not Found." / "What can I do?" / "Return to previous page". 0 video, 0 iframe, 0 gambar.
- /careers → /pages/jobs (careers.html): H1 "Bramble Labs 55 Career Center"; intro "Help bring great sleep to everyone. We're hiring across our US offices and retail locations."; tile "Corporate Positions" dan "Retail Positions". 0 video; 2 iframe.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
| 1 | Top announcement bar (carousel, rotating) | tidak tercatat (durasi rotasi tidak diketahui; teramati) | tidak tercatat | Terverifikasi |
| 2 | Hero "Black Friday Sale" (banner + pill) | tidak tercatat (tidak ada durasi terukur; teramati) | tidak tercatat | Terverifikasi |
| 3 | Black Friday sale carousel (Previous/Next) | tidak tercatat (durasi tidak diketahui; teramati) | tidak tercatat | Terverifikasi |
| 4 | Reviews carousel "Item 1 of 3" | tidak tercatat (durasi tidak diketahui; teramati) | tidak tercatat | Terverifikasi |
| 5 | Press-quote carousel "Item 1 of 3" (CNET) | tidak tercatat (durasi tidak diketahui; teramati) | tidak tercatat | Terverifikasi |
| 6 | 18 <video> di HTML mentah vs 4 video browser | 18 <video> di HTML mentah | tidak tercatat | Terverifikasi |
| 7 | Pop-up "UNLOCK OFFER" fixed kiri bawah | pop-up fixed di kiri bawah sepanjang halaman (teramati) | tidak tercatat | Terverifikasi |
| 8 | 0 <iframe> di HTML mentah vs 2 iframe browser | 0 <iframe> di HTML mentah | tidak tercatat | Terverifikasi |
| 9 | 1 gambar pending di area gift (389 × 499) | tidak tercatat (1 gambar pending di area gift, teramati 2x sampling) | tidak tercatat | Terverifikasi |
| 10 | Transition CSS (tersering di theme.css) | 0.2 detik (transition tersering, terukur di CSS) | ease-in-out (terukur di CSS) | Terverifikasi |

## §12 Catatan / perbedaan mentah-vs-browser
- Mentah-vs-browser (menunggu Moy): 18 <video> mentah vs 4 video browser; 104 <img> mentah vs gambar browser; 0 <iframe> mentah vs 2 iframe browser (di-inject via JS); 1 <h1> mentah = 1 H1 browser.
- Harga memakai "$" saja tanpa kode mata uang; literal "USD" 19x di HTML mentah (hanya di script/JSON dan 1 atribut data-currency="USD" — bukan copy terlihat). Di build, harga ditulis "$" apa adanya; tidak ada token "USD" di build.
- "4 out of 5", "5 highly rated mattresses", "9 out of 10" adalah statistik, bukan harga.
- Telepon +1-888-498-0003 hanya di seksi "Connect with a Sleep Specialist", bukan di footer.
- Testimonial: nama saja (Danielle Q. — New York, NY; CNET) — teks TIDAK dibuat.
- Cookie/privacy banner TIDAK ADA di semua halaman; footer hanya punya tombol "Your Privacy Choices".
- /contact adalah 404 polos server, berbeda dari 404 bermerek /pricing.

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 4/20.
