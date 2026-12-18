# SPESIFIKASI REPLIKA — Lumen Craft 51 (#807, Batch 162)

- **Situs asli:** https://lumencraft51.example
- **Sumber:** Lapa
- **Tanggal observasi:** 28 Nov 2026
- **Metode:** observasi visual live (browser) + inspeksi terminal (curl homepage + CSS, 28 Nov 2026)

## §1 RINGKASAN

Lumen Craft 51 adalah firma layanan untuk perusahaan crypto / digital assets / AI / payment / investment funds / gaming — dukungan legal, pajak, regulasi, dan operasional. Homepage lengkap; /blog live; /pricing, /about, /contact, /careers semuanya 404.

## §2 H1 PER HALAMAN

| Halaman | H1 |
|---|---|
| index | "Where Technology Meets Trust" (1) |
| pricing | "404" (1) |
| about | "404" (1) |
| blog | tanpa H1 (H2 "Blog") |
| contact | "404" (1) |
| careers | "404" (1) |

Total H1: 1/1/1/0/1/1.

## §3 STRUKTUR HALAMAN (HOMEPAGE)

1. **Header:** logo "Lumen Craft 51", nav "Services", "Testimonials", "Team", "Blog", tombol "Book a Call".
2. **Hero:** H1 "Where Technology Meets Trust" (kata "Trust" aksen gradien). Subcopy: Lumen Craft 51 adalah partner untuk legal, pajak, regulasi, dan dukungan operasional. Tombol: "Book a Call", "Explore Our Services". Panel gaya chat dengan anggota tim (nama tidak tercatat — tidak dibangun).
3. **H2 homepage (berurutan):** "Servicing your industry", "How we work", "Stay compliant with industry regulations", "Got any questions?", "Real people, real results.", "What clients say about Lumen Craft 51", "Meet the team", "Resource & insights".
4. **Industry cards (5):** "Crypto & Digital Assets", "Artificial Intelligence", "Payment Services", "Investment Funds", "Gaming & Esports" — masing-masing dengan tombol "Explore". Gambar kartu sempat unavailable lalu decoded (5 decoded, 0 unavailable).
5. **"How we work":** 4 langkah — "Book a Discovery Call", "Get Matched with the Right Expert", "We Handle the Heavy Lifting", "Ongoing Support" — plus chat mock-up di samping. Scrolling lengket di section ini.
6. **Compliance cards (5):** "Corporate & Legal Services", "Tax & Accounting", "Regulatory Licensing & Compliance", "Banking & Payments", "Grants & Business Development".
7. **Statistik (di bawah "Real people, real results."):** $1B+ Total Transaction Value; 70+ Clients Served in the past year; $3.5M+ Grants Programs Administered; 10+ Global Presence / Jurisdictions; $600M+ Client Portfolio Valuation; 10+ Ecosystem Presence; "Clients Backed by VCs with $10B+ AUM".
8. **Testimoni:** nama saja (6): Daniel Klein, Sarah Mitchell, James Carter, Emily Rodriguez, Michael Chen, David Thompson + panel catatan "quote text not verified". Logo klien (strip berulang): CryptoPay, BlockChain Ventures, FinTech Solutions, PayFlow, InvestHub, GameZone.
9. **Tim (8 nama, peran tidak tercatat — nama saja):** Nikita Khromov, Danil Cherepanov, Anastasia Sinyavina, Anastasiia Zhuk, Daniil Gorshkov, Artem Frolov, Daria Zhukova, Andrey Zobnin.
10. **Blog cards (homepage, 5 judul):** "Your 2026 EU AI Act Playbook: Risk Tiers, Deadlines & Fines", "The EU's New Rules for Non-EU Entities: What the December 2025 MiCA Update Means for Your Business", "Top 10 Fintech Jurisdictions: Where to Register Your Business in 2026", "Navigating Crypto Regulations: A 2026 Guide to Global Compliance", "Fintech's Growth Dilemma: How Regulatory Fragmentation Is Slowing Innovation".
11. **FAQ (5 pertanyaan; jawaban TIDAK dibuka — pertanyaan saja + panel catatan):** "What services does Lumen Craft 51 offer?", "Which jurisdictions does Lumen Craft 51 operate in?", "How do I get started?", "How much does it cost?", "What is the typical timeline for getting licensed?"
12. **Footer:** "Talk to us in less than 10 minutes", "Available from Monday-Friday, 7AM - 6PM CEST.", "You can also schedule a call", "Contact us on Telegram", "Where Technology Meets Trust", "Lumen Craft 51", "Services", "Connect", "© 2026 Lumen Craft 51. All rights reserved.", "Privacy Policy", "Terms of Service".
13. **Area kosong sementara:** setelah tombol End, area putih kosong besar sempat muncul di bawah kartu blog sebelum CTA penutup dan footer muncul pada scroll berikutnya — dicatat di laporan-beda.

## §4 SUB-PAGES

- **/pricing, /about, /contact, /careers — 404:** H1 "404", H2 "This page could not be found.", header saja (nav + "Book a Call").
- **/blog — live, tanpa H1:** H2 "Blog", pencarian "Search articles...", filter "All", "EU Regulation (Cybersecurity)", "EU Regulation (Crypto)", "Research & Structuring", "Offshore Regulation", "EU Regulation (AI)". 6 artikel: artikel pertama "Your 2026 EU AI Act Playbook: Risk Tiers, Deadlines & Fines" (Sep 26, 2026); 5 artikel berikutnya hanya tanggal tercatat (Sep 19, Sep 12, Sep 5, Aug 29, Aug 22, 2026) — judul tidak tercatat, dibangun sebagai entri bertanggal dengan panel catatan.

## §5 YANG TIDAK TERAMATI / TIDAK DIBANGUN

- Tanpa harga layanan (hanya statistik $).
- Tanpa cookie banner (0 "cookie" di HTML mentah).
- Tanpa video / iframe (0 di HTML mentah).
- Nama anggota tim di panel chat hero tidak tercatat.
- Judul kartu compliance tidak tercatat satu per satu.
- Jawaban FAQ tidak dibuka — tidak dibangun.
- Judul 5 artikel blog (kecuali yang pertama) tidak tercatat.

## §6 WARNA, FONT, LAYOUT (TERUKUR — INSPEKSI TERMINAL)

- Font: ivyPrestoDisplay, ivyPrestoHeadline (font-headline), sfProDisplay. H1: font-headline, text-[42px] mobile / lg:text-8xl (96px), leading 1.25, warna #131313, text-center. Container max-w-[1920px].
- Default transition: duration .15s, timing cubic-bezier(.4,0,.2,1).
- Easing tersering: ease (14×), ease-out (4×), ease-in-out (4×), cubic-bezier(.165,.84,.44,1) (3×).
- Breakpoints: 640 / 768 / 1024 / 1280 / 1536 px (40/48/64/80/96rem).
- Warna: #000, #fff, #131313, #0f5efe, #141414, #f4f4f4.
- Radius: 9999px (4×), 8px (2×), 10px, 4px.
- prefers-reduced-motion: 1 aturan.
- Homepage: 1,889,800 byte (Next.js); 1 file CSS, 72,012 karakter.
- 0 `<video>`, 0 iframe, 0 loader, 0 cookie di HTML mentah.
- H1 mentah = H1 browser.

## §7 GAMBAR / MEDIA

Semua gambar dibangun sebagai panel berlabel (bukan `<img>`). Gambar kartu industri sempat unavailable lalu decoded (5 decoded, 0 unavailable).

## §8 ANIMASI / GERAKAN

Lihat §8A. Scroll-left 90s (strip logo), rotate-steps 15s, gradient-pan 2s (aksen judul), fadeIn .2s, bounce 1s, pulse 2s — semua terukur di CSS.

### §8A

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Strip logo klien (scroll-left) | animation 90s linear infinite scroll-left ada di CSS | linear | terverifikasi |
| 2 | Rotate-steps | animation 15s linear infinite rotate-steps ada di CSS | linear | terverifikasi |
| 3 | Aksen gradien judul (gradient-pan) | animation 2s linear infinite alternate gradient-pan ada di CSS | linear | terverifikasi |
| 4 | FadeIn | animation .2s ease-in fadeIn ada di CSS | ease-in | terverifikasi |
| 5 | Bounce / pulse | --animate-bounce: bounce 1s infinite; --animate-pulse: pulse 2s cubic-bezier(.4,0,.6,1) infinite ada di CSS | cubic-bezier(.4,0,.6,1) | terverifikasi |
| 6 | Animasi dialog | keyframes dialog-content-in/out dan dialog-overlay-in/out ada di CSS; durasi pemakaian tidak tercatat | tidak tercatat | terverifikasi |
| 7 | Transisi default | --default-transition-duration:.15s ada di CSS | cubic-bezier(.4,0,.2,1) | terverifikasi |
| 8 | Kelas durasi Tailwind | duration-200/300/500/700 ada di CSS | tidak tercatat | terverifikasi |
| 9 | Scroll lengket "How we work" | scroll lengket di section (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | Gambar kartu industri | 5 gambar sempat unavailable lalu 5 decoded, 0 unavailable (terverifikasi observasi) | tidak tercatat | terverifikasi |

§8A: 10 baris — 9V / 1B / 0X. Filled: 15/20.

## §9 NAVIGASI

Header: Services, Testimonials, Team, Blog, Book a Call. Footer: Lumen Craft 51, Services, Connect, Privacy Policy, Terms of Service.

## §10 FORM

Tidak ada form teramati di homepage. Blog: pencarian "Search articles..." + filter.

## §11 COOKIE

Tidak ada cookie banner. 0 "cookie" di HTML mentah.

## §12 CATATAN & KONFLIK

- **Testimoni:** hanya nama (6) yang dibangun; teks kutipan tidak pernah ditulis ulang (panel "quote text not verified").
- **Mata uang:** angka $ adalah statistik (bukan harga layanan) dan ditulis apa adanya; tidak ada harga layanan. Token "USD" tidak muncul di situs ini.
- **"$4B" di bio PayPal** bukan harga — tidak dibangun sebagai harga.
- **Inspeksi terminal:** homepage + 1 file CSS berhasil diunduh (28 Nov 2026), tidak ada yang diblokir.
- **H1 counts:** 1/1/1/0/1/1. **§8A:** 9V/1B/0X, filled 15/20.
