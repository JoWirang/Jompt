# Prompt Replika 1:1 — Solstice Works (solsticeworks.example)

Buat replika 1:1 halaman homepage Solstice Works (https://solsticeworks.example) sebagai satu file HTML mandiri, mengikuti spesifikasi di bawah ini dengan tepat. Salin semua teks VERBATIM persis seperti tertulis, termasuk tanda baca, kapitalisasi, dan kontradiksi internal. Jangan menambah, mengubah, atau "memperbaiki" teks apa pun.

## 1. Identitas

- Situs: Solstice Works — agensi pemasaran properti global untuk investasi real estat di Cyprus, Montenegro, dan Georgia.
- Judul tab: "Solstice Works | Exceptional Real Estate Investments in Cyprus, Montenegro & Georgia".
- Visi: "Elevating real estate — Elevating life."

## 2. Struktur homepage (atas ke bawah, urutan wajib)

### Preloader
Latar biru laut gelap dengan imej kolam infiniti di tengah (blok warna biru langit dengan aksen hijau kecil di tengah, tanpa gambar) dan angka persentase berguling di bawahnya ("27", lalu "26" / "25" saat reload). Tidak ada teks "Loading".

### Header
Logo "RELEVATE" (huruf besar dengan anak panah pada R). Navigasi: "About", "Contact", "Our Selection" (dengan ikon grid), butang menu hamburger.

### Hero
- "Elevating Life" — sangat besar, putih, sengaja melebihi lebar layar sehingga terpotong di tepi kiri/kanan.
- "(Scroll)"
- "Exceptional real estate investments in Cyprus, Montenegro and Georgia"
- Tombol: "Explore Selection", "Learn More".
- Imej hero: wanita berkaca mata hitam di balkoni batu melihat laut/pantai Montenegro (blok foto berwarna biru langit dan krem/pasir, tanpa gambar).

### Our Selection
- "Our Selection"
- "Discover exceptional homes in some of the Mediterranean's most sought-after locations."
- "Find Your Place"
- Tiga kartu kategori (gambar di dalam kartu membesar saat hover):
  - "By The Sea" / "Coastal, Marina & Seafront property"
  - "On The Green" / "Golf, Nature & Countryside property"
  - "In The City" / "Urban, Cultural & Lifestyle property"

### Bagian About
- "Elevating Real Estate"
- "Elevating Life"
- "We partner with the region's most trusted developers to bring you homes that combine beauty, comfort and long-term value."
- "(About Us)"
- "About Solstice Works"
- "Solstice Works is a global real estate marketing agency, partnering with top-tier developers who share an innovative approach, commitment to excellence, and the vision of ‘Elevating real estate — Elevating life.’"

### What Sets Us Apart
- "What Sets Us Apart"
- "(01) Strategic Location" / "Highly sought-after locations where limited supply and sustained demand create long-term appreciation and above-average returns."
- "(02) Added Value" / "A distinctive concept, world-class amenities, and premium services that enhance the living experience and drive stronger demand, occupancy, and long-term value."
- "(03) Masterplan Development" / "‘The next best thing’ — a fully planned communities that integrate residential living, lifestyle amenities, and infrastructure and has the biggest potential for accelerating growth and demand."
- "(04) Exceptional Management" / "Professional property management that ensures the highest standards of maintenance, supporting exceptional guest experiences and consistently high ratings on leading travel platforms."

### Proses
- "(The process)"
- "We connect investors with trusted developers, provide them with early access to exceptional opportunities, and guide them through every step of the purchasing process to secure the right deal with confidence."
- "Building wealth through better living."
- "Elevate your life"
- "Next category: By The Sea"

### Marquee
Teks berulang "Elevating Life" dan nama kategori bergerak saat scroll.

## 3. Halaman kedua — About (view kedua dalam file yang sama)

- Judul tab: "About | Solstice Works". URL: https://solsticeworks.example
- Navigasi: "About", "Contact", "RELEVATE", "Our Selection".
- "(Scroll)"
- "(About Us)"
- "About Solstice Works"
- "About Us" (tajuk gergasi putih di atas foto balkoni).
- "Solstice Works is a global real estate marketing agency, partnering with top-tier developers who share an innovative approach, commitment to excellence, and the vision of ‘Elevating real estate — Elevating life.’"
- "Play video" (tombol presentasional; perilaku video tidak diuji).
- "‘We find the world's most distinctive projects for investment and wellbeing.’"
- "(Philosophy)"
- "Our portfolio is selected by prime locations, exceptional living experiences, world-class amenities, strong year-round demand, and long-term capital appreciation potential."
- "(01) Strategic Location", "(02) Added Value", "(03) Masterplan Development", "(04) Exceptional Management" (teks sama seperti homepage).
- "(The process)"
- "We connect investors with trusted developers, provide them with early access to exceptional opportunities, and guide them through every step of the purchasing process to secure the right deal with confidence."
- "Building wealth through better living."
- "Elevate your life"
- "Next category: By The Sea"
- "By The Sea" / "Coastal, Marina & Seafront property".
- Footer HANYA dari teks halaman (penempatan tidak terverifikasi di layar) — JANGAN tampilkan footer di build.

## 4. Warna dan tipografi

- Preloader biru laut gelap; foto biru langit cerah dan biru laut; teks hero putih terang; batu balkoni krem/pasir; hijau zaitun pada pokok.
- Tajuk sans-serif sangat besar, tebal, huruf besar/kecil campuran, sangat lebar ("Elevating Life", "About Us"); teks badan sans-serif ringan; label kecil huruf besar dengan jarak lebar.
- JANGAN gunakan kode warna hex (tulis warna dengan nama warna saja) dan JANGAN gunakan nama font (hanya generic: sans-serif, serif, monospace). Semua teks kapital ditulis literal huruf besar di HTML (tanpa properti CSS yang mengubah kapitalisasi).

## 5. Loading

Preloader: latar biru gelap, imej kolam di tengah, angka persentase berguling di bawah ("27" → "26" → "25"). Setelah load, hero muncul dan imej hero membesar/mengisi layar.

## 6. Interaksi

- Stacked cards: tiap bagian menjadi kartu yang mengecil dan naik ke atas saat bagian berikutnya masuk; hero mengecil menjadi kartu putih kecil di bawah; teks dan imej di dalam kartu bergerak perlahan (parallax).
- Gambar kartu kategori membesar saat hover.
- Klik "About" di nav saat scroll bertindih tertutup kartu yang sedang aktif — catat sebagai perilaku; navigasi ke halaman About lewat view kedua.
- Hover tombol "Explore Selection" tidak menunjukkan perubahan.

## 7. Kontradiksi internal — pertahankan apa adanya

- Tab menyebut "Cyprus, Montenegro & Georgia", tetapi konten hanya menonjolkan Cyprus/Montenegro dan kategori "By The Sea / On The Green / In The City" — Georgia tidak muncul dalam teks bagian yang diperhatikan.
- "‘The next best thing’ — a fully planned communities…" (tatabahasa bercampur, a + communities jamak).
- Hero "Exceptional real estate investments in Cyprus, Montenegro and Georgia" vs About "global".
- Footer "© 2026 Solstice Works".

## 8. Animasi

Semua durasi "tidak tercatat" kecuali hover kartu kategori (baris 5): 0.8s cubic-bezier(.18,.13,0,.99) dari CSS situs (inspeksi terminal 27 Nov 2026). Implementasikan gerakan sesuai tabel di bawah ini.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Angka preloader berguling/berputar di bawah imej tengah ("27" → "26" → "25") | Load — preloader | Terverifikasi | tidak tercatat |
| 2 | Imej hero membesar/mengisi layar saat load; teks "Elevating Life" muncul besar dan terpotong di tepi kiri/kanan | Load — hero | Terverifikasi | tidak tercatat |
| 3 | Stacked cards: tiap bagian mengecil dan naik ke atas saat bagian berikutnya masuk; hero mengecil menjadi kartu putih kecil di bawah; teks dan imej di dalam kartu bergerak perlahan (parallax) | Scroll — seluruh homepage | Terverifikasi | tidak tercatat |
| 4 | Marquee/teks berulang "Elevating Life" dan nama kategori bergerak saat scroll | Scroll — marquee | Terverifikasi | tidak tercatat |
| 5 | Gambar kartu kategori ("By The Sea", "On The Green", "In The City") membesar saat hover | Hover — kartu kategori | Terverifikasi | 0.8s cubic-bezier(.18,.13,0,.99) (filter + scale 1.045 saat hover, dari CSS) |
| 6 | Klik "About" di nav saat scroll bertindih — tertutup kartu yang sedang aktif, navigasi hanya lewat URL /about | Klik — header | BELUM TERAMATI | tidak tercatat |
| 7 | Hover tombol "Explore Selection" — tidak ada perubahan teramati | Hover — hero | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 5 gerakan. Belum teramati: 2 gerakan/elemen.

## 9. Batasan

- Satu file HTML mandiri, inline CSS/JS, tanpa aset eksternal, tanpa gambar.
- Responsive tidak diverifikasi (hanya desktop 1919×998 yang diobservasi).
- Jangan isi form, jangan buat halaman login, jangan tambah konten di luar spesifikasi.


## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Solstice Works

- Sumber: https://solsticeworks.example — dicek terminal 27 Nov 2026, homepage 29.373 byte, CSS 1 file, total 181.236 karakter.
- CSS: `style.min.css?v=1795341798916` (181.236 byte); 0 gagal. Inline `<style>`: 1.454 karakter.
- Font: `var(--sans-font)` (48×), `var(--display-font)` (13×); @font-face: Google Sans, Monument Extended, Roslindale Display. File woff2: `fonts/extended.woff2`, `fonts/sans-latin.woff2`, `fonts/serif.woff2`.
- Warna token: hex tersering #fff (10×), #000 (4×), #FFFFFF (3×), #1F2B5E (2×, biru gelap), #626C95 (2×), #222A4C, #5D668D, #36614D. Token warna bernama: tidak ada.
- Elemen utama / inline style: inline `style="...transition..."`: tidak ada.
- Variabel durasi/easing (terukur dari CSS):
  - `--standard-easing: cubic-bezier(.7, .6, 0, 1)`; `--overlay-duration: .8s`; `--selection-hover-duration: .8s`; `--selection-hover-easing: cubic-bezier(.18, .13, 0, .99)`; `--cursor-scale-duration: .5s`; `--cursor-scale-out-duration: .75s`; `--cursor-ease: cubic-bezier(.15, .32, .2, .99)`; `--cursor-fade-duration: .5s`; `--cursor-loader-fade-duration: .5s`.
- Durasi & easing:
  - Keyframes: `cursor-play-label-enter-from-bottom`, `cursor-play-label-exit-up` (durasi via `--cursor-scale-duration` = .5s).
  - TERUKUR UNTUK §8A BARIS 5: `.selection-card { transition: filter var(--selection-hover-duration) var(--selection-hover-easing) }` dan `.selection-card:hover .selection-card__cover img { transform: scale(1.045); filter: brightness(1.14) saturate(1.12) }` — kartu kategori ("By The Sea" / "On The Green" / "In The City") membesar saat hover = **0.8s cubic-bezier(.18, .13, 0, .99)**. (Juga `.category-next:hover .category-next__image-wrap { transform: scale(1.1) }`.)
  - Transitions lain: `transform .65s var(--standard-easing)` (6×, `.link-underline`); `opacity var(--overlay-duration) var(--standard-easing)` / `right var(--overlay-duration) var(--standard-easing)` (`.side-overlay`, `.thank-you-modal` — overlay/modal, BUKAN kartu stack baris §8A 3); `background-position .75s var(--standard-easing)`; `opacity .2s ease`.
  - Easing: `ease` 27×, `linear` 10×; cubic-bezier lain: `(.7, .6, 0, 1)` 2×, `(.18, .13, 0, .99)`, `(.16,1,.3,1)`, `(.15, .32, .2, .99)`.
- Layout & mobile: H1 tanpa class ("Invest in Exceptional Real Estate Properties in Cyprus, Montenegro, and Georgia."); pola `max-w-...`/grid: tidak ada. Breakpoint: 650px (16×), 1024px (6×), 651px (5×), 1025px (1×). Font-size: 18px (1×), 80% — kebanyakan ukuran via variabel/clamp, tidak terurai. Radius: 50% (6×), 5px, 999px.
- Yang BELUM TERAMATI: durasi baris §8A 1 (digit preloader berguling — JS), 2 (hero membesar — JS), 3 (stacked cards — JS; `.8s` overlay-duration milik side-overlay/modal, bukan kartu stack), 4 (marquee — JS), 6, 7. HANYA baris 5 yang terisi dari inspeksi ini: 0.8s cubic-bezier(.18,.13,0,.99).
