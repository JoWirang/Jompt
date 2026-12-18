# PROMPT FINAL — Forma Studio Nine

Buat replika 1:1 situs Forma Studio Nine (https://formastudionine.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Foto-foto ter-pin / parallax saat scroll | Scroll | Foto tampak bergerak lebih lambat dari scroll dan tetap terlihat sementara caption-nya bergerak — efek pinned / parallax; judul hero juga ter-crop perlahan, bukan hilang dengan kecepatan scroll normal | tidak ada position:sticky / animation-timeline di CSS; parallax digerakkan JS (inline transform translate3d, 424 kemunculan; transition:none pada item) | Terverifikasi |
| 2 | Judul hero ter-crop perlahan saat scroll | Scroll | Kata-kata judul raksasa ter-crop dan bergerak keluar tampilan saat scroll, tetapi lebih lambat dari scroll itu sendiri di langkah-langkah awal | judul bukan H1 (span generik, font-size 25vw); gerakan crop digerakkan JS, tanpa durasi di CSS | Terverifikasi |
| 3 | Overlay halftone bertitik di foto Williamsburg Bridge | Scroll | Satu screenshot foto Williamsburg Bridge menampilkan overlay halftone bertitik | tidak ada 'halftone'/'dotted' di HTML/CSS; overlay kemungkinan aset gambar, bukan CSS | Terverifikasi |
| 4 | Reveal foto Brighton Beach melalui siluet | Scroll | Satu screenshot foto Brighton Beach Station menampilkan siluet wanita yang di dalamnya terisi adegan platform berbeda, seolah foto berikutnya terungkap melalui figur | tidak ada aturan reveal di CSS; transisi digerakkan JS (inline transform) | Terverifikasi |
| 5 | Layar judul penutup terlihat sekali di tengah scroll | Scroll | Layar judul hitam besar yang sama ("Forma Studio Nine / in / New Forma Studio Nine") terlihat sekali selama scroll, di antara tampilan potret | tidak ada aturan durasi di CSS untuk layar judul penutup; digerakkan JS | Terverifikasi |
| 6 | Pasangan foto-caption di tengah galeri dan grid | Scroll | Bagian tengah galeri dilewati dalam batch scroll berulang dengan hanya screenshot akhir tiap batch yang tercatat — pasangan foto-caption untuk foto di tengah galeri dan grid tidak dikonfirmasi satu per satu di screenshot | Tidak ditiming | BELUM terverifikasi |
| 7 | Tata letak strip footer di bawah judul penutup | Scroll | Tidak dapat dipastikan apakah baris kredit membentuk strip footer terpisah di bawah judul penutup — di bagian bawah halaman (tombol End) yang terlihat terakhir adalah potret About | Tidak ditiming | BELUM terverifikasi |
| 8 | Judul hero sebagai H1 / elemen sticky | Load | Page text mencantumkan kata-kata judul sebagai elemen generik tanpa level heading; tidak ada H1 yang tercantum untuk homepage | 0 <h1> di HTML mentah (judul = span generik, font-size 25vw); tidak ada position:sticky di CSS | BELUM terverifikasi |
| 9 | Loader / splash screen | Load | Tidak ada loader, cookie dialog, atau pop-up yang terlihat saat pertama load maupun reload | tidak ada elemen loader di HTML mentah (satu-satunya 'loader' adalah scriptLoader di JSON Next.js) | TIDAK ada |
| 10 | Cookie dialog | Load / Scroll | Tidak ada cookie dialog yang terlihat | 0 'cookie' di HTML maupun CSS | TIDAK ada |
| 11 | Pop-up / modal | Load / Scroll | Tidak ada pop-up yang terlihat | tidak ada elemen modal/pop-up di HTML mentah (0 role=dialog, 0 'modal', 0 'popup') | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 3 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://formastudionine.example — dicek terminal 27 Nov 2026. Homepage 1.208.567 byte. 1 file CSS eksternal (Next.js, 10.270 karakter) + 361 blok <style> inline (715.855 karakter, styled-jsx) = total 726.125 karakter.

Font: Charter, Optician-Sans, standard-book (woff2 dari cdn.cntrl.site); varian AUTHENTIC Sans / Bagnard / BluuNext / Cooper Hewitt / EBGaramond di CSS. Judul hero bukan H1 (span generik, font-size 25vw).

Warna token: tidak ada token warna hex di CSS (warna dominan dari foto; teks hitam/putih).

Prompt box / elemen utama: situs dibangun di CNTRL (no-code builder); foto diposisikan inline (top/left + transform translate3d, transition:none); 0 <h1>, 0 <video>, 0 position:sticky, 0 animation-timeline di CSS.

Durasi & easing:

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Slider kontrol (.ControlSlider-module__sliderItems, transform) | 0.3s | ease-in-out | CSS |
| Transisi warna/latar generik | 0.2s / 0.3s | ease-in-out | CSS |
| Transisi opacity generik | 0.2s | linear, delay 0.1s | CSS |
| Spinner Splide (.splide__spinner) | 1s | linear infinite (splide-loading) | CSS (hanya aturan library; tidak ada elemen spinner di HTML) |

Layout & mobile: breakpoint min-width 1024px vs 0–1023px; judul 25vw; foto full-bleed.

Yang BELUM TERAMATI: efek parallax/pinned dan reveal foto digerakkan JS (inline transform, 424 kemunculan translate3d; tidak ada aturan durasi di CSS); overlay halftone tidak ada di HTML/CSS (kemungkinan aset gambar); tidak ada elemen loader di HTML mentah (satu-satunya "loader" adalah scriptLoader di JSON Next.js); 0 "cookie" di HTML maupun CSS; tidak ada elemen modal/pop-up di HTML mentah (0 role=dialog, 0 "modal", 0 "popup").
