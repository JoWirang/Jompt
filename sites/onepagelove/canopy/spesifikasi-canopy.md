# Spesifikasi — Northbound 31 (#1007, batch 202)

## §1 Identitas
- Nama: Northbound 31
- URL: northbound31.example
- Sumber: OnePageLove
- Nomor: #1007
- Batch: 202
- Tanggal observasi visual: 29 Nov 2026
- Tanggal inspeksi terminal: 29 Nov 2026

## §2 Ringkasan
Northbound 31 adalah layanan AI content strategy + SEO untuk SiteCanvas: merencanakan, menulis, menilai, dan menata posting blog SEO agar ditemukan search engines dan jawaban AI. Halaman utama berlatar gradien hijau mint pucat dengan banner "BLACK FRIDAY" di atas. Empat dari lima sub-halaman (/pricing, /about, /blog, /careers) adalah 404 dengan template yang sama; hanya /contact halaman live. Tanpa testimoni, tanpa cookie banner, tanpa video/iframe.

## §3 Struktur halaman
- index.html — hero + new search + cara kerja + writing + proof + why Northbound 31 + pricing + FAQ + CTA akhir + footer.
- pricing.html — 404 ("Page not found.") + seksi "START TODAY" / "Automate your influence.".
- about.html — 404 yang sama + panel catatan.
- blog.html — 404 yang sama + panel catatan.
- contact.html — H1 "Get in touch." + form (Name/Email/Topic/Message).
- careers.html — 404 yang sama + panel catatan.

## §4 Warna & tipografi
- Latar: gradien hijau mint pucat (#eef8f0 → #f4faf3 → putih).
- Teks: #14201a; teks redup #4d5a52.
- Aksen hijau: #1d7a4c (tombol), #14603c (hover); garis #d8e6dc.
- Font (terukur di CSS mentah): "Book Serif" (serif, heading), "Grotesk Sans" (sans), Code Mono.
- H1 54px, H2 36px, H3 24px (ukuran di build).
- Border-radius tersering di CSS: 6px (14×); font-size tersering: .875em (12×).

## §5 Komponen
- Banner atas: "BLACK FRIDAY" + "30% off your first year of Northbound 31, through December 1." + "See plans →".
- Nav: logo titik hijau "Northbound 31" + "Pricing"/"FAQ"/"EN"/"Sign in" + tombol hijau "Start free".
- Kartu contoh posting putih: "Why your photography website is invisible on search engines" + pill topik "Plumber"/"Photographer" + pill sumber "Search AI Overview"/"ChatAssist".
- 3 langkah "How it works"; 2 kartu writing (grading + styling); seksi proof; seksi perbandingan "Why Northbound 31".
- 3 plan: Solo/Studio/Agency + toggle Monthly/Annual + "30% OFF".
- Form kontak dengan label Name/Email/Topic ("General question")/Message ("What's on your mind?") + "Send message".
- Footer: "© 2026 Northbound 31" + "Articles"/"Contact"/"Terms"/"Privacy"/"Refunds"/"Back to top".

## §6 Konten & copy
- H1: "Your SiteCanvas blog, writing itself."
- H2 (urutan halaman): "Why your photography website is invisible on search engines", "The new search is here. Are you in it?", "Here's how Northbound 31 works.", "Great writing is only half the job.", "Proof, not promises.", "Why Northbound 31, not just another AI writer?", "Pricing that grows with you.", "Frequently asked questions.", "Automate your influence."
- H3: "Tell Northbound 31 about your business", "Northbound 31 plans your content", "Northbound 31 writes your content", "Northbound 31 grades every post, like search engines would", "Northbound 31 styles every post to your brand", "The proof in one post.", "Solo", "Studio", "Agency".
- Harga plan: Solo "$19" coret "$29" "/mo" — "2 posts / month"; Studio "$59" coret "$89" "/mo" — "8 posts / month" — "MOST POPULAR"; Agency "$139" coret "$199" "/mo" — "25 posts / month"; semua "30% OFF" + "Monthly"/"Annual"/"Save 30% with annual billing"/"Cancel anytime • No credit card required".
- Copy panjang DIRINGKAS (new search, 3 langkah, grading, proof, perbandingan vs AI writer generik/freelancer/agensi).
- "Rowan Ellery" HANYA kredit pembangun, BUKAN testimoni. TANPA testimoni.
- Footer TANPA email/alamat/telepon. TANPA cookie banner.

## §7 Media
- 0 video, 0 iframe. Hanya 1 foto kecil portrait di seksi "Why Northbound 31" (dibangun sebagai teks kredit pembangun, tanpa gambar).
- 0 elemen `<video>`, 0 `<img>`, 0 inline `<script>` di build.

## §8 Animasi & interaksi
- Hero heading/copy awal tampak sangat pudar (fade-in, durasi TIDAK diukur dari browser) — nilai terminal heroAnimFade 1,4 detik ease-out.
- Scroll tidak rata: satu view kembali ke seksi "Writing" setelah "Proof" — dicatat di §12.
- 26 keyframes di CSS mentah (lihat prompt-final).

## §8A
| # | Elemen | Durasi | Easing | Status |
| 1 | Nav drop (navDrop) | 0,9 detik | cubic-bezier(0.16,1,0.3,1) | Terverifikasi |
| 2 | Hero fade (heroAnimFade) | 1,4 detik | ease-out | Terverifikasi |
| 3 | Hero rise (heroAnimRise) | 0,9 detik | cubic-bezier(.16,1,.3,1) | Terverifikasi |
| 4 | Hero proto (heroAnimProto) | 1,1 detik | cubic-bezier(.16,1,.3,1) | Terverifikasi |
| 5 | Hero pulse (heroAnimPulse) | 1,15 detik | ease-out | Terverifikasi |
| 6 | Hero wave (hero-wave) | 1,65 detik (delay 360ms) | ease-out | Terverifikasi |
| 7 | AI pulse (ai-pulse) | 720ms | ease-in-out | Terverifikasi |
| 8 | Spin | 1 detik | linear | Terverifikasi |
| 9 | Sheet/modal in (ws-sheet-in) | 0,4 detik | cubic-bezier(0.22,1,0.36,1) | Terverifikasi |
| 10 | Default transition | 0,15 detik | ease | Terverifikasi |

## §9 Responsif
- Breakpoint CSS mentah: min-width 640/768/1024/1280/1536px; max-width 639/767px; prefers-reduced-motion 11 aturan.
- Build memakai grid responsif (auto-fit, minmax 240px) + breakpoint 640px.

## §10 Aksesibilitas / SEO
- Judul tab: "Northbound 31 | AI Content Strategy + SEO for SiteCanvas" (semua halaman kecuali /contact); "Northbound 31 | Contact" (/contact).
- Form kontak memakai label terasosiasi; tombol "Back to top" menggulir ke atas.
- 0 video/iframe di build.

## §11 Catatan build
- Marker `b202-base` tepat 1× di style.css. `node --check` lolos untuk script.js.
- H1 per halaman: index 1, pricing 1, about 1, blog 1, contact 1, careers 1.
- Tidak ada token `USD` berdiri sendiri di HTML/CSS/JS build.

## §12 Perbedaan & hal yang belum terverifikasi
- §8A counts: V=10, B=0, X=0; filled 20/20.
- /pricing, /about, /blog, /careers: 404 yang sama (H1 "Page not found." + "404" + "Back to home" + "Write your first post for free" + seksi footer "START TODAY" / "Automate your influence.").
- Raw vs browser (menunggu Moy): H1 mentah "Blog on autopilot." vs browser "Your SiteCanvas blog, writing itself." (build mengikuti browser); 0 `<video>`, 1 `<img>`, 1 `<h1>`, 0 `<iframe>` mentah; literal "USD" 2× di JSON-LD mentah (AggregateOffer priceCurrency, lowPrice "29", highPrice "199") — tidak dibangun sebagai teks.
- Satu view scroll menunjukkan kartu contoh posting kosong putih besar — transien.
- Scroll tidak rata (view kembali ke "Writing" setelah "Proof") — teramati, bukan asumsi.
- Hero fade-in: durasi tidak diukur dari browser; nilai terminal 1,4 detik (heroAnimFade).
- Tidak ada testimoni, cookie banner, detail kontak footer, video, atau iframe di homepage.
