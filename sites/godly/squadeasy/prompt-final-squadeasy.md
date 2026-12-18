# PROMPT FINAL — ArcadeNine Plus

Buat replika 1:1 situs ArcadeNine Plus (https://arcadenineplus.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Headline hero dan lettering "squad easy" tampak buram, lalu tajam | Load | Di screenshot pertama, headline hero dan lettering besar "squad easy" tampak buram, dengan mock-up telepon tajam di depannya | elemen hero data-aos fade-up 300/600ms; H1 tanpa data-aos; blur bukan dari CSS (0 'blur' di HTML mentah) | Terverifikasi |
| 2 | Counter "feel better" naik 0% → 79% | Scroll | Statistik "of users feel better in their company" terhitung naik antar capture, dari 0% ke 79% | count-up JS (.js-counter data-count=79); durasi tidak ada di CSS/HTML | Terverifikasi |
| 3 | Counter produktivitas berubah antar capture (+7% di screenshot, 13% di pembacaan teks pertama) | Scroll | Produktivitas terbaca "+7%" di screenshot dan pembacaan teks berikutnya, sementara pembacaan teks penuh pertama memberi "13%" — tidak ada angka final yang dikonfirmasi | count-up JS (.js-counter data-count=7); durasi tidak ada di CSS/HTML | Terverifikasi |
| 4 | Angka donasi +0 → +1.2 juta euro dan CO2 524 → 3280 ton | Scroll | Donasi terhitung naik dari "+0" ke "+1.2" juta euro; CO2 dari "524" ke "3280" ton antar capture | count-up JS (.js-counter data-count=1.2 dan 3280); durasi tidak ada di CSS/HTML | Terverifikasi |
| 5 | Counter tantangan harian 0% → 9% → 70% | Scroll | Pengguna yang menantang diri setiap hari terhitung naik: "0%", lalu "9%", lalu "70%" | count-up JS (.js-counter data-count=70); durasi tidak ada di CSS/HTML | Terverifikasi |
| 6 | Foto section berupa area beige polos saat pertama tiba, lalu tampil | Load | Beberapa foto section tidak terlihat saat pertama tiba — area beige polos besar — dan foto (mis. "beach cleaning", "eco-friendly workshop", "gardener", "stretching", "cyclist", "running woman") terlihat di capture berikutnya | fade-in gambar .8s ease (.lazy opacity 0 → .lazy.loaded opacity 1) | Terverifikasi |
| 7 | Cookie dialog terlihat di kiri bawah homepage | Load | Dialog cookie berbahasa Prancis terlihat di kiri bawah homepage dengan teks persis dan tombol "Détails", "Accepter" (hijau pucat) dan "Refuser" (outlined); tidak ada "X" penutup | tidak ada elemen dialog cookie di HTML mentah (diinjeksikan JS HubSpot) | Terverifikasi |
| 8 | Dropdown navigasi ("Our solution", "Challenges", "Resources", "EN") | Klik | Semua dropdown navigasi tidak diklik — tujuan dan isinya tidak terverifikasi | dropdown height .35s ease-in-out | BELUM terverifikasi |
| 9 | Tombol "REQUEST A DEMO" / "TALK TO US" | Klik | Tombol "REQUEST A DEMO" dan "TALK TO US" tidak diklik — tujuannya tidak terverifikasi | transisi umum .2s ease; tidak ada animasi khusus tombol di CSS | BELUM terverifikasi |
| 10 | Carousel "Previous" / "Next" di "ENGAGE THEM ALL" | Klik | Carousel hanya terlihat di slide pertama yang tampil; slide lain tidak terverifikasi; tombol "Previous"/"Next" tidak diklik | slider Slick (JS); durasi autoplay tidak ada di HTML mentah/CSS | BELUM terverifikasi |
| 11 | Angka "LOYAL CUSTOMERS" dan "MILLION EMPLOYEES ADDICTED" tetap 0 | Scroll | Kedua angka tetap "0" di setiap capture — tidak ada nilai final yang dapat dinyatakan dengan jujur | teks 'LOYAL CUSTOMERS'/'MILLION EMPLOYEES' tidak ada di HTML mentah (di-render JS) | BELUM terverifikasi |
| 12 | Loader / spinner | Load | Tidak ada loader atau spinner yang terlihat | tidak ada elemen loader di HTML mentah ('loader' hanya useNewLoader CTA HubSpot + hs-script-loader) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 7 gerakan. Belum teramati: 4 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://arcadenineplus.example — dicek terminal 27 Nov 2026, homepage 145.174 byte, CSS 17 file, total 155.366 karakter (16 file HubSpot + AOS 2.3.1 dari unpkg).
- Font: Epilogue (woff2, Google Fonts); font-family memakai var --black / --body / --bold / --medium / --regular / --sharpie.
- Warna token: --color-1 #fff, --color-2 #000, --color-3 #adabff, --color-4 #c2ebb8, --color-5 #ea5da3, --color-6 #6fb853, --color-7 #e1c19e, --color-8 #e0493c, --color-9 #7fb6e6, --color-11 #f6f6f6, lime #e4ff60.
- Prompt box / elemen utama: tidak ada prompt box. H1 40px HP / 80px ≥992px (.main-hero-wrapper h1). Header .header position:fixed top:17px left:12px right:12px, backdrop-filter blur(4px), radius 14px, z-index 99999999.
- Durasi & easing:

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Elemen hero (AOS) | 300 / 600ms | ease (AOS) | data-aos fade-up / fade-up-right / fade-up-left, data-aos-duration 300/600, offset 200 |
| Heading section (AOS) | 800ms | ease (AOS) | data-aos fade-up, data-aos-duration 800, offset 250 (.sec-text-postit__heading) |
| AOS default | 400ms | ease | data-aos-duration="400" → .4s di aos.css |
| Gambar lazy-load | 0,8 detik | ease | .lazy opacity 0 → .lazy.loaded opacity 1, transition opacity .8s ease |
| Dropdown nav | 0,35 detik | ease-in-out | .header-nav__wrapper-links transition height .35s ease-in-out |
| Nav / tombol | 0,2 detik | ease | transform .2s ease, opacity .2s ease; burger stroke-dasharray .6s cubic-bezier(.4,0,.2,1) |
| Counter statistik | digerakkan JS | — | .js-counter data-count 79 / 7 / 1.2 / 3280 / 70; durasi count-up tidak ada di CSS/HTML |
| Carousel "ENGAGE THEM ALL" | slider Slick (JS) | — | slick-track di CSS; durasi autoplay tidak ada di HTML mentah/CSS |
| Keyframe lain | 1 detik / 3 detik infinite | ease / — | bounceIn 1s ease, translateY 3s infinite |
- Layout & mobile: breakpoint 768 / 992 / 1280; H1 40px HP / 80px desktop; radius tersering 100px (pill), 14px.
- Yang BELUM TERAMATI: 0 <video> di HTML mentah; tidak ada elemen dialog cookie di HTML mentah (diinjeksikan JS HubSpot, hanya script hs-cookie-banner-scan); teks "LOYAL CUSTOMERS" / "MILLION EMPLOYEES" tidak ada di HTML mentah (di-render JS); durasi count-up dan autoplay carousel tidak ada di CSS/HTML (JS); blur headline bukan dari CSS (0 'blur' di HTML mentah).
