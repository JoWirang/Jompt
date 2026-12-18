# PROMPT FINAL — Metrik West

Buat replika 1:1 situs Metrik West (https://metrikwest.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Carousel testimoni berubah kartu tengah | Scroll | Carousel "POWERED BY Metrik West" menampilkan kutipan tengah yang berbeda di tampilan berbeda (Magical, lalu incident.io, lalu OpenAI, lalu Perplexity), kartu tetangga terlihat sebagian di sisi | slide 400ms, autoplay delay 4500ms (Swiper .cs-cards-swiper, inline JS) | Terverifikasi |
| 2 | Gambar pending saat first load, lalu decoded | Load | Di langkah scroll awal 2 gambar pending dan ikon produk kosong/sebagian terlihat; di langkah berikutnya 5 pending; di tampilan akhir 0 pending | Tidak ditiming | Terverifikasi |
| 3 | Reload mengembalikan posisi scroll di footer | Load | Reload dari footer mengembalikan posisi scroll di area footer / testimoni akhir, bukan ke atas halaman | Tidak ditiming | Terverifikasi |
| 4 | Dropdown "Products" / "Resources" di header | Klik | Dropdown header tidak diklik — isi menu tidak terverifikasi | dropdown buka/tutup tanpa transisi di CSS (display:none → display:block) | BELUM terverifikasi |
| 5 | Tab bahasa kode (Node.js, Ruby, Python, Go, PHP, Java, .NET, cURL) | Klik | Tab bahasa kode tidak diklik — panel selain Node.js tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 6 | Tautan "Read more" testimoni | Klik | Tautan "Read more" di kartu testimoni tidak diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Tombol "Get started" / "Talk to an expert" | Klik | Tombol hero tidak diklik — tujuan dan perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | FAQ pricing "What's a connection?" expand/collapse | Klik | Pertanyaan FAQ tidak diklik — jawaban dan perilaku expand tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Tombol "View pricing" / "Schedule a call" | Klik | Tombol di halaman pricing tidak diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Loader / spinner | Load | Tidak ada loader atau spinner yang terlihat di homepage maupun subpage | tidak ada elemen loader/spinner di HTML mentah ('loader' hanya nama file script prism-autoloader / hs-script-loader) | TIDAK ada |
| 11 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog, consent banner, atau pop-up yang muncul di kunjungan ini | elemen #consent-banner ADA di HTML mentah (role=dialog, 'We use cookies for analytics and advertising'), tidak tampil saat observasi; tanpa aturan transisi di CSS yang diunduh | TIDAK ada |
| 12 | Video hero | Load | Tidak ada video yang terlihat memutar di hero | 0 <video> di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 6 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://metrikwest.example — dicek terminal 27 Nov 2026, homepage 265.152 byte, CSS 4 file, total 108.934 karakter (workos-new.65f4ad67e93f3e3fe0aa02f6.b6283e263.opt.min.css 56.019 byte; workos-new.shared.5a462fab0.min.css 34.730 byte; swiper-bundle.min.css 16.493 byte; tippy.min.css 1.700 byte) + 6 blok `<style>` inline.
- Font: Aeonik, Feature Deck / Feature Deck Condensed, IBM Plex Mono, Inter, Untitled Sans. Tidak ada file woff2 di HTML mentah (font dimuat via Webflow).
- Warna token: --brand-purple #6363f1; --dark-accent #23f0c3; --brand-3 #d8d9fa; --dark #121212 (varian gelap).
- Prompt box / elemen utama: tidak ada prompt box. H1 `.hero-heading` font-size 80px desktop (72px / 52px / 10.7vw di breakpoint kecil), letter-spacing -.07em, line-height 1.05. Nav `.nav` position:relative (bukan sticky/fixed). Container max-width 1200px.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Carousel testimoni (.cs-cards-swiper) | slide 400ms, autoplay delay 4500ms | — (Swiper) | inline JS: `new Swiper(swiperEl, { speed: 400, autoplay: { delay: 4500 } })` |
| Logo strip "TRUSTED BY" (.circuit-logos-track-inner) | marquee 15 detik linear infinite | linear | inline `<style>`: `animation: marquee-horizontal 15s linear infinite` |
| Dropdown link hover | background-color 0,15 detik | — | CSS: `.dropdown-link { transition: background-color .15s }` |
| Transisi umum | color 0,15 detik / 0,2 detik; background-color 0,1–0,2 detik; opacity 0,3 detik; transform 0,2 detik | ease / ease-out | CSS workos-new (transition shorthand) |
| Spinner | 0,8 detik linear infinite (spin); 1 detik linear infinite (swiper-preloader-spin) | linear | CSS: `animation:.8s linear infinite spin`; swiper `swiper-preloader-spin 1s infinite linear` |
| Elemen #consent-banner | tanpa aturan transisi di CSS yang diunduh | — | elemen ADA di HTML mentah (role=dialog, "We use cookies for analytics and advertising"), tidak tampil saat observasi |
- Layout & mobile: breakpoint max-width 479 / 767 / 991px; radius tersering 8px (14×), lalu 4px / 10px / 100px; font-size tersering 14px (31×), 16px, 18px.
- Yang BELUM TERAMATI: tidak ada elemen loader/spinner visual di HTML mentah ("loader" hanya nama file script prism-autoloader / hs-script-loader); 0 `<video>` di HTML mentah; tab bahasa kode, tombol hero, FAQ pricing dan tombol pricing tidak punya nilai durasi di CSS/HTML homepage (halaman /pricing tidak diinspeksi terminal); dropdown buka/tutup tanpa transisi di CSS (display:none → display:block).
