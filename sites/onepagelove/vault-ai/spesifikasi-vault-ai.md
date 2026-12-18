# Spesifikasi — Clearway 305 (batch 208, #1036)

Situs: https://clearway305.example — SaaS pelaporan keuangan AI untuk usaha kecil dan menengah.
Sumber: laporan inspeksi visual batch 208 (`inspeksi-visual-batch208-2026-11-28.md`, bagian #1036).

## §1 Ringkasan
Homepage gelap: nav (Pricing, Book a demo, Log in, Start free), H1 "Tired of managing finance in Excel?", mock-up dashboard produk, seksi fitur (6 kartu H3), platform (4 H3), keamanan (3 H3), 3 langkah mulai, CTA, footer (email hello@clearway305.example, tanpa alamat/telepon). /pricing halaman nyata (4 paket). /about, /blog, /contact, /careers adalah 404 yang sama (tanpa H1, halaman hitam kosong). Notifikasi Intercom muncul saat scroll. Tanpa testimoni.

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `pricing.html` — halaman nyata: H1 "Start free. Upgrade when you're ready.", "No credit card required.", "14-day free trial", "Most popular", toggle Monthly / Yearly "Save 17%", paket Free $0, Basic $23/user/month, Pro $55/user/month, Enterprise Custom. Judul tab "Pricing | Clearway 305".
- `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama: TANPA H1, "404", "This page could not be found.", "Back to home", halaman hitam kosong tanpa header/footer. Judul tab "Page not found | Clearway 305".
- Judul tab homepage: "Clearway 305 | Financial Reporting for Small and Medium Businesses".
- Tidak ada panel pemblokir (modal, pop-up, cookie banner, sign-in wall) di halaman mana pun; notifikasi Intercom muncul saat scroll tapi tidak memblokir.

## §3 Homepage — top dan hero
- Latar gelap; logo "Clearway 305"; nav "Pricing", "Book a demo", "Log in", "Start free".
- Label: "Your new finance HQ."
- H1: "Tired of managing finance in Excel?"
- Ringkasan hero (diringkas): pelaporan keuangan bertenaga AI untuk usaha kecil dan menengah, pengganti spreadsheet, sambung rekening bank, laporan instan hasil AI.
- Tombol: "Book a demo", "Start free"; "Free 14-day trial", "No credit card required."
- Mock-up dashboard: "Cash flow", "Cash in", "Cash out", "Profit", "Cashflow", daftar "Transactions" termasuk "Stripe" dan "AWS", "Income", "Acme Group €82,400.00".

## §4 Homepage — fitur, platform, keamanan, langkah
- H2 "A complete financial toolkit for managing your business." — H3: "Custom dimensions", "Bank account integration", "Custom reports", "Roles & permissions", "Companies & subsidiaries", "Payment calendar". Ringkasan: dimensi laporan kustom, integrasi bank, pembuatan laporan, izin, multi-perusahaan, jadwal pembayaran.
- H2 "One platform, built for how your business actually works." — H3: "Connect your bank accounts", "Track cashflow in real time", "Generate reports in seconds", "Consolidate multiple entities".
- H2 "Built on secure, trusted foundations." — H3: "All your financial data, fully protected", "Secure, encrypted, reliable", "Role-Based Access".
- H2 "Get started in minutes, not days." — langkah H3: "Connect your bank accounts", "Invite your team", "Start exploring".

## §5 Homepage — CTA dan footer
- H2 "Get started with Clearway 305 today." + H2 "Get in touch" + H2 "Built by founders, for founders."
- Footer: H3 "Contact us" (email hello@clearway305.example), H3 "Company", H3 "Resources", H3 "Legal". Tautan: "Pricing", "Book a demo", "Blog", "Changelog", "About", "Contact", "LinkedIn", "X", "Careers", "Privacy Policy", "Terms of Service", "DPA". "© 2025 Clearway 305".
- Tidak ada alamat atau nomor telepon di footer.
- Intercom: tombol launcher bundar gelap kanan bawah + notifikasi "Hi! I'm Alex, founder of Clearway 305. How do you track your finances today?" (teks penuh listing-only; screenshot terpotong), "Alex • Just now", badge "1".

## §6 Sub-halaman
- /pricing — lihat §2. Daftar fitur per paket tidak tercatat di laporan (hanya bagian atas halaman yang dibaca).
- /about, /blog, /contact, /careers — 404 (lihat §2).

## §7 Warna dan tipografi (terukur dari terminal)
- Latar gelap #080710; kartu #10101e; teks #f4f4f6; aksen ungu.
- Font: "Outfit" (body) + "Clash Display" / "Geologica" / "Unbounded" (display, fallback).
- Radius tersering: 17px (mock-plate), 12px (kartu); pill 100px untuk tombol.
- Breakpoint terukur: 768px, 1024px, 80rem (1280px), 1440px.

## §8 Animasi — ringkasan
Visual berbasis canvas di seksi fitur; beberapa area canvas tampak gelap/kosong saat capture. Notifikasi Intercom muncul saat scroll. Tidak ada video. Keyframes mock-* terdefinisi di CSS tapi tidak dipakai oleh deklarasi animation mana pun.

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

## §9 Media
- Video: 0 di listing homepage; 0 SEEN.
- Iframe: 2 di listing, keduanya Intercom ("Intercom notifications iframe" dan "Open Intercom Messenger") — dibangun sebagai panel berlabel, bukan iframe.
- Gambar: 1 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build).

## §10 Responsif
Grid kartu 1 kolom HP / 2 kolom 768px / 3 kolom 1024px. Breakpoint terukur: 768px, 1024px, 80rem, 1440px.

## §11 Catatan teknis
- Terminal OK: homepage 201.311 byte; 2 file CSS (151.465 + 2.103 byte, total 153.570 karakter).
- Raw: H1 "Financial data shaped around your business" (BERBEDA dari browser — build mengikuti browser); 0 `<video>`; 1 `<img>`; 0 `<iframe>`; 0 literal "USD".

## §12 Perbedaan dan yang menunggu Moy
- Raw vs browser: H1 mentah "Financial data shaped around your business" vs H1 browser "Tired of managing finance in Excel?" — build mengikuti browser.
- Raw 0 `<video>` sama dengan listing; 1 `<img>` mentah tidak dibangun; 2 iframe Intercom di listing (0 di HTML mentah) dibangun sebagai panel berlabel.
- Notifikasi Intercom: teks penuh listing-only (screenshot terpotong) — dicatat di panel catatan build.
- Daftar fitur per paket /pricing tidak tercatat (hanya bagian atas yang dibaca).
- Keyframes mock-* (mock-rise, mock-fade-in, mock-press, dst.) terdefinisi di CSS tapi tidak dipakai deklarasi animation — tidak ada durasi terukur.
