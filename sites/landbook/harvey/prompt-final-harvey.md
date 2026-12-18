# PROMPT FINAL — ClearLedger Co

Buat replika 1:1 situs ClearLedger Co (https://clearledgerco.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Logo strip bergerak | Load | Komposisi baris logo berubah antar screenshot (logo berbeda di tepi kiri/kanan), konsisten dengan strip logo yang bergerak | logo grid: fade opacity 500ms ease-in-out (transition-opacity duration-500); marquee scroll 20/60/120 detik ada di CSS tapi tidak dipakai di HTML homepage | Terverifikasi |
| 2 | Accordion produk auto-advance (Agents → Spaces) | Load | Item accordion yang expanded berubah dari "Agents" ke "Spaces" tanpa klik; ada tombol "Pause auto-advance" | accordion buka/tutup 0,3 detik cubic-bezier(.7,0,.3,1); progress auto-advance 4,5 detik linear | Terverifikasi |
| 3 | Thumbnail video berubah dari hitam menjadi termuat | Load | Thumbnail kartu video awalnya kotak hitam; di tampilan berikutnya sebagian sudah termuat (mis. Repsol, Cuatrecasas, The Adecco Group) | Tidak ditiming | Terverifikasi |
| 4 | Gambar hero masih loading lalu tampil | Load | Saat load pertama gambar hero besar masih loading ("1 pending") dan tampil sebagai placeholder abu-abu pucat; tampilan berikutnya menampilkan mock-up product-interface | durasi hero-content-in tidak ada di CSS (hanya @clearledgerco cih-hero-content-in, tanpa pemakaian); gambar hero adalah <img> (load via JS) | Terverifikasi |
| 5 | Cookie banner muncul saat scroll | Scroll | Cookie banner tidak terlihat di screenshot homepage pertama; muncul saat scroll, di tengah dekat bawah, dan menutupi sebagian testimoni/statistik/keamanan | 0 'cookie' di HTML mentah maupun CSS (banner Transcend diinjeksikan JS) | Terverifikasi |
| 6 | Media "ClearLedger Co II" bergerak / video | Load | Media besar di bawah "Introducing ClearLedger Co II" tetap placeholder abu-abu/hitam kosong di beberapa screenshot — apakah video dan apa isinya tidak terverifikasi | 0 <video> di HTML mentah (media ClearLedger Co II di-render JS) | BELUM terverifikasi |
| 7 | Field form /contact-sales | Load | Panel kanan halaman hanya menampilkan skeleton placeholder abu-abu saat capture — field, label, dan perilaku submit tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Judul lowongan di /careers | Load | Daftar jobs hanya menampilkan "Loading jobs..." saat capture — tidak ada judul lowongan yang terlihat | Tidak ditiming | BELUM terverifikasi |
| 9 | Isi dropdown header (Products / Solutions / Resources / Company) | Klik | Dropdown tampil tertutup — TIDAK diklik, isinya tidak terverifikasi | dropdown content fade-in 0,3 detik cubic-bezier(.7,0,.3,1) (Radix group/content data-state=open) | BELUM terverifikasi |
| 10 | Jawaban FAQ di halaman pricing (help centre) | Klik | Pertanyaan collapsible TIDAK dibuka; jawaban "How much does ClearLedger Co cost?" terpotong di page text — lanjutannya tidak terverifikasi | accordion FAQ buka/tutup 0,3 detik cubic-bezier(.7,0,.3,1) | BELUM terverifikasi |
| 11 | Loader / splash screen | Load | Tidak ada loader bernama, spinner, atau layar loading yang terlihat | 0 'loader' di HTML mentah maupun CSS | TIDAK ada |
| 12 | Pop-up / modal | Load / Scroll | Tidak ada pop-up/modal selain cookie banner | 0 <dialog> di HTML mentah; tidak ada elemen pop-up selain cookie banner (JS) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 5 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearledgerco.example — dicek terminal 27 Nov 2026, homepage 555.681 byte, CSS 7 file Next.js (total 269.982 karakter).
- Font: HarveySansFont (sans), HarveySerifFont (serif).
- Warna token: #0f0e0d, #333f40, #fafaf9, #f7f6f4, #f1efec, #848079, #1a1917, #fff, #000.
- Prompt box / elemen utama: H1 `.text-heading-1` font-size 72px (8xl) / 80px (9xl) / 96px (10xl) per breakpoint; header `<header>` position:fixed, transition-colors-soft 0,3 detik cubic-bezier(.3,.3,.3,1) (--ease-out-soft-in); container max-w-page-width (grid 12 kolom, px-7/8/9/10); logo grid `.CustomerLogoGridSection` (grid 3 kolom HP / 6 kolom md).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Accordion buka/tutup | 0,3 detik | cubic-bezier(.7,0,.3,1) (--ease-in-out) | CSS (--animate-accordion-down/up) |
  | Progress auto-advance accordion | 4,5 detik | linear | CSS + HTML (class autoplay-progress_4.5s_linear dipakai; varian 7,5 detik ada di CSS tapi tidak dipakai) |
  | Dropdown content fade-in | 0,3 detik | cubic-bezier(.7,0,.3,1) | CSS (Radix group/content data-state=open) |
  | Fade-in umum | 0,3 detik | ease-in-out (varian 0,15 detik ease-out) | CSS (--animate-fade-in) |
  | Logo grid cell fade | 500ms | ease-in-out (delay 0) | HTML (transition-opacity duration-500, grid logo) |
  | Marquee scroll | 20 / 60 / 120 detik | linear infinite | CSS (hanya definisi; TIDAK dipakai di HTML homepage — 0 kemunculan class-nya) |
  | CI shimmer | 1,6 detik | linear infinite | CSS (ci-shimmer) |
  | Header transition-colors-soft | 0,3 detik | cubic-bezier(.3,.3,.3,1) | CSS |
  | Default transition | 150ms | (--default-transition-duration:.15s) | CSS |
  | Durasi umum | 150/200/300/400/500ms | ease / ease-in-out / ease-out | CSS (duration classes) |
- Layout & mobile: H1 72px → 80px → 96px per breakpoint; breakpoint min-width 431/768/1025/1100/1106/1445/1730px; radius tersering 4px, 16px, 12px; prefers-reduced-motion 4 aturan.
- Yang BELUM TERAMATI: 0 'cookie' di HTML mentah maupun CSS (cookie banner Transcend diinjeksikan JS); 0 <video> di HTML mentah (media ClearLedger Co II di-render JS); 0 'loader' di HTML mentah maupun CSS; durasi hero-content-in tidak ada di CSS (hanya @clearledgerco cih-hero-content-in, tanpa pemakaian/durasi); durasi marquee logo strip tidak dapat dipetakan (animasi scroll 20/60/120 detik ada di CSS tapi tidak dipakai di HTML homepage); durasi loading thumbnail video / skeleton form / jobs list tidak ada di CSS (JS-rendered).
