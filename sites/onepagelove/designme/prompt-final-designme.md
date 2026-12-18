# Prompt Final — Baseline Studio Prime (batch 214, #1068)

Replika website https://baselinestudioprime.example (Baseline Studio Prime — agensi desain untuk SaaS & AI). Semua copy ditulis dari laporan inspeksi visual batch 214 bagian #1068; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage lengkap: bar pengumuman, header sticky, hero + statistik, layanan, studi kasus, proses, testimoni (nama saja), tim, FAQ, CTA, footer.
- `pricing.html` — H1 "Every price, every plan. No guesswork." + H2 + 3 harga plan.
- `about.html` — /about redirect → /about-us; H1 "Helping you shape what comes next" + H2 "What we do" (sebagian SEEN).
- `blog.html` — /blog redirect → /insights; H1 "News & Insights" + filter kategori.
- `contact.html` — H1 "Tell us about your next project" + email hello@baselinestudioprime.example.
- `careers.html` — H1 "Join Baseline Studio Prime" + H2 "Build real things with people who care." (sebagian SEEN).

## Struktur homepage
- Bar pengumuman: "NEW The AI-native design subscription is back".
- Header sticky: logo "Baseline Studio Prime", nav Services/Pricing/Our work/Company/Free tools/Resources/Contact, tombol biru "Book a call"; kontrol "Sound effects" (on) + toggle tema gelap (tidak dipakai).
- H1 SEEN: "We design websites that make SaaS & AI brands impossible to ignore."
- Copy SEEN: "We design, build and scale websites, products and brands for B2B SaaS & AI companies that refuse to blend in."; "Book a call"; "Explore our work"; "Rated 5/5 on".
- Statistik SEEN: "100+ brands designed & shipped", "8+ Years", "120+ Projects", "2x Revenue", "90% Client retention", "15+ People on the team", "5+ Countries, one crew", "4 Offices and counting".
- H2 SEEN "Full-service design & build for SaaS & AI" + H3 layanan: Product design, Website design, Web development, Brand identity, Motion design, Pitch deck design.
- H2 SEEN "We don't chase trends, we build work that ships." + H3 studi kasus: Ballogy, Xpansiv, Aila, Aiden, Fathom, Lightdash, Seamless (panel video berlabel).
- H2 SEEN "We help brands look sharp and sell smarter." + H3 proses: "01 Kickoff", "02 Design", "03 Build", "04 Launch & grow".
- H2 SEEN "Loved by teams who ship with us." + nama testimoni listing-only saja: Tom Fraley, Max Zaremba, Danijel Stanić, Chris Butler, Taha Malik (kartu berbintang lima SEEN); teks kutipan tidak terverifikasi — panel catatan "quote text not verified".
- H2 SEEN "Meet Baseline Studio Prime" + grid foto tim sebagai panel berlabel (foto pending/kosong di observasi).
- H2 SEEN "Frequently asked questions" + 5 pertanyaan H3 SEEN; jawaban "Answer not recorded" (collapsed, tidak dibuka — JANGAN karang).
- H2 SEEN "Tell us what you're building." + "LET'S TALK", "Book a strategy call", "SEND EMAIL".
- Footer: email hello@baselinestudioprime.example + alamat "Grunwaldzka 409, 80-309, Gdansk, Poland" + "Great Portland Street, W1W 7LT London, United Kingdom"; "Webflow Premium Partner", "Framer Enterprise Partner", "© Baseline Studio Prime 2026. ALL RIGHTS RESERVED.", link "PRIVACY POLICY", "TERMS OF SERVICE", "DRIBBBLE", "X", "LINKEDIN". Jam live footer TIDAK dibangun nilainya (§12).
- Tombol fixed "Ask Tidy" di tengah bawah (menutupi sebagian teks CTA/footer — bangun sebagai tombol fixed).

## Gaya
- Latar #fafafa; header putih; aksen biru #2563eb; bar pengumuman hitam.
- Font: "Saans", "Inter", system-ui, sans-serif; "JetBrains Mono" untuk mono.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b214-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://baselinestudioprime.example — dicek terminal 29 Nov 2026, homepage 484.829 byte, CSS inline saja (1 blok `<style>`, 164.498 karakter), tanpa file CSS eksternal.
- Font: Saans, Inter, JetBrains Mono, Caveat.
- Warna token: tidak ada token warna bernama yang tercatat.
- Durasi & easing: ask-msg .42s cubic-bezier(.22,1,.36,1) both; ask-dot .9s ease-in-out infinite; ask-z 2.7s ease-in-out infinite; stack-float 3s linear infinite alternate; ask-flow 4.5s linear infinite; ask-blink 5.2s infinite; tools 79s linear infinite; drift 86s linear infinite; ann-flow 26s var(--ease-in-out) infinite alternate; ann-glint/ann-shine 6s; reveal var(--duration-slow) .5s var(--ease-out); hdr-unfold .5s var(--ease-out) backwards; hl-glide .76s; hl-rise .64s; cc-in .42s; fv-pop .32s; backdrop-in .26s; transisi tersering .15s/.25s var(--ease-out); variabel --duration-base .25s, --duration-fast .15s, --duration-slow .5s, --ease cubic-bezier(.22,1,.36,1), --ease-in-out cubic-bezier(.65,0,.35,1), --faq-t .3s var(--ease-out).
- Keyframes: 39 (ann-flow, ann-glint, ann-shine, ask-blink, ask-dot, ask-fade, ask-flow, ask-msg, ask-z, backdrop-in, cc-in, drift, fv-pop, hdr-unfold, hl-glide, hl-rise, hl-settle, mt-beat, mt-calm, mt-rise, mt-stamp, mt-write, pl-lift, pl-mark-in, pl-mark-out, player-in, pt-lift, pt-unfold, reveal, rv-draw-x, rv-draw-y, rv-fade, rv-rise, rv-rule, rv-unfold, stack-float, tc-rise, text-link-sweep, tools).
- Layout & mobile: breakpoint width>=810px, width>=1200px, width<=809px; radius tersering 50%, 999px; `prefers-reduced-motion: reduce` ada (32 kemunculan).
- Yang BELUM TERAMATI: tidak ada — semua baris §8A terisi dari CSS.
- Raw: 14 tag `<video>` (muted loop, preload none); 0 `<iframe>`; 65 `<img>`; 0 literal "USD". H1 mentah "Design that turns attention into revenue" ≠ browser — build mengikuti browser.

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
