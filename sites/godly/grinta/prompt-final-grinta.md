# PROMPT FINAL — Haven Supply One

Buat replika 1:1 situs Haven Supply One (https://havensupplyone.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Kartu hero pucat lalu ter-render penuh | Load / Scroll | Kartu-kartu toko klub di hero tampak pucat/faded di tampilan pertama dan lebih jelas di tampilan berikutnya; setelah scroll 0 gambar pending | kartu hero tanpa aturan animasi/transisi di CSS (mosaic grid statis); pucat→jelas hanya proses load gambar, tanpa nilai durasi di CSS | Terverifikasi |
| 2 | Gambar pending lalu decoded saat scroll | Load | Saat load pertama 13 gambar homepage dilaporkan pending; di akhir scroll 0 pending dan tidak ada gambar yang tetap kosong | 13 gambar tanpa atribut loading di HTML mentah; tanpa aturan fade gambar di CSS | Terverifikasi |
| 3 | Reload mempertahankan posisi scroll di bawah | Load | Reload dari bawah mempertahankan posisi scroll di section "Solution" dan footer, bukan ke atas halaman | posisi scroll setelah reload digerakkan browser (scroll restoration); tanpa nilai durasi di CSS | Terverifikasi |
| 4 | Kartu merah 404 ter-render setelah pending | Load | Di /blog bagian bawah kartu merah 404 masih abu-abu/kosong dengan 1 gambar pending saat capture; kartu yang sama ter-render penuh di /contact | kartu merah 404 tanpa aturan animasi/transisi di CSS; render hanya proses load gambar, tanpa nilai durasi di CSS | Terverifikasi |
| 5 | Menu "Solutions" dan "Login" | Klik | Keduanya tampil sebagai tombol menu dan tidak diklik — tujuan dan menu yang dibukanya tidak terverifikasi | menu Solutions/Login dibuka via aria-expanded (display block/none, tanpa aturan transition di CSS); dikendalikan JS Stimulus (action_menu) | BELUM terverifikasi |
| 6 | Tombol "Request demo" / "Request a demo" | Klik | Tombol tidak diklik — tujuannya tidak terverifikasi | tombol .btn transition durasi default 150ms cubic-bezier(.4,0,.2,1) | BELUM terverifikasi |
| 7 | Tombol "See a demo" dan "Contact us" di /pricing | Klik | Tombol tidak diklik — tujuannya tidak terverifikasi | tombol .btn transition durasi default 150ms cubic-bezier(.4,0,.2,1) (stylesheet site-wide; sub-page /pricing tidak diinspeksi terminal) | BELUM terverifikasi |
| 8 | Tautan lowongan di /careers | Klik | Tautan lowongan "Product Engineer Ruby on Rails (F/H)" tidak diklik — tujuannya tidak terverifikasi | tautan lowongan .btn transition durasi default 150ms cubic-bezier(.4,0,.2,1) (stylesheet site-wide; sub-page /careers tidak diinspeksi terminal) | BELUM terverifikasi |
| 9 | Tautan footer dan ikon sosial | Klik | Semua tautan footer dan ikon sosial tidak diklik — tujuannya tidak terverifikasi | tautan footer .navigation a transition color (durasi default 150ms) | BELUM terverifikasi |
| 10 | Loader / spinner | Load | Tidak ada loader atau spinner yang terlihat di homepage maupun sub-page | 0 elemen loader di HTML mentah; keyframe loader-1/2/3 ada di CSS tapi tidak dipakai aturan animation mana pun; 0 animate-spin/animate-pulse di HTML mentah | TIDAK ada |
| 11 | Cookie dialog / consent banner | Load | Tidak ada cookie dialog atau banner consent yang muncul | 0 'cookie' di HTML mentah dan CSS | TIDAK ada |
| 12 | Pop-up / modal | Load | Tidak ada pop-up atau modal yang muncul selama observasi | 0 elemen modal/dialog di HTML mentah; keyframe g-action_modal hanya definisi komponen di CSS (tidak dipakai di homepage) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 5 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://havensupplyone.example — dicek terminal 27 Nov 2026, homepage 49.455 byte, CSS 3 file, total 388.611 karakter (common-bvpSjeIe.css 168.278 + components-DcREbW0D.css 180.922 + homepage-556uWbom.css 39.411).
- Font: tema --theme-font "GT Eesti Display", Helvetica, sans-serif; display --font-uppercase "Kapra Neue"; --font-anton "Anton Regular"; --font-handwritten "Golden Hopes"; default --font-sans system stack. Tidak ada woff2 di HTML mentah.
- Warna token: hitam --color-black-100 #262d31, --color-black-80 #44525a; merah --color-red-100 #ff514f, --color-red-200 #ce4a49; abu --color-gray-200 #e5e8e9; putih #fff.
- Prompt box / elemen utama: header .g-homepage--navigation-header (nav pill .g-homepage--navigation-nav position:fixed pada @havensupplyone width>=64rem; header sendiri position:relative); H1 font Anton Regular, text-5xl 2.25rem (36px) / text-6xl 3rem (48px) desktop; container max-width 1200/1400px.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Transisi default (Tailwind) | 150ms | cubic-bezier(.4,0,.2,1) (--default-transition-duration:.15s) | CSS |
  | Tombol .btn | durasi default 150ms | cubic-bezier(.4,0,.2,1) | CSS |
  | Tautan footer .navigation li a | transition color, durasi default 150ms | — | CSS |
  | Tombol nav demo (max-width) | .3s | — | CSS |
  | Duration classes | 150 / 200 / 300 | — | CSS |
  | Keyframe loader-1/2/3, shimmer, spin, pulse | hanya definisi | — | CSS (tidak dipakai aturan animation mana pun) |
- Layout & mobile: breakpoint width>=40rem / 48rem / 64rem / 80rem / 96rem; grid hero grid-cols-1 / md:grid-cols-5 / lg:grid-cols-2 / lg:grid-cols-3; prefers-reduced-motion: reduce ada (9 aturan); radius tersering 2147483647px (pill penuh, 29×) lalu .25rem.
- Yang BELUM TERAMATI: durasi render gambar hero (mosaic .club-mosaic grid statis, tanpa aturan animasi/transisi di CSS — pucat→jelas hanya proses load gambar); durasi buka menu Solutions/Login (dibuka via aria-expanded, display block/none, tanpa aturan transition di CSS; dikendalikan JS Stimulus action_menu); nilai durasi spesifik tiap tombol sub-page (stylesheet site-wide; sub-page /pricing dan /careers tidak diinspeksi terminal).
- Temuan vs observasi browser: H1 di HTML mentah berbahasa Prancis — "Gérez vos boutiques, packs et commandes club depuis un seul outil" — sedangkan observasi browser mencatat H1 Inggris "CONNECT AND SCALE YOUR TEAMWEAR BUSINESS WITH A SINGLE PLATFORM" (kemungkinan varian lokal/JS; dicatat, tidak diubah). 0 <video>, 0 'cookie', 0 'loader', 0 'modal', 0 'dialog' di HTML mentah; 0 animate-spin/animate-pulse di HTML mentah; keyframe g-action_modal hanya definisi komponen di CSS (tidak dipakai di homepage).
