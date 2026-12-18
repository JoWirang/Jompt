# Spesifikasi Replika 1:1 — Kopi Senja East — https://kopisenjaeast.example

Gabungan No. 962 (DPS batch 153, CSSDA; DPS #762). PARTIAL — grup cookie #36. Diobservasi live 29 Nov 2026 ~16:30–16:45 Makkah, browser cloud Environment 1, desktop. Observasi di-STOP di modal cookie: modal Cookiebot by Usercentrics menutupi tengah halaman (absen di screenshot pertama, muncul di kedua), tidak diklik, sesuai aturan. Yang tertangkap: announcement bar Black Friday, nav, hero blur (tidak terbaca). Alamat yang diminta /it me-redirect ke /en-sa (Inggris, Arab Saudi). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada cookie Accept/Reject/Allow/Customize yang diklik. Tidak ada scroll, hover, halaman kedua, atau reload yang dilakukan untuk situs ini, sesuai aturan cookie.

## 1. Identitas

- Nama situs: Kopi Senja East
- URL diminta: https://kopisenjaeast.example — me-redirect ke https://kopisenjaeast.example (Inggris, Arab Saudi).
- Jenis: situs e-commerce desain / interior (Shopify) — "SHOP ONLINE", "BRANDS", "PROJECTS", "SERVICES", "NETWORK", "JOURNAL", "STORES", "PROFESSIONAL".
- Bahasa: Inggris (setelah redirect ke /en-sa).
- PARTIAL: observasi di-STOP di modal cookie; scroll + hover + halaman kedua tertunda (§11).

## 2. Struktur

- Announcement bar: "Join our community! Get an exclusive 10% discount on your first purchase | Black Friday offer is available exclusively online".
- Header / nav: "Kopi Senja East", "SHOP ONLINE", "BRANDS", "PROJECTS", "SERVICES", "NETWORK", "JOURNAL", "STORES", "PROFESSIONAL", "SHOP BLACK FRIDAY".
- Hero: area gambar besar dengan headline besar yang sangat blur dan tidak terbaca di screenshot — headline TIDAK dikutip dan TIDAK dibangun (§11).
- Modal cookie Cookiebot menutupi tengah halaman — teksnya §12 saja, TIDAK dibangun (§11).
- Footer: tidak teramati (tersembunyi di balik modal).
- Urutan halaman (yang tertangkap): announcement bar — header/nav — hero blur.

## 3. Warna

- Halaman di balik dialog: abu-abu gelap-hitam yang diredupkan (dimming akibat modal); dialog putih di tengah; tombol merah gelap dan garis bawah merah di bawah tab terpilih; huruf navigasi abu-abu pucat.
- Hero: area gambar besar (blur, tidak terbaca).
- Nilai hex terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL di bawah. Nama font tidak dapat dilaporkan dari terminal (nilai variabel font tidak ditemukan — lihat section terminal).

## 4. Tipografi

- Huruf display besar dan elegan untuk hero (blur, tidak terbaca); huruf kecil huruf besar semua (upper-case) untuk navigasi; huruf body reguler di dalam dialog.
- Nama font terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL di bawah (nilai variabel `--font-primary` / `--font-secondary` tidak ditemukan di CSS yang diunduh — jangan dikarang).

## 5. Layout

- Announcement bar di paling atas.
- Header satu baris: logo "Kopi Senja East" kiri, nav tengah, "SHOP BLACK FRIDAY" kanan.
- Hero area gambar besar setinggi viewport (100vh menurut terminal `.hero`).
- Modal cookie di tengah halaman menutupi konten (tidak dibangun).

## 6. Komponen

- Announcement bar: "Join our community! Get an exclusive 10% discount on your first purchase | Black Friday offer is available exclusively online".
- Header / nav: "Kopi Senja East", "SHOP ONLINE", "BRANDS", "PROJECTS", "SERVICES", "NETWORK", "JOURNAL", "STORES", "PROFESSIONAL", "SHOP BLACK FRIDAY".
- Hero: area gambar besar — headline besar sangat blur dan tidak terbaca di screenshot; TIDAK dikutip, TIDAK dibangun sebagai teks (§11); dibangun sebagai area gambar placeholder.
- Modal cookie (Cookiebot by Usercentrics) — teks §12 saja, TIDAK dibangun.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot (sebelum / di balik modal):

- Announcement bar: "Join our community! Get an exclusive 10% discount on your first purchase | Black Friday offer is available exclusively online"
- Header / nav: "Kopi Senja East" / "SHOP ONLINE" / "BRANDS" / "PROJECTS" / "SERVICES" / "NETWORK" / "JOURNAL" / "STORES" / "PROFESSIONAL" / "SHOP BLACK FRIDAY"
- Hero: headline besar TIDAK terbaca (sangat blur) — tidak dikutip.

## 8. Animasi

- Kemunculan dialog cookie — muncul antara screenshot pertama dan kedua dalam satu load (BELUM).
- Hero — tidak ada gerak teramati; hero blur, tidak terbaca (BELUM).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load (tertunda) | Dialog cookie Cookiebot | Muncul antara screenshot pertama dan kedua dalam satu load | BELUM | tidak tercatat | Muncul berbeda antar capture / overlay tertunda, bukan gerak terverifikasi. `fade-in` (opacity 0→1, tanpa durasi sendiri) dan `transition: opacity .6s` di sebelahnya adalah PhotoSwipe, bukan dialog Cookiebot — jangan dipetakan (terminal-only) |
| 2 | Load | Hero | Tidak ada gerak teramati; hero blur, tidak terbaca | BELUM | tidak tercatat | Tidak ada `blur`/`filter:` di homepage maupun CSS hero (0 kemunculan `filter:` di home.html) — blur hero di screenshot browser tidak punya padanan terukur di terminal |

Terverifikasi: 0 animasi. BELUM: 2 animasi.

## 9. Halaman kedua

- Tidak ada halaman kedua yang teramati — observasi di-STOP di modal cookie; scroll + hover + halaman kedua tertunda (§11).
- Tidak ada view kedua yang dibangun di build.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- PARTIAL — grup cookie #36: modal Cookiebot by Usercentrics menutupi tengah halaman (absen di screenshot pertama, muncul di kedua), tidak diklik, observasi di-STOP sesuai aturan. Build didraft dari yang tertangkap saja (announcement bar + nav + hero blur sebagai area gambar) + §11 ini.
- Teks modal cookie → §12 saja, TIDAK dibangun (aturan keras: banner/panel/dialog cookie tidak pernah dibangun) + §11 ini.
- Hero headline tidak terbaca → JANGAN dikutip / dibangun; hero dibangun sebagai area gambar placeholder tanpa teks headline + §11 ini.
- Redirect /it → /en-sa dicatat §11 ini: alamat yang diminta https://kopisenjaeast.example me-redirect ke https://kopisenjaeast.example (Inggris, Arab Saudi).
- Hero tidak render tajam di kedua capture dan 0 gambar ter-decode saat load + §11 ini.
- Scroll + hover + halaman kedua tertunda → §11 ini (tidak dilakukan karena observasi di-STOP di modal).
- Nilai terminal-only yang TIDAK dipetakan ke baris BELUM: `fade-in` (opacity 0→1, tanpa durasi sendiri) dan `transition: opacity .6s` di sebelahnya adalah PhotoSwipe (`.pswp__share-modal--fade-in`), bukan dialog Cookiebot maupun hero — jangan dipetakan ke baris mana pun; durasi animasi terpakai lain (`clockwise` 0,5 detik, `donut-rotate` 1 detik, `spinner` 1,5 detik, `swiper-preloader-spin` 1 detik) juga terminal-only. §8A r1–r2 tetap "tidak tercatat".
- Nama font: `font-family: var(--font-primary)` (5×) dan `var(--font-secondary)` (1×) — nilai variabelnya TIDAK ditemukan di `layout.theme.css` yang diunduh, jadi nama font tidak dapat dilaporkan (jangan dikarang).
- Tidak ada tautan privacy yang terlihat di screenshot (footer tersembunyi di balik modal).
- Stand-in: TIDAK ADA — tidak ada nilai simulasi yang dipakai di build; §8A 0/2, semua durasi "tidak tercatat".
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba; tidak ada tombol cookie yang diklik.

## 12. Yang TIDAK direplika / tidak teramati

- Modal Cookiebot by Usercentrics — teks di bawah ini §12 saja, TIDAK dibangun (aturan keras cookie): "Cookiebot", "by Usercentrics", tab "Consent", "Details", "About", heading "This website uses cookies", "We use cookies to personalise content and ads, to provide social media features and to analyse our traffic. We also share information about your use of our site with our social media, advertising and analytics partners who may combine it with other information that you've provided to them or that they've collected from your use of their services.", tombol "Customize >" dan "Allow all", plus tombol tutup (cross). Tidak ada tombol Accept / Reject / Allow / Customize yang diklik.
- Headline hero — sangat blur dan tidak terbaca di screenshot; TIDAK dikutip, TIDAK dibangun (§11).
- Footer dan tautan privacy — tidak terlihat (tersembunyi di balik modal).
- Scroll, hover, halaman kedua, reload — tidak dilakukan (observasi di-STOP di modal cookie).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~16:49 Makkah (cara Moy: curl homepage + unduh CSS/JS + bedah python3). Homepage HTTP 200, 346.430 byte (CATATAN: curl parent B153 sempat 403 — pada percobaan terminal ini lolos 200 dalam 1×, tanpa retry; tidak ada redirect di curl, canonical `https://kopisenjaeast.example`). Title "Kopi Senja East Arredamento Design Moderno | Sito Ufficiale | Kopi Senja East". Situs Shopify.

- CSS utama: `layout.theme.css` (249.848 B) + `swiper-bundle.min.css` (17.995 B). 10 link CSS di homepage (sisanya template Shopify: 404, gridsystem, styleguide, wishlist, search, product, portable-wallets, section.media-banner). 17 `<style>` block di homepage (9.240 karakter total). Inline `style="..."`: 1 atribut.
- Cookiebot terkonfirmasi di terminal: script `https://kopisenjaeast.example` (`data-cbid='028442ca-e462-49f1-80cc-7cc0ed70d0e6'`, `defer`) + listener `CookiebotOnConsentReady` + `cookiebot-api-v3.js` (Analyzify). Tidak ada aturan CSS Cookiebot/durasi dialog di `layout.theme.css`.
- Keyframes (9): `clockwise` (rotate 0→1turn), `donut-rotate` (0→−140deg→0), `spin` (to rotate 1turn), `ping` (75%,to: opacity 0, scale 2), `pulse` (50%: opacity .5), `bounce` (translateY −25%, cubic-bezier(.8,0,1,1)/(0,0,.2,1)), `fade-in` (opacity 0→1), `spinner` (rotate 0→1turn, translate3d −50%,−50%), `swiper-preloader-spin`.
- Durasi animasi terpakai: `clockwise .5s linear infinite` (0,5 detik), `donut-rotate 1s cubic-bezier(.4,0,.22,1) infinite` (1 detik), `spinner 1.5s linear infinite` (1,5 detik, 2×), `swiper-preloader-spin 1s linear infinite`. `fade-in`/`ping`/`pulse`/`bounce` didefinisikan tapi tidak ada pemakaian `animation:` yang terikat di CSS yang dibedah (kecuali `fade-in` sebagai nama class PhotoSwipe `.pswp__share-modal--fade-in`, opacity 1, dan `transition: opacity .6s` di sebelahnya — itu PhotoSwipe, bukan hero/cookie).
- Transition: 83 deklarasi; dominan `.65s` (49×), `.25s` (46×), `.35s` (41×), `333ms` (8×, `cubic-bezier(.4,0,.22,1)` — 0,333 detik), `.2s` (10×), `.5s` (4×), `.6s` (4×), `.15s` (3×), `.45s`/`.4s` (3×), `.1s` (3×), `.05s` (2×), `.3s` (2×), `.7s`–`2s` (1× tiap nilai). Easing: `linear` 26×, `ease` 8× (plus cubic-bezier di atas).
- Font: `font-family: var(--font-primary)` 5×, `var(--font-secondary)` 1× — **nilai variabelnya tidak ditemukan di `layout.theme.css` yang diunduh**, jadi nama font tidak dapat dilaporkan (jangan dikarang). Lainnya: `ui-monospace,SFMono-Regular,Consolas,Liberation Mono,Menlo,monospace` 1×; `Arial,Baskerville,monospace` 1×. Tidak ada `@font-face` di file ini.
- Warna token (`:root`): `--color-primary:#111827` (226× di CSS), `--color-secondary:#fff` (102×), `--color-brand:#7b61ff` (10×), `--color-accent:#272e2a`, `--color-accent-red:#af231c` (6×), `--color-button-red:#9f3026`, `--color-gray:#dfe1e1`, `--color-gray--selected:#f3f6f7`, `--color-gray--active:#d9d9d9`, `--color-nav--active:#6b7070`, `--color-btn:#0a0a0a`, `--color-btn--hover:#272e2a`, `--color-btn--disabled:#afafaf`, `--color-arrow__bg:#c0bfc0`, `--color-header-bg__mobile:#eceeed`, `--color-img__bg:#f2f5f7`, `--color-form:#939395`, `--color-form-input:#222`, `--color-form-success:#1f2d49`, `--color-form-warning:#ffb800`, `--color-form-error` (nilai terpotong di file, `$color-form-error` — ditulis apa adanya). Hex lain: `#d5d5d5` 36×, `#6b7070` 17×, `#ccc` 13×, `#ff5959` 8×, `#4b5563` 6×, `#e6e6e6` 5×. `rgba(` 14×.
- Breakpoint (@media, 234 total): `769px` 108×, `1025px` 81×, `1281px` 20×, `768px` 10×, `1441px` 6×, `1280px` 2×, sisanya 1× (1024px, 800px, 900px, 376px, 1921px).
- Radius: `50%` 11×, `0` 6×, `4px` 3×, `100%` 3×, `2px` 1×, `20px` 1×, `40px` 1×, `32px` 1×, `.5rem` 1×, `134px` 1×, `.25rem` 1×, `.8em .3em` 1×.
- Ukuran teks: `.8125rem` 15×, `.75rem` 12×, `1rem` 10×, `.875rem` 10×, `1.25rem` 7×, `2.25rem` 6×, `14px` 4×, `1.875rem` 4×, `1.5rem` 4×, `4rem` 2×, `3rem` 1×, `1.75rem` 1×. H1: `h1,.default-page__content h1,.h1{font-size:1.875rem;text-transform:uppercase}` dan `2.5rem` di breakpoint; `h1--editorial{font-size:4rem;line-height:1}`; `h1{font-size:36px;line-height:1}` (konteks lain); `h1{display:none}` (konteks tertentu).
- Hero: `.hero{position:relative}`; `.hero[data-adapt=false] …{height:100vh}`; `.hero__image-no-js{height:100vh;min-height:550px;opacity:1}`; `.hero-slideshow .slick-arrow{transition:all .35s}` (0,35 detik). Tidak ada `blur`/`filter:` di homepage maupun CSS hero (0 kemunculan `filter:` di home.html) — blur hero di screenshot browser tidak punya padanan terukur di terminal.
- Container/grid: `.container{width:100%}`; `.container-flex,.default-page{display:flex;flex-direction:column;margin-left:auto;margin-right:auto;max-width:calc(100% - 8rem);padding-left:1rem;padding-right:1rem}` (varian `calc(100% - 13rem)`, padding 2rem di breakpoint); `.container-fullwidth{width:100vw}`.
- Swiper: `swiper-bundle.min.css` ikut terunduh; `autoplay` muncul 11× di home.html (konteks Shopify/Swiper, tanpa nilai delay yang terikat ke hero).
- CATATAN PEMETAAN §8A:
  - 962 §8A parent 0/2 — kedua baris BELUM (kemunculan dialog cookie; hero blur). **Tidak ada TERPETAKAN dan tidak ada kandidat.** Semua nilai di atas terminal-only. Secara khusus: `fade-in` (opacity 0→1, tanpa durasi sendiri) dan `transition: opacity .6s` di sebelahnya adalah PhotoSwipe, bukan dialog Cookiebot maupun hero — jangan dipetakan ke baris mana pun.
