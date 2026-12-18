# Prompt Final — Pica Collective Craft – Deck (batch 218, #1089)

Replika website https://picacollectivecraft.example (Pica Collective Craft – Deck). Build ini = VARIAN A (kunjungan pertama, $249). Varian B dicatat lengkap di §12 spesifikasi + laporan beda saja, TIDAK dibangun di HTML. Semua copy ditulis dari laporan inspeksi visual batch 218 bagian #1089; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage Varian A.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman Vercel 404 yang sama ("404: NOT_FOUND" teks biasa + "Code: DEPLOYMENT_NOT_FOUND" + "Go back home").

## Struktur homepage — Varian A
- Header: logo bookmark hitam, nav "Case studies" / "What’s inside" / "Find your stack" / "AI Agents", tombol "Buy the Pica Collective Craft".
- Eyebrow "THE Pica Collective Craft FOR CONSUMER APPS"; hero "Ship features users can't stop using" (LEVEL TIDAK DINYATAKAN — teks biasa, index H1 count 0); "From first tap to loyal user: a complete system for designing consumer apps people can't put down."; "Download now", "GET THE Pica Collective Craft", "$249"; "4,000+ products shipped", "4.7/5 from 1,200+ reviews", "300+ case studies"; strip logo Figma / Notion / Framer / Product School / RevenueCat / LottieFiles / App Masters / Subclub.
- H2 "Inside The Pica Collective Craft"; H3 "First, you get the Pica Collective Craft", "Then, you get the stacks", "And the most advanced AI in product design"; "The top stacks people are buying right now."
- H2 "Everything you need to ship products people actually want."; H3 "In the last 10 years, consumer app success looks like this:"; "A founder's cheat sheet for the metrics that matter."; "Product-led growth isn't a tactic, it's the whole strategy."; "Here's how the system works:"; "The stacks are where the magic happens"; "Want a custom stack? Book a consultation"; "Bartek, The Pica Collective Craft".
- H2 "Learn what actually works (and what doesn't)"; H2 "This is why product is the growth lever"; counter "+40%", "+83%", "+20%"; H2 "How great consumer teams ship".
- H2 "What's inside the Pica Collective Craft"; H2 "What makes Pica Collective Craft different" (dua kali, dua seksi); H2 "Featured Stacks"; 10 stack masing-masing $99: Product-Market Fit Stack, AI Product Stack, Pricing Stack, Viral Growth Stack, Onboarding Stack, Activation Stack, Paywall & Monetisation Stack, Product Design Stack, Re-Engagement Stack, Positioning Stack; CTA + tombol mengambang biru "Find your stack".
- H2 "What founders are saying about the Pica Collective Craft"; nama testimoni SEEN SAJA: Tom Bennet, Chris, Aysha, Lyle, Ayman, James, Sujay (panel "quote text not verified"); H2 "And the results speak for themselves".
- H2 "From the Pica Collective Craft's author"; H2 "Meet Bartek Pucek"; "Seven years of building consumer apps, distilled into one Pica Collective Craft."
- H2 "Trusted by the best product teams in the world"; H2 "The future of product is AI"; H3 "The AI Pica Collective Craft is here"; H2 "Meet the first AI product designer"; H2 "The AI Pica Collective Craft is the last skill you'll ever need in product design"; H2 "Playbooks vs. AI Pica Collective Craft"; "Figma Plugin"; "AI Pica Collective Craft Figma Plugin".
- H2 "The Pica Collective Craft" (seksi pembelian akhir); "Get lifetime access to AI Pica Collective Craft today"; "Compare our product"; "Your 30-day money-back guarantee" (listing-only — teks biasa + catatan); "GET THE Pica Collective Craft", "$249".
- H2 "Frequently Asked Questions"; 5 pertanyaan FAQ (jawaban "Answer not recorded").
- Footer: "Back to top", "Turn features into loyal customers", "Seven years of building consumer apps, distilled into one Pica Collective Craft.", "Bartek", link 12 stack, "© 2026 picacollectivecraft.example — All rights reserved.", "Contact", "Follow on Twitter/X"; TANPA email/alamat/telepon.

## Gaya
- Latar putih; teks gelap; tombol mengambang biru "Find your stack".
- Font: Open Sauce Sans.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b218-base` tepat 1× di style.css.
- H1 per halaman: index 0, pricing 0, about 0, blog 0, contact 0, careers 0.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://picacollectivecraft.example — dicek terminal 29 Nov 2026, homepage 163.422 byte, CSS 3 file (total 64.175 karakter) + inline `<style>` 12.909 karakter. **Terminal mengembalikan VARIAN B** (raw H1 "Trigger the right emotions, make any app feature land").
- Font: Open Sauce Sans.
- Warna token: latar putih; teks gelap; tombol biru.
- Durasi & easing: 19 keyframes — aichat-caret 1.1s step-end infinite; aichat-shimmer 2s linear infinite; askfaq-pulse 1.1s ease-in-out infinite; avatar-shimmer 3.4s ease-in-out infinite; card-advance .7s cubic-bezier(.22,.61,.36,1); card-backedge .7s; ff-catch .4s ease-out; ff-cycle .75s cubic-bezier(.3,1,.3,1); ff-drop .55s cubic-bezier(.3,1.1,.4,1); ff-fly .4s cubic-bezier(.2,.7,.2,1); ff-pulse 1.1s ease-in-out infinite; ff-sheet-up .35s cubic-bezier(.22,.61,.36,1); ff-stackin .38s cubic-bezier(.2,.7,.2,1); logostrip-marquee 24s linear infinite; logostrip-marquee-quad 52s linear infinite; proof-glide 36s linear infinite; rev-glide 60s linear infinite; send-hit .35s; sx-fade .3s. Easing tersering cubic-bezier(.4,0,.2,1) (5×); transisi .15/.2/.3/.35/.4/.45/.5/.65s.
- Layout & mobile: breakpoint 700/760/800/900/1000 px; position:fixed 6×; sticky 1×; `prefers-reduced-motion: reduce` ADA (15 aturan).
- Yang BELUM TERAMATI: tidak ada — semua sel §8A terverifikasi dari terminal (V=10).
- Raw: H1 "Trigger the right emotions, make any app feature land" (Varian B — build mengikuti browser Varian A); 14 H2 (13 H2 listing Varian B + "Steal the Activation stack, free"); 4 H3 (Varian B); 0 `<video>`; 1 `<iframe>` (GTM noscript tersembunyi, 0×0, display:none — bukan konten, tidak dibangun); 134 `<img>`; 0 literal "USD".

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | logostrip-marquee (strip logo) | 24 detik | linear | Terverifikasi |
| 2 | rev-glide (karusel testimoni) | 60 detik | linear | Terverifikasi |
| 3 | proof-glide | 36 detik | linear | Terverifikasi |
| 4 | card-advance | 0,7 detik | cubic-bezier(.22,.61,.36,1) | Terverifikasi |
| 5 | ff-fly | 0,4 detik | cubic-bezier(.2,.7,.2,1) | Terverifikasi |
| 6 | askfaq-pulse | 1,1 detik | ease-in-out | Terverifikasi |
| 7 | avatar-shimmer | 3,4 detik | ease-in-out | Terverifikasi |
| 8 | aichat-caret | 1,1 detik | step-end | Terverifikasi |
| 9 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 10 | Transisi tersering .15–.3s | 0,15–0,3 detik | cubic-bezier(.4,0,.2,1) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 20/20.
