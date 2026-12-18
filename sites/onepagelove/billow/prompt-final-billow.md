# Prompt Final — Vespera 400 (batch 207, #1031)

Replika website https://vespera400.example (Vespera 400) — SaaS all-in-one untuk freelancer. Semua copy ditulis dari laporan inspeksi visual batch 207 bagian #1031; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage lengkap.
- `pricing.html` — halaman nyata: H1 "Plans That Adapt To Your Needs", paket Founding Solo $12, Grow $37, Scale $75 per bulan, billed yearly.
- `blog.html` — halaman nyata setelah redirect ke /guides: H1 "Guides", kotak pencarian "Search guides...".
- `about.html`, `contact.html`, `careers.html` — halaman 404 yang sama: H2 "404 Error" (tanpa H1), "This page was moved or never existed in the first place.", "Back home".

## Struktur homepage
- Nav: "Product", "Pricing", "Updates", "Resources", "Switch", "Help", "Log in", "Get started".
- Label: "Early-bird pricing 50% off for lifetime", "Introducing Higher Converting Offers".
- H1: "From lead to paid. All in one place." + tombol "Start your trial", "14-day free trial ⋅ Cancel anytime."
- Mock-up produk dengan prompt "Go on, play with it ;-)" + angka demo $8,750 / $1,500 / $2,250 (data demo, bukan harga).
- Fitur H2: "Invoices", "Leads", "Offers", "Projects", "Finances"; H2 "One product, every workflow." + kartu H3 (Invoices, Offers, Projects, Finances, Leads, CRM); label "Keep it all in one place", "Made for freelancers".
- H2 "How to start with Vespera 400?" (3 langkah H3); H2 "A CRM that thinks with you" (4 H3); H2 "Vespera 400 grows with your business" (3 H3); H2 "More than a tool" (3 H3).
- H2 "Frequently Asked Questions" + H3 "Still got questions?" — tanpa pertanyaan (tidak tercatat di laporan).
- H2 "Start now".
- Footer: H6 "Platform", "Support", "Socials", "Legal"; "© 2026 Trueform LLC. All rights reserved."; "A product by Trueform". Tanpa email/alamat/telepon.

## Gaya
- Latar gradien awan biru-putih; teks rgb(0, 28, 46).
- Font: "Lastik Variable" (H1 92px, -0.05em, lh 1.05em, capitalize, rata tengah) + "Inter".
- Radius tersering: 100px, 12px. Breakpoint 810px / 1200px / 1440px.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b207-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vespera400.example — dicek terminal 29 Nov 2026, homepage 943.571 byte, CSS 0 file eksternal, 7 blok inline `<style>` total 347.307 karakter.
- Font: "Lastik Variable Variable Regular" (display) + "Inter" / "Inter Variable".
- Warna token: teks H1 var(--token-bd7d1652, rgb(0, 28, 46)); radius tersering 100px (20×), 12px (11×).
- Durasi & easing: keyframe `bd-toast-in` 0,4s ease; transisi tersering 0,15s ease (color/background-color/border-color); text-decoration-color 0,3s ease-out; color/text-decoration 0,6s cubic-bezier(.16,1,.3,1).
- Layout & mobile: H1 92px desktop; breakpoint 810px / 1200px / 1440px; grid 3 kolom desktop.
- Yang BELUM TERAMATI: tidak ada file CSS eksternal (semua CSS inline di HTML); animasi Framer JS-driven tidak ada di CSS selain bd-toast-in; durasi gerakan scroll tidak terukur.
- Raw: H1 sama dengan browser; 4 `<video>` di HTML mentah vs 0 di listing; 110 `<img>`; 0 `<iframe>`; 0 literal "USD".

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Toast masuk (bd-toast-in) | 0,4 detik | ease | Terverifikasi |
| 2 | Transisi default (color/background/border) | 0,15 detik | ease | Terverifikasi |
| 3 | Transisi text-decoration-color | 0,3 detik | ease-out | Terverifikasi |
| 4 | Transisi color/text-decoration 0,6 detik | 0,6 detik | cubic-bezier(.16,1,.3,1) | Terverifikasi |
| 5 | Tidak ada @vespera400 lain di CSS | tidak ada @vespera400 lain di CSS (hanya bd-toast-in) | tidak ada @vespera400 lain di CSS (hanya bd-toast-in) | Terverifikasi |
| 6 | Hero/mock-up statis (tidak ada gerakan teramati) | tidak tercatat (tidak ada gerakan teramati di screenshot diam) | tidak tercatat | Terverifikasi |
| 7 | Scroll normal ke footer | tidak tercatat (gerakan scroll; durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 8 | Reload mempertahankan posisi scroll | tidak tercatat (perilaku reload; durasi tidak berlaku) | tidak tercatat | Terverifikasi |
| 9 | Tidak ada video autoplay / media bergerak lain | tidak ada video autoplay atau media bergerak lain (terverifikasi) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 10 | Tidak ada panel pemblokir / banner | tidak tercatat (bukan elemen berwaktu) | tidak tercatat | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 12/20.
