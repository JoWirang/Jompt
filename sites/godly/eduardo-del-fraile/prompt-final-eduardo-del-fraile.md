# PROMPT FINAL — Freja Lind Works

Buat replika 1:1 situs Freja Lind Works (https://frejalindworks.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Gambar tile atas sebagian belum termuat saat first load (area abu-abu), lalu tampil | Load | Saat first load, tile atas sebagian belum termuat: area placeholder abu-abu di mana gambar belum muncul, dengan 3 gambar dilaporkan pending; tile tengah dan kanan atas yang awalnya abu-abu lalu tampil termuat di tampilan berikutnya | opacity .35s, transform .6s cubic-bezier(.25,.46,.45,.94) (.cover-poster) | Terverifikasi |
| 2 | Gambar di tampilan termuat setelah scroll pertama (5 decoded, 1 pending, lalu 0 pending) | Scroll | Setelah scroll pertama, gambar yang terlihat termuat (5 decoded, 1 pending, lalu 0 pending di tampilan berikutnya) | opacity .35s/.4s, transform .6s cubic-bezier(.25,.46,.45,.94) (.cover-poster) | Terverifikasi |
| 3 | Header ikut scroll menjauh (tidak fixed) | Scroll | Header terlihat di atas halaman tetapi tidak terlihat di screenshot yang sudah di-scroll ke bawah — header ikut scroll bersama halaman, bukan tetap menempel | header position:fixed; sembunyi transform .4s cubic-bezier(.16,1,.3,1) (.is-hidden translateY(-100%)) | Terverifikasi |
| 4 | Reload mengembalikan posisi scroll ke atas, tile pertama tidak berubah | Load | Reload mengembalikan posisi scroll ke atas; URL, judul tab, header, dan proyek pertama tidak berubah, dengan tile pertama yang sama "MAHOU PAPÁ MAMÁ", "VIRGEN EXTRA" dan "IA ÓPTICA" | Tidak ditiming | Terverifikasi |
| 5 | Tombol filter "BRANDING", "PACKAGING", "PRODUCT" | Klik | Tombol filter tidak diklik — tujuan dan perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 6 | Tile proyek (97 tile) | Klik | Setiap tile proyek tidak diklik — tujuan dan perilakunya tidak terverifikasi | view-transition cover 180ms cubic-bezier(0.76,0,0.24,1) (astroFadeIn/Out) | BELUM terverifikasi |
| 7 | Tautan "ABOUT" / "CONTACT" di header | Klik | Tautan header tidak diklik dari homepage — tujuannya tidak terverifikasi | color .2s, opacity .2s, filter .2s (.nav-link) | BELUM terverifikasi |
| 8 | Tombol "Cambiar tema" | Klik | Tombol "Cambiar tema" tercantum di struktur halaman tetapi tidak terlihat di screenshot footer — posisi di layar dan perilakunya tidak terverifikasi | peel width/height .4s cubic-bezier(.16,1,.3,1); ikon opacity .3s (display:none ≤768px) | BELUM terverifikasi |
| 9 | Tautan "Aviso legal" | Klik | Tautan "Aviso legal" tidak diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Konten di bawah atas halaman /about | Load | Halaman /about hanya dilihat di atas saja; "150 International Design Awards" dan heading "Awards", "Selected clients", "Interviews & Talks" muncul di struktur halaman di bawah atas dan TIDAK terverifikasi secara visual | Tidak ditiming | BELUM terverifikasi |
| 11 | Loader / spinner | Load | Tidak ada loader text, spinner, atau splash screen yang muncul saat first load maupun reload | 0 'loader' di HTML mentah | TIDAK ada |
| 12 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog yang muncul | 0 'cookie' di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 6 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://frejalindworks.example — dicek terminal 27 Nov 2026, homepage 378.883 byte, CSS 0 file eksternal (99 blok `<style>` inline di HTML), total 248.098 karakter.
- Font: Circular (CircularStd-Bold / CircularStd-Book, woff2 di /fonts/).
- Warna token: #1a1a1a, #515151, #ddd, #fff, #000 (paling sering di CSS inline).
- Prompt box / elemen utama: tidak ada prompt box. Header `.header` position:fixed top:0, transition transform .4s cubic-bezier(.16,1,.3,1); `.is-hidden` translateY(-100%) — header disembunyikan saat scroll-down. Tombol tema `.peel` (aria-label "Cambiar tema") position:absolute top:0 right:0; `.peel-wrap` transition width/height .4s cubic-bezier(.16,1,.3,1); `.peel-icon` opacity .3s; `.peel` display:none ≤768px.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Header sembunyi saat scroll | 0,4 detik | cubic-bezier(.16,1,.3,1) | .header transition transform .4s; .is-hidden translateY(-100%) |
| Cover video tile (hover) | transform 0,6 detik; opacity 0,35 detik | cubic-bezier(.25,.46,.45,.94) | .cover-video transition |
| Cover poster tile | opacity 0,35/0,4 detik; transform 0,6 detik | cubic-bezier(.25,.46,.45,.94) | .cover-poster transition |
| Tautan nav (.nav-link) | 0,2 detik | — (color/opacity/filter .2s) | .nav-link transition: color .2s, opacity .2s, filter .2s |
| Tombol tema (peel) | 0,4 detik; ikon 0,3 detik | cubic-bezier(.16,1,.3,1) | .peel-wrap width/height .4s; .peel-icon opacity .3s |
| View-transition root | 0,12 detik | ease | ::view-transition-old/new(root) animation-duration .12s |
| View-transition cover tile | 180ms | cubic-bezier(0.76,0,0.24,1) | ::view-transition-old/new(cover-*) astroFadeIn/Out 180ms |
- Layout & mobile: grid portofolio 3 kolom (grid-template-columns: 1fr 1fr 1fr); breakpoint ≤768px / ≤900px / ≤1024px; header padding 34px desktop / 18px (media query); easing tersering cubic-bezier(0.76,0,0.24,1) 776×.
- Yang BELUM TERAMATI: 52 `<video>` di HTML mentah (muted+loop+playsinline, TANPA atribut autoplay — diputar JS, kemungkinan saat hover; observasi browser tidak memastikan foto vs video); 0 `<h1>` di HTML mentah (konsisten dengan observasi); 0 'cookie' dan 0 'loader' di HTML mentah; durasi filter BRANDING/PACKAGING/PRODUCT tidak ada aturan transition sendiri di CSS (hanya .nav-link .2s); durasi reload/scroll-restore tidak ada di CSS.
