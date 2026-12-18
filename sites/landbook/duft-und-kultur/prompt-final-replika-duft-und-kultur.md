Bangun ulang website Morrow Objects Plus agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Dialog cookie tetap di tengah selama scroll | Load / Scroll | Dialog putih "Cookie consent" menutupi tengah viewport saat load dan tetap di tengah selama seluruh scroll ke bawah, menutupi tengah setiap viewport; TIDAK diklik/ditutup | Tidak ditiming | Terverifikasi |
| 2 | Pop-up newsletter muncul setelah reload | Load | Panel pop-up kiri "Sign up and get €5 off" TIDAK terlihat di screenshot bawah halaman sebelum reload, lalu TERLIHAT di tampilan setelah reload; pemicu dan timing TIDAK terverifikasi | opacity .6s + transform .6s cubic-bezier(.2,.7,.2,1) (popup newsletter, duk-nl-popup.css) | Terverifikasi |
| 3 | Header hilang saat scroll (sticky tidak terverifikasi) | Scroll | Header terlihat saat load awal; di screenshot tengah scroll TIDAK ADA header di atas viewport; setelah reload (posisi scroll dekat bawah) navigasi header kembali terlihat di atas — apakah header sticky, sembunyi saat scroll ke bawah dan muncul saat scroll ke atas, atau muncul hanya karena reload TIDAK bisa diverifikasi dari stills | transform .4s cubic-bezier(.2,.7,.2,1), padding .4s ease (header, duk-header.css) | BELUM terverifikasi |
| 4 | Carousel / baris produk horizontal | Scroll | Baris produk meluber ke tepi kanan viewport; produk di luar yang tercantum dan scroll horizontal carousel TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 5 | Animasi fade / slide section | Scroll | Gambar hero dan produk statis di screenshot; TIDAK ADA gerakan, fade, slide, atau video yang teramati selama scroll dan TIDAK ADA durasi yang terukur | Tidak ditiming | BELUM terverifikasi |
| 6 | Gift Finder ("Find a gift in a few questions") | Klik | Tombol TIDAK diklik; opsi penerima dan pertanyaan TIDAK terlihat tanpa klik — TIDAK terverifikasi | marquee gfeLauf 90s linear infinite (gift-finder-entry); dukGfKopf .9s ease both (header intro) | BELUM terverifikasi |
| 7 | Loader / spinner saat load | Load | Tidak ada loader, spinner, atau layar "loading" di homepage maupun halaman 404; halaman langsung tampil termuat di screenshot | Tidak ada | TIDAK ada |
| 8 | Video autoplay | Otomatis | Tidak ada gerakan video yang teramati; gambar hero dan produk statis di screenshot | 1 <video> autoplay+loop+muted+playsInline terverifikasi di HTML mentah (Wrapped With Care, hm-img) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 2 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://morrowobjectsplus.example — dicek terminal 27 Nov 2026, homepage 529.463 byte, CSS 19 file, total 369.998 karakter (theme.css 190.097 dominan; duk-header.css 55.247; duk.css 16.517; sisanya 752–17.000 karakter).
- Font: Raisonne (sans, --ff-sans) + Schnyder (serif, --ff-serif); woff2 raisonne-demibold-pro, raisonne-regular-pro, schnyder-wide-s-light, Instrument Sans.
- Warna token: ink #030305, paper #fff, #6b6b6b, #e51c00.
- Prompt box / elemen utama: tidak ada form prompt; popup newsletter duk-nl-popup.dnl (fixed, kiri bawah, 400×580px).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Header (sembunyi/muncul saat scroll) | transform .4s, padding .4s (varian .8s) | cubic-bezier(.2,.7,.2,1) / ease | duk-header.css |
  | Popup newsletter | opacity .6s, transform .6s (tutup .4s) | cubic-bezier(.2,.7,.2,1) | duk-nl-popup.css |
  | Marquee Gift Finder entry | gfeLauf 90s linear infinite | linear | duk-gift-finder-entry.css, .gfe-tr |
  | Intro Gift Finder (header) | dukGfKopf .9s ease both (dukGfKopfNot .9s ease 5s both) | ease | duk-gift-finder-entry.css |
  | Mega menu | mmIn 1.1s both; mmOut .42s both; mmFade .9s both; mmImg 1.6s delay .6s | cubic-bezier(.16,1,.3,1) / cubic-bezier(.4,0,.2,1) | duk-header.css |
  | Wishlist | heartPop .35s; duk-wl-in-up .5s both | var(--ease) / cubic-bezier(.16,1,.3,1) | duk-wishlist.css |
  | Banner picks | hmFade .5s ease both | ease | duk-home.css |
  | Default | --t-base .4s, --t-fast .2s, --t-zoom 1.2s | — | theme.css |
  | Video Wrapped With Care | 1 <video> autoplay+loop+muted+playsInline (poster Shopify CDN) | — | HTML mentah, section verpackung (.hm-img) |
- Layout & mobile: H1 22px serif (.s22), "We've prepared a little something."; breakpoint 700/900/1000/1150/1400px; prefers-reduced-motion ada (32 aturan). g1Lauf 40s linear infinite ADA di CSS tapi class .g1- TIDAK ADA di HTML homepage — tidak dipetakan ke §8A.
- Yang BELUM TERAMATI: durasi dialog cookie (Shopify buyer consent, 0 "cookie" di CSS — tanpa nilai animasi); durasi carousel/baris produk (scroll-snap, tanpa durasi); durasi fade/slide section umum (hmFade .5s hanya milik banner picks). Loader halaman tidak ada (hanya PhotoSwipe preloader display:none + cart loader spin 1s saat aria-busy).
