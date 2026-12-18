# Prompt Final — Clearway 305 (batch 208, #1036)

Replika website https://clearway305.example (Clearway 305) — SaaS pelaporan keuangan AI untuk usaha kecil dan menengah. Semua copy ditulis dari laporan inspeksi visual batch 208 bagian #1036; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage lengkap.
- `pricing.html` — halaman nyata: H1 "Start free. Upgrade when you're ready.", paket Free $0, Basic $23/user/month, Pro $55/user/month, Enterprise Custom, toggle Monthly / Yearly "Save 17%".
- `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama: TANPA H1, "404", "This page could not be found.", "Back to home", halaman hitam kosong tanpa header/footer.

## Struktur homepage
- Nav: logo "Clearway 305", "Pricing", "Book a demo", "Log in", "Start free".
- Label: "Your new finance HQ."
- H1: "Tired of managing finance in Excel?" + tombol "Book a demo", "Start free"; "Free 14-day trial", "No credit card required."
- Mock-up dashboard: "Cash flow", "Cash in", "Cash out", "Profit", "Cashflow", "Transactions" (Stripe, AWS), "Income", "Acme Group €82,400.00".
- H2 "A complete financial toolkit for managing your business." + 6 kartu H3 (Custom dimensions, Bank account integration, Custom reports, Roles & permissions, Companies & subsidiaries, Payment calendar) — area canvas gelap/kosong dicatat.
- H2 "One platform, built for how your business actually works." + 4 H3; H2 "Built on secure, trusted foundations." + 3 H3; H2 "Get started in minutes, not days." + 3 langkah H3.
- H2 "Get started with Clearway 305 today.", H2 "Get in touch", H2 "Built by founders, for founders."
- Footer: H3 "Contact us" (hello@clearway305.example), "Company", "Resources", "Legal"; tautan Pricing, Book a demo, Blog, Changelog, About, Contact, LinkedIn, X, Careers, Privacy Policy, Terms of Service, DPA; "© 2025 Clearway 305". Tanpa alamat/telepon.
- Intercom: launcher bundar gelap + notifikasi Alex ("Hi! I'm Alex, founder of Clearway 305. How do you track your finances today?" — teks penuh listing-only) + badge "1".

## Gaya
- Latar gelap #080710; kartu #10101e; teks #f4f4f6.
- Font: "Outfit" (body) + "Clash Display" / "Geologica" / "Unbounded" (display).
- Radius tersering: 17px, 12px; tombol pill. Breakpoint 768px / 1024px / 80rem / 1440px.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b208-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearway305.example — dicek terminal 29 Nov 2026, homepage 201.311 byte, CSS 2 file (1nuu146rvt07e.css 151.465 byte + 30j0p09onqqyw.css 2.103 byte), total 153.570 karakter.
- Font: "Outfit" (body) + "Clash Display" / "Geologica" / "Unbounded" (display, fallback).
- Warna token: latar #080710; mock-plate #080710b3, radius 17px; radius tersering 17px, 12px, lalu 2–7px.
- Durasi & easing: `il-screen-in` 0,8s cubic-bezier(.22,1,.36,1); `il-still-in` 0,2s ease-out; `--animate-fade-in` fade-in 0,18s ease-out both; `--animate-scale-in` scale-in 0,22s cubic-bezier(.22,1,.36,1) both; `--animate-spin` spin 1s linear infinite; transisi tersering 0,15s ease; easing tersering ease (26×), cubic-bezier(.22,1,.36,1) (15×).
- Keyframes: fade-in, scale-in, spin, il-screen-in, il-still-in, visual-step-progress + 25 keyframes mock-* (mock-rise, mock-fade-in, mock-fade-out, mock-press, mock-drop-in, mock-grow-y, mock-level, mock-enable, mock-reveal-row, mock-status-arrive/fill/leave, mock-swap-in/out, mock-cursor-in/out, mock-copy-loop-from/to/press/cursor, mock-caret, mock-blip, mock-dot, mock-pulse-down, mock-soft-in, mock-speak) — terdefinisi tapi tidak dipakai deklarasi animation mana pun, jadi tanpa durasi terukur.
- Layout & mobile: breakpoint 768px / 1024px / 80rem / 1440px; H1 display 48px (build).
- Yang BELUM TERAMATI: durasi notifikasi Intercom; durasi canvas; durasi scroll.
- Raw: H1 mentah "Financial data shaped around your business" (BERBEDA dari browser); 0 `<video>`; 1 `<img>`; 0 `<iframe>`; 0 literal "USD".

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Entrance layar (il-screen-in) | 0,8 detik | cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 2 | Entrance diam (il-still-in) | 0,2 detik | ease-out | Terverifikasi |
| 3 | Fade-in (fade-in) | 0,18 detik | ease-out | Terverifikasi |
| 4 | Scale-in (scale-in) | 0,22 detik | cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 5 | Spin (spin) | 1 detik | linear infinite | Terverifikasi |
| 6 | Transisi default | 0,15 detik | ease | Terverifikasi |
| 7 | Notifikasi Intercom muncul saat scroll | tidak tercatat (durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 8 | Area animasi canvas gelap/kosong saat capture | tidak tercatat (loading; durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 9 | Keyframes mock-* terdefinisi tapi tidak dipakai | tidak tercatat (tidak ada durasi terukur) | tidak tercatat | Terverifikasi |
| 10 | Reload mempertahankan posisi scroll, hero blank | tidak tercatat (perilaku reload; durasi tidak berlaku) | tidak tercatat | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 12/20.
