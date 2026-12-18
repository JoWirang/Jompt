# Spesifikasi — Kestrel Works 77 (#909, SiteInspire)

- Situs: Kestrel Works 77 — https://kestrelworks77.example
- Redirect: tidak ada (kestrelworks77.example langsung)
- Judul tab: "Kestrel Works 77 | Healthy Prebiotic Soda"
- H1 per halaman: homepage 1, /pricing 2, /about 2, /blog 1, /contact 0, /careers 1
- Video per halaman (browser): homepage 0, /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Iframe per halaman (browser): homepage 0, /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Gambar per halaman (browser): homepage 3 pending saat sampling awal (3 tile pertama blank beige/hijau/kuning, termuat di tampilan berikutnya), /pricing 0 decoded 0 pending, /about 0 decoded 0 pending, /blog 4 pending, /contact 0 decoded 0 pending, /careers hero pending pada tampilan pertama (area atas blank slate-grey, termuat pada observasi ulang)

## Inspeksi terminal
- Homepage: 1.428.627 byte. CSS tema: theme.css 168.045 byte + tailwind.css 2.468.552 byte (total 2.636.497 karakter yang dicek). 31 blok <style> inline.
- Hitungan mentah: 1 <video> (autoplay, muted, loop), 1 <iframe> (rediem referral), 212 <img>, 1 <h1> (logo), literal "USD" 14× (hanya di script/JSON — moneyFormat "${{amount}} USD", Shopify.currency "USD" — bukan copy terlihat).
- Animasi terukur: blink 1s infinite; fade-in 200ms both; fly var(--fly-animation-speed, 6s) linear infinite (default 6s); shine 2.5s ease-in-out infinite; slide-rtl 300ms ease-in-out 200ms both; tw-bubble-circle-scale / tw-bubble-splode 0.7s ease infinite; tw-cart-slice 1.5s cubic-bezier(0.33, 0.35, 0.73, 0.72) forwards; tw-cart-slice-mobile 1s cubic-bezier(0.33, 0.35, 0.73, 0.72) forwards; tw-pulse 2s cubic-bezier(.4,0,.6,1) infinite; tw-spin 1s linear infinite; zoom-in-out / zoom-out-in var(--animation-speed, 2s) infinite ease-in-out (default 2s); slide-up 1s cubic-bezier(.15,.34,.39,.99) .3s/2s forwards; spin .5s/.65s linear infinite; typing 1s linear infinite; scientists-bio-modal-flyout-up 0.35s cubic-bezier(0.22, 1, 0.36, 1) forwards; placeholder-background-loading 1.5s infinite linear; l3 1s infinite linear.
- Transisi terukur: .1s–.6s, paling umum .2s/.25s/.35s ease / ease-in-out; cubic-bezier(0.4, 0, 0.2, 1) ×69; cubic-bezier(0.33, 1, 0.68, 1); cubic-bezier(0.9, -0.1, 0.2, 1.24).
- Font: "Ano Bold" / "Ano Regular" / "Ano" (fallback "Helvetica Neue", Helvetica, Arial, sans-serif); "WindsorEF".

## Halaman utama (index.html)
- Announcement bar 2 slide berputar: slide 1 "Black Friday is here! Take 50% off sitewide on 2 or more cases." tombol "Shop Now"; slide 2 "FREE shipping on orders $50+." tombol "Shop 50% Off". Kontrol "Previous Slide" / "Next Slide".
- Header: H1 logo "Kestrel Works 77" (gambar logo, alt "Kestrel Works 77"); nav Shop, Learn, Subscribe, Find a store, Log in, Open Cart.
- Hero (varian pasca-reload): H2 "It's our biggest sale EVER"; tombol "Shop 50% Off"; copy pendukung diringkas (diskon 50% sitewide untuk 2+ case). Varian load pertama: hero berupa baris Black Friday — dicatat di §12.
- H2 "Shop our collections"; lompatan: "Jump to 9g Fiber", "Jump to 6g Fiber", "Jump to MINIs", "Jump to Limited Edition", "Jump to Variety Packs".
- 20 kartu rasa, masing-masing H3 "Shop Now- [rasa]" + lencana "Sale" + tombol "Add 12 Pack" + label "9g fiber•Keep refrigerated": Crisp Apple, Vintage Cola, Blackberry Vanilla, Classic Grape, Classic Root Beer, Cream Soda, Ginger Ale, Strawberry Vanilla, Cherry Cola, Orange Cream, Peaches & Cream, Orange Squeeze, Citrus Rush, Doctor Goodwin, Cherry Vanilla, Ginger Lemon, Tropical Punch, Lemon Lime, Watermelon Lime, Banana Cream. TIDAK ADA harga per produk.
- Harga di teks halaman: "$17.99" dan "$35.99" masing-masing 6× — TIDAK terikat ke rasa mana pun, tidak ditetapkan per produk. "Spend $50 to unlock FREE shipping".
- H2 "Why Kestrel Works 77?" + copy diringkas (OLISMART® blend); tautan "Find Your Flavor".
- Carousel press-quote: nama publikasi SAJA (Bloomberg, PureWow, Forbes, BuzzFeed) — TANPA teks kutipan; panel "quote text not verified".
- H2 "Shop by fiber line"; H3 "9g fiber line" (formula asli refrigerated, serat lebih tinggi; tautan "Shop 9g Fiber"); H3 "6g fiber line" (formula shelf-stable; tautan "Shop 6g Fiber").
- H2 "Made with real ingredients" + copy diringkas; tautan "What's in Kestrel Works 77?".
- H2 "Available in stores": InstaCart, Whole Foods, Target; tautan "Find In Store".
- H3 "Sign up to get 15% off your first order" + kolom email.
- Footer: H3 "Help" (FAQ, Fiber Education, Manage Subscriptions, Manage Account, Track Your Order, Satisfaction Guarantee, Accessibility, Contact Us); H3 "Company" (Earn Rewards, Sustainability, Careers, Quality & Safety, Kestrel Works 77 Blog, Press, Affiliate Program, Registered Dietitian Program, Wholesale); sosial Instagram, TikTok, Facebook, LinkedIn, Pinterest, Twitter, YouTube; "© 2026 Kestrel Works 77, Inc. All Rights Reserved"; tautan Terms of Service, Privacy Policy, Do Not Sell My Information, CA Transparency in Supply Chains Act. TIDAK ADA kontak footer.
- Cookie banner (teks persis): "We and our trusted partners use cookies and share information to optimize website performance, ensure the best experience for visitors, provide advertising that may interest you, and recreate browsing activity and use of interactive features. Learn More" — tombol "Accept All" / "Customize". Tidak didismiss.

## Sub-halaman
- /pricing + /about (pricing.html, about.html): 404 bermerek, IDENTIK — judul tab "404 Not Found – Kestrel Works 77"; H1 logo "Kestrel Works 77"; H1 "404 Page not found"; "The page you requested does not exist."; tautan "Click here to continue shopping"; cookie banner ada.
- /blog → /blogs/digest (blog.html): judul tab "Kestrel Works 77 Digest"; H1 logo "Kestrel Works 77" saja; H3 unggulan "A Message From Our CEO: This One's For The 6g Fans" ("4 minutes", "Community"; intro diringkas: rasa favorit, kini dalam kaleng shelf-stable); H3 lain: "Is soda actually bad for you?", "Top 5 gut healthy foods for digestion, according to an RDN", "The science behind Kestrel Works 77's functional ingredients"; cookie banner ada; 4 gambar pending saat sampling.
- /contact (contact.html): 404 POLOS — judul tab "404 Not Found"; "Something went wrong."; H3 "What happened?", "404 Not Found", "What can I do?"; tautan "Return to previous page"; TANPA gambar; TANPA cookie banner.
- /careers → /pages/careers (careers.html): judul tab "Careers – Kestrel Works 77"; H1 logo "Kestrel Works 77"; H2 "Build a new future"; intro diringkas (misi mengubah hubungan orang dengan soda); H2 "Our 4 Pillars of Belonging"; cookie banner ada; hero pending pada tampilan pertama.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
| 1 | Fly (grafik hero snowflake/star) | 6s linear infinite (default var --fly-animation-speed) (terukur di CSS) | linear | Terverifikasi |
| 2 | Shine | 2.5s ease-in-out infinite (terukur di CSS) | ease-in-out | Terverifikasi |
| 3 | Blink | 1s infinite (terukur di CSS) | tidak tercatat | Terverifikasi |
| 4 | Slide-up | 1s cubic-bezier(.15,.34,.39,.99) .3s forwards (terukur di CSS) | cubic-bezier(.15,.34,.39,.99) | Terverifikasi |
| 5 | Zoom-in-out | 2s infinite ease-in-out (default var --animation-speed) (terukur di CSS) | ease-in-out | Terverifikasi |
| 6 | Announcement bar rotate (2 slide) | tidak tercatat (durasi rotasi tidak tercatat di CSS; teramati) | tidak tercatat | Terverifikasi |
| 7 | Press-quote carousel | tidak tercatat (durasi tidak diketahui; teramati) | tidak tercatat | Terverifikasi |
| 8 | Fade-in | 200ms both (terukur di CSS) | tidak tercatat | Terverifikasi |
| 9 | 1 <video> di HTML mentah | 1 <video> di HTML mentah | tidak tercatat | Terverifikasi |
| 10 | 212 <img> di HTML mentah | 212 <img> di HTML mentah | tidak tercatat | Terverifikasi |

## §12 Catatan / perbedaan mentah-vs-browser
- Mentah: 1 <video> (autoplay, muted, loop) vs 0 video browser; 1 <iframe> (rediem referral) vs 0 iframe browser; 212 <img> vs 3 pending browser saat sampling awal; 1 <h1> mentah = 1 H1 browser (logo).
- Literal "USD" 14× di HTML mentah hanya di script/JSON (moneyFormat "${{amount}} USD", Shopify.currency "USD") — bukan copy terlihat; harga terlihat memakai "$" saja.
- Hero BERBEDA antar load: load pertama baris Black Friday, setelah reload "It's our biggest sale EVER" — build memakai varian pasca-reload + catatan varian ini.
- Harga $17.99/$35.99 muncul 6× masing-masing tapi tidak terikat ke rasa mana pun — tidak ditetapkan per produk.
- Carousel press-quote: nama publikasi saja, tanpa teks kutipan.
- Cookie banner ada di semua halaman KECUALI /contact (404 polos).
- Tiga tile produk pertama pending saat sampling awal; hero /careers pending pada tampilan pertama.

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 11.
