# Prompt Final — Bramble Labs 726 (batch 216, #1080)

Replika website https://bramblelabs726.example (Bramble Labs 726 — aplikasi Mac AI). Semua copy ditulis dari laporan inspeksi visual batch 216 bagian #1080; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage: hero H1, fitur, Choose your AI, makers, FAQ, CTA, footer.
- `pricing.html`, `about.html`, `blog.html`, `contact.html` — halaman Netlify 404 yang sama (H1 "Page not found"); `careers.html` — Netlify 404 + baris panduan support.

## Struktur homepage
- Top bar: "Bramble Labs 726" / "Download" / "Privacy" / "Contact" / "GitHub" / "Download for Mac".
- H1 "Ask your Mac anything."; "Bramble Labs 726 is a free, private Mac AI assistant that runs locally, needs no account and imposes no usage limits." (ringkasan); "Free forever, no account needed."; "For Apple silicon & Intel · macOS 12+"; tombol "Download Bramble Labs 726 for free."; jendela aplikasi hero (prompt + jawaban chat, kursor mengetik) → panel berlabel.
- H2 "One app. Every AI. Zero setup."; "No subscriptions. No accounts. No limits."; H3 "Built for power users" / "Use AI across your apps" ("One shortcut. Every app.") / "You own your data" ("Private by design") / "Bring your own key. Any model." / "Built for macOS, not the web." / "Chat without limits."
- H2 "Choose your AI"; "Every AI model" (listing-only); "Trusted by the world's best teams"; baris logo → panel.
- H2 "Built by the makers of"; H3 "Typefully" / "Supertype" listing-only + panel catatan.
- H2 "FAQ"; 7 pertanyaan H3 (jawaban "Answer not recorded"): "Is Bramble Labs 726 really free?", "How does Bramble Labs 726 protect my privacy?", "Do I need an account to use Bramble Labs 726?", "Does Bramble Labs 726 work offline?", "What makes Bramble Labs 726 different from ChatGPT or Claude?", "Which AI models can I use with Bramble Labs 726?", "Which macOS versions does Bramble Labs 726 support?".
- H2 "Your Mac's new superpower."; "Download Bramble Labs 726" (listing-only, teks biasa); "Download Bramble Labs 726 for free."; "Free forever. No account needed."
- Footer: "Your words, your rules."; link "Privacy" / "Terms" / "About" / "X" / "GitHub" / "LinkedIn"; email hello@bramblelabs726.example; "© 2025 Bramble Labs 726. All rights reserved."; "Made with ♥ in Amsterdam".

## Gaya
- Latar gelap; teks cream #f4efe7; aksen #b15311.
- Font: system-ui stack; "Nunito" (display).

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b216-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://bramblelabs726.example — dicek terminal 29 Nov 2026, homepage 200.498 byte, CSS 1 file (/styles.css, 81.649 karakter).
- Font: system-ui stack; "Nunito".
- Durasi & easing: cursor-blink 1.24s ease-in-out infinite; fade-up 0.6s cubic-bezier(0.16,1,0.3,1) (delay .84/.9/.92/1.08s); window-enter 1.4s cubic-bezier(0.16,1,0.3,1) 0.92s forwards; hero-word-in 0.2s ease-out both; usp-enter 0.9s cubic-bezier(0.16,1,0.3,1) both; float-a..h 8–15s cubic-bezier(0.37,0,0.63,1) infinite; transisi tersering 0.15s ease / 0.2s; background 120ms ease.
- Layout & mobile: breakpoint ≤480px / ≤768px / ≤1024px; `prefers-reduced-motion: reduce` ADA.
- Yang BELUM TERAMATI: gerakan baris logo.
- Raw: 0 tag `<video>`; 0 `<iframe>`; 29 `<img>`; 1 literal "USD" hanya di JSON-LD `"priceCurrency": "USD"` (§12 saja). H1 mentah sama dengan browser; H2 mentah berbeda total dari browser — build mengikuti browser.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | cursor-blink 1.24s ease-in-out infinite | 1,24 detik | ease-in-out | Terverifikasi |
| 2 | fade-up 0.6s cubic-bezier(0.16,1,0.3,1) | 0,6 detik | cubic-bezier(0.16,1,0.3,1) | Terverifikasi |
| 3 | window-enter 1.4s cubic-bezier(0.16,1,0.3,1) 0.92s forwards | 1,4 detik | cubic-bezier(0.16,1,0.3,1) | Terverifikasi |
| 4 | hero-word-in 0.2s ease-out both | 0,2 detik | ease-out | Terverifikasi |
| 5 | float-a..h 8–15s cubic-bezier(0.37,0,0.63,1) infinite | 8–15 detik | cubic-bezier(0.37,0,0.63,1) | Terverifikasi |
| 6 | Transisi tersering 0.15s ease | 0,15 detik | ease | Terverifikasi |
| 7 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |
| 8 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 9 | usp-enter 0.9s cubic-bezier(0.16,1,0.3,1) both | 0,9 detik | cubic-bezier(0.16,1,0.3,1) | Terverifikasi |
| 10 | Baris logo (gerakan tidak dikonfirmasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=9, B=1, X=0. Filled: 18/20.
