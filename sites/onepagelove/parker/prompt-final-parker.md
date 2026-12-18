# Prompt Final — Cinder Works 14 (batch 222, #1107)

Replika website https://cinderworks14.example (Cinder Works 14 — AI creative strategist untuk iklan). Semua copy ditulis dari laporan inspeksi visual batch 222 bagian #1107; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage: nav pill putih + hero ungu (H1 "The way you make ads is about to change forever" + kursor typewriter) + pembuka + Step 1–3 + background + pembeda + paket 3 tier + testimoni (nama saja) + CTA + footer.
- `pricing.html`, `about.html`, `blog.html`, `contact.html` — halaman 404 Framer identik, H1 "Page not found".
- `careers.html` — halaman careers, H1 "Join Cinder Works 14!".

## Struktur homepage
- Nav pill putih: wordmark merah "Cinder Works 14"; "How it works", "Why Cinder Works 14", "Pricing", "Testimonials"; tombol hitam "Hire Cinder Works 14 Today".
- Hero ungu: H1 "The way you make ads is about to change forever" + kursor "_" (span animasi blink, BUKAN bagian teks); "Scroll down ↓"; ilustrasi komputer retro (panel berlabel).
- Pembuka: H2 "Making ads is easy."; H2 "Knowing what ads" + H2 "to make is hard."; ringkasan + "Good ideas don't appear out of thin air." / "They come from" / "studying competitors" / "That's called creative strategy." / "And it takes forever."; H2 "Let me show you how".
- Langkah: H2 "Step 1 - Research" + ringkasan + "First, Cinder Works 14 does the research." + 5 sumber + "All watched." / "All organized." / "All in one place."; H2 "Step 2 - Chat" + ringkasan + "Ask questions." / "Get expert answers."; H2 "Step 3 - Grow" + ringkasan + "Get winning creative to grow your business." + Hooks/Scripts/Angles/Briefs + "Built from your research." / "Tailored to your brand." / "Ready to shoot.".
- Background (ungu): H2 "Cinder Works 14 works in the background and comes to you with ideas" + ringkasan; "The old way" / "The new way"; TikTok Trends / Ad comments / Organic TikTok / Competitor ad libraries / Customer reviews; H2 "There's a smarter way"; teks biasa "Cinder Works 14 tells you what ads to make" (BUKAN heading).
- Pembeda: H2 "What makes" + H2 "Cinder Works 14 different?"; H2 "Built by people who actually make ads" (1×) + ringkasan + 5 baris statistik tekstual.
- Paket: H2 "Plans built for" + H2 "brands and agencies."; "Every plan includes the full Cinder Works 14 experience. Pick the tier that matches your ad spend."; H2 "What's Included" + 10 item; Starter $299/mo, Growth $499/mo, Scale $699/mo (listing-only) + H3 audiens + tombol; H2 "Agency or Enterprise?" + "Let's talk through pricing that fits your needs." + "Book a Discovery Call".
- Testimoni: H2 "Don't take our" + H2 "word for it."; "The best brands and agencies" / "already use Cinder Works 14." / "Here's what they say."; 27 nama saja + panel "quote text not verified".
- CTA (hijau): H2 "Ready to make" + H2 "better ads?".
- Footer (hitam): H3 "Join our newsletter."; "Enter your mail"; "Subscribe"; Home, How it works, Cinder Works 14 MCP, Why Cinder Works 14, Pricing, Testimonials, Connect, Linkedin, X (Twitter); "© 2026 Cinder Works 14, All rights reserved"; "Site by Ashwin"; Terms of Service, Privacy Policy, Data Deletion Request; wordmark merah besar "Cinder Works 14".

## Struktur 404 Framer
- H1 "Page not found"; "This page doesn’t exist or has moved."; "Back to home"; halaman putih kosong + tanda Framer kecil.

## Struktur careers
- Latar krem, nav sama; H1 "Join Cinder Works 14!"; ringkasan; H3 "Apply to join us"; "We're lookin for exceptional engineers to work with us" (ejaan apa adanya); H2 "The opportunity"; H2 "The work", H2 "Our Team", H2 "You!", H3 "Join our newsletter." (listing-only, di bawah tampilan atas).

## Gaya
- Hero ungu; wordmark merah; tombol hitam; band CTA hijau; footer hitam.
- Font: H1 "Source Serif Pro" (serif) 114px; body "Inter".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b222-base` tepat 1× di style.css.
- H1 per halaman: index 1, pricing 1, about 1, blog 1, contact 1, careers 1.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://cinderworks14.example — dicek terminal 29 Nov 2026, homepage 873.811 byte, CSS inline Framer 214.047 karakter + lenis.css 381 karakter.
- Font: H1 "Source Serif Pro Regular" (serif), 114px, letter-spacing -0.04em, line-height 1em; body "Inter"; "Radio Canada" (variabel).
- Durasi & easing: keyframes `blink` (opacity 1 pada 0–49%, 0 pada 50–100%); kursor typewriter inline `animation:blink 1s step-end infinite`; transisi `all .2s cubic-bezier(.16,1,.3,1)`; transisi `color .15s`; position:sticky 11× + position:fixed 1× di CSS; `prefers-reduced-motion: reduce` TIDAK ADA.
- Layout & mobile: breakpoint 810px / 1200px / 1920px (Framer: 0–809 / 810–1199 / 1200–1919 / 1920+).
- Yang BELUM TERAMATI: durasi animasi "Sequence" (gambar scroll) tidak tercatat.
- Raw: H1 ×2 (teks sama, satu tersembunyi + satu terlihat); H2 ×43; H3 ×10; 3 tag `<video>`; 0 `<iframe>`; 59 `<img>`; TIDAK ADA loader di HTML mentah.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Kursor typewriter blink | 1 detik | step-end | Terverifikasi |
| 2 | Transisi all | 0,2 detik | cubic-bezier(.16,1,.3,1) | Terverifikasi |
| 3 | Transisi color | 0,15 detik | tidak dinyatakan | Terverifikasi |
| 4 | position:sticky terverifikasi di CSS (11×) | position:sticky (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 5 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 6 | 3 `<video>` di HTML mentah | 3 `<video>` di HTML mentah | 3 `<video>` di HTML mentah | Terverifikasi |
| 7 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 8 | Gambar "Sequence" (animasi scroll, durasi tidak tercatat) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 9 | Tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | Terverifikasi |
| 10 | 59 `<img>` di HTML mentah | 59 `<img>` di HTML mentah | 59 `<img>` di HTML mentah | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 15/20.
