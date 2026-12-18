# PROMPT FINAL — Traceline Collective

Buat replika 1:1 situs Traceline Collective (https://tracelinecollective.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Capture pertama putih kosong lalu halaman termuat | Load | Capture pertama setelah buka tab masih putih kosong dengan 0 gambar decoded; capture berikutnya menampilkan homepage dengan 4 gambar decoded; tidak ada teks loader yang terlihat | 0 elemen loader di HTML mentah dan CSS; layar putih awal hanya waktu load (21 gambar tanpa atribut loading) | Terverifikasi |
| 2 | Section masuk viewport saat scroll | Scroll | Section-section hanya masuk ke viewport saat scroll; tidak ada durasi atau timing yang diukur | section masuk viewport tanpa aturan animasi/transisi di CSS (0 fade/reveal di main.css); gerakan hanya scroll biasa | Terverifikasi |
| 3 | Reload mempertahankan posisi scroll di footer | Load | Reload dari footer mempertahankan posisi scroll di area footer / tombol "CONTACT US", bukan ke atas halaman; konten tidak berubah | posisi scroll setelah reload digerakkan browser (scroll restoration); tanpa nilai durasi di CSS | Terverifikasi |
| 4 | Gambar ter-decode setelah load | Load | Setelah load selesai 4 gambar HTML ter-decode di tampilan atas maupun setelah reload; tidak ada gambar yang tetap kosong di tampilan yang selesai | 21 gambar tanpa atribut loading di HTML mentah; tanpa aturan fade gambar di CSS | Terverifikasi |
| 5 | Kotak pencarian header | Ketik / Klik | Kotak pencarian "Go on, try our search software" tidak dipakai — hasil pencarian tidak terverifikasi | input.search tanpa aturan transition di CSS (bukan form-control Bootstrap) | BELUM terverifikasi |
| 6 | Tombol "VIEW ALL PRODUCTS" | Klik | Tombol tidak diklik — tujuannya tidak terverifikasi | tombol 'View All Products' (.home-btn a) tanpa aturan transition di CSS (hover hanya ganti warna + italic) | BELUM terverifikasi |
| 7 | Tombol "LEARN MORE" / "EXPLORE TEXIS" / "MORE ABOUT WEBINATOR" | Klik | Tombol tidak diklik — tujuannya tidak terverifikasi | tombol .primary-btn.btn tanpa aturan transition di CSS (hover hanya ganti warna + italic) | BELUM terverifikasi |
| 8 | Tautan "READ MORE CASE STUDIES" / "VIEW ALL" | Klik | Tautan tidak diklik — tujuannya tidak terverifikasi | tautan 'Read More Case Studies' tanpa class dan tanpa aturan transition di CSS (a:hover hanya italic) | BELUM terverifikasi |
| 9 | Tautan footer (Contact Us, Schedule a Demo, Careers, dll.) | Klik | Semua tautan footer tidak diklik — tujuannya tidak terverifikasi | tautan footer a:hover hanya ganti warna, tanpa aturan transition di CSS | BELUM terverifikasi |
| 10 | Loader / spinner | Load | Tidak ada teks loader atau spinner yang terlihat di capture mana pun | 0 'loader' di HTML mentah dan CSS | TIDAK ada |
| 11 | Cookie dialog / consent banner | Load | Tidak ada cookie dialog atau banner consent yang muncul | 0 'cookie' di HTML mentah dan CSS | TIDAK ada |
| 12 | Pop-up / modal | Load | Tidak ada pop-up atau modal yang muncul selama observasi | 0 elemen modal di HTML mentah; aturan modal hanya definisi library Bootstrap (tidak dipakai di homepage); 0 data-toggle di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 5 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://tracelinecollective.example — dicek terminal 27 Nov 2026, homepage 40.466 byte, CSS 2 file, total 156.163 karakter (bundles/main.css 34.963 + bootstrap.min.css 121.200).
- Font: 'Open Sans', sans-serif (Google Fonts); "Helvetica Neue", Helvetica, Arial, sans-serif; mono Menlo/Monaco/Consolas. Tidak ada woff2 di HTML mentah.
- Warna token: biru #3d59a8, #337ab7, #2a3e75; kuning #ffce3a; teks #333; latar #fff, #f5f5f5.
- Prompt box / elemen utama: header position:relative (bukan sticky/fixed); H1 44px (4.4rem, base; ada varian 18px di konteks tertentu); container max-width 960px, padding 0 20px; tombol .btn kuning #ffce3a, radius 22px, 16px/1.6rem, padding 12px 24px.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Tautan nav (ul li a) | .5s | ease | main.css |
  | Nav (tinggi) | height 300ms | ease-in-out | main.css |
  | Ikon (.icon img) | all .2s; hover scale 1.2, transition 1s | ease-in-out / ease | main.css |
  | Kartu artikel (.card__article a) | all .5s | ease | main.css |
  | Carousel Bootstrap (definisi library) | transform .6s, height 300ms | ease-in-out | bootstrap.min.css |
  | Progress bar stripes (definisi library) | 2s linear infinite | linear | bootstrap.min.css |
  | Input .form-control Bootstrap (definisi library) | border-color/box-shadow .15s | ease-in-out | bootstrap.min.css |
- Layout & mobile: breakpoint min-width 768/992/1200px, max-width 767/991px; radius tersering 4px lalu 6px; prefers-reduced-motion tidak ada di CSS.
- Yang BELUM TERAMATI: durasi masuknya section saat scroll (0 aturan fade/reveal/animate di main.css); durasi layar putih awal (0 elemen loader — hanya waktu load); transisi tombol .btn/.primary-btn/.home-btn dan tautan footer (hover hanya ganti warna/italic, tanpa aturan transition di CSS); transisi input.search (tanpa aturan transition di CSS).
- Temuan vs observasi browser: tidak ada yang bertentangan — 0 <video>, 0 'loader', 0 'cookie', 0 'modal', 0 data-toggle di HTML mentah; keyframe progress-bar-stripes hanya definisi library Bootstrap (0 'progress' di HTML mentah); aturan modal/carousel/dropdown/collapse hanya definisi library Bootstrap (tidak dipakai di homepage).
