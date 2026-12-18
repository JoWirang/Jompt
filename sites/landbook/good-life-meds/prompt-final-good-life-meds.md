# PROMPT FINAL — Northcare Lab

Buat replika 1:1 situs Northcare Lab (https://northcarelab.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header pill sticky saat scroll | Scroll | Header pill gelap tetap terlihat di atas di setiap screenshot scroll | nav .navigation position:sticky top:0; transisi umum 0.3s | Terverifikasi |
| 2 | Frame video hero berubah | Load | Frame video hero berubah antar screenshot (wide yoga/stretching saat load pertama; close-up wajah setelah reload) | video hero muted+playsinline, TANPA autoplay di markup (src diisi JS); placeholder fade opacity 0.3 detik linear | Terverifikasi |
| 3 | Reload: intro state H1-only lalu hero kembali | Reload | Segera setelah reload hanya H1 di latar krem yang terlihat (tanpa header, video, atau kartu produk); pada observasi berikutnya hero lengkap kembali | hero title/video/button mulai opacity:0 (data-load-*), fade-in digerakkan JS; placeholder video transition opacity 0.3 detik linear | Terverifikasi |
| 4 | Spinner video testimonial tengah | Load | Kartu video testimonial tengah menampilkan spinner loading melingkar di latar abu-abu dalam dua screenshot berturut-turut | spinner 0.8 detik linear infinite (spin) | Terverifikasi |
| 5 | Announcement bar tidak sticky | Scroll | Announcement bar hitam terlihat di atas halaman dan tidak terlihat di screenshot scroll di bawah hero | announcement bar tanpa position sticky di CSS (hanya .navigation sticky top:0) | Terverifikasi |
| 6 | Marquee footer "Find your treatment" bergerak | Load | Baris footer berulang dan terpotong di tepi kanan, konsisten dengan marquee bergerak, tapi arah dan durasi tidak diukur | marquee footer 30 detik linear infinite (translateX; play-state paused di CSS, dijalankan JS) | BELUM terverifikasi |
| 7 | Dropdown navigasi header | Klik | Menu dropdown header tidak dibuka — daftar itemnya hanya ada di page text | dropdown nav translate 0.6 detik cubic-bezier(0.32,0.72,0,1), opacity 0.2 detik ease-out | BELUM terverifikasi |
| 8 | Kartu slider di luar viewport pertama | Klik | Kartu produk di luar viewport pertama (mis. Ozempic, Zepbound, Mounjaro, Glutathione, Slim Shot, Vitamin B12, NAD+ Nasal Spray) hanya ada di page text, tidak terlihat di screenshot | slider produk GSAP (durasi di JS; hanya --slider-gap 0.8rem di CSS) | BELUM terverifikasi |
| 9 | Jawaban FAQ 2–5 | Klik | Jawaban FAQ selain yang pertama collapsed di screenshot; teksnya hanya ada di ekstraksi page text | accordion FAQ grid-template-rows 0.6 detik cubic-bezier(0.625,0.05,0,1); ikon rotate 0.6 detik | BELUM terverifikasi |
| 10 | Tab Health Guide selain Weight Loss | Klik | Tab Sexual Health, Daily Wellness, dan Hair tidak diklik — isinya tidak terverifikasi | tab Health Guide .w-tab-pane display:none (tanpa transisi di CSS) | BELUM terverifikasi |
| 11 | Video testimonial memutar saat Play diklik | Klik | Tombol play tidak diklik; video testimonial tidak terlihat memutar | video testimonial muted+loop+playsinline, TANPA autoplay di markup (src kosong, diisi JS) | BELUM terverifikasi |
| 12 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog dan tidak ada pop-up yang terlihat selama scroll homepage maupun di sub-halaman | tidak ada elemen dialog cookie di HTML mentah (hanya script atribusi _fbc); 0 'cookie' di CSS | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 6 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northcarelab.example — dicek terminal 27 Nov 2026, homepage 254.400 byte, CSS 3 file, total 254.340 karakter (+ 3 blok <style> inline, 2.635 karakter). Catatan: dua dari tiga file adalah file Slater yang sama dari dua URL berbeda (14.527 vs 16.298 byte).
- Font: PP Neue Montreal (Regular/Medium/Bold, woff2) + Geistmono; body Helvetica Neue/Ubuntu/Verdana.
- Warna token: cream #fffef8, dark-cream #f8f7f0, grey #323232, heading-grey #222, body-grey #54514a, stroke-grey #d6d6d6.
- Prompt box / elemen utama: nav .navigation position:sticky top:0, z-index 995; video hero .bunny-bg__video muted+playsinline (tanpa autoplay, src diisi JS); H1 .hero-heading 6vw.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Transisi umum | 0.3s | linear / ease | CSS Webflow |
  | nav-dropdown | translate 0.6s, opacity 0.2s | cubic-bezier(0.32,0.72,0,1) (--ease-smooth) / ease-out | CSS |
  | nav-link | opacity 0.2s | ease-out | CSS |
  | Accordion FAQ | grid-template-rows 0.6s; ikon transform 0.6s | cubic-bezier(0.625,0.05,0,1) | .accordion-css, CSS |
  | Marquee footer | 30s | linear infinite (translateX / translateXreverse; play-state paused di CSS, dijalankan JS) | [data-css-marquee-list], CSS |
  | Spinner | 0.8s | linear infinite (spin) | CSS |
  | View-transition antar halaman | move-in / move-out 0.3s | ease-in both | ::view-transition-old/new, CSS |
  | Bunny placeholder video | opacity 0.3s | linear | CSS |
  | pbDot / pbPulse / pbShine | 1.6s / 2.6s / 5s | ease-in-out / ease-out / ease-in-out infinite | CSS |
- Layout & mobile: H1 6vw desktop (≈115px @northcarelab), 8vw tablet, 12vw ≤479px (≈47px @northcarelab); breakpoint max-width 991/767/479px; radius tersering 50% (11×), lalu 2.4px; font-size tersering 16px (22×).
- Yang BELUM TERAMATI: durasi reveal hero (data-load-* opacity:0, digerakkan JS); durasi slider produk (GSAP, hanya --slider-gap 0.8rem di CSS); durasi tab Health Guide (.w-tab-pane tanpa transisi di CSS); dialog cookie (tidak ada elemen di HTML mentah, hanya script atribusi _fbc).
