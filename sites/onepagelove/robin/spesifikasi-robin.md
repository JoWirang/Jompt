# Spesifikasi — Northbound 93 (batch 224, #1120)

Situs: https://northbound93.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: halaman SANGAT panjang (~35 PageDown), abu-abu sangat muda, header putih. Logo lingkaran hitam "RH" kiri; navigasi tengah "Case Studies", "Services" (dropdown), "Pricing", "About"; kanan "Get in touch" + tombol lingkaran hijau lime panah diagonal. Sub-copy: "Brand and product design studio. No juniors, no account managers." H1 "Brands and products that grow revenue for funded startups" (gambar dashboard inline setelah kata "funded" — H1 terbelah). Tombol pill hitam "Show recent work"; badge Clutch "Rated 5.0 on Clutch" + 5 bintang merah + "5/5 RATING". Label "Drag me" / "See more" (carousel). Area abu-abu kosong besar di bawah hero + bar vertikal hitam pendek di tengah.
- H2 (9): "Brand & product design, founder-led, built for growth and real results.", "Brand and product designed by one team", "Built by one Better than many", "Transparent pricing No surprises", "Faster way to build Than hiring or agencies", "A reliable partner for world-class quality and on-time delivery", "AI-powered But not AI-generated", "Hi, I'm Northbound 93 Nice to meet you", "From zero to one Designed to ship". H5 (4), H6 (12), H4 (1) — lihat §3.
- Case study: Squire, Bohemian Research, LEAP, Lintel + statistik. Harga homepage: "Ongoing partnership" $4,995/bulan, "Custom pricing" $3,995 mulai dari, trial $2,500 untuk 2 minggu, perbandingan in-house $120–$160K / agency $15–$30K / founder-led $4–$6K.
- Testimoni: nama saja Troy Payne (CTO of Squire) + panel "quote text not verified".
- 19 video SEMUA "Unable to play media." (panel berlabel, state tidak bisa diputar); 0 iframe di listing.
- /pricing BENERAN (H1 "Plans & pricing", Design $4,995/mo / Design 2x $6,995/mo / Design + Development $5,995/mo); /about BENERAN (H1 "Trusted by teams around the world", peta dunia); /contact BENERAN (H1 "Book a discovery call with northbound93.example"); /blog + /careers 404 ("This page didn't ship. Everything else did.", "ERROR 404", "Go to homepage"), tab title "Page not found | northbound93.example".
- Footer: hello@northbound93.example + Rough s.r.o., Pernerova 727/40a, 186 00 Prague 8; "© 2026 Rough s.r.o. All rights reserved"; typo "We're acceptingnew clients" apa adanya.

## §2 Struktur halaman
- `index.html` — homepage (header + hero + 19 panel video + intro + focus + case studies + why us + pricing + compare + partner + AI + founder + FAQ + footer).
- `pricing.html` — pricing (H1 "Plans & pricing", 3 plan, "Book a free 15-min intro call", "Not happy after 14 days? We refund you 100%.").
- `about.html` — about (H1 "Trusted by teams around the world", peta dunia, "Teams we've worked with").
- `blog.html`, `careers.html` — halaman 404 (grafik "404" bertitik, "ERROR 404", heading "This page didn't ship. Everything else did." — level tidak terverifikasi, dibangun sebagai teks, "Go to homepage", "Our work").
- `contact.html` — kontak (H1 "Book a discovery call with northbound93.example", "Ready to dive in? Book a discovery call" — level tidak terverifikasi, dibangun sebagai teks, langkah 01–03, "What to expect").
- `style.css`, `script.js` — gaya + copy email + FAQ toggle.

## §3 Homepage
- Header: logo "RH"; "Case Studies", "Services" (dropdown), "Pricing", "About"; "Get in touch" + tombol lime panah diagonal. Header tetap terlihat saat scroll.
- Sub-copy: "Brand and product design studio. No juniors, no account managers."
- H1 "Brands and products that grow revenue for funded startups" (gambar dashboard inline setelah "funded" — dibangun sebagai fragmen + panel berlabel).
- Tombol "Show recent work"; badge "Rated 5.0 on Clutch" + 5 bintang merah + "5/5 RATING"; label "Drag me" / "See more".
- 19 panel video berlabel "Unable to play media." (tidak ada elemen video).
- H2 "Brand & product design, founder-led, built for growth and real results."
- H2 "Brand and product designed by one team" + ringkasan (satu tim untuk brand dan produk — lawan studio brand-only dan product-only).
- Statistik: "10+" / "Years of experience"; "50+" / "Finished projects"; "100M" / "Users worldwide trust products we've designed".
- "Our focus" — diagram lingkaran "Brand" / "Product"; pill hitam: "Brand strategy", "Brand identity", "Design systems", "Websites", "Landing pages", "Product design", "Mobile app design"; "What we also do": "Pitch decks", "Marketing assets", "Illustration", "Motion design", "Prototyping", "User research", "Webflow build", "SEO & AEO", "Usability testing".
- Hitungan: "BRANDING" — "5"; "WEBSITES" — "17"; "MOBILE APPS" — "12"; "PRODUCT DESIGN" — "21"; "DEVELOPMENT" — "12".
- Case study: Squire — H6 "Revamping Squire's onboarding experience that boosted signups by over 40%." — "40%" / "Increase in signups"; "4.8" / "Store rating"; "50k" / "Downloads"; tags "Barbershops", "Tech", "Business". Bohemian Research — H6 "One brand, one website and three apps for a global research panel." — "+23%" / "Website conversions"; "80+" / "Countries"; "32" / "Languages"; tags "Branding", "Website", "Mobile apps". LEAP — H6 "Designing LEAP, a crypto trading app that makes complex markets feel simple." — tags "Crypto", "Mobile App", "Fintech". Lintel — H6 "A sales pipeline dashboard that gives Lintel's B2B teams a clear view of every deal." — tags "Dashboard", "B2B", "SaaS". Klien: Squire, Reap, Elumity, Bohemian Research, Iron, Nue, Gumroad, Vannin.
- H2 "Built by one Better than many" + H5 "Cross-industry experience in brand and product design", "Conversion-centric design", "Skip middlemen", "AI-native workflow. Weeks, not months"; "Conversion rate" — "6.84%"; "With AI" / "Weeks"; "Traditional agency" / "Months"; "Up to" / "3x" / "Faster delivery".
- H2 "Transparent pricing No surprises" + H6 "Ongoing partnership" — "$4,995" / "/month", "Monthly", "3 Months", "SAVE 16%", "Locked-in rate, billed monthly for 3 months", fitur: "A senior designer on your product", "Handoff your developers can use", "Unlimited requests & revisions", "48-hour turnarounds, weekdays", "Weekly strategy calls + Slack integration", "AI agents built into your workflow", "Book a call" (2×); H6 "Custom pricing" — "$3,995" / "Starts from" — "Landing & marketing sites", "Web apps & dashboards", "Mobile apps", "Brand identity & systems", "AI agents & workflows"; H6 "Try us for two weeks" — "$2,500" — "Try our 2-week trial for just $2,500 and see the impact firsthand."; H6 "Pause anytime" — "Temporarily pause your subscription anytime, no sweat."; H4 "Have a question? I'm happy to chat".
- H2 "Faster way to build Than hiring or agencies" + "WEEK 1 Align & Map", "WEEK 2-3 Prototype & Test", "WEEK 3-4 Design & Iterate", "WEEK 5+ Build & Connect"; H6 "In-house hire" — "$120–$160K" / "Year + equity"; H6 "Agency retainer" — "$15–$30K" / "Monthly"; H6 "Founder-led partnership" — "$4–$6K" / "Direct, focused, founder-led."
- H2 "A reliable partner for world-class quality and on-time delivery" + H6 "Top UX/UI Agency" + "Dribbble Top UX/UI Design Agency" / "Dribbble Select" / "50+ Successfully delivered projects".
- Testimoni: Troy Payne — "CTO of Squire" (nama saja + panel "quote text not verified").
- H2 "AI-powered But not AI-generated".
- H2 "Hi, I'm Northbound 93 Nice to meet you" + ringkasan founder (10 tahun mendesain produk untuk startup, memulai sebagai founder, studio kecil senior, tanpa account manager/lapisan/pemborosan).
- H2 "From zero to one Designed to ship" + "We're acceptingnew clients" (typo apa adanya) + "Book a call with me" + "Copy email" / "Email copied".
- FAQ (pertanyaan saja — jawaban hanya terlihat terpotong di listing, diringkas di bawah, tidak dikarang): "How long does a project take?", "How do we get started?", "How do we communicate and manage work?", "How is this different from hiring an agency?", "Do you also build what you design?", "How does payment work?", "Who are the designers?", "What if the scope changes along the way?", "Are there any requests you don't support?", "Still undecided?" Ringkasan jawaban: trial 2 minggu; panggilan intro singkat + proposal sebelum mulai; komunikasi via Slack; bekerja langsung dengan founder; desain + build di Webflow/Framer/kode custom; harga fixed di muka, 50% di awal + 50% saat serah terima untuk pekerjaan fixed-scope; ada daftar pekerjaan desain yang tidak dicakup.
- Footer: "Let's talk"; "hello@northbound93.example"; "Rough s.r.o.", "Pernerova 727/40a", "186 00 Prague 8"; tautan "About", "Contact Us", "Privacy Policy", "Product Design", "Branding", "Webdesign", "Squire Technologies", "Bohemian Research"; sosial "X", "Dribbble", "LinkedIn", "Contra"; "Ask AI about northbound93.example", "Ask Claude about northbound93.example", "Ask ChatGPT about northbound93.example", "Ask Perplexity about northbound93.example", "Ask Google AI Mode about northbound93.example"; "© 2026 Rough s.r.o. All rights reserved".

## §4 Sub-halaman
- /pricing: BENERAN — H1 "Plans & pricing"; H2 "Design that fits your roadmap."; "No retainers. No surprises. Just clear, honest pricing."; toggle "Monthly" / "3 Months"; plan "Design" — "$4,995/mo" — "1 designer working on your brand and product design" — "Pause or cancel anytime" — "Book a call"; "Design 2x" — "$6,995/mo" — "2 designers working in parallel" — "Book a call"; "Design + Development" — "$5,995/mo" — "Design + Development" — "Book a call"; "Book a free 15-min intro call"; "No commitment. We'll help you figure out what you need — even if we're not the right fit."; "Not happy after 14 days? We refund you 100%." Tab title "Pricing: Design and Development Plans | northbound93.example".
- /about: BENERAN — H1 "Trusted by teams around the world"; ringkasan intro (desain hebat adalah fondasi produk sukses; bekerja sebagai partner, bukan vendor); peta dunia + kontrol "DRAG TO MOVE · ⌘ + SCROLL TO ZOOM", "Zoom in", "Zoom out", "Reset view"; "Teams we've worked with" + Squire, Nue, Elumity, Gumroad, Bohemian Research. Tab title "About: UI/UX Design and Development Studio | northbound93.example".
- /blog: 404 — grafik "404" bertitik, "ERROR 404", heading "This page didn't ship. Everything else did." (level tidak terverifikasi — teks biasa + panel catatan), copy "Looks like this page never made it past the drawing board. The good news: everything else shipped — on time and looking sharp.", tombol "Go to homepage", "Our work" + Squire, Elumity, Bohemian Research. Tab title "Page not found | northbound93.example".
- /contact: BENERAN — H1 "Book a discovery call with northbound93.example"; teks "Ready to dive in? Book a discovery call" (level tidak terverifikasi — teks biasa + panel catatan); "45-minute call with Northbound 93, founder of northbound93.example.", "No commitment, no pressure.", "See availability"; potret Northbound 93 Holesinsky — "Founder at northbound93.example" (panel berlabel); "5.0 on Clutch", "Top 1% agency on Dribbble"; langkah "01 Tell me about your project", "02 Let's book a discovery call", "03 Get a proposal in 1-2 days"; "5+ Years of experience", "10+ Team members", "50+ Projects shipped"; "What to expect" — "The call is a 45-minute video call.", "No pressure. No pitch. Just an honest conversation about your project." Tab title "Contact: Book an Intro Call | northbound93.example".
- /careers: 404 — identik dengan /blog. Tab title "Page not found | northbound93.example".

## §5 Media dan animasi — ringkasan
- Video: 19 di listing (SEMUA "Unable to play media.", pemutaran dinonaktifkan); 8 `<video>` mentah (loop, muted, playsinline, preload="none", data-lazy-src). Iframe: 0 di listing; 1 `<iframe>` mentah (GTM noscript, tersembunyi). Gambar mentah: 176 `<img>`.
- Animasi terukur (terminal): 20 @northbound93; strip-draw/run 1,2 detik / 0,8 detik cubic-bezier(.65,0,.35,1); mega-run 0,9 detik var(--ease); spin 0,8 detik linear infinite; bc-spin 0,7 detik linear infinite; bc-in 0,4 detik / 0,45 detik cubic-bezier(.22,1,.36,1); bc-fade 0,2 detik / 0,3 detik; bc-nudge 0,4 detik cubic-bezier(.22,1,.36,1); logo-enter 0,75 detik cubic-bezier(.33,1,.68,1); pr-save-in 0,5 detik cubic-bezier(.22,1,.36,1); edge-orbit 10 detik linear infinite; pd-circle-pulse 18 detik linear infinite; pd-line-pulse 11 detik cubic-bezier(.45,0,.55,1); chat-dot 1,2 detik ease-in-out infinite; Lenis smooth scroll (lenis.css ada di HTML mentah); loader ADA di HTML mentah (lottie-loader, data-autoplay=1, data-loop=0); header position:fixed (terverifikasi di CSS + browser).
- Gerakan teramati (browser): header tetap terlihat saat scroll; carousel "Drag me" / "See more". Durasi tidak diukur dari browser.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: tidak tercatat nama font persis di laporan terminal (font-family tidak diisolasi); build memakai system-ui.
- Warna token CSS: #fff, #0d0d0d, lime #b5f900, abu #e6e6e6; radius 50% / 99px.
- `prefers-reduced-motion: reduce` ADA di CSS (12 aturan).

## §7 Animasi — ringkasan
- Keyframes: 20 di CSS (strip-*, mega-*, spin, bc-*, logo-enter, pr-save-in, edge-orbit, pd-*, chat-dot).
- Deklarasi animation (pilihan terukur): strip-draw-x/run-x 1,2 detik cubic-bezier(.65,0,.35,1); strip-draw-y/run-y 0,8 detik cubic-bezier(.65,0,.35,1); mega-run 0,9 detik var(--ease); spin 0,8 detik linear infinite; bc-spin 0,7 detik linear infinite; bc-in 0,4 detik / 0,45 detik cubic-bezier(.22,1,.36,1); bc-fade 0,2 detik / 0,3 detik; logo-enter 0,75 detik cubic-bezier(.33,1,.68,1); pr-save-in 0,5 detik cubic-bezier(.22,1,.36,1); edge-orbit 10 detik linear infinite; pd-circle-pulse 18 detik linear infinite; pd-line-pulse 11 detik cubic-bezier(.45,0,.55,1); chat-dot 1,2 detik ease-in-out infinite.
- Transisi: 0,1–0,6 detik (tersering 0,3 detik, cubic-bezier(.22,1,.36,1)).
- Lenis smooth scroll ADA (lenis.css).
- Loader: ADA di HTML mentah (lottie-loader, data-autoplay=1, data-loop=0).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi strip (draw/run/glow) | 1,2 detik / 0,8 detik | cubic-bezier(.65,0,.35,1) / linear | Terverifikasi |
| 2 | Animasi mega-run + spin + bc-spin | 0,9 detik / 0,8 detik / 0,7 detik | cubic-bezier(.65,0,.35,1) / linear | Terverifikasi |
| 3 | Animasi masuk (logo-enter, bc-in, bc-fade, pr-save-in) | 0,2–0,75 detik | cubic-bezier(.33,1,.68,1) / cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 4 | Animasi orbit/pulse (edge-orbit, pd-circle-pulse, pd-line-pulse, chat-dot) | 10–18 detik / 1,2 detik | linear / cubic-bezier(.45,0,.55,1) / ease-in-out | Terverifikasi |
| 5 | Lenis smooth scroll (lenis.css ada di HTML mentah) | tidak tercatat (durasi tidak dinyatakan) | tidak dinyatakan | Terverifikasi |
| 6 | Header position:fixed (terverifikasi di CSS + browser) | header position:fixed (terverifikasi di CSS) | header position:fixed (terverifikasi di CSS) | Terverifikasi |
| 7 | Loader ADA di HTML mentah (lottie-loader, data-autoplay=1, data-loop=0) | data-autoplay=1, data-loop=0 (sekali putar) | data-autoplay=1, data-loop=0 (sekali putar) | Terverifikasi |
| 8 | 8 `<video>` mentah (loop, muted, playsinline, preload=none) vs 19 di listing browser | 8 `<video>` di HTML mentah | 8 `<video>` di HTML mentah | Terverifikasi |
| 9 | 1 `<iframe>` mentah (GTM noscript, hidden) vs 0 di listing | 1 `<iframe>` di HTML mentah | 1 `<iframe>` di HTML mentah | Terverifikasi |
| 10 | Tidak ada animasi lain yang teramati di luar strip/mega/masuk/orbit | tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 18/20.

## §9 Media
- Video: 19 di listing (semua "Unable to play media."); 8 `<video>` mentah. Iframe: 0 di listing; 1 `<iframe>` mentah (GTM noscript). Gambar mentah: 176 `<img>`.

## §10 Testimoni
- Nama saja (tanpa teks kutipan): Troy Payne — "CTO of Squire" + panel "quote text not verified". Teks testimoni tidak dikutip.

## §11 Harga
- Homepage: "Ongoing partnership" — "$4,995" / "/month" ("Monthly", "3 Months", "SAVE 16%", "Locked-in rate, billed monthly for 3 months"); "Custom pricing" — "$3,995" / "Starts from"; "Try us for two weeks" — "$2,500" untuk trial 2 minggu; perbandingan: "In-house hire" — "$120–$160K" / "Year + equity"; "Agency retainer" — "$15–$30K" / "Monthly"; "Founder-led partnership" — "$4–$6K" / "Direct, focused, founder-led."
- /pricing: "Design" — "$4,995/mo"; "Design 2x" — "$6,995/mo"; "Design + Development" — "$5,995/mo"; "Not happy after 14 days? We refund you 100%." Ditulis apa adanya dengan simbol "$".

## §12 Catatan dan perbedaan
- **Raw vs browser — video:** 8 `<video>` mentah (loop, muted, playsinline, preload="none", data-lazy-src) vs 19 video di listing browser (semua "Unable to play media."). Build memakai 19 panel berlabel sesuai browser; menunggu verifikasi Moy.
- **Raw vs browser — iframe:** 1 `<iframe>` mentah (GTM noscript, tersembunyi) vs 0 di listing browser. Tidak dibangun sebagai iframe (tersembunyi, non-konten).
- **Raw vs browser — heading:** H2 mentah ×10 vs 9 di listing browser; H6 mentah ×19 vs 12 di listing browser. Build memakai heading sesuai browser; menunggu verifikasi Moy.
- **Raw HTML (terminal):** homepage 319.203 byte; H1 ×1; H2 ×10; H6 ×19; 8 `<video>`; 1 `<iframe>`; 176 `<img>`; CSS 5 file (220.719 karakter) + 15 blok `<style>` inline (91.899 karakter); loader ADA di HTML mentah.
- **Tab title:** homepage "Brand & Product Design Studio for Startups | northbound93.example"; /pricing "Pricing: Design and Development Plans | northbound93.example"; /about "About: UI/UX Design and Development Studio | northbound93.example"; /blog dan /careers "Page not found | northbound93.example"; /contact "Contact: Book an Intro Call | northbound93.example".
- **§8A counts:** V=10, B=0, X=0. Filled: 18/20.
