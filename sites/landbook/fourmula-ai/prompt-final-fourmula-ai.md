# PROMPT FINAL — latticecoretwo.example

Buat replika 1:1 situs latticecoretwo.example (https://latticecoretwo.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Loader putih full-screen dengan persentase 0%→100% | Load | Loader putih penuh layar muncul ~30 detik: persentase di kiri atas mulai 0%, bergerak dengan kelipatan 10% per beberapa detik, hingga 100%; logo "F" di kiri bawah dan spinner di kanan bawah | preloader fixed inset 0 z-9999; spinner .preloader__loader spinStep 1s steps(8) infinite; persentase 0→100% digerakkan JS (tanpa durasi di CSS) | Terverifikasi |
| 2 | Foto tengah loader berganti | Load | Foto tengah loader pada awalnya menampilkan pria di latar hijau, kemudian pria berdiri di dekat pagar | foto tengah loader diganti JS (tanpa durasi di CSS); .preloader__images 16rem×24rem (10.5rem×16rem mobile) | Terverifikasi |
| 3 | Cookie dialog "Cookie settings" kanan bawah | Load | Dialog cookie muncul di kanan bawah dengan teks cookie dan tombol "Accept all", "Settings", "X" ("Close cookies modal"); dialog tetap di tempatnya selama scroll dan reload; menutupi konten kanan bawah | dialog .cookies fixed inset 0 z-999; tombol close transition all .2s; modal max-width 27rem, border-radius 3rem | Terverifikasi |
| 4 | Persentase di header tengah berubah dengan scroll | Scroll | Persentase di pill hitam header tengah berubah 0%, 6%, 13%, 16%, 20%, 21%, 27%, 32%, 33%, 37%, 42%, 44%, 48%, 52%, 55%, 60%, 66%, 72%, 77%, 82%, 86%, 90%, 95%, 96%, 97%, 100% sepanjang halaman — indikator progres scroll | persentase scroll digerakkan JS (tanpa durasi di CSS); menu overlay .menu position fixed, transition all .2s | Terverifikasi |
| 5 | Baris "How It Works" berubah warna (shade) dengan scroll | Scroll | Baris "AI that", "Create Images", "Makes videos", "Stays on-brand" berubah shade (putih/gelap) sesuai posisi scroll; di screenshot awal baris pertama "AI that" putih dan lainnya gelap | .how__bottom-row marquee 24s linear infinite; .how__column columnanima 24s linear infinite; perubahan shade baris digerakkan scroll (JS, tanpa durasi di CSS) | Terverifikasi |
| 6 | Panel step meluncur masuk saat scroll | Scroll | Empat panel langkah meluncur dari bawah dan menetap di urutan: 01 "Add products and brand." (oranye), 02 "AI generates options." (biru-hijau), 03 "Choose ones the best." (biru-ungu-oranye), 04 "Ready-made assets export." (merah-oranye) | panel step meluncur digerakkan JS (Webflow interactions); tidak ada aturan transition/animation untuk panel step di CSS | Terverifikasi |
| 7 | H1 404 muncul kata demi kata, dot "404" terbentuk progresif | Load | Di halaman 404, H1 "Our LatticeCore Two is broken" muncul kata demi kata dengan animasi; gambar "404" besar dari titik-titik hitam terbentuk progresif | H1 404 muncul kata demi kata digerakkan JS (tanpa durasi di CSS); gambar dot-404 loop 311rem (155.5rem mobile), .hero__404__anima 27rem (13.5rem mobile) | Terverifikasi |
| 8 | Daftar lengkap logo "Trusted By" | Load / Scroll | Logo yang terlihat: klaviyo, attentive, yotpo., gorgias; logo lain tampil kosong, pudar, atau tertutup cookie dialog — daftar lengkapnya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Jawaban FAQ | Klik | Enam pertanyaan FAQ ("What is LatticeCore Two?", "How do I use LatticeCore Two?", "Who is LatticeCore Two for?", "How does pricing work?", "What kind of content can I create?", "Do I need design skills?") tampil tertutup (collapsed) — tidak ada jawaban yang terverifikasi karena tidak diklik | FAQ: .faq__content transition all .2s; judul .faq__item-title transition opacity .2s (jawaban tidak dibuka saat observasi) | BELUM terverifikasi |
| 10 | Video di kartu "AI Video Production" dapat diputar | Load | Kartu "AI Video Production" tampil putih/kosong; page text mencatat 3 video "Unable to play media." dan "Video is disabled" — tidak ada video yang terverifikasi dapat diputar | 3 <video class="bg-video"> data-autoplay="true" muted loop playsinline preload="none" di HTML mentah — BERTENTANGAN dengan observasi "Unable to play media", perlu verifikasi ulang Moy | BELUM terverifikasi |
| 11 | Peran kata "Synced" di loader dan ikon jam di header; header sembunyi di footer | Load / Scroll | Kata "Synced" tercatat di page text loader, peran pastinya tidak terverifikasi; ikon mirip jam di header tengah fungsinya tidak terverifikasi; header tetap terlihat setelah sampai footer, tidak tersembunyi | Tidak ditiming | BELUM terverifikasi |
| 12 | Pop-up / modal lain selain cookie dialog | Load / Scroll | Tidak ada pop-up atau modal lain yang terlihat selama observasi | 0 <dialog> di HTML mentah; satu-satunya modal adalah .cookies (cookie settings) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 7 gerakan. Belum teramati: 4 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://latticecoretwo.example diunduh 27 Nov 2026. Homepage 209.393 byte. CSS 1 file, total 102.574 karakter (Webflow shared) + 10 blok `<style>` inline, total 3.461 karakter (di sinilah keyframe marquee, hero-row, spinStep dan preloader berada).
- Font: Sf Pro Display (file OTF: SF-Pro-Display-Medium / Regular).
- Warna token: --mainbg #020108, --secondbg #111, --dots-pattern #1a1a1a.
- Prompt box / elemen utama: tidak ada prompt box. H1 "Your catalog, instantly re-shot." (kelas .u-h1): 5.5rem desktop / 4.5rem / 2.5rem mobile. Tidak ada elemen `<header>` di HTML mentah (header berupa div .header). `3 <video class="bg-video">` dengan data-autoplay="true", muted loop playsinline preload="none" (di-render JS; saat observasi tampil "Unable to play media").
- Durasi & easing:

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Marquee baris How It Works | 24 detik linear infinite | linear | keyframe marquee (.how__bottom-row), CSS inline |
| Kolom How It Works | 24 detik linear infinite | linear | keyframe columnanima (.how__column), CSS inline |
| Hero slider row | 24 detik linear infinite | linear | keyframe hero-row (.hero__slider__row), CSS inline |
| Spinner preloader | 1 detik steps(8) infinite | steps(8) | keyframe spinStep (.preloader__loader), CSS inline |
| Transisi umum | 0,2 / 0,3 detik | cubic-bezier(.25,.46,.45,.94) | all .2s / .3s, background-color .1s / .2s |
| Menu overlay | 0,2 detik | — | .menu transition all .2s, position fixed |
| Cookie close button | 0,2 detik | — | .cookies transition all .2s |
| FAQ content | 0,2 detik | — | .faq__content transition all .2s; judul opacity .2s |

- Layout & mobile: breakpoint 479 / 767 / 991px. Tidak ada aturan prefers-reduced-motion di CSS.
- Yang BELUM TERAMATI: hitungan persentase preloader (~30 detik teramati) digerakkan JS, tanpa durasi di CSS; pergantian foto tengah loader digerakkan JS; persentase scroll header digerakkan JS; perubahan shade baris How It Works digerakkan scroll (JS); panel step meluncur digerakkan JS (Webflow interactions) — tidak ada aturan transition/animation untuk panel step di CSS; kemunculan H1 404 kata demi kata digerakkan JS; logo "Trusted By" tanpa nilai CSS; ikon jam/clock "Synced" tanpa nilai CSS.
