# Spesifikasi Replika — Northbound 11 (#819)

- **Sumber:** Lapa
- **URL asli:** https://northbound11.example
- **Judul halaman (tab browser):** Northbound 11 - Custom Mac Battery Alerts & Health Monitoring
- **Tanggal observasi:** 28 Nov 2026 (Agot, observasi visual langsung via browser + inspeksi terminal)
- **Slug folder:** `lapa/Northbound 11/`

## 1. Gambaran umum

Situs Nuxt untuk Northbound 11, aplikasi baterai Mac. Latar putih dominan dengan aksen hijau #76b545 dan merah-oranye #ff6154, tipografi besar dan tebal, aliran vertikal satu kolom. Black Friday sedang berjalan saat observasi: harga lifetime $24.99 dicoret menjadi $14.99, dengan countdown promo yang berubah nilainya setelah reload.

## 2. Struktur halaman (index)

1. **Header**: tombol "Free Download", "Download for Mac", "Buy Northbound 11", "Free Trial".
2. **Hero**: H1 "The Battery App Apple should've built." (di HTML mentah H1 terbelah dua span: "The Battery App" + "Apple should've built."). Sub-copy: "v3.0.4", "Requires macOS 12.0+", "Apple Silicon", "4.9/5", "1,600+ reviews", "50,000+ downloads", "5 million+ hours", "10,000+ Macs protected". Tombol "Try Northbound 11 Free" dan "Buy Northbound 11".
3. **Black Friday**: "Black Friday", "Get Northbound 11 Lifetime for 40% off", countdown "Ends in 3d 21h" pada observasi pertama, lalu "Ends in 4d 18h" setelah reload — ANOMALI: dibangun nilai observasi pertama ("Ends in 3d 21h") + panel catatan. Harga: $24.99 dicoret / $14.99 Black Friday lifetime. "60-Day Money-Back Guarantee", "14 days", "Lifetime License", "One-time payment".
4. **Featured-on** (H2 "Northbound 11 has been featured on"): Product Hunt, Hacker News, Macworld, MacStories, App of the Day, 9to5Mac, Apple Terminal, FUTURE, PRODUCTIVITY, MASHABLE, AppAdvice, The Verge, MacRumors, Reddit, MacUpdate, Softpedia, Setapp.
5. **"Your native Mac battery alerts are... limited and annoying."** (H2) — perbandingan alert bawaan macOS vs Northbound 11.
6. **"100% - You just got another"** (H2).
7. **"Everything you need"** (H2) — 15 fitur: Custom Battery Alerts, Sound Alerts, Detailed Battery Information, Menubar Icon & Widget, Low Battery Actions, Schedule, Calendar Sync, Time to Full, Cycle & Battery Health, Multiple Device Support, Shortcuts Support, Native & Lightweight, Apple Silicon, macOS 26 Ready, Custom Sounds.
8. **"Beyond your Mac"** (H2); **"Built for how you actually work"** (H2).
9. **"Made with ♥ for Mac"** (H2).
10. **Video thumbnails** (H2 "See Northbound 11 in the wild."): 4 kartu "Play video" — "Your Mac Deserves A Battery Manager", "Mac Menu Bar Apps — My Top 7", "Northbound 11 — Your Mac's NEW Battery Manager", "Northbound 11 — The New Mac Battery Manager!". Thumbnail saja, bukan video.
11. **Testimoni** (H2 "Real people. Real feedback."): nama saja — Anton, Karl, qpdksk, SilverWings777, MJ.Musab, Richy; founder Dominik. Marquee feedback-tile. Teks kutipan TIDAK dibangun.
12. **Harga** (H2 "Pay once. Own forever."): $24.99 dicoret / $14.99.
13. **FAQ** (H2 "Questions? We've got answers.") — pertanyaan dan jawaban diringkas dari laporan, bukan kutipan verbatim.
14. **CTA** (H2 "Don't run out of juice.").
15. **Footer**: heading Explore, PRODUCT, GET THE APP, LICENSE & SUPPORT, PAPER WORK, FREE TOOLS, RESOURCES; gift $9.99; "© 2026 Northbound 11"; Terms of Service, Privacy Policy, Refund Policy; tool gratis: Mac Battery Health, Mac Battery Cycle Count, Battery Icon Generator, Battery Widget Generator, Mac Battery Widget. Bahasa: English, Deutsch, Español, Français, Português, Italiano, 日本語, 한국어, 中文, العربية.

## 3. Halaman sub

- **pricing.html / about.html / contact.html / careers.html** — 404 custom yang IDENTIK: H1 "This page ran out of juice 🪫", "0% — Page Not Found", "This page seems to not exist.", "Critical Battery: 0%", "Connect to homepage immediately", tombol "Go Back Home", "ERROR 404". Dibangun persis seperti itu.
- **blog.html** — LIVE (redirect /blog → /blog/). H1 "Let's talk Mac Tips, Tricks & Battery Health". Filter: All, macOS Guide, iOS Guide, iPadOS Guide. Artikel: "How to Add a Battery Widget to Your Mac's Menu Bar", "8 Gift Ideas for Apple Lovers", "Can You Increase iPhone Battery Capacity?", "macOS Tahoe 26.1: What's New?"; tanggal Nov 18 / 16 / 12, 2025.

## 4. H1 per halaman

| Halaman | H1 |
|---|---|
| index | The Battery App Apple should've built. |
| pricing | This page ran out of juice 🪫 |
| about | This page ran out of juice 🪫 |
| blog | Let's talk Mac Tips, Tricks & Battery Health |
| contact | This page ran out of juice 🪫 |
| careers | This page ran out of juice 🪫 |

## 5. Warna, font, ukuran (terukur dari HTML/CSS mentah)

- Latar: #ffffff; teks: #111827; aksen hijau: #76b545 (15×), #a8d15f, #22c55e, #4ade80; aksen merah: #ff6154; biru: #2563eb.
- Font: "DM Sans", "Jersey 10", "Petrona" (serif), fallback SF Pro Display/Text.
- Ukuran teks: body 14/16px; heading 24/32/48px. Radius: 9999px (12×), 999px, 1rem, 1.5rem.
- Breakpoint: 640 / 768 / 1024 / 1280 / 1536. Prefers-reduced-motion: 10 aturan.

## 6. Video / iframe / gambar

- 0 tag `<video>`, 0 `<iframe>` di HTML mentah. 4 kartu thumbnail video dibangun sebagai panel berlabel, bukan video.
- 11 kemunculan "cookie" di HTML mentah — semuanya di dalam kode JS (getCookie); tidak ada cookie banner yang teramati. Tidak dibangun.
- Gambar: 4 pending saat load pertama, kemudian 0 pending / 0 unavailable; 3 flag unavailable adalah selisih checker (gambar terlihat termuat). Gambar dibangun sebagai panel berlabel, bukan `<img>`.

## 7. Cookie / harga

- Tidak ada cookie banner. Harga: $24.99 dicoret / $14.99 (Black Friday lifetime); gift $9.99 di footer. Mata uang dolar AS ditulis apa adanya ("$"), bukan literal "USD" — 0 token "USD" di build.

## 8. Animasi

### §8A

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Marquee feedback-tile | 40 detik / 60 detik | linear | terverifikasi |
| 2 | Countdown promo ("Ends in 3d 21h" → "4d 18h") | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Hero rise | 0.8 detik | cubic-bezier(.22,1,.36,1) | terverifikasi |
| 4 | Hero quote cycle | 12 detik | ease-in-out | terverifikasi |
| 5 | Content rise | 0.5 / 0.8 detik | cubic-bezier(.22,1,.36,1) | terverifikasi |
| 6 | Glow pulse | 1–2 detik | ease-in-out | terverifikasi |
| 7 | Charging pulse / dead battery pulse | 1 detik / 2.5 detik | tidak tercatat | terverifikasi |
| 8 | Orb drift | 15 / 18 / 22 detik | ease-in-out | terverifikasi |
| 9 | Emoji wobble / pill entrance | 3 detik / 0.6 detik | cubic-bezier(.34,1.56,.64,1) | terverifikasi |
| 10 | Gambar homepage | 4 pending load pertama, lalu 0 pending / 0 unavailable | tidak tercatat | terverifikasi |

- **§8A: 9V / 1B / 0X — filled 16/20**
- Nilai terminal: marquee `var(--duration)` linear infinite (class [--duration:40s] dan [--duration:60s]); heroRise/hero-pop .8s cubic-bezier(.22,1,.36,1); contentRise .5s/.8s; heroQuoteCycle 12s ease-in-out infinite; orbDrift 15/18/22s; glowPulse 1–2s; boltBlink .8s; chargingPulse 1s; deadBatteryPulse 2.5s; emojiWobble 3s; pillEntrance .6s cubic-bezier(.34,1.56,.64,1); launch-sheen 6s; ping 1s cubic-bezier(0,0,.2,1). Duration class: 75/100/150/200/300/500/1000 (masing-masing 2×). Easing tersering: cubic-bezier(.4,0,.2,1) 22×, ease-in-out 16×.

## 9. Perbedaan / catatan

- Anomali countdown: nilai pertama "Ends in 3d 21h" dibangun + panel catatan bahwa setelah reload menjadi "Ends in 4d 18h". Countdown di HTML mentah saat inspeksi terminal: "Ends in 4d 18h" (cocok dengan nilai reload).
- H1 di HTML mentah terbelah dua span ("The Battery App" + "Apple should've built."); build memakai bentuk laporan dengan spasi.
- Testimoni: hanya nama; teks kutipan tidak ditulis ulang. Marquee dibangun dengan CSS animation 40s/60s linear.
- FAQ: jawaban diringkas dari laporan, bukan kutipan verbatim.

## 10. File yang dibangun

`spesifikasi-juicy.md`, `prompt-final-juicy.md`, `laporan-beda-juicy.md`, `index.html`, `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html`, `style.css`, `script.js`.

## 11. Sumber & konflik

- Laporan inspeksi visual batch 164 (observasi Agot, 28 Nov 2026).
- Inspeksi terminal: homepage 219,321 byte; 10 file CSS Nuxt, total 293,569 karakter (entry 281,438); 1 `<h1>`; 0 `<video>`, 0 `<iframe>`; 11 "cookie" (semua di kode JS, bukan banner); 0 "USD".
- Konflik: countdown berubah dari "Ends in 3d 21h" menjadi "Ends in 4d 18h" setelah reload — dibangun nilai pertama + catatan.
