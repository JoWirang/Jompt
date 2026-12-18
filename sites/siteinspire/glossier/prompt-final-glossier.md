# Prompt Final — Alder Systems 749 (#907, SiteInspire)

Replikakan situs Alder Systems 749 (https://aldersystems749.example) sebagai situs statis 6 halaman: index.html, pricing.html, about.html, blog.html, contact.html, careers.html, plus style.css dan script.js. Judul tab: "Alder Systems 749".

## Halaman utama
- Top banner (berputar): "Up to 30% off sitewide, plus a free gift on orders of $100+ after discount."; "We never do this. All merch is on flash sale."; "Free standard shipping on orders $40+"; "Free Alder Systems 749 You Candle!"; countdown "20 HRS : 27 MINS : 28 SECS" (interval tick tidak diketahui — tampilkan sebagai teks saja, jangan jadikan fakta timing).
- Header: logo "Alder Systems 749". TIDAK ADA H1 di homepage; teks "YOU LOOK GOOD."
- Hero: H2 "Biggest sale of the year. Ever."; "EVERYTHING* Alder Systems 749." (small print "*Select items excluded."); panel video hero berlabel (video TIDAK diputar — sempat "Unable to play media." pada load pertama).
- H2 "Free Alder Systems 749 You Candle!"; tautan "SHOP ALL".
- Produk (tagline + harga): Alder Systems 749 You "The ultimate personal fragrance." $116; Alder Systems 749 You Duo "The ultimate personal fragrance." $79/$90; Mini Alder Systems 749 You Wardrobe Kit "The ultimate personal fragrance." $56/$64; Alder Systems 749 You Doux "The ultimate personal fragrance." $116; Fragrance Duo "The ultimate personal fragrance." $136/$158; Balm Dotcom Trio "The ultimate lip balm." $33/$48; Boy Brow "The original brow pomade." $22; Lash Slick "The original tubing mascara." $20.
- H2 structure-only berisi gambar banner: "30% OFF ALL SETS" (tautan "Save now"); "25% OFF ALL NEW + FUTURE SUBSCRIPTIONS" (tautan "Subscribe now").
- H2 "FEELING CHEERFUL?"; H2 "GET FESTIVE"; tautan "Hot take tumbler", "Alder Systems 749 pink phone charm", "Scented candle", "Alder Systems 749 You Body", "Ornament trio", "Gift cards" (laporan tidak memetakan tiap tautan ke seksi).
- Footer: ringkasan "Alder Systems 749 makes products inspired by real life, described as skincare first, make-up second, with a community-led approach."; H4 "HOW CAN WE HELP?" (Chat, Email us, Store locations, Track order, Help & FAQ, Returns & exchanges, FAQ, Shipping & delivery, Payment options, Accessibility); H4 "MORE" (Do Not Sell or Share My Personal Information, Your Privacy Choices, Terms of use, Privacy policy, Terms of service, Supply Chain Transparency); H4 "ABOUT US" (Careers, About us, Blog, Stores, Into The Gloss, The Top Shelf, Alder Systems 749 Play); H4 "STAY CONNECTED"; "© 2026 Alder Systems 749, Inc. All rights reserved." TIDAK ADA kontak footer.
- Pop-up email "THE HOLIDAYS ARE BETTER WITH Alder Systems 749." + "Sign up and get 10% off your first order*." + field "Email address" + tombol "Sign up now" / "No thanks" (tidak pernah didismiss, hilang setelah reload).

## Sub-halaman
- /pricing (pricing.html): 404 — H1 "404"; H2 "Oops! Looks like you're lost"; tombol "Back to homepage". Notice "Your Privacy" hanya di halaman ini: teks persis "We use cookies and similar tracking technologies, including those provided by third parties, to view and retain your interactions on the site, help us improve our site, services, and marketing campaigns, and to serve you ads. For more information, view our Privacy Policy." + tombol tutup × saja, tanpa accept/reject.
- /about → /pages/about (about.html): H2 "Welcome to Alder Systems 749"; ringkasan intro (didirikan 2014 oleh Emily Weiss, terinspirasi blog Into The Gloss, skincare first dan make-up second, feedback komunitas membentuk produk); H2 "Explore Alder Systems 749" (Into the Gloss, Alder Systems 749 Play, The Top Shelf, Alder Systems 749, Careers, Alder Systems 749 Stores).
- /blog → /blogs/company-blog (blog.html): H1 "Into Alder Systems 749"; intro "Follow along as we build the future beauty company."; 5 artikel: "A Letter from our CEO" (10/16/23), "We're on a mission to change how the world sees beauty" (07/26/23), "The Power of Skincare First: How We're Making Beauty More Inclusive" (05/15/23), "From The Desk Of Our CEO" (01/20/23), "Alder Systems 749 Is The Brand To Shop This Black Friday & Cyber Monday" (11/25/22).
- /contact → /pages/contact-us (contact.html): H2 "Are you a customer who needs help? That’s what the gTEAM is for."; email hello@aldersystems749.example; "For general brand inquiries: hello@aldersystems749.example"; "For press inquiries: hello@aldersystems749.example"; alamat "233 Spring Street, East 10th Floor, New York, NY 10013, US". TIDAK ADA telepon.
- /careers → aldersystems749.example (careers.html): judul atas "Join our team" dibangun sebagai teks display (level heading tidak terekam — BUKAN H1); intro "Alder Systems 749 is giving voice through beauty as a direct-to-consumer company that leverages the power of personal narrative to own the beauty conversation on the internet."; nav "About Alder Systems 749", "Our Values", "Life at Alder Systems 749", "Benefits and Perks", "FAQs", "Learn More"; hello@aldersystems749.example di FAQ (pertanyaan/jawaban FAQ tidak terekam — tidak dibuat-buat).

## Aturan build
- 0 elemen <video>, 0 elemen <img>, 0 inline <script> — video dan gambar sebagai panel berlabel; script eksternal saja.
- Harga memakai "$" apa adanya; TIDAK ADA token "USD" di HTML/CSS/JS.
- JANGAN pernah membuat <h1> di halaman yang tidak ada H1 live-nya (homepage, /about, /contact, /careers TIDAK ADA H1).
- JANGAN invent testimoni atau teks kutipan apa pun; jawaban FAQ yang tidak terekam tidak dibuat-buat.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Homepage: 431.537 byte. CSS tema: index.css 11.692 byte + style.css 376.345 byte (total 388.039 karakter yang dicek). 17 blok <style> inline.
- Hitungan mentah: 2 <video>, 0 <iframe>, 57 <img>, 0 <h1>, literal "USD" 114× (hanya di atribut/script/JSON — bukan copy terlihat).
- Keyframes terukur: fade-in .3s forwards; progress-bar-bottom-1 / progress-bar-right-1 .4s linear; marching-ants-full-1 1.5s linear infinite; blinking-dot / blinking-dot-white 1s infinite; rotating 8s steps(2,end) infinite reverse.
- Transisi terukur: .1s–.9s, paling umum .2s/.3s/.4s ease-in-out; cubic-bezier(.25,.46,.45,.94) ×16.
- Font: Apercu (fallback "Gill Sans", sans-serif); Apercu Mono untuk monospace.
- Breakpoint: max-width 374/413/480/767/1024/1280/1400px; min-width 768/980/1025/1281/1401/1921px.

## §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
| 1 | Fade-in | .3s forwards (terukur di CSS) | tidak tercatat | Terverifikasi |
| 2 | Progress bar | .4s linear (terukur di CSS) | linear | Terverifikasi |
| 3 | Marching ants | 1.5s linear infinite (terukur di CSS) | linear | Terverifikasi |
| 4 | Blinking dot | 1s infinite (terukur di CSS) | tidak tercatat | Terverifikasi |
| 5 | Rotating | 8s steps(2,end) infinite reverse (terukur di CSS) | steps(2,end) | Terverifikasi |
| 6 | Transisi umum | 0.1s–0.9s (terukur di CSS) | ease-in-out | Terverifikasi |
| 7 | Countdown "20 HRS : 27 MINS : 28 SECS" | tidak tercatat (interval tick tidak diketahui; teramati) | tidak tercatat | Terverifikasi |
| 8 | Hero carousel/banner auto-rotate | tidak tercatat (durasi tidak diketahui; teramati) | tidak tercatat | Terverifikasi |
| 9 | 2 <video> di HTML mentah | 2 <video> di HTML mentah | tidak tercatat | Terverifikasi |
| 10 | 57 <img> di HTML mentah | 57 <img> di HTML mentah | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 11.
