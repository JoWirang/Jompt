# Prompt Final — Signal Press House (batch 213, #1064)

Replika website https://signalpresshouse.example (Signal Press House — Design Engineering Signal Press House). Semua copy ditulis dari laporan inspeksi visual batch 213 bagian #1064; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage lengkap: navigasi, hero demo, About, issue, fitur, AI, About me, testimoni (nama saja), pricing, newsletter, FAQ, footer.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama: H1 "Page not found" + "The page you’re looking for doesn’t exist." + tombol "Return home".

## Struktur homepage
- Navigasi: "Signal Press House", "Issues", "Free issues", "Pricing", "Log in", tombol biru "Subscribe".
- Hero: H1 "Signal Press House" + subjudul "The Design Engineering Signal Press House"; demo interaktif dengan label anotasi "x-height", "294 × 58", "font-libre-baskerville", "32 px" + slider ukuran font; "by Jakub Krehel"; tombol "Subscribe Now"; "Read by 1566 designers, engineers and product people.".
- H2: "What makes an interface feel great?", "About Signal Press House", "What you'll get", "Built for the age of AI", "Every issue so far", "About me", "Still unsure?", "Start building great Signal Press House today", "Get 2 free issues, and the full Interface Cheat Sheet.", "Frequently asked questions".
- Issue H3: "Building an agent-first design system" (Issue 21, Nov 2026), "It's the era of personal software" (Issue 20), "Can you tell the difference?" (Issue 19), "The Interface Cheat Sheet" (Issue 18); tautan "Show All Issues".
- Fitur H3: "New issue every month", "Interactive demos", "Source code", "Agent skills", "Resources", "Private Discord".
- AI H3: "Signal Press House agent", "Issues agents can read", "Review your work".
- About me: ringkasan latar belakang penulis + email "hello@signalpresshouse.example" (bukan di footer).
- Testimoni: 8 nama saja (Julius Peschard, Raul Dronca, Jakub Antalik, Alessandro Latour, Luke Shiels, Vu Minh Hieu, Karl Grossmann, Eduardo Amaral) + panel "Quote text not verified"; tanpa heading seksi (label "Testimonials" teks biasa).
- Pricing: Monthly $11.99/month; Yearly $79.99/year + "5 months free"; Lifetime $299 one-time.
- Newsletter: "Get 2 free issues, and the full Interface Cheat Sheet." + formulir email.
- FAQ: 6 pertanyaan SEEN, jawaban "Answer not recorded".
- Footer: "Privacy Policy", "Terms of Service", "llms.txt", "© 2026", wordmark "Signal Press House" besar pudar.

## Gaya
- Latar #fcfcfc; teks #101010; teks lembut #555555; garis #e5e5e5; aksen biru #2563eb; cyan #67e8f9.
- Font: berkeleyMono (mono); heldane, Georgia, serif; interVariable.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build (harga memakai "$" apa adanya).
- Marker `b213-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://signalpresshouse.example — dicek terminal 29 Nov 2026, homepage 801.033 byte, CSS 4 file (2ihykagwcedc4.css 551 byte + 38py3d23qo84l.css 219.948 byte + 3ws3tcs_83ncr.css 3.294 byte + 3xc6x0qzz9z03.css 443 byte), total 224.236 karakter; 0 blok inline `<style>`.
- Font: berkeleyMono (+ Fallback); heldane (+ Fallback), Georgia, serif; interVariable.
- Warna token: theme-color #fcfcfc (light) / #101010 (dark).
- Durasi & easing: caret-blink 1s ease-in-out infinite; pulse 2s cubic-bezier(.4,0,.6,1) infinite; enter .9s both; tipRotateBackward/Forward .6s forwards; perf-paint-flash .3s ease-out; perf-clip-progress 8s linear infinite; --tip-circle-duration .8s / 1.2s (transition transform var(--tip-circle-duration) ease); --default-transition-duration:.15s; kelas duration-100/150/200/300/400/500/800/1000; transition transform .2s ease-out, scale .2s ease-out, opacity .2s ease-out; easing tersering ease (65×), ease-out (18×).
- Keyframes: caret-blink, enter, pulse, tipRotateBackward, tipRotateForward.
- Layout & mobile: breakpoint min-width 40rem / 48rem / 64rem / 80rem / 85rem / 102.5rem; radius tersering pill, 4px; `prefers-reduced-motion: reduce` ada.
- Yang BELUM TERAMATI: gerakan/animasi apa pun di browser (tidak ada perubahan antar screenshot); easing animasi enter dan tip rotate (tidak dinyatakan di shorthand).
- Raw: 0 `<video>`; 0 `<iframe>`; 19 `<img>`; 10 literal "USD" (JSON-LD). H1 mentah hanya "Signal Press House".

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Caret blink (caret-blink 1s ease-in-out infinite) | 1 detik | ease-in-out infinite | Terverifikasi |
| 2 | Pulse (pulse 2s cubic-bezier(.4,0,.6,1) infinite) | 2 detik | cubic-bezier(.4,0,.6,1) infinite | Terverifikasi |
| 3 | Enter (.9s both enter) | 0,9 detik | tidak dinyatakan | Terverifikasi |
| 4 | Tip rotate (.6s forwards tipRotateBackward/Forward) | 0,6 detik | tidak dinyatakan | Terverifikasi |
| 5 | Clip progress (perf-clip-progress 8s linear infinite) | 8 detik | linear infinite | Terverifikasi |
| 6 | Paint flash (perf-paint-flash .3s ease-out) | 0,3 detik | ease-out | Terverifikasi |
| 7 | Tip circle (transition transform var(--tip-circle-duration) ease) | 0,8/1,2 detik (var) | ease | Terverifikasi |
| 8 | Transisi default (--default-transition-duration:.15s) | 0,15 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 9 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |
| 10 | Transisi transform/scale/opacity (.2s ease-out) | 0,2 detik | ease-out | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 18/20.
