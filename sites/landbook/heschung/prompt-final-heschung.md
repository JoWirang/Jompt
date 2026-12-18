# PROMPT FINAL — Pebble Craft House

Buat replika 1:1 situs Pebble Craft House (https://pebblecrafthouse.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header transparan → putih solid dengan wordmark saat scroll | Scroll | Header di atas foto hero transparan (hanya ikon hamburger, search, akun, hati, tas "0 Product", tanpa wordmark terlihat); setelah scroll header menjadi putih solid dengan wordmark "Pebble Craft House" hitam serif di tengah; saat scroll ke atas wordmark menghilang lagi | header #main-header sticky top-0 di HTML; transition .3s all cubic-bezier(.215,.61,.355,1); latar putih via :before scaleY saat .is-sticky; logo transition .3s transform ease-out; #brand fadeIn 2s forwards / fadeOut 1s forwards | Terverifikasi |
| 2 | Foto hero blank lalu tampil | Load | Dua foto hero full-height (pria: derby brogue taupe "Men's Private Sale"; wanita: ankle boots coklat "Women's Private Sale") pada awalnya blank putih, lalu tampil; teks "FRENCH SHOEMAKER SINCE 1934" dan garis biru-putih-merah selalu terlihat | foto hero memakai data-fade (reveal JS, delay bertingkat 0–3); tanpa nilai durasi di CSS | Terverifikasi |
| 3 | Foto produk "New collection" tetap pending di kedua pass | Load / Scroll | Keempat foto produk (MALKO II, ASPEN, ILEX, ISÈRE) tetap kosong/putih di kedua pass; hanya nama, deskripsi, harga, dan badge yang terlihat dari page text | Tidak ditiming | Terverifikasi |
| 4 | Pop-up newsletter muncul setelah scroll dan bertahan di atas footer | Scroll | Pop-up newsletter muncul di kanan bawah setelah scroll ke bawah (tidak ada di load pertama, juga tidak ada setelah reload) dan tetap di atas footer; isinya sama dengan band newsletter: "Subscribe to our newsletter to stay informed about our latest news and enjoy exclusive offers and content." + tombol "Register" + "X" | PopinNewsletter data-option-delay="5000" (muncul setelah 5 detik); widget translate-y-full, transition duration-700 ease-meta | Terverifikasi |
| 5 | Rotasi pesan announcement bar | Load | Pesan pertama "ENJOY OUR PRIVATE SALE ONLINE AND IN-STORE" terlihat; dua pesan lain tercatat di page text ("WEB EXCLUSIVE : ENJOY AN EXTRA 10% OFF", "FREE RETURNS IN FRANCE WITHIN 21 DAYS") — apakah bar berotasi atau tidak tidak terverifikasi | tidak ada aturan rotasi di CSS (3 pesan tercatat di HTML); rotasi digerakkan JS | BELUM terverifikasi |
| 6 | Cookie banner / dialog pilihan negara pengiriman | Load | Tidak ada cookie banner yang terlihat; dialog pilihan negara pengiriman hanya tercatat di page text ("Where would you like delivery?", "Select the delivery country and language of your choice:", "Saudi arabia - ر.س" terpilih, "English" terpilih, "Submit") — tidak tampil secara visual | tidak ada elemen cookie banner di HTML mentah (hanya string JS cookie/analytics); dialog pilihan negara hanya di page text, tidak ada elemennya di HTML mentah | BELUM terverifikasi |
| 7 | Tujuan ikon sosial di footer dan ikon header | Klik | Ikon Facebook, Instagram, Pinterest, LinkedIn di footer dan ikon header (search, akun, hati, tas) tidak diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Apakah /pricing, /about, /blog, /careers ada di URL lain | Load | Keempat path menampilkan 404 ber-branding; apakah halaman-halaman itu ada di URL lain tidak terverifikasi (tidak ada tautan yang diklik) | Tidak ditiming | BELUM terverifikasi |
| 9 | Alasan /contact menampilkan error polos, bukan 404 ber-branding | Load | Halaman /contact menampilkan error polos tanpa header/footer ("Un problème est survenu.") — alasannya tidak terverifikasi; hanya dimuat sekali, tidak di-reload | Tidak ditiming | BELUM terverifikasi |
| 10 | Alasan /careers menampilkan locale "France - €" berbeda dari path lain | Load | Halaman /careers menampilkan header locale "France - €" dan announcement "LIVRAISON GRATUITE EN FRANCE MÉTROPOLITAINE DÈS 250€", berbeda dari path 404 lain ("Arabie saoudite - ر.س") — alasannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 11 | Loader / splash screen | Load | Tidak ada loader yang terlihat; foto hero dan produk tampil blank/pending lalu muncul, tetapi tanpa indikator loading | Tidak ada | TIDAK ada |
| 12 | Animasi lain | Load / Scroll | Tidak ada animasi lain yang terlihat selama observasi selain perubahan header dan munculnya pop-up newsletter | grid Instagram .insta--animate marquee insta 75s/100s/120s/150s/200s linear infinite di CSS (gambar tidak ter-render saat observasi) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 6 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://pebblecrafthouse.example (redirect ke https://pebblecrafthouse.example), diunduh 27 Nov 2026. Homepage 470.780 byte. CSS 3 file, total 129.561 karakter (styles.css 102.728 + wishlist-engine.css 13.018 + accelerated-checkout-backwards-compat.css 13.812) + 2 blok `<style>` inline, total 1.479 karakter.
- Font: Inter (file woff2, weight 18pt/24pt).
- Warna token: #000000, #ffffff, #b3b3b3 (paling sering di CSS).
- Prompt box / elemen utama: tidak ada prompt box. `0 <h1>` di HTML mentah (sesuai observasi). Teks hero "French shoemaker since 1934" adalah `<span>` (bukan H1). Header `#main-header` class `sticky top-0` di HTML. `1 <video>` muted loop playsinline (TANPA atribut autoplay, preload="metadata") di section Gift selection (/en-sa/collections/selection-cadeaux).
- Durasi & easing:

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Header | 0,3 detik | cubic-bezier(.215,.61,.355,1) | header transition .3s all; logo .3s transform ease-out |
| Logo/brand #brand | 2 detik masuk / 1 detik keluar | — | keyframe fadeIn 2s forwards / fadeOut 1s forwards |
| Pop-up newsletter | delay 5000ms + 0,7 detik | ease-meta | PopinNewsletter data-option-delay="5000"; widget translate-y-full, duration-700 |
| Instagram marquee | 75 / 100 / 120 / 150 / 200 detik linear infinite | linear | keyframe insta (.insta--animate; --quick 75s/100s, --slow 120s/200s) |
| Transisi umum | 0,3 detik (9×), 0,15 detik (9×), 0,1 / 0,2 / 0,5 / 0,7 / 1 / 2 detik | cubic-bezier(.4,0,.2,1) 18×, cubic-bezier(.215,.61,.355,1) 11× | duration classes 100/200/300/500/700/1000 |
| Toast | 0,3 detik masuk / 0,3 detik keluar | ease | fade-in / slide-in .3s ease, var(--duration) |

- Layout & mobile: breakpoint 480 / 768 / 1024 / 1280 / 1440 / 1920 / 2560.
- Yang BELUM TERAMATI: tidak ada aturan rotasi announcement bar di CSS (3 pesan tercatat di HTML; rotasi digerakkan JS); tidak ada elemen cookie banner di HTML mentah (hanya string JS cookie/analytics); dialog pilihan negara pengiriman hanya ada di page text, elemennya tidak ada di HTML mentah; foto hero memakai data-fade (reveal JS, delay bertingkat 0–3) tanpa nilai durasi di CSS; foto produk pending (loading) tanpa nilai durasi di CSS.
