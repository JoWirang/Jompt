# Prompt Replika 1:1 — Loom Works Digital (loomworksdigital.example)

Replika situs Loom Works Digital (gabungan No. 476, DPS-500 #276) secara 1:1 dari spesifikasi di bawah ini. Ikuti spesifikasi persis apa adanya: teks verbatim termasuk typo, warna dideskripsikan dengan kata-kata (jangan karang kode hex atau nama font), durasi animasi hanya yang terukur ("tidak tercatat" bila tidak terukur), jangan tambah elemen yang tidak ada di spesifikasi, jangan replika banner cookie/privasi atau pop-up (teksnya hanya ada di §12 spesifikasi).

---
# Spesifikasi Replika 1:1 — Loom Works Digital (loomworksdigital.example)

- Nomor gabungan: 476 (DPS-500 #276)
- Sumber: SiteInspire
- Jenis: Portofolio Studio Desain & Pengembangan Web
- URL: https://loomworksdigital.example
- Diobservasi live: Sabtu 28 November 2026, sekitar 02:28–02:35 +03 (Asia/Riyadh, browser task, Env 1, desktop). Homepage dimuat 2×, di-scroll penuh atas-bawah, hover 2×, halaman About dibuka.
- Status: hidup, tidak butuh login.

## 1. Identitas

- Nama situs: Loom Works Digital
- Deskripsi: studio desain dan pengembangan web di Wellington, Selandia Baru; dijalankan oleh solo designer dan developer Nick de Jardine.
- Bahasa tampilan: Inggris.

## 2. Peta Situs

- Homepage: https://loomworksdigital.example
- Halaman kedua yang dibuka: About — https://loomworksdigital.example
- Menu overlay: "Work", "About Loom Works Digital", "Draw Something", "Drawing Gallery", "Guestbook", "Instagram".

## 3. Header & Navigasi

- Bar atas hitam tetap (fixed) di atas halaman: "Loom Works Digital®" di kiri, "MENU" di tengah, dan ikon mute/speaker di kanan.
- Klik "MENU" membuka overlay hitam layar penuh berisi daftar menu, teks studio, alamat, email, dan penghitung pengunjung.
- Overlay menu dibangun sebagai view kedua di file yang sama, tanpa animasi buka.

## 4. Hero / Cover

- Headline besar tebal berwarna oranye-merah di atas potret hitam-putih:
  - "Loom Works Digital, DESIGN & DEVELOPMENT WELLINGTON, NEW ZEALAND"
- Potret dan headline memudar masuk (fade-in) saat halaman dimuat dan saat reload.

## 5. Bagian Homepage

- Homepage berupa satu kolom yang sangat panjang berisi foto-foto proyek besar dengan caption kecil, di atas latar abu-abu pucat kekuningan dan putih.
- Teks/caption yang terlihat, sesuai urutan di halaman:
  - "Tom Gould"
  - "SOME DESIGN GOALS."
  - "BEINGS is an online directory to represent, explore, discover, and cast Aotearoa's POC, Rainbow, and Disabled talent."
  - "are often misrepresented because roles are given to those without lived experience."
  - "Digital design, Digital development, Identity design"
  - "2025—"
  - "If this project didn't feel so good, would it look so good?"
  - "A lot of people come to us as a big design studio, but they're very small and fast. The people at Loom Works Digital are super collaborative and open to ideas."
  - "I spent the first 18 years of my life wanting to be an astronaut."
  - "By Colour"
  - "By Type"
  - "Lloyd Platt"
  - "BEN PEARCE"
- Dekat kaki halaman terdapat area "Draw Something": area gambar pucat dengan outline persegi oranye dan tombol pensil ungu. Menggambar tidak diuji, jadi area ini dibangun sebagai area gambar statis.

## 6. Daftar Work

- Proyek yang namanya teramati di homepage:
  - "Tom Gould"
  - "Lloyd Platt"
  - "BEN PEARCE"
  - "BEINGS"
- Gambar proyek Michael McManus teramati saat hover (outline oranye muncul di sekelilingnya).
- Nama proyek lain tidak teramati secara legibel dan tidak dilengkapi.

## 7. Footer

- Tidak ada footer yang dibangun: teks kontak/copy footer tidak terbaca di screenshot — area footer tampak sebagai kanvas yang sangat pucat dan samar, sehingga footer hanya dicatat di §12.

## 8. Animasi & Interaksi

- Saat load/reload, potret hero dan headline oranye memudar masuk (fade-in).
- Saat scroll, bagian-bagian proyek tampil (reveal) dan gambar bergerak/parallax terhadap bar atas yang tetap.
- Saat hover di atas gambar proyek, outline oranye muncul di sekeliling gambar (teramati pada gambar Michael McManus) — muncul tanpa gerakan teramati.
- Klik "MENU" membuka overlay hitam layar penuh — terbuka tanpa slide/fade teramati.

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Fade-in potret hero dan headline oranye | Load/reload halaman | Terverifikasi | 650 ms, cubic-bezier(0.76,0,0.24,1) |
| 2 | Reveal bagian proyek dan parallax gambar saat scroll | Scroll, homepage | Terverifikasi | 650 ms, cubic-bezier(0.45,0,0.55,1) |
| 3 | Outline oranye muncul di sekeliling gambar proyek | Hover, gambar proyek | BELUM TERAMATI | tidak tercatat |
| 4 | Overlay MENU hitam layar penuh terbuka | Klik MENU | BELUM TERAMATI | tidak tercatat |

Terverifikasi: 2. Belum teramati: 2 (No. 3, 4).

## 9. Warna & Tipografi

- Latar: putih dan abu-abu pucat kekuningan; bar atas dan overlay menu hitam; teks hitam.
- Oranye-merah dipakai untuk headline hero dan outline tipis di area gambar dekat kaki halaman; tombol pensil di area "Draw Something" ungu.
- Headline sangat besar dan tebal; caption proyek kecil; teks menu overlay putih di atas hitam.
- Tidak ada kode warna hex dan tidak ada nama font yang dipublikasikan (described, no hex published).

## 10. Halaman Kedua — About

- URL: https://loomworksdigital.example
- Halaman About berlatar pucat dengan paragraf-paragraf berikut (verbatim):
  - "On the web, your brand only exists when someone visits. It's not the logo. It's not the colours sitting in a brand book nobody opens. It's the thing itself, alive for the few seconds a stranger decides whether you're worth their attention."
  - "Most people treat their website as the last item on the list. The place the brand gets parked once the real work is done. So it gets shoved into a template, or handed along a chain of people who never met the brand. It loads, it works, and it's forgotten by morning."
  - "I believe the website is the brand, not a container for it. It's the one that's alive, and everything else is just paper."
  - "So I make sites that feel like someone is home. A guest arrives empty handed and leaves carrying your name."
  - "I draw it and I build it. Nothing is handed off, so nothing is lost. Every decision stays connected to the original idea, right down to the way the site moves, responds and feels."
  - "It's the way I've always done it."
- Heading di halaman About: "Profile", "Clients", "Press", "Recognition" — isi di bawah heading-heading tersebut tidak terbaca secara legibel di screenshot dan tidak dilengkapi.

## 11. Responsif & Batasan

- Hanya ukuran desktop yang diobservasi; tampilan lain (tablet/mobile) tidak terverifikasi.
- Tidak ada formulir yang diisi, tidak ada login yang dicoba.
- Semua foto proyek direplika sebagai placeholder berlabel (tidak ada gambar asli yang dipakai).
- Penghitung live di overlay menu — "Hello Visitor 41,219." dan "1 Online." — adalah copy dinamis di situs asli; di build keduanya dibangun apa adanya sebagai teks tersebut.
- Area "Draw Something" dibangun sebagai area gambar statis; fungsi menggambar tidak diuji dan tidak direplika.
- Tidak ada pesan error saat pemuatan; kedua kali muat identik.

## 12. Catatan — Tidak Terverifikasi / Hanya §12

- Footer: teks kontak/copy footer tidak terbaca di screenshot (area footer sangat pucat dan samar) — jangan karang isi footer.
- Teks overlay menu (verbatim):
  - "Loom Works Digital is a studio making websites that define brands. It's run by solo designer and developer Nick de Jardine."
  - "Level 1, 85 Victoria Street, Te Aro, Wellington, 6011, New Zealand"
  - "hello@loomworksdigital.example"
  - "Hello Visitor 41,219."
  - "1 Online."
- Tidak ada banner cookie/consent yang terlihat di homepage maupun halaman About.
- Preloader yang memudar (1,6 detik) dan shimmer di area "Draw Something" adalah indikator loading, bukan animasi §8A — nilainya hanya tercatat di section INSPEKSI TERMINAL prompt.md.
- Hover outline oranye: di CSS situs hanya ada outline oranye untuk `:focus-visible`, tidak ada aturan hover-outline — konsisten dengan status BELUM TERAMATI di §8A.
- Isi di bawah heading "Profile", "Clients", "Press", dan "Recognition" di halaman About tidak teramati; tidak dilengkapi.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://loomworksdigital.example — dicek terminal 28 Nov 2026 ~02:48–03:00 Makkah, homepage 365.243 byte, HTTP 200, Nuxt (JS-app). CSS 7 file, total 102.733 byte: `_nuxt/entry.ZiSgA9oc.css` (53.933 byte), `_nuxt/header.B37ASfwG.css` (21.643 byte), `_nuxt/footer.Cs23UdzL.css` (17.883 byte), `_nuxt/ImageGrid.CmCQ1esz.css` (2.710 byte), `_nuxt/ImageDistort.CufjKoy-.css` (2.404 byte), `_nuxt/ErrorScreen.BFRhQb-f.css` (2.134 byte), `_nuxt/VideoNative.BUkDdr92.css` (2.026 byte). 81 atribut inline `style="..."` di HTML, 32 di antaranya berisi `--intro-delay` (nilai stagger per elemen — tidak diekstrak satu per satu).
- Font: `Die Grotesk A Regular`, `Die Grotesk A Medium`, `Founders Grotesk X Condensed Semibold` — ketiganya `@font-face` self-hosted (`.woff2` di `_nuxt/`), fallback `sans-serif`.
- Warna token (`:root`): `--palette-white: #fff`, `--palette-white-mute: #ece0dc80`, `--palette-black: #000`, `--palette-black-mute: #17171780`, `--palette-grey: #dad9d5`, `--palette-grey-canvas: #dad9d5f2`, `--palette-orange: #ff4f00`, `--palette-purple: #6320ee`. Background `--color-background: var(--palette-white)`, teks `--color-text: var(--palette-black)`. Hex lain: `#d9534f` (3×), `#f0f0f0` (1×), `#fff6` (1×, di gradient shimmer).
- Durasi & easing:

| Elemen / nilai | Durasi | Easing | Sumber |
|---|---|---|---|
| Reveal naik saat load/scroll (`.animate-in[data-intro=rise]`, opacity + transform) | 650 ms | cubic-bezier(0.45,0,0.55,1), delay `--intro-delay` | `entry.*.css` |
| Fade-in (`.fade-in[data-intro=rise]`, opacity) | 650 ms | cubic-bezier(0.76,0,0.24,1), delay `--intro-delay` | `entry.*.css` |
| Preloader memudar (`#preloader.is-fading`, opacity) | 1,6 detik | cubic-bezier(0.45,0,0.55,1) | `entry.*.css` |
| Preloader memudar cepat (`#preloader.is-fading-quick`) | 350 ms | cubic-bezier(0.33,1,0.68,1) | `entry.*.css` |
| Gambar grid fade-in (`.image-grid-img`, opacity) | 600 ms | — | `ImageGrid.*.css` |
| Placeholder low-res (`.image-grid-lqip`, blur 12px, scale 1.12, opacity + visibility) | 350 ms (visibility 0s linear 600 ms) | — | `ImageGrid.*.css` |
| Shimmer area "Draw Something" (`.preview-loading .shimmer`, `translate(-100%)` → `translate(100%)`) | 1,4 detik, infinite | ease-in-out | `entry.*.css` |
| Link menu/overlay (`.project-list__link`, `.nav-column a`, transisi warna) | 300 ms; link aktif 200 ms (+ `text-decoration-color` 200 ms) | — | `header.*.css` |
| Ikon suara (`.menu-button .sound-icon`, transisi fill) | 200 ms | — | `header.*.css` |
| Durasi lain yang tercatat di CSS | opacity 150 ms / 200 ms / 300 ms / 350 ms; `width` 200 ms; `background` 300 ms; `color` 300 ms; `transform` 300 ms | — | gabungan 7 file |

- Keyframes: hanya `shimmer-b75ad792`.
- Easing: `cubic-bezier(.45,0,.55,1)`, `cubic-bezier(.76,0,.24,1)`, `cubic-bezier(.33,1,.68,1)`, `ease-in-out`, `linear`.
- Layout: tidak ada aturan `.container` dengan `max-width` bernama itu; layout memakai `--gutter: .75rem` (`--gutter-2/3/4/5` kelipatannya) dan `--top-padding: calc(47.75px + var(--safe-top))`. `.image-grid`: `width: 100%; overflow: hidden`; `.image-grid-img` / `.image-grid-lqip`: `object-fit: cover; width/height: 100%`.
- Breakpoint: `@media only screen and (width<=1380px)`, `(width<=812px)`, `(width>=1800px)`, `(hover:none) and (pointer:coarse)`.
- Radius: `0` (10×), `1px` (4×), `50%` (3×), `30px` (2×), `0 30px 30px 0` (1×).
- Ukuran teks (variabel `:root`, default): `--body: 15px` (line-height 1.25), `--heading: 66px` (lh .75), `--huge: 108px` (lh .75). `width>=1800px`: body 19px, heading 96px, huge 144px. `width<=1380px`: body 15px, heading 54px, huge 96px. `width<=812px`: body 14px (lh 1.4), heading 42px, huge 60px.
- H1: `h1–h4`: `margin: 0; font-weight: 400; text-rendering: geometricprecision`. Tidak ada `font-size` eksplisit pada selector `h1` — ukuran H1 mengikuti `var(--heading)` / `var(--huge)` di atas.
- Cross-check string: "Nick de Jardine" — KETEMU, 2× di HTML homepage.
- Yang BELUM TERAMATI dari terminal: tidak ada transisi slide/fade untuk pembukaan overlay MENU itu sendiri di CSS (hanya transisi warna link 300 ms) — durasi buka overlay tidak tercatat; tidak ada aturan hover-outline (hanya outline oranye untuk `:focus-visible`, `outline: 2px solid var(--palette-orange); outline-offset: 2px`). Preloader 1,6 detik dan shimmer 1,4 detik adalah loading, bukan animasi §8A, dan tidak dipakai untuk mengisi §8A.
