Bangun ulang website Hearth & Mill Systems agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Carousel "Yarn & knitting" auto-advance | Otomatis | Slide yang ditampilkan berubah sendiri antar tampilan (Yarn & knitting → Knitwear for colder days → Nordic pattern) tanpa klik | autoplay enabled, slideInterval 5 detik (konfigurasi carousel di RSC payload HTML mentah) | Terverifikasi |
| 2 | Header sembunyi saat scroll bawah, muncul saat scroll atas | Scroll | Header tidak terlihat setelah scroll ke bawah; scroll naik 0,5 halaman dari footer membuat header muncul kembali di atas (tanpa announcement bar) | Tidak ditiming | Terverifikasi |
| 3 | Announcement bar hilang saat scroll | Scroll | Announcement bar hanya di paling atas; sudah hilang setelah scroll 0,5 halaman pertama | Tidak ditiming | Terverifikasi |
| 4 | Hero image loading progresif | Load | Gambar hero pertama pucat/washed out (2 gambar pending), lalu termuat penuh di tampilan berikutnya | Tidak ditiming | Terverifikasi |
| 5 | Dialog cookie muncul saat scroll lalu tetap di tengah | Scroll | Dialog TIDAK terlihat di screenshot pertama; muncul setelah sekitar dua kali scroll 0,5 halaman, lalu tetap fixed di tengah viewport sementara halaman discroll di belakangnya | Tidak ditiming | Terverifikasi |
| 6 | Carousel "Life takes wool" auto-advance | Otomatis | Carousel punya tombol Previous/Next dan slide; autoplay TIDAK teramati secara terpisah untuk carousel ini | autoplay DISABLED, slideInterval 5 detik (konfigurasi carousel di RSC payload HTML mentah) | BELUM terverifikasi |
| 7 | Carousel "Shop by activity" dan "Explore more about Hearth & Mill Systems" auto-advance | Otomatis | Kedua carousel punya tombol Previous/Next; autoplay TIDAK teramati secara terpisah | Tidak ditiming | BELUM terverifikasi |
| 8 | Video di hero (elemen video di page data) | Load | Page data di tab /blog dan /careers mencantumkan elemen Video "Unable to play media." [disabled] sebelum heading hero; TIDAK ADA video yang terlihat diputar di screenshot mana pun — hero menampilkan still image | 0 <video> di HTML mentah homepage (elemen video hanya ada di page data tab /blog & /careers, 'Unable to play media') | BELUM terverifikasi |
| 9 | Loader / spinner bernama | Load | Tidak ada loader, spinner, atau pesan loading bernama yang terlihat | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 3 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://hearthmillsystems.example (redirect dari https://hearthmillsystems.example) — dicek terminal 27 Nov 2026, homepage 1.499.624 byte, CSS 2 file (hearthmillsystems.example 950 karakter + 3unpg15_ft5fd.css 171.835 karakter), total 172.785 karakter (Tailwind v4).
- Font: ABC Marfa Variable (fontSans/fontSerif; file ABCMarfaVariableVF-s.p.2cutnf40tc5kq.woff2 di HTML mentah).
- Warna token: #262524 (tinta, 6x), #f5f5f4, #b4b39c, #ed9766, #ebe9e5, #848484.
- Prompt box / elemen utama: tidak ada form/prompt box; H1 `text-[21px] font-light lg:text-[29.5px]` (21px HP / 29,5px desktop); header `<header class="contents">` (sembunyi/muncul saat scroll digerakkan JS); dialog cookie Cookiebot (script ada di HTML mentah; dialog diinjeksikan JS).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Transisi default | 0.15s | cubic-bezier(.4,0,.2,1) (--default-transition-duration:.15s) | CSS |
  | Duration classes | 200/300/500/700ms | — | CSS |
  | March-x / march-y | 0.7s linear infinite | linear infinite | CSS |
  | Size-attention | 1s | ease-in-out | CSS |
  | Pulse-scale | 2s | cubic-bezier(.4,0,.6,1), infinite | CSS |
  | Accordion-down / accordion-up | 0.2s (var --tw-duration) | ease-out | CSS |
  | Enter / exit | 0.15s (var --tw-duration) | ease | CSS |
  | Carousel "Yarn & knitting" | autoplay enabled, slideInterval 5 detik | — | RSC payload HTML mentah |
  | Carousel "Life takes wool" | autoplay DISABLED, slideInterval 5 detik | — | RSC payload HTML mentah |
- Layout & mobile: H1 21px HP / 29,5px desktop; breakpoint min-width 40/48/64/80/96/112/128rem (640/768/1024/1280/1536/1792/2048px); `prefers-reduced-motion` ada (reduce + no-preference); radius 2147483647px (pill penuh) + .25rem; font-size tersering .8rem/.8125rem, 8–21px, 1.625rem, 2rem, 29.5px.
- Yang BELUM TERAMATI: durasi sembunyi/muncul header dan hilangnya announcement bar saat scroll (JS-driven, tidak ada durasi di CSS); durasi loading progresif hero image; durasi muncul dialog cookie (Cookiebot diinjeksikan JS); carousel "Shop by activity" dan "Explore more about Hearth & Mill Systems" tidak punya konfigurasi autoplay di payload (tetap "Tidak ditiming"); tombol "Pause autoplay" tidak ada di HTML mentah (di-render JS); class animate-march-x/march-y, animate-size-attention, animate-pulse-scale, animate-accordion terdefinisi di CSS tapi TIDAK dipakai di HTML homepage (tidak dipetakan ke §8A).
- Temuan penting: 0 `<video>` di HTML mentah homepage — elemen video yang dicatat observasi ("Unable to play media" [disabled]) hanya ada di page data tab /blog & /careers, bukan di homepage; hero menampilkan still image di semua screenshot, konsisten dengan 0 video ini.
