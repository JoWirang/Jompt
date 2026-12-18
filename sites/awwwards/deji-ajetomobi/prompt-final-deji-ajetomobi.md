Bangun ulang website Nolan Reyes agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau “memperbaiki” apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Nolan Reyes

- URL: https://nolanreyes.example
- Jenis situs: Portofolio desainer (brand & produk, design systems) — satu viewport statis, tanpa scroll, tanpa footer
- Tanggal observasi: 27 Nov 2026 (03:45–03:47 +03), viewport desktop 1919×998; homepage dimuat, di-reload sekali; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Nolan Reyes
- URL: https://nolanreyes.example
- Jenis situs: Portofolio desainer — satu viewport statis
- Tanggal observasi: 27 Nov 2026 (03:45–03:47 +03), viewport desktop 1919×998

## §2. PETA SITUS

SATU HALAMAN (satu viewport, pas tepat satu layar, tanpa scroll, tanpa footer). Kelima path /pricing, /about, /blog, /contact, /careers semuanya 404 situs sendiri yang identik.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (satu viewport) |
| Pricing | /pricing | 404 (“404: This page could not be found.”) |
| About | /about | 404 (identik) — “About” hanya item nav, BUKAN halaman |
| Blog | /blog | 404 (identik) |
| Contact | /contact | 404 (identik) |
| Careers | /careers | 404 (identik) |

- Header: strip tipis horizontal seperti penggaris berisi tick kecil abu-abu dengan satu tick tengah yang lebih panjang, di tengah paling atas; tepat di bawahnya, terpusat, navigasi utama: “About” (teks hitam di atas pill bulat abu-abu muda, tampak aktif/terpilih), “Design”, “Articles”, dan “& Engineering” (teks abu-abu, tanpa pill). Tidak ada logo, kotak pencarian, menu hamburger, atau tombol sign-in.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar |
| Hitam | #111111 | Teks utama, wordmark blackletter |
| Abu-abu sedang | #6B7280 | Teks sekunder, nav non-aktif |
| Abu-abu muda | #EDEEF0 | Latar pill (nav aktif, tautan sosial) |

## §4. TIPOGRAFI

- Body dan navigasi: sans-serif kecil yang bersih dan polos.
- Satu-satunya display type: wordmark blackletter / Old English hitam yang sangat besar (“Nolan Reyes”) selebar halaman di paling bawah, descender-nya mencapai tepi bawah viewport.

## §5. LAYOUT UMUM

- Satu viewport: strip penggaris + nav terpusat di atas, tiga kolom di tengah, band putih kosong yang besar di bawah kolom, 5 pill sosial kiri bawah, wordmark raksasa di paling bawah. TIDAK ADA footer, TIDAK ADA scroll.

## §6. URUTAN SECTION PER HALAMAN

Homepage (atas ke bawah): strip penggaris → nav (About / Design / Articles / & Engineering) → tiga kolom (intro / Case studies + Experience / Talks, Interviews & Features) → band kosong → 5 pill sosial kiri bawah → wordmark blackletter raksasa.

## §7. PER SECTION

### Kolom kiri
- Heading: “Nolan Reyes”
- Intro: “A London-based designer with experience across brand & product design. Currently works as a designer in the design-systems team at Wise.”
- Lalu: “Building Yescheff.co and curating thetorshe.com” — “Yescheff.co” dan “thetorsche.com” adalah tautan bergaris bawah.

### Kolom tengah
- Heading: “Case studies”, dengan tautan bergaris bawah “YesCheff”, “Finy”, “Deskhq”, “AMS & SMA”, dan “See more..”
- Heading: “Experience”, dengan empat baris teks polos: “Wise: Product designer (2024 - present)”, “Escape: Brand & Digital designer (2022 -2024)”, “Orbit Collective: Graphic designer (2020 - 2021)”, “Freelance designer (2018 - 2024)”.

### Kolom kanan
- Heading: “Talks, Interviews & Features”, dengan tautan bergaris bawah “Creative boom”, “Behance gallery”, lalu teks polos “D&AD Wise open house (2025 & 2026)”, lalu tautan bergaris bawah “Lagosmeet”, “The Creative Note”, “Africa.com”.

### Bagian bawah halaman
- Kiri bawah, lima tautan pill kecil abu-abu muda — “Mail”, “LinkedIn”, “Behance”, “Instagram”, “Medium”.
- Membentang selebar halaman di paling bawah, dalam huruf blackletter / Old English hitam yang sangat besar, adalah nama “Nolan Reyes”, descender-nya mencapai tepi bawah viewport.
- Tidak ada gambar, foto, ikon, atau ilustrasi yang terlihat atau terdeteksi (0 gambar HTML di-decode).

### Halaman 404 (kelima path, identik)
- Latar putih, strip penggaris atas yang sama dan navigasi “About / Design / Articles / & Engineering” yang sama, dan di tengah halaman heading “404” di samping divider vertikal tipis dan teks “This page could not be found.”
- Tidak ada konten pricing, about, blog, contact, atau careers, form, atau tautan kembali ke home (di luar navigasi bersama). Judul tab: “404: This page could not be found.”

## §8. KOMPONEN & INTERAKSI

- Situs statis: tidak ada loader, video, carousel, animasi scroll atau efek hover yang teramati.
- Navigasi dan tautan tidak diklik saat observasi — tujuan tidak terverifikasi.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader | Page load | TIDAK ADA loader/spinner yang terlihat di kedua load | tidak tercatat | TIDAK ada |
| 2 | Animasi scroll | Scroll | Scroll ke bawah satu lalu dua layar dan menekan End tidak menghasilkan konten baru dan tidak ada gerakan yang berarti — TIDAK ADA animasi scroll | tidak tercatat | TIDAK ada |
| 3 | Video | Page load | TIDAK ADA video yang terlihat | 0 <video> di HTML mentah | TIDAK ada |
| 4 | Carousel | Page load | TIDAK ADA carousel yang terlihat | tidak tercatat | TIDAK ada |
| 5 | Efek hover | Hover | Hover tidak dites saat observasi | Pill nav aktif: lebar .42s cubic-bezier(.22,.61,.36,1); marker/chevron .15s–.16s; hover tautan = underline tanpa durasi (CSS) | BELUM terverifikasi |

Ringkasan §8A: Terdokumentasi: 0 gerakan. Belum teramati: 1 gerakan. Tidak ada: 4 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.
## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://nolanreyes.example — dicek terminal 27 Nov 2026, homepage 58.341 byte, CSS 3 file, total 17.995 karakter (B2zs5JH9.css 5.786; C_5Jmghb.css 2.642; DipZ_e3B.css 9.567) + 1 blok inline 11.514 karakter.
- Font: IBM Plex Sans (body, woff2 ibm-plex-sans-*.woff2) + Inter + Manufacturing Consent (wordmark blackletter, __font_manufacturing_consent).
- Warna token: teks #000, abu-abu #656565/#6c6a6a/#767676/#9a9a9a, pill #e8e8e8/#d4d4d4/#e6e6e6.
- Prompt box / elemen utama: pill nav aktif .active-container 60px × 32px, radius 200px; tidak ada <h1> di HTML mentah (judul kolom kiri <h2 class="about-title">); wordmark bawah berupa SVG (rect 1416 × 253.173), bukan teks.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Pill nav aktif (lebar) | .42s | cubic-bezier(.22,.61,.36,1) | CSS .nav-viewport[data-ready=true][data-ease=true] .active-container |
  | Marker / chevron nav | .15s transform, opacity/filter 75ms; .16s transform/background/color | — | CSS |
  | Transisi default | .15s | var(--default-transition-duration) | CSS (Tailwind) |
  | Hover tautan | — | underline, tanpa durasi | CSS (@media hover:hover) |
- Layout & mobile: breakpoint min-width 769/801px, 481–800px, max-width 480px; prefers-reduced-motion ada (1 aturan).
- Yang BELUM TERAMATI: tidak ada <h1> di HTML mentah; tidak ada @keyframes dan tidak ada animation shorthand di seluruh CSS (situs statis); ukuran font wordmark blackletter tidak ada di CSS (wordmark berupa SVG).

## §9. ALUR

- Tidak ada form, keranjang, atau checkout.

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang teramati; tampilan mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada footer, tidak ada scroll (pas satu viewport), tidak ada harga, tidak ada gambar/foto/ikon/ilustrasi, tidak ada loader, video, carousel, animasi, dialog cookie, form, atau tombol sign-in; tidak ada halaman about (hanya item nav).

## §12. YANG BELUM PASTI

- Tujuan nyata nav “Design”, “Articles”, dan “& Engineering” TIDAK terverifikasi (tidak diklik — jangan karang path-nya).
- Tautan eksternal (YesCheff, Finy, Deskhq, AMS & SMA, Creative Boom, Behance, Lagosmeet, The Creative Note, Africa.com, Yescheff.co, thetorshe.com, Mail, LinkedIn, Instagram, Medium) tidak diikuti, jadi isinya tidak diketahui.
