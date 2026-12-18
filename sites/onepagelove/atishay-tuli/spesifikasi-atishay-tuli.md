# Spesifikasi — Vespera 925 (batch 206, #1028)

Situs: https://vespera925.example — portofolio personal Vespera 925, design engineer.
Sumber: laporan inspeksi visual batch 206 (`inspeksi-visual-batch206-2026-11-28.md`, bagian #1028).

## §1 Ringkasan
Homepage portofolio dengan foto potret di kiri, pixel-art (matahari, awan, burung kecil) di kanan atas, kontrol "Minimal"/"Creative", H1 "Vespera 925", "Design Engineer", tagline "Creativity starts with Code.", tombol "VIEW WORK ↓" dan "LET'S CHAT", jam live India. Seksi: Selected Work, Client Works, GitHub, Figma Design, Creative Coding, Visuals, Vibe Coding, Let's Talk (chat simulasi), Contact. Semua sub-halaman adalah 404 Vercel yang sama. Tidak ada harga atau testimoni.

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 Vercel yang sama: H1 "This page doesn't exist", teks "It may have been moved, removed, or never existed.", tombol "Go back", "404 NOT_FOUND", "VIEW DOCUMENTATION", "COPY DEBUG PROMPT". Request ID per-kunjungan TIDAK dibangun.
- Homepage redirect: vespera925.example → vespera925.example (dicatat di §12).
- Tidak ada menu navigasi konvensional yang terlihat.

## §3 Homepage — hero
- H1: "Vespera 925".
- "Design Engineer" + tagline "Creativity starts with Code."
- Paragraf ringkasan: creative design engineer yang menggabungkan desain dan code, membangun website dan aplikasi untuk bisnis, mengajak pengunjung menjelajahi karya dan menghubungi.
- Tombol: "VIEW WORK ↓", "LET'S CHAT".
- Jam live India (mis. "02:32 AM, India") — data live per-kunjungan, BUKAN konten tetap; di build jam dirender lewat script (zona Asia/Kolkata) + panel catatan.
- Kontrol: "Minimal", "Creative".

## §4 Homepage — karya
- H2 "SELECTED WORK" — H3: MakeMyAISite (AI SaaS builder), Woblo (pet-care app), "Will You Be My Valentine" (Valentine's site), "AI Best Prompts" (prompts library), "RoofBros App" (roofing app). Deskripsi diringkas dari laporan; tombol "Visit Website".
- H2 "CLIENT WORKS" — H3: Studio Morpheus, Traya International, "FBA prep and packaging services", Jufa Architectures.
- H2 "GITHUB" — "148 contributions in the last year" + panel grid kontribusi berlabel.
- H2 "FIGMA DESIGN" — H3: "RoofBros App", "Roadside Coder Redesign".
- H2 "CREATIVE CODING" — H3: DUO Studios, "Fishing Adventure", OCHII.
- H2 "VISUALS" — panel visual berlabel.
- H2 "VIBE CODING" — H3: "3D Bag Customizer", "Developer Portfolio".
- Stats SEEN (penempatan per proyek tidak tercatat di laporan — dibangun sebagai daftar stat homepage + panel catatan): "1,000+ users", "4.9/5 ★", "1,00,000+ Visits", "1,00,000+ Roses Sent", "10,000+ Partners Convinced", "100+ AI Models", "1,000+ Prompts", "10,000+ Roofing Business", "30,000+ Roofs", "150+ Roofers", "148 contributions in the last year".

## §5 Homepage — Let's Talk dan kontak
- H2 "LET'S TALK" — chat simulasi (diringkas): pengunjung bertanya apakah Vespera 925 tersedia untuk proyek; jawaban ya dan menanyakan proyek serta timeline. BUKAN testimoni.
- Tombol/label: "Ask about my work", "What's your availability?", "What's your process?", "Book a call".
- H2 "CONTACT" — "Want to work together?", email hello@vespera925.example, jam "Time in India" (live), "Sound on", "Work with me".
- Sosial (listing-only): Github, LinkedIn, X, Instagram, Dribbble, Email.
- Tidak ada alamat pos atau nomor telepon.

## §6 Sub-halaman (semua 404 Vercel)
- H1: "This page doesn't exist".
- Teks: "It may have been moved, removed, or never existed."
- Tombol: "Go back"; "404 NOT_FOUND"; "VIEW DOCUMENTATION"; "COPY DEBUG PROMPT".
- Judul tab: "404: NOT_FOUND".

## §7 Warna dan tipografi (terukur dari terminal)
- Latar krem terang; teks gelap; aksen pixel-art.
- Font: "Hanken Grotesk", "Bricolage Grotesque", "JetBrains Mono", SF Mono.
- Easing tersering di CSS: ease (52), cubic-bezier(0.22, 1, 0.36, 1) (16), ease-in-out (14).
- prefers-reduced-motion: 22 aturan di CSS.

## §8 Animasi — ringkasan
Burung pixel melayang (birdGlide 26 detik linear), mengepak (birdFlap 0,28 detik steps(2)), mengangguk (birdBob 1,1 detik), mengorbit (birdOrbit 1,8 detik linear); jam berdenyut (clock-pulse 1 detik); entrance bertahap (staggerIn 0,26/0,42 detik), fade/up (rvFade 0,6 detik, rvUp 0,85 detik), folderIn 0,55 detik; transisi 0,12–0,55 detik.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Bird glide (birdGlide) | 26 detik (var --glide-dur) | linear infinite | Terverifikasi |
| 2 | Bird flap (birdFlap) | 0,28 detik | steps(2) infinite | Terverifikasi |
| 3 | Bird bob (birdBob) | 1,1 detik | ease-in-out infinite | Terverifikasi |
| 4 | Bird orbit (birdOrbit) | 1,8 detik | linear infinite | Terverifikasi |
| 5 | Clock pulse (clock-pulse) | 1 detik | ease-in-out infinite | Terverifikasi |
| 6 | Stagger-in (staggerIn) | 0,26 detik; 0,42 detik | cubic-bezier(0.23, 1, 0.32, 1); cubic-bezier(0.22, 1, 0.36, 1) | Terverifikasi |
| 7 | Reveal fade/up (rvFade / rvUp) | 0,6 detik; 0,85 detik | ease; cubic-bezier(0.16, 1, 0.3, 1) | Terverifikasi |
| 8 | Folder in (folderIn) | 0,55 detik | cubic-bezier(0.22, 1, 0.36, 1) | Terverifikasi |
| 9 | Transisi default (opacity/transform) | 0,12 detik; 0,2 detik | ease | Terverifikasi |
| 10 | GitHub sweep (gh-sweep) | calc(50 × 12ms) ≈ 0,6 detik | steps(50, end) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 20/20.

## §9 Media
- Video: 0 di listing homepage.
- Iframe: 0 di listing.
- Gambar: 82 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build).

## §10 Responsif
Grid proyek 2 kolom menjadi 1 kolom di bawah 600px. Breakpoint terukur: 600px, 900px, 1600px, 1920px, 2560px.

## §11 Catatan teknis
- Terminal OK: homepage 214.654 byte; CSS 3 file (app.css 105.360, fonts.css 2.596, style.css 20.248 karakter), total 128.204 karakter.
- Raw: H1 sama dengan browser; 11 `<video>` di HTML mentah vs 0 di listing (§12); 82 `<img>`; 0 `<iframe>`; 0 literal "USD".

## §12 Perbedaan dan yang menunggu Moy
- Raw vs browser: 11 `<video>` di HTML mentah vs 0 di listing — video tidak dibangun (panel berlabel tidak ada karena tidak ada pemutar yang terlihat); menunggu Moy.
- Homepage redirect vespera925.example → vespera925.example.
- Jam India adalah data live per-kunjungan, bukan konten tetap.
