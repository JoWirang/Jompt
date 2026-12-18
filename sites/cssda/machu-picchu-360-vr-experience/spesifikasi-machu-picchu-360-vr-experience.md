# Spesifikasi — Kestrel Works Nine 360° VR Experience (batch 248, #1236)

Situs: https://kestrelworksnine.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://kestrelworksnine.example — judul "Home - Kestrel Works Nine 360 Video and VR". URL akhir menambahkan "#/" (hash routing).
- Panel pemblokir: TIDAK ada banner cookie, modal, pop-up, sign-in wall, atau bot check. Satu-satunya overlay adalah layar loading milik situs sendiri: layar biru gelap dengan logo gunung segitiga, "Kestrel Works Nine | 360" dan "LOADING" dengan persentase. Ia naik dari 0 ke 92% lalu macet di 92% selama setidaknya sekitar 85 detik saat pertama dimuat (masih 92% setelah menunggu 15, 35, 55, dan 85 detik); ia selesai hanya setelah scrolling dicoba. Setelah reload tunggal ia kembali menampilkan 92%, lalu selesai dalam 30 detik menunggu berikutnya. Tidak ada varian.
- Scrolling: halaman tidak di-scroll sama sekali — ia adalah satu viewport layar penuh tanpa konten yang dapat di-scroll dan tanpa footer konvensional. Strip atas (pita "Laurel Gallery HONORS" di kiri atas; "ABOUT THE EXPERIENCE" di kanan atas) dan strip bawah tetap di tempat yang sama sepanjang waktu, karena tampilan tidak pernah bergerak.
- Home bekerja: halaman tetap di atas tanpa navigasi dan tanpa perubahan yang terlihat (ia sudah di atas). Reload bekerja: kembali ke layar loading yang sama lalu ke beranda yang sama, tanpa perubahan layout, teks, atau URL.
- H1: TIDAK ada — listing halaman tidak berisi elemen heading sama sekali; "Kestrel Works Nine | 360" di tengah adalah teks gambar/logo, terbaca jelas (SEEN) di screenshot tetapi bukan heading.
- Sub-copy: tidak ada copy paragraf di beranda di luar label singkat yang dikutip di §3.
- Produk/layanan unggulan dan harga: tidak ada — tidak ada produk, layanan, harga, toko, atau elemen pricing yang ditampilkan di beranda.
- NAMA testimoni saja: tidak ada — tidak ada testimoni yang ditampilkan.
- Detail kontak footer: tidak ada — tidak ada seksi footer dan tidak ada email, nomor telepon, alamat pos, atau detail kontak di mana pun di beranda; satu-satunya teks strip bawah adalah "CRAFTED BY Vantor | 360 FLY".
- Jumlah video dan iframe dari listing halaman: 0 video dan 0 iframe (listing berisi 11 item total: 4 gambar, 6 tautan, dan 1 main landmark, tanpa elemen video atau iframe).
- Gerakan/animasi yang diamati, TANPA menebak durasi: tidak ada video bergerak atau animasi yang jelas diamati di tampilan diam; adegan 3D tampak pada dasarnya identik antar screenshot yang diambil selang satu menit. Satu-satunya perubahan yang diamati adalah persentase loading yang naik dari 0 ke 92%.
- Kegagalan pemuatan / area kosong: loader macet di 92% saat pertama dimuat (lihat di atas). Setelah dimuat, adegan, logo, dan semua teks sudut ter-render; tidak ada area kosong yang tersisa di beranda. Satu tampilan halaman belakangan sempat melaporkan beberapa ikon kecil sebagai tidak tersedia dalam pemeriksaan gambarnya, tetapi screenshot pada saat itu tetap menampilkannya, jadi ini tidak diperlakukan sebagai kegagalan yang terkonfirmasi.

## §2 Struktur halaman
- `index.html` — beranda (layar loading + strip atas + adegan 3D layar penuh + "Kestrel Works Nine | 360" + dua opsi bandwidth + strip bawah; TIDAK ada H1; TIDAK ada footer).
- `pricing.html` — halaman error 404 Chrome (TIDAK ada H1 + "This kestrelworksnine.example page can’t be found" + "No web page was found for the web address: https://kestrelworksnine.example" + "HTTP ERROR 404").
- `about.html` — H1 "ABOUT THE Kestrel Works Nine EXPERIENCE" SEEN + strip gambar gunung sempit + area putih kosong besar di setengah kiri + teks di kanan (URL akhir /about#/).
- `blog.html` — halaman error 404 Chrome, identik dengan /pricing untuk https://kestrelworksnine.example (TIDAK ada H1).
- `contact.html` — halaman error 404 Chrome, identik dengan /pricing untuk https://kestrelworksnine.example (TIDAK ada H1).
- `careers.html` — halaman error 404 Chrome, identik dengan /pricing untuk https://kestrelworksnine.example (TIDAK ada H1).
- `style.css` — gaya (loader biru gelap; viewport layar penuh; panel catatan).
- `script.js` — catatan.

## §3 Homepage
- Atas seperti SEEN: adegan 3D layar penuh Kestrel Works Nine — gunung berteras hijau, reruntuhan batu, lembah, dan langit biru berawan — memenuhi seluruh viewport. Kiri atas: pita gelap kecil "Laurel Gallery HONORS". Kanan atas: "ABOUT THE EXPERIENCE" dengan ikon kecil Facebook ("f") dan burung Twitter. Tengah: logo gunung segitiga warna-warni besar di atas teks gambar "Kestrel Works Nine | 360", dan di bawahnya dua ikon berlian berlabel "LOW BANDWIDTH EXPERIENCE" dan "HIGH BANDWIDTH EXPERIENCE". Kiri bawah: ikon headset dan catatan "THIS EXPERIENCE IS BEST VIEWED WITH A VR HEADSET AND A GOOD PAIR OF HEADPHONES". Kanan bawah: "CRAFTED BY Vantor | 360 FLY".
- H1: TIDAK ada — tidak ada elemen h1–h6 di listing halaman.
- Heading dalam urutan halaman: tidak ada — tidak ada elemen h1–h6 di listing halaman, jadi tidak ada yang dicantumkan sebagai SEEN atau listing-only.
- Sub-copy: tidak ada copy paragraf di beranda di luar label singkat di atas.
- Produk/layanan: tidak ada; tidak ada harga.
- Testimoni: tidak ada.
- Footer: tidak ada — satu-satunya teks strip bawah adalah "CRAFTED BY Vantor | 360 FLY".
- Varian setelah reload: tidak ada perubahan — layar loading yang sama lalu beranda yang sama, URL dan judul yang sama.

## §4 Sub-halaman
- /pricing: TIDAK ada H1 dan tidak ada konten pricing; hanya halaman error 404 Chrome ("This kestrelworksnine.example page can’t be found", "No web page was found for the web address: https://kestrelworksnine.example", "HTTP ERROR 404"), judul tab "kestrelworksnine.example".
- /about (/about#/): H1 "ABOUT THE Kestrel Works Nine EXPERIENCE" — SEEN. Layout atas: strip gambar gunung sempit di atas, area putih kosong besar di setengah kiri, dan teks di kanan. Fakta kunci di atas, diringkas: Kestrel Works Nine disajikan sebagai pengalaman interaktif yang memungkinkan pengunjung menjelajahi gunung, kuil, dan ruang sakral situs itu; ia dibuat dengan kamera 360°, pemodelan 3D, dan desain suara untuk memberikan pengalaman virtual-reality yang dapat diakses siapa pun dengan koneksi internet. Tautan "ABOUT THE EXPERIENCE" situs juga ada di atas halaman ini.
- /blog: TIDAK ada H1 dan tidak ada konten blog; hanya halaman error 404 Chrome untuk https://kestrelworksnine.example
- /contact: TIDAK ada H1 dan tidak ada konten contact; hanya halaman error 404 Chrome untuk https://kestrelworksnine.example
- /careers: TIDAK ada H1 dan tidak ada konten careers; hanya halaman error 404 Chrome untuk https://kestrelworksnine.example

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 3 `<img>` di HTML mentah (listing berisi 4 gambar — lihat §12).
- Gerakan: tidak ada gerakan atau animasi yang diamati di screenshot; adegan 3D tampak identik antar screenshot selang satu menit. Tidak ada durasi yang dinyatakan dari browser.
- Loading: loader macet di 92% selama ≥85 detik saat pertama dimuat, selesai setelah scrolling dicoba; setelah reload selesai dalam 30 detik menunggu.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "a rounded display sans" (cursive/sans-serif) + "a humanist sans" (sans-serif).
- Warna token: biru gelap loader (rgba(38,52,65,0.9) / #263441); hitam #222 (loader-section); putih #fff.
- Elemen utama: `#loader-wrapper .loader-section { position:fixed; top:0; width:51%; height:100%; background:#222 }`; `.loaded #loader-wrapper .loader-section.section-left { transform:translateX(-100%); transition:all 0.7s 0.3s cubic-bezier(0.645,0.045,0.355,1) }`; `.animate-img { animation:spin 2s linear infinite }`.

## §7 Animasi — ringkasan
- Animasi terukur (CSS): spin 2s linear infinite (.animate-img); progress-bar-stripes 2s linear infinite (a CSS framework, library).
- Transisi: all 0.2s ease-out; all 0.3s ease-out; all 0.7s 0.3s cubic-bezier(0.645,0.045,0.355,1) (loader exit); all 1s ease; transform .3s ease-out; transform .6s ease-in-out; width .6s ease; opacity .15s linear; border-color ease-in-out .15s.
- Easing tersering: ease-out ×55; ease-in-out ×18; ease ×15.
- prefers-reduced-motion: TIDAK ADA (0 penyebutan di CSS).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Layar loading keluar (.loaded #loader-wrapper .loader-section) | 0,7 detik, delay 0,3 detik (transition:all 0.7s 0.3s cubic-bezier(0.645,0.045,0.355,1), terverifikasi di CSS) | cubic-bezier(0.645,0.045,0.355,1) | Terverifikasi |
| 2 | Loader macet di 92% (teramati, persisten) | ≥85 detik (loader macet di 92% selama ≥85 detik, selesai setelah scrolling dicoba, teramati di browser) | tidak berlaku (tidak ada gerakan selama macet) | Terverifikasi |
| 3 | Animasi spin (.animate-img) | 2 detik (animation:spin 2s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 4 | Transisi .image-wrapper/.vr-wrapper | 0,3 detik (transition:all 0.3s ease-out, terverifikasi di CSS) | ease-out | Terverifikasi |
| 5 | Transisi .btn-diamond | 0,3 detik (transition:all 0.3s ease-out, terverifikasi di CSS) | ease-out | Terverifikasi |
| 6 | Transisi hover .btn-navigate .a-container | 0,2 detik (transition:all 0.2s ease-out, terverifikasi di CSS) | ease-out | Terverifikasi |
| 7 | Transisi .loaded .loader-cover | 0,3 detik (transition:0.3s ease-out, terverifikasi di CSS) | ease-out | Terverifikasi |
| 8 | 0 `<video>` di listing dan di HTML mentah | tidak berlaku (0 video di listing dan 0 di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | 0 `<iframe>` di listing | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS | TIDAK ADA (0 penyebutan di CSS) | tidak berlaku (tidak ada aturan motion terkurangi) | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 18/20.

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 3 `<img>` di HTML mentah (listing berisi 4 gambar — lihat §12).
- Area kosong: setengah kiri atas /about tampak sebagai area putih kosong besar di screenshot.

## §10 Testimoni
- Tidak ada testimoni yang ditampilkan; tidak ada nama testimoni.

## §11 Harga
- Tidak ada harga di mana pun; tidak ada produk, layanan, atau elemen pricing.
- Literal "USD" ×0 di HTML mentah.

## §12 Perbedaan dan catatan
- Raw vs browser — gambar: mentah 3 `<img>`, listing 4 gambar — satu gambar di listing tidak hadir sebagai `<img>` di HTML mentah (kemungkinan latar CSS); build mengikuti listing (teks dan label).
- Raw vs browser — H1: mentah ×0, listing ×0 — konsisten; tidak ada H1 di beranda.
- Situs memakai hash routing — hanya "#/" dan "/about#/" yang resolve; /pricing, /blog, /contact dan /careers mengembalikan halaman error 404 Chrome.
- Apakah adegan 3D beranda beranimasi seiring waktu tidak dapat dikonfirmasi dari screenshot diam, yang tampak pada dasarnya tidak berubah; dan waktu persis pemuatan pertama melewati 92% tidak dapat ditetapkan, karena pemuatan selesai selama upaya scrolling, bukan pada momen yang diamati.
- Satu tampilan halaman belakangan sempat melaporkan beberapa ikon kecil sebagai tidak tersedia dalam pemeriksaan gambarnya, tetapi screenshot pada saat itu tetap menampilkannya, jadi ini tidak diperlakukan sebagai kegagalan yang terkonfirmasi.
