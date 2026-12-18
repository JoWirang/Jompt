# Spesifikasi Replika 1:1 — Beacon Labs 691 — https://beaconlabs691.example

Gabungan No. 665 (DPS batch 93, Mobbin; DPS #465). PARTIAL — grup cookie. Diobservasi live 28 Nov 2026, browser cloud Environment 1, desktop: load pertama menampilkan halaman putih kosong dengan spinner kecil di tengah, lalu homepage termuat dengan dialog cookie hitam lebar penuh di bawah yang sudah menutupi baris bawah sampul buku. TIDAK ada tombol dialog yang diklik (tidak "Save Preferences", "Accept All", "Reject Non-Essential", tidak "×"), dan situs TIDAK di-scroll, TIDAK di-hover, TIDAK di-reload, TIDAK dibawa ke halaman kedua — menunggu keputusan Jo. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login.

## 1. Identitas

- Nama situs: Beacon Labs 691
- URL: https://beaconlabs691.example
- Jenis: situs aplikasi membaca / klub buku — komunitas pembaca, sampul buku.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; dialog cookie hitam lebar penuh menutupi bagian bawah halaman selama observasi — lihat §11.

## 2. Struktur

- Header, hero hijau gelap, deret sampul buku (baris atas terlihat sebagian; baris bawah tertutup dialog cookie dan TIDAK dibangun).
- Urutan halaman (yang tertangkap): header — hero — deret sampul buku (terlihat sebagian).

## 3. Warna

- Hero hijau gelap; heading putih besar bergaya serif.
- Ilustrasi oranye: orang membaca di ponsel.
- Sampul buku warna-warni.
- Dialog cookie hitam (tidak dibangun).
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Heading hero besar putih bergaya serif; teks isi kecil polos.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Header satu baris: logo kiri, navigasi tengah, ikon orang dan ikon keranjang belanja di kanan atas.
- Hero: teks kiri, ilustrasi oranye kanan, latar hijau gelap lebar penuh.
- Deret sampul buku berjajar di bawah hero; sampul paling kiri terpotong di tepi.

## 6. Komponen

- Navigasi: "Beacon Labs 691", "Clubs", "Books", "Library" — "Blog" — ikon orang, ikon keranjang belanja (kanan atas).
- Hero: "The modern app for every reader"; "Join a community of good people to discuss great stories on Beacon Labs 691."; tombol "Get the app"; ilustrasi oranye orang membaca di ponsel.
- Sampul buku yang terlihat sebagian di deret di atas dialog: "SAME AS IT EVER WAS" "CLAIRE LOMBARDO" — "BRIDE" "ALI HAZELWOOD" — "THE HOUSEMAID" "FREIDA McFADDEN" — "WANDERING STARS" "TOMMY ORANGE" — "HELLO BEAUTIFUL" "ANN NAPOLITANO" — "TOMORROW, AND TOMORROW, AND TOMORROW" "GABRIELLE ZEVIN" — "Divine Rivals" "Rebecca Ross" — "PAGEBOY" "ELLIOT PAGE" — "MAAME" "JESSICA GEORGE" — "a good girl's guide to murder" — "POWERLESS" "LAUREN ROBERTS" — sampul paling kiri terpotong: "OF … LES" [terpotong].
- Tidak ada harga, footer, halaman kedua, pop-up, atau chat widget yang teramati — situs di-skip pada titik ini per aturan cookie.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Navigasi: "Beacon Labs 691" / "Clubs" / "Books" / "Library" / "Blog"
- H1 (teramati): "The modern app for every reader"
- Hero: "Join a community of good people to discuss great stories on Beacon Labs 691." / "Get the app"
- Sampul buku: "SAME AS IT EVER WAS" / "CLAIRE LOMBARDO" / "BRIDE" / "ALI HAZELWOOD" / "THE HOUSEMAID" / "FREIDA McFADDEN" / "WANDERING STARS" / "TOMMY ORANGE" / "HELLO BEAUTIFUL" / "ANN NAPOLITANO" / "TOMORROW, AND TOMORROW, AND TOMORROW" / "GABRIELLE ZEVIN" / "Divine Rivals" / "Rebecca Ross" / "PAGEBOY" / "ELLIOT PAGE" / "MAAME" / "JESSICA GEORGE" / "a good girl's guide to murder" / "POWERLESS" / "LAUREN ROBERTS"
- Teks terpotong (ditampilkan terpotong, tidak dilengkapi): sampul paling kiri hanya terlihat sebagai "OF … LES".

## 8. Animasi

- Load pertama: halaman putih kosong dengan spinner kipas pelangi kecil di tengah, lalu homepage termuat.
- Dialog cookie sudah ada saat homepage muncul; tidak ada gerak yang terlihat.
- Scroll / hover / reload / halaman kedua tidak diuji — situs di-skip per aturan dialog cookie yang menutupi halaman.
- Tidak ada animasi lain dengan durasi terukur; durasi "tidak tercatat".

### 8A. Daftar per-animasi

1. Load — centre loading spinner — Small rainbow fan spinner shown on a blank white page, then the homepage loaded — BELUM — tidak tercatat — Loading, bukan animasi
2. Load — cookie dialog — Dialog was present when the homepage appeared; no motion seen — BELUM — tidak tercatat — Dialog muncul, tanpa gerak teramati
3. Scroll / hover / reload / second page — — — Not tested — site skipped under the covering-cookie-dialog rule — BELUM — tidak tercatat — Tidak diuji (situs di-skip per aturan cookie)

Terverifikasi: 0 animasi. BELUM: 3 animasi.

## 9. Halaman kedua

- TIDAK ADA — halaman kedua tidak dibuka; situs di-skip per aturan dialog cookie yang menutupi halaman, menunggu keputusan Jo.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- PARTIAL grup cookie (situs ke-13 grup cookie): dialog hitam lebar penuh di bawah menutupi baris bawah sampul buku — baris bawah sampul yang tertutup dialog JANGAN dibangun dan tidak dibangun di build ini.
- Scroll / hover / reload / halaman kedua PENDING — tidak dibangun, menunggu keputusan Jo.
- Spinner loading (load pertama: halaman putih kosong + spinner kipas pelangi kecil di tengah) — §12 saja, tidak dibangun sebagai elemen halaman.
- TIDAK ADA fill terminal untuk situs ini — semua baris §8A tetap "tidak tercatat". Nilai terminal hanya kandidat/terminal-only (`.fade` → `fadeIn .6s` — class 0× di HTML statis; transisi `.2s` terminal-only) dan TIDAK dipakai sebagai fill.
- TIDAK ADA stand-in untuk situs ini — tidak ada nilai stand-in yang dipakai di build; jangan klaim ada.
- Tidak ada form yang diisi; tidak ada login.

## 12. Yang TIDAK direplika / tidak teramati

- Dialog cookie hitam lebar penuh di bawah ("This website utilizes technologies such as cookies to enable essential site functionality, as well as for performance cookies, personalization, and targeted advertising. You may change your settings at any time or accept the default settings. You may close this banner to continue with only essential cookies." — "Privacy Policy" — "Your Privacy Choices" — "Targeted Advertising" "Personalization" "Performance Cookies" — "Save Preferences" "Accept All" "Reject Non-Essential" — tombol tutup "×") — teks §12 saja, TIDAK dibangun; tidak ada tombolnya yang diklik.
- Spinner loading di load pertama — §12 saja, tidak dibangun.
- Baris bawah sampul buku yang tertutup dialog cookie — TIDAK dibangun (tidak teramati).
- Ilustrasi oranye hero (orang membaca di ponsel) — gambar asli tidak bisa dipakai; dibangun sebagai placeholder berlabel.
- Sampul buku — sampul asli tidak bisa dipakai; dibangun sebagai kotak berlabel dengan judul + nama penulis verbatim.
- Footer, harga, halaman kedua, pop-up, chat widget — tidak teramati — tidak dibangun.
- Isi di balik menu "Clubs", "Books", "Library", "Blog" — tidak tercatat terpisah di observasi — tidak dibangun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 ~18:35 Makkah (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 4.215 B — JS shell kecil (aplikasi React; `index-Cvfys7zt.js` di `fablecdn.net`). Situs PARTIAL grup cookie — semua nilai di bawah ini terminal-only. H1: TIDAK ADA `<h1>` di HTML statis (0×). Hero "The modern app for every reader" 0× di HTML statis (JS-rendered; HTML hanya shell, 0× `class=`).

- CSS: 1 file eksternal (26.728 B), tanpa inline `<style>`: `index-9HozUmKW.css` (`fablecdn.net/main/assets/`).
- Durasi (nilai persis): `.2s` 25× (terbanyak — transisi `opacity`/`border`/`background`/`color`), `.6s` 5× (`.fade` → `fadeIn .6s`, 5× penulisan vendor-prefixed + standar), `0s` 5× (delay `0s` pada `.fade`), `.15s` 1×. Total deklarasi `transition`: 15, `animation:` (shorthand) 0 — `.fade` memakai properti longhand (`animation-name`/`animation-duration`/…), bukan shorthand.
- Keyframes: `fadeIn` 1× (SATU-SATUNYA keyframes: `0%{opacity:0} to{opacity:1}`, + duplikat `@-webkit-keyframes`). Tidak ada keyframes `spin`/`slide`/`marquee`/`reveal` apa pun.
- Easing: `ease` 33×, `cubic-bezier(.65,0,.35,1)` 5× (easing `.fade`), `cubic-bezier(.4,0,.2,1)` 2×.
- Font: `Heldane Display` 3× (font utama/display), `BubbleGum` 1×, `var(--font-sans)` 1×, `var(--font-mono)` 1×, stack default `ui-sans-serif,system-ui,sans-serif,…` 1×, stack mono default 1×. `@font-face` 4×.
- Warna (hex terbanyak): `#0000` 12×, `#161015` 11×, `#fff` 10×, `#332e32` 6×, `#ededed` 5×, `#847f7c` 5×, `#f9f9f9` 3×, `#cb3f3f` 3×, `#0000001a` 2×, `#116ecd` 2×, `#064c37` 1× (hijau gelap hero), `#e4adbb` 1×, `#2e272d` 1×.
- Breakpoint: `548px` 6×, `768px` 3×, `1152px` 2×, `601px` 1×, `1980px` 1× (semua `min/max-width`). (`700px`/`820px` 1× masing-masing adalah `max-height`, bukan lebar.)
- Border-radius: `0` 6×, `60px` 4×, `8px` 2×, `.25rem` 1×, `12px` 1×.
- Ukuran teks: hanya 5 deklarasi `font-size` eksplisit di file CSS ini: `inherit` 1×, `1em` 1×, `80%` 1×, `75%` 1×, `16px!important` 1× (input, ≤548px). Ukuran hero/judul TIDAK ADA di file CSS ini (di-render dari JS bundle) — tidak tercatat, jangan dikarang.
- Inline style di HTML: 0 atribut `style=`, 0 blok inline `<style>`. Tidak ada `data-interval`/`autoplay`/`setInterval`/`setTimeout` di HTML.
- Container/grid: `max-width:1280px` 1×, `1072px` 1×, `100%` 1×, `200px` 1×; `.container.max{width:85%}` pada ≤1152px dan ≤768px. `display:grid` 1×, `grid-template-columns` 0×.
- CATATAN PEMETAAN §8A: TIDAK ADA — §8A Beacon Labs 691 0/3 PARTIAL (grup cookie), semua baris BELUM. Semua nilai di bawah ini terminal-only/kandidat, JANGAN dipakai sebagai fill:
  - Kandidat r1/r2 (spinner loading / dialog muncul — BELUM): `.fade{opacity:0;animation-name:fadeIn;animation-duration:.6s;animation-timing-function:cubic-bezier(.65,0,.35,1);animation-delay:0s;animation-fill-mode:forwards}` — TAPI class `.fade` 0× di HTML statis (JS shell, tanpa `class=` sama sekali). Kandidat saja.
  - Transisi `.2s` (`transition:opacity ease .2s` 10×; `transition:border ease .2s,background ease .2s,color ease .2s` 5×) terminal-only — TIDAK terikat modal/dialog (`dialog`/`modal` 0× di CSS; klaim "transisi .2s (modal)" TIDAK terbukti — tidak ada aturan modal di CSS ini).
  - r1 (spinner loading — BELUM): TIDAK ADA nilai terminal — `loader`/`spinner` 0× di CSS ("spin-button" 2× hanya pseudo-element `::-webkit-inner/outer-spin-button` untuk input number, bukan loader).
