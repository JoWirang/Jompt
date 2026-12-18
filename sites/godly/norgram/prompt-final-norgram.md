# PROMPT FINAL — Loom Works Collective

Buat replika 1:1 situs Loom Works Collective (https://loomworkscollective.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | First load dan reload dimulai layar putih kosong | Load | Screenshot pertama saat first load maupun reload adalah halaman putih kosong seluruhnya; konten muncul di tampilan berikutnya. Tidak ada wording loader atau spinner yang terlihat | gambar mulai visibility:hidden + opacity:0, fade-in 0,4 detik ease-in-out saat .ready; 0 elemen loader di HTML mentah dan CSS | Terverifikasi |
| 2 | Gambar "Even Realities" berubah antar tampilan | Scroll | Gambar besar di kolom kiri berbeda antar screenshot tanpa klik: awalnya dua pria berkacamata, lalu close-up bingkai kacamata hitam di latar abu-abu, lalu foto dua pria di luar ruangan | fade gambar opacity 0,4 detik ease-in-out (img.svelte-rarqyh, saat .ready) | Terverifikasi |
| 3 | Kolom kanan hitam bergerak N1–N5 saat scroll, kolom kiri tetap | Scroll | Saat scroll ke bawah, panel hitam kanan bergerak naik melewati N1 sampai N5 sementara kolom kiri tetap pada "Even Realities" | panel kanan digerakkan JS saat scroll; tanpa aturan transition/animation untuk panel di CSS | Terverifikasi |
| 4 | News cards hilang setelah reload | Load | Tumpukan news card di kanan atas ada sebelum reload; setelah reload hanya barcode graphic dan teks intro yang terlihat, tanpa news card dan tanpa tombol "Close" | tumpukan kartu .item transition top/transform 0,6 detik cubic-bezier(.87,0,.13,1) delay 0,1 detik; dot status blink 1,5 detik step-end infinite | Terverifikasi |
| 5 | Sub-page: blank putih dulu, lalu "404" pixelated raksasa setelah sekitar 5 detik | Load | Setiap sub-page pertama menampilkan halaman putih kosong hanya dengan "Loom Works Collective®" di kiri atas; setelah sekitar 5 detik muncul "404" hitam pixelated raksasa di tengah halaman putih | Tidak ditiming | Terverifikasi |
| 6 | Tombol "read more" / "+" / panah carousel work | Klik | Tombol tidak diklik — tujuan dan perilakunya tidak terverifikasi | tombol .trigger/.svelte-6wtx2y dan .svelte-7486io tanpa aturan transition di CSS (all:unset) | BELUM terverifikasi |
| 7 | Tombol "Close" news card | Klik | Tombol "Close" tidak diklik — perilakunya tidak terverifikasi | tombol Close (button.svelte-1rbicyv) tanpa aturan transition di CSS | BELUM terverifikasi |
| 8 | Tautan LinkedIn / Instagram / email / telepon | Klik | Tautan tidak diklik — tujuan dan perilakunya tidak terverifikasi | tautan tanpa aturan transition di CSS | BELUM terverifikasi |
| 9 | Work items lain (17 item) hanya page text | Load | Hanya "Even Realities" yang terlihat legible di screenshot; 17 item lain hanya ada di page text dan TIDAK dibangun sebagai section terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Konten di bawah atas sub-page | Load | Sub-page hanya dilihat di atas saja; konten di bawah atas tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 11 | Loader text / spinner | Load | Tidak ada loader text, spinner, atau progress indicator yang terlihat legible | 0 'loader' di HTML mentah dan CSS | TIDAK ada |
| 12 | Cookie dialog / pop-up | Load | Tidak ada cookie banner, consent text, atau tombol cookie yang terlihat | 0 'cookie' di HTML mentah dan CSS | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 5 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://loomworkscollective.example — dicek terminal 27 Nov 2026, homepage 60.281 byte, CSS 2 file SvelteKit, total 22.979 karakter (0.x39Z5BJD.css 21.665 + canvas-logo.u5oeJMHw.css 1.314) + 1 blok <style> inline 637 karakter.
- Font: 'Helvetica Now Display - Medium/Regular' + 'PS Times Trial'. 0 woff2 di HTML mentah.
- Warna token: #fff, #000, #cecece, #777, #f5f5f5, merah #ff0000 (dot status kartu berita).
- Prompt box / elemen utama: tidak ada prompt box. 0 <h1> di HTML mentah (headline hero "Forming Essentials" adalah <p class="text-large title">, font-size 16px inline, bukan H1); breakpoint utama min-width 700px / 1200px.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Fade gambar galeri | opacity 0,4 detik | ease-in-out | img.svelte-rarqyh (saat .ready) |
| Tumpukan kartu berita | top/transform 0,6 detik, delay 0,1 detik | cubic-bezier(.87,0,.13,1) | .item.svelte-17mkev |
| Dot status kartu berita | 1,5 detik step-end infinite | step-end | .status blink 1.5s |
- Layout & mobile: breakpoint min-width 700px (53×) / 1200px (32×), max-width 425px; prefers-reduced-motion 0 aturan; radius tersering 2px, 4px; font-size tersering 12px, 10px, 13.5px.
- Yang BELUM TERAMATI: 0 <video>, 0 <h1>, 0 'cookie', 0 'loader' di HTML mentah dan CSS; hanya 3 aturan transition di seluruh CSS (opacity .4s gambar; top/transform .6s kartu berita; width .2s tweakpane UI); panel kanan N1–N5 digerakkan JS saat scroll (tanpa aturan transition/animation untuk panel di CSS); sub-page 404 (~5 detik menurut observasi browser) tidak diinspeksi terminal — hanya homepage; 0 setTimeout di HTML homepage.
