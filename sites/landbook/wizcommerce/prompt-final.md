# PROMPT FINAL — VergeCloud West

Buat replika 1:1 situs VergeCloud West (https://vergecloudwest.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Announcement bar marquee bergerak | Load | Bar oranye di atas header menampilkan teks "The 2026 B2B E-Commerce Benchmark Report ~ Download Now" yang berpindah posisi horizontal antar screenshot — bergerak sebagai marquee | 30 detik linear infinite (wiz-scroll) | Terverifikasi |
| 2 | Header sticky | Scroll | Header putih (logo VergeCloud West, menu, Log In, Book A Demo) tetap di atas viewport di setiap langkah scroll | tidak tercatat | Terverifikasi |
| 3 | Announcement bar hilang saat scroll | Scroll | Bar pengumuman oranye hanya terlihat di atas halaman; hilang dari pandangan setelah scroll pertama | tidak tercatat | Terverifikasi |
| 4 | Pop-up modal muncul saat scroll ke FAQ/footer | Scroll | Modal "8 Benchmarks Behind The Best Run Wholesalers" TIDAK ada saat load pertama; muncul sendiri saat scroll mencapai area FAQ/footer, tanpa klik | tidak tercatat | Terverifikasi |
| 5 | Pop-up modal memblokir scroll | Scroll | Selama modal tampil, halaman di belakangnya tidak bisa di-scroll (scroll terkunci); announcement bar dan header tetap terlihat di atas halaman yang meredup | tidak tercatat | Terverifikasi |
| 6 | Pop-up modal hilang setelah reload | Reload | Setelah reload, modal TIDAK muncul lagi di tampilan awal maupun setelah kembali ke atas | tidak tercatat | Terverifikasi |
| 7 | Gambar kartu Resources blank/loading saat pertama tampil | Load | Area gambar kartu artikel Resources tampak sebagai kotak putih kosong saat pertama kali terlihat; browser melaporkan beberapa gambar masih loading saat ditangkap | 1 detik infinite alternate (loadingOpacityAnimation) | Terverifikasi |
| 8 | Dropdown menu header dibuka | Klik | Menu Product / AI Co-Workers / Resources TIDAK diklik saat observasi — isi dropdown TIDAK terverifikasi | 700 ms (--n-menu-open-animation-duration) | BELUM terverifikasi |
| 9 | Tab AI Co-Workers selain "AI Sales Copilot" | Klik | Hanya tab "AI SALES COPILOT" yang terlihat isinya; tab "AI ORDER ENTRY ASSISTANT" dan "AI QUOTING ASSISTANT" TIDAK diklik | 4 detik linear forwards (tabProgress); 0,5 detik ease (tabSlideIn) | BELUM terverifikasi |
| 10 | Accordion Industries selain "Home Furnishing" | Klik | Hanya "Home Furnishing" yang terbuka; "Gift & Accessories", "Food & Beverages", "Furniture", "Industrial" tetap collapsed dan TIDAK diklik | 0,3 detik ease (block-size + ikon rotate) | BELUM terverifikasi |
| 11 | Jawaban FAQ #2–#8 | Klik | Hanya pertanyaan #1 yang terbuka beserta jawabannya; jawaban 7 pertanyaan lain TIDAK terverifikasi | 0,3 detik ease (block-size + ikon rotate) | BELUM terverifikasi |
| 12 | Frame lowongan di /careers | Load | Frame daftar lowongan di halaman careers TIDAK terverifikasi isinya | tidak tercatat | BELUM terverifikasi |
| 13 | Animasi fade-in / count-up saat scroll | Scroll | Tidak ada gerakan fade-in atau count-up yang terlihat jelas di screenshot; tidak bisa dikesampingkan dari foto diam | 1,25 detik (durasi default .animated Elementor) | BELUM terverifikasi |
| 14 | Loader / splash screen | Load | Tidak ada spinner, progress bar, atau layar loading saat load pertama maupun reload | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 7 gerakan. Belum teramati: 6 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://vergecloudwest.example — diperiksa 27 Nov 2026 via curl (terminal). Homepage 447.004 byte. 34 file CSS eksternal, total 1.604.052 karakter. 7 blok `<style>` inline, total 26.512 karakter. Tidak ada situs yang diblokir.

Font: H1 "Recife Text TEST" (serif, widget f6e4735); "General Sans"; "Geist Mono". H1: 58px desktop / 40px / 36px mobile, line-height 68px, letter-spacing -2px, weight 300.

Warna token: announcement bar #ff8f5a (oranye) dengan teks #111111; dot hijau "NEW REPORT" #1fbf5b; hitam #000000; putih #ffffff.

Prompt box / elemen utama: announcement bar min-height 72px (60px mobile), tombol close rotate 90deg saat hover (tanpa durasi terukur di CSS). Hero: 1 `<video class="elementor-video" autoplay loop muted playsinline>` (Home-Page-Hero mp4 via Cloudinary, poster Home-Video-Banner.avif, preload none) — video hero terverifikasi ada di HTML mentah. Header sticky via Elementor (sticky.min.css tanpa nilai transisi).

Durasi & easing:

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Marquee announcement bar (wiz-marquee-track, wiz-scroll) | 30 detik | linear infinite | `<style>` inline |
| Dot hijau "NEW REPORT" (.wiz-live-dot, wiz-pulse) | 1,6 detik | ease-out infinite | `<style>` inline |
| Accordion Industries / FAQ (block-size + ikon rotate) | 0,3 detik | ease | `<style>` inline |
| Tab AI Co-Workers — progress bar (tabProgress) | 4 detik | linear forwards | style.css (hello-elementor-child) |
| Tab AI Co-Workers — konten masuk (tabSlideIn) | 0,5 detik | ease both | style.css (hello-elementor-child) |
| Dropdown menu header dibuka (n-menu) | 700 ms | — (--n-menu-open-animation-duration) | custom.css; varian 500 ms di mega-menu |
| Animasi masuk umum (.animated, default) | 1,25 detik | — (slow 2 detik, fast 0,75 detik) | style.css (hello-elementor-child) |
| Loading gambar (loadingOpacityAnimation) | 1 detik | infinite alternate | CSS tema |
| Shop marquee slider (marqueeUp / marqueeDown) | 50 detik / 60 detik (varian 35/44 detik, 20/28 detik) | linear infinite | style.css (hello-elementor-child) |

Layout & mobile: breakpoint max-width 768px / 767px / 480px / 1100px; lebar widget H1 max-width 650px; container utama Elementor.

Yang BELUM TERAMATI: durasi masuk pop-up modal (popup.min.css tidak memuat transition/animation; durasi default library .animated 1,25 detik tidak terikat pasti ke popup ini); durasi announcement bar hilang saat scroll (digerek JS); durasi sticky header (tidak ada transition di sticky.min.css); isi frame lowongan di /careers.
