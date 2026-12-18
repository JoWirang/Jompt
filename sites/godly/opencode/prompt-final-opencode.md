# PROMPT FINAL — Northbound House

Buat replika 1:1 situs Northbound House (https://northboundhouse.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Kolom navigasi kiri fixed/sticky | Scroll | Kolom navigasi kiri tetap terlihat di setiap posisi scroll | sidebar kiri position:sticky, height 100dvh (terverifikasi di CSS) | Terverifikasi |
| 2 | Statistik angka menganimasi saat render | Load | Di satu frame angka besar tampak tumpang tindih/garbled dan "36M" terlihat di mana nilai settled adalah "22M" | angka statistik memakai slot-stat reel (data-spinning, digerakkan JS); durasi spin tidak ada di CSS | Terverifikasi |
| 3 | Varian copy hero | Load | Dua varian kalimat kedua hero tidak dapat direkonsiliasi (screenshot setelah reload vs ekstraksi teks first load) | Tidak ditiming | BELUM terverifikasi |
| 4 | Perubahan tema gelap ke terang | Load | Homepage gelap saat first load dan terang setelah reload; penyebabnya tidak terverifikasi | tema mengikuti prefers-color-scheme (token gelap di CSS); override data-theme=light/dark; tidak ada durasi transisi tema di CSS | BELUM terverifikasi |
| 5 | Jumlah model "Included models" (32 vs 31) | Load | Jumlah model tampil "32 models" di first load dan "31 models" / "VIEW ALL 31 MODELS" di tampilan teks berikutnya | Tidak ditiming | BELUM terverifikasi |
| 6 | Angka GitHub stars (220,000 / 229K / 229,286) | Load | Angka bintang tampil berbeda di halaman yang sama dan tidak direkonsiliasi | angka stars tampil "229K" (rounded) dengan sr-only "229,286"; bukan animasi | BELUM terverifikasi |
| 7 | Tabel "Included models" lengkap | Scroll | Hanya 13 baris model pertama yang terbaca di teks; tabel lengkap tidak terverifikasi karena halaman tidak di-scroll di tab itu | Tidak ditiming | BELUM terverifikasi |
| 8 | Harga Teams (toggle INDIVIDUALS/TEAMS) | Klik | Toggle tidak diklik — harga Teams tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Loader / spinner | Load | Tidak ada loader, spinner, atau progress indicator yang terlihat | 0 "loader" di HTML mentah dan CSS | TIDAK ada |
| 10 | Cookie dialog / banner | Load | Tidak ada cookie dialog, pop-up, atau consent banner yang terlihat | 0 "cookie" di HTML mentah dan CSS | TIDAK ada |
| 11 | Announcement bar | Load | Tidak ada announcement bar di atas navigasi | tidak ada elemen announcement bar di HTML mentah | TIDAK ada |
| 12 | Video hero | Load | Tidak ada video yang terlihat di hero; hero berupa empat panel produk statis | 8 <video> di HTML mentah (4 demo card-hover + 4 still card-loops), muted+loop+playsInline, tanpa autoplay | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 2 gerakan. Belum teramati: 6 gerakan. Tidak ada: 4 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northboundhouse.example — dicek terminal 27 Nov 2026, homepage 156.978 byte, CSS 2 file, total 183.427 karakter (`shell-CESch_8y.css` 133.878 + `home-B2nwsUqQ.css` 49.549) + 5 blok `<style>` inline (3.119 karakter).
- Font: Inter (woff2 `inter-latin-BsVPJDxa.woff2`), OpenTUI Mono (`opentui-mono-regular-latin-BQZPBadR.woff2`), OC Arabic / OC Thai.
- Warna token: `--bg: var(--grey-1)`, `--text: var(--grey-9)`, `--text-strong: var(--grey-11)`; mode gelap `--color-bg: #0c0c0e`; teks terbalik `light-dark(#fff,#0c0c0c)`; radius sm .1875rem / md .3125rem / lg .5rem.
- Prompt box / elemen utama: sidebar kiri `[data-component=sidebar]` (`position:sticky`, `height:100dvh`); navigasi `[data-component=nav]` (link `transition:color .15s`, hide `opacity .2s ease, translate .24s var(--ease-out)`).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Page-in | 0,22 detik | var(--ease-out) both | `page-in` |
  | Section-in | 0,2 detik | var(--ease-out) | `section-in` |
  | Menu-in | 0,16 detik | var(--ease-out) | `menu-in` |
  | FAQ buka / tutup | 0,22 detik / 0,18 detik | var(--ease-out) | `faq-open` / `faq-close` |
  | Settings-in | 0,14 detik | var(--ease-out) | `settings-in` |
  | Asset card-in / fade-in | 0,55 detik / 0,18 detik | var(--spring) / ease-out both | `asset-card-in` / `asset-fade-in` |
  | Search target | 1,6 detik | var(--ease-out) | `search-target` |
  | Media-in | 0,3 detik | (tanpa easing tertulis) | `media-in` |
  | Console shimmer | 7 detik (delay 1,1 detik) | linear infinite paused | `console-shimmer` |
  | Button busy | 1,1 detik | var(--ease-out) infinite | `button-busy` |
  | Wordmark (footer) per huruf | 700ms | cubic-bezier(.65,0,.35,1) | inline `--wm-letter:700ms`, `--wm-curve` |
  | Logo dither masuk / keluar | 280ms / 168ms | (data-animation="dither") | inline `--logo-duration:280ms`, `--logo-out:168ms` |
  | Card image fade | 0,14 detik | cubic-bezier(.23,1,.32,1) both | `--card-image-fade` |
- Layout & mobile: H1 hero `font-size: min(48px, var(--hero-title))`, line-height 1.05, letter-spacing -.03em; container `--page-max: 1728px`; breakpoint `width<=40rem` / `<=60rem` / `>=60.0625rem` / `>=78.0625rem`; `prefers-reduced-motion:reduce` 19 aturan.
- Yang BELUM TERAMATI: varian copy hero kedua (tidak dapat direkonsiliasi dari observasi); jumlah model "Included models" 32 vs 31 (tidak diverifikasi terminal); tabel "Included models" lengkap (hanya 13 baris terbaca); harga Teams (toggle tidak diklik).
- Temuan penting (dicatat, tidak diubah sepihak): tema mengikuti `prefers-color-scheme` (token gelap di `@northboundhouse (prefers-color-scheme:dark)`), dengan override `data-theme=light/dark` — perubahan tema gelap→terang setelah reload konsisten dengan tema sistem, tanpa durasi transisi tema di CSS; angka statistik memakai `slot-stat` reel (`data-spinning`, digerakkan JS — durasi spin tidak ada di CSS), yang menjelaskan frame "36M" yang tampak garbled saat render; angka stars tampil "229K" (rounded) dengan sr-only "229,286"; 8 `<video>` di HTML mentah (4 demo card-hover + 4 still card-loops), muted+loop+playsInline, TANPA autoplay, `preload="none"` — diputar via JS/hover; 0 "cookie", 0 "loader", tidak ada elemen announcement bar di HTML mentah.
