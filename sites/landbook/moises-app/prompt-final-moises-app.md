# PROMPT FINAL — PulsePlay Nine

Buat replika 1:1 situs PulsePlay Nine (https://pulseplaynine.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Marquee announcement bergerak horizontal | Load | Teks marquee bergeser posisinya antar screenshot | marquee 20 detik linear infinite (animate-marquee-faster, inline animation-duration:20s) | Terverifikasi |
| 2 | Countdown "ENDS IN" berubah | Load | Countdown berubah dari "09d 16h 04m" menjadi "09d 16h 03m" antar capture | countdown digerakkan JS (perubahan per menit); tidak ada durasi di CSS | Terverifikasi |
| 3 | Hero carousel (foto + panah + dot) | Load | Foto hero dan visual phone berubah antar capture; panah kiri/kanan dan tiga dot carousel terlihat di beberapa tampilan | video hero autoplay+loop+muted+playsInline terverifikasi; slide Swiper transition all 0.3 detik ease-out (aktif + delay 0.3 detik) | Terverifikasi |
| 4 | Counter "Trusted by" berubah nilai | Load | Counter terbaca "+79,912,289", "+79,704,099", dan "+79,200,000" di capture berbeda — tampak menganimasi / live-updating | counter digerakkan JS (section_5_count-up); durasi tidak ada di CSS/HTML mentah | Terverifikasi |
| 5 | Frasa berputar di phone mock-up | Load | Frasa berbeda terlihat di capture berbeda: "Change tempos", "Transpose keys", "wherever you are" | frasa berputar tidak ada di HTML mentah (di-render JS); durasi tidak ada di CSS | Terverifikasi |
| 6 | Cookie dialog muncul di halaman live | Load | Dialog cookie terlihat sejak tampilan pertama di homepage dan semua halaman live kecuali /contact 404 | dialog cookie tidak ada di HTML mentah (diinjeksikan JS); 0 "cookie" di CSS | Terverifikasi |
| 7 | Announcement bar sticky saat scroll | Scroll | Announcement bar tetap terlihat di atas saat scroll | announcement bar position:fixed top-0 (terverifikasi di HTML) | Terverifikasi |
| 8 | Copy lengkap "Your Sound, Any Device" | Load | Copy lengkap section ini tidak tampil sebagai plain text di page view | Tidak ditiming | BELUM terverifikasi |
| 9 | Jawaban FAQ yang terpotong | Klik | Tiga jawaban FAQ terpotong di tampilan page view; kelengkapannya tidak terverifikasi | ikon chevron accordion ease-in-out duration-300 (300ms); panel collapse dianimasikan JS (inline opacity/height) | BELUM terverifikasi |
| 10 | Artikel "Load more" di /blog | Klik | Tombol "Load more" tidak diklik — artikel tambahan tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 11 | Header utama sticky | Scroll | Header utama tidak muncul kembali di screenshot scroll; hanya announcement bar yang tetap terlihat | header position:fixed di CSS (top 56px, --announcement-height:56px) | TIDAK ada |
| 12 | Loader / spinner | Load | Tidak ada loader, spinner, atau progress indicator yang terlihat | 0 "loader" di HTML mentah dan CSS (hanya swiper-preloader-spin 1 detik untuk lazy-load gambar carousel) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 7 gerakan. Belum teramati: 3 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://pulseplaynine.example — dicek terminal 27 Nov 2026, homepage 258.561 byte, CSS 5 file, total 264.153 karakter (file terbesar 3cc25ec1e3eaad1d.css 249.696 byte; inline `<style>` 2 blok, 99 karakter).
- Font: Articulat (400/500/600/700; woff2 `ce7a1d98daabcd5e-s.p.woff2` dst., fallback Arial) + Tailwind default sans/mono.
- Warna token: announcement bar `#001B1E`; hero hitam `--color-b-static-black`; teks putih `--color-t-static-white`; `--color-s-neutral-softer` `#fcfcfd4d`.
- Prompt box / elemen utama: header `fixed left-0 top-[var(--announcement-height)] z-50` (`--announcement-height: 56px`); announcement bar `fixed top-0 z-60 w-full` dengan marquee `animate-marquee-faster` + inline `animation-duration:20s`.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Marquee announcement bar | 20 detik | linear infinite | inline `animation-duration:20s` + `--animate-marquee-faster: marquee 20s linear infinite` |
  | Marquee (default / mobile / fast) | 120 detik / 100 detik / 40 detik | linear infinite | `--animate-marquee` / `--animate-marquee-mobile` / `--animate-marquee-fast` |
  | Slide carousel (Swiper) | 0,3 detik (aktif + delay 0,3 detik) | ease-out | `.swiper-slide` `transition:all .3s ease-out` |
  | Fade-in | 1 detik | ease-in forwards | `--animate-fade-in` |
  | Pop | 0,3 detik | ease-in-out | `--animate-pop` |
  | Opacity blink | 1 detik | linear infinite | `--animate-opacity-blink` |
  | Pulse | 2 detik | cubic-bezier(.4,0,.6,1) infinite | `--animate-pulse` |
  | Spin | 1 detik | linear infinite | `--animate-spin` |
  | Waves rotate / reverse-rotate | 10 detik | ease-in-out infinite | `--animate-waves-rotate-motion` / `--animate-waves-reverse-rotate-motion` |
  | Waves drift | 14 detik | ease-in-out infinite | `--animate-waves-drift` |
  | Swiper preloader (lazy-load gambar) | 1 detik | linear infinite | `swiper-preloader-spin` |
  | Search-filter drawer masuk / keluar | 0,25 detik / 0,2 detik | ease-out / ease-in | `search-filter-drawer-enter/exit` |
  | Transisi default | 150ms | (Tailwind default) | `--default-transition-duration:.15s` |
  | Ikon chevron accordion FAQ | 300ms | ease-in-out | `duration-300` inline class |
- Layout & mobile: H1 `text-10` 40px / `sm:text-11` 48px / `md:text-12` 64px / `lg:text-13` 80px; container hero `max-w-[45rem]`; breakpoint 480/640/768/1024/1280/1680/1920px.
- Yang BELUM TERAMATI: countdown "ENDS IN" digerakkan JS (perubahan per menit), durasi tidak ada di CSS; counter "Trusted by" digerakkan JS (`section_5_count-up`), durasi tidak ada di CSS/HTML mentah; frasa berputar phone mock-up ("Change tempos" dll.) tidak ada di HTML mentah (di-render JS); dialog cookie tidak ada di HTML mentah (diinjeksikan JS), 0 "cookie" di CSS; jawaban FAQ lengkap terpotong di page view (tidak diverifikasi terminal).
- Temuan penting (dicatat, tidak diubah sepihak): hero ADALAH `<video>` autoplay+loop+muted+playsInline (poster `site_hero_2025_v3_…`) — observasi browser tidak bisa memastikan foto vs video; section "Your Sound, Any Device" juga memakai `<video>` autoplay+loop+muted+playsInline; header `position:fixed` di CSS (top 56px) padahal observasi tidak melihat header muncul kembali saat scroll — perlu verifikasi ulang Moy.
