# Prompt Final — Halcyon Co Systems (batch 248, #1237)

Situs: https://halcyoncosystems.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## Ringkasan
- Homepage: https://halcyoncosystems.example — judul "SPIN A TALE ー 紡ぐ物語 ー｜株式会社イヴレス ブランドサイト". Tidak ada redirect.
- TIDAK ada banner cookie, modal/pop-up, sign-in wall, atau bot check/CAPTCHA.
- Beranda diblokir gerbang loading/intro layar penuh hitam: garis wajah beruang pucat kecil di tengah + "00%" di bawahnya; tidak berubah di seluruh pengamatan berulang. Listing di baliknya (listing-only): "CLICK TO START", "SOUND", "EN", "×", progres "00%". Mengklik dilarang — gerbang tidak dapat dilewati.
- Scrolling 7 langkah ~0,7 layar: tidak satu pun menggerakkan tampilan. Footer tidak pernah tercapai secara visual. Home tanpa efek; reload mengembalikan layar loading hitam yang identik di "00%".
- H1: "SPIN A TALE ー 紡ぐ物語 ー" — listing-only. Tidak ada H2–H6 di listing.
- Sub-copy (diringkas): cerita prolog Jepang tentang beruang berwajah lembaran putih kosong yang bertemu kelinci dan tanuki, khawatir karena kosong, diberi tahu teman-temannya bahwa wajah kosong itu adalah kanvas untuk cerita; label layanan "WEB DESIGN", "BRAND", "MEDIA", "PROJECTS"; label footer/navigasi generik.
- Tidak ada produk, harga, atau testimoni. Footer listing-only: "© Halcyon Co Systems CO.,LTD. ALL RIGHTS RESERVED."; tautan "CORPORATE", "RECRUIT", "CONTACT", "PRIVACY POLICY", "X", "Instagram", "Facebook"; tidak ada alamat pos, telepon, atau email.
- Video/iframe listing: 0 video, 0 iframe. Gambar HTML: 1 decoded (gambar loading).
- /pricing /about /blog /contact /careers: halaman server-error putih polos yang identik, H1 "Internal Server Error" SEEN.
- Halcyon Co Systems adalah kandidat penggantian menyeluruh (wholesale replacement): beranda tidak pernah melewati gerbang loading dan kelima sub-halaman 500.

## Struktur halaman
- `index.html` — beranda (gerbang loading hitam layar penuh + H1 listing-only "SPIN A TALE ー 紡ぐ物語 ー" + "00%" + "CLICK TO START" + "SOUND" + "EN" + "×" + ringkasan prolog + label layanan + footer listing-only; 0 video, 0 iframe).
- `pricing.html` — halaman server-error putih polos (H1 "Internal Server Error" SEEN + ringkasan teks error + "hello@halcyoncosystems.example").
- `about.html` — halaman server-error putih polos, identik dengan /pricing (H1 "Internal Server Error" SEEN).
- `blog.html` — halaman server-error putih polos, identik dengan /pricing (H1 "Internal Server Error" SEEN).
- `contact.html` — halaman server-error putih polos, identik dengan /pricing (H1 "Internal Server Error" SEEN).
- `careers.html` — halaman server-error putih polos, identik dengan /pricing (H1 "Internal Server Error" SEEN).
- `style.css` — gaya (gerbang loading hitam fixed; panel catatan).
- `script.js` — catatan.

## Homepage
- Gerbang loading hitam layar penuh (garis wajah beruang pucat + "00%" + "CLICK TO START" + "SOUND" + "EN" + "×") + H1 listing-only "SPIN A TALE ー 紡ぐ物語 ー" + ringkasan prolog beruang + label layanan "WEB DESIGN", "BRAND", "MEDIA", "PROJECTS" + footer listing-only ("© Halcyon Co Systems CO.,LTD. ALL RIGHTS RESERVED." + tautan CORPORATE, RECRUIT, CONTACT, PRIVACY POLICY, X, Instagram, Facebook).
- Tidak ada produk, harga, testimoni, atau detail kontak. 0 video, 0 iframe.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: masing-masing halaman server-error putih polos yang identik (H1 "Internal Server Error" SEEN + ringkasan: server mengalami internal error/misconfiguration dan tidak dapat menyelesaikan permintaan; administrator "hello@halcyoncosystems.example"; info lebih lanjut mungkin ada di server error log; error 500 juga terjadi saat mencoba menggunakan ErrorDocument). Judul tab: "500 Internal Server Error". Tidak ada heading, konten, navigasi, gambar, atau footer khusus halaman.

## Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar: 11 `<img>` mentah (listing 1 decoded — gambar loading).
- Gerakan: tidak ada — nilai loading tetap "00%" dan ikon tidak terlihat bergerak/berubah selama sekitar satu menit. Tidak ada durasi yang diperkirakan dari browser.
- Loading: beranda tidak pernah melewati gerbang loading; seluruh halaman yang terlihat adalah layar loading hitam.

## Warna dan tipografi (terukur dari terminal)
- Font: "Basilia Compress D" (serif, main) + "Josefin Sans" (sans-serif, secondary) + "A-OTF Ryumin Pr6N" / "ryo-gothic-plusn" (story) + "Cardo" (serif).
- Warna: hitam loader #000203; putih #fff.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Loader fixed (#loader) | tidak berlaku (position:fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Loader fade-out (#loader, opacity) | 0,8 detik (transition:opacity .8s ease, terverifikasi di CSS) | ease | Terverifikasi |
| 3 | Animasi animInteraction 4s infinite linear | 4 detik (animation:animInteraction 4s infinite linear, terverifikasi di CSS) | linear | Terverifikasi |
| 4 | Animasi arrow-cascade 4s var(--main-ease) infinite | 4 detik (animation:arrow-cascade 4s var(--main-ease) infinite, terverifikasi di CSS) | cubic-bezier(.25,1,.5,1) | Terverifikasi |
| 5 | Animasi blink-fade 3s ease-in-out infinite | 3 detik (animation:blink-fade 3s ease-in-out infinite, terverifikasi di CSS) | ease-in-out | Terverifikasi |
| 6 | Animasi eq 5s ease-in-out infinite | 5 detik (animation:eq 5s ease-in-out infinite, terverifikasi di CSS) | ease-in-out | Terverifikasi |
| 7 | Animasi ripple 2s ease-out infinite | 2 detik (animation:ripple 2s ease-out infinite, terverifikasi di CSS) | ease-out | Terverifikasi |
| 8 | 0 `<video>` di listing dan di HTML mentah | tidak berlaku (0 video di listing dan 0 di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | 0 `<iframe>` di listing | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS | TIDAK ADA (0 penyebutan di CSS) | tidak berlaku (tidak ada aturan motion terkurangi) | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 18/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://halcyoncosystems.example — dicek terminal 29 Nov 2026, homepage 58.510 byte, CSS 1 file (44.341 karakter; _astro/index.DwO6Foij.css 44.340 byte) + 0 blok inline `<style>`.
- Font: "Basilia Compress D" (serif, main) + "Josefin Sans" (sans-serif, secondary) + "A-OTF Ryumin Pr6N" / "ryo-gothic-plusn" (story) + "Cardo" (serif).
- Warna token: hitam loader --color-black #000203; putih #fff.
- Elemen utama: `#loader { position:fixed; top:0; left:0; width:100%; height:100%; z-index:100000; display:flex; align-items:center; justify-content:center; opacity:1; transition:opacity .8s ease }`; `#loader.fade-out { opacity:0 }`; `#loader #loading { pointer-events:none; opacity:0; transition:opacity .8s ease .2s }`; `#loader:before { content:""; position:absolute; top:0; left:0; width:100%; height:100%; background-color:var(--color-black) }`; `--main-ease: cubic-bezier(.25, 1, .5, 1)`; H1 mentah ×1 (teks mentah "A BRAND SITE BY Halcyon Co Systems", split-char spans — lihat §12); video mentah 0; iframe mentah 0; img mentah 11; literal "USD" ×0; "CLICK TO START" dan "00%" TIDAK ada di HTML mentah (JS-rendered).
- Durasi & easing: animInteraction 4s infinite linear; arrow-cascade 4s var(--main-ease) infinite; blink-fade 3s ease-in-out infinite; eq 5s ease-in-out infinite; ripple 2s ease-out infinite; transisi opacity .2s–5s ease/var(--main-ease), background 1s/3s var(--main-ease), border-color .6s ease, stroke-dashoffset .15s linear; keyframes 11 (animInteraction, arrow-cascade, blink-fade, eq, ripple, shake, shake2, shake3, shake4, shake5, shake6 — shake–shake6 tidak dipakai); easing tersering ease ×108.
- Yang BELUM TERAMATI: durasi animasi lain yang tidak ada di CSS yang diambil; tidak ada prefers-reduced-motion di CSS; seluruh konten beranda di balik gerbang loading tidak dapat diamati secara visual.
