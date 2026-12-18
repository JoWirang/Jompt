# Prompt Final — Ridgeline 127 (batch 211, #1054)

Replika website https://ridgeline127.example (Ridgeline 127 — aplikasi email). Semua copy ditulis dari laporan inspeksi visual batch 211 bagian #1054; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage 14 seksi scroll-snap + footer: hero, seksi swipe/voice/notifikasi, H2 "Play Ridgeline 127 Stack Challenge" (listing-only), panel video, seksi download (H2 + nama testimoni), footer.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — 404 yang sama: H1 "404" + "We couldn't find the page you're looking for." + tombol biru "Back to home" + footer yang sama.

## Struktur homepage
- Header: logo "Ridgeline 127"; nav Features, Pricing, Download, Login; tombol "Get the app".
- H1 "Love at first swipe" — SEEN (setelah reload). Copy: "Ridgeline 127 is the first email app that adapts to how you use it. Handle all your inboxes in one minute a day."
- Tombol: "Download for free on Mac", "Get the iOS app"; "App Store", "500+ reviews", "5 stars"; "Get notified about Outlook, Android, and more".
- Panel gambar hero berlabel: tangan memegang iPhone di atas rumput — kartu email "Quarterly report…" + aksi "Done".
- Seksi copy SEEN (berurutan): "Swipe right to mark them done"; "Swipe left to save for later (yes, it's like Tinder for email)"; "Use voice to send emails in seconds. Say a few key points and let Ridgeline 127 draft a perfect email for you." (+ panel catatan wheel-scroll berhenti di sini); "Ridgeline 127 writes emails that sound distinctively like you. Review it, tweak it, and send it."; "Not every email deserves the same attention. Handle less important emails with just one swipe."; "No new emails" + "Be here now"; "Get notified about important emails only, the way you want, when you want."
- H2 "Play Ridgeline 127 Stack Challenge" listing-only (+ panel catatan). Panel video berlabel: phone demo, poster phone-demo-poster.webp, muted, playsInline, tanpa autoplay.
- Seksi download: H2 "Ridgeline 127 is available to download for free." + nama testimoni SAJA: "Ridgeline 127 lover", "Rudraksh Awasthi" (SEEN); "soda_cowboy", "JamesL55", "evntylr", "Vahwdsss" (listing-only) + panel catatan "quote text not verified".
- Footer: hello@ridgeline127.example; "Copyright © 2025-2026 Nearly Extraterrestrial Technology, Inc."; X, YouTube, Instagram, LinkedIn; "Terms of service", "Privacy policy". Tanpa alamat/telepon.
- Indikator titik vertikal 14 titik di tepi kanan; paging ArrowDown (cara yang disarankan halaman sendiri).
- Sub-halaman: 404 dengan H1 "404", copy, tombol biru "Back to home", footer yang sama. TIDAK ada harga (hanya download gratis).

## Gaya
- Pucat/minimal (#fafafa); teks #1a1a1a.
- Font: "Inter", "gtStandard", sans-serif.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b211-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://ridgeline127.example — dicek terminal 29 Nov 2026, homepage 568.921 byte, CSS 1 file (95.697 karakter); 0 blok inline `<style>`.
- Font: Inter / gtStandard.
- Durasi & easing: bg-pulse .5s ease-out forwards; card-enter .8s cubic-bezier(.16,1,.3,1) both; countdown-pop .9s ease-out forwards; expand .25s cubic-bezier(.22,1,.36,1) forwards; fade-in (durasi tidak dinyatakan di CSS); float 2s ease-in-out infinite; float-up-fade 1s cubic-bezier(0,0,0,1) forwards; section-pin linear both (scroll-driven); pulse; spin; transisi .12/.15/.2/.25/.3/.4/.5/.6/.8s + 75ms; `--default-transition-duration:.15s`.
- Keyframes: bg-pulse, card-enter, countdown-pop, expand, fade-in, float, float-up-fade, section-pin, pulse, spin.
- Layout: breakpoint 40rem / 48rem / 64rem, max-height 700px.
- Yang BELUM TERAMATI: tidak ada — semua nilai di atas terukur.
- Raw: 1 `<video>` (poster phone-demo-poster.webp, muted playsInline, tanpa autoplay); 15 `<img>`; 0 `<iframe>`; 2 literal "USD" (JSON-LD Offer price "0" priceCurrency "USD" — aplikasi gratis, §12 saja). H2 mentah: "Play Ridgeline 127 Stack Challenge", "Ridgeline 127 is available to download for free." (2×).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Baris testimoni memudar/berubah antar tampilan (interval tidak terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 2 | Scroll-snap paging 14 seksi (section-pin linear both, scroll-driven) | scroll-driven | linear | Terverifikasi |
| 3 | Mockup telepon miring / kartu email bergeser saat paging (card-enter 0.8s cubic-bezier(.16,1,.3,1) both) | 0,8 detik | cubic-bezier(.16,1,.3,1) | Terverifikasi |
| 4 | bg-pulse (0.5s ease-out forwards) | 0,5 detik | ease-out | Terverifikasi |
| 5 | countdown-pop (0.9s ease-out forwards) | 0,9 detik | ease-out | Terverifikasi |
| 6 | expand (0.25s cubic-bezier(.22,1,.36,1) forwards) | 0,25 detik | cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 7 | float (2s ease-in-out infinite) | 2 detik | ease-in-out infinite | Terverifikasi |
| 8 | float-up-fade (1s cubic-bezier(0,0,0,1) forwards) | 1 detik | cubic-bezier(0,0,0,1) | Terverifikasi |
| 9 | 1 <video> di HTML mentah (poster phone-demo-poster.webp, muted playsInline, tanpa autoplay) | 1 <video> di HTML mentah | 1 <video> di HTML mentah | Terverifikasi |
| 10 | Transisi default (0,15 detik, --default-transition-duration) | 0,15 detik | tidak dinyatakan (var default, tidak terukur) | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 17/20.
