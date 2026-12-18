# PROMPT FINAL — Harbor Clinic East

Buat replika 1:1 situs Harbor Clinic East (https://harborcliniceast.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header sticky di semua posisi scroll | Scroll | Header ("Menu" kiri, wordmark "on · œ · ra" tengah, pill "Join" kanan) tetap terlihat di atas viewport di setiap langkah scroll | Tidak ditiming | Terverifikasi |
| 2 | Header berubah warna mengikuti latar | Scroll | Teks header putih di atas hero hitam, berubah menjadi hitam di atas section terang di bawahnya | Tidak ditiming | Terverifikasi |
| 3 | Gambar besar tampil hitam/placeholder lalu termuat | Load / Scroll | Area gambar besar sempat tampil sebagai kotak hitam solid atau placeholder garis diagonal, lalu termuat belakangan (mis. foto couples di "Couples work" dan "About us", gambar retreat) | Tidak ditiming | Terverifikasi |
| 4 | Fade-in kolom teks "About us" | Scroll | Kolom teks di kanan foto bangku pada section "About us" TIDAK terbaca di screenshot (area tampak hitam, hanya pill "Learn more" yang terlihat), padahal copy-nya ada di page text — mekanisme fade-in tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 5 | Menu navigasi "Menu" dibuka | Klik | Menu header TIDAK diklik saat observasi — isi navigasi di balik menu TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 6 | Durasi layar hitam pertama saat load | Load | Tangkapan pertama setelah buka homepage adalah layar hitam; tidak bisa dipastikan apakah itu loader atau hero hitam itu sendiri, dan durasinya tidak terukur | Tidak ditiming | BELUM terverifikasi |
| 7 | Animasi fade-in / parallax lain saat scroll | Scroll | Tidak ada gerakan fade-in atau parallax lain yang terukur jelas di screenshot; tidak bisa dikesampingkan dari foto diam | Tidak ditiming | BELUM terverifikasi |
| 8 | Loader / splash screen | Load | Tidak ada spinner, progress bar, teks loader, atau layar loading yang terbaca saat load pertama maupun reload | Tidak ada | TIDAK ada |
| 9 | Cookie dialog / banner | Load | Tidak ada banner cookie, dialog persetujuan, atau pop-up apa pun yang muncul di homepage maupun kelima path | Tidak ada | TIDAK ada |
| 10 | Pop-up / modal | Load / Scroll | Tidak ada pop-up newsletter, modal, atau dialog lain yang muncul selama observasi | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 4 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://harborcliniceast.example — dicek terminal 27 Nov 2026, homepage 363.902 byte, CSS 0 file eksternal, 5 blok <style> inline, total 174.602 karakter.
- Font: BB Modern Pro Regular + Bureau Grot Book + Bureau Grot Cond Light + Inter (woff2 Framer).
- Warna token: #fff (60×), #000 (42×) dominan; aksen teal #39e2b4, #4dbded, #48ede1, #3dd1c7.
- Prompt box / elemen utama: tidak tercatat (tidak ada form/prompt box; hero wordmark split "on · œ · ra").
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Semua gerakan | tidak ada animation/transition/@harborcliniceast di CSS (0 kemunculan) | — | 5 blok <style> inline |
  | Transisi default | tidak tercatat (tidak ada --default-transition-duration) | — | CSS inline |
- Layout & mobile: breakpoint Framer 810px / 1200px / 1400px; font-size tersering 18px, lalu 24px / 20px; H1 TIDAK ada di HTML mentah (konsisten dengan observasi: tidak ada H1 di homepage); container max-width 1199px / 1399px.
- Yang BELUM TERAMATI: semua durasi gerakan (tidak ada nilai di CSS — semua gerakan digerakkan JS/Framer); 2 <video> di HTML mentah (loop + muted + playsinline, TANPA autoplay, preload="none") — observasi browser tidak mencatat video; tidak ada baris §8A video, status tidak diubah; 0 elemen loader/spinner/cookie/dialog di HTML mentah.
