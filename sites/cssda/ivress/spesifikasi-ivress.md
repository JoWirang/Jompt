# Spesifikasi — Halcyon Co Systems (batch 248, #1237)

Situs: https://halcyoncosystems.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://halcyoncosystems.example — judul "SPIN A TALE ー 紡ぐ物語 ー｜株式会社イヴレス ブランドサイト". Tidak ada redirect.
- Panel pemblokir: TIDAK ada banner cookie, modal/pop-up, sign-in wall, atau bot check/CAPTCHA yang terlihat di screenshot atau listing halaman mana pun.
- Beranda diblokir oleh gerbang loading/intro layar penuh hitam milik situs sendiri. Secara visual, seluruh viewport hitam kecuali garis wajah beruang pucat kecil di tengah dan "00%" di bawahnya. Tampilan itu tidak berubah di seluruh pengamatan berulang. Listing halaman di baliknya berisi, listing-only (tidak terbaca di screenshot mana pun): "CLICK TO START", "SOUND", "EN" dan "×", plus nilai progres "00%". Karena mengklik dilarang, gerbang itu tidak dapat dilewati.
- Scrolling: tujuh langkah scroll ke bawah masing-masing ~0,7 layar diterapkan di beranda; tidak satu pun menggerakkan tampilan sama sekali — layar hitam dan "00%" yang sama tetap ada. Footer karenanya tidak pernah tercapai secara visual.
- Tidak ada yang dapat ditunjukkan tetap fixed saat scrolling, karena tampilan tidak pernah berubah dan tidak ada header, navigasi, atau footer yang pernah terlihat.
- Home: ditekan satu kali, tanpa efek yang terlihat — layar loading yang sama di "00%" tetap ada. Reload: reload satu kali bekerja sebagai navigasi (URL dan judul sama), tetapi tidak menghasilkan varian — layar loading hitam yang identik di "00%" kembali.
- H1, teks persis, level 1: "SPIN A TALE ー 紡ぐ物語 ー" — listing-only (ada di listing halaman tetapi tidak terbaca jelas di screenshot mana pun).
- Semua heading dalam urutan halaman: hanya H1 itu. Tidak ada H2–H6 di listing halaman.
- Sub-copy, DIRINGKAS: listing di balik layar loading berisi cerita prolog singkat berbahasa Jepang tentang seekor beruang yang wajahnya berupa lembaran putih kosong, yang bertemu kelinci dan tanuki, khawatir karena kosong, dan diberi tahu teman-temannya bahwa wajah kosong itu adalah kanvas untuk cerita; ia juga berisi label layanan singkat ("WEB DESIGN", "BRAND", "MEDIA", "PROJECTS") dan label footer/navigasi generik. Tidak ada bagian panjang yang terbaca secara visual.
- Produk/layanan unggulan, nama dan harga persis: tidak ada. Tidak ada nama produk dan tidak ada harga yang muncul di listing atau screenshot.
- NAMA testimoni saja: tidak ada — tidak ada testimoni dan tidak ada nama testimoni yang muncul; tidak ada teks testimoni yang dikutip.
- Detail kontak footer, string persis: tidak ada. Satu-satunya string footer di listing adalah "© Halcyon Co Systems CO.,LTD. ALL RIGHTS RESERVED." Tidak ada alamat pos, nomor telepon, atau alamat email yang muncul di listing footer. Tautan footer yang terdaftar adalah "CORPORATE", "RECRUIT", "CONTACT", "PRIVACY POLICY", plus "X", "Instagram" dan "Facebook".
- Jumlah video dan iframe dari listing halaman: 0 video, 0 iframe. Gambar HTML: 1 decoded (gambar loading).
- Gerakan/animasi yang diamati, TANPA menebak durasi: tidak ada. Nilai loading tetap di "00%" dan ikon tidak terlihat bergerak atau berubah di seluruh pengamatan selama sekitar satu menit. Tidak ada durasi yang diperkirakan.
- Kegagalan pemuatan / area kosong: beranda tidak pernah melewati gerbang loading; seluruh halaman yang terlihat adalah layar loading hitam, dan semua konten beranda yang terdaftar tetap tidak terlihat. Tidak ada area konten lain yang dapat diperiksa kekosongannya.
- **Halcyon Co Systems adalah kandidat penggantian menyeluruh (wholesale replacement): beranda tidak pernah melewati gerbang loading dan kelima sub-halaman mengembalikan 500 — build ini harus diganti seluruhnya begitu observasi langsung berhasil.**

## §2 Struktur halaman
- `index.html` — beranda (gerbang loading hitam layar penuh + H1 listing-only "SPIN A TALE ー 紡ぐ物語 ー" + "00%" + "CLICK TO START" + "SOUND" + "EN" + "×" + ringkasan prolog + label layanan + footer listing-only; 0 video, 0 iframe).
- `pricing.html` — halaman server-error putih polos (H1 "Internal Server Error" SEEN + ringkasan teks error + "hello@halcyoncosystems.example").
- `about.html` — halaman server-error putih polos, identik dengan /pricing (H1 "Internal Server Error" SEEN).
- `blog.html` — halaman server-error putih polos, identik dengan /pricing (H1 "Internal Server Error" SEEN).
- `contact.html` — halaman server-error putih polos, identik dengan /pricing (H1 "Internal Server Error" SEEN).
- `careers.html` — halaman server-error putih polos, identik dengan /pricing (H1 "Internal Server Error" SEEN).
- `style.css` — gaya (gerbang loading hitam fixed; panel catatan).
- `script.js` — catatan.

## §3 Homepage
- Atas seperti SEEN: viewport hitam polos, garis wajah beruang pucat kecil di tengah, dan "00%" di bawahnya. Tidak ada logo, navigasi, headline, gambar, tombol, atau konten lain yang terbaca di screenshot mana pun.
- H1: "SPIN A TALE ー 紡ぐ物語 ー" — listing-only.
- Heading dalam urutan halaman: hanya H1 itu; tidak ada H2–H6 di listing halaman.
- Sub-copy: lihat ringkasan di §1 (cerita prolog beruang; label layanan "WEB DESIGN", "BRAND", "MEDIA", "PROJECTS"; label footer/navigasi generik).
- Produk/layanan: tidak ada; tidak ada harga.
- Testimoni: tidak ada.
- Footer (listing-only): "© Halcyon Co Systems CO.,LTD. ALL RIGHTS RESERVED."; tautan "CORPORATE", "RECRUIT", "CONTACT", "PRIVACY POLICY", "X", "Instagram", "Facebook"; tidak ada alamat pos, telepon, atau email.
- Varian setelah reload: tidak ada — layar loading hitam yang identik di "00%" kembali.

## §4 Sub-halaman
- /pricing, /about, /blog, /contact dan /careers: kelima sub-halaman menampilkan halaman server-error putih polos yang identik, SEEN jelas di screenshot. H1 di masing-masing, level 1, SEEN: "Internal Server Error". Teks atas di masing-masing, diringkas, menyatakan server mengalami internal error atau misconfiguration dan tidak dapat menyelesaikan permintaan; ia memberikan alamat administrator "hello@halcyoncosystems.example", menyatakan informasi lebih lanjut mungkin ada di server error log, dan menambahkan bahwa error 500 juga terjadi saat mencoba menggunakan ErrorDocument. Tidak ada heading, konten, navigasi, gambar, atau footer khusus halaman di satu pun di antaranya. Judul tab masing-masing: "500 Internal Server Error". Tidak ada fakta kunci lain di atas sub-halaman mana pun yang dapat diamati, karena tidak ada yang dimuat.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 11 `<img>` di HTML mentah (listing melaporkan 1 decoded — gambar loading; lihat §12).
- Gerakan: tidak ada — nilai loading tetap di "00%" dan ikon tidak terlihat bergerak atau berubah selama sekitar satu menit. Tidak ada durasi yang diperkirakan.
- Loading: beranda tidak pernah melewati gerbang loading; seluruh halaman yang terlihat adalah layar loading hitam.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Basilia Compress D" (serif, main) + "Josefin Sans" (sans-serif, secondary) + "A-OTF Ryumin Pr6N" / "ryo-gothic-plusn" (story) + "Cardo" (serif).
- Warna token: hitam loader (--color-black: #000203); putih #fff.
- Elemen utama: `#loader { position:fixed; top:0; left:0; width:100%; height:100%; z-index:100000; display:flex; align-items:center; justify-content:center; opacity:1; transition:opacity .8s ease }`; `#loader.fade-out { opacity:0 }`; `#loader #loading { transition:opacity .8s ease .2s }`; `--main-ease: cubic-bezier(.25, 1, .5, 1)`.

## §7 Animasi — ringkasan
- Animasi terukur (CSS): animInteraction 4s infinite linear; arrow-cascade 4s var(--main-ease) infinite; blink-fade 3s ease-in-out infinite; eq 5s ease-in-out infinite; ripple 2s ease-out infinite.
- Transisi (52): opacity .2s–5s ease / var(--main-ease); background 1s/3s var(--main-ease); border-color .6s ease; stroke-dashoffset .15s linear 0s; opacity .7s ease, filter .1s ease .7s, transform .1s var(--main-ease) .7s.
- Keyframes: 11 (animInteraction, arrow-cascade, blink-fade, eq, ripple, shake, shake2, shake3, shake4, shake5, shake6) — keyframes shake–shake6 ADA di CSS tetapi TIDAK dipakai oleh aturan animation mana pun.
- Easing tersering: ease ×108; ease-in-out ×4; cubic-bezier(.19,1,.22,1) ×2; ease-out ×2.
- prefers-reduced-motion: TIDAK ADA (0 penyebutan di CSS).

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

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 11 `<img>` di HTML mentah (listing melaporkan 1 decoded — gambar loading; lihat §12).
- Area kosong: seluruh beranda yang terlihat adalah layar loading hitam; konten di baliknya tidak terlihat.

## §10 Testimoni
- Tidak ada testimoni yang ditampilkan; tidak ada nama testimoni.

## §11 Harga
- Tidak ada harga di mana pun; tidak ada produk.
- Literal "USD" ×0 di HTML mentah.

## §12 Perbedaan dan catatan
- Raw vs browser — H1: mentah ×1 "A BRAND SITE BY Halcyon Co Systems" (teks terpisah di span split-char), listing ×1 "SPIN A TALE ー 紡ぐ物語 ー" — TEKS BERBEDA; build mengikuti H1 listing (browser), H1 mentah dicatat di sini menunggu Moy.
- Raw vs browser — "CLICK TO START" dan "00%" TIDAK ada di HTML mentah (JS-rendered); keduanya listing-only; build mengikuti listing.
- Raw vs browser — gambar: mentah 11 `<img>`, listing melaporkan 1 decoded (gambar loading) — build mengikuti listing (konten di balik gerbang tidak dibangun sebagai gambar).
- Keyframes shake–shake6 ada di CSS tetapi tidak dipakai oleh aturan animation mana pun — tidak dibangun sebagai animasi.
- Halcyon Co Systems adalah kandidat penggantian menyeluruh (wholesale replacement): beranda tidak pernah melewati gerbang loading dan kelima sub-halaman mengembalikan 500 — build ini harus diganti seluruhnya begitu observasi langsung berhasil.
