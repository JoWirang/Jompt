# Spesifikasi Replika — Alder Systems 86 (#818)

- **Sumber:** Lapa
- **URL asli:** https://aldersystems86.example
- **Judul halaman (tab browser):** Alder Systems 86 Biotechnologies – Next Generation Protein Sequencing Company
- **Tanggal observasi:** 28 Nov 2026 (Agot, observasi visual langsung via browser + inspeksi terminal)
- **Slug folder:** `lapa/Alder Systems 86/`

## 1. Gambaran umum

Situs Next.js untuk Alder Systems 86 Biotechnologies, perusahaan protein sequencing. Latar putih dominan, teks abu gelap #2C2D32, aksen oranye-merah #F74117. Tipografi besar dan rapat, aliran vertikal satu kolom dengan section yang terpisah rapi. Loader abu-abu "Alder Systems 86//bio" (0%) muncul >10 detik di load pertama, lalu hilang setelah scroll; saat reload mencapai 100% dalam ~5 detik.

## 2. Struktur halaman (index)

1. **Header**: navigasi "Technology", "About Us", "Careers", "Contact Us".
2. **Hero**: headline "Next generation protein sequencing"; H1 "Protein Sequencing by Expansion (ProSE™)". Tombol "Contact Us" dan "Learn More". Huruf amino-acid bergeser vertikal saat scroll dan figur hero berubah.
3. **Technology**: H2 "Introducing ProSE™"; section pinned dengan stage 1–3 yang berputar / zoom saat scroll:
   - Stage 1 — SAMPLE PREPARATION
   - Stage 2 — MOLECULAR EXPANSION
   - Stage 3 — READ THE CODE
   Tabel perbandingan ProSE vs metode lain.
4. **About**: H2 "Alder Systems 86 Biotechnologies"; strip nomor paten yang bergeser horizontal saat scroll; berita/pers 2025 termasuk Nature dan Nature Biotechnology.
5. **Stats**: 100M; 10x; 20,000; 8; 4.5x faster; 2x more; 100x coverage; 80% accuracy.
6. **Careers**: H2 "Careers"; tombol "View Job"; 6 peran:
   - Head of IT
   - Manufacturing Engineering Manager
   - Scientific Communications Lead
   - Software Engineer, Controls
   - Staff Software Engineer, Controls
   - Test Development Engineer
7. **Gambar full-screen** "THE NEXT GREAT CHAPTER IN PROTEOMICS" — dibangun sebagai panel berlabel.
8. **Contact**: H2 "Contact" dan "Get in Touch!". Alamat: 200 E 6th St, Suite 2E, Austin, Texas 78701, USA. Email: hello@aldersystems86.example dan hello@aldersystems86.example. Sosial: LinkedIn, X, YouTube, Instagram.
9. **Footer**: link Technology, About Us, Careers, Contact Us, Privacy Policy, Terms of Service; "© 2025 Alder Systems 86 Biotechnologies"; "Subscribe to our mailing list".
10. **Press**: nama saja — Matthew S., Vivien Marx, Lena. Teks kutipan TIDAK dibangun.

## 3. Halaman sub (pricing / about / blog / contact / careers)

Kelima sub-path menampilkan 404 yang IDENTIK: H1 "404 Error", H2 "Oops... Page Not Found", tombol "Go to Home". Header dan footer tetap tampil. Dibangun persis seperti itu.

## 4. H1 per halaman

| Halaman | H1 |
|---|---|
| index | Protein Sequencing by Expansion (ProSE™) |
| pricing | 404 Error |
| about | 404 Error |
| blog | 404 Error |
| contact | 404 Error |
| careers | 404 Error |

## 5. Warna, font, ukuran (terukur dari HTML/CSS mentah)

- Latar: #ffffff / #E8E9F5; teks: #2C2D32; sekunder: #383B3E; aksen: #F74117.
- Font: "fontPrimary" (file woff2, weight 400 dan 500), fallback Arial.
- Ukuran teks di CSS: 1.2–3.4rem; hero besar 7rem; satu aturan 19rem. Radius: 100%, 0.4rem, 0.5rem, 1rem, 9999px.
- Breakpoint: min-width 768 / 1024 / 1280 / 1440. Prefers-reduced-motion: tidak ada aturan.

## 6. Video / iframe / gambar

- 1 tag `<video>` di HTML mentah (loop, muted, autoplay, playsInline; sumber mp4 di onrender.com) — tidak teramati di konten halaman browser. Di build, video diganti panel berlabel; konflik dicatat di §12.
- 0 `<iframe>`. 0 "cookie" di HTML mentah; tidak ada cookie banner.
- Gambar: 0 pending di semua cek kecuali 1 pending di homepage saat load pertama, hilang setelah scroll. Gambar dibangun sebagai panel berlabel, bukan `<img>`.
- Catatan: 404 /pricing sempat memunculkan flag 1 gambar unavailable "image004.png" tetapi bubble-ring tetap terlihat — transient; TIDAK dibangun sebagai gambar hilang.

## 7. Cookie / harga

- Tidak ada cookie banner. Tidak ada harga yang ditampilkan. 5 kemunculan "USD" di HTML mentah semuanya berada di dalam data JSON job board yang tertanam (rentang gaji, mis. $111,725–$161,900, Berkeley, CA) — bukan harga yang terlihat; TIDAK dibangun, dicatat di §12.

## 8. Animasi

### §8A

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Loader load pertama ("Alder Systems 86//bio" 0%) | lebih dari 10 detik (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | Loader reload (mencapai 100%) | sekitar 5 detik | tidak tercatat | terverifikasi |
| 3 | Huruf amino-acid bergeser vertikal + figur hero berubah | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 4 | Section Technology pinned (stage 1–3) | scroll-driven (pinned) | tidak tercatat | terverifikasi |
| 5 | Strip nomor paten (scroll horizontal) | scroll-driven (horizontal) | tidak tercatat | terverifikasi |
| 6 | Transisi umum (CSS) | 0.55 / 0.8 / 0.9 detik | cubic-bezier(.68,-.55,.27,1.55) | terverifikasi |
| 7 | Transisi clip-path (CSS) | 0.45–0.9 detik | cubic-bezier(.77,0,.18,1) | terverifikasi |
| 8 | Animasi arrowBounce (CSS) | 1.5 detik / 2 detik | cubic-bezier(.785,.135,.15,.86) / ease-in-out | terverifikasi |
| 9 | Animasi rotation / rotate (CSS) | 1 detik / 0.7 detik | linear / ease-in-out | terverifikasi |
| 10 | Video di HTML mentah (1 tag video) | loop, autoplay (terverifikasi di HTML mentah) | tidak tercatat | terverifikasi |

- **§8A: 9V / 1B / 0X — filled 13/20**
- Nilai terminal: keyframe arrowBounce (1.5s cubic-bezier(.785,.135,.15,.86); 2s ease-in-out infinite), rotate .7s ease-in-out forwards, rotation 1s linear infinite; keyframe lain: arrowRoll, arrowRollDown, arrowRollLeft, arrowRollRight, float, link, link-test, rotateFull, scrollDownAnimation. Transisi terbanyak: cubic-bezier(.68,-.55,.27,1.55) 34×; clip-path .45–.9s cubic-bezier(.77,0,.18,1) 12×. Duration class: duration-300, duration-500 (masing-masing 1×).

## 9. Perbedaan / catatan

- Loader dibangun sebagai overlay abu-abu "Alder Systems 86//bio" dengan counter persen yang naik hingga 100% dalam ~5 detik lalu menghilang (nilai reload; load pertama >10 detik dicatat di §8A).
- Testimoni/press: hanya nama (Matthew S., Vivien Marx, Lena); teks tidak ditulis ulang.
- Strip paten: nomor paten digeser horizontal mengikuti scroll (CSS animation, bukan konten yang diinventarisasi — strip dibangun sebagai elemen visual berlabel).
- Gambar full-screen "THE NEXT GREAT CHAPTER IN PROTEOMICS" dibangun sebagai panel berlabel.

## 10. File yang dibangun

`spesifikasi-glyphic.md`, `prompt-final-glyphic.md`, `laporan-beda-glyphic.md`, `index.html`, `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html`, `style.css`, `script.js`.

## 11. Sumber & konflik

- Laporan inspeksi visual batch 164 (observasi Agot, 28 Nov 2026).
- Inspeksi terminal: homepage 225,629 byte; 2 file CSS Next.js (55,267 + 2,101 byte = 57,368 karakter); 1 `<h1>` ("Protein Sequencing by Expansion (ProSE™)"); 1 `<video>` loop muted autoplay (mp4 onrender.com); 0 `<iframe>`; 0 "cookie"; 0 "loader"; 5 "USD".
- Konflik: 1 tag `<video>` ada di HTML mentah tetapi tidak teramati di konten halaman browser — build mengikuti observasi browser (panel berlabel). 5 "USD" di HTML mentah berada di data JSON job board tertanam (rentang gaji) dan tidak terlihat di browser — tidak dibangun.
