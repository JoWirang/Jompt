# Spesifikasi Replika 1:1 — Pebble Craft Group — https://pebblecraftgroup.example

Gabungan No. 778 (DPS batch 116, Landbook). Diobservasi live 29 Nov 2026, browser cloud Env 1, desktop, homepage dimuat 2× + di-scroll penuh + homepage di-reload 1×, satu halaman kedua dibuka, elemen interaktif utama di-hover 2×. Observasi PARTIAL (body homepage kosong). Teks HANYA dari screenshot (bukan page data); teks Jerman verbatim. Tidak ada form yang diisi (tidak ada email yang dimasukkan), tidak ada login yang dicoba, tidak ada cookie banner yang diklik.

## 1. Identitas

- Nama situs: Pebble Craft Group
- URL: https://pebblecraftgroup.example
- Jenis: situs merek/toko (Shop, Blog, Über uns) — Vue SPA.
- Bahasa: DE.
- Observasi PARTIAL: body homepage KOSONG di semua load (tanpa scrollbar, tanpa footer); draft hanya header + strip cookie (§12) + teks modal newsletter (§12).

## 2. Struktur

- Satu baris header tipis di atas halaman off-white pucat: "Hallo. Wir sind Pebble Craft Group" di kiri dengan huruf gaya mesin ketik berjarak lebar (huruf B digambar sebagai huruf bersilangan yang distilasi), lalu "DE" dalam lingkaran kecil, lalu "Shop", "Blog", dan "Über uns", masing-masing dengan lingkaran kecil berisi panah kanan, dan ikon tas belanja outline serta lingkaran kaca pembesar di ujung kanan.
- Di bawah header, body homepage sepenuhnya blank off-white pucat di semua load, tanpa scrollbar dan tanpa konten yang muncul saat scroll; tidak ada footer yang pernah terlihat.
- Strip cookie hitam kecil di bawah halaman (tidak menutupi halaman; tidak diklik, sesuai tugas).
- Pada load ke-2 muncul modal newsletter di tengah di atas halaman abu-abu yang diredupkan; lingkaran tutupnya diklik untuk menutupnya dan tidak ada email yang dimasukkan.
- Urutan halaman: header — (body kosong) — strip cookie.

## 3. Warna

- Latar off-white pucat; teks hitam; strip cookie hitam dengan teks putih; modal newsletter berlatar off-white pucat dengan bingkai hitam di atas halaman abu-abu yang diredupkan.
- Described, no hex published. Nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- "Hallo. Wir sind Pebble Craft Group" memakai huruf gaya mesin ketik yang lebar dan berjarak; tautan nav memakai huruf kecil.
- Described, no hex published; tidak ada nama font yang dicatat di observasi browser. Nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Header satu baris tipis: sapaan di kiri, pemilih bahasa "DE" dalam lingkaran, tautan "Shop" / "Blog" / "Über uns" masing-masing dengan lingkaran panah, ikon tas dan kaca pembesar di kanan.
- Body homepage kosong: tidak ada konten, tidak ada scrollbar, tidak ada footer.
- Strip cookie hitam kecil menempel di bawah halaman.
- Modal newsletter di tengah halaman (muncul pada load ke-2) di atas halaman yang diredupkan.

## 6. Komponen

- Header: "Hallo. Wir sind Pebble Craft Group" — "DE" — "Shop" — "Blog" — "Über uns" — ikon tas belanja outline — ikon kaca pembesar dalam lingkaran.
- Cookie strip: "Wir verwenden Cookies:Wir können diese zur Analyse unserer Besucherdaten platzieren, um unsere Website zu verbessern, personalisierte Inhalte anzuzeigen. Für weitere Informationen zu den von uns verwendeten Cookies findest du in den Datenschutzbestimmungen." — tombol "Akzeptieren" (tidak diklik).
- Newsletter modal: "Willst du immer auf dem neusten Stand sein?" — "Melde dich für unseren Newsletter an." — "Deine E-Mail-Adresse" (placeholder field; tidak diisi).
- Halaman Shop: hanya filter yang terlihat: "Zielgruppe" — "Alle" — "Anwendungsbereich" — "Alle"; tidak ada produk yang pernah termuat dan sisa halaman tetap blank.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- "Hallo. Wir sind Pebble Craft Group" / "DE" / "Shop" / "Blog" / "Über uns"
- "Wir verwenden Cookies:Wir können diese zur Analyse unserer Besucherdaten platzieren, um unsere Website zu verbessern, personalisierte Inhalte anzuzeigen. Für weitere Informationen zu den von uns verwendeten Cookies findest du in den Datenschutzbestimmungen." / "Akzeptieren"
- "Willst du immer auf dem neusten Stand sein?" / "Melde dich für unseren Newsletter an." / "Deine E-Mail-Adresse"
- "Zielgruppe" / "Alle" / "Anwendungsbereich" / "Alle"

## 8. Animasi

- Tidak ada gerak yang tertangkap dalam dua keadaan (hover "Über uns" hanya fill swap tanpa gerak; modal muncul tanpa slide/fade teramati; scroll tidak menggerakkan apa pun).

### 8A. Daftar per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Hover ×2 | "Über uns" (juga "Shop", "Blog") | Lingkaran panah terisi hitam dengan panah putih | BELUM | tidak tercatat | Fill swap tanpa gerak; terminal: hover filter:invert(1) tanpa transisi (instant); "Shop" dan "Blog" tidak menunjukkan perubahan di screenshot |
| 2 | Load (ke-2) | Modal newsletter | Modal muncul di atas halaman yang diredupkan | BELUM | tidak tercatat | Dialog tanpa slide/fade teramati; pop-up §12; terminal: modal tanpa animasi/transisi, tampil pada kunjungan pertama (localStorage "firstTime") |
| 3 | Scroll | Body homepage | Tidak ada gerak; body tidak pernah bergerak atau menampilkan konten | BELUM | tidak tercatat | Terminal: tanpa animasi/keyframe scroll di CSS homepage |
| 4 | Load | Produk Shop | Produk tidak pernah termuat | BELUM | tidak tercatat | NOT YET — tidak teramati; terminal: setTimeout 600 ms sebelum getProducts() adalah jeda fetch, bukan animasi loading |

Terverifikasi: 0 animasi. BELUM: 4 animasi.

## 9. Halaman kedua

- "Shop" membuka https://pebblecraftgroup.example hanya filter yang terlihat ("Zielgruppe" / "Alle" / "Anwendungsbereich" / "Alle"); tidak ada produk yang pernah termuat di screenshot dan sisa halaman tetap blank. Halaman kedua didokumentasikan di sini, TIDAK dibangun sebagai view (produk tidak pernah load).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- PARTIAL: body homepage KOSONG di semua load (tanpa scrollbar/footer) — draft hanya header + strip cookie (§12) + teks modal newsletter (§12). Di build, hanya header yang dibangun; body dibiarkan kosong seperti aslinya.
- Halaman Shop hanya filter yang terlihat, produk tidak pernah load — didokumentasikan di §9, bukan dibangun.
- KOREKSI TERMINAL (dua arah): homepage memang shell Vue kosong (1.060 B, `<div id="app"></div>`); meski body tampak kosong di browser, JS homepage merotasi gambar intro tiap 2 detik (`setInterval … 2e3`). Rotasi ini tidak terlihat di browser observasi (body kosong), jadi TIDAK dibangun dan TIDAK masuk §8A — dicatat di sini saja.
- Modal newsletter muncul pada load ke-2 dan ditutup via lingkaran X sendiri; tidak ada email yang dimasukkan. Teks modal dicatat di §12; modal TIDAK dibangun sebagai elemen interaktif (pop-up §12).
- Tidak ada stand-in untuk situs ini (0 Terverifikasi; semua baris §8A BELUM, durasi "tidak tercatat").
- Tidak ada kontradiksi internal lain yang tercatat untuk situs ini.

## 12. Yang TIDAK direplika / tidak teramati

- Strip cookie — teks yang terlihat di screenshot: "Wir verwenden Cookies:Wir können diese zur Analyse unserer Besucherdaten platzieren, um unsere Website zu verbessern, personalisierte Inhalte anzuzeigen. Für weitere Informationen zu den von uns verwendeten Cookies findest du in den Datenschutzbestimmungen." Tombol yang terlihat: "Akzeptieren" (tidak diklik). TIDAK dibangun; teksnya hanya dicatat di sini.
- Modal newsletter — teks yang terlihat di screenshot: "Willst du immer auf dem neusten Stand sein?" / "Melde dich für unseren Newsletter an." / "Deine E-Mail-Adresse" (placeholder field; tidak diisi). TIDAK dibangun; teksnya hanya dicatat di sini (pop-up §12).
- Body homepage — kosong di semua load; tidak ada konten yang bisa direplika.
- Halaman Shop — hanya filter yang terlihat; produk tidak pernah termuat.
- Footer — tidak pernah terlihat.
## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 1.060 B (curl 1×, UA Mozilla/5.0 … Chrome/120.0.0.0; cocok cek silang parent: 1.060 B shell JS, "Pebble Craft Group" 1×). Stack: Vue SPA. Homepage HANYA shell tipis: `<div id="app"></div>` + `<noscript>` + 2 script (`chunk-vendors`, `app.cec908f9.js`) + 1 CSS. Body kosong di browser konsisten dengan shell ini, bukan situs mati. File mentah hanya di /tmp/brentano-cek, sudah dihapus setelah selesai.

- CSS: `/css/app.f66cafe9.css` — 200, 159.413 B (Bootstrap 4/5 + Vue app + situs). JS: `/js/app.cec908f9.js` — 200, 103.133 B (dibedah untuk logika modal + timer).
- H1: tidak ada `<h1>` di homepage (konten dirender client-side oleh Vue).
- Header: `position:sticky;top:0`, `background-color:#fbf5f1`, `border-bottom:1px solid #000`.
- Keyframes: `fadeIn` (`0%{opacity:0}to{opacity:1}`), `fadeInDown`, `fadeInUp`, `fadeOut`, `scaleIn` (`scale(0)→scale(1)`), `slideDown` (`top:0→top:100%`), `slideUp` (`top:100%→top:0`). Pemakaian terukur: `.cart.cartProducts { animation:slideUp .3s 0s forwards }`, `.cart:not(.cartProducts)>.row { animation:fadeIn .5s 0s forwards }`, `.cart.cartClose { animation:slideDown .3s 0s forwards }`, `.productPreview { animation:fadeIn .5s 0s forwards }`, `.product .product__content { animation:fadeIn .7s 0s forwards }`. `fadeInDown`/`fadeInUp`/`fadeOut`/`scaleIn` didefinisikan tapi TIDAK dipakai di aturan mana pun (sisa library).
- Lingkaran panah nav (r1): `header nav ul li a .btn-icon-right { width:30px;height:30px; border:1px solid #000; border-radius:100%; background:url(/img/button-up….svg) #fff; transform:rotate(90deg) }` (25px di breakpoint kecil); hover: `header nav ul li a:hover .btn-icon-right { filter:invert(1) }` — TIDAK ADA properti `transition` pada aturan ini (transisi `transform .2s` hanya ada pada tombol `.btn-icon-search`/`.btn-icon-up` yang lain) — fill swap instan per CSS. Pola sama pada lingkaran bahasa DE: `header .selector__language li a { width:30px;height:30px;border:1px solid #000;border-radius:100% }`, hover `background-color:#000;color:#fff` (tanpa transisi).
- Modal newsletter (r2): `.newsletter-container { position:fixed;top:0;left:0;right:0;bottom:0;z-index:130;background-color:rgba(0,0,0,.5);display:flex;… }`, `.newsletter-box { background-color:#fbf5f1;border:1px solid #000;max-width:500px;padding:30px }` — TIDAK ADA `animation`/`transition` pada container maupun box (muncul instan per CSS). Logika tampil di `app.js`: `localStorage.getItem("firstTime")` → `this.isShow=!0` (modal hanya pada kunjungan pertama); tidak ada `setTimeout` untuk memunculkan modal.
- Cookie strip: `.cookie-consent { position:fixed;bottom:0;width:100%;height:45px;background:#292929;color:#fff;z-index:120 }`, tombol `.allow-button:hover { opacity:.7 }` — tanpa transisi/animasi.
- Rotasi gambar homepage (di luar §8A): `app.js` homepage: `setInterval(()=>{this.activeIndex=(this.activeIndex+1)%this.page.introImages.length},2e3)` — gambar intro homepage berganti tiap 2000 ms = 2 detik (meski body tampak kosong di browser, JS tetap merotasi gambar intro). Timeout lain: `setTimeout(...,600)` (muat ulang produk Shop), `setTimeout(...,4e3)` (payment lightbox `loading=false`), `setTimeout(...,100)` (fokus kolom cari).
- Transisi generik (Bootstrap): `background-color .15s ease-in-out,border-color .15s ease-in-out,box-shadow .15s ease-in-out` (7×), `transform .3s ease-in-out` (1×), `transform .2s` (1×, tombol ikon), `max-height .2s ease-in-out` (1×), `all .25s ease-in-out` (1×), `opacity .3s ease-in` (1×), `opacity .15s ease-out` (1×). Catatan desimal: `15s` dari grep mentah sebenarnya `.15s` (0,15 detik).
- Font: `Studio Feixen Sans Writer Book`, `Studio Feixen Sans Book`, `Studio Feixen Sans Writer Book Regular` (`@font-face` woff2/woff); fallback `Avenir,Helvetica,Arial,sans-serif`.
- Warna: latar `#fbf5f1`, teks `#000`; utilitas Bootstrap (`#28a745`, `#dc3545`, `#6c757d`, `#212529`, `#17a2b8`, `#ffc107` — warna sistem, bukan token situs).
- Breakpoint: `575.98px`/`576px`, `768px`, `859.98px`/`860px`, `1024.98px`/`1025px`, `1199.98px`/`1200px`, `1599.98px`/`1600px`.
- Radius: `.25rem` (7×), `1rem` (6×), `0` (6×), `100%` (3×), `.3rem` (3×), `.5rem` (3×), `24px` (2×).
- Ukuran teks: `16px` (9×), `1.6rem` (8×), `1.8rem` (8×), `1.4rem` (8×), `25px`/`40px`/`3rem` (judul).
- CATATAN PEMETAAN §8A:
  - r1 hover "Über uns" lingkaran terisi (BELUM) — terminal-only, bukan kandidat fill. TERPETAKAN: hover `filter:invert(1)` pada `.btn-icon-right` 30px (lingkaran panah nav) tanpa transisi — konsisten dengan observasi "fill swap tanpa gerak".
  - r2 modal newsletter muncul (BELUM) — terminal-only, bukan kandidat fill. TERPETAKAN sebagian: modal `.newsletter-container`/`.newsletter-box` tanpa animasi/transisi apa pun (muncul instan); pemicu adalah kunjungan pertama (`localStorage` "firstTime"), bukan timer. Tidak ada durasi fade/slide yang terukur.
  - r3 scroll tanpa gerak (BELUM) — terminal-only, bukan kandidat fill. Tidak ada animasi/keyframe scroll di CSS homepage. Catatan terpisah (bukan scroll): gambar intro homepage dirotasi JS tiap 2 detik (`setInterval … 2e3`) — nilai ini tidak dipetakan ke r3 karena bukan gerak scroll.
  - r4 loading Shop (NOT YET) — terminal-only, bukan kandidat fill. Satu-satunya nilai terkait Shop adalah `setTimeout(…,600)` sebelum `getProducts()` (jeda 600 ms sebelum fetch ulang produk) — itu jeda pemuatan data, bukan durasi animasi loading; tidak ada nilai animasi loading produk di CSS.
