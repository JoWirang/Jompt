# Spesifikasi — Meridian Studio 435 (#923, SiteInspire)

- Situs: Meridian Studio 435 — https://meridianstudio435.example
- Redirect: homepage https://meridianstudio435.example → https://meridianstudio435.example /pricing, /blog, /contact → /gb/en/... (404); /about → /gb/en/about (live); /careers → https://meridianstudio435.example (Teamtailor)
- Judul tab: homepage "The World's Finest Cycling Clothing and Accessories | Meridian Studio 435"; /pricing, /blog, /contact "Not Found | Meridian Studio 435"; /about "About us | Meridian Studio 435"; /careers "Meridian Studio 435"
- H1 per halaman: homepage 1, /pricing 1, /about 1, /blog 1, /contact 1, /careers 0
- Video per halaman (browser): semua 0
- Iframe per halaman (browser): semua 0
- Gambar per halaman (browser): homepage 4–7 decoded per screenshot, 0 pending, 0 unavailable; /pricing 1 decoded, 0 pending; /about 2 decoded, 0 pending; /blog 1 decoded, 0 pending; /contact 1 decoded, 0 pending; /careers 2 decoded, 0 pending

## Inspeksi terminal
Homepage curl 420.660 byte (Next.js); CSS 89 file, 87 berhasil diunduh (2 gagal, 83–84 byte), total 279.393 karakter. Raw HTML: 0 `<video>`, 17 `<img>`, 1 `<h1>`, 1 `<iframe>` (GTM noscript, `https://meridianstudio435.example`); literal "USD" 80× — seluruhnya di dalam blok `<script>`/data JSON, BUKAN teks terlihat (mata uang terlihat adalah £). Font: kings-caslon / kings-caslon-display, neue-haas-unica, nitti, tgn-soft-round, trade-gothic-next. Warna tersering: #000, #595959, #121212, #e2e2e2, #f2f2f2. Breakpoint: min-width 768 / 992 / 1200 px; `prefers-reduced-motion` ada (reduce + no-preference). Animasi terukur: strip/marquee 175 detik linear infinite (teks huruf besar, nowrap); 1 detik linear infinite; 2 detik cubic-bezier(.4,0,.6,1) infinite; 1.1 detik cubic-bezier(.4,0,.6,1) delay 0.8 detik forwards; 0.9 detik cubic-bezier(.2,.7,.1,1); 0.15–0.4 detik ease-out (fade/slide); transition tersering opacity 0.25 detik ease-in-out, color 0.15 detik ease-in-out, transform 0.3 detik ease-out / cubic-bezier(.2,0,0,1). Easing tersering: ease-in-out (29×), ease-out (24×), cubic-bezier(.22,1,.36,1) (8×). Header `position:sticky` (8) dan `position:fixed` (30) ada di CSS.

## Halaman utama (index.html)
- H1: "BLACK FRIDAY: UP TO 50% OFF".
- Top banner: "SALE ENDS ON MONDAY" dan "SHOP NOW". Hero: "BLACK FRIDAY: UP TO 50% OFF" dan "SHOP NOW". Navigasi: "Men", "Women", "Clubs & Communities", "Stories", "Clubhouses"; kontrol search dan bag.
- H2 "BEST OF SALE" — 8 produk (H3) dengan harga: Men's Pro Team Training Jersey III £87.50, was £125.00, "30% Off"; Men's Core Jersey £53.40, was £89.00, "40% Off"; Men's Pro Team Winter Tights III £206.25, was £275.00, "25% Off"; Men's Pro Team Bib Shorts III - Regular £187.00, was £250.00, "25% Off"; Women's Explore Down Jacket £168.00, was £280.00, "40% Off"; Women's Pro Team Long Sleeve Lightweight Jersey £101.00, was £145.00, "30% Off"; Women's Pro Team Winter Tights £137.00, was £275.00, "50% Off"; Women's Brevet Insulated Jacket £117.00, was £195.00, "40% Off". Tautan: "SHOP ALL SALE", "SHOP ALL WOMEN'S SALE", "SHOP ALL MEN'S SALE". Tidak ada tahun/kategori/tagline untuk produk.
- H2 "JERSEYS", H2 "BIBS & TIGHTS", H2 "ACCESSORIES".
- H2 "Meridian Studio 435 CYCLING CLUB" — paragraf diringkas: RCC klub global 16.000+ anggota di 60+ negara, dengan rides, events, clubhouses dan Meridian Studio 435 Films; tautan "LEARN MORE ABOUT THE CLUB".
- H2 "LATEST STORIES" — story (H2): "Meridian Studio 435 + Red Bull-BORA-Hansgrohe", "USA Cycling", "Pro Team: Every Second Counts", "Stripes Are Earned". "The Handbook: Winter Riding" £12.00. Tautan "READ ALL STORIES".
- H2 "SIGN UP FOR Meridian Studio 435 NEWS" — paragraf diringkas (undangan sign up untuk penawaran eksklusif, cerita, event).
- H2 "DOWNLOAD THE RCC APP".
- Footer H2: "SERVICES", "INFORMATION", "SOCIAL". Tautan: "Find Us", "Contact Us", "Shipping & Delivery", "Returns & Refunds", "Help Centre", "Size Guide", "Meridian Studio 435 Gift Cards", "Repair & Recycle", "About Meridian Studio 435", "Clubhouses", "Meridian Studio 435 Racing Limited", "The Meridian Studio 435 Foundation", "Sustainability", "Modern Slavery Statement", "Cookie Preferences", "Terms & Conditions", "Privacy Policy", "Accessibility", "Imprint", "© 2026 Meridian Studio 435 Racing Limited". TIDAK ADA email/alamat/telepon di footer.
- Cookie banner: TIDAK ADA di homepage — tidak terlihat di atas, selama scroll ke footer, atau setelah reload.
- Overlay sign-up muncul di atas footer saat scroll pertama, sebelum reload, dan TIDAK didismiss: heading "SIGN UP TODAY", copy menawarkan 10% off pesanan pertama + setahun keanggotaan RCC, field email, kontrol "Sign up" / "No thanks". Tidak muncul lagi di tampilan footer setelah reload.
- Testimonial: TIDAK ADA — tidak ada teks maupun nama testimonial.
- Gerakan: hero/carousel punya kontrol "Pause", "Previous", "Next", "Go to slide 1 / 2 / 3" — carousel berputar; tidak ada video yang diputar dan tidak ada durasi gerakan yang diukur.

## Sub-halaman
- /pricing (pricing.html): 404, template live. H1: "WHOOPS". Intro: "It looks like something has gone wrong, either the link is broken or the page has been removed from meridianstudio435.example". Tombol: "Shop Men's" dan "Shop Women's". Gambar pesepeda di bawah teks. Area kosong abu-abu/putih besar di bawah pesan. 0 video, 0 iframe, 1 gambar decoded.
- /about (about.html): live. Eyebrow: "ABOUT Meridian Studio 435". H1: "BUILT AROUND THE RIDE". Intro: "Meridian Studio 435 started in London in 2004 with a simple belief: road cycling is the most beautiful sport in the world, and the people who ride deserve clothing, places and a club as good as the ride." Paragraf lanjutan diringkas (pertumbuhan jadi komunitas global, RCC, clubhouses, stories/films, tujuan perusahaan seputar ride). Tidak ada H2 di atas. 0 video, 0 iframe, 2 gambar decoded.
- /blog (blog.html): 404, template SAMA seperti /pricing. H1: "WHOOPS", copy dan tombol yang sama. 0 video, 0 iframe, 1 gambar decoded.
- /contact (contact.html): 404, template SAMA seperti /pricing. H1: "WHOOPS", copy dan tombol yang sama. 0 video, 0 iframe, 1 gambar decoded.
- /careers (careers.html): redirect ke https://meridianstudio435.example (Teamtailor). TIDAK ADA H1. Tidak ada heading di tampilan atas yang dapat diakses; bagian atas sebagian besar tertutup dialog cookie (tidak didismiss). Teks halaman: "The page you were looking for doesn't exist." dan "You may have mistyped the address or the page may have moved." dengan "Visit our start page." Header: "CAREER MENU" dan logotype Meridian Studio 435; footer: "Career site by Teamtailor". Dialog cookie: heading "This website uses cookies to ensure you get the best experience." Body: "Meridian Studio 435 and our selected partners use cookies and similar technologies (together “cookies”) that are necessary to present this website, and to ensure you get the best experience of it. If you consent to it, we will also use cookies for analytics and marketing purposes." / "See our Cookie Policy to read more about the cookies we set." / "You can withdraw and manage your consent at any time, by clicking “Manage cookies” at the bottom of each website page." Tombol: "Accept all cookies", "Decline all non-necessary cookies", "Cookie preferences". Tidak ada lowongan yang tercatat. 0 video, 0 iframe, 2 gambar decoded.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Hero carousel berputar (kontrol Pause/Previous/Next, 3 slide) | tidak tercatat (interval rotasi tidak terukur; teramati) | tidak tercatat | Terverifikasi |
| 2 | 0 video di homepage (browser) | 0 video di homepage (teramati) | tidak tercatat | Terverifikasi |
| 3 | 0 iframe di homepage (browser) | 0 iframe di homepage (teramati) | tidak tercatat | Terverifikasi |
| 4 | 1 <iframe> di HTML mentah (GTM noscript) | 1 <iframe> di HTML mentah | tidak tercatat | Terverifikasi |
| 5 | Strip/marquee 175 detik (CSS) | 175 detik linear infinite (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 6 | Animasi fade/slide (CSS) | 0.15–1.1 detik (terukur di CSS) | ease-out (terukur di CSS) | Terverifikasi |
| 7 | Animasi 2 detik cubic-bezier (CSS) | 2 detik (terukur di CSS) | cubic-bezier(.4,0,.6,1) (terukur di CSS) | Terverifikasi |
| 8 | Transition tersering (CSS) | 0.2 detik (terukur di CSS) | ease-in-out (terukur di CSS) | Terverifikasi |
| 9 | Pop-up sign-up "SIGN UP TODAY" muncul saat scroll pertama | tidak tercatat (hanya kemunculan; teramati) | tidak tercatat | Terverifikasi |
| 10 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 10/20.

## §12 — Catatan dan perbedaan mentah-vs-browser
- Raw HTML: 0 `<video>`, 17 `<img>`, 1 `<h1>`, 1 `<iframe>` (GTM noscript) vs browser 0 iframe di semua halaman — iframe mentah adalah noscript GTM yang tidak tampil di tampilan browser.
- Literal "USD" 80× di HTML mentah — seluruhnya di dalam blok `<script>`/data JSON, bukan teks terlihat; mata uang terlihat adalah £. Tidak ada "USD" di build.
- /pricing, /blog, /contact memakai template 404 "WHOOPS" yang sama.
- /careers adalah situs Teamtailor eksternal dengan pesan not-found di balik dialog cookie — tidak ada lowongan yang tercatat; butuh observasi ulang bila halaman careers live berhasil diamati.
- Harga Black Friday bersifat time-sensitive dan dapat berubah.
