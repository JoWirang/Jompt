# Prompt Final — Kestrel Works 55 (batch 213, #1065)

Replika website https://kestrelworks55.example (Kestrel Works 55 — portfolio design engineer). Semua copy ditulis dari laporan inspeksi visual batch 213 bagian #1065; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage lengkap: bar atas + jam live, hero "Kestrel Works 55", showreel, proyek, About, Let's Talk, Work Experience, bar bawah counter + PLAY.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 template yang sama: dua H1 ("Kestrel Works 55" + "Page not found" sebagai "PAGE NOT FOUND"), "404", "HOME", jam, rel koordinat.

## Struktur homepage
- Bar atas: "Kestrel Works 55" (H1, kiri) + jam live (kanan, berdetak per detik).
- Hero: "Kestrel Works 55" merah/oranye sangat besar (H1, tengah) + simbol diamond/circle/triangle tersebar; intro singkat "Kestrel Works 55" kecil di tengah saat reload.
- "Kestrel Works 55 Designer/Engineer" dan "Interactive Showreel" sebagai teks biasa + panel catatan (listing-only, bukan H2). Panel video showreel berlabel.
- "[Project] [Index]" dan "Selected Work" sebagai teks biasa + panel catatan (listing-only, bukan H2).
- 8 proyek dengan H3 SEEN + panel video berlabel: Kosas, Kosas Brand Refresh, Scout, "Virgil Abloh: Figures of Speech", Kosas Shade Matching, "×××××.com", District, Interactive Agency Era.
- H2 SEEN: "About Me", "Let's Talk", "Work Experience".
- "Connect With Me" dan "Contact" sebagai teks biasa + panel catatan (listing-only, bukan H2). "Experience" sebagai teks biasa + panel catatan (listing-only).
- About: ringkasan desainer/engineer berbasis Austin, desain/engineering/strategi, tools/systems/AI-era product work, pekerjaan agensi sebelumnya.
- Kontak: email "hello@kestrelworks55.example"; label EMAIL / X / GitHub / LinkedIn.
- Work Experience: H3 Stripe, Kosas, Style Hatch, PrismLock, Interactive Agency Era + peran "Product Design Engineer", "Product Designer", "Founder", "Head of Design, Co-founder", "Senior Product Designer" + tahun "2023—PRESENT", "2022—2023", "2021—2022", "2020—2021", "2016—2020" (mengikuti urutan listing).
- Bar bawah: counter "01/05" (berubah saat scroll) + "PLAY". Tanpa footer terpisah — halaman berakhir di Work Experience.

## Gaya
- Latar #0a0a0a; teks #f2f2f2; muted #8a8a8a; aksen #c84a2d; garis rgba(242,242,242,.18).
- Font: "ABC Whyte", system-ui, sans-serif; "GT Pressura Mono", "Geist Mono", monospace.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b213-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kestrelworks55.example — dicek terminal 29 Nov 2026, homepage 51.197 byte, CSS 3 file (index.BkaNsjCR.css 5.577 byte + index.CQReMusE.css 23.050 byte + index.alN2m-Gh.css 38.447 byte), total 67.077 karakter; 2 blok inline `<style>` (2.392 + 59 karakter, tanpa keyframes).
- Font: ABC Whyte; GT Pressura Mono; Geist Mono, monospace; system-ui, -apple-system, SF Pro Display, sans-serif.
- Warna token: --v2-accent-primary #C84A2D.
- Durasi & easing: jam live 1 detik per tick (teramati di browser); v2-chrome-id-marquee var(--marquee-duration, 12s) cubic-bezier(.45,0,.55,1) infinite; v2-cursor-blink 1s ease-in-out infinite; v2-status-ping 1.8s cubic-bezier(0,0,.2,1) infinite; pg-spin 1s linear infinite; pg-vp-spin .7s linear infinite; reveal opacity calc(.85s * var(--v2-reveal-scale, 1)) cubic-bezier(.22,1,.36,1) var(--v2-reveal-delay, 0ms); transisi tersering .15s ease / .2s ease.
- Keyframes: pg-spin, pg-vp-spin, v2-chrome-id-marquee, v2-cursor-blink, v2-status-ping.
- Layout & mobile: breakpoint max-width 768px (4×), max-width 480px (3×), min-width 640px, min-width 769px; radius tersering 50%, 6px, 999px; `prefers-reduced-motion: reduce` ada.
- Yang BELUM TERAMATI: durasi intro hero saat reload.
- Raw: 0 tag `<video>`; 0 `<iframe>`; 8 `<img>` (poster video); 0 literal "USD". H1/H2 mentah berbeda dari browser (H1 mentah hanya "|∆|"; "Kestrel Works 55"/"Kestrel Works 55" dirender JS).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Jam live header (berdetak 1 detik per tick) | 1 detik per tick | tidak berlaku (teks berubah per detik, tanpa transisi) | Terverifikasi |
| 2 | Marquee (v2-chrome-id-marquee var(--marquee-duration, 12s) cubic-bezier(.45,0,.55,1) infinite) | 12 detik | cubic-bezier(.45,0,.55,1) infinite | Terverifikasi |
| 3 | Cursor blink (v2-cursor-blink 1s ease-in-out infinite) | 1 detik | ease-in-out infinite | Terverifikasi |
| 4 | Status ping (v2-status-ping 1.8s cubic-bezier(0,0,.2,1) infinite) | 1,8 detik | cubic-bezier(0,0,.2,1) infinite | Terverifikasi |
| 5 | Spin (pg-spin 1s linear infinite) | 1 detik | linear infinite | Terverifikasi |
| 6 | Spin (pg-vp-spin .7s linear infinite) | 0,7 detik | linear infinite | Terverifikasi |
| 7 | Reveal (opacity calc(.85s * var(--v2-reveal-scale, 1)) cubic-bezier(.22,1,.36,1)) | 0,85 detik | cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 8 | Transisi tersering 0,15s ease | 0,15 detik | ease | Terverifikasi |
| 9 | Intro hero saat reload (durasi tidak terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | 0 tag <video> di HTML mentah (8 file .mp4 dirujuk di payload JS) | 0 tag <video> di HTML mentah | 0 tag <video> di HTML mentah | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 18/20.
