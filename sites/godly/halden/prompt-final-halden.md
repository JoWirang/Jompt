# PROMPT FINAL — EchoShift Craft

Buat replika 1:1 situs EchoShift Craft (https://echoshiftcraft.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header sticky saat scroll | Scroll | Header tetap terlihat di atas di setiap screenshot scroll | header .site-header position:relative di CSS (bukan sticky/fixed) | Terverifikasi |
| 2 | Gambar termuat (decoded) di tiap screenshot | Load | Gambar di tampilan dilaporkan decoded di setiap screenshot (mis. 5 di atas, 3–6 di section tengah) | gambar <img> biasa; tidak ada durasi load di CSS | Terverifikasi |
| 3 | Form email "Save my spot" berfungsi | Klik | Form email tidak diisi atau disubmit — apakah "Save my spot" bekerja tidak diketahui | submit form digerakkan JS; tidak ada durasi/animasi submit di CSS (tombol .btn transition transform 0.2 detik ease) | BELUM terverifikasi |
| 4 | Perilaku companion "Star" | Klik | Perilaku companion "Star" di Apple Watch tidak dapat diverifikasi dari screenshot diam | Star: stBlink 5 detik, stBreathe 4 detik, stFloat 4 detik, stHappy/stHop/stOpen/stSpark 8 detik, stWave 0.7 detik | BELUM terverifikasi |
| 5 | Interaksi timeline | Scroll | Interaksi timeline ("1 swipe") tidak dapat diverifikasi dari screenshot diam | timeline reveal scroll-driven (animation-timeline:view(), fadeUp linear, range entry 0–40%) | BELUM terverifikasi |
| 6 | Animasi scroll-triggered | Scroll | Tidak ada animasi yang jelas terlihat antar screenshot diam; durasi tidak terukur | reveal section scroll-driven (animation-timeline:view(), fadeUp linear, tanpa durasi waktu) | BELUM terverifikasi |
| 7 | Tujuan tautan header | Klik | Tautan header ("How it works", "Apple Watch", "Families", "Privacy", "Support") tidak diklik — tujuannya tidak diketahui | Tidak ditiming | BELUM terverifikasi |
| 8 | Loader / spinner | Load | Tidak ada loader, spinner, atau pesan loading yang terlihat | 0 "loader" di HTML mentah dan CSS | TIDAK ada |
| 9 | Cookie dialog / banner | Load | Tidak ada cookie banner, pop-up, atau dialog yang terlihat | 0 "cookie" di HTML mentah dan CSS | TIDAK ada |
| 10 | Announcement bar | Load | Tidak ada announcement bar di atas header | tidak ada elemen announcement bar di HTML mentah | TIDAK ada |
| 11 | Video hero | Load | Tidak ada video yang terlihat di hero; hero berupa gambar diam komposit perangkat | 0 <video> di HTML mentah | TIDAK ada |
| 12 | Pop-up / dialog | Load | Tidak ada pop-up atau dialog yang muncul di halaman mana pun | tidak ada elemen dialog/pop-up di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 2 gerakan. Belum teramati: 5 gerakan. Tidak ada: 5 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://echoshiftcraft.example — dicek terminal 27 Nov 2026, homepage 37.457 byte, CSS 1 file (`index-CNW-bzKt.css`), total 50.874 karakter; 0 blok `<style>` inline.
- Font: Manrope Variable (200–800; woff2 `manrope-latin-wght-normal-DHIcAJRg.woff2` dll.) + Newsreader Variable (serif).
- Warna token: `--surface: #ffffff`, `--ink: #0b1640`, `--ink-soft: #3d4766`, `--ink-faint: #5d6684`; varian gelap surface `#111936`, ink `#eef1f8`; koral `#ff6f61` (tombol).
- Prompt box / elemen utama: form email hero + tombol `.btn` (`transition: transform .2s ease`); header `.site-header` (`position:relative`, BUKAN sticky/fixed — lihat temuan).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Hero fade-up (`.fu`) | 0,9 detik | cubic-bezier(.2,.7,.2,1) both | `fadeUp`, delay `.d1` 0,08 detik / `.d2` 0,2 detik / `.d3` 0,34 detik |
  | Fade-in | 1,2 detik (delay 1,6 detik) | ease both | `fadeIn` |
  | Draw line (garis timeline/grafik) | 2,4 detik (delay 0,4 detik) | cubic-bezier(.4,0,.2,1) forwards | `drawLine` |
  | Grow | 1,2 detik (delay 0,3 detik) | cubic-bezier(.2,.8,.2,1) both | `grow` |
  | Pop-in | 0,8 detik (delay 0,9 detik) | cubic-bezier(.2,.8,.2,1) both | `popIn` |
  | Reveal section (`.rv`) | tanpa durasi waktu (scroll-driven) | linear both | `animation-timeline:view()`, `animation-range:entry 0% entry 40%` |
  | Float Y | 6–7,5 detik | ease-in-out infinite | `floatY` |
  | Glow pulse | 8 detik | ease-in-out infinite | `glowPulse` |
  | Flow dash | 3 detik | linear infinite | `flowDash` |
  | Ping | 2 detik | ease-out infinite | `ping` |
  | Star: blink / breathe / float | 5 detik / 4 detik / 4 detik | infinite / ease-in-out infinite | `stBlink` / `stBreathe` / `stFloat` |
  | Star: happy / hop / open / spark | 8 detik | infinite / ease-out infinite | `stHappy` / `stHop` / `stOpen` / `stSpark` |
  | Star: wave | 0,7 detik | cubic-bezier(.34,1.56,.64,1) 2× | `stWave` |
  | Wave drift | 9 detik | ease-in-out infinite | `waveDrift` |
  | Twinkle | 4 detik | ease-in-out infinite | `twinkle` |
  | Hero note | 0,6 detik (delay 0,5 detik) | ease | `.js .hero-note` transition opacity/transform |
  | Tombol / kartu hover (`.btn`, `.lift`) | 0,2 detik / 0,35 detik | ease / cubic-bezier(.2,.8,.2,1) | transition transform/box-shadow |
- Layout & mobile: H1 `.h16c3c7` `clamp(40px, 6vw, 76px)`, line-height .98, weight 800, letter-spacing -.045em; container max-width 1080px (konten 760–1000px); breakpoint max-width 760/60rem/52rem/40rem/30rem; `prefers-reduced-motion` 10 aturan.
- Yang BELUM TERAMATI: perilaku companion "Star" di Apple Watch (tidak dapat diverifikasi dari CSS); interaksi timeline "1 swipe" (selain reveal scroll-driven di atas); tujuan tautan header (tidak diklik); submit form "Save my spot" (digerakkan JS, tidak ada durasi/animasi submit di CSS).
- Temuan penting (dicatat, tidak diubah sepihak): header `.site-header` adalah `position:relative` di CSS — BUKAN sticky/fixed — padahal observasi melihat header tetap terlihat saat scroll; perlu verifikasi ulang Moy. 0 `<video>`, 0 "cookie", 0 "loader", 0 `<dialog>`/modal, 0 "announcement" di HTML mentah dan CSS. Kelas reveal `.rv` dipakai 35× di HTML mentah.
