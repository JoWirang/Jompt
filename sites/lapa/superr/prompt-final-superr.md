# PROMPT FINAL — Ridgeline 352 (#725, Lapa, batch 145)

Replika 1:1 situs Ridgeline 352 (https://ridgeline352.example) — homepage + 5 sub-halaman (semuanya 404 identik). Tulis SEMUA copy dari spesifikasi `spesifikasi-superr.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Header sticky: logo Ridgeline 352 kiri ("Go to home page"), tombol "I call dibs!" kanan.
- Cookie dialog fixed di tengah atas di SETIAP halaman: teks persis "We use cookies. Nom nom." — link "cookies.", tombol "Reject" dan "Accept". Tombol TIDAK diklik.
- Hero: kata besar "meet superrbook"; H1 "SuperrBook — The AI Notebook That Makes Learning Fun"; H1 kedua "Welcome to your SuperrBook"; tombol "I call dibs!" (juga di hero), "Watch SuperrBook video" (tidak diklik — video TIDAK dibangun), "Pre-order now" (tanpa harga).
- H2 berurutan: "Your notes, but super"; "Watch how we make learning magic"; "Safe & Secure"; "Built with purpose, not just prompts"; "Our SuperrBook. Our Way."; "Building toys that make learning fun".
- H3: "Your AI friend that teaches, not tells", "An AI notebook for curious minds", "We're in good hands", "Read real the story". H4: "A note for grown-ups", "Built to be touched", "Made for their imagination", "Designed for their hands", "Made for their world".
- Kutipan/nama pendek: "meet superrbook"; "Our SuperrBook. Our Way."; "a big blue pencil"; "cute pinks"; "Like making"; "Safe & Secure"; "safe-tech, designed for care"; notebook "Parth" dan "Rhea".
- Paragraf panjang sebagai teks deskriptif mengikuti ringkasan spesifikasi §7 (AI notebook untuk anak; notes, safety, desain purpose-built, karakter notebook berbeda) — BUKAN kutipan.
- "Our SuperrBook. Our Way.": dua panel notebook berlabel "Parth" dan "Rhea" yang bergerak horizontal berlawanan arah saat scroll (scroll-driven; durasi tidak tercatat).
- Tombol/link lain: "I'm a teacher", "Get notified", "How it works", "Explore the features", "Get updates", "Read the story".
- Footer (dari page content, TIDAK terlihat visual): "Our Story", "Write to us", "YouTube", "Instagram", "X", "Superlinear Technologies Pvt. Ltd.", "Designed and built in India" + panel catatan jujur bahwa footer tidak terlihat visual saat observasi.

## SUB-HALAMAN
- pricing.html, about.html, blog.html, contact.html, careers.html: SEMUA 404 identik. H1: "404". Teks persis: "This page doesn't exist." TIDAK ADA H2 dan harga. Tombol: "I call dibs!"; link "Go back to Ridgeline 352" (ke index.html); logo "Go to home page". Cookie dialog sama seperti homepage. /pricing: pita oranye solid di bagian paling bawah halaman.

## ATURAN
- 0 video, 0 gambar, 0 inline script. 4 <video> di HTML mentah TIDAK dibangun sebagai video.
- JANGAN membangun H1 selain yang teramati (homepage DUA H1; sub-page H1 "404").
- JANGAN mengarang teks paragraf, testimoni, atau harga. "Pre-order now" tanpa harga. Panel catatan bila perlu.
- Footer dibangun dari page content + panel catatan (tidak terlihat visual).
- TIDAK ADA harga di situs ini — jangan tambah harga apa pun.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Notebook horizontal (Parth/Rhea) | tidak tercatat (gerakan scroll-driven teramati; durasi tidak ada di CSS) | tidak tercatat | BELUM terverifikasi |
| 3 | Cookie dialog | 0 "cookie" di HTML mentah; dialog terlihat di browser | tidak tercatat | BELUM terverifikasi |
| 4 | Tombol/hover | duration-150 / 200 / 300 ada di CSS | tidak tercatat (ease-out tersering di CSS, 8×) | terverifikasi |
| 5 | SlideDown/slideUp | animation .4s ease-out slideDown / slideUp ada di CSS | ease-out | terverifikasi |
| 6 | Spin | keyframe spin 1s linear infinite (--animate-spin) ada di CSS | linear | terverifikasi |
| 7 | Video | 4 <video> di HTML mentah (1 autoplay, muted, loop: /welcome-video.mp4); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 8 | Loader | 0 "loader" di HTML mentah | tidak tercatat | tidak terverifikasi |
| 9 | Sticker peel | transition clip-path var(--sticker-peel-hover-easing); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | Header (sticky) | header sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 11 | Footer | tidak tercatat (footer tidak terlihat visual) | tidak tercatat | BELUM terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://ridgeline352.example — dicek terminal 28 Nov 2026, homepage 332.338 byte, CSS 2 file, total 67.160 karakter (Next.js).
- Font: Gelica (Black/Bold/Regular), Geist, Geist Mono, Crimson Text, Shantell Sans, ATP Raw Note (woff2 Gelica_Black-s.p.80163e36.woff2, Gelica_Bold, Gelica_Regular).
- Warna token: #2b1a07 (cokelat gelap), #fdfbf9 / #fffcf9 (krem), #ff6f1e (oranye), #ce500a, #8a7b6a.
- Durasi & easing: slideDown/slideUp .4s ease-out; spin 1s linear infinite (--animate-spin); duration-150 / 200 / 300 (Tailwind); transition clip-path var(--sticker-peel-hover-easing).
- Easing tersering: ease (9×), ease-out (8×), ease-in-out (4×), cubic-bezier(.4,0,.2,1) (2×).
- Breakpoint: 40rem, 48rem, 64rem, 80rem, 96rem (Tailwind); 768px / 1023px. Radius tersering: 8px, 12px. Ukuran teks tersering: 20px, 15px, 16px, 18px, 22px, 24px, 28px, 32px, 40px. prefers-reduced-motion: 0 aturan.
- H1 di HTML mentah: "SuperrBook — The AI Notebook That Makes Learning Fun" + "Welcome to your SuperrBook" — SAMA dengan observasi browser.
- 4 elemen <video> di HTML mentah (1 autoplay, muted, loop: /welcome-video.mp4) TIDAK terlihat sebagai video player di browser; TIDAK dibangun sebagai video.
- 0 "loader" di HTML mentah; 0 "cookie" di HTML mentah (dialog cookie di-render JS, terlihat di browser).
- Folder /tmp/superr-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
