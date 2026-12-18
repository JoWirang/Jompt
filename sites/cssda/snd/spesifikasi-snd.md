# Spesifikasi — Ridgeline 40 (batch 249, #1241)

Situs: https://ridgeline40.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://ridgeline40.example — judul "Ridgeline 40: Crafted UI sound assets for UX developers". Tidak ada redirect; keenam halaman mempertahankan judul tab yang sama dan URL akhir persis URL yang dimasukkan.
- Panel pemblokir: TIDAK ada banner cookie, modal, pop-up, sign-in wall, bot check, atau CAPTCHA yang diamati di screenshot atau listing halaman mana pun. Beranda itu sendiri, bagaimanapun, terhalang oleh hero intro layar penuh yang bertindak sebagai gerbang. Ia menampilkan, berwarna biru di atas, "Crafted UI sound assets for UX developers.", "Ridgeline 40" putih outline besar di tengah, dan di bawah, berwarna biru, "Please unmute the sound to explore." di samping tombol persegi biru dengan segitiga play putih. Listing halaman juga berisi tombol "Toggle sound" yang ditandai disabled. Tombol play tidak diklik, sesuai instruksi, sehingga gerbang tidak pernah ditutup.
- Scrolling: sembilan langkah 0,7 layar (total 6,3 layar). Screenshot identik setelah setiap langkah: tagline, "Ridgeline 40", prompt unmute, dan tombol play tetap fixed di viewport dan tidak ada konten di bawah hero yang pernah terlihat, sehingga footer tidak pernah tercapai secara visual. Home ditekan satu kali: aksi diterapkan, halaman tidak bernavigasi, dan screenshot tidak berubah — konsisten dengan tampilan yang sudah di atas / scroll yang ditahan gerbang. Reload: reload satu kali ke URL dan judul yang sama dengan hero dan listing halaman yang identik; tidak ada varian setelah reload. Tidak ada gerakan atau animasi yang diamati di screenshot mana pun; hero identik piksel sepanjang waktu. Screenshot pemuatan pertama tampak sebagai area pucat kosong; hero ada di semua tampilan setelahnya.
- H1: tidak ada. Tidak ada heading level-1 yang muncul di listing halaman, dan tidak ada yang SEEN.
- Semua heading dalam urutan halaman — semuanya listing-only, tidak ada yang terbaca jelas di screenshot: H2 (5, semuanya dengan teks kosong di listing): ke-1 sebelum intro smart-speaker; ke-2 sebelum paragraf "simple sound kit"; ke-3 sebelum seksi "how to use"; ke-4 sebelum seksi Playground; ke-5 sebelum paragraf Kanto Creative / tautan "CONTACT". H3 (15): 1 kosong (sebelum contoh kode); 1 kosong (sebelum contoh "sh"); 13 di daftar Playground, semuanya kosong kecuali yang ke-12, yang teks listing-nya "Check me all.". H4 (3, teks hanya di listing): "HTML + CSS", "sh", "JavaScript".
- Sub-copy, DIRINGKAS: suara menjadi lebih penting dalam interaksi dengan smart speaker dan earphone nirkabel; Ridgeline 40 adalah sound kit sederhana untuk desainer dan developer UX; ia menawarkan tiga sound kit; ia dapat dipakai sebagai file audio atau sebagai library "rl40-lib", dengan contoh HTML/CSS dan npm/JavaScript; sebuah Playground memungkinkan suara yang terdaftar dicoba/diunduh; situs disajikan sebagai riset oleh Kanto Creative Experience Center, dengan tautan "CONTACT".
- Produk/layanan unggulan, nama persis, listing akhir: tidak ada harga yang ditampilkan. Ketiga kit adalah 'SND01 "sine"' (Yasu Tanabe), 'SND02 "piano"' (Aya Tanizawa) dan 'SND03 "industrial"' (FACTORY SOUND JP), masing-masing dengan tautan "TRY" dan "DOWNLOAD" dan pernyataan "Free to use.". Suara Playground, menurut deskripsi listing-nya, untuk button tap, disabled button, toggle, tap, swipe, select, open/close, processing, typing, notification, caution, celebration, dan alarm.
- NAMA testimoni saja: tidak ada di listing akhir — tidak ada seksi testimoni atau nama testimoni yang ditemukan. Orang-orang bernama di atas adalah kreator sound kit, bukan testimoni.
- Detail kontak footer: tidak ada yang diamati. Footer di listing akhir (contentinfo) hanya berisi "KANTO CREATIVE INC." — tidak ada alamat pos, nomor telepon, atau alamat email. Footer itu sendiri tidak pernah terlihat secara visual.
- Jumlah video dan iframe, dari listing halaman: 0 video, 0 iframe. Listing berisi 3 gambar (alt text "田辺康", "谷沢彩", "FACTORY SOUND JP"); pemeriksaan gambar browser melaporkan 0 gambar HTML decoded di setiap tampilan.
- Gerakan/animasi: tidak ada yang diamati, dan tidak ada durasi yang ditebak. Kegagalan pemuatan / area kosong: selain hero, seluruh beranda di bawahnya tidak pernah ter-render secara visual; sub-halaman semuanya halaman "not found" (lihat §4). Tidak ada error lain yang ditampilkan.
- **Ridgeline 40 adalah kandidat penggantian menyeluruh (wholesale replacement): beranda tidak pernah melewati gerbang unmute/play dan kelima sub-halaman not-found — build ini harus diganti seluruhnya begitu observasi langsung berhasil.**

## §2 Struktur halaman
- `index.html` — beranda (gerbang hero intro layar penuh + konten listing-only di balik gerbang: 5 H2 kosong, 15 H3, 3 H4, tiga sound kit, Playground, seksi Kanto Creative, footer "KANTO CREATIVE INC."; 0 video, 0 iframe).
- `pricing.html` — halaman not-found ("40" samar + "The requested URL was not found on this server."; tanpa H1).
- `about.html` — halaman not-found, identik dengan /pricing (tanpa H1).
- `blog.html` — halaman not-found, identik dengan /pricing (tanpa H1).
- `contact.html` — halaman not-found, identik dengan /pricing (tanpa H1).
- `careers.html` — halaman not-found, identik dengan /pricing (tanpa H1).
- `style.css` — gaya (gerbang entrance fixed; panel catatan).
- `script.js` — catatan.

## §3 Homepage
- Atas seperti SEEN: hero layar penuh biru-abu pucat saja — teks biru di tengah atas "Crafted UI sound assets for UX developers.", "Ridgeline 40" putih outline besar di tengah dengan bayangan lembut, dan di bawah teks biru "Please unmute the sound to explore." dengan tombol play persegi biru. Tidak ada navigasi, menu, logo, produk, testimoni, atau footer yang terbaca jelas di screenshot mana pun.
- H1: tidak ada.
- Heading dalam urutan halaman: 5 H2 (semuanya teks kosong di listing), 15 H3 (14 kosong, ke-12 "Check me all."), 3 H4 ("HTML + CSS", "sh", "JavaScript") — semuanya listing-only.
- Sub-copy: lihat ringkasan di §1 (smart speaker; sound kit sederhana; tiga kit; file audio atau library "rl40-lib"; contoh HTML/CSS dan npm/JavaScript; Playground; riset Kanto Creative Experience Center; tautan "CONTACT").
- Produk/layanan: tiga kit 'SND01 "sine"' (Yasu Tanabe), 'SND02 "piano"' (Aya Tanizawa), 'SND03 "industrial"' (FACTORY SOUND JP); masing-masing "TRY" + "DOWNLOAD" + "Free to use."; tidak ada harga.
- Testimoni: tidak ada.
- Footer (listing-only): "KANTO CREATIVE INC."; tidak ada alamat pos, telepon, atau email.
- Varian setelah reload: tidak ada — hero dan listing yang identik kembali.

## §4 Sub-halaman
- /pricing, /about, /blog, /contact dan /careers: kelima sub-halaman identik di atas dan tidak berisi konten yang dapat dipakai. Masing-masing menampilkan "40" putih outline besar yang sangat samar di tengah — digit ketiga tidak terbaca jelas di screenshot — dan teks biru kecil di tengah: "The requested URL was not found on this server." Tidak ada H1, heading, fakta kunci, konten pricing, about, blog, contact, atau careers di satu pun. Judul tab masing-masing tidak berubah ("Ridgeline 40: Crafted UI sound assets for UX developers").

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 4 `<img>` di HTML mentah (listing melaporkan 3 gambar dengan alt text "田辺康", "谷沢彩", "FACTORY SOUND JP"; pemeriksaan gambar browser melaporkan 0 decoded — lihat §12).
- Gerakan: tidak ada yang diamati di screenshot mana pun; hero identik piksel sepanjang waktu. Animasi terukur di CSS (lihat §7) berada di elemen di balik gerbang dan tidak pernah terlihat.
- Loading: selain hero, seluruh beranda di bawahnya tidak pernah ter-render secara visual.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Grotesk" (sans-serif, main) + Helvetica + "Ridgeline 40" (font ikon) + stack Jepang 游ゴシック/YuGothic.
- Warna token: biru #32f (×127 di CSS); putih #fff; #f0f0f0.
- Elemen utama: `.entrance_entrance { position:fixed; top:0; left:0; width:100%; height:100% }`; `.entrance_wireButton { transition:all .5s cubic-bezier(0.075, 0.82, 0.165, 1); border-radius:3px }`; breakpoint `@ridgeline40(min-width: 767px)` (×46).

## §7 Animasi — ringkasan
- Animasi terukur (CSS): header_arrow-bottom 1s ease-in-out infinite; playground_arrow-left 1s ease-in-out infinite; playground_arrow-right 1s ease-in-out infinite. Keyframes bg3d_opacityLoop dan playground_opacityLoop ADA di CSS tetapi TIDAK dipakai oleh aturan animation mana pun.
- Transisi: all .1s–1s; tersering cubic-bezier(0.55,0.055,0.675,0.19) ×21, cubic-bezier(0.215,0.61,0.355,1) ×20, cubic-bezier(0.075,0.82,0.165,1) ×17, ease-out ×8.
- Easing tersering: cubic-bezier(0.55,0.055,0.675,0.19) ×21.
- prefers-reduced-motion: TIDAK ADA (0 penyebutan di CSS).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Gerbang entrance fixed (.entrance_entrance) | tidak berlaku (position:fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Animasi header_arrow-bottom 1s infinite | 1 detik (animation:1s ease-in-out infinite header_arrow-bottom, terverifikasi di CSS) | ease-in-out | Terverifikasi |
| 3 | Animasi playground_arrow-left 1s infinite | 1 detik (animation:1s ease-in-out infinite playground_arrow-left, terverifikasi di CSS) | ease-in-out | Terverifikasi |
| 4 | Animasi playground_arrow-right 1s infinite | 1 detik (animation:1s ease-in-out infinite playground_arrow-right, terverifikasi di CSS) | ease-in-out | Terverifikasi |
| 5 | Transisi tombol entrance (.entrance_wireButton) | 0,5 detik (transition:all .5s cubic-bezier(0.075,0.82,0.165,1), terverifikasi di CSS) | cubic-bezier(0.075,0.82,0.165,1) | Terverifikasi |
| 6 | Transisi umum all .2s | 0,2 detik (transition:all .2s cubic-bezier(0.215,0.61,0.355,1), terverifikasi di CSS) | cubic-bezier(0.215,0.61,0.355,1) | Terverifikasi |
| 7 | Transisi hover all .1s | 0,1 detik (transition:all .1s cubic-bezier(0.55,0.055,0.675,0.19), terverifikasi di CSS) | cubic-bezier(0.55,0.055,0.675,0.19) | Terverifikasi |
| 8 | 0 `<video>` di listing dan di HTML mentah | tidak berlaku (0 video di listing dan 0 di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | 0 `<iframe>` di listing | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS | TIDAK ADA (0 penyebutan di CSS) | tidak berlaku (tidak ada aturan motion terkurangi) | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 18/20.

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 4 `<img>` di HTML mentah (listing 3 gambar — lihat §12).
- Area kosong: seluruh beranda di bawah hero tidak pernah ter-render secara visual; screenshot pemuatan pertama tampak sebagai area pucat kosong.

## §10 Testimoni
- Tidak ada testimoni yang ditampilkan; tidak ada nama testimoni. Orang-orang bernama (Yasu Tanabe, Aya Tanizawa, FACTORY SOUND JP) adalah kreator sound kit, bukan testimoni.
- Paket "Interface Sounds 01/02/03" seharga $49 dan testimoni yang diatribusikan ke Danilo, Daniel, dan Ben muncul hanya di satu listing awal yang tidak dapat diverifikasi ulang — TIDAK dibangun (lihat §12).

## §11 Harga
- Tidak ada harga yang ditampilkan di listing akhir; ketiga kit dinyatakan "Free to use.".
- Literal "USD" ×0 di HTML mentah.

## §12 Perbedaan dan catatan
- Raw vs browser — H1: mentah ×0, listing ×0 — konsisten; tidak ada H1 di mana pun.
- Raw vs browser — gambar: mentah 4 `<img>`, listing 3 gambar (alt "田辺康", "谷沢彩", "FACTORY SOUND JP") — build mengikuti listing (konten di balik gerbang tidak dibangun sebagai gambar).
- Raw vs browser — "Free to use." TIDAK ada di HTML mentah (JS-rendered / listing-only); build mengikuti listing.
- Ketidakkonsistenan observasi: sebuah listing halaman awal, yang terlihat setelah scroll pertama, tampak menampilkan beranda yang berbeda (paket "Interface Sounds 01", "Interface Sounds 02" dan "Interface Sounds 03" seharga $49, testimoni yang diatribusikan ke Danilo, Daniel, dan Ben, footer "© 2025 Ridgeline 40"). Setiap listing setelahnya dan pembacaan ulang teks (tampilan v12–v16) secara konsisten menampilkan beranda Kanto Creative / rl40-lib yang dilaporkan di §1, tanpa harga dan tanpa testimoni. Listing awal tidak dapat diverifikasi ulang karena tampilan sebelumnya kedaluwarsa — paket $49 dan nama testimoni itu TIDAK disajikan sebagai temuan terverifikasi dan TIDAK dibangun; build mengikuti listing yang kemudian, yang konsisten teramati ulang.
- Keyframes bg3d_opacityLoop dan playground_opacityLoop ada di CSS tetapi tidak dipakai oleh aturan animation mana pun — tidak dibangun sebagai animasi.
- Ridgeline 40 adalah kandidat penggantian menyeluruh (wholesale replacement): beranda tidak pernah melewati gerbang unmute/play dan kelima sub-halaman not-found — build ini harus diganti seluruhnya begitu observasi langsung berhasil.
