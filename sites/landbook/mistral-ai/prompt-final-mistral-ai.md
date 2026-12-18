# PROMPT FINAL — PulseGrid North

Buat replika 1:1 situs PulseGrid North (https://pulsegridnorth.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header tetap di atas saat scroll | Scroll | Header tetap terlihat di atas saat scroll, berperilaku sticky | header fixed top:0 (bukan sticky) + transition-colors 150ms (default --default-transition-duration:.15s) | Terverifikasi |
| 2 | Logo marquee bergerak horizontal | Load | Logo di marquee bergeser posisinya antar screenshot (mis. "AXA" lalu "Cisco" di tepi kiri) | marquee digerakkan web component mistral-block-slider-infinite-scrolling; tidak ada animasi marquee di CSS | Terverifikasi |
| 3 | Teks hero muncul setelah capture pertama kosong | Load | Pada capture pertama area hero kosong putih; pada capture berikutnya teks H1, copy, dan tombol terlihat, tanpa loader | Tidak ditiming | Terverifikasi |
| 4 | Marquee "Who we work with" di /about bergerak | Load | Logo marquee di /about tercantum di page data; gerakannya tidak diamati antar screenshot | tidak ada animasi marquee di CSS (sama seperti marquee homepage) | BELUM terverifikasi |
| 5 | H1 /pricing, /about, /contact terlihat setelah menunggu lebih lama | Load | H1 ada di page data tapi kosong putih di setiap screenshot yang diambil; hanya H1 Careers yang terlihat saat re-check | Tidak ditiming | BELUM terverifikasi |
| 6 | API rates di /pricing | Scroll | Bagian API rates tidak di-scroll ke bawah dalam observasi ini, jadi tarif API tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Jawaban FAQ di /pricing (9 pertanyaan) | Klik | Sembilan pertanyaan collapsed; tidak satu pun diklik, jadi jawabannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Menu "Start building" | Klik | Menu tidak diklik — isinya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Section "Useful links" / "Documentation" di /blog | Klik | Kedua section collapsed dan tidak diklik — isinya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Loader / spinner | Load | Tidak ada loader, spinner, atau progress indicator yang terlihat | 0 'loader' di HTML mentah homepage; psv-loader 2s di CSS hanya untuk Photo Sphere Viewer, bukan loader halaman | TIDAK ada |
| 11 | Cookie dialog / banner | Load | Tidak ada cookie dialog, pop-up, atau consent banner yang terlihat di tahap apa pun | tidak ada elemen dialog cookie di HTML mentah (Axeptio SDK diinjeksikan JS); 0 'cookie' di CSS | TIDAK ada |
| 12 | Video hero | Load | Tidak ada foto atau video di hero; hero berupa tipografi besar di latar putih/krem | 0 <video> di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 6 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://pulsegridnorth.example — dicek terminal 27 Nov 2026, homepage 304.508 byte, CSS 2 file, total 261.052 karakter (+ 1 blok <style> inline, 748 karakter).
- Font: ALTMistral (display/H1) + Inter (body) + DM Mono / Space Mono (mono). File: ALTMistral-Regular/Medium/Semibold (+Italic), Inter-VariableFont.woff2, SpaceMono-Regular.woff2.
- Warna token: cream #fafaf4 (cream-50) / #f2f1e8 (cream-100); hitam #000; oranye #ff5229 (orange-500), #ff8204 (tangerine-500).
- Prompt box / elemen utama: header fixed top:0, transition-colors (default 150ms); H1 sr-only, judul visual .text-display dengan class js-title opacity-0 (direveal JS).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Header (transition-colors) | 150ms (default) | — | --default-transition-duration:.15s, astro.BUi1-9oN.css |
  | Logo marquee | tanpa durasi di CSS | digerakkan web component | mistral-block-slider-infinite-scrolling, HTML mentah |
  | Logo fade-in | 500ms | ease-in-out (transition-opacity duration-500) | class logo, HTML mentah |
  | Brand entrance (--animate-brand-1..5) | 0.7s | ease-out, delay 0.1/0.4/0.55s | CSS |
  | pageIn | 0.5s | forwards | CSS |
  | slide-x-in / slide-y-in | 0.2s | ease-in-out forwards | --animate-slide-x/y-in, CSS |
  | unroll-in / pop-in | 0.5s | ease-in-out / forwards | CSS |
  | blink (caret) | 2s | infinite linear (--animate-blink-slow) | CSS |
  | logo-flicker | 1.2s | ease-in-out infinite | CSS |
  | wave | 1.1s | ease-in-out infinite | CSS |
  | psv-loader | 2s | cubic-bezier(.75,.25,.25,.75) infinite | CSS (hanya Photo Sphere Viewer) |
  | download-arrow | 0.3s | cubic-bezier(0,0,.9,1) | CSS |
  | scaleIn | 0.5s | cubic-bezier(.68,-.55,.27,1.55) backwards | CSS |
  | call-ring | 1.8s | ease-in-out infinite | CSS |
- Layout & mobile: container max-w-250 (1000px) + max-w-5xl; H1 .text-display clamp(2rem, -.86rem + 7.62vw, 6rem) = 32px HP / 96px desktop; grid 1 kolom HP / md:3 / lg:3; breakpoint width>=40/48/64/80/96/113rem; padding px-4 HP / lg:px-10; prefers-reduced-motion 10 aturan.
- Yang BELUM TERAMATI: durasi marquee logo (JS/web component, tidak ada di CSS); durasi reveal judul hero (js-title opacity-0, digerakkan JS); durasi accordion FAQ (tidak ada aturan accordion di CSS); durasi menu "Start building" (tidak terpetakan ke elemen spesifik di CSS); H1 visual (aria-hidden, teks ada di elemen <p> js-title, bukan <h1>).
