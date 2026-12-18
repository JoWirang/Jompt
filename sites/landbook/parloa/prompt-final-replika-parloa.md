Bangun ulang website OrbitDesk Co agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Dialog "Privacy Settings" muncul di tengah, halaman diredupkan, tetap di tengah saat scroll | Load / scroll | Dialog putih di tengah viewport di homepage dan kelima subpage; tetap centred saat scroll | Tidak ditiming | Terverifikasi |
| 2 | Chat mock-up hero berganti isi antar load | Load | Percakapan pertama ("I think I've been charged twice…", "Resolved • 32 sec") berganti ke percakapan kedua setelah reload ("ETA of my delivery", "Resolved • 46 sec") | Tidak ditiming | Terverifikasi |
| 3 | Strip logo pelanggan berubah antar load | Load | Fever di load pertama berganti SwissLife setelah reload | Tidak ditiming | Terverifikasi |
| 4 | Counter interaksi AI naik | Otomatis | 2,254,931,372 menjadi 2,254,934,820 antar load | Tidak ditiming | Terverifikasi |
| 5 | Counter statistik count-up dari 0 | Scroll / load | Nilai tertangkap di awal animasi ("00%", "0X", "0") sementara page text memberi nilai akhir; gerakan menghitung tidak ditiming | text-in 1120 ms (1,12 detik) cubic-bezier(0.14,0.875,0.33,0.915), delay 0,7 detik (SectionJacket reveal, 08ae7c974a96f3aa.css) | Terverifikasi |
| 6 | Header TIDAK sticky | Scroll | Header hilang setelah scroll ke bawah dan muncul lagi setelah scroll ke atas | Tidak ditiming | Terverifikasi |
| 7 | Carousel testimoni "Trusted by leading brands" bergeser | Klik | Kontrol "Next" TIDAK diklik; hanya slide pertama (Waterfield Tech) yang terlihat aktif | Tidak ditiming | BELUM terverifikasi |
| 8 | Statistik About: nilai akhir count-up | Load | Keempat nilai tertangkap 0 ("000+", "$000M+", "000+", "0.0 billion+") — nilai akhir TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Loader / spinner saat load | Load | Tidak ada loader atau spinner | tidak ada elemen loader di HTML mentah (hanya 'scriptLoader' di config JSON) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 2 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://orbitdeskco.example — dicek terminal 27 Nov 2026, homepage 1.065.863 byte, CSS 14 file, total 322.298 karakter (terbesar 08ae7c974a96f3aa.css 227.534).
- Font: Season Serif (display/H1) + Exposure30 / "Exposure[+20]" (serif) + Geist (sans) + Geist Mono; file woff2 GeistVF, GeistMonoVF, SeasonSerifUprightsVF.
- Warna token: #1f1c1b (teks, 99×), #fff, #f5f4f0 (latar krem), #f52 (oranye aksen, 20×), #2d2724, #ebe9e1.
- Prompt box / elemen utama: H1 .HazeHomeHero_title__mHu9z Season Serif 2,25rem (36px) / 3,375rem (54px) ≥1024px; hero video .HazeMedia_video opacity 0 → transition opacity 0,26 detik cubic-bezier(.14,.875,.33,.915).
- Durasi & easing:
  | reveal text-in | 1120 ms (1,12 detik) | cubic-bezier(0.14,0.875,0.33,0.915) (--ease-out) | 08ae7c974a96f3aa.css |
  | reveal split-text-in | 1,5 detik | --ease-out | + stagger 75ms per kata |
  | reveal separator-in | 1120 ms | --ease-out | 08ae7c974a96f3aa.css |
  | reveal cascade-up-in | 1120 ms | --ease-out | + stagger 0,12 detik per anak |
  | reveal fade-only-in | 1120 ms | --ease-out | 08ae7c974a96f3aa.css |
  | token durasi | 60ms (xs) / 110ms (sm) / 260ms (md) / 480ms (lg) / 920ms (xl) / 1120ms (xxl) | — | 08ae7c974a96f3aa.css |
  | transisi umum | 110–480 ms | --ease-out | 08ae7c974a96f3aa.css |
  | spinner | 4 detik | linear infinite | Spinner_spin |
- Layout & mobile: breakpoint 320 / 768 / 1024 / 1280 / 1440 / 2200px; H1 36px HP / 54px ≥1024px; radius tersering 6px (34×); prefers-reduced-motion ada (14 aturan).
- Yang BELUM TERAMATI: 1 `<video>` hero ADA di HTML mentah (parloa-hero-01-web-dark30.mp4, muted + loop + playsInline, TANPA atribut autoplay) — observasi browser mencatat latar hero sebagai foto diam; video kemungkinan diputar via JS; tidak ada baris §8A video di batch ini, status tidak diubah. Dialog "Privacy Settings" adalah Usercentrics CMP — durasi kemunculannya tidak ada di CSS OrbitDesk Co. Rotasi chat mock-up hero, strip logo, dan counter naik digerakkan JS — tidak ada durasi di CSS. Tidak ada elemen loader di HTML mentah (hanya "scriptLoader" di config JSON). Nilai About (§8A baris 8) tidak dipetakan dari CSS homepage.
