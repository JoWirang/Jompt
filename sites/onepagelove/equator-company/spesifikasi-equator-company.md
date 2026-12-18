# Spesifikasi — The Kestrel Works 95 (batch 212, #1057)

Situs: https://kestrelworks95.example — landing konsultan ESG (OnePageLove).
Sumber: laporan inspeksi visual batch 212 (`inspeksi-visual-batch212-2026-11-29.md`, bagian #1057).

## §1 Ringkasan
Situs single-page konsultan ESG: hero peach/oranye dengan logo hourglass, H1 "Enabling the Infrastructure of Change", seksi Our Story, lima panel "What we stand for" (counter 1/5–5/5), sembilan kapabilitas, galeri Our Work, tim, CTA, footer dengan email dan alamat Lisboa. Konten hidup di anchor homepage (#our-story, #what-we-stand-for, #capabilities, #our-work, #team). Kelima sub-halaman adalah halaman 404 Nuxt polos yang sama. Tanpa produk/harga/testimoni.

## §2 Struktur halaman
- `index.html` — homepage lengkap (single-page, anchor sections).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 Nuxt polos yang sama: H1 "404", H2 "Page not found: /<path>", tautan "Go back home", TANPA header/nav/footer situs.
- Judul tab: homepage "The Kestrel Works 95"; sub-halaman "404 - Page not found: /<path> | Nuxt" — SEEN.

## §3 Homepage — top dan hero
- Hero peach/oranye full-screen: logo hourglass besar di tengah (panel, bukan gambar), "The Kestrel Works 95" di tengah-kiri, "Scroll to explore" di tengah bawah — SEEN.
- Navigasi atas SEEN: "Our Story", "What we stand for", "Capabilities", "Our Work", "Team", plus ikon mail dan LinkedIn.
- Setelah scroll pertama, hero berganti ke H1 dan grafik peta dunia bertitik putih di kanan bawah (panel berlabel).
- Setelah reload, halaman kembali ke hero oranye di atas (posisi scroll reset); di screenshot pasca-reload hourglass tidak terlihat, tampaknya di tengah animasi.
- Video: 2 `<video>` autoplay muted loop tercatat di HTML mentah (0 di listing browser) — dibangun sebagai panel catatan berlabel, bukan elemen video.

## §4 Homepage — bawah hero dan footer
- H1 "Enabling the Infrastructure of Change" — SEEN (mentah: "Enabling the<br>Infrastructure<br>of Change").
- Our Story — copy SEEN: "Born from the merger of four companies with different skill sets, but the same shared values, expertise and decades of experience:"; "What emerged isn't just bigger. It is different."; "It is designed to provide a structured full-service ESG offer."; "It is a unique partner for governments, organisations and communities."
- H2 "Sustainability, made to endure" — SEEN (judul seksi Our Story).
- "What we stand for" — lima panel H2 SEEN dengan counter 1/5–5/5: "Local legitimacy, global reach", "Vision grounded in reality", "We blend curiosity with courage", "Making a difference and making it last", "Your partner for a sustainable future". Isi tiap panel diringkas dari laporan (bukan kutipan).
- H2 "We embed sustainability…" — copy SEEN: "We embed sustainability in the foundations of economies and communities - rooted in systems, strategies, and infrastructure that endure."; "From energy, water and wastewater infrastructure to multiyear sustainability strategies."
- Capabilities — sembilan H3 SEEN: "Sustainability Strategy", "Energy Carbon & Biodiversity", "Impact & Risks", "Water & Sanitation", "Crisis & Communications Management", "Capacity Building", "ESG Financing, Governance & Compliance", "Strategic Advisory Services", "Research & Analytics". Deskripsi tiap kartu listing-only — tidak dibangun.
- Our Work — galeri H3 SEEN: "Forests, Carbon, and Natural Capital", "Energy and Energy Efficiency"; "Consumer Goods and Social Impact" hanya sebagian terlihat ("Con…" di tepi layar), judul lengkap listing-only — dibangun sebagai teks biasa + panel catatan. Enam judul galeri sisanya listing-only — dibangun sebagai teks biasa + panel catatan: "Water and Sanitation", "Human Rights and Social Justice", "Transport and Cities", "Healthcare and Health Infrastructure", "Education and Science", "Industry and Manufacturing".
- H2 "Proven, Trusted and Respected." — SEEN; "Trusted by some of the world's leading institutions." — SEEN.
- H2 "Discover the stories behind the transformation" — SEEN (baris terlihat terpotong "Discover the stories behind…" — dibangun lengkap + dicatat di §12).
- Team — H2 "Over 45 years experience delivering impact" — SEEN; ringkasan: lebih dari 45 tahun pengalaman gabungan, tim dari banyak kebangsaan, disiplin dan sektor. Nama tim SEEN: Ana Gonçalves, Tiago Oliveira, João Guimarães, Carolina (nama belakang terpotong di screenshot — tidak dikarang).
- CTA — H2 "Let's Build the Infrastructure of Change Together" — SEEN; "Sign up for updates"; "Follow us on LinkedIn" — SEEN.
- Footer SEEN: "Interdisciplinary sustainability consultancy with 45 years of experience. Designed to provide a structured full-service ESG offer for your organisation and community."; email "hello@kestrelworks95.example" — SEEN; alamat "Rua Laura Alves 12, 1050-138 Lisboa, Portugal" — SEEN; "Proud member of" APPC, BCSD Portugal, GRACE, Impact Europe, Parceria Portuguesa para a Água, United Nations Global Compact, adene, APESB; tautan "Terms of Use", "Privacy Policy", "Credits". Tanpa telepon (tidak SEEN dan tidak ada di listing).

## §5 Sub-halaman
- Kelimanya halaman 404 Nuxt polos (SEEN): H1 "404", H2 "Page not found: /pricing" (dan pola yang sama untuk /about, /blog, /contact, /careers), tautan "Go back home". Tanpa header, navigasi, atau footer situs.

## §6 Media dan animasi — ringkasan
- Video: 0 di listing homepage; 0 SEEN; 2 di HTML mentah (autoplay muted loop playsinline).
- Iframe: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Gambar: 0 unavailable di semua tampilan; gambar ter-decode naik sampai 13 di tampilan galeri — tidak dibangun (0 elemen img di build); 49 `<img>` di HTML mentah.
- Animasi teramati di browser: animasi intro/hero oranye dengan logo hourglass; grafik peta dunia bertitik; teks pernyataan besar fade/slide masuk saat scroll; counter panel "What we stand for" maju 1/5 ke 5/5; nama tim fade-in dengan potret muncul di samping nama yang disorot (Ana Gonçalves, lalu João Guimarães, terlihat dengan foto). Tidak ada durasi yang diukur dari browser.
- Celah kosong krem/putih besar berulang antar seksi saat scroll dan antara CTA penutup dan footer — dibaca sebagai spasi animasi scroll, bukan kegagalan load.

## §7 Warna dan tipografi (terukur dari terminal)
- Font: National, Arial, Helvetica, sans-serif.
- H1: class `.textHeadline1` (font-size var(--font-size-headline1), nilai var tidak dinyatakan di CSS inline).
- Warna: peach #ff9d69 / #feb891 (hero), krem #fcf8f0 (latar), cokelat gelap #3e2002 (teks), hijau muda #c8fdab / #c1f2a3.
- Transisi tersering di CSS inline: 0,12s ease-in-out (menu/hamburger), opacity 0,24s / 0,25s ease-in-out; easing tersering ease-in-out (44×).
- Breakpoint: width<=768px (39×), <=1024px (7×), <=1180px (4×), <=520px (4×).
- Tidak ada file CSS eksternal utama — hanya CSS error Nuxt (error-404 2.701 byte + error-500 1.951 byte) dan 22 blok inline `<style>` (43.984 karakter).

## §8 Animasi — ringkasan
Intro hero hourglass (durasi tidak terukur), teks pernyataan fade/slide 0,24s ease-in-out, counter panel scroll-driven 1/5–5/5, nama tim fade-in 0,24s, transisi menu 0,12s, marquee carousel (vc-marquee, durasi var tidak dinyatakan, easing linear), fade generik 0,25s. Celah kosong antar seksi adalah spasi animasi scroll tanpa durasi.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi intro hero (logo hourglass, durasi tidak terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 2 | Teks pernyataan fade/slide saat scroll (opacity 0.24s ease-in-out) | 0,24 detik | ease-in-out | Terverifikasi |
| 3 | Counter panel "What we stand for" 1/5→5/5 (scroll-driven) | scroll-driven | tidak tercatat | Terverifikasi |
| 4 | Nama tim fade-in (opacity 0.24s ease-in-out) | 0,24 detik | ease-in-out | Terverifikasi |
| 5 | Grafik peta dunia bertitik (tanpa durasi terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 6 | Transisi menu/hamburger (0.12s ease-in-out) | 0,12 detik | ease-in-out | Terverifikasi |
| 7 | Marquee carousel (vc-marquee, durasi var tidak dinyatakan) | tidak tercatat | linear | Terverifikasi |
| 8 | Fade generik (opacity 0.25s ease-in-out) | 0,25 detik | ease-in-out | Terverifikasi |
| 9 | Celah kosong antar seksi (spasi animasi scroll, tanpa durasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | 2 <video> di HTML mentah (autoplay muted loop) | 2 <video> di HTML mentah | 2 <video> di HTML mentah | Terverifikasi |

§8A counts: V=7, B=3, X=0. Filled: 12/20.

## §9 Media
- Video: 0 di listing homepage; 0 SEEN; 2 di HTML mentah (autoplay muted loop playsinline).
- Iframe: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Gambar: 49 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build).

## §10 Responsif
Breakpoint CSS: width<=768px / <=1024px / <=1180px / <=520px. Replica memakai 1024px untuk grid 3→2 kolom dan 768px untuk 1 kolom + sembunyikan nav.

## §11 Catatan teknis
- Terminal OK: homepage 146.991 byte; tidak ada file CSS eksternal utama (hanya error-404 2.701 byte + error-500 1.951 byte); 22 blok inline `<style>` total 43.984 karakter.
- Raw: 2 `<video>` (autoplay muted loop playsinline); 0 `<iframe>`; 49 `<img>`; 0 literal "USD". H1 mentah sama dengan listing browser.
- Keyframes mentah: vc-marquee saja (carousel lib, `animation:vc-marquee var(--vc-marquee-duration) linear infinite` — nilai var tidak dinyatakan di CSS).
- Font: National, Arial, Helvetica, sans-serif.

## §12 Perbedaan dan yang menunggu Moy
- Raw 2 `<video>` autoplay muted loop vs 0 di listing browser — dibangun sebagai panel catatan berlabel, bukan elemen video; menunggu Moy.
- H2 "Discover the stories behind the transformation" terlihat terpotong di screenshot ("Discover the stories behind…") — dibangun lengkap dari listing.
- "Consumer Goods and Social Impact" hanya sebagian terlihat ("Con…") — judul lengkap listing-only, dibangun sebagai teks biasa.
- Nama tim "Carolina" — nama belakang terpotong di screenshot, tidak dikarang.
- Celah kosong besar antar seksi — spasi animasi scroll, bukan kegagalan load terkonfirmasi.
- Hourglass tidak terlihat di screenshot pasca-reload (tampaknya di tengah animasi) — tidak ada kesimpulan yang ditarik.
