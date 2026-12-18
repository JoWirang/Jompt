# Spesifikasi — michael-pumo (#1013, batch 203)

## §1 Identitas
- Nama: michael-pumo (Bramble Labs Lab)
- URL: https://bramblelabslab.example
- Sumber: OnePageLove
- Nomor: #1013
- Batch: 203
- Tanggal observasi visual: 29 Nov 2026, 01:38–01:43 +03
- Tanggal inspeksi terminal: 29 Nov 2026

## §2 Ringkasan
michael-pumo adalah portfolio Bramble Labs Lab — freelance web designer & frontend developer / design engineer di London. Homepage: hero hitam kiri + foto portrait kanan, pill "Open for new projects", H1 "Crafted experiences, where thoughtful design meets elegant engineering.", jam live UTC, Overview + statistik, 14 proyek, FAQ, testimoni nama saja, seksi "Play", footer dengan email. Tidak ada nav bar/logo/menu terlihat. Semua 5 sub-halaman adalah 404 yang sama ("Our AI overlords can't help you with that request.").

## §3 Struktur halaman
- index.html — hero + Overview + statistik + Projects (14 kartu) + FAQ (5 H4) + testimoni nama saja + Play + footer.
- pricing.html / about.html / blog.html / contact.html / careers.html — 404 yang sama: H1 "Our AI overlords can't help you with that request." + paragraf diringkas + link "Get me outta here" (listing-only) + footer.

## §4 Warna & tipografi
- Latar: #0a0a0a; hero/footer hitam #000; teks #f2f2f0; teks redup #c9c9c4; garis #262626; portrait abu-abu terang #d8d8d8.
- Font (terukur di CSS mentah): Saans (+ fallback sistem); Comic Neue (dipakai di area Play).
- H1 54px, H2 36px, H3 20px, H4 17px (ukuran di build; ukuran live tidak diukur dari browser).
- Default transition di CSS: 0.15s cubic-bezier(.4, 0, .2, 1).

## §5 Komponen
- Hero hitam kiri + foto portrait kanan (pria jas abu-abu, lengan bersilang, latar abu-abu terang — dibangun sebagai panel placeholder berlabel).
- Pill "Open for new projects"; tombol "Find out more"; link "GitHub"/"LinkedIn"/"Resume".
- Jam live di hero berdetak tiap detik (menunjukkan UTC; diperbarui script.js tiap 1 detik).
- Statistik: "50+ Projects completed", "9+ Years of experience", "14 Happy clients".
- Grid 14 proyek dengan label kategori + "View project"; tombol "See all projects" + "Load more projects".
- FAQ 5 pertanyaan bernomor (H4) + jawaban diringkas.
- Testimoni 3 nama + peran + panel "Quote text not verified".
- Seksi "Play": kartu "Typeface", "Palette", "Vibes", "Aussie Mode" + "View the design".
- Footer: "Let's work together", hello@bramblelabslab.example, link Home/Work/About/Contact/GitHub/LinkedIn/Instagram, "ditta ltd — Company Number 15648076".

## §6 Konten & copy
- H1: "Crafted experiences, where thoughtful design meets elegant engineering."
- H2: "Overview", "Projects", "Play".
- H3: "Web development", "Web design", "Strategy"; 14 H3 proyek (Ai Weiwei, RAW, ARC, Luca, Parallel, Mr Kaplin, Yellowball, Palladian, Ditta, Smith & Willis, Moth, Working from_, This Works, Greggs); "Frequently asked questions"; "Typeface", "Palette", "Vibes", "Aussie Mode".
- H4 FAQ: "01 How much does a website cost?", "02 How long does it take to build a website?", "03 What is your design and development process?", "04 Do you work with startups or established businesses?", "05 Can you redesign my existing website?".
- Proyek + label kategori (lihat laporan): Ai Weiwei — E-commerce, Design system, Branding; RAW — Marketing website, Branding; ARC — Marketing website, Web design, Branding; Luca — E-commerce, Branding; Parallel — Marketing website, Web design, Motion; Mr Kaplin — E-commerce, Design system, Branding; Yellowball — Web design, Motion, Branding; Palladian — E-commerce, Branding; Ditta — E-commerce, Design system, Motion; Smith & Willis — E-commerce, Web design, Branding; Moth — Marketing website, Web design, Branding; Working from_ — Marketing website, Web design, Motion; This Works — Marketing website, Branding; Greggs — E-commerce, Design system, Branding.
- Testimoni NAMA saja: Matt Bland (Head of Design, Greggs), Renata Garcia (Founder, Ditta), Paul Fox (Founder, Yellowball).
- Copy panjang (Overview, deskripsi proyek, FAQ) DIRINGKAS, bukan dikutip penuh.
- Footer: email hello@bramblelabslab.example; TANPA alamat/telepon. TANPA cookie banner. TANPA harga di homepage.

## §7 Media
- 0 video, 0 iframe di listing homepage dan halaman 404. 0 gambar unavailable di semua langkah (gambar ter-decode bervariasi 1–14 sesuai scroll — lazy loading).
- 2 screenshot awal homepage hitam total (hero hitam + heading masih fade-in) — transien.
- 0 elemen `<video>`, 0 `<img>`, 0 inline `<script>` di build.

## §8 Animasi & interaksi
- Animasi diisi dari inspeksi terminal (lihat §8A). Gerakan tidak dapat dipastikan dari screenshot diam; durasi tidak diukur dari browser.
- Jam live berdetak tiap detik (teramati: 22:39:08 → 22:40, 22:41, 22:42, 22:43 UTC); heading fade-in kata demi kata kiri ke kanan; kartu proyek tampak redup/sebagian fade saat masuk viewport (durasi tidak diukur).
- 2 keyframes di CSS mentah (lihat §8A + prompt-final).

## §8A
| # | Elemen | Durasi | Easing | Status |
| 1 | Rotate angle (rotate-angle) | 5 detik | linear | Terverifikasi |
| 2 | Scrolling marquee (scrolling-aa5a2fad) | 24 detik / 60 detik (var --animation-duration) | linear | Terverifikasi |
| 3 | Default transition | 0,15 detik | cubic-bezier(.4, 0, .2, 1) | Terverifikasi |
| 4 | Opacity fade-in (opacity 1s) | 1 detik | cubic-bezier(.215, .61, .355, 1) (var --ease-outQuart) | Terverifikasi |
| 5 | Opacity fade-out (opacity 0,5s) | 0,5 detik | cubic-bezier(.895, .03, .685, .22) (var --ease-inQuart) | Terverifikasi |
| 6 | Live clock tick | 1 detik per tick (teramati: berdetak tiap detik, 22:39:08 → 22:43 UTC) | tidak ada easing (perubahan teks jam, bukan animasi CSS) | Terverifikasi |
| 7 | Heading fade-in kata demi kata | tidak tercatat (durasi tidak ada di CSS; mekanisme JS) | tidak tercatat | BELUM TERAMATI |
| 8 | Project card fade-in saat scroll | tidak tercatat (durasi tidak diukur) | tidak tercatat | BELUM TERAMATI |
| 9 | Kelas durasi Tailwind | 100–2000 ms (duration-100/200/300/500/1000/1500/2000) | ease (default) | Terverifikasi |
| 10 | Fade-in H1 halaman 404 | tidak tercatat (durasi tidak diukur; H1 tampak sebagian fade-in) | tidak tercatat | BELUM TERAMATI |

## §9 Responsif
- Breakpoint CSS mentah: width>=375px / 480px / 600px / 800px / 1200px / 1440px / 1800px.
- Build memakai grid responsif (auto-fit, minmax 200–280px) + breakpoint 800px (hero 1 kolom, heading lebih kecil).

## §10 Aksesibilitas / SEO
- Judul tab: "Freelance Web Designer & Frontend Developer in London | Design Engineer Building Modern, Accessible Websites. - Bramble Labs Lab" (homepage); "404 page not found for: /pricing" (dan seterusnya per sub-halaman).
- Foto portrait dan panel testimoni diberi label teks (role="note").
- 0 video/iframe di build; tidak ada konten yang hanya mengandalkan gambar.

## §11 Catatan build
- Marker `b203-base` tepat 1× di style.css. `node --check` lolos untuk script.js.
- Jam live diperbarui tiap 1 detik oleh script.js (UTC, meniru jam live situs).
- H1 per halaman: index 1, pricing 1, about 1, blog 1, contact 1, careers 1.
- Tidak ada token `USD` berdiri sendiri di HTML/CSS/JS build.

## §12 Perbedaan & hal yang belum terverifikasi
- §8A counts: V=7, B=3, X=0; filled 14/20.
- Semua 5 sub-halaman adalah 404 yang sama (H1 "Our AI overlords can't help you with that request."; link "Get me outta here" HANYA dari listing — dibangun + panel catatan listing-only).
- Jam live menunjukkan UTC, bukan waktu Riyadh (teramati "Saturday, 28 November" padahal di Riyadh sudah Minggu 29 November) — dicatat, jam di build memakai UTC.
- Raw vs browser (menunggu Moy): H1 mentah "Crafted experiences, designed to be beautiful and built to last." vs browser "Crafted experiences, where thoughtful design meets elegant engineering." (build mengikuti browser); 0 `<video>` mentah vs 0 listing; 15 `<img>` mentah; 0 `<iframe>`; literal "USD" 0×.
- 2 screenshot awal homepage hitam total — transien (hero hitam + heading masih fade-in); area hitam besar di bawah garis footer "ditta" adalah desain (hero/footer hitam).
- Testimoni: nama saja; teks kutipan tidak diverifikasi dan tidak dibangun.
