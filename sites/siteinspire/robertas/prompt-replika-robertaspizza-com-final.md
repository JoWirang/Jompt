# Prompt Replika 1:1 — Solstice Works 37 (solsticeworks37.example)

Replika situs Solstice Works 37 (gabungan No. 492, DPS-500 #292) secara 1:1 dari spesifikasi di bawah ini. Ikuti spesifikasi persis apa adanya: teks verbatim termasuk typo, warna dideskripsikan dengan kata-kata (jangan karang kode hex atau nama font), durasi animasi hanya yang terukur ("tidak tercatat" bila tidak terukur), jangan tambah elemen yang tidak ada di spesifikasi, jangan replika banner cookie/privasi atau pop-up (teksnya hanya ada di §12 spesifikasi).

---
# Spesifikasi Replika 1:1 — Solstice Works 37 (solsticeworks37.example)

- Nomor gabungan: 492 (DPS-500 #292)
- Sumber: SiteInspire
- Jenis: Restoran / Pizza
- URL: https://solsticeworks37.example
- Diobservasi live: Sabtu 28 November 2026, sekitar 02:28–02:32 +03 (Asia/Riyadh, browser task, Env 1, desktop). OBSERVASI PARSIAL — observasi dihentikan saat modal cookie muncul; homepage dimuat 1×, di-scroll; load kedua, halaman kedua, dan footer TIDAK teramati.
- Status: hidup, tidak butuh login.

## 1. Identitas

- Nama situs: Solstice Works 37
- Deskripsi: situs restoran pizza Solstice Works 37; homepage berupa video layar penuh, copy menu, dan section catering & delivery dengan alamat lokasi.
- Bahasa tampilan: Inggris.

## 2. Peta Situs

- Homepage: https://solsticeworks37.example
- Navigasi yang terlihat: menu hamburger di kiri atas; tombol "ORDER DELIVERY" di kanan atas.
- Halaman kedua TIDAK teramati (lihat §12).

## 3. Header & Navigasi

- Menu hamburger di kiri atas.
- Logo besar "Solstice Works 37" bergaya script (tulisan tangan) berwarna merah.
- Tombol merah "ORDER DELIVERY" di kanan atas.
- Isi menu hamburger tidak teramati.

## 4. Hero / Cover

- Video layar penuh yang sedang bermain: tangan menyiapkan pizza.
- Tidak ada headline teks di atas video selain logo "Solstice Works 37".
- Di sepanjang bawah hero terdapat tombol-tombol: "ORDER FROZEN", "BOOK A TABLE" (hitam), "ORDER CATERING", dan di kanan bawah "PAUSE VIDEO".

## 5. Bagian Homepage — Copy Menu

- Section hitam dengan copy berikut (verbatim):
  - "Solstice Works 37 menu embodies a diverse collection of seasonally focused dishes, from wood-fired Neapolitan- inspired pizzas to house-cured meats, handmade pasta, seasonal seafood and vegetable dishes, and equally ambitious desserts."

## 6. Bagian Homepage — Catering & Delivery

- Heading besar: "CATERING & DELIVERY".
- Tombol: "ORDER CATERING" dan "ORDER DELIVERY".
- Area persegi panjang abu-abu besar di kiri section ini tidak menampilkan gambar di screenshot — direplika sebagai placeholder.
- Alamat lokasi (verbatim):
  - "Culver City: 8810 Washington Blvd. Culver City, Ca 90232"
  - "Bushwick: 261 Moore Street, Brooklyn, NY 11206"
  - "Domino Park: 6 Grand St., Brooklyn, NY 11249"
  - "MSG: 1 Penn Plaza, Plaza 33 East, NY, NY 10119"
  - "Nashville (Urban Cowboy): 103 N 16th St, Nashville, TN 37206"

## 7. Footer

- Footer TIDAK teramati (lihat §12).

## 8. Animasi & Interaksi

- Video hero bermain saat halaman dimuat.
- Tidak ada animasi lain yang teramati sebelum observasi dihentikan.

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Video hero bermain | Load, hero homepage | Terverifikasi | tidak tercatat |

Terverifikasi: 1. Belum teramati: 0.

## 9. Warna & Tipografi

- Hero: video; logo "Solstice Works 37" script merah; tombol "ORDER DELIVERY" merah; tombol "BOOK A TABLE" hitam; section menu: hitam dengan teks putih.
- Logo bergaya script besar; tombol huruf kapital.
- Tidak ada kode warna hex dan tidak ada nama font yang dipublikasikan (described, no hex published).

## 10. Halaman Kedua

- Halaman kedua TIDAK teramati — observasi dihentikan saat modal cookie muncul. Tidak ada halaman kedua yang dibangun.

## 11. Responsif & Batasan

- Hanya ukuran desktop yang diobservasi; tampilan lain (tablet/mobile) tidak terverifikasi.
- Observasi PARSIAL: load kedua, halaman kedua, dan footer tidak teramati; draft hanya dari konten homepage yang teramati.
- Tidak ada formulir yang diisi, tidak ada login yang dicoba; tidak ada yang diklik di modal cookie.
- Video hero direplika sebagai placeholder berlabel (bukan video asli yang bermain); tombol "PAUSE VIDEO" di build hanya mengganti label menjadi "PLAY VIDEO" dan sebaliknya.
- Area abu-abu besar di kiri section catering direplika sebagai placeholder berlabel, sesuai keadaan di screenshot (tidak ada gambar).
- Nilai Splide AutoScroll `speed: 0.25` adalah SATUAN Splide, BUKAN detik — tidak pernah ditulis sebagai nilai durasi di mana pun, termasuk §8A dan build.
- Nilai terminal lain (transisi tombol/menu `.2s`–`.6s`, panah slider `.3s`, kartu flip `.3s ease`, garis bawah footer `.3s ease`) tidak dipetakan ke §8A karena gerakannya tidak diamati browser.

## 12. Catatan — Tidak Terverifikasi / Hanya §12

- Load kedua, halaman kedua, dan footer TIDAK teramati — tidak dilengkapi, tidak dikarang.
- Modal cookie-consent — teksnya hanya dicatat di sini, TIDAK dibangun di build: modal muncul di kanan bawah halaman, berjudul "Hi there!" dan "We're the cookies", dengan copy "We waited to make sure that you were interested in the content of this website before bothering you, but we would love to be your companions during your visit...", tautan "Read our privacy policy", kotak berjudul "Here's why we use cookies." berisi daftar "Data Sharing with Google", "Functional cookies", dan "Miscellaneous fun stuff", tombol "Customize my choices" dan "Ok, got it", serta pil "Keep going without consent" di atasnya. Tidak ada yang diklik di modal ini.
- Isi menu hamburger tidak teramati.
- Slider/marquee "What's On" (Splide, `autoScroll speed: 0.25`, `type: 'loop'`, `autoWidth: true`, `focus: 'center'`, `gap: '1.25rem'`, `drag: 'free'`, `pauseOnHover: true`, `pauseOnFocus: true`, `autoStart: true`) hanya diketahui dari kode situs, tidak teramati di browser — tidak dibangun.
- Nilai terminal GSAP `duration:"500"` (2×) dan `delayedCall(.08)` / `delayedCall(.25)` tidak diklaim sebagai durasi elemen tertentu karena konteks selector tidak terlacak dari bundle minified.
- Transisi modal cookie ConsentPro (`transition: opacity .2s`) dicatat saja; modal tidak direplika.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://solsticeworks37.example — dicek terminal 28 Nov 2026, homepage 123.694 byte, HTTP 200 (Webflow). CSS 2 file, total 106.376 byte, keduanya HTTP 200: `robertaspizza.6961151f948d582975f7ae74.6f697d50b.opt.min.css` (74.816 byte, CSS situs) dan `robertaspizza.shared.a654f1d38.min.css` (31.560 byte, CSS shared Webflow). Plus 9 blok `<style>` inline, total 9.338 karakter (di antaranya aturan `.footer-link::before`, `.whatson-card_flip-wrapper`, fluid-type `--font-size-*`).
- Font: heading `Borensa, Arial, sans-serif` (`--font-family--heading`); body `"Offset TM", Arial, sans-serif` (`--font-family--body`). Nama font lain yang muncul di CSS (Webflow/shared, bukan font situs): `webflow-icons`, `Helvetica Neue`, `Helvetica`, `Ubuntu`, `Segoe UI`, `Verdana`, `Arial`, `sans-serif`, `monospace`, `serif`.
- Warna (hex): brand (variabel `:root`): `--brand--red: #ed2023`, `--brand--smoke: #2b2f36`, `--brand--white: white`. Hex terbanyak di file: `#fff` (25×), `#000` (14×), `#ccc` (7×), `#222` (7×), `#ddd` (6×), `#3898ec` (5×, biru Webflow default), `#333` (5×), `#f5f5f5` (4×), `#d9d9d9` (3×), `#fafafa` (3×), `#c8c8c8` (3×), `#eee` (2×), `#e2e2e2` (2×), `#18ad3a` (2×), `#999` (2×), `#5d6c7b` (2×), `#0082f3` (2×); 1× tiap: `#ed2023` (merah brand), `#2b2f36` (smoke), `#aaa`, `#666`, `#444`, `#111`, `#cef5ca`, `#114e0b`, `#3b0b0b`, `#4169e1`, `#ff0`, `#aaadb0`, `#ffdede`, `#f3f3f3`, `#ea384c`, `#758696`, `#2895f7`, `#005fcc`.
- Durasi & easing:

| Elemen / nilai | Durasi | Easing | Sumber |
|---|---|---|---|
| Hero video toggle: `.header-background-video-toggle-button` `transition: opacity .3s` (tombol PAUSE VIDEO, kanan bawah) | .3s | — | CSS situs |
| Tombol/menu: `.menu-button_line` `transition: all .3s`; `.nav_logo-link` (logo "Solstice Works 37") `transition: all .3s`; `.navbar-button` `transition: all .3s` (nilai lengkap terpotong di minified, durasi .3s terkonfirmasi); `.menu_close-line` / `.menu_close-line2` `transition: all .2s` (rotate −150°/−30°) | .3s / .2s | — | CSS situs |
| `.button-circle` `transition: all .6s` (lingkaran merah, `translateY(100%)`) | .6s | — | CSS situs |
| `.splide__arrow` `transition: opacity .3s, color .3s, background-color .3s` (panah slider What's On) | .3s | — | CSS situs |
| `.social-link` `transition: color .2s`; `.instagram-marquee_card` `transition: box-shadow .3s` | .2s / .3s | — | CSS situs |
| Footer link (inline `<style>`): `.footer-link::before` `transition: transform 0.3s ease` (garis bawah scaleX 0→1) | 0.3s | ease | inline `<style>` |
| Kartu What's On (inline `<style>`): `.whatson-card_flip-wrapper` `transition: transform 0.3s ease; transform-style: preserve-3d` | 0.3s | ease | inline `<style>` |
| Spinner lightbox (Webflow): `.w-lightbox-spinner` `animation: .8s linear infinite spin` | .8s | linear, infinite | CSS shared Webflow |
| Slider dot: `.w-slider-dot` `transition: background-color .1s, color .1s`; `.w-lightbox-control` `transition: all .3s` | .1s / .3s | — | CSS shared Webflow |
| Modal cookie (ConsentPro, inline `<style>`/CSS): `.consent_placeholder_prefs`, `.consent_placeholder_accept`, `.consent_prefs_close`, `.consent_button_accept`, `.consent_button_prefs`, `.consent_button_prefs-submit` — semua `transition: opacity .2s` (dicatat saja; modal TIDAK direplika di build) | .2s | — | inline `<style>` / CSS |

- Marquee/slider (JS, bukan CSS): Splide What's On diinisialisasi di inline `<script>` dengan `autoScroll: { speed: 0.25 }`, `type: 'loop'`, `autoWidth: true`, `focus: 'center'`, `gap: '1.25rem'`, `drag: 'free'`, `pauseOnHover: true`, `pauseOnFocus: true`, `autoStart: true` — kecepatan marquee = 0.25 (SATUAN Splide AutoScroll, BUKAN ms/detik; durasi putaran penuh tidak tercatat). Marquee teks (`.text-marquee_list`, `.instagram-marquee_list`) memakai `transition-property: transform opacity` tanpa durasi eksplisit di CSS — digerakkan JS/GSAP.
- JS yang relevan: GSAP 3.15.0 + ScrollTrigger + SplitText, Lenis 1.0.33 (smooth scroll), Splide 4.1.4 + Splide Auto-Scroll 0.5.3, jQuery 3.5.1, Vimeo player API, Finsweet Attributes, Shopyflow. Durasi GSAP tidak terpetik satu-satu dari bundle minified (nilai `duration:"500"` muncul 2× di JS situs, `delayedCall(.08)` / `delayedCall(.25)` 1× tiap — konteks selector tidak terlacak dari bundle minified, jadi tidak diklaim sebagai durasi elemen tertentu).
- Keyframes: `spin` (1) — `0%{transform:rotate(0)}` … putaran penuh.
- Easing: `linear` (4×), `ease` (4×). Cubic-bezier: tidak tercatat (0×) di CSS.
- Layout: `.container-small { max-width: 48rem }`, `.container-medium { max-width: 72.5rem }`, `.container-large { max-width: 87.5rem }` (semua `width:100%; margin: auto`); `.nav_container { max-width:100%; display:flex }`. Grid: `.product-container { grid-template-columns: 1fr; grid-column-gap: 5rem; grid-row-gap: 2.5rem }`; `.whatson_collection-list { grid-template-columns: 1fr 1fr }`; `.footer-bottom_wrapper { grid-template-columns: .33fr auto .33fr }`; `.whatson-card_buttons-wrapper { grid-template-columns: 1fr 1fr }`; `.consent_prefs_label-wrapper { grid-template-columns: .375fr 1fr }`; `.fs-styleguide_2-col { grid-column-gap: 2rem; grid-row-gap: 2rem }`.
- Breakpoint: 991px (4×), 479px (4×), 767px (3×), 768px (1×), 1440px (1×, batas atas fluid type).
- Radius: `.25rem` (7×), `var(--_sizes---border-radius--medium)` (4×, = .45rem), `.5rem` (4×), `999rem` (2×), `50%` (2×), `2px` (1×), `.625rem` (1×), `1000rem` (1×), `999px` (1×), `0` (1×), `3px` (1×), `100%` (1×).
- Ukuran teks: H1 `7.5rem`, line-height .875 (`--_typography---h1--h1-font-size: 7.5rem`); di breakpoint kecil H1 turun ke 5rem, lalu 3.8rem. H2: 5rem; H3: 3.75rem; H4: 3.375rem; H5: 2.25rem; H6: 1.625rem; body: 1.5rem; small: 1.125rem; tiny: 1rem. Aturan `h1` mentah (Webflow): `h1 { font-size: 38px; line-height: 44px; margin-top: 20px }` dan `h1 { font-size: 2em; margin: .67em 0 }` — default Webflow, dikalahkan variabel situs 7.5rem. Fluid type: blok inline menghitung `--font-size-*` dari lebar viewport 991→1440 (koefisien `(font-to − font-from)/(vw-to − vw-from)`) — rumus ada, nilai font-from/to per elemen tidak dipetik satu-satu.
- H1: `h1 { font-family: var(--font-family--heading); font-size: var(--_typography---h1--h1-font-size); line-height: var(--_typography---h1--h1-line-height); font-weight: var(--_typography---h1--h1-font-weight); letter-spacing: var(--_typography---h1--h1-letter-spacing) }` → 7.5rem / line-height .875 (desktop). Teks H1 homepage di HTML mentah tidak dipetik di sini (fokus inspeksi = nilai CSS).
- Inline style yang relevan: 9 blok `<style>` inline (9.338 karakter): aturan `.footer-link::before` (0.3s ease), `.whatson-card_flip-wrapper` (0.3s ease), `.instagram-marquee_item:nth-child(6n + n)` (tanpa durasi), fluid-type vars, dan aturan marquee. Inline `<script>` (10 blok, 7.504 karakter): inisialisasi Splide di atas, Lenis smooth scroll (`new Lenis()` + `requestAnimationFrame` loop — tanpa durasi kustom), tahun footer otomatis, GTM.
- Cross-check string: "261 Moore Street" — KETEMU, 1× di HTML homepage.
- Yang BELUM TERAMATI dari terminal: video hero itu sendiri tidak punya durasi CSS — §8A No. 1 (video bermain, Terverifikasi) tetap "tidak tercatat". Semua durasi transisi di atas adalah nilai CSS mentah; observasi browser TIDAK memverifikasi gerakan tombol/menu/slider/kartu — karena itu tidak ada satu pun yang masuk §8A. Splide `speed: 0.25` BUKAN durasi detik dan tidak pernah ditulis sebagai nilai durasi.
