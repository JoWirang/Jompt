# Spesifikasi — Bramble Labs 726 (batch 216, #1080)

Situs: https://bramblelabs726.example — aplikasi Mac AI ("Ask your Mac anything."). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: halaman gelap; H1 "Ask your Mac anything."; H2 "One app. Every AI. Zero setup.", "Choose your AI", "Built by the makers of", "FAQ", "Your Mac's new superpower.", "Download Bramble Labs 726" (listing-only); H3 "Built for power users", "Use AI across your apps", "You own your data", "Bring your own key. Any model.", "Built for macOS, not the web.", "Chat without limits.", "Typefully" / "Supertype" (listing-only); copy "Free forever, no account needed.", "For Apple silicon & Intel · macOS 12+", "Trusted by the world's best teams", "Download Bramble Labs 726 for free.", "Free forever. No account needed.", "© 2025 Bramble Labs 726. All rights reserved.", "Made with ♥ in Amsterdam"; 7 pertanyaan FAQ (jawaban "Answer not recorded"); email hello@bramblelabs726.example; jendela aplikasi hero (prompt + jawaban chat, efek mengetik) → panel berlabel; baris logo → panel.
- Semua 5 sub-halaman (/pricing, /about, /blog, /contact, /careers) Netlify 404: H1 "Page not found" + "Looks like you’ve followed a broken link or entered a URL that doesn’t exist on this site." (+ /careers tambahan baris panduan support Netlify).
- TANPA harga/testimoni. Video: 0 di listing. Iframe: 0 di listing.

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `about.html`, `blog.html`, `contact.html` — halaman Netlify 404 yang sama; `careers.html` — Netlify 404 + baris panduan support.
- `style.css`, `script.js` — gaya + toggle jawaban FAQ.

## §3 Homepage
- Top bar: "Bramble Labs 726" / "Download" / "Privacy" / "Contact" / "GitHub" / "Download for Mac".
- H1 "Ask your Mac anything."; "Bramble Labs 726 is a free, private Mac AI assistant that runs locally, needs no account and imposes no usage limits." (ringkasan); "Free forever, no account needed."; "For Apple silicon & Intel · macOS 12+"; tombol "Download Bramble Labs 726 for free."; jendela aplikasi hero (prompt + jawaban chat, kursor mengetik) → panel berlabel.
- H2 "One app. Every AI. Zero setup."; "No subscriptions. No accounts. No limits."; H3 "Built for power users" (satu shortcut bekerja di semua aplikasi), "Use AI across your apps" ("One shortcut. Every app."), "You own your data" ("Private by design"), "Bring your own key. Any model." (pengguna memakai API key sendiri, banyak model), "Built for macOS, not the web." (native macOS, bukan web wrapper), "Chat without limits." (chat tanpa batas).
- H2 "Choose your AI"; "Every AI model" (listing-only); "Trusted by the world's best teams"; baris logo → panel.
- H2 "Built by the makers of"; H3 "Typefully" (social-media scheduling tool) / "Supertype" (keyboard) listing-only + panel catatan.
- H2 "FAQ"; 7 pertanyaan H3 (jawaban "Answer not recorded"): "Is Bramble Labs 726 really free?", "How does Bramble Labs 726 protect my privacy?", "Do I need an account to use Bramble Labs 726?", "Does Bramble Labs 726 work offline?", "What makes Bramble Labs 726 different from ChatGPT or Claude?", "Which AI models can I use with Bramble Labs 726?", "Which macOS versions does Bramble Labs 726 support?".
- H2 "Your Mac's new superpower."; "Download Bramble Labs 726" (listing-only, teks biasa); "Download Bramble Labs 726 for free."; "Free forever. No account needed."
- Footer: "Your words, your rules."; link "Privacy" / "Terms" / "About" / "X" / "GitHub" / "LinkedIn"; email hello@bramblelabs726.example; "© 2025 Bramble Labs 726. All rights reserved."; "Made with ♥ in Amsterdam".

## §4 Sub-halaman
- Semua 5 sub-halaman Netlify 404 yang sama: H1 "Page not found", "Looks like you’ve followed a broken link or entered a URL that doesn’t exist on this site."; /careers tambahan: "If this is your site, and you weren't expecting a 404 for this path, please visit Netlify's "page not found" support guide for troubleshooting tips."

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0. Gambar mentah: 29 `<img>` (dibangun sebagai panel berlabel).
- Tidak ada video yang diputar dan tidak ada gerakan kontinu yang terverifikasi dari still browser; jendela aplikasi hero menampilkan prompt + jawaban yang diketik dengan kursor (efek mengetik); seksi terungkap saat scroll; baris logo berupa baris nama perusahaan.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: system-ui stack; "Nunito" (display).
- Warna: cream #f4efe7, cream-dim #b6ada1, aksen #b15311, garis #342618; latar gelap (observasi browser).
- Breakpoint: banyak di CSS (≤480px / ≤768px / ≤1024px). `prefers-reduced-motion: reduce` ADA (2 aturan).

## §7 Animasi — ringkasan
- Keyframes (36): cursor-blink 1.24s ease-in-out infinite; fade-up 0.6s cubic-bezier(0.16,1,0.3,1) (delay .84/.9/.92/1.08s); window-enter 1.4s cubic-bezier(0.16,1,0.3,1) 0.92s forwards; hero-word-in 0.2s ease-out both; usp-enter 0.9s cubic-bezier(0.16,1,0.3,1) both; float-a..h 8–15s cubic-bezier(0.37,0,0.63,1) infinite; bt-* (confetti 2s, deal-in 0.5s, dot-fill 0.4s, dot-pulse 1.8s, fade-in 0.4s, fade-out 0.3s, flip 1s, dll).
- Transisi tersering: 0.15s ease / 0.2s; background 120ms ease.
- Easing tersering: ease (47×), cubic-bezier(0.16,1,0.3,1) (45×), ease-out (14×), linear (11×).
- Tidak ada elemen loader di HTML mentah (kecocokan "load*" adalah identifier JS).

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

## §9 Media
- Video: 0 di HTML mentah; 0 di listing. Iframe: 0. Gambar mentah: 29 `<img>` (dibangun sebagai panel berlabel).

## §10 Responsif
- Breakpoint ≤480px / ≤768px / ≤1024px di CSS. Grid fitur 3 kolom desktop, 2 kolom ≤1024px, 1 kolom ≤768px.

## §11 Catatan teknis
- Terminal OK: homepage 200.498 byte; CSS 1 file (/styles.css, 81.649 karakter). 1 literal "USD", hanya di JSON-LD `"priceCurrency": "USD"` — §12 saja.
- H1 mentah SAMA dengan browser ("Ask your Mac anything.", terbelah `<span class="hero-word">`).
- H2 mentah BERBEDA total dari browser: "Blind taste test.", "The results are in.", "Why Bramble Labs 726 exists.", "Common questions.", "Try Bramble Labs 726. It’s free.", "Bramble Labs 726 is just getting started" — build mengikuti browser.

## §12 Perbedaan dan yang menunggu Moy
- **H2 mentah vs browser** — build mengikuti browser; menunggu verifikasi Moy.
- **1 literal "USD" di JSON-LD** (`"priceCurrency": "USD"`) — dicatat di sini saja; build 0 token USD.
- **"Typefully" / "Supertype" listing-only** — teks biasa + catatan.
- **"Download Bramble Labs 726" listing-only** — teks biasa, BUKAN heading.
- **FAQ** — pertanyaan dibangun, jawaban "Answer not recorded" (jawaban di laporan hanya diringkas).
- **"Made with ♥ in Amsterdam"** — dibangun dengan entitas `&hearts;`.
- TANPA harga/testimoni — tidak dibangun.
