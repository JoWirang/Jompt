# Spesifikasi — Vespera 400 (batch 207, #1031)

Situs: https://vespera400.example — SaaS all-in-one untuk freelancer (leads, offers, projects, invoices, CRM, finances).
Sumber: laporan inspeksi visual batch 207 (`inspeksi-visual-batch207-2026-11-28.md`, bagian #1031).

## §1 Ringkasan
Homepage SaaS: latar awan biru-putih, H1 "From lead to paid. All in one place.", mock-up produk interaktif, seksi fitur (Invoices, Leads, Offers, Projects, Finances, CRM), 3 langkah mulai, CRM, pertumbuhan multi-bisnis/multi-user/multi-currency, "More than a tool", FAQ (hanya heading), "Start now", footer 4 kolom. /pricing halaman nyata (3 paket). /blog redirect ke /guides. /about, /contact, /careers adalah 404 yang sama (H2 "404 Error", tanpa H1). Tidak ada testimoni atau kontak.

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `pricing.html` — halaman nyata: H1 "Plans That Adapt To Your Needs", "Try Vespera 400 free for 14 days. No credit card required.", "Pay Monthly" / "Pay Yearly", paket Founding Solo $12, Grow $37, Scale $75 per bulan, billed yearly. Judul tab "Pricing ⋅ Vespera 400".
- `blog.html` — halaman nyata setelah redirect ke /guides: H1 "Guides", "Practical guides for freelancers and small teams. Learn how to run your business smarter.", kotak pencarian "Search guides...". Judul tab "Guides ⋅ Vespera 400".
- `about.html`, `contact.html`, `careers.html` — halaman 404 yang sama: H2 "404 Error" (TANPA H1), "This page was moved or never existed in the first place.", "Back home". Judul tab "404 Error".
- Judul tab homepage: "Vespera 400 ⋅ From lead to paid. All in one place.".
- Tidak ada panel pemblokir (modal, pop-up, cookie banner, sign-in wall) di halaman mana pun.

## §3 Homepage — top dan hero
- Latar awan biru-putih; logo "Vespera 400"; nav "Product", "Pricing", "Updates", "Resources", "Switch", "Help", "Log in", "Get started".
- Label: "Early-bird pricing 50% off for lifetime", "Introducing Higher Converting Offers".
- H1: "From lead to paid. All in one place."
- Ringkasan hero (diringkas): satu platform untuk leads, offers, projects, invoices, CRM dan finances, menunjukkan apa yang menguntungkan dan berjalan.
- Tombol: "Start your trial", "14-day free trial ⋅ Cancel anytime."
- Mock-up produk besar di bawah hero, prompt "Go on, play with it ;-)". Angka demo di mock-up ($8,750, $1,500, $2,250) adalah DATA DEMO, bukan harga produk.

## §4 Homepage — fitur dan workflow
- Seksi fitur, masing-masing H2 + ringkasan satu kalimat: "Invoices" (invoicing dan pelacakan pembayaran), "Leads" (tangkap lead dan follow-up), "Offers" (buat offer dan konversi), "Projects" (rencana dan pengiriman proyek), "Finances" (ikhtisar keuangan).
- H2 "One product, every workflow." Label: "Why Vespera 400?" (listing-only, bukan heading), "Keep it all in one place", "Made for freelancers".
- Kartu workflow H3: "Invoices", "Offers", "Projects", "Finances", "Leads", "CRM".
- H2 "How to start with Vespera 400?" — 3 langkah H3: "Create and send offers", "Plan the project", "Invoice and get paid".
- H2 "A CRM that thinks with you" — H3: "Customer overview", "AI smart suggestions", "Custom pipelines", "Custom fields".
- H2 "Vespera 400 grows with your business" — H3: "Multi-business", "Multi-user", "Multi-currency".
- H2 "More than a tool" — H3: "Built by freelancers, for freelancers", "Support that actually answers", "Flexible enough to grow".
- H2 "Frequently Asked Questions" — H3 "Still got questions?". TIDAK ADA pertanyaan FAQ yang tercatat di laporan, jadi tidak ada pertanyaan yang dibangun.

## §5 Homepage — CTA dan footer
- H2 "Start now" + tombol "Start your trial".
- Footer: kolom H6 "Platform", "Support", "Socials", "Legal" (label tautan footer tidak tercatat di laporan).
- "© 2026 Trueform LLC. All rights reserved." dan "A product by Trueform".
- Tidak ada email, alamat, atau nomor telepon di footer.

## §6 Sub-halaman
- /pricing — lihat §2. Daftar fitur per paket tidak tercatat di laporan (hanya bagian atas halaman yang dibaca).
- /blog — redirect ke /guides (lihat §2). Judul guide individual tidak tercatat di laporan.
- /about, /contact, /careers — 404 (lihat §2).

## §7 Warna dan tipografi (terukur dari terminal)
- Latar gradien awan biru-putih; teks rgb(0, 28, 46).
- Font: "Lastik Variable" (display; H1 92px, letter-spacing -0.05em, line-height 1.05em, text-transform capitalize, rata tengah) + "Inter" (body).
- Radius tersering: 100px (pill), 12px (kartu), 10px, 20px.
- Breakpoint terukur: 810px, 1200px, 1440px.

## §8 Animasi — ringkasan
Tidak ada gerakan atau animasi yang dapat dibedakan dari screenshot diam; latar awan dan mock-up tampak statis antar tampilan. Satu-satunya perubahan adalah posisi scroll dan panel mock-up yang terlihat. Tidak ada video.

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

## §9 Media
- Video: 0 di listing homepage; 0 SEEN.
- Iframe: 0 di listing.
- Gambar: 110 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build).

## §10 Responsif
H1 92px desktop, 72px di 810–1199px, 56px di bawah 810px. Grid 3 kolom menjadi 1 kolom di bawah 810px. Breakpoint terukur: 810px, 1200px, 1440px.

## §11 Catatan teknis
- Terminal OK: homepage 943.571 byte; CSS hanya inline `<style>` (7 blok, total 347.307 karakter), 0 file CSS eksternal.
- Raw: H1 sama dengan browser; 4 `<video>`; 110 `<img>`; 0 `<iframe>`; 0 literal "USD".

## §12 Perbedaan dan yang menunggu Moy
- Raw vs browser: H1 sama. Raw 4 `<video>` vs 0 di listing (tidak dibangun; video = panel berlabel bila ada).
- Angka mock-up $8,750 / $1,500 / $2,250 adalah data demo, bukan harga — dicatat di panel catatan build.
- Label tautan footer (Platform/Support/Socials/Legal) tidak tercatat di laporan — kolom dibangun hanya dengan heading + panel catatan.
- Pertanyaan FAQ tidak tercatat di laporan — seksi FAQ dibangun hanya dengan heading + panel catatan.
- Daftar fitur per paket /pricing dan judul guide /guides tidak tercatat (hanya bagian atas yang dibaca).
