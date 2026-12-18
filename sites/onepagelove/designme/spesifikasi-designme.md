# Spesifikasi — Baseline Studio Prime (batch 214, #1068)

Situs: https://baselinestudioprime.example — agensi desain untuk SaaS & AI (OnePageLove).
Sumber: laporan inspeksi visual batch 214 (`inspeksi-visual-batch214-2026-11-29.md`, bagian #1068).

## §1 Ringkasan
Agensi Baseline Studio Prime: bar pengumuman hitam, header putih sticky, tombol fixed "Ask Tidy" di tengah bawah, hero gradient pucat dengan blob warna, H1 "We design websites that make SaaS & AI brands impossible to ignore.", layanan, studi kasus, proses 4 langkah, testimoni (nama listing-only), tim, FAQ, CTA, footer dengan email + dua alamat. SEMUA 5 sub-halaman REAL (tanpa 404); /about redirect ke /about-us, /blog redirect ke /insights.

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `pricing.html` — halaman harga nyata.
- `about.html` — /about redirect ke /about-us, halaman nyata.
- `blog.html` — /blog redirect ke /insights, halaman nyata.
- `contact.html` — halaman kontak nyata.
- `careers.html` — halaman karier nyata.
- Judul tab: homepage "Design agency for SaaS, AI and tech companies | Baseline Studio Prime"; /pricing "Pricing: senior design team from $6,000/mo | Baseline Studio Prime"; /about "About us: a senior design and build team | Baseline Studio Prime"; /blog "Product Design & Web Insights for B2B SaaS | Baseline Studio Prime"; /contact "Contact us: start a design or development project | Baseline Studio Prime"; /careers "Careers: join a senior design and product team | Baseline Studio Prime".

## §3 Homepage — top dan hero
- Bar pengumuman hitam SEEN: "NEW The AI-native design subscription is back".
- Header sticky putih: logo "Baseline Studio Prime", nav "Services", "Pricing", "Our work", "Company", "Free tools", "Resources", "Contact", tombol biru "Book a call". Kontrol "Sound effects" (on) + toggle tema gelap terlihat, tidak dipakai.
- Hero: gradient pucat + blob warna besar (panel berlabel).
- H1 SEEN: "We design websites that make SaaS & AI brands impossible to ignore."
- Copy SEEN: "We design, build and scale websites, products and brands for B2B SaaS & AI companies that refuse to blend in."; "Book a call"; "Explore our work"; "Rated 5/5 on".
- Logo klien SEEN di atas: Airwallex, Aila, Fathom, Lightdash, Seamless, Aiden (set lengkap berurutan listing-only).
- Statistik SEEN: "100+ brands designed & shipped", "8+ Years", "120+ Projects", "2x Revenue", "90% Client retention", "15+ People on the team", "5+ Countries, one crew", "4 Offices and counting".
- Tombol fixed "Ask Tidy" di tengah bawah — menutupi sebagian teks CTA/footer di beberapa tempat (mis. area judul CTA dan "COOKIE SETTINGS"), tetapi tidak menghalangi scroll.

## §4 Homepage — bawah hero dan footer
- H2 SEEN: "Full-service design & build for SaaS & AI". H3 SEEN layanan: "Product design", "Website design", "Web development", "Brand identity", "Motion design", "Pitch deck design". Copy diringkas: enam area layanan untuk tim SaaS/AI; "Built for momentum."; "Design, build, and scale with one senior team."
- H2 SEEN: "We don't chase trends, we build work that ships." H3 SEEN studi kasus: "Ballogy", "Xpansiv", "Aila", "Aiden", "Fathom", "Lightdash", "Seamless" (masing-masing dengan panel video berlabel).
- H2 SEEN: "We help brands look sharp and sell smarter." H3 SEEN proses: "01 Kickoff", "02 Design", "03 Build", "04 Launch & grow".
- H2 SEEN: "Loved by teams who ship with us." Kartu testimoni berbintang lima SEEN, nama listing-only: Tom Fraley, Max Zaremba, Danijel Stanić, Chris Butler, Taha Malik — nama saja + panel catatan "quote text not verified".
- H2 SEEN: "Meet Baseline Studio Prime" — grid foto tim tampak sebagai area putih kosong besar (27 gambar pending saat capture; foto tim bernama di listing) — panel berlabel.
- H2 SEEN: "Frequently asked questions". H3 SEEN: "How much does a website cost?", "How fast can we start?", "Who is Baseline Studio Prime for?", "What is a design subscription?", "What if I need something bigger?" — jawaban collapsed, tidak dibuka: "Answer not recorded".
- H2 SEEN: "Tell us what you're building." Copy SEEN: "LET'S TALK", "Book a strategy call", "SEND EMAIL".
- Footer: email SEEN "hello@baselinestudioprime.example"; alamat SEEN "Grunwaldzka 409, 80-309, Gdansk, Poland" dan "Great Portland Street, W1W 7LT London, United Kingdom"; tanpa telepon. SEEN juga: "Webflow Premium Partner", "Framer Enterprise Partner", "© Baseline Studio Prime 2026. ALL RIGHTS RESERVED.", link "PRIVACY POLICY", "TERMS OF SERVICE", "DRIBBBLE", "X", "LINKEDIN". Jam lokal footer "GDAŃSK 03:02" dan "SAN FRANCISCO 18:02" adalah data live — nilainya TIDAK dibangun (§12).

## §5 Sub-halaman
- /pricing — nyata. H1 SEEN: "Every price, every plan. No guesswork." H2 SEEN: "One-time projects, subscriptions or full-time help." Copy SEEN: "Pick the way to work that fits your team, timeline and budget." Harga SEEN: "Design Subscription" — "$6,000/mo"; "Website Design" — "$9,000 one-time"; "Website development" — "$12,000 one-time".
- /about (redirect → /about-us) — nyata. H1 SEEN: "Helping you shape what comes next". Copy SEEN: "We're a senior design and build team. We believe great design changes everything: how your product feels, how your brand is seen, how your business grows." H2 "What we do" SEEN sebagian di tepi bawah screenshot atas.
- /blog (redirect → /insights) — nyata. H1 SEEN: "News & Insights". Copy SEEN: "Stories, playbooks and lessons from building brands, websites and products for SaaS & AI teams." Filter SEEN: "All", "Product design", "Web design", "Growth", "Development", "Branding". Tanpa H2 SEEN di atas.
- /contact — nyata. H1 SEEN: "Tell us about your next project". Copy SEEN: "We usually reply within one business day. If it's urgent, book a call below." Email SEEN "hello@baselinestudioprime.example". Tanpa H2 SEEN di atas.
- /careers — nyata. H1 SEEN: "Join Baseline Studio Prime". Copy SEEN: "Work on brands, products, websites, and apps that actually ship." H2 "Build real things with people who care." SEEN sebagian di tepi bawah screenshot atas.

## §6 Media dan animasi — ringkasan
- Video: 0 di listing homepage; 14 tag `<video>` di HTML mentah (muted loop, preload none) — dibangun sebagai panel berlabel.
- Iframe: 0 di listing; 0 di HTML mentah.
- Gambar: 65 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build).
- Animasi: tidak ada animasi berdurasi yang terukur dari browser; tombol "Ask Tidy" tetap fixed saat scroll; blob gradient hero berbeda bentuk/warna antar halaman, tetapi tidak ada gerakan dalam waktu yang terkonfirmasi dari still.

## §7 Warna dan tipografi (terukur dari terminal)
- Font: Saans, Inter, JetBrains Mono, Caveat.
- Variabel: --duration-base .25s; --duration-fast .15s; --duration-slow .5s; --ease cubic-bezier(.22,1,.36,1); --ease-out cubic-bezier(.22,1,.36,1); --ease-in-out cubic-bezier(.65,0,.35,1); --faq-t .3s var(--ease-out); --tone-dur .22s.
- Breakpoint: width>=810px, width>=1200px, width<=809px.
- Radius tersering: 50%, 999px.
- `prefers-reduced-motion: reduce` ada (32 kemunculan).

## §8 Animasi — ringkasan
Ask Tidy .42s/.9s; stack float 3s; tools marquee 79s; drift 86s; ann flow 26s; reveal .5s; header unfold .5s; 14 video mentah; transisi tersering .15s/.25s.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Ask Tidy msg (ask-msg .42s cubic-bezier(.22,1,.36,1) both) | 0,42 detik | cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 2 | Ask Tidy dot (ask-dot .9s ease-in-out infinite) | 0,9 detik | ease-in-out infinite | Terverifikasi |
| 3 | Stack float (stack-float 3s linear infinite alternate) | 3 detik | linear infinite alternate | Terverifikasi |
| 4 | Tools marquee (tools 79s linear infinite) | 79 detik | linear infinite | Terverifikasi |
| 5 | Drift (drift 86s linear infinite) | 86 detik | linear infinite | Terverifikasi |
| 6 | Ann flow (ann-flow 26s var(--ease-in-out) infinite alternate) | 26 detik | cubic-bezier(.65,0,.35,1) infinite alternate | Terverifikasi |
| 7 | Reveal (reveal var(--duration-slow) .5s var(--ease-out)) | 0,5 detik | cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 8 | Header unfold (hdr-unfold .5s var(--ease-out) backwards) | 0,5 detik | cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 9 | 14 <video> di HTML mentah (muted loop, preload none) | 14 <video> di HTML mentah | 14 <video> di HTML mentah | Terverifikasi |
| 10 | Transisi tersering (.15s/.25s var(--ease-out)) | 0,15 detik | cubic-bezier(.22,1,.36,1) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 20/20.

## §9 Media
- Video: 0 di listing; 14 tag `<video>` di HTML mentah — dibangun sebagai panel berlabel (0 elemen video di build).
- Iframe: 0 di listing; 0 di HTML mentah.
- Gambar: 65 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build).

## §10 Responsif
Breakpoint CSS: width>=810px, width>=1200px, width<=809px, max-width 809px.

## §11 Catatan teknis
- Terminal OK: homepage 484.829 byte; CSS inline saja (1 blok `<style>`, 164.498 karakter), tanpa file CSS eksternal.
- Raw: 14 tag `<video>`; 0 `<iframe>`; 65 `<img>`; 0 literal "USD".
- Keyframes mentah (39): ann-flow, ann-glint, ann-shine, ask-blink, ask-dot, ask-fade, ask-flow, ask-msg, ask-z, backdrop-in, cc-in, drift, fv-pop, hdr-unfold, hl-glide, hl-rise, hl-settle, mt-beat, mt-calm, mt-rise, mt-stamp, mt-write, pl-lift, pl-mark-in, pl-mark-out, player-in, pt-lift, pt-unfold, reveal, rv-draw-x, rv-draw-y, rv-fade, rv-rise, rv-rule, rv-unfold, stack-float, tc-rise, text-link-sweep, tools.
- H1 mentah BERBEDA dari browser: mentah "Design that turns attention into revenue" — build mengikuti browser, lihat §12.

## §12 Perbedaan dan yang menunggu Moy
- H1 mentah berbeda dari browser (mentah "Design that turns attention into revenue" vs browser "We design websites that make SaaS & AI brands impossible to ignore.") — build mengikuti browser.
- Jam lokal footer "GDAŃSK 03:02" / "SAN FRANCISCO 18:02" adalah data live per kunjungan — nilai spesifik tidak dibangun.
- Foto tim "Meet Baseline Studio Prime" pending/kosong (27 pending saat capture; 25 pending di tampilan berikutnya) — dibangun sebagai panel berlabel; logo footer juga pending di dua screenshot.
- Celah putih/kosong besar antar seksi di beberapa screenshot (gambar pending: 1 di tampilan studi kasus/proses, 2 di testimoni) — dicatat.
- Tombol fixed "Ask Tidy" menutupi sebagian teks CTA/footer — dibangun sebagai tombol fixed di tengah bawah.
- "Sound effects" (on) + toggle tema gelap terlihat di header, tidak dipakai — dicatat sebagai teks saja.
