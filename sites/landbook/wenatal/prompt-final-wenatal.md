# PROMPT FINAL — Haven Supply North

Buat replika 1:1 situs Haven Supply North (https://havensupplynorth.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Hero video: frame adegan berubah antar load | Load / Reload | Video hero menampilkan pasangan dan bayi; pose/frame berbeda setelah reload dibanding load pertama | 2 <video> hero autoplay+loop+muted+playsInline terverifikasi di HTML mentah | Terverifikasi |
| 2 | Headline hero berubah antar load | Load / Reload | Load pertama "Two Parents. Full Support For Both."; setelah reload "Two Parents. Two Prenatals." — apakah rotasi timer atau variasi reload tidak terverifikasi | rotasi kata tiap 3,5 detik (default rsHeroRotateIntervalSec, setInterval 3500ms); transisi opacity/transform 0,6 detik ease-in-out (.word-rotate) | Terverifikasi |
| 3 | Header transparan di atas hero menjadi krem dengan wordmark merah gelap saat scroll | Scroll | Header transparan + wordmark putih di atas hero; setelah scroll latar krem + wordmark merah gelap; header tetap di atas di setiap screenshot | header position:absolute di CSS (bukan sticky/fixed); transisi warna/latar nav link 0,3 detik ease-in-out | Terverifikasi |
| 4 | Gambar homepage blank/krem lalu terisi | Scroll | Beberapa gambar besar tampil sebagai area krem/pucat kosong (Black Friday, kartu produk, "Fertility, Reinvented.", "From Me to We."); browser melaporkan gambar masih pending di tiap langkah | gambar loading=lazy (152 gambar); transisi gambar hanya transform 0,3–0,4 detik ease (hover zoom), tanpa fade-in opacity di CSS | Terverifikasi |
| 5 | Carousel blog: judul artikel kedua tampak pucat di samping artikel pertama | Load | Judul kedua tampak sangat pucat, hampir tak terlihat, di samping artikel pertama — konsisten dengan carousel di tengah transisi geser | Tidak ditiming | Terverifikasi |
| 6 | Announcement bar dua pesan dengan kontrol Previous/Next | Load | Bar maroon gelap menampilkan dua pesan; kontrol "Previous announcement" / "Next announcement" terlihat | rotasi pesan tiap 5 detik (data-announcement-speed-sec=5; setInterval(next, speedSec*1000)) | Terverifikasi |
| 7 | Rotasi announcement bar berjalan otomatis dengan timer | Load | Apakah pesan bar berganti otomatis atau hanya lewat kontrol tidak terverifikasi | rotasi otomatis tiap 5 detik (data-announcement-speed-sec=5; setInterval(next, speedSec*1000)) | BELUM terverifikasi |
| 8 | Navigasi carousel produk "1 of 24" | Klik | Carousel TIDAK dinavigasi — produk di luar dua yang terlihat tidak terverifikasi | tidak ada autoplay/interval carousel di HTML mentah (Splide; hanya spinner splide-loading 1 detik di CSS) | BELUM terverifikasi |
| 9 | Opsi "One-time purchase" / "Subscribe & Save" dan tombol "Select options" / "Add" | Klik | Kontrol TIDAK diklik — perilaku dan harganya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Cookie bar muncul tepat saat load pertama di atas halaman | Load | Cookie bar ada di page-text saat load pertama tapi baru terlihat setelah scroll; timing pastinya tidak terverifikasi | cookie bar diinjeksikan JS (Consentmo GDPR app); tidak ada elemen cookie di HTML mentah, tanpa nilai transisi di CSS | BELUM terverifikasi |
| 11 | Loader / spinner | Load | Tidak ada loader atau spinner yang terlihat | tidak ada elemen loader di HTML mentah (keyframe shopify-dash/rotator 1,4 detik hanya di CSS checkout) | TIDAK ada |
| 12 | Pop-up email / diskon | Load / Scroll | Tidak ada pop-up email/diskon yang terlihat | tidak ada elemen pop-up/modal di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://havensupplynorth.example — dicek terminal 27 Nov 2026, homepage 616.692 byte, CSS 13 file, total 70.308 karakter (terbesar style.css 12.611; footer.css 10.634; accelerated-checkout-backwards-compat.css 13.812) + 15 blok <style> inline.
- Font: Cadiz Web (CadizWeb-Regular/Bold/SemiBold .woff2), Rework Micro (ReworkMicro-Semibold .woff2), Simula (Simula-Book .woff2, H1).
- Warna token: maroon #63062e / #6b0f3a (announcement bar, footer), krem #f2ece1, ungu #ac98c8.
- Elemen utama: header `.header{position:absolute;top:0;left:0;z-index:100;width:100%}` (position absolute, BUKAN sticky/fixed); varian `.header--alt{position:relative}`. H1 Simula `font-size:5rem` (50px) / `3,7rem` (37px) di max-width 767px, line-height 1. Ada 2 elemen H1 di HTML mentah (satu `.word-rotate` dengan `data-words="Two Prenatals., Full Support For Both."`).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Default/umum | 0,3 detik | ease-in-out | transisi warna/latar nav link header `.3s ease-in-out`; easing tersering ease-in-out (46x) |
  | Rotasi kata headline hero | tiap 3,5 detik + transisi 0,6 detik | ease-in-out | `setInterval` 3500ms (default `rsHeroRotateIntervalSec`); `.word-rotate{transition:opacity .6s ease-in-out,transform .6s ease-in-out}`, `.is-hidden{opacity:0;transform:translateY(20px)}` |
  | Announcement bar | tiap 5 detik | — | `data-announcement-speed-sec="5"`; `setInterval(next, speedSec * 1000)` di JS inline |
  | Ticker (teks berjalan) | 20 detik | linear infinite | `.ticker.is-animated .ticker__inner{animation:ticker 20s linear infinite}` |
  | Spinner Splide | 1 detik | linear infinite | `animation:splide-loading 1s linear infinite` |
  | Spinner checkout Shopify | 1,4 detik | ease-in-out / linear infinite | `animation:1.4s ease-in-out infinite shopify-dash`, `1.4s linear infinite shopify-rotator` (hanya CSS checkout, bukan homepage) |
  | Gambar (hover zoom) | 0,3–0,4 detik | ease / ease-in-out | `img{transition:transform .3s ease-in-out}` / `.4s ease` |
  | Video hero | autoplay | — | 2 `<video playsinline autoplay loop muted preload="auto">` di HTML mentah (hero couple + 1 lagi); total 5 `<video>` (2 lagi tanpa autoplay, 2 video sosial dengan controls) |
- Layout & mobile: breakpoint max-width 767px / 1023px; radius tersering .4rem (26x) lalu 1rem; font-size tersering 1,3rem (13px, html base 10px) / 1,5rem / 1,4rem.
- Yang BELUM TERAMATI: durasi/interval carousel produk Splide "1 of 24" (opsi autoplay tidak ada di HTML mentah); durasi carousel blog (halaman /blogs/Haven Supply North, bukan homepage); cookie bar — Consentmo GDPR app diinjeksikan JS, tidak ada elemen cookie di HTML mentah dan tanpa nilai transisi di CSS; pop-up email/diskon (tidak ada elemen pop-up/modal di HTML mentah).
- Temuan penting (dicatat, tidak diubah sepihak): headline hero berotasi tiap 3,5 detik via JS (menjelaskan dua bacaan H1 berbeda antar load saat observasi). Header position absolute di CSS — kesan sticky saat observasi berasal dari `.header--alt`/JS, bukan aturan sticky di CSS.
