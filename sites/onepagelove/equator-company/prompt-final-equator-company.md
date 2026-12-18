# Prompt Final — The Kestrel Works 95 (batch 212, #1057)

Replika website https://kestrelworks95.example (The Kestrel Works 95 — landing konsultan ESG). Semua copy ditulis dari laporan inspeksi visual batch 212 bagian #1057; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage lengkap single-page: hero oranye hourglass, H1, Our Story, lima panel "What we stand for", sembilan kapabilitas, galeri Our Work, tim, CTA, footer email + alamat Lisboa.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 Nuxt polos yang sama: H1 "404" + H2 "Page not found: /<path>" + tautan "Go back home", tanpa header/nav/footer situs.

## Struktur homepage
- Header: logo "The Kestrel Works 95", nav "Our Story", "What we stand for", "Capabilities", "Our Work", "Team", ikon mail dan LinkedIn.
- Hero peach/oranye: logo hourglass (panel), "The Kestrel Works 95", "Scroll to explore"; panel catatan berlabel: 2 video autoplay muted loop di HTML mentah (0 di listing) — bukan elemen video.
- H1 "Enabling the Infrastructure of Change"; panel peta dunia bertitik putih berlabel.
- Our Story: H2 "Sustainability, made to endure"; copy "Born from the merger of four companies with different skill sets, but the same shared values, expertise and decades of experience:"; "What emerged isn't just bigger. It is different."; "It is designed to provide a structured full-service ESG offer."; "It is a unique partner for governments, organisations and communities."
- "What we stand for" — lima panel H2 SEEN dengan counter 1/5–5/5: "Local legitimacy, global reach", "Vision grounded in reality", "We blend curiosity with courage", "Making a difference and making it last", "Your partner for a sustainable future"; isi tiap panel diringkas dari laporan.
- "We embed sustainability in the foundations of economies and communities - rooted in systems, strategies, and infrastructure that endure."; "From energy, water and wastewater infrastructure to multiyear sustainability strategies."
- Capabilities — sembilan H3 SEEN: "Sustainability Strategy", "Energy Carbon & Biodiversity", "Impact & Risks", "Water & Sanitation", "Crisis & Communications Management", "Capacity Building", "ESG Financing, Governance & Compliance", "Strategic Advisory Services", "Research & Analytics"; deskripsi kartu listing-only — tidak dibangun.
- Our Work — H3 SEEN: "Forests, Carbon, and Natural Capital", "Energy and Energy Efficiency"; "Consumer Goods and Social Impact" sebagian terlihat — teks biasa + panel catatan; enam judul sisanya listing-only — teks biasa + panel catatan.
- H2 "Proven, Trusted and Respected."; "Trusted by some of the world's leading institutions."; H2 "Discover the stories behind the transformation".
- Team — H2 "Over 45 years experience delivering impact"; nama SEEN: Ana Gonçalves, Tiago Oliveira, João Guimarães, Carolina (nama belakang terpotong — tidak dikarang).
- CTA — H2 "Let's Build the Infrastructure of Change Together"; "Sign up for updates"; "Follow us on LinkedIn".
- Footer: "Interdisciplinary sustainability consultancy with 45 years of experience. Designed to provide a structured full-service ESG offer for your organisation and community."; email hello@kestrelworks95.example; alamat "Rua Laura Alves 12, 1050-138 Lisboa, Portugal"; "Proud member of" APPC, BCSD Portugal, GRACE, Impact Europe, Parceria Portuguesa para a Água, United Nations Global Compact, adene, APESB; tautan "Terms of Use", "Privacy Policy", "Credits". Tanpa telepon.
- Sub-halaman 404: H2 per path ("Page not found: /pricing" dst).

## Gaya
- Hero peach #ff9d69 / #feb891; latar krem #fcf8f0; teks cokelat gelap #3e2002; aksen hijau muda #c8fdab.
- Font: National, Arial, Helvetica, sans-serif.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b212-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kestrelworks95.example — dicek terminal 29 Nov 2026, homepage 146.991 byte, tidak ada file CSS eksternal utama (hanya error-404 2.701 byte + error-500 1.951 byte); 22 blok inline `<style>` total 43.984 karakter.
- Font: National, Arial, Helvetica, sans-serif.
- Warna token: peach #ff9d69 / #feb891; krem #fcf8f0; cokelat gelap #3e2002; hijau muda #c8fdab / #c1f2a3.
- Durasi & easing: transisi menu/hamburger 0.12s ease-in-out; opacity fade 0.24s / 0.25s ease-in-out; easing tersering ease-in-out (44×); vc-marquee `animation:vc-marquee var(--vc-marquee-duration) linear infinite` (nilai var tidak dinyatakan).
- Keyframes: vc-marquee saja.
- Layout & mobile: breakpoint width<=768px / <=1024px / <=1180px / <=520px; H1 class `.textHeadline1` (nilai var tidak dinyatakan).
- Yang BELUM TERAMATI: durasi animasi intro hero (hourglass); durasi marquee (var tidak dinyatakan); nilai font-size H1 (var).
- Raw: 2 `<video>` (autoplay muted loop playsinline); 0 `<iframe>`; 49 `<img>`; 0 literal "USD". H1 mentah sama dengan listing browser.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi intro hero (logo hourglass, durasi tidak terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 2 | Teks pernyataan fade/slide saat scroll (opacity 0.24s ease-in-out) | 0,24 detik | ease-in-out | Terverifikasi |
| 3 | Counter panel "What we stand for" 1/5→5/5 (scroll-driven) | scroll-driven | tidak tercatat | Terverifikasi |
| 4 | Nama tim fade-in (opacity 0.24s ease-in-out) | 0,24 detik | ease-in-out | Terverifikasi |
| 5 | Grafik peta dunia bertitik (tanpa durasi terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 6 | Transisi menu/hamburger (0.12s ease-in-out) | 0,12 detik | ease-in-out | Terverifikasi |
| 7 | Marquee carousel (vc-marquee, durasi var tidak dinyatakan) | tidak tercatat | linear | Terverifikasi |
| 8 | Fade generik (opacity 0.25s ease-in-out) | 0,25 detik | ease-in-out | Terverifikasi |
| 9 | Celah kosong antar seksi (spasi animasi scroll, tanpa durasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | 2 <video> di HTML mentah (autoplay muted loop) | 2 <video> di HTML mentah | 2 <video> di HTML mentah | Terverifikasi |

§8A counts: V=7, B=3, X=0. Filled: 12/20.
