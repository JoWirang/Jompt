# Prompt Final — Velora 388 (batch 212, #1056)

Replika website https://velora388.example (Velora 388 — landing SaaS AI). Semua copy ditulis dari laporan inspeksi visual batch 212 bagian #1056; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage lengkap: header, H1, mock-up kalender "Sun Nov 29", seksi energi, workspace, cara kerja, harga, FAQ, footer "Built by Gabriel Valdivia".
- `pricing.html` — halaman harga nyata: H1 "Choose how Velora 388 thinks with you", tiga paket Basic/Pro/Lifetime.
- `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 Vercel yang sama: H1 "This page doesn’t exist" + "It may have been moved, removed, or never existed." + "404 NOT_FOUND" + tombol "Go back".

## Struktur homepage
- Header: logo "Velora 388", tautan "Pricing", "How it works", "FAQ", "Try Velora 388", tombol "Get started".
- H1 "A private sidekick for everything on your plate" — SEEN, tengah.
- Copy "Velora 388 pulls together your calendar, tasks, and notes — so the right work gets done at the right time."
- Tombol "Get started for free" + catatan "No credit card required".
- Panel mock-up kalender berlabel: H2 "Sun Nov 29", H3 "Your week ahead" dan "Work this week", penanda "Today 29", entri "Design review" dan "Sprint planning".
- H3 "Velora 388 forms a plan around your energy"; H3 "Your energy shifts. Velora 388 shifts with it."; ringkasan: Velora 388 merencanakan kerja mengikuti energi dan prioritas yang berubah.
- H2 "Velora 388 is your personal workspace"; H3 "Meeting prep", "Daily brief", "Velora 388 sees the full picture".
- Label listing-only dibangun sebagai teks biasa + panel catatan (BUKAN heading): "Your day, on one page", "Morning brief", "Calendar", "Daily Brief".
- H3 "How it works"; H3 "Velora 388 plugs in where you already work"; integrasi Google Calendar, Slack, Notion, Linear (listing-only untuk daftar lengkap); H3 "Try Velora 388 today".
- H2 "Straightforward pricing": Basic $20/month "For individuals getting organised"; Pro $40/month "Most Popular" "For people who want Velora 388 to think ahead"; Lifetime $99 one-time "Pay once, keep it forever".
- H2 "FAQ": lima pertanyaan SEEN ("What is Velora 388?", "Who is Velora 388 for?", "Does Velora 388 work for teams?", "Do I need to install anything?", "Is my data private?") — jawaban TIDAK dibangun (tidak tercatat, tidak dikarang); ringkasan: untuk orang sibuk dan tim kecil, berjalan di browser, data tetap privat.
- Footer: "Built by Gabriel Valdivia", tautan "Changelog", "Privacy", "Terms". Tanpa email/alamat/telepon.
- Sub-halaman 404: request ID per kunjungan TIDAK dibangun.

## Gaya
- Latar putih (#ffffff); teks #101827; aksen #2a6ef5.
- Font: "Manrope" (heading), "General Sans" (body), "SF Pro Text"/"SF Pro Display" (UI).

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b212-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://velora388.example — dicek terminal 29 Nov 2026, homepage 110.712 byte, CSS 1 file (index.css 135.336 byte, 135.305 karakter); 0 blok inline `<style>`.
- Font: "Manrope" (heading), "General Sans" (body), "SF Pro Text"/"SF Pro Display"/"Helvetica Neue" (UI).
- Warna token: teks utama #101827; aksen #1295f5 / #2a6ef5; garis #d5d7da / #c4c7cb.
- Durasi & easing: hero-cta-bounce 6.4s ease-in-out infinite + hero-cta-shimmer 6.4s ease-in-out infinite; hero-bubble-glow 4.5s ease-in-out infinite; bento-marquee-left 110s linear infinite; use-case-marquee 58s linear infinite; p-item-reveal-long 0.4s ease-out both; p-item-reveal-msg 0.35s ease-out both; p-item-reveal-tool 0.22s ease-out both; use-case-dot-progress var(--use-case-carousel-duration, 5600ms) linear forwards; transisi tersering 0.15s ease (13×), 0.24s (12×), 0.16s (11×); easing tersering ease (75×).
- Keyframes: bento-marquee-left, bento-marquee-right, hero-bubble-glow, hero-cta-bounce, hero-cta-shimmer, p-item-reveal-long, p-item-reveal-msg, p-item-reveal-tool, use-case-dot-progress, use-case-marquee.
- Layout & mobile: breakpoint max-width 720px / 520px / 900px; H1 clamp(24px, 2.1vw, 31px), font-weight 700; `prefers-reduced-motion: reduce` ada.
- Yang BELUM TERAMATI: tidak ada — semua nilai di atas terukur.
- Raw: 0 `<video>`; 0 `<iframe>`; 137 `<img>`; 0 literal "USD". H1 mentah "A private sidekick for everything that matters" BERBEDA dengan H1 listing browser ("…on your plate"); build mengikuti browser.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Hero CTA bounce + shimmer (hero-cta-bounce/shimmer 6.4s ease-in-out infinite) | 6,4 detik | ease-in-out infinite | Terverifikasi |
| 2 | Hero bubble glow (hero-bubble-glow 4.5s ease-in-out infinite) | 4,5 detik | ease-in-out infinite | Terverifikasi |
| 3 | Bento marquee kiri (bento-marquee-left 110s linear infinite) | 110 detik | linear infinite | Terverifikasi |
| 4 | Use-case marquee (use-case-marquee 58s linear infinite) | 58 detik | linear infinite | Terverifikasi |
| 5 | Item reveal long (p-item-reveal-long 0.4s ease-out both) | 0,4 detik | ease-out | Terverifikasi |
| 6 | Item reveal msg (p-item-reveal-msg 0.35s ease-out both) | 0,35 detik | ease-out | Terverifikasi |
| 7 | Item reveal tool (p-item-reveal-tool 0.22s ease-out both) | 0,22 detik | ease-out | Terverifikasi |
| 8 | Use-case dot progress (5600ms linear forwards) | 5,6 detik | linear | Terverifikasi |
| 9 | Transisi tersering 0,15s (default) | 0,15 detik | ease | Terverifikasi |
| 10 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 20/20.
