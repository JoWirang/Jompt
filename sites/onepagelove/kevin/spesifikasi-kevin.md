# Spesifikasi — Ridgeline 877 (batch 205, #1022)

Situs: https://ridgeline877.example — mockup tool kreatif untuk desainer ("The Mockup tool, that doesn't exist yet.").
Sumber: laporan inspeksi visual batch 205 (`inspeksi-visual-batch205-2026-11-28.md`, bagian #1022).

## §1 Ringkasan
Homepage berlatar abu-abu pucat dengan kata "Ridgeline 877" sangat besar berwarna hitam, subheading "The Mockup tool, that doesn't exist yet." dan bar lime fixed di bawah bertuliskan "Acquired by Primary". Empat paket harga one-time ($129 / $249 / $349 / $1,899). Enam testimoni (nama saja). Semua sub-halaman (pricing, about, blog, contact, careers) adalah halaman 404 yang sama ("Page not found"). Tidak ada kontak di footer.

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama, H1 "Page not found", teks "We couldn't find the page you're looking for.", tombol kuning "Go to Home", latar abu-abu pucat.
- Header: logo "Ridgeline 877", nav (dari listing): Pricing, About, Blog, Contact, Careers, Sign in, Get started.
- Footer: "Made with ♥ by Fingers Crossed", link Company / Terms / Privacy / Connect / Instagram / Twitter/X / Threads, CTA "Get started today." + "Try Ridgeline 877 for free". Tidak ada email, alamat, atau telepon.

## §3 Homepage — hero
- H1: "Ridgeline 877".
- Sub: "The Mockup tool, that doesn't exist yet."
- Teks kecil: "Made with ♥ by Fingers Crossed".
- Tombol: "Watch the Film", "Get started".
- Panel gambar hero berlabel (gambar tidak dibangun).
- Bar pengumuman fixed di bawah: "Acquired by Primary" + "Learn more" (bukan cookie banner).

## §4 Homepage — seksi
- H2 "No template, no template." — Ridgeline 877 bukan pustaka template; dirancang oleh desainer.
- H2 "A tool designed for the designers." — label seksi (teks, bukan heading): "Design is in the details", "Made for professionals", "A canvas for creativity", "Designed by designers", "Every detail counts", "Designed in Figma", "Real-time previews", "Smart automation", "Brand consistency", "Pixel-perfect results", "Creative freedom", "Time-saving workflows".
- H2 "Your design, our expertise."
- H2 "From mood to magic." — tab showcase (teks): Showcase, Website, Posters, Flyers, Business cards, Packaging, Social media, Presentations, Billboards, Brochures.
- H2 "Quality of Ridgeline 877." — kartu sempat tampil sebagai area abu-abu/putih kosong, gambar muncul belakangan saat scroll (lazy loading).

## §5 Homepage — harga dan testimoni
- H2 "Our pricing." Empat paket one-time:
  - Personal — $129 — "For your personal use" — "Buy now" (one-time, no recurring fees).
  - Commercial — $249 — "For your business" — "Buy now".
  - Extended — $349 — "For your studio or agency" — "Buy now".
  - Lifetime — $1,899 — "For your company" — "Buy now".
- H2 "What our users think." — enam kartu testimoni, nama saja: Sofie, Jeroen, Max, Jorrit, Yuna, Wouter. Teks kutipan tidak diverifikasi dan tidak dibangun.
- H3 "Ridgeline 877's tips" + tombol "Read more", "Show more", "Show less".
- H2 "Get started today." + tombol "Try Ridgeline 877 for free".

## §6 Sub-halaman (semua 404)
- H1: "Page not found".
- Teks: "We couldn't find the page you're looking for."
- Tombol kuning: "Go to Home".
- Judul tab kosong di tampilan browser saat observasi.

## §7 Warna dan tipografi (terukur dari terminal)
- Latar abu-abu pucat; teks hitam; bar pengumuman lime; tombol 404 kuning.
- Font: Inter, system-ui, -apple-system, "Segoe UI", sans-serif (token `--token-font-family-inter`).
- Token transisi: base 0.15s ease, normal 0.2s ease, fast 0.12s ease, slow 0.3s ease.
- Easing onboarding/menu: cubic-bezier(0.22, 1, 0.36, 1).
- prefers-reduced-motion: 33 aturan di CSS.

## §8 Animasi — ringkasan
Animasi entrance hero dan nav (0,58 detik), mask hero (0,62 detik), showcase fill (6,2 detik), marquee showcase (40 detik), bar pengumuman masuk (0,6 detik), spinner loader notifikasi (0,72 detik), skeleton loading (1,5 detik), fade modal (0,15–0,3 detik). Gambar yang muncul saat scroll adalah lazy loading, bukan animasi terukur.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Hero entrance (landing-page-entrance-hero) | 0,58 detik | cubic-bezier(0.22, 1, 0.36, 1) | Terverifikasi |
| 2 | Hero image mask reveal | 0,62 detik | cubic-bezier(0.22, 1, 0.36, 1) | Terverifikasi |
| 3 | Showcase fill (landing-page-showcase-fill) | 6,2 detik | linear | Terverifikasi |
| 4 | Showcase marquee (boardsShowcaseMarquee) | 40 detik (var default) | linear infinite | Terverifikasi |
| 5 | Announcement bar enter ("Acquired by Primary") | 0,6 detik | cubic-bezier(0.22, 1, 0.36, 1) | Terverifikasi |
| 6 | Notify loader spin | 0,72 detik | linear infinite | Terverifikasi |
| 7 | Skeleton loading | 1,5 detik | ease infinite | Terverifikasi |
| 8 | Transisi default (tombol/link) | 0,15 detik (base); 0,2 detik (normal) | ease | Terverifikasi |
| 9 | Modal fade-in | 0,15 detik; 0,3 detik | ease-out; ease | Terverifikasi |
| 10 | Lazy image loading (kartu Quality/kapabilitas) | tidak tercatat (loading behaviour, bukan animasi; durasi tidak diukur) | tidak tercatat | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 18/20.

## §9 Media
- Video: 0 di listing homepage (tombol "Watch the Film" ada, tetapi tidak ada elemen video yang terdaftar; tidak ada video yang diputar).
- Iframe: 0 di listing.
- Gambar: tidak dibangun (0 elemen img di build).

## §10 Responsif
Grid paket 4 kolom menjadi 2 lalu 1 kolom; grid testimoni 3 kolom menjadi 2 lalu 1 kolom; H2 mengecil di bawah 640px. Nilai breakpoint terukur dari build mengikuti pola umum (900px / 640px); nilai breakpoint persis dari CSS tidak dicatat terpisah.

## §11 Catatan teknis
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Marker `b205-base` tepat 1× di style.css.
- node --check lolos untuk script.js.
- Tidak ada token USD standalone di build.
- Kalimat no-preview tepat 1× di laporan-beda.

## §12 Perbedaan dan hal yang menunggu Moy
- **Raw HTML (terminal):** H1 raw "Professional grade mockup tool for the AI era" vs H1 browser "Ridgeline 877" — build mengikuti browser. 1 `<video>` raw (`/kevin-1.mp4`, hero, muted loop) vs 0 di listing — video tidak dibangun. 27 `<img>` raw — tidak dibangun. Literal "USD" 3× di JSON-LD (harga lisensi).
- **Harga raw vs browser:** JSON-LD raw mencatat tiga lisensi — Freelancer $129, Studio $229, Commercial $329 — sedangkan browser menampilkan empat paket Personal $129 / Commercial $249 / Extended $349 / Lifetime $1,899. Build mengikuti browser; perbedaan menunggu Moy.
- Bar "Acquired by Primary" dibangun sebagai bar pengumuman fixed bawah, bukan cookie banner.
- Nav header dari listing saja (tidak terbaca jelas di screenshot).
- §8A counts: V=10, B=0, X=0. Filled: 18/20.
