Bangun ulang website Solstice Roasters West agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Popup "WANT ACCESS TO EXCLUSIVE DEALS?" muncul saat load | Load | Modal di tengah viewport, halaman di belakang diredupkan; muncul lagi setelah reload | modalSlideInTop 0,24 detik ease-in-out (dialog-modal, styles.css) | Terverifikasi |
| 2 | Popup tetap di tengah viewport saat scroll | Scroll | Popup tetap centred sementara latar belakang bergeser sedikit | Tidak ditiming | Terverifikasi |
| 3 | Header + announcement bar tidak sticky | Scroll | Bergeser keluar viewport setelah scroll kecil; tidak tetap di atas | Tidak ditiming | Terverifikasi |
| 4 | Marquee "START FRESH GO FAR" bergerak | Otomatis | Kata-kata ada di page text; gerakan TIDAK teramati di screenshot diam | 30 detik linear infinite (fss-scroll, var --fss-dur default 30s, styles.css) | BELUM terverifikasi |
| 5 | Animasi fade / slide popup | Load | Tidak ada fade/slide yang teramati atau diukur | modalSlideInTop 0,24 detik ease-in-out (dialog-modal, styles.css) | BELUM terverifikasi |
| 6 | Loader / spinner saat load | Load | Tidak ada loader atau spinner | tidak ada elemen loader di HTML mentah (hanya nama file JS Shopify loader.*.esm.js, bukan UI loader) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 2 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://solsticeroasterswest.example — dicek terminal 27 Nov 2026, homepage 455.651 byte, CSS 5 file, total 487.605 karakter (base.css 83.667 + overflow-list.css 843 + styles.css 312.250 + shopify_v2.css 77.033 + accelerated-checkout-backwards-compat.css 13.812) + 16 blok <style> inline (63.138 karakter).
- Font: Alpina (display/H1) + Inter (body, --font-body--family) + Montserrat (nav) + Nunito Sans; file woff2 Inter/Montserrat di CDN Shopify.
- Warna token: #211918 (teks gelap, 66×), #ffff5d (kuning highlight, 30×), #eee, #1f1d0f, #7a743d, #e3e9c5 / #edf1d9 (hijau pucat).
- Prompt box / elemen utama: popup dialog = .dialog-modal (Shopify dialog, tanpa elemen <dialog> di HTML mentah — di-render JS); H1 .fhh__heading 63px desktop (59px / 43px di breakpoint lebih kecil), font Alpina, uppercase, letter-spacing -.02em; --fhh-h: clamp(24px, 7.43vw, 36px).
- Durasi & easing:
  | dialog-modal masuk (modalSlideInTop) | 0,24 detik | ease-in-out (--animation-easing) | styles.css |
  | fadeIn tema | 0,4 detik | var(--animation-timing-fade-in) | styles.css — elemen target tidak terverifikasi, tidak dipetakan ke §8A |
  | marquee (fss-scroll) | 30 detik | linear infinite | styles.css (var --fss-dur, default 30s) |
  | transisi umum tema | 0,24 detik (--animation-speed); cepat 0,0625 detik; medium 0,15 detik; lambat 0,2 detik; drawer 0,2 detik; hover 0,25 detik | ease-in-out | styles.css |
  | shimmer | 1,25 detik | — | styles.css (--shimmer-speed) |
  | spinner Judge.me (jdgm-spin) | 0,8 detik | linear infinite | shopify_v2.css |
- Layout & mobile: breakpoint utama 750px / 990px (Shopify); H1 63px desktop; radius tersering 50% (30×), lalu 8px (17×), 25px (14×); prefers-reduced-motion ada (12 aturan).
- Yang BELUM TERAMATI: 1 `<video class="fhv__video" autoplay loop muted playsinline>` ADA di HTML mentah (mp4 CDN Shopify) — observasi browser mencatat hero sebagai foto gelap; tidak ada baris §8A video di batch ini, jadi nilai ini hanya dicatat di sini, status §8A tidak diubah. Aturan marquee-motion memakai var(--marquee-speed) tanpa fallback dan tanpa definisi di CSS — tidak dihitung sebagai durasi terukur.
