# Spesifikasi — Kern & Measure House (batch 220, #1100)

Situs: https://kernmeasurehouse.example (final URL https://kernmeasurehouse.example — "www." dihapus). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage gelap: header (logo "Kern & Measure House", nav "WORK" / "INFORMATION" / "SERVICES" / "CONTACT", "TWITTER" / "EMAIL" kanan atas); badge "OPEN For new opportunities"; H1 "Product designer and frontend engineer for AI and SaaS" (SEEN); tombol "VIEW WORK" / "VIEW RESUME"; pola piksel/karakter berwarna samar di belakang heading; baris tetap "© 2026 Kern & Measure House" kiri bawah.
- Work: 9 proyek (H2 Origon, Hub, Resolve, Tlkn, Tribe, Rhythm, Playground SEEN; Samespace + Prism listing-only); About H2 "A little about me" (3 kalimat SEEN); Services H2 "From focused product work to ongoing design and frontend support." + H3 "Product design sprint" (From $2,500) + H3 "Ongoing product support" (From $5,000/month); testimoni H2 "Kind words." (nama saja Raja Sandhu); FAQ H2 "Questions, answered." (6 pertanyaan, jawaban collapsed); CTA H2 "Available for new opportunities"; footer tautan saja (tanpa email/alamat/telepon sebagai teks).
- Semua 5 sub-halaman 404 identik (H1 "404" + "Not Found", halaman gelap + header + baris tetap footer).
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah.

## §2 Struktur halaman
- `index.html` — homepage.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama (H1 "404" + "Not Found").
- `style.css`, `script.js` — gaya + scroll-reveal lokal (IntersectionObserver, durasi replika 0.6s — lihat §7).

## §3 Homepage
- Header: logo "Kern & Measure House" kiri atas; nav "WORK", "INFORMATION", "SERVICES", "CONTACT"; "TWITTER" dan "EMAIL" kanan atas.
- Hero: badge "OPEN For new opportunities" (SEEN); H1 "Product designer and frontend engineer for AI and SaaS" (SEEN, kelas text-4xl sm:text-6xl md:text-7xl, data-reveal --reveal-y: 24px; --reveal-blur: 8px); tombol "VIEW WORK" dan "VIEW RESUME"; pola karakter/piksel berwarna samar di belakang heading (panel berlabel). Baris tetap "© 2026 Kern & Measure House" kiri bawah di setiap screenshot.
- Work (panel preview tiap proyek):
  - H2 "Origon" (SEEN) — "An enterprise platform for AI agents."
  - "Samespace" listing-only (teks biasa + catatan) — "Customer management platform for SaaS teams."
  - H2 "Hub" (SEEN) — "Helpdesk designed for the Agentic AI era."
  - H2 "Resolve" (SEEN) — "The Full-Stack CX Platform." listing-only (teks biasa + catatan).
  - H2 "Tlkn" (SEEN) — "Privacy-first HD voice calling."
  - H2 "Tribe" (SEEN) — "Chat, calls, and docs in one place for modern teams."
  - "Prism" listing-only (teks biasa + catatan) — "Photo effects, right in the browser." listing-only.
  - H2 "Rhythm" (SEEN, samar di tepi atas satu screenshot, mid-reveal) — "Abstract patterns for design and web." listing-only.
  - H2 "Playground" (SEEN) — "Side experiments and product explorations."
- About: H2 "A little about me" (SEEN); potret (panel berlabel — muncul dengan kotak piksel hitam di atasnya); "I'm a product designer and frontend lead with over a decade of experience building AI, communication and SaaS products."; "I currently lead product design and frontend direction at Samespace, working across product strategy, design systems and production frontends."; "I'm considering remote senior product roles, frontend leadership positions and selected relocation opportunities."; ringkasan: Abhishek Kambli, product designer dan frontend lead berpengalaman 10+ tahun di produk AI/komunikasi/SaaS, memimpin desain produk dan frontend di Samespace, terbuka untuk peran remote internasional, relokasi, dan proyek independen terpilih.
- Services: H2 "From focused product work to ongoing design and frontend support." (SEEN); H3 "Product design sprint" (SEEN) — "From $2,500"; "Focused support for a key product challenge, from early direction to polished UI."; daftar "New feature or workflow", "Product redesign", "Interactive prototype", "Design system foundations"; H3 "Ongoing product support" (SEEN) — "From $5,000/month"; "Flexible design and frontend support for teams building and improving digital products."; daftar "Product and interaction design", "Design system work", "Frontend implementation", "Ongoing product refinement".
- Testimoni: H2 "Kind words." (SEEN); nama saja Raja Sandhu + panel "quote text not verified".
- FAQ: H2 "Questions, answered." (SEEN); 6 pertanyaan (SEEN): "What kind of work do you take on?", "Do you work with startups or larger teams?", "Can you work with an existing product team?", "Do you handle frontend implementation?", "Are you available for full-time roles?", "How do projects usually start?"; jawaban tetap collapsed dan terpotong di listing — "Answer not recorded".
- CTA: H2 "Available for new opportunities" (SEEN).
- Footer: hanya tautan berlabel "Email", "Twitter", "LinkedIn", "Instagram", "Behance", "Savee", "Cosmos", "Resume"; "© 2026 Kern & Measure House". TANPA email/alamat/telepon sebagai teks.

## §4 Sub-halaman
- Semua 5 sub-halaman (pricing, about, blog, contact, careers) 404 identik: H1 "404" + "Not Found"; header + nav yang sama; latar gelap yang sama; baris tetap "© 2026 Kern & Measure House"; heading "404" di tepi kiri viewport. Tab title TIDAK berubah di halaman 404 ("Abhishek Kambli — Product Designer & Frontend Engineer").

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar mentah: 35 `<img>` (preview proyek, potret — dibangun sebagai panel berlabel).
- Animasi terukur (terminal): transisi height .2s ease; transisi default .15s cubic-bezier(.4,0,.2,1) (--default-transition-duration); kelas duration-200; scroll-behavior:smooth (html); section[id] scroll-margin-top:6rem. Keyframes (1): blink — TIDAK ada deklarasi animation yang memakainya di CSS.
- Scroll-reveal [data-reveal]: opacity 0 → 1, translate3d(0, var(--reveal-y,40px), 0), blur(var(--reveal-blur,12px)); TIDAK ada durasi transisi di CSS (dipicu JS) — durasi tidak tercatat. H1 memakai --reveal-y: 24px; --reveal-blur: 8px.
- Gerakan teramati di browser: scroll-reveal fading pada heading dan gambar (termasuk H2 "Rhythm" samar mid-reveal dan potret About dengan kotak piksel hitam); tidak ada carousel atau gerakan kontinu lain yang terverifikasi; durasi tidak ditebak.
- Diskrepansi image-check browser (1–3 gambar HTML dilaporkan "loading or decoding failed" di berbagai posisi scroll, termasuk 1 di atas pada load pertama dan terakhir di (592,721), 968×447, padahal gambar proyek di viewport ter-render) — dicatat di §12 saja, BUKAN kegagalan terkonfirmasi. Dua aksi scroll sempat berstatus unknown / lost-connection, pulih dengan mengamati tab.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Inter Variable", sans-serif (--font-sans); "Fragment Mono" (--font-mono).
- Warna: latar gelap; teks terang.
- `prefers-reduced-motion: reduce` ADA (1 aturan — [data-reveal] opacity 1, tanpa blur/transform).

## §7 Animasi — ringkasan
- Keyframes (1): blink (0%/50% opacity) — tidak ada deklarasi animation yang memakainya di CSS.
- Terukur: transisi height .2s ease; transisi default .15s cubic-bezier(.4,0,.2,1); scroll-behavior:smooth; Lenis smooth scroll (kelas .lenis di CSS, transition-duration 1ms pada .lenis-autoToggle).
- Scroll-reveal [data-reveal]: opacity/translate/blur seperti §5; durasi TIDAK ada di CSS — tidak tercatat.
- position:fixed 2×; sticky 1×.
- Pilihan replika (dicatat, bukan nilai situs): transisi reveal 0.6s ease pada [data-reveal] di style.css replika dan IntersectionObserver di script.js adalah pilihan replika — durasi reveal situs asli tidak tercatat di CSS.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Transisi height | 0,2 detik | ease | Terverifikasi |
| 2 | duration-200 (kelas Tailwind) | 0,2 detik | tidak dinyatakan | Terverifikasi |
| 3 | Scroll-reveal [data-reveal] (durasi tidak ada di CSS) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 4 | Keyframes blink tanpa deklarasi animation di CSS | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 5 | scroll-behavior:smooth (terverifikasi di CSS) | smooth (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 6 | position:fixed (terverifikasi di CSS) | position:fixed (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 7 | position:sticky (terverifikasi di CSS) | position:sticky (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 8 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 9 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 10 | Transisi default | 0,15 detik | cubic-bezier(.4,0,.2,1) | Terverifikasi |

§8A counts: V=8, B=2, X=0. Filled: 15/20.

## §9 Media
- Video: 0 di HTML mentah; 0 di listing. Iframe: 0 di HTML mentah; 0 di listing. Gambar mentah: 35 `<img>` (panel berlabel).

## §10 Testimoni
- Nama saja: Raja Sandhu. Teks testimoni TIDAK dikutip — panel "quote text not verified".

## §11 Harga
- "Product design sprint" — "From $2,500"; "Ongoing product support" — "From $5,000/month". Bukan produk untuk dijual.

## §12 Catatan dan perbedaan
- **Raw H1 sama dengan browser:** H1 ×1 di HTML mentah ("Product designer and frontend engineer for AI and SaaS", text-4xl sm:text-6xl md:text-7xl) — sama dengan browser.
- **Raw H2 berbeda jumlah dari browser:** H2 ×23 di HTML mentah vs 14 H2 di listing browser — 9 nama proyek (Origon, Samespace, Hub, Resolve, Tlkn, Tribe, Prism, Rhythm, Playground) muncul 2× di HTML mentah (markup desktop + mobile), teksnya sama; build mengikuti browser (1× tiap nama). Menunggu verifikasi Moy.
- **Diskrepansi image-check:** 1–3 gambar dilaporkan "loading or decoding failed" di berbagai posisi scroll (termasuk (592,721), 968×447 di atas), padahal preview proyek ter-render — dicatat di sini saja, BUKAN kegagalan terkonfirmasi.
- **Raw HTML (terminal):** H1 ×1; H2 ×23 (duplikasi, lihat di atas); 0 tag `<video>`; 0 `<iframe>`; 35 `<img>`; CSS eksternal 2 file (27.799 karakter); homepage 220.300 byte.
- **Redirect:** "www." dihapus di URL final keenam halaman (https://kernmeasurehouse.example).
- **Tab title:** "Abhishek Kambli — Product Designer & Frontend Engineer" di keenam halaman (termasuk 404).
- **§8A counts:** V=8, B=2, X=0. Filled: 15/20.
