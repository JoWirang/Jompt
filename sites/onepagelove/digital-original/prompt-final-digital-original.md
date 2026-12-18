# Prompt Final — Meridian Studio 255 XR (#1010, batch 202)

Replika website Meridian Studio 255 (https://meridianstudio255.example) — website builder untuk seniman/fotografer. Header putih logo "Meridian Studio 255" + nav "About Us"/"Pricing"/"Showcase"/"Insights"/"Blog"/"FAQ"/"Contact" + "Sign in" + tombol hitam "Get Started"; hero latar pucat: foto wanita menggambar di pen display + artwork abstrak pink; label "FOR ARTISTS & PHOTOGRAPHERS" + "NEW AI-Powered Features"; tombol "Explore examples"/"Get Started" + "No credit card required"/"No coding needed". H1 "A website that helps your art shine and sell".

## Struktur
- index.html: hero (panel video berlabel — 1 video hero di listing, autoplay/muted/loop, tidak diputar); "From inspiration to masterpiece" (area walkthrough putih kosong + logo "pixel" kecil); "Built for artists, designed to make you shine" (3 kartu abu-abu gradien kosong); "Get your website started with ease" (4 langkah); "The website for artists, built by artists" (karya "The Lovers Dance — The Metamorphosis of Eternity" — "12,000 US dollar" deskriptif; showcase "Yevhen Zaiets Photography", "Shambhala Visionary Surrealism", "Growdient Conceptual Art", "Tuasho Contemporary", "Kryvych" tanpa harga); "Everything You Need, One Platform" (13 H3 fitur, listing-only); "Join the Creators Who Already Made the Move" (testimoni 8 nama saja: Kerstin Gold, Gareth Fletcher, Sylvain Levy, Yara Agency, Solimán López, Infinite Mantra, Simon Portbury, David Van Eyssen; 8 tombol avatar, pertama terpilih); "Why artists choose Meridian Studio 255" (5 H3, listing-only); "How it works" (4 langkah); "Beyond the basics" (6 H3 success, listing-only); "Everything you need to succeed"; "FAQs" (jawaban diringkas: kepemilikan karya, tanpa komisi, garansi 30 hari, hosting/keamanan, tanpa coding); "Latest Insights"; "Join 3,000+ artists who already found a better home for their art"; footer H2 "Get Exclusive Updates from Meridian Studio 255" + newsletter "Email" + "Subscribe" + kolom "WHO IT’S FOR"/"PRODUCT"/"LEARN"/"COMPANY" + sosial + "© Meridian Studio 255™ 2026"; banner cookie kiri bawah di semua halaman (teks diringkas + tombol "Accept"/"Reject").
- pricing.html: H1 "Choose the Right Plan for Your Professional Website" + H2 "Pick a plan that fits your journey." + H3 "Starter"/"Plus"/"Pro"; Starter "$0.99 today, then $240/year ($20/month)", Plus "$45/month Billed $540/year" + "Most Popular"; harga Pro TIDAK terlihat — jangan klaim; "Get Started" + "30-day money-back guarantee".
- about.html: eyebrow "ABOUT Meridian Studio 255" + H1 "Built by Experts. Designed for Artists." + intro diringkas + statistik "9+ Years of experience"/"20+ Countries"/"3,000+ Artists"/"100% Artist-owned".
- blog.html: H1 "Guides, Tips & Stories to Grow Your Art Career" + kategori "All 74"/"Tutorials 10"/"Website Tips 20"/"Insights 14"/"Case Studies 8"/"Art Business 22" + 3 artikel (28/27/26 Nov 2026).
- contact.html / careers.html: 404 yang sama — H1 "Sorry, this page doesn’t exist" + "404" besar + pixel-art wanita + tombol "Back To Home" (listing); panel newsletter footer gelap menutupi area 404 (panel catatan).

## Aturan copy
- Tulis semua copy dari laporan inspeksi visual batch 202. Copy panjang diringkas, bukan dikutip penuh. Kutipan verbatim hanya string pendek (headline, tombol, harga, nama, statistik).
- Jangan pernah mengarang teks testimoni: testimoni hanya 8 nama + panel "quote text not verified".
- Literal "USD" ditulis deskriptif "US dollar" di build; literal dicatat di §12 spesifikasi + laporan beda. Jangan ada token `USD` berdiri sendiri di build.
- H3 yang hanya dari listing dibangun sebagai heading + panel catatan listing-only.
- Harga Pro tidak diklaim. Video = panel berlabel; 0 `<video>`, 0 `<img>`, 0 inline `<script>`.
- Teks cookie banner yang panjang diringkas di build.
- Footer tanpa email/alamat/telepon.

## §8A
| # | Elemen | Durasi | Easing | Status |
| 1 | Hero rise-in (svelte-1auwbpj-hero-rise-in) | 0,85 detik | cubic-bezier(.4,0,.2,1) | Terverifikasi |
| 2 | Hero fade-up-in (svelte-1auwbpj-hero-fade-up-in) | 0,55 detik | cubic-bezier(.4,0,.2,1) | Terverifikasi |
| 3 | Hero fade-in-in (svelte-1auwbpj-hero-fade-in-in) | 0,5 detik | cubic-bezier(.4,0,.2,1) | Terverifikasi |
| 4 | Marquee (svelte-1f1auj0-marquee) | 40 detik | linear | Terverifikasi |
| 5 | Live pulse (svelte-8gx071-live-pulse) | 2,4 detik | ease-in-out | Terverifikasi |
| 6 | Soon pulse (svelte-8gx071-soon-pulse) | 1,8 detik | ease-in-out | Terverifikasi |
| 7 | CTA fill wave (cta-fill-wave) | 0,9 detik | cubic-bezier(.45,0,.25,1) | Terverifikasi |
| 8 | Ink wave (ink-wave) | 3 detik | linear | Terverifikasi |
| 9 | Reveal fade/rise (reveal-fade, reveal-rise) | 0,9 detik | cubic-bezier(.4,0,.6,1) | Terverifikasi |
| 10 | Default transition | 0,15 detik | cubic-bezier(.4,0,.2,1) | Terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Homepage: 319.029 byte, HTTP 200. CSS eksternal 19 file, 196.252 karakter; inline `<style>` 0 karakter.
- Transition-duration tersering: 0.15s (18×), lalu 0.3s (7×), 0.5s (2×). Easing tersering: linear (66×), ease (35×), cubic-bezier(.4,0,.2,1) (28×). Duration classes: 0/150/200/300/500/700/1000ms.
- 22 keyframes: cta-fill-wave, ink-wave, reveal-fade, reveal-rise, spin, svelte-194w8hn-text-wave, svelte-1auwbpj-hero-fade-in-in, svelte-1auwbpj-hero-fade-up-in, svelte-1auwbpj-hero-rise-in, svelte-1eyq3ug-slide-down, svelte-1f1auj0-marquee, svelte-1uoo9nq-artwork-intro-centre, svelte-1uoo9nq-artwork-intro-cut, svelte-1uoo9nq-artwork-intro-expand, svelte-1uoo9nq-artwork-intro-fade, svelte-1uoo9nq-artwork-intro-open, svelte-1uoo9nq-artwork-intro-scrim-in, svelte-3cu8g6-hero-mosaic-out, svelte-8gx071-live-pulse, svelte-8gx071-soon-pulse, svelte-8zsciv-underlineAnimation, swiper-preloader-spin.
- Animasi terukur: cta-fill-wave 0.9s cubic-bezier(.45,0,.25,1) both; ink-wave 3s linear 0.4s both; reveal-fade 0.9s cubic-bezier(.4,0,.6,1) backwards, reveal-rise 0.7s cubic-bezier(.25,.1,.3,1) backwards; spin 1s linear infinite; text-wave 3s linear both paused; hero-fade-in-in 0.5s cubic-bezier(.4,0,.2,1) both; hero-fade-up-in 0.55s cubic-bezier(.4,0,.2,1) both; hero-rise-in 0.85s cubic-bezier(.4,0,.2,1) both; slide-down 0.3s cubic-bezier(.4,0,.2,1) both; marquee 40s linear infinite; artwork-intro var(--expand-dur) cubic-bezier(.76,0,.24,1); live-pulse 2.4s ease-in-out infinite; soon-pulse 1.8s ease-in-out infinite; underlineAnimation 10s forwards linear; swiper-preloader-spin 1s infinite linear.
- Variabel durasi: --avatar-dur 0.32s; --avatar-ease-in cubic-bezier(.22,1,.36,1); --avatar-ease-out cubic-bezier(.34,3.85,.64,1).
- Font: Neue Montreal, PP Eiko (+ fallback). Border-radius tersering 9999px (5×) dan 12px (5×). Font-size tersering 18px (11×) dan 20px (11×). Breakpoint: min-width 768/1024/1280/1920/2560px; max-width 767px; prefers-reduced-motion 20 aturan.
- Raw HTML: 7 `<video>`, 93 `<img>`, 1 `<h1>` ("Professional websites for artists and photographers"), 1 `<iframe>` (GTM noscript, bukan konten), literal "USD" 2× (harga karya "12,000 USD" + "Secure payment in USD").
