# Prompt Replika 1:1 — Vespera 190 (vespera190.example)

Replika situs Vespera 190 (gabungan No. 457, DPS-500 #257) secara 1:1 dari spesifikasi di bawah ini. Ikuti spesifikasi persis apa adanya: teks verbatim termasuk typo, warna dideskripsikan dengan kata-kata (jangan karang kode hex atau nama font), durasi animasi hanya yang terukur ("tidak tercatat" bila tidak terukur), jangan tambah elemen yang tidak ada di spesifikasi, jangan replika banner cookie/privasi atau pop-up (teksnya hanya ada di §12 spesifikasi). PERHATIAN: dialog cookie (muncul saat reload) hanya di §12, TIDAK dibangun. Halaman Vespera 190 terlihat redup di balik dialog — hanya teks yang dikutip di §9 yang dibangun. Homepage adalah pemilih lokasi (3 kartu: Vespera 190, Tokyo, Seoul). Ticker BOLEH memakai durasi 25s linear infinite (terukur di CSS dan gerakannya teramati di browser — lihat §8A.2 dan INSPEKSI TERMINAL).

---

# Spesifikasi Replika 1:1 — Vespera 190 (vespera190.example)

- Nomor gabungan: 457 (DPS-500 #257)
- Sumber: SiteInspire
- Jenis: Situs restoran — pemilih lokasi (Vespera 190, Tokyo, Seoul). Satu layar + satu halaman lokasi.
- URL yang diminta: https://vespera190.example
- Diobservasi live: 28 November 2026, ~00:53–01:03 Asia/Riyadh (batch 52, Environment 1, desktop). Homepage dimuat 2×, di-scroll penuh, hover 2×, scroll naik-turun dan reload, satu halaman kedua dibuka (Vespera 190).
- Status: hidup, tidak butuh login.

## §1 Headline / Hero

- Tidak ada gambar hero atau headline konvensional.
- Halaman landing putih/krem dengan wordmark serif di tengah "Vespera 190" dan, di bawahnya, "da Massimo Bottura" dalam serif miring.
- Di bawahnya ticker yang bergeser, lalu tiga kartu foto.

## §2 Navigasi

- Header: "Vespera 190" (logo), "BOOK" dan ikon pencarian.

## §3 Body — Homepage, Sesuai Urutan Screenshot

- "Vespera 190"
- "da Massimo Bottura"
- Ticker (segmen tengah terlihat penuh): "Vespera 190 da Massimo Bottura: a series of Italian, contemporary restaurants, found in world cities with varied and different identities." (ujung kiri dan kanan terpotong di screenshot: "[terpotong]" di tiap ujung).
- Kartu: "Vespera 190", "ITALY", "Discover more"; "TOKYO", "JAPAN", "Discover more"; "SEOUL", "KOREA", "Discover more".

## §4 Tombol / Tautan

- "BOOK" (kanan atas), ikon pencarian, dan tiga tautan "Discover more" pada kartu.
- Hover kartu Vespera 190 dan Tokyo 2× tidak menghasilkan zoom, overlay, atau perubahan warna yang terlihat di screenshot.

## §5 Produk / Harga

- Tidak ada harga yang terlihat di homepage.
- Tidak ada menu atau daftar hidangan yang terlihat di homepage — homepage adalah pemilih lokasi.

## §6 Warna / Tipografi (Kata-Kata Saja)

- Latar krem/putih, teks hitam, hijau gelap hanya dipakai di layar intro.
- Serif elegan kontras tinggi untuk judul dan nama kota; sans polos kecil untuk "Discover more" (digarisbawahi) dan ticker.
- Warna dideskripsikan dengan kata-kata di sini; nilai terukur dari stylesheet ada di section INSPEKSI TERMINAL pada prompt final (described, no hex published di teks deskriptif ini).

## §7 Struktur

- Homepage satu layar — header, judul tengah, ticker, tiga kartu foto sama besar (interior restoran Vespera 190, hidangan Tokyo, ruang makan Seoul).
- Tidak ada footer yang terlihat di homepage; scroll dan End tidak menghasilkan konten lebih lanjut.

## §8 Animasi — Umum

- Load pertama menampilkan layar intro hijau gelap, lalu homepage putih muncul.
- Teks ticker bergeser ke kiri antar screenshot berurutan.

### §8A — Status Terverifikasi / BELUM (2/3)

1. Trigger: load. Elemen: layar intro / preloader. Efek: layar penuh hijau gelap dengan arc putih melengkung di bawah, lalu reveal ke homepage putih. Durasi: tidak tercatat. Status: TERVERIFIKASI.
2. Trigger: — (berjalan terus). Elemen: ticker / marquee. Efek: teks ticker bergeser ke kiri antar screenshot berurutan. Durasi: 25s linear infinite. Status: TERVERIFIKASI.
3. Trigger: hover. Elemen: kartu lokasi (Vespera 190, Tokyo). Efek: tidak ada efek yang terlihat. Durasi: tidak tercatat. Status: BELUM.

## §9 Halaman Kedua — Vespera 190

- URL: https://vespera190.example — Judul tab: "Homepage ⏤ Vespera 190".
- Dilihat lewat dialog cookie yang sama, redup: hanya teks yang dikutip di bawah ini yang dibangun; halaman di bawah dialog tidak teramati penuh.
- Header: "SHOP", "GIFT CARDS", "MENU", "RESERVATION", "ABOUT", "CHEF", "GIARDINO", "CONTACT", "//", ikon tas dan "Close Modal".
- Hero: "The Holiday Selection" dan "DISCOVER MORE".
- Dialog cookie tidak diklik, sehingga halaman di bawahnya tidak teramati penuh.

## §10 Footer

- Tidak ada footer yang terlihat di homepage.

## §11 Loading / Error

- Load pertama menampilkan layar intro hijau gelap penuh dengan arc putih melengkung di bawah dan hanya "ITALY" / "TOKYO" / "JAPAN" / "KOREA" yang sebagian terlihat di kaki layar; homepage putih kemudian muncul.
- Dua gambar kartu masih pending di screenshot pertama.
- Pada load kedua muncul dialog cookie yang menutupi kartu Tokyo, sehingga tautan "Discover more" di bawahnya tidak bisa diklik; halaman Vespera 190 dibuka di tab baru dari tautannya.
- Scrollbar horizontal terlihat di bawah halaman Vespera 190.
- Tidak ada halaman error, tidak ada login wall.

## §12 Cookie / Login / Formulir — dan Catatan Page Data

- Tidak ada banner cookie pada load pertama; pada load kedua (reload) muncul dialog "We Use Cookies" dengan "Continue without Accepting", "COOKIES SETTINGS", "ACCEPT ALL COOKIES" dan "Cookie Policy".
- Tidak ada yang diklik di dialog itu. Dialog cookie TIDAK dibangun — hanya dicatat di sini.
- Tidak ada prompt login. Tidak ada formulir yang diisi.
- H1: TIDAK TERCATAT — tidak ada tag `<h1>` di HTML mentah (judul "Vespera 190" di-render JS / kemungkinan SVG — teks itu juga tidak ketemu di chunk JS yang didownload; lihat INSPEKSI TERMINAL pada prompt final).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 ~02:05–02:15 WIB (27 Nov ~23:05–23:15 +03): curl homepage (User-Agent browser biasa, follow redirect, timeout 25 detik), download CSS/JS, bedah dengan `python3`. Laporan observasi browser yang dipakai sebagai rujukan: `laporan-inspeksi-batch-52-dps.md`.

- URL final: https://vespera190.example (tanpa redirect). HTTP status: 200. Ukuran homepage: 94.279 byte.
- File CSS yang berhasil didownload: 0 file CSS eksternal — situs Nuxt (Vue SSR): TIDAK ADA `.css` apa pun di HTML mentah; CSS di-inject via JS. Sebagai gantinya didownload 5 chunk JS Nuxt (semua HTTP 200):
  - `_nuxt/213d697.js` — 962.144 byte
  - `_nuxt/96023cf.js` — 1.586 byte
  - `_nuxt/ef4fd67.js` — 538.707 byte
  - `_nuxt/f85a65f.js` — 230.545 byte
  - `_nuxt/fc796b9.js` — 2.396 byte
  - Plus 1 blok `<style>` inline di homepage (68.838 karakter) — dari blok inilah sebagian besar nilai CSS di bawah berasal — dan 11 atribut `style="`.
- Stack terdeteksi: Nuxt/Vue, OneTrust cookie consent (`cdn.cookielaw.org`), widget Resy + CoverManager.
- Durasi (transition/animation, dari inline `<style>` + chunk JS): 5s (52×), 1s (34×), 3s (31×), 25s (8×), 0.5s (6×), 6s (6×), 7s (6×), 8s (6×), 3.5s (6×), 1.6s (4×), 4s (4×), 1.2s (2×), 0.2s (1×), 2s (1×). Transisi umum: `transform 1s cubic-bezier(.215,.61,.355,1)` (8×), `transform .3s cubic-bezier(.215,.61,.355,1)` (4×), `transform .5s cubic-bezier(.215,.61,.355,1)` (4×), `opacity .5s cubic-bezier(.215,.61,.355,1), transform .5s cubic-bezier(.215,.61,.355,1)` (4×), `stroke-dashoffset 1.6s cubic-bezier(.215,.61,.355,1)` (2×), `opacity 0.5s 0.5s ease-out` (2×).
- Easing/cubic-bezier: `cubic-bezier(.215,.61,.355,1)` (52× — easing dominan situs ini), `cubic-bezier(.645,.045,.355,1)` (3×), `cubic-bezier(.19,1,.22,1)` (2×), `cubic-bezier(.455,.03,.515,.955)` (1×), `cubic-bezier(.445,.05,.55,.95)` (1×); kata kunci `ease` (89×), `linear` (12×).
- Keyframes: `marquee-data-v-667cbfce`, `infiniteRotation`, `bottom-line-anim` (+ banyak varian `bottom-line-anim-data-v-*` per komponen Vue).
  - Ticker: `marquee-data-v-667cbfce 25s linear infinite` (tercatat 2×, di inline `<style>` dan di chunk `ef4fd67.js`). Nilai ini DIPAKAI di §8A.2 karena gerakan ticker ke kiri teramati di browser — satu-satunya durasi §8A situs ini yang terisi dari terminal.
- Nama font: `@font-face`: `Vespera 190 Sans Pro`, `Vespera 190 Serif`, `Koz`. Deklarasi `font-family`: `var(--font-family-h)` (23×), `"Vespera 190 Sans Pro"` (20×), `"Vespera 190 Serif"` (16×), `var(--font-family-base)` (8×), `var(--font-family)` (5×), `"Koz"` (2×).
- Token warna (hex, kemunculan terbanyak): `#000` (70×), `#fff` (34×), `#143f2b` (32× — hijau gelap, warna intro/preloader sesuai laporan), `#2e2e2e` (32×), `#f1f1f1` (23×), `#bb1414` (4×), `#e9e9e9` (2×), `#fafafa` (1×).
- Breakpoint (media query, px): 768 (76×) — satu-satunya breakpoint yang tercatat.
- Radius: `50%` (8×), `100%` (8×), `0` (4×), `50vw` (2×), `50vw 50vw 0 0` (2× — bentuk arc/lengkung putih intro), `30px` (2×), `3px` (2×), `10px!important` (2×).
- Ukuran teks (font-size, kemunculan terbanyak): `max(12px,3.09867vw)` (13× — dipakai class `.intro-text`), `max(12px,.95104vw)` (11×), `max(12px,1.0375vw)` (11×), `max(12px,3.54133vw)` (10×), `max(12px,3.984vw)` (9×), `max(12px,7.08267vw)` (8×), `13.28px` (7×), `1.3em` (6×), `18px` (6×), `16px` (4×), `20px` (4×). Pola dominan: `max(12px, …vw)` — fluid type berbasis viewport.
- Inline style: 11 atribut `style="` di HTML mentah.
- H1: TIDAK TERCATAT — tidak ada tag `<h1>` di HTML mentah (judul "Vespera 190" di-render JS / kemungkinan SVG — teks "Vespera 190" juga tidak ketemu di 5 chunk JS yang didownload).
- Container/grid: class `view-container`, `route__container`, `header__wrapper`, `header-banner__wrapper`, `picture__container`, `cursor-container` (di HTML mentah). Variabel grid `var(--grid-val)` muncul di nilai radius.
- Durasi animasi §8A laporan (intro preloader dark-green → reveal / ticker geser kiri / card hover): ticker terukur `25s linear infinite` — DIPAKAI (§8A.2 TERVERIFIKASI); durasi intro/preloader dan card hover TIDAK TERCATAT sebagai nilai per elemen (transisi generik `.3s–1s cubic-bezier(.215,.61,.355,1)` ada, tapi tidak terpetakan ke intro/card). Durasi §8A.1 (intro, TERVERIFIKASI) tetap "tidak tercatat".
- Cross-check string: "da Massimo Bottura" DITEMUKAN — 3 baris di HTML mentah (meta `description` + `twitter:description`, berisi kalimat ticker lengkap "Vespera 190 da Massimo Bottura: a series of Italian, contemporary restaurants, found in world cities…") dan 9× di chunk JS Nuxt.
- Catatan: teks ticker di badan halaman di-render JS (hanya ada di meta + JS chunk di HTML mentah). Bukan bukti fabrikasi.
- Status: TERINSPEKSI.
