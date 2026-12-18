# PROMPT FINAL — Lina Bergstrom Works

Buat replika 1:1 situs Lina Bergstrom Works (https://linabergstromworks.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Load pertama: viewport kosong krem pucat ~15 detik | Load | Viewport kosong krem pucat ~15 detik saat load pertama; hanya header dan cookie dialog yang terlihat, teks halaman sudah ada tetapi visual hero belum | Loading__Screen ada di CSS (img animation beat 5 detik infinite) | Terverifikasi |
| 2 | Frame showreel hero muncul setelah reload | Reload | Pada load pertama area video tetap kosong krem pucat; setelah reload, frame showreel terlihat: street scene dengan billboard "THE ONLY KEYHOLDER to VILLAS with SOUL", "DISCOVER YOUR DREAM VILLA", "THETHINKINGTRAVELLER.COM", dengan huruf raksasa "Lina Bergstrom Works" di bawah viewport | 4 <video> autoplay+loop+muted+playsInline terverifikasi di HTML mentah (hero showreel Showreel_NEWWORK_V3) | Terverifikasi |
| 3 | H1 muncul setelah scroll | Scroll | H1 "We make brands the world can’t do Lina Bergstrom Works" tidak terlihat di screenshot atas saat load pertama; setelah scroll ~0.7 layar muncul sebagai serif sangat besar di tengah, tiga baris, di latar krem pucat | Tidak ditiming | Terverifikasi |
| 4 | Gambar kartu Work: placeholder abu-abu lalu foto blur | Scroll | Gambar kartu Work mula-mula placeholder abu-abu datar, lalu foto blur saat scroll | Tidak ditiming | Terverifikasi |
| 5 | Kursor kustom: titik hitam jadi lingkaran kuning "VIEW" / "DRAG" | Hover | Titik hitam kecil (kursor kustom) terlihat di kiri atas mula-mula; di atas kartu Work menjadi lingkaran kuning bertuliskan "VIEW", di atas kartu jurnal menjadi lingkaran kuning bertuliskan "DRAG" | Tidak ditiming | Terverifikasi |
| 6 | Jurnal: carousel horizontal digerakkan scroll | Scroll | Scroll ke bawah menggerakkan baris jurnal ke samping selama banyak langkah sebelum halaman bergerak vertikal melewatinya — carousel horizontal yang digerakkan scroll | Tidak ditiming | Terverifikasi |
| 7 | Marquee footer bergerak | Scroll | Teks marquee "Let's build something great together. Contact" berada di posisi horizontal berbeda di screenshot berurutan | marquee footer 20 detik linear infinite (default --speed, CSS .Footer__Marquee) | Terverifikasi |
| 8 | Header menghilang dan muncul kembali saat scroll | Scroll | Header terlihat di atas saat load, tidak ada di beberapa screenshot tengah saat scroll ke bawah, lalu terlihat lagi di beberapa screenshot berikutnya, termasuk di atas area jurnal dan footer | header #page-header position:relative di CSS (bukan sticky/fixed); hide/show digerakkan JS, tanpa durasi di CSS | BELUM terverifikasi |
| 9 | Cookie dialog tetap di kiri bawah di semua halaman | Load | Cookie dialog "Cookies" dengan tombol "ACCEPT ALL" dan "MANAGE COOKIES" tetap di kiri bawah di setiap halaman yang dikunjungi dan tidak ditutup | dialog cookie vanilla-cookieconsent: transition .25 detik ease (var --cc-modal-transition-duration); elemen diinjeksikan JS (0 #cc-main di HTML mentah) | Terverifikasi |
| 10 | Isi showreel di luar satu frame yang terlihat | Load | Hanya satu frame billboard yang terlihat setelah reload; isi showreel selebihnya, suara, kontrol, atau frame pembuka pada kunjungan pertama normal tidak terverifikasi | 4 <video> autoplay+loop+muted+playsInline terverifikasi di HTML mentah | BELUM terverifikasi |
| 11 | Jumlah total kartu jurnal | Scroll | Baris jurnal memanjang melewati tepi kanan viewport dan digerakkan scroll; minimal delapan kartu terlihat, tetapi jumlah total tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 12 | Loader dengan teks / spinner / persentase | Load | Tidak ada loader dengan teks, spinner, atau persentase yang terlihat | Loading__Screen ada di CSS (img beat 5 detik infinite); tidak terlihat saat observasi | TIDAK ada |
| 13 | Harga di homepage atau halaman yang dikunjungi | Load | Tidak ada harga yang dipublikasikan di homepage atau halaman yang dikunjungi; /pricing adalah 404 | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 8 gerakan. Belum teramati: 3 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://linabergstromworks.example — dicek terminal 27 Nov 2026, homepage 177.596 byte, CSS 1 file, total 142.894 karakter (combinedCss NitroPack, rev-799a546).
- Font: FeatureDeck (serif, H1) + PP Neue Montreal (Book/Regular/SemiBold, woff2). H1 mentah: "Lina Bergstrom Works is a Lina Bergstrom Works agency for tomorrow's lifestyles" (.heading-two, 45px HP / 100px ≥1680px).
- Warna token: latar krem #f9f7f2, #deddd0; teks #000; putih #fff; kuning kursor #effe82; merah #dc3232.
- Prompt box / elemen utama: dialog cookie vanilla-cookieconsent (#cc-main di CSS; elemen diinjeksikan JS, 0 #cc-main di HTML mentah), transition .25 detik ease (var --cc-modal-transition-duration; varian bar .35 detik).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Loading__Screen img (beat) | 5 detik infinite | — | CSS (.Loading__Screen img, animation beat) |
  | Marquee footer | 20 detik (default --speed) linear infinite | linear | CSS (.Footer__Marquee, marquee-call-to-action-animation) |
  | Ticker tape (.without_tickertape) | 18 detik linear infinite | linear | CSS (ticker-kf) |
  | Case study slide-in | 0,5 detik, delay 0,5 detik | ease-out | CSS (caseStudySlideInFromBottom/Mobile) |
  | Menu/dropdown slideDown/slideUp | 0,3 detik | ease-in-out | CSS |
  | Transisi umum | 0,15 / 0,2 / 0,25 / 0,3 detik | ease / ease-out | CSS (transition terbanyak: ease 27×, cubic-bezier(.4,0,.2,1) 10×) |
  | Dialog cookie | 0,25 detik | ease | CSS (var --cc-modal-transition-duration) |
  | Spinner | 1 detik linear infinite | linear | CSS (spin) |
- Layout & mobile: breakpoint 768 / 992 / 1200 / 1500 / 1680px; H1 .heading-two 45px HP, calc(45px + 55 * (100vw - 768px) / 912) tablet, 100px ≥1680px; radius tersering 9999px (pill) lalu 100%.
- Yang BELUM TERAMATI: durasi reveal H1 (H1 observasi "We make brands the world can't do Lina Bergstrom Works" TIDAK ada di HTML mentah — di-render JS; H1 mentah berbeda, lihat di atas); durasi transisi placeholder abu-abu → foto blur kartu Work (tidak ada aturan di CSS — digerakkan JS/lazy-load); durasi kursor kustom (tidak ada aturan kursor kustom di CSS); durasi carousel jurnal horizontal (scroll-driven, tidak ada aturan di CSS); durasi hide/show header (header #page-header position:relative, bukan sticky/fixed — digerakkan JS).
- Temuan penting: 4 <video> autoplay+loop+muted+playsInline terverifikasi di HTML mentah (hero showreel Showreel_NEWWORK_V3 + 3 video lain) — observasi browser mencatat hero sebagai foto/video yang baru muncul setelah reload; status §8A tidak diubah. 0 'loader' di CSS, tetapi .Loading__Screen ADA di CSS (img beat 5 detik) — dicatat di §8A baris 1 dan 12, status baris 12 tetap "TIDAK ada" (perlu keputusan Moy apakah status harus berubah).
