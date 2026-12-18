# Prompt Final — Velora 89 (batch 211, #1053)

Replika website https://velora89.example (Velora 89 — AI lesson planning untuk tutor). Semua copy ditulis dari laporan inspeksi visual batch 211 bagian #1053; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage: bar pengumuman, header, hero (H1 berputar + foto panel + kartu transkripsi), seksi listing-only, testimoni (nama saja), paket harga, footer listing-only, dialog cookie.
- `pricing.html` — H1 "Explore our pricing" + 4 paket (Starter £79/mo, Plus £189/mo, Pro £289/mo, Custom 500+ hours).
- `about.html`, `careers.html` — 404 situs: H1 "We've lost the thread" + artwork "404" + tautan "Back to home" / "Visit the help center".
- `blog.html` — H1 "Blog" + artikel pertama "The US Department of Education's Guidance on AI: An Overview".
- `contact.html` — H1 "Get in touch" + email hello@velora89.example + "Our locations" (London, Chicago listing-only).

## Struktur homepage
- Bar pengumuman kuning: "Velora 89 has now launched to tutoring companies. Start your 20-lesson free trial today."
- Header: logo "Velora 89" + "By TutorCruncher"; nav Product, Testimonials, Pricing, Blog, Log in, Start free trial.
- H1 "Better testing" + span cursor-blink (kata pertama berputar ke "planning" antar screenshot; tanpa interval terukur — ganti dengan klik, tanpa timer); "Built with Velora 89." adalah `<p>`, bukan bagian H1.
- Sub-copy: "The AI-powered lesson delivery platform for tutoring" + panel catatan (sebagian tertutup dialog; akhiran listing-only).
- Tombol: "Start a 20-lesson free trial", "Learn more".
- Foto hero: panel berlabel (background/CSS image di situs asli). Kartu "Transcribing in progress" + panel catatan (sebagian tertutup dialog). Video hero-1.mp4: panel berlabel (1 video di HTML mentah).
- Dialog cookie di semua halaman: "We use cookies" + body + tombol "Cookie settings" / "Accept cookies" + panel catatan (memblokir semua scroll di situs asli).
- Seksi listing-only (H2/H3 sesuai laporan; body copy tidak dibangun karena tidak terlihat): "Why tutoring companies love Velora 89." + 6 H3 fitur; "Your personal learning platform, designed for education." + "What Velora 89 does, in a sentence."; "Plan, teach and report — all in one place." + Plan/Teach/Report; "Built for education"; "What tutors say"; "Pricing made simple"; "Get started today".
- Testimoni: nama saja — Sally Hinchliffe; Meg Murray, PhD; Sarah Logan; Jenny Camp; Sam Rees; Susy Cabrales; Muhammed Abdulbasit; "CEO, Elevate Guidance" (tanpa nama) + panel catatan "quote text not verified" + diskrepansi label gambar di §12.
- Footer listing-only: H3 PRODUCT, RESOURCES, COMPANY, LEGAL; tagline "AI lesson planning, live notes and parent reports for tutors."; sosial LinkedIn, Instagram, YouTube; "TutorCruncher © All rights reserved 2026".

## Gaya
- Putih; teks #1a1a1a; bar pengumuman kuning.
- Font: "GT Standard", sans-serif; H1 "GT Alpina", serif.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Harga ditulis dalam pound (£); literal "USD" TIDAK ada di build (varian US dollar hanya di §12).
- Marker `b211-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://velora89.example — dicek terminal 29 Nov 2026, homepage 331.318 byte, CSS 1 file (103.891 karakter); 0 blok inline `<style>`.
- Font: GT Alpina / GT Standard.
- Durasi & easing: border-rotate 4s linear infinite; cookie-pop .32s cubic-bezier(.22,1,.36,1) both; cta-fade-up .4s cubic-bezier(.4,0,.2,1) both; cta-unlock-in .5s cubic-bezier(.22,1,.36,1) both; cursor-blink 1s step-end infinite; ebook-promo-in .42s cubic-bezier(.22,1,.36,1) both; mega-menu-in .26s / mega-menu-out .16s cubic-bezier(.22,1,.36,1)/(.4,0,1,1) both; ping, pulse; transisi .15/.2/.3/.4/.5/.7s (tersering .16s, 10×).
- Keyframes: border-rotate, cookie-pop, cta-fade-up, cta-unlock-in, cursor-blink, ebook-promo-in, mega-menu-in, mega-menu-out, ping, pulse.
- Layout: H1 `--text-h2` 40px mobile / 60px desktop; breakpoint 40rem / 48rem / 64rem / 80rem, 768px, 860px.
- Yang BELUM TERAMATI: tidak ada — semua nilai di atas terukur.
- Raw: 1 `<video>` (hero-1.mp4 autoplay muted playsInline, transition-opacity duration-700); 25 `<img>`; 0 `<iframe>`; 15 literal "USD" (toggle mata uang + harga JSON $109/$259/$389 + jam tambahan $1.40/$1.30/$1.25 per jam — varian US dollar dari harga pound, §12 saja). H1 mentah "Better testing" + span cursor-blink; "Built with Velora 89." adalah `<p>`.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Kata pertama H1 berputar ("Better testing" → "Better planning") antar screenshot, interval tidak terukur | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 2 | Cookie dialog pop (cookie-pop 0.32s cubic-bezier(.22,1,.36,1) both) | 0,32 detik | cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 3 | CTA fade up (cta-fade-up 0.4s cubic-bezier(.4,0,.2,1) both) | 0,4 detik | cubic-bezier(.4,0,.2,1) | Terverifikasi |
| 4 | CTA unlock in (cta-unlock-in 0.5s cubic-bezier(.22,1,.36,1) both) | 0,5 detik | cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 5 | Cursor blink (cursor-blink 1s step-end infinite) | 1 detik | step-end infinite | Terverifikasi |
| 6 | Ebook promo in (ebook-promo-in 0.42s cubic-bezier(.22,1,.36,1) both) | 0,42 detik | cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 7 | Mega menu in (mega-menu-in 0.26s cubic-bezier(.22,1,.36,1) both) | 0,26 detik | cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 8 | Mega menu out (mega-menu-out 0.16s cubic-bezier(.4,0,1,1) both) | 0,16 detik | cubic-bezier(.4,0,1,1) | Terverifikasi |
| 9 | Border rotate (border-rotate 4s linear infinite) | 4 detik | linear infinite | Terverifikasi |
| 10 | 1 <video> di HTML mentah (hero-1.mp4 autoplay muted playsInline, transition-opacity duration-700) | 1 <video> di HTML mentah | 1 <video> di HTML mentah | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 18/20.
