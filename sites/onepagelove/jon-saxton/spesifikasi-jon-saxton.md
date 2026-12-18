# Spesifikasi — Bramble Labs 89 (batch 213, #1061)

Situs: https://bramblelabs89.example — portfolio developer (OnePageLove).
Sumber: laporan inspeksi visual batch 213 (`inspeksi-visual-batch213-2026-11-29.md`, bagian #1061).

## §1 Ringkasan
Portfolio personal Bramble Labs 89: latar hitam dengan kanvas starfield/partikel, mark "JS *" kiri atas, navigasi "ABOUT", "SELECTED WORK 10", "BLOG", "LET'S CONNECT". H1 "Bramble Labs 89". Sepuluh proyek Selected Work. Tanpa produk, harga, testimoni, email, alamat, atau telepon. /blog adalah halaman nyata; /pricing, /about, /contact dan /careers adalah halaman 404 situs itu sendiri.

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `blog.html` — halaman blog nyata: H1 "Blog", satu postingan unggulan "Hello, Source" (11 September 2026).
- `pricing.html`, `about.html`, `contact.html`, `careers.html` — halaman 404 yang sama: H1 "404: Not found" + "Path: /pricing" (dst per path).
- Judul tab: homepage "Bramble Labs 89 – Senior Webflow Developer"; /blog "Blog — Bramble Labs 89"; keempat halaman 404 "404: Not Found".

## §3 Homepage — top dan hero
- Latar hitam; kanvas starfield/partikel sebagai latar (panel kanvas, bukan gambar); mark "JS *" kiri atas; navigasi fixed "ABOUT", "SELECTED WORK 10", "BLOG", "LET'S CONNECT".
- Copy SEEN: "ORLANDO, FL · AVAILABLE FOR FREELANCE", "Senior Solutions Architect @ Webflow", "Freelance developer @ nights & weekends.", "01 / HELLO, WORLD" (vertikal, tepi kiri), "01 — A FEW MILLION PIXELS AND A DREAM" (kanan bawah).
- H1 "Bramble Labs 89" — SEEN, dua baris ("Jon" + "Bramble Labs 89" dengan bintang), class mentah: font-size clamp(90px,11.8vw,190px), line-height .79, letter-spacing -.08em, font-weight 500.
- Tidak ada gerakan yang terkonfirmasi dari screenshot diam; kanvas starfield tampak statis di tiap still.

## §4 Homepage — bawah hero dan footer
- "I build things on the web." tercatat listing-only — dibangun sebagai teks biasa + panel catatan, BUKAN H2.
- Ringkasan About: 20+ tahun mendesain dan membangun untuk web, termasuk waktu di Google dan kerja dengan merek-merek besar; kini bekerja di Webflow sambil freelance di malam dan akhir pekan.
- Sepuluh proyek Selected Work (H2 SEEN kecuali yang dicatat): "TED Conferences", "Global Leadership Network", "CaptivateIQ", "Stone 5x5 Workout Tracker", "The Oasis at Dreamforce", "State of ICM Report", "The Multiplier", "Harness" (listing-only — teks biasa + catatan), "Kalderos Annual Report", "Beefree SDK" (listing-only sebagai heading — teks biasa + catatan; hanya label "10 / 10 BEEFREE SDK" yang SEEN).
- Label "CLIENT", "TYPE", "DELIVERY", "ROLE" terlihat di tiap proyek; nilai detail tiap label tidak tercatat dalam observasi — tidak dibangun.
- Gambar pratinjau proyek terlihat di screenshot tetapi 0 HTML image ter-decode — gambar berupa latar CSS/background; dibangun sebagai panel berlabel, bukan gambar.
- Klien proyek "The Multiplier" TIDAK ditegaskan: dalam satu screenshot terlihat "CLIENT CaptivateIQ" di bawah heading tersebut, yang tidak cocok dengan urutan listing — tidak dibangun sebagai fakta.
- Footer/kontak: H2 "Let's Connect" SEEN; copy "Have a project in mind? Find me on LinkedIn or send a DM on Twitter."; tautan "LinkedIn" dan "/ @bramblelabs89"; "Built with Source by Webflow"; "© 2026 Bramble Labs 89"; "Back to the beginning". Tidak ada email, alamat, atau telepon.
- Tidak ada testimoni (SEEN maupun listing-only).

## §5 Sub-halaman
- /blog REAL: H1 "Blog" SEEN, H2 "Hello, Source" SEEN, "SEPTEMBER 11, 2026" dan "Read post" SEEN; satu postingan unggulan; isi postingan tidak dibaca.
- /pricing, /about, /contact, /careers: halaman 404 nyata, H1 "404: Not found" SEEN + "Path: /pricing" (dst per path); tanpa H2; latar hitam (desain situs, bukan kegagalan).

## §6 Media dan animasi — ringkasan
- Video: 0 di listing homepage; 0 SEEN; 0 di HTML mentah.
- Iframe: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Gambar: 0 `<img>` di HTML mentah; 0 HTML image ter-decode di screenshot (gambar pratinjau adalah latar CSS).
- Animasi: tidak ada gerakan yang terkonfirmasi di browser; reload mengembalikan posisi footer (bukan ke atas); Home kembali ke atas.

## §7 Warna dan tipografi (terukur dari terminal)
- Font: 'Inter', Arial, Helvetica, sans-serif; Georgia serif (teks tertentu).
- Token warna: --bg #05040a; --ink #f2efe9; --muted #b5b0ba; --accent #9dc4ff; --line rgba(242,239,233,.22).
- H1: clamp(90px,11.8vw,190px), line-height .79, letter-spacing -.08em, font-weight 500.
- Transisi di CSS: opacity 240ms ease-out (#canvas-holder); transform .25s (.cross, .project-link-icon); `prefers-reduced-motion: reduce` ada (transition:none!important).
- Breakpoint: max-width 760px (4×), max-width 1000px (1×).

## §8 Animasi — ringkasan
Fade-in kanvas 240ms ease-out; transisi transform .25s pada ikon; tanpa @bramblelabs89 di CSS; gerakan starfield tidak terkonfirmasi dari still; reload mengembalikan posisi footer tanpa durasi terukur.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Kanvas partikel fade-in (#canvas-holder opacity 240ms ease-out) | 0,24 detik | ease-out | Terverifikasi |
| 2 | Ikon tautan proyek (.project-link-icon transform .25s) | 0,25 detik | tidak dinyatakan | Terverifikasi |
| 3 | Tidak ada @bramblelabs89 di CSS | tidak ada @bramblelabs89 di CSS | tidak ada @bramblelabs89 di CSS | Terverifikasi |
| 4 | Kanvas partikel starfield (JS-driven, durasi tidak terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 5 | Pergantian seksi saat scroll (tanpa durasi terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 6 | Reload mengembalikan posisi footer (tanpa durasi terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 7 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |
| 8 | Hover tautan (warna → accent, tanpa aturan transition di CSS) | tanpa aturan transition di CSS | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 9 | Navigasi fixed (position:fixed, terverifikasi di CSS) | position:fixed (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 10 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |

§8A counts: V=7, B=3, X=0. Filled: 13/20.

## §9 Media
- Video: 0 di listing homepage; 0 SEEN; 0 di HTML mentah.
- Iframe: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Gambar: 0 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build).

## §10 Responsif
Breakpoint CSS: max-width 760px, max-width 1000px. H1 clamp(90px,11.8vw,190px) — mengecil mengikuti viewport.

## §11 Catatan teknis
- Terminal OK: homepage 46.414 byte; 1 file CSS (field.css 13.667 byte, 13.668 karakter); 1 blok inline `<style>` (210 karakter, tanpa keyframes/animasi).
- Raw: 0 `<video>`; 0 `<iframe>`; 0 `<img>`; 0 literal "USD". H1 mentah sama dengan listing ("Jon<br><span class=surname>Bramble Labs 89…").
- Keyframes mentah: tidak ada. `prefers-reduced-motion: reduce` ada (1 aturan).
- Kanvas partikel: 8 kemunculan "canvas" di HTML mentah; elemen `#canvas-holder` opacity 0 → 1 (240ms ease-out).

## §12 Perbedaan dan yang menunggu Moy
- H2 "I build things on the web.", "Harness", "Beefree SDK" listing-only — dibangun sebagai teks biasa + panel catatan, bukan heading.
- Nilai label CLIENT / TYPE / DELIVERY / ROLE tiap proyek tidak tercatat dalam observasi — tidak dibangun.
- Klien proyek "The Multiplier" tidak ditegaskan (inkonsistensi "CLIENT CaptivateIQ" dalam satu screenshot vs urutan listing) — tidak dibangun sebagai fakta.
- Gambar pratinjau proyek adalah latar CSS (0 HTML image ter-decode) — dibangun sebagai panel berlabel.
- Latar hitam hero dan halaman 404 adalah desain situs, bukan kegagalan muat.
