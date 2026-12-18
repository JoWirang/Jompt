# PROMPT FINAL — Note & Type 22

Buat replika 1:1 situs Note & Type 22 (https://notetype22.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Announcement bar marquee menggulir | Load / Scroll | Bar hitam di atas menggulir/mengulang frasa; tombol “Pause motion” di kanan; bar menjauh saat scroll | 30 detik, linear infinite — announcement bar (.message-bar-content, animation: scroll-messages 30s linear infinite) | Terverifikasi |
| 2 | Header tidak sticky | Scroll | Header terlihat di atas dan langkah scroll pertama, tidak terlihat di sebagian besar screenshot tengah | 0.3 detik, ease-in-out — header hide/show saat scroll (transition: transform .3s ease-in-out, background-color .3s ease-in-out) | Terverifikasi |
| 3 | Cookie banner pill gelap bawah-tengah | Load | Pill gelap + tautan Privacy Policy + tombol Decline / Allow all; tetap terlihat di semua halaman termasuk di atas footer | 0.36 detik, cubic-bezier(0.22, 1, 0.36, 1) — cookie banner masuk (animation: gm-cookie-banner-in 0.36s both) | Terverifikasi |
| 4 | Panel kontak auto-open di /contact | Load | /contact redirect ke homepage + panel kontak terbuka otomatis (tidak ditutup) | Tidak ditiming | Terverifikasi |
| 5 | Daftar Work berulang/looping | Load | Tujuh nama proyek muncul dua kali di page text (presentasi berulang/looping) | Tidak ditiming | Terverifikasi |
| 6 | Tombol “Pause motion” marquee | Klik | TIDAK diklik — perilaku tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Tautan nav / kartu proyek / “About Us” / industri / layanan | Klik | TIDAK diklik — tujuan tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Newsletter “Subscribe” | Klik | TIDAK diklik — perilaku tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Tombol 404 “Home” / “Site Map” | Klik | TIDAK diklik — tujuan tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Tombol back-to-top (panah atas) | Klik | TIDAK diklik — perilaku tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 11 | Loader / splash screen | Load | Tidak ada loader yang terlihat di tampilan yang diambil | tidak ada page loader di HTML mentah — yang ada hanya spinner AJAX 1 detik (rotate-loader) untuk filter proyek (.ajax-loader, .loading-projects) | TIDAK ada |
| 12 | Pop-up / modal lain | Load / Scroll | Tidak ada pop-up/modal lain selain banner cookie dan panel kontak | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 5 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://notetype22.example — 27 Nov 2026. Homepage 563.759 byte (HTTP 200). 4 file CSS tema sendiri (theme.css 116.925, cookie-banner.css 5.831, ab-footer.css 3.986, ab-industries.css 3.110 karakter) + 5 blok <style> inline (92.434 karakter). Total CSS 222.279 karakter. File CSS plugin Gravity Forms (basic/theme-components/theme.min.css) TIDAK diunduh — stylesheet pihak ketiga untuk form, bukan animasi situs. Tidak ada file CSS yang gagal diunduh.
- Font: PP Mori + Signifier-Light (woff2 terkonfirmasi).
- Warna token: gm-black #030303, gm-light-tan #F7F5ED, gm-ide-green #242D29, gm-sky #B3D6D3, gm-chartreuse #DBE976, gm-gray #999791, gm-dark-green #00534E, latar panel kontak #e8e4d7.
- Prompt box / elemen utama: H1 di HTML mentah: `<h1 class="sr-only">Branding & Websites</h1>` (judul hero visual memakai utility lg:text-size-h1: 120px, line-height 1.1, letter-spacing -2.4px, font-weight 300 @ ≥1024px). Announcement bar: `.message-bar-content{animation:30s linear infinite scroll-messages}`. Header: `header.header{transition:transform .3s ease-in-out,background-color .3s ease-in-out}`, `.hidden{transform:translateY(-100%)}`. Cookie banner: `.gm-cookie-banner` fixed bottom (max-width 760px), `animation: gm-cookie-banner-in 0.36s cubic-bezier(0.22, 1, 0.36, 1) both`. Panel kontak: `#contact-panel{position:fixed;top:0;right:0;width:760px;max-width:90vw;...;display:none}` — tanpa transisi di CSS (muncul via toggle display). Video: 8 `<video class="portfolio-slide-video" muted loop playsinline preload="none" data-gm-autoplay>` (4 unik, diduplikasi).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber CSS/HTML |
  |---|---|---|---|
  | Announcement bar | 30 detik | linear infinite | animation: scroll-messages 30s (.message-bar-content) |
  | Header hide/show | 0.3 detik | ease-in-out | transition: transform .3s ease-in-out, background-color .3s (.header) |
  | Cookie banner masuk | 0.36 detik | cubic-bezier(0.22, 1, 0.36, 1) | animation: gm-cookie-banner-in 0.36s both |
  | Hero rise | 0.7 detik | cubic-bezier(.22, 1, .36, 1) | animation: gm-hero-rise .7s backwards |
  | Judul section rise | 0.9 detik | cubic-bezier(.22, 1, .36, 1) | animation: gm-fp-heading-rise .9s delay .2s |
  | Marquee (fp / logo / industri) | 40 detik | linear infinite | fp-marquee-scroll / logo-marquee-scroll / industry-marquee-scroll 40s |
  | Marquee lain | 60 detik | linear infinite | marquee-scroll 60s |
  | Pulse / heartbeat | 2 detik / 1.3 detik | ease-in-out | pulse 2s; sp-heartbeat 1.3s delay .9s ×2 |
- Layout & mobile: breakpoint min-width 1024px, max-width 959/960px, 767.98px. Panel kontak z-index 10000, header 9997, cookie banner 9990.
- Yang BELUM TERAMATI: transisi buka panel kontak (tidak ada transisi di CSS — display toggle); durasi looping daftar Work (video data-gm-autoplay, digerakkan JS); tidak ada page loader (yang ada hanya spinner AJAX 1 detik rotate-loader untuk filter proyek). Tidak ada nilai yang di-inventarisasi.
