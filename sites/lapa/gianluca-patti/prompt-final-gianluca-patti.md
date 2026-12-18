# PROMPT FINAL — Alder Systems Systems (#718, Lapa, batch 144)

Replika 1:1 situs Alder Systems Systems (https://aldersystemssystems.example) — homepage + 5 sub-halaman (/about live; /pricing, /blog, /contact, /careers 404 Italia auto-redirect). Tulis SEMUA copy dari spesifikasi `spesifikasi-gianluca-patti.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Header fixed: logo grafis (tanpa teks); nav "FEATURED", "PLAYGROUND", "AD & ANIMATION", "ABOUT", "IG", "BE", "Nora".
- Top: kartu lilac "AKA Alder Systems Systems" (H4) di kanan dengan teks "Alder Systems Systems is a visual Designer and Illustrator based in Florence". Di dalamnya outline poligonal besar KOSONG (panel berlabel — gambar portrait 200 × 200 tidak pernah termuat).
- "Featured" (H2), "Playground" (H2), "Ad & Animation" (H2) — area gambar sebagai panel berlabel blank pucat (gambar tidak termuat di observasi).
- Region video player: panel berlabel "video player" dengan label besar "PLAY ▶" di kanan bawah. Poster tidak termuat (area pucat blank). Video TIDAK diputar. 0 <video> di HTML mentah — JANGAN bangun elemen video.
- "In a Nutshell" (H4) / "Hi there" (H3): kartu lilac besar dengan foto (panel berlabel), bubble lettering, thumbs-up kartun. Teks ringkasan: bekerja di ilustrasi dan animasi 2D, mengundang proyek yang cocok, memperkenalkan Nora, esensi studio kreatifnya. Link "About →".
- "More to Read" (H4) / "After Work" (H3): teks pengantar ringkasan tentang pemikiran, proses, dan insight saat bekerja. Tiga artikel, masing-masing "Read me!" (H5) dengan tombol "Read it here": "Euronics x Lucca Comics 2025", "Nora at Graphic Days 2024", "Launching my Studio".
- Footer: "Check my instagram!", "Write at" + "hello@aldersystemssystems.example", "Fan Stuff" + "For Fan", "I work also at Nora Studio" + "Visit NORASTUDIO.TV", "All Rights Reserved | 2026", link "Design by", "Code by", "Cookie", "Privacy" (nama setelah "Design by"/"Code by" tidak dibangun — tidak terlihat).
- Cookie dialog (semua halaman, kiri bawah): teks persis "We use cookies on our site to enhance your user experience, provide personalized content, and analyze our traffic." + link "Cookie Policy." Tombol: "Accept all", "Reject non-essential", "Preferences >".
- Skeleton placeholder saat load: tiga persegi putih membulat dengan garis, outline pil, kartu dengan dua blok gelap di kiri bawah (tampil ~10 detik sebelum konten muncul; dibangun sebagai overlay yang memudar).

## SUB-HALAMAN
- pricing.html, blog.html, contact.html, careers.html: 404 Italia identik. H1 "404". Teks persis: "La pagina non esiste, verrai a breve reindirizzato in homepage". Tombol "Torna in Homepage" (ke index.html) di pricing.html dan blog.html; TIDAK ada tombol di contact.html dan careers.html (sesuai capture — mungkin perbedaan timing). Header navigasi dan dialog cookie yang sama di atas. Catatan di halaman: halaman ini auto-redirect ke homepage dalam ~6 detik di situs asli.
- about.html: tanpa H1. Teks display atas (bukan heading): "Ciao ☺︎ Nice to meet you!" Konten atas ringkasan: illustrator dan animator berbasis di Florence, mulai 2017, pendekatan ke klien dan proyek, terbuka mendengar tentang proyek. Tombol "Send email →". "Profile Picture" sebagai panel berlabel blank (gambar tidak ter-render). Dialog cookie sama. TIDAK ada H2 di atas.

## ATURAN
- 0 video, 0 gambar, 0 inline script. 0 <video> di HTML mentah.
- JANGAN membangun H1 di homepage dan /about (tidak ada H1 live).
- JANGAN mengarang teks paragraf panjang — hanya ringkasan sesuai spesifikasi §7.
- Gambar yang tidak termuat diganti panel berlabel, bukan gambar.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero (kartu AKA Alder Systems Systems) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Loader / skeleton (reload) | 0 "loader" di HTML mentah; skeleton placeholder terlihat setelah reload; konten muncul ~10 detik | tidak tercatat | BELUM terverifikasi |
| 3 | Video player ("PLAY ▶") | 0 <video> di HTML mentah; poster 1850×1039 masih loading, area blank | tidak tercatat | tidak terverifikasi |
| 4 | Header (sticky/fixed) | header fixed (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | Tombol/hover | left .15s ease-out; right .15s ease-out, opacity .15s ease-out; opacity .15s ease-in; gap .3s ease-out ada di CSS | ease-out; ease-in | terverifikasi |
| 6 | Cookie dialog (Silktide) | silktide-slideInDown .35s ease-out (delay .3s); silktide-fadeIn .3s ease-in-out ada di CSS | ease-out; ease-in-out | terverifikasi |
| 7 | Halftone (animasi latar) | halftone-move 4s ease-in-out infinite ada di CSS | ease-in-out | terverifikasi |
| 8 | Marquee | tidak tercatat (CSS marquee pakai translate var, tanpa durasi tetap; gerakan tidak teramati di browser) | tidak tercatat | BELUM terverifikasi |
| 9 | Footer | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | Slider dot progress | sliderDotProgress keyframe ada di CSS; durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://aldersystemssystems.example — dicek terminal 28 Nov 2026, homepage 42.129 byte, CSS 5 file, total 40.651 karakter.
- Font: Bitcount, Kaio, National Park.
- Warna token: #ead8f9, #f5f4f2, #f1ffdf, #533be2, #593c3c.
- Durasi & easing: left .15s ease-out; right .15s ease-out, opacity .15s ease-out; opacity .15s ease-in; gap .3s ease-out; silktide-slideInDown .35s ease-out (delay .3s), silktide-fadeIn .3s ease-in-out; halftone-move 4s ease-in-out infinite. Easing tersering: ease (9×), ease-in (9×), ease-out (8×), ease-in-out (6×), cubic-bezier(.4,0,.2,1) (2×), cubic-bezier(.4,0,1,1) (1×).
- Keyframes: silktide-fadeIn, silktide-slideInDown, silktide-slideInDown-bottomCenter, silktide-slideInDown-center, silktide-slideInUp-center, sliderDotProgress, svelte-4hlozy-halftone-move.
- Breakpoint (min-width): 64rem (7×), 48rem, 600px, 40rem, 80rem, 96rem, 768px. Radius tersering: 50%, 5px, 25px, 1rem, 10px. Ukuran teks tersering: 16px, 24px, 15px, 10px. prefers-reduced-motion: 0 aturan.
- Marquee CSS (library marqueeck): translate var(--ribbonXpos), transition gap .3s ease-out — tanpa durasi tetap.
- 0 <video> di HTML mentah. 0 H1 di HTML mentah (konsisten dengan browser). 0 "loader" di HTML mentah.
- Meta description: "Illustration, character design and frame-by-frame animation by Alder Systems Systems. Explore visual storytelling, commercial work and experimental projects."
- Folder /tmp/gianluca-patti-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
