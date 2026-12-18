# Spesifikasi — Signal Press 95 (batch 243, #1213)

Situs: https://signalpress95.example → https://signalpress95.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://signalpress95.example redirect ke https://signalpress95.example (www ditambahkan) — judul "Signal Press 95 | Explore the history of Black American music".
- Header hitam fixed di atas: "Signal Press 95" (kiri), kotak "Search", tombol "Support Us", "Menu" (kanan).
- H1 SEEN: "EXPLORE THE HISTORY OF BLACK AMERICAN MUSIC"; eyebrow "THE Signal Press 95"; kotak pencarian "Search artists, genres, and history".
- "TRENDING ARTISTS" SEEN: Muddy Waters, T-Bone Walker, Big Mama Thornton, Lesley Riddle, The Originators, Lead Belly, B.B. King.
- Kolom "NEWS" dengan dua kartu: "Future Changes and Features Coming to the BMP" dan "Introducing: Exhibits"; ilustrasi hero gelap besar berupa penyanyi/musisi garis (empat sosok SEEN).
- Exhibits (3): "BLACK WOMEN: THE OGS OF ROCK & ROLL — BIG MAMA THORNTON", "BEYONCÉ AND COUNTRY MUSIC", "PORTLAND: THE LOST CITY OF JAZZ".
- Artists (4): "LITTLE RICHARD", "ROBERT JOHNSON", "BLIND LEMON JEFFERSON", "PUBLIC ENEMY".
- Genres (4): "ROCK & ROLL", "DOO-WOP", "PSYCHEDELIC SOUL", "RHYTHM & BLUES".
- TIDAK ADA harga, testimoni, nomor telepon, atau alamat pos.
- Footer (pass pertama): sosial "Instagram", "LinkedIn", "Substack", "Spotify", "YouTube"; email "hello@signalpress95.example"; "© 2023 Signal Press 95, Inc. All rights reserved."
- Jumlah video dan iframe dari listing halaman: 0 video, 0 iframe; 0 video, 0 iframe di HTML mentah.
- /pricing, /about, /blog, /contact, /careers: semuanya halaman 404 putih polos (H1 "Page not found").

## §2 Struktur halaman
- `index.html` — beranda (header fixed + hero + trending artists + news + exhibits + artists + genres + tim + stay in the know + footer pass pertama).
- `pricing.html` — halaman 404 putih polos (H1 "Page not found" + "The page you're looking for has either moved or doesn't exist.").
- `about.html` — halaman 404 putih polos yang sama.
- `blog.html` — halaman 404 putih polos yang sama.
- `contact.html` — halaman 404 putih polos yang sama.
- `careers.html` — halaman 404 putih polos yang sama.
- `style.css` — gaya (latar #141414; aksen #ff6d12; Neuemontreal / Neueworld Condensed; token terukur dari terminal).
- `script.js` — catatan + tombol "Support Us" / "Menu" tanpa perilaku.

## §3 Homepage
- Atas seperti SEEN: header hitam seperti §1; eyebrow "THE Signal Press 95"; H1 "EXPLORE THE HISTORY OF BLACK AMERICAN MUSIC"; kotak pencarian "Search artists, genres, and history"; daftar "TRENDING ARTISTS" seperti §1; kolom "NEWS" dengan dua kartu seperti §1; ilustrasi hero gelap besar berupa penyanyi/musisi garis (empat sosok SEEN).
- H1, teks persis, SEEN: "EXPLORE THE HISTORY OF BLACK AMERICAN MUSIC".
- Ringkasan: situs menampilkan diri sebagai pameran interaktif yang merayakan, mempromosikan, dan melestarikan musik Amerika kulit hitam, menampilkan sejarah itu sebagai kisah Amerika.
- Heading dalam urutan halaman, semua SEEN: H1 "EXPLORE THE HISTORY OF BLACK AMERICAN MUSIC"; H3 "Future Changes and Features Coming to the BMP"; H3 "Introducing: Exhibits"; H2 "EXHIBITS"; H3 "BLACK WOMEN: THE OGS OF ROCK & ROLL — BIG MAMA THORNTON"; H3 "BEYONCÉ AND COUNTRY MUSIC"; H3 "PORTLAND: THE LOST CITY OF JAZZ"; H2 "EXPLORE ARTISTS"; H3 "LITTLE RICHARD"; H3 "ROBERT JOHNSON"; H3 "BLIND LEMON JEFFERSON"; H3 "PUBLIC ENEMY"; H2 "EXPLORE GENRES"; H3 "ROCK & ROLL"; H3 "DOO-WOP"; H3 "PSYCHEDELIC SOUL"; H3 "RHYTHM & BLUES"; H2 "THE TEAM BEHIND THE SCENES"; H2 "STAY IN THE KNOW". Tidak ada heading lain yang SEEN atau di listing.
- Produk/layanan: exhibits, artists, dan genres seperti §1. Harga: tidak ada.
- Testimoni: tidak ada yang diamati. Tidak ada bagian testimoni, teks testimoni, atau NAMA testimoni yang SEEN atau di listing.
- Footer (pass pertama): seperti §1. Tidak ada nomor telepon atau alamat pos yang SEEN.
- Kegagalan pemuatan: pada pass scroll pertama, gambar exhibit, artis, dan genre muncul sebagai persegi kosong abu-abu polos dan browser melaporkan mereka sebagai pending (3 pending di langkah exhibits, 4 di langkah artists, 8 di langkah genres). Setelah Home/reload dan pada pass scroll kedua gambar yang sama ter-decode dan SEEN berwarna — pemuatan lambat, bukan kegagalan permanen. Tidak ada gambar yang dilaporkan tidak tersedia.
- Varian: bagian atas tidak berubah setelah satu reload. Footer BERBEDA pada kembalian berikutnya ke beranda setelah pengecekan sub-halaman (lihat §12).

## §4 Sub-halaman
- /pricing: H1 SEEN "Page not found". Bagian atas: halaman putih polos, tidak ada header, footer, navigasi, pricing, atau konten lain yang SEEN; listing halaman hanya berisi H1 itu dan teks "The page you're looking for has either moved or doesn't exist." Tidak ada fakta pricing yang diamati.
- /about: H1 SEEN "Page not found". Bagian atas 404 putih polos yang sama; tidak ada fakta about/tim yang diamati.
- /blog: H1 SEEN "Page not found". Bagian atas 404 putih polos yang sama; tidak ada posting blog atau fakta lain yang diamati.
- /contact: H1 SEEN "Page not found". Bagian atas 404 putih polos yang sama; tidak ada detail kontak, formulir, atau fakta lain yang diamati.
- /careers: H1 SEEN "Page not found". Bagian atas 404 putih polos yang sama; tidak ada pekerjaan atau fakta lain yang diamati.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 14 `<img>` di HTML mentah.
- Animasi teramati browser: tidak ada yang diamati. Ilustrasi hero dan tim serta gambar exhibit/artis/genre statis di screenshot; tidak ada autoplay, gerakan carousel, atau gerakan lain yang terlihat berubah antar screenshot. Tidak ada durasi yang dinyatakan.
- Kegagalan: gambar pending/abu-abu pada pass pertama (3/4/8), ter-decode pada pass kedua (lihat §3).
- Varian setelah reload: bagian atas tidak berubah; footer berbeda pada kembalian berikutnya (lihat §12); nama/peran anggota tim hanya listing-only pada pass pertama dan tidak ada di listing pada kembalian terakhir — tidak ada nama anggota tim yang dilaporkan sebagai terverifikasi.

## §6 Warna dan tipografi (terukur dari terminal)
- Warna token: --background #141414; --highlight #ff6d12.
- Font: Neuemontreal; Neueworld Condensed; fallback Arial / Helvetica Neue / Verdana / sans-serif.

## §7 Animasi — ringkasan
- Keyframes di CSS (1): spin (.8s linear infinite — spinner loader Webflow).
- Durasi terukur: spin .8s linear infinite; transisi tersering all .3s (4×); all .3s + box-shadow .2s (2×); all .2s cubic-bezier(.165, .84, .44, 1); background-color .1s + color .1s; box-shadow .2s; opacity .5s; transform .5s; width .5s.
- Easing: cubic-bezier(.165, .84, .44, 1) 1×; transisi lain tanpa easing (default ease).
- prefers-reduced-motion: TIDAK ADA di CSS (0 penyebutan).
- Header: `.nav { z-index: 999; height: 60px; position: fixed; top: 0; left: 0; right: 0; }` — header fixed, terverifikasi di CSS.
- Sticky di CSS: `.sticky { position: sticky; top: 60px; }`, `.sticky-image-wrapper { position: sticky; top: 125px; }`, `.genre_sticky--content { position: sticky; top: 60px; }`, dan beberapa lagi.
- Page loader: `.page-loader { position: fixed; inset: 0%; z-index: 9999; }` — ada di CSS; tidak diamati sebagai elemen terpisah di browser.
- "Verifying..." Cloudflare hanya listing-only di beranda, tidak pernah terlihat di screenshot — bukan bot check yang SEEN; tidak dibangun dan tidak dicatat sebagai panel.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header fixed (.nav, height 60px) | tidak berlaku (position:fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Page loader + spin | 0,8 detik (spin .8s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 3 | Transisi umum (tersering di CSS) | 0,3 detik (transition all .3s, tersering di CSS) | ease (default, tidak tertulis eksplisit) | Terverifikasi |
| 4 | Transisi opacity / transform .5s | 0,5 detik (transition opacity .5s / transform .5s, terverifikasi di CSS) | ease (default, tidak tertulis eksplisit) | Terverifikasi |
| 5 | Transisi all .2s cubic-bezier | 0,2 detik (transition all .2s, terverifikasi di CSS) | cubic-bezier(.165, .84, .44, 1) | Terverifikasi |
| 6 | Bagian sticky (.sticky, top 60px) | tidak berlaku (position:sticky, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 7 | 0 `<video>` di listing dan di HTML mentah | tidak berlaku (0 video di listing dan 0 di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 8 | 0 `<iframe>` di listing | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 9 | Gambar pending saat pemuatan pertama | tidak tercatat (gambar dimuat progresif tanpa durasi tercatat) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS | TIDAK ADA (0 penyebutan di CSS) | tidak berlaku (animasi hanya saat motion diizinkan) | Terverifikasi |

§8A counts: V=8, B=2, X=0. Filled: 16/20.

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 14 `<img>` di HTML mentah.
- Gambar pending/abu-abu pada pass pertama (3/4/8), ter-decode pada pass kedua.

## §10 Testimoni
- TIDAK ADA testimoni dan TIDAK ADA nama testimoni yang SEEN atau listing-only.

## §11 Harga
- TIDAK ADA harga yang SEEN atau listing-only.

## §12 Perbedaan dan catatan
- H1 mentah ×1: "EXPLORE THE HISTORY OF BLACK AMERICAN MUSIC" — sama dengan listing browser (SEEN).
- Raw vs browser — heading: H2/H3 mentah Title Case ("Exhibits", "Explore Artists", "Black Women: The OGs of Rock & Roll — Big Mama Thornton") vs SEEN ALL-CAPS ("EXHIBITS", "EXPLORE ARTISTS", "BLACK WOMEN: THE OGS OF ROCK & ROLL — BIG MAMA THORNTON") — build memakai bentuk SEEN (huruf kapital), menunggu Moy.
- Raw vs browser — footer: footer HTML mentah cocok dengan varian kembalian terakhir (sosial Instagram, TikTok, Twitter, Spoutible, Facebook, Patreon; "© 2023 Signal Press 95"; Fractured Atlas; TIDAK ADA email hello@signalpress95.example di HTML mentah), BUKAN dengan footer pass pertama yang SEEN — build memakai footer pass pertama sesuai instruksi, menunggu Moy; varian kembalian terakhir dicatat di sini.
- Raw vs browser — /pricing: H1 mentah ×1 "Page not found" — sama dengan listing browser (SEEN).
- Nama anggota tim tidak terverifikasi (listing-only pass pertama, tidak ada di listing kembalian terakhir) — tidak dibangun.
- "Verifying..." Cloudflare listing-only — tidak dibangun, tidak dicatat sebagai panel.
- Tidak ada literal "USD" di situs ini; tidak ada harga dengan simbol "$" di situs ini.
