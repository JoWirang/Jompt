# PROMPT FINAL — Clearway 90 (#758, Lapa, batch 152)

Replika 1:1 situs Clearway 90 (https://clearway90.example) — homepage 9 section + footer + 3 sub-halaman 404 identik + /blog dan /contact nyata. Tulis SEMUA copy dari spesifikasi `spesifikasi-ape-ai.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Header (sticky): logo "Clearway 90" + nav "Home", "About", "Blog", "Learn", "Pricing", "Contact"; tombol "Log In", "Try Ape Free".
- Hero: H1 "Your AI edge in every trade." (kata demi kata dalam span .hero-word). "Clearway 90 is the world's first AI trading companion. It delivers real-time analysis, personalized insights, and expert-level strategy — no matter your experience." Tombol: "Try Ape Free", "Go Premium"; "Join 30,000+ traders & investors" dengan "Try Ape Free" / "See Pricing". "Trusted by traders from" — Meta, DoorDash, Uber, airbnb, Gemini, eBay.
- "Wall Street's edge. In your pocket.": "What if Wall Street-grade analysis wasn't locked behind a $1.5M paywall?" / "You don't need a Bloomberg terminal. You need a banana." / "Wall Street doesn't want you to have this." / "The edge is yours now."
- "Pick Your Ape. Trade Your Way.": "Meet the Troop". Scout — "Fast, fearless, and always first to the move. Built for momentum and breakout trading."; Sage — "Calm, calculated, and patient. A value investor's dream. Built for long-term growth."; Oracle — "The all-seeing eye of Clearway 90. Deep research, pattern recognition, and uncanny timing." Tombol "See all Apes". "Every Ape. Every Play."
- "Everything Traders Need.": kartu "Intel That Finds You.", "Ask the Hard Questions", "Every Bag, Every Broker — In One Place", "Signals Your Broker Won't Tell You", "Your Personal Research Analyst", "Simplified Insights", "Live Stock Analysis", "Watchlists". Ringkasan: menemukan peluang saham, menjawab pertanyaan dengan sumber, melacak portofolio lintas brokerage, memunculkan sinyal, menyederhanakan analisis.
- "One platform for all your brokerages.": "Whether you trade on Robinhood, Fidelity, or Schwab — connect your brokerage and manage your entire portfolio from one place." Tombol "See all brokerages". Brokerage: Robinhood, Fidelity, Schwab, Webull, Vanguard, Interactive Brokers, Charles Schwab, Morgan Stanley, JPMorgan Chase & Co., Bank of America, Merrill, E*TRADE, SoFi, Kraken, Coinbase.
- "Go Apeshit. Trade without limits.": "Trade Smarter. Grow Faster.", "Built by Traders, Not Just AI.", "Real-time Analysis", "Trusted by 30,000+ traders and investors worldwide". Pricing: Free (tanpa angka); Premium "$19.99" "/month"; Pro "$29.99" "/month"; Enterprise "Custom". Tombol "Start Free Trial", "Start Pro Trial", "Contact Sales". Fitur per paket seperti di spesifikasi.
- "Made for Apes. By Apes.": testimoni nama saja — Lena K., Marcus T., Sofia R. (semuanya "Verified Trader"); quote text not verified.
- "Frequently Asked Questions": "What is Clearway 90?", "How does Clearway 90 work?", "Can I connect my brokerage account?", "Is my data secure?", "Can I cancel anytime?", "Do you offer refunds?" Jawaban ringkas dari laporan (AI trading companion; akses read-only + keamanan setingkat bank; batal kapan saja; refund case-by-case).
- "Your trading sidekick is ready.": "Join 30,000+ traders already using Clearway 90 to trade smarter." Tombol "Try Ape Free", "See Pricing".
- Footer: "Made for apes. Built for alpha." / "Experience trading without limits — personalized insights and an Ape friend that evolves with you." Resources (Contact, Blog, Learn); Socials (Discord, Reddit, X, LinkedIn); Disclaimer, Terms, Privacy, AI Policy; "Download on the App Store", "Get it on Google Play"; "© 2025 Sherlock Technologies Inc. dba Clearway 90"; "Made with 🍌's in NYC & Seattle."

## SUB-HALAMAN
- pricing.html, about.html, careers.html: SEMUA 404 identik. Halaman putih polos, tanpa header/footer. H1 "404". H2 "This page could not be found."
- blog.html: halaman nyata. H1 "Blog". Header seperti homepage. 5 H2 artikel pertama (judul + tanggal 11/27/2026 seperti di spesifikasi); catatan "The list continues below the top, and was not read further."
- contact.html: halaman nyata. H1 "Contact". Teks persis dengan email hello@clearway90.example. Header seperti homepage.

## ATURAN
- 0 video, 0 gambar, 0 inline script. 1 <video> di HTML mentah TIDAK dibangun sebagai video.
- JANGAN PERNAH invent kata-kata testimoni — nama saja + panel "quote text not verified".
- Harga hanya memakai simbol "$" (tidak ada literal "USD"); tulis apa adanya.
- JANGAN mengarang jawaban FAQ lengkap — hanya ringkasan dari laporan.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 kata demi kata (rise-in) | .3s (delay calc(var(--hero-start) + var(--word-index, 0) * .03s); --hero-start 0.5s, 1.3s ≤900px) | cubic-bezier(.5, 1, .89, 1) | terverifikasi |
| 2 | Reveal drop (drop-in) | .5s | cubic-bezier(.34, 1.56, .64, 1) | tidak terverifikasi |
| 3 | Fade-in | .5s | ease | tidak terverifikasi |
| 4 | Mengambang (float) | 3.5s | cubic-bezier(.37, 0, .63, 1) | tidak terverifikasi |
| 5 | Scale-in | .6s | cubic-bezier(.33, 1, .68, 1) | tidak terverifikasi |
| 6 | Marquee scroll (scroll-left-to-right / scroll-right-to-left) | keyframe ada di CSS; durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 7 | Header (sticky) | header sticky teramati di browser (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | Loader | 0 "loader" di HTML mentah | tidak tercatat | tidak terverifikasi |
| 9 | Cookie dialog | 0 "cookie" di HTML mentah; dialog tidak pernah tampil (terverifikasi observasi) | tidak tercatat | tidak terverifikasi |
| 10 | Video (phone background) | 1 <video> di HTML mentah (loop, muted, playsInline); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearway90.example — dicek terminal 28 Nov 2026, homepage 801.686 byte, CSS 1 file (Next.js), total 22.111 karakter.
- Font: "Bricolage Grotesque" (H1) + "Inter".
- Warna token: #4C310C (H1), #1C180D (teks gelap).
- Durasi & easing: rise-in .3s cubic-bezier(.5, 1, .89, 1) backwards (hero-word, delay calc(var(--hero-start) + var(--word-index, 0) * .03s); --hero-start 0.5s, 1.3s ≤56.249rem); drop-in .5s cubic-bezier(.34, 1.56, .64, 1) both; fade-in .5s ease both; float 3.5s cubic-bezier(.37, 0, .63, 1) infinite alternate; scale-in .6s cubic-bezier(.33, 1, .68, 1) both. Keyframes: drop-in, fade-in, float, rise-in, safariAntiAliasHack, scale-in, scroll-left-to-right, scroll-right-to-left, spin. TIDAK ADA transition shorthand di CSS.
- Breakpoint: max-width 56.249rem (900px), 47.999rem (768px). H1: 3rem / 4rem (≥500px) / 4.5rem (≥900px), weight 800, letter-spacing -.225rem, tengah, line-height sama dengan font-size. prefers-reduced-motion: 2 aturan (no-preference).
- H1 di HTML mentah: 1 tag H1 id module-home-hero-title class .css-th0vzg, kata dalam span .hero-word dengan --word-index.
- 1 elemen <video> di HTML mentah (id module-home-pocket-background_phone_video; loop, muted, playsInline; sumber cdn.asksherlock.ai) TIDAK dibangun sebagai video — browser tidak melihat video.
- 0 "loader" dan 0 "cookie" di HTML mentah.
- Meta description: "Find trade ideas and understand stocks with Clearway 90, your AI stock analysis companion. Explore the product and start your free trial."
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.
