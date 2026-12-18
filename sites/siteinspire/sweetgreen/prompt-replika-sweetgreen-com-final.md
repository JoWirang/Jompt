# Prompt Replika 1:1 — Foundry School Collective — https://foundryschoolcollective.example — DPS #255 (gabungan No. 455)

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace).
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.

---

# Spesifikasi Replika 1:1 — Foundry School Collective — https://foundryschoolcollective.example

Gabungan No. 455 (DPS #255, batch 51, SiteInspire). Diobservasi live 28 Nov 2026 (~00:53–01:01 +03, browser task, Env 1, desktop). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada "ORDER" dan "OUR MENU", satu halaman kedua dibuka (Our Menu). Tidak ada form yang diisi, tidak ada login. Cookie banner terlihat di setiap tampilan dan TIDAK diklik/diterima, sesuai penugasan — teksnya hanya di §12.

## 1. Identitas

- Nama situs: Foundry School Collective
- URL: https://foundryschoolcollective.example
- Jenis: situs restoran/salad (menu, catering, lokasi, fundraising); satu homepage + halaman kedua Our Menu.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar krem pucat; teks hijau gelap dan pil "ORDER" hijau gelap dengan teks kuning-hijau pucat; jenis headline hitam.
- Headline dan judul section memakai serif besar yang elegan; teks isi dan nav memakai sans-serif kecil dan polos; item nav memakai huruf kapital.
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat.

## 3. Header dan navigasi

- Header: "OUR MENU", "OUR MISSION", "FUNDRAISING", logo hijau "Foundry School Collective" di tengah, "OUTPOST", "CATERING", "LOCATIONS", pil "ORDER" hijau gelap.
- "Enable Accessibility" di kanan atas.
- Hover "ORDER" dan "OUR MENU" 2×: tidak ada perubahan yang terlihat di tangkapan layar.

## 4. Hero

- Foto layar penuh hidangan ayam panggang (dan sebuah bowl), dengan di kiri baris kecil "SERVED WARMMM" [sic — tiga M seperti yang ditampilkan] di atas headline serif gelap yang sangat besar "Made From Scratch".

## 5. Isi homepage

### 5.1 Menu carousel

- Tab menu: "Warm Bowls And Plates", "Salads", "Sides"; tab "Warm Bowls And Plates" aktif dan tiga kartu hidangan ditampilkan.
- "JAMMY SUNDAY CHICKEN" / "Antibiotic-free rotisserie-seasoned chicken, sweet onion jammy, spicy broccoli, warm roasted sweet potatoes + crispy onions over umami rice"
- "WILD CHICKEN BELLO" / "Antibiotic-free rotisserie-seasoned chicken, warm roasted sweet potatoes, warm portobello mix, napa cabbage slaw + white cheddar over umami rice"
- "UMAMI CHICKEN RICE WRAP" / "Antibiotic-free rotisserie-seasoned chicken, umami rice, shredded cabbage, white cheddar, crumbled bacon + garlic breadcrumbs wrapped in a [terpotong]"
- Tidak ada gerakan slide yang teramati antar tangkapan layar.

### 5.2 "FOR WORK"

- "FOR WORK" / "Feed the whole crew" / "Big orders for big appetites, delivered straight to the office. Start an order for your next team lunch, celebration, or meeting." / "Order For Work →"
- Foto di kanan.

### 5.3 "THE LAB"

- "THE LAB" / "sg Lab is where we test the flavors of tomorrow. Come in, try something new, and tell us what you think. New York's Test Kitchen." / "Learn More →"
- Foto di kiri.

### 5.4 Newsletter dan aplikasi

- "JOIN OUR NEWSLETTER" / "Sign up for exclusive promos, new menu drops, store openings, and more." / "Email Address" / "→" (tidak ada yang dimasukkan).
- "DOWNLOAD THE APP" / "iOS →" / "Android →" beserta ilustrasi telepon.

## 6. Footer

- Form newsletter ("Email Address", "→"), "DOWNLOAD THE APP" dengan "iOS →" / "Android →" dan ilustrasi telepon, lalu empat kolom tautan (ABOUT US, SOCIAL MEDIA, SUPPORT + SERVICES, LEGAL).
- Kolom ABOUT US: "Careers", "Investor Relations", "Locations", "Press".
- Kolom SOCIAL MEDIA: "Foundry School Collective app", "The Hex Bowl", "Instagram", "Twitter", "TikTok", "Spotify", "Facebook", "YouTube".
- Kolom SUPPORT + SERVICES: "Nutrition + Allergens Guide", "Contact Us", "Gift Cards", "Store", "Order with AI".
- Kolom LEGAL: "Privacy Policy", "Terms of Use", "Your Privacy Choices", "California Notice at Collection", "Accessibility Statement", "Consumer Health Data Notice", "SG Rewards Program Terms".
- "©2026 Foundry School Collective" / "Foundry School Collective® and the Hex Bowl™ are trademarks of Foundry School Collective, Inc."

## 7. Halaman kedua — Our Menu (https://foundryschoolcollective.example)

- Heading yang terlihat: "We source the best ingredients from farmers we know + prepare them fresh." diikuti "Featured".
- Hanya heading dan "Featured" yang terlihat di tangkapan layar; gambar item "Featured" masih loading saat diambil sampelnya.
- Header, newsletter, aplikasi, dan footer yang sama muncul di bagian bawah.
- Daftar section halaman Menu (Wraps, Bowls, Salads, dan seterusnya) hanya berasal dari page data — lihat §12; TIDAK dibangun.

## 8. Animasi

- Menu carousel: tab "Warm Bowls And Plates" aktif dan tiga kartu ditampilkan; tidak ada gerakan slide yang teramati antar tangkapan layar.
- Hover "ORDER" / "OUR MENU": tidak ada perubahan warna atau garis bawah yang terlihat di tangkapan layar.
- Tidak ada animasi lain (mis. gerakan hero, efek scroll) yang terlihat di tangkapan layar.
- Tidak ada durasi animasi yang terukur — semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Menu carousel — kartu hidangan | Klik tab (tidak diuji, untuk menghindari perubahan state yang tidak perlu) / load | BELUM TERAMATI (tidak ada gerakan yang teramati) | tidak tercatat |
| 2 | Hover — "ORDER" / "OUR MENU" | Hover, header | BELUM TERAMATI (tidak ada perubahan warna atau garis bawah yang terlihat) | tidak tercatat |
| 3 | Animasi lain (gerakan hero, efek scroll) | n/a | BELUM TERAMATI (tidak ada yang terlihat di tangkapan layar) | tidak tercatat |

Terverifikasi: 0 animasi. Belum teramati: 3 animasi.

## 9. Alur

Homepage: header — foto hero layar penuh dengan headline "Made From Scratch" — carousel menu (Warm Bowls And Plates / Salads / Sides) dengan tiga kartu hidangan — "FOR WORK" (foto kanan) — "THE LAB" (foto kiri) — section newsletter + download aplikasi — footer empat kolom. Halaman kedua Our Menu: heading "We source the best ingredients from farmers we know + prepare them fresh." — "Featured".

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Foto hero, foto "FOR WORK", foto "THE LAB", dan gambar kartu hidangan diganti placeholder berlabel (bukan foto asli).
- Carousel menu ditampilkan statis dengan tiga kartu tab aktif; tidak ada gerakan karena tidak ada gerakan yang teramati. Tab "Salads" dan "Sides" tidak diklik/diuji — isinya tidak dibangun karena tidak teramati.
- Dari halaman Menu hanya heading dan "Featured" yang dibangun; daftar section lainnya hanya dari page data (§12).
- Kalimat yang terpotong dalam ekstraksi teks browser tetap terpotong; tidak dilengkapi.
- Typo "SERVED WARMMM" [sic] disalin verbatim seperti di situs live.
- Tidak ada animasi yang diimplementasikan sebagai gerakan di build (0 Terverifikasi). Tidak ada marquee di build — tidak ada marquee yang teramati di laporan browser.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Cookie banner hadir di setiap tampilan (kedua load) di kanan bawah dan TIDAK diklik atau diterima, sesuai penugasan. Teksnya: "We use cookies and other tracking technologies to improve your experience on our site, enhance site functionality, and analyze our traffic. By clicking Accept, you consent to our use of cookies, as described in our Cookie Policy. You can manage your cookie preferences by clicking Manage Cookies or the Cookie Settings icon at the bottom left corner of this page." Tombol: "Accept all", "Reject all", "Manage Cookie Preferences". Tautan "Your Privacy Choices" juga muncul di footer. Tidak ada pilihan yang dibuat.
- Cookie banner menutupi sudut kanan bawah dan mengaburkan sebagian area "FOR WORK" dan footer di beberapa tampilan.
- Daftar section halaman Menu hanya dari page data (bukan tangkapan layar): "Featured" ("JAMMY SUNDAY CHICKEN", "WILD CHICKEN BELLO", "UMAMI CHICKEN RICE", "SOURDOUGH CHOCOLATE CHIP COOKIE"), "Wraps", "Bowls", "Salads", "Warm Plates", "Kids' Meals", "Sides", "Sweets" dan "Drinks", masing-masing item dengan kalori/protein/karbohidrat/lemak (menurut data halaman itu sendiri; hanya heading dan "Featured" yang terlihat di tangkapan layar, gambar kartu item masih loading). Semua ini TIDAK masuk ke build kecuali heading dan "Featured".
- Homepage termuat bersih pada kedua load; foto hero ter-render pada load pertama. Satu-satunya cacat yang terlihat adalah cookie banner yang persisten.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://foundryschoolcollective.example — dicek terminal 28 Nov 2026, URL final https://foundryschoolcollective.example — HTTP 200 — homepage 72.597 byte.
- CSS berhasil didownload: 5 file (total 78.350 byte) — `/static/css/screen.css` (54.188 byte), `/static/css/footer.css` (12.337 byte), `/static/css/component2Up.css` (6.308 byte), `/static/css/componentSimpleCard.css` (4.002 byte), `/static/css/componentCollection.css` (1.526 byte).
- Durasi terukur: .3s (16×), .24s (10×), .01ms (2×, di blok prefers-reduced-motion), .2s (2×), .25s (1×), .4s (1×), .12s (1×), .5s (1×), .6s (1×), 1s (1×), 14s (1×), 0.75s (1×), 0s (1×). Pemakaian: `.btn--base` transition color/background-color/opacity .24s ease-in-out; `a` transition color .3s ease-in-out; `.link__arrow` transform .3s ease-in-out; `.accordion__icon` transform .24s ease; `.is-initially-hidden` opacity .25s ease-in-out; marquee `.marquee__item{animation-duration:14s;animation-iteration-count:infinite;animation-name:slide-left;animation-timing-function:linear}`. Durasi carousel menu TIDAK terukur dari CSS (tidak ada animasi carousel di CSS yang didownload).
- Easing: ease-in-out (26×), linear (4×), ease (2×), cubic-bezier(0.34, 1.56, 0.64, 1) (1×), cubic-bezier(0.45, 0.05, 0.55, 0.95) (1×).
- Keyframes: `ellipsis` (`0%{content:""}33%{content:"·"}...`) dan `slide-left` (`from{transform:translateX(0%)}to{transform:translateX(-100%)}`).
- Nama font: Grenette, Georgia, Cambria, Palatino, "Times New Roman", Times, serif (12× — serif headline); SweetSansText + SweetSans (10× + 9×, dengan fallback system-ui/-apple-system/BlinkMacSystemFont/"Segoe UI"/Roboto/Oxygen/Ubuntu/Cantarell/"Fira Sans"/"Droid Sans"/"Helvetica Neue"/Helvetica/Arial/sans-serif).
- Token warna (hex terbanyak): #0e150e (23×), #F4F3E7 krem (18×), #00473C hijau gelap (15×), #484d48 (14×), #00473c (13×), #0E150E (11×), #2D6B52 (9×), #d8e5d6 (8×), #e6ff55 lime (7×), #D8E5D6 (6×), #f4f3e7 (6×), #e8dcc6 (6×), #FFF/#fff (8× total), #bdbdb1 (4×).
- Breakpoint (satuan em, bukan px): min-width 30.0625em (16×), 48.0625em (41×), 64em (29×), 80em (11×), 90em (2×), 36.875em (5×); max-width 79.9375em (10×), 48em (6×), 63.9375em (5×), 30em (3×), 34.3125em (1×); plus `@media(hover: hover)` (3×), `@media(prefers-reduced-motion: reduce)` (2×).
- Radius: 1.25rem (11×), 0 (8×), 100% (6×), 4px (5×), 50% (3×), 24px (3×, `--border-radius: 24px`), 8px (2×), 1000px (1×).
- Ukuran teks: via variabel — `:root{--font-size-h1: 2.5rem; --font-size-h2: 2.5rem; --font-size-h3: 1.5rem; --font-size-h4: 1.25rem; --font-size-h5: 1.25rem; --font-size-h6: 1rem; --font-size-b1: 1rem; --font-size-body: 1rem; --font-size-card: 1.5rem}`; fluid menengah `--font-size-h1: calc(40px + 40 * (100vw - 481px) / 543)`; ≥64em `--font-size-h1: 5rem; --font-size-h2: 4.375rem; --font-size-h3: 3rem; --font-size-h4: 2.5rem; --font-size-h5: 1.5rem; --font-size-h6: 1.125rem; --font-size-b1: 1.25rem; --font-size-card: 2rem`. H1 di HTML: `<h1 class="branding__wordmark js-branding">` (wordmark logo, bukan headline "Made From Scratch" — headline itu bukan H1 di markup).
- Inline style di HTML: 1 atribut — `display:none;visibility:hidden`.
- Container/grid: `.container{box-sizing:border-box;width:100%;max-width:var(--maxwidth);margin-inline:auto;padding-inline:var(--container-padding, var(--h-spacing))}` dengan `--maxwidth: 90rem`; class `container`, `container container--flush`, `top-bar container`, `menu-item__container`, `collection__grid`, `site-footer__grid`; `.container{display:grid;grid-column-gap:var(--gutter);grid-template-columns:var(--grid)}` (di konteks grid).
- Cross-check string: "Made From Scratch" — KETEMU (1× di HTML homepage).
- Catatan: marquee 14s terukur di CSS, TETAPI tidak ada marquee yang teramati di laporan browser — nilai ini TIDAK dipasangkan ke animasi §8A mana pun, TIDAK masuk §8A, dan TIDAK dibangun di build. Durasi carousel menu tidak terukur dari CSS, sehingga §8A tetap "tidak tercatat" untuk ketiganya.
- Status: TERINSPEKSI.
