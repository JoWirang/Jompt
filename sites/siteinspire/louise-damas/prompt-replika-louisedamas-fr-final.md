# Prompt Replika 1:1 — Loom & Field One — https://loomfieldone.example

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

# Spesifikasi Replika 1:1 — Loom & Field One — https://loomfieldone.example

Gabungan No. 500 (DPS batch 60, SiteInspire). Diobservasi live 28 Nov 2026 (~02:28–02:35 Makkah). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (/Loom & Field One/pages/manifeste). Tidak ada form yang diisi, tidak ada login, tidak ada kontrol cookie yang diklik. Pada halaman kedua, dialog cookie menutupi sebagian halaman dan observasi halaman itu dihentikan di sana.

## 1. Identitas

- Nama situs: Loom & Field One
- URL: https://loomfieldone.example
- Jenis: situs e-commerce perhiasan, satu homepage + halaman kedua Manifesto.
- Bahasa: Prancis dan Inggris (caption hero dan harga bergantian FR/EN).
- Tidak ada login gate atau age gate. Tidak ada modal cookie di homepage; dialog cookie muncul di halaman kedua (lihat §12).

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar belakang putih; footer berlatar biru pucat.
- Teks gelap; caption produk huruf kecil.
- Foto model dan foto produk berlatar terang; tiga foto koleksi berupa tile kosong biru pucat pada pass pertama (lihat §12).
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat.

## 3. Header dan navigasi

- Bar pengumuman: "Livraison en point relais offerte en France métropolitaine".
- Header: "Bijoux", "La Marque", "Gravure", "Gift Guide" di kiri; logo loop di tengah; "Français", "International (USD)", "Recherche", "Panier" di kanan.
- Hover "Bijoux": tidak ada perubahan dropdown yang terlihat di screenshot akhir. Hover "La Marque": dropdown terbuka menampilkan "LA MARQUE / Manifeste / Porter ce qui fait sens" dan "LE BIJOU / Entretien des bijoux / Revaloriser une pièce".

## 4. Hero

- Hero berupa grid empat kolom foto model dengan caption yang bergantian Prancis dan Inggris, terlihat di screenshot:
  - "Boucles Les Volutes / BLACK FRIDAY / -15% sur tout le site"
  - "Collier La Couture / BLACK FRIDAY / 15% off sitewide"
  - "Créoles La Craquelée / BLACK FRIDAY / -15% sur tout le site"
  - "Créoles La Courbe / BLACK FRIDAY / 15% off sitewide"
- Baris kedua:
  - "Boucles La Double"
  - "Collier Le Noyau"
  - "Créoles La Bicolore"
  - "Boucles La Perle"

## 5. Isi homepage

### 5.1 "NOS COLLECTIONS"

- "NOS COLLECTIONS" dengan produk:
  - "COLLIER LE NOYAU — $228 $194 -14%"
  - "BRACELET LE MARTELÉ — $216 $183 -15%"
  - "BAGUE L'IRRÉGULIÈRE — $165 $140 -15%"
  - "COLLIER LA COUTURE — $247 $209 -15%"
- Harga di atas dari load kedua, saat foto produk sudah tajam. Pada pass pertama, tiga foto koleksi berupa tile kosong biru pucat (lihat §12).

## 6. Footer

- Footer berlatar biru pucat: "MATÉRIAUX RECYCLÉS", "OR CERTIFIÉ RJC", "REDORURE".
- "NEWSLETTER — Recevez un accès privilégié aux collections de Loom & Field One, à ses inspirations et à d'autres actualités exclusives. Et bénéficiez de -10% sur votre première commande." dengan kolom email dan tombol "S'INSCRIRE" (tidak diisi).
- Kolom: "AIDE — FAQ, CONTACT, RETOUR, COMPTE", "LA MARQUE — MANIFESTO, PHILOSOPHIE", "NOUS SUIVRE — INSTAGRAM", "INFORMATIONS — CONDITIONS GÉNÉRALES, MENTIONS LÉGALES, COOKIES".

## 7. Halaman kedua — Manifesto (https://loomfieldone.example)

- Judul: "MANIFESTE".
- Teks yang terlihat di kiri halaman:
  - "C'est en 2012, en explorant la sculpture et les arts manuels, que Loom & Field One façonne ses premières pièces."
  - "Guidée par son goût de la matière et de la texture, le contact des techniques traditionnelles lui permet d'affiner sa soif de liberté créative et son goût de « l'accident heureux » que seul le modelage à la main fait naître sous ses doigts."
  - "Profondément ancrée dans une approche intuitive et sensible du bijou, Loom & Field One se forge un style singulier, révélant rapidement un attrait marqué pour la beauté brute et organique, la sensualité et l'irrégularité des courbes et des lignes."
  - "Le bijou est appréhendé comme une présence discrète mais vibrante, qui vit au rythme de celle qui le porte."
  - "Une signature à la fois intime et expressive, un lien particulier entre son détenteur et ce qui l'entoure, une évocation directe au vivant."
  - "Loom & Field One raconte une histoire : celle de l'ambivalence, célébrant aussi bien la pureté que l'aspérité."
- Gambar di sisi kanan halaman dan konten apa pun di balik dialog cookie tidak teramati (lihat §12).

## 8. Animasi

- Saat load: foto grid hero muncul; tanpa fade yang teramati.
- Saat scroll: kartu koleksi dan footer muncul ketika masuk viewport.
- Hover navigasi: "Bijoux" tanpa perubahan dropdown yang terlihat; "La Marque" membuka dropdown (lihat §3).
- Pop-up email muncul saat scroll ke atas (lihat §12).

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Scroll reveal (kartu koleksi dan footer muncul saat masuk viewport) | Scroll, homepage | Terverifikasi | tidak tercatat |
| 2 | Hero grid muncul saat load (foto model muncul tanpa fade teramati) | Page load — hero | BELUM TERAMATI (muncul tanpa fade teramati) | tidak tercatat |
| 3 | Dropdown navigasi — "Bijoux" (tidak ada perubahan terlihat); "La Marque" (dropdown terbuka: LA MARQUE / Manifeste / Porter ce qui fait sens; LE BIJOU / Entretien des bijoux / Revaloriser une pièce) | Hover, header nav | BELUM TERAMATI (dropdown terbuka tanpa slide/fade teramati) | tidak tercatat |
| 4 | Pop-up email muncul saat scroll ke atas | Scroll ke atas, homepage | BELUM TERAMATI (pop-up overlay; §12 saja) | tidak tercatat |

Terdokumentasi: 1 animasi. Belum teramati: 3 animasi.

## 9. Alur

Homepage: bar pengumuman "Livraison en point relais offerte en France métropolitaine" — header — hero grid 4 kolom — "NOS COLLECTIONS" — footer biru pucat dengan newsletter. Halaman kedua /Loom & Field One/pages/manifeste: "MANIFESTE" — paragraf manifesto (dialog cookie menutupi sebagian halaman).

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Foto model hero dan foto produk koleksi diganti placeholder berlabel (bukan foto asli).
- Scroll reveal di build memakai durasi stand-in (durasi asli "tidak tercatat"); nilai stand-in diungkap di laporan-beda, dan §8A tetap "tidak tercatat".
- Dropdown navigasi tampil statis di build karena statusnya BELUM TERAMATI; tautan "La Marque" membuka tampilan Manifesto sebagai navigasi halaman, tanpa gerakan dropdown.
- Tiga foto koleksi yang kosong pada pass pertama tidak direplika sebagai tile kosong; semua produk ditampilkan langsung sebagai placeholder berlabel.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Pop-up email (muncul saat scroll ke atas, ditutup dengan X tanpa mengisi) TIDAK direplika di build. Teksnya (verbatim): "-10% SUR VOTRE PREMIÈRE COMMANDE" dengan kolom email dan tombol "S'INSCRIRE".
- Teaser kuning kecil di kanan bawah ("-10% sur votre première commande") TIDAK direplika di build dan tidak diklik.
- Dialog cookie di halaman Manifesto TIDAK direplika di build dan TIDAK diklik. Dialog itu meredupkan seluruh halaman menjadi abu-abu dan menutupi kanan bawah. Teksnya (verbatim): "Your cookies, your choice — Like each of our pieces, this site is made with care. Cookies help us improve it, understand how you browse it and show you our creations in a more personal way, here and elsewhere" dengan tombol "Tout accepter", "Refuser les cookies non essentiels", dan "Gérer mes choix".
- Tiga foto koleksi berupa tile kosong biru pucat pada pass pertama; foto-fotonya tajam pada load kedua. Deskripsi lengkap produk "NOS COLLECTIONS" tidak teramati.
- Gambar di sisi kanan halaman Manifesto dan konten apa pun di balik dialog cookie tidak teramati.
- Kontradiksi (dicatat apa adanya di kedua sisi, tidak didamaikan):
  - "-15% sur tout le site" (caption Prancis) vs "15% off sitewide" (caption Inggris, tanpa tanda minus) — keduanya seperti yang teramati.
  - "MANIFESTO" (kolom footer LA MARQUE) vs "MANIFESTE" (judul halaman kedua) — keduanya seperti yang teramati.
- Durasi pop-up email tidak ada di CSS yang dibedah pada inspeksi terminal → tidak tercatat. Nilai `--slideshow-progress-duration` tidak ditemukan di file yang diunduh → tidak tercatat.
## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://loomfieldone.example — dicek terminal 28 Nov 2026, homepage 231.542 byte, HTTP 200 (URL observasi `/Loom & Field One` — homepage root mengarah ke konten yang sama).
- Platform: Shopify (tema kustom `ld-*`). File CSS (11 link stylesheet di HTML; yang diunduh & dibedah — 6 file utama + inline): `theme.css` 169.979 byte, `ld-header-03.css` 15.204 byte, `ld-product-grid.css` 6.788 byte, `buttons.css` 6.316 byte, `ld-footer.css` 3.126 byte, `ld-custom-vars-1.css` 2.742 byte; inline `<style>` 25.896 karakter (variabel tema + skema warna section). File CSS lain yang TIDAK dibedah (ld-cart-drawer, ld-cart-reco, ld-localization-selector, accelerated-checkout-backwards-compat): tidak tercatat — bukan bagian animasi §8A.
- Font: utama `--ld-font-family-main: "Acumin Pro", Arial, sans-serif`; `--ld-font-family-condensed: "Acumin Pro Condensed", Arial, sans-serif` (`@font-face` Acumin Pro 400; Acumin Pro Condensed 400 + 700, woff2/woff). Heading: `--heading-font-family: 'Portrait-Light', serif`. Nama lain di file: `Cormorant`, `GT-America`, `Nunito`, `Arial`, `Consolas`, `Courier New`, `Menlo`, `Monaco`, `Liberation Mono`, `SFMono-Regular`, `ui-monospace`.
- Warna token: palet kustom (`:root` di ld-custom-vars-1.css): `--ld-black-color: #1D1D1B`, `--ld-white-color: #fff`, `--ld-red-color: #E61120`, `--ld-blue-color: #BACBDD`, `--ld-yellow-color: #FEF5BE`, `--ld-biege-color: #CCC1A5`. Pemakaian: `--ld-dropdown-bg-color: var(--ld-blue-color)`, `--ld-mobile-menu-bg-color: var(--ld-blue-color)`, `--ld-footer-background-color: var(--ld-blue-color)`, `--ld-header-text-color / --ld-header-scroll-text-color: var(--ld-black-color)`, `--ld-header-scroll-bg-color: var(--ld-white-color)`, `--ld-outline-color: var(--ld-yellow-color)`, `--ld-text-color: var(--ld-black-color)`. Hex lain di CSS yang dibedah: `#000` (5×), `#fff` (4×), `#828282` (2×), `#111111`, `#f0f0f0`, `#8a8a8a`. Spacing token: `--ld-spacing-5: 5px`, `10: 10px`, `20: 20px`, `25: 25px`, `30: 30px`, `40: 40px`, `60: 60px`.
- Durasi & easing:

| Elemen / nilai | Durasi | Easing | Sumber |
|---|---|---|---|
| Tombol — `--ld-button-transition: all .2s ease` (`.button`, `.button--black`, `.ld-buy-buttons__payment-buttons .shopify-payment-button__button` + hover `translateY(-1px)`) | `.2s` | `ease` | `buttons.css` |
| Header (dropdown nav "Bijoux"/"La Marque") — `.ld-header-03__header` → `transition: transform .3s ease, background-color .3s ease`; `.ld-header-03__burger-line` / `.ld-header-03__burger-icon:before/after` → `transition: all .3s ease`; `.ld-header-03__mobile-overlay` → `transform .3s ease` (`translate(-100%)` → `translate(0)`) | `.3s` | `ease` | `ld-header-03.css` |
| Submenu mobile — `transition: max-height .25s ease, opacity .25s ease, transform .25s ease, padding-top .25s ease` dengan stagger item `transition-delay: .05s / .1s / .15s / .2s / .25s` | `.25s` | `ease` | `ld-header-03.css` |
| Deep-submenu — `max-height .3s cubic-bezier(.25,.46,.45,.94), opacity .3s ..., transform .3s ...` + stagger `.05s–.2s`; item submenu — `opacity .25s cubic-bezier(.25,.46,.45,.94), transform .25s ...` (dan varian `.15s` / `.1s` / `.2s`) | `.3s` / `.25s` | `cubic-bezier(.25,.46,.45,.94)` | `ld-header-03.css` |
| Grid produk (hero 4 kolom + koleksi) — `.ld-product-grid__image--secondary` → `transition: opacity .3s ease` (hover: gambar kedua muncul, opacity 0 → 1); `.ld-product-grid__image` → `transition: opacity .3s ease`; `.ld-product-grid__title / __meta` → `transition: color .3s ease`; `.ld-product-grid__pagination-number/link` → `transition: all .3s ease` | `.3s` | `ease` | `ld-product-grid.css` |
| Footer — `.ld-footer__menu-link / __submenu-link / __newsletter-button` → `transition: opacity .2s ease` (hover opacity .5) | `.2s` | `ease` | `ld-footer.css` |
| Tema umum (theme.css) — `.prose a` → `transition: background-size .3s ease-in-out`; `.link-faded` → `transition: transform .2s ease-in-out, opacity .2s ease-in-out`; `transition: opacity .25s, background .25s`; `transition-delay: .15s` | `.3s` / `.2s` / `.25s` | `ease-in-out` | `theme.css` |
| `animateIconBlock`, `animateIconInline` — `animation: .35s ease-in-out forwards animateIconBlock / animateIconInline` (ikon panah/aksen) | `.35s` | `ease-in-out` | `theme.css` |
| `animateCircularProgress` (slideshow) — `animation: animateCircularProgress var(--slideshow-progress-duration) linear var(--slideshow-progress-play-state) both`; nilai `--slideshow-progress-duration` tidak ditemukan di file yang diunduh | tidak tercatat | `linear` | `theme.css` |
| Durasi mentah lain (2s ×55, 3s ×19, 25s ×10, 15s ×8, 8s, 4s, 2.5s) — dari definisi animasi/interval slideshow & utilitas theme.css yang tidak terpetakan ke selector §8A | tidak dicatat sebagai durasi animasi situs | — | `theme.css` |
| Durasi pop-up email — tidak ada di CSS yang dibedah | tidak tercatat | — | — |

- Easing yang sering dipakai: `ease-in-out` (60×), `ease` (24×), `linear` (14×), `cubic-bezier(.25,.46,.45,.94)` (12×), `cubic-bezier(.4,0,.22,1)` (2×), `cubic-bezier(.45,0,.55,1)` (2×), `cubic-bezier(.4,0,.6,1)` (2×), `ease-in` (3×).
- Layout & mobile: breakpoint `@media` `700px` (68×) / `699px` (19×) — batas mobile utama; `1000px` (32×) / `999px` (6×) — batas tablet; `1150px` (13×) / `1149px` (1×), `1120px` (2×) — batas header/mobile-nav; `1400px` (6×) / `1399px` (1×), `1080px` (1×), `960px` (1×), `640px` (1×), `480px` (3×), `749px` (2×). Radius: `--button-border-radius: 0.0rem`, `--ld-button-border-radius: 0` (tombol kotak), `--rounded-full: 9999px` (7×), `100%` (7×), `50%` (beberapa), `2px` (5×), `4px` (1×), `.25rem` (1×), `1px` (1×), `0` (2×).
- Ukuran teks: variabel font (inline style): `--font8: 8px`, `--font10: 10px`, `--font12: 12px`, `--font13: 13px`, `--font14: 14px`, `--font16: 16px`, `--font20: 20px`, `--font25: 25px`, `--font32: 32px`, `--font36: 36px`, `--font45: 45px`, `--font64: 64px`. `--text-h1: max(0.6875rem, clamp(1.375rem, 1.146341463414634rem + 0.975609756097561vw, 2rem) * var(--text-heading-size-factor))` → 22px–32px (fluid); `--text-h2` → 20px–28px; `--text-h3` → 18px–22px. `.h1, :where(.prose h1) { font-size: var(--text-h1); line-height: 1.5 }`. Kelas teks kustom: `.ld-regular-text-20/18/16/14/12/10` (Acumin Pro, line-height 125%, letter-spacing .15em); `.ld-condensed-title-20/14`, `.ld-condensed-text-22/14`, `.ld-promo-caption` (Acumin Pro Condensed, 14px, bold, uppercase, letter-spacing .15em). Tombol: `--ld-button-font-size: 20px`, `--ld-button-height: 40px`, `--ld-button-padding: 0 20px`, `--ld-button-font-family: "Acumin Pro Condensed"`, `--ld-button-font-weight: 700`, `--ld-button-line-height: 125%`, `--ld-button-letter-spacing: .15em`.
- H1 / container / grid: H1 homepage `<h1 class="ld-condensed-text-22">` (Acumin Pro Condensed, 22px, uppercase, letter-spacing .15em). Aturan umum `.h1 { font-size: var(--text-h1); line-height: 1.5 }` (22–32px fluid); `.prose .h1 { font-size: var(--font25) !important }` (25px). `.container { --distance-to-bleed: max(var(--container-gutter), 50% - var(--container-max-width) / 2); margin-inline-start/end: max(var(--container-gutter), 50% - var(--container-max-width) / 2) }`; `--container-max-width: 100%`, `--container-gutter: 1.25rem` (mobile) / `2rem` / `3rem` (desktop). Grid produk: `.ld-product-grid { grid-template-columns: repeat(var(--ld-products-per-row), 1fr) }` dengan `--ld-products-per-row: 4`, `--ld-products-per-row-large: 4` (hero 4 kolom, sesuai observasi); varian `repeat(2, 1fr)` di beberapa konteks. `.section-stack { display: grid; gap: var(--section-stack-gap) }`.
- Yang BELUM TERAMATI: nilai `--slideshow-progress-duration` tidak tercatat; durasi pop-up email tidak tercatat; durasi mentah slideshow/utilitas tidak dipetakan ke animasi §8A; tidak ada nilai durasi terukur yang terpetakan ke scroll reveal §8A.
