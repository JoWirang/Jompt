# PROMPT FINAL — Halftone Studio Craft

Buat replika 1:1 situs Halftone Studio Craft (https://halftonestudiocraft.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Highlight pill navigasi bawah berpindah Work → Services → About → Contact saat scroll | Scroll | Titik/highlight di pill navigasi bawah berpindah dari "Work" ke "Services", lalu "About", lalu "Contact" seiring scroll | dot highlight nav pill: before:transition duration-200 ease linear(...) (200ms); pill fixed bottom-7 | Terverifikasi |
| 2 | Section Services pinned: kartu berganti Discover → Envision → Build → Elevate + gradien latar berubah | Scroll | Area kiri yang sama tetap terlihat sementara kartu berubah dari "Discover" ke "Envision" ke "Build" ke "Elevate", dan gradien latar berubah warna (biru, lalu ungu, lalu oranye, lalu hijau di screenshot) | section Services pinned via lg:sticky top-0 (scroll-driven, tanpa durasi waktu di CSS) | Terverifikasi |
| 3 | Gambar Work dan Collaboration blur lalu lebih tajam | Scroll / Load | Beberapa gambar tampak blur/rendah resolusi di satu screenshot dan lebih tajam di screenshot lain; browser berulang kali melaporkan gambar masih loading saat diambil sampelnya | tidak ada aturan blur/fade-in gambar di CSS (satu-satunya blur-xl adalah backdrop-blur nav pill) | Terverifikasi |
| 4 | Dialog kartu proyek Work (Red Bull, Volvo, ZEOS, dst.) | Klik | Kartu proyek adalah tombol yang membuka dialog — TIDAK diklik, isi dialog tidak terverifikasi | tidak ada elemen <dialog> di HTML mentah (kartu proyek adalah button; dialog di-render JS) | BELUM terverifikasi |
| 5 | Carousel Offices grup 4–9 | Scroll | Carousel berlabel grup "1 of 9" sampai "9 of 9", tetapi hanya tiga grup pertama yang muncul di page-text; grup 4–9 tidak terverifikasi | tidak ada autoplay/interval carousel di HTML mentah (hanya preloader spin 1 detik di CSS: splide-loading, swiper-preloader-spin) | BELUM terverifikasi |
| 6 | Isi hero hitam: video, gambar diam, atau hanya latar hitam | Load | Hero tetap hitam di setiap screenshot; tidak ada kontrol play atau label video yang terlihat | hero ADALAH video: 2 video gradien (mobile+desktop) autoplay+loop+muted+playsInline terverifikasi; overlay grain 8 detik steps(10) infinite | BELUM terverifikasi |
| 7 | Cookie dialog | Load | Tidak ada cookie banner, pop-up, loader spinner, atau announcement yang muncul di sesi ini | tidak ada elemen cookie banner di HTML mentah (hanya locale cookie NEXT_LOCALE di data JS) | TIDAK ada |
| 8 | Loader / spinner | Load | Tidak ada loader spinner yang terlihat | tidak ada elemen loader/spinner di HTML mentah (hanya preloader spin 1 detik di CSS untuk Splide/Swiper) | TIDAK ada |
| 9 | Pop-up | Load / Scroll | Tidak ada pop-up yang terlihat | tidak ada elemen dialog/modal/pop-up di HTML mentah | TIDAK ada |
| 10 | Announcement bar | Load | Tidak ada announcement bar yang terlihat | tidak ada announcement bar di HTML mentah | TIDAK ada |
| 11 | Section / daftar harga | Load | Tidak ada section harga, daftar harga, atau mata uang di homepage | tidak ada section harga di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 3 gerakan. Tidak ada: 5 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://halftonestudiocraft.example (redirect dari https://halftonestudiocraft.example) — dicek terminal 27 Nov 2026, homepage 687.040 byte, CSS 3 file, total 62.994 karakter (34s_pcptfq1ri.css 56.382; 3rknkg8tkom9m.css 4.819; 1tekvruoqoitw.css 1.793).
- Font: ftSystemBlank (ft_system_blank regular/medium/semibold .woff2), ftSystemMono (.woff2).
- Warna token: #141a22, #0b0d10, #f8f8f8, #f2f2f2, biru #007aff.
- Elemen utama: tidak ada header konvensional — nav pill `<nav class="fixed bottom-7 left-1/2 ... rounded-full bg-gray-200/70 backdrop-blur-xl">` (fixed, bawah tengah). H1 `text-2xl lg:text-3xl max-w-[52.25rem]` = 24px HP / 30px desktop; span H1 `transition-colors duration-500`.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Default transition | 150ms | (default) | `--default-transition-duration:.15s`; duration classes 300/500/1000 |
  | Dot highlight nav pill | 200ms | linear (custom) | nav link `before:transition before:duration-200 before:ease-[linear(0,0.468 6.8%,0.822 14.1%,1.064 21.9%,1.146 26.1%,1.205 30.6%,1.231 33.9%,1.246 37.4%,1.25 41.1%,1.243 45.1%,1.208 52.6%,1.087 70.3%,1.039 79.1%,1.008 88.9%,1)]` |
  | Grain overlay hero | 8 detik | steps(10) infinite | `--animate-grain:grain 8s steps(10) infinite` (8 pemakaian di HTML mentah; `after:animate-grain ... transition-opacity duration-1000`) |
  | Video hero | autoplay | — | 4 `<video>` di HTML mentah = 2 video gradien (mobile `gradient--mobile.mp4` + desktop `gradient--desktop.mp4`), `autoPlay loop muted playsInline` |
  | Preloader carousel | 1 detik | linear infinite | `animation:1s linear infinite splide-loading`, `animation:1s linear infinite swiper-preloader-spin` |
  | Section Services pinned | scroll-driven, tanpa durasi waktu | — | kartu `lg:sticky lg:top-0` di HTML mentah; ganti kartu digerakkan scroll (JS) |
- Layout & mobile: container max-w-418 (104,5rem); grid 1 kolom HP / md:3 / lg:12 kolom; breakpoint 40rem (640px), 48rem (768px), 64rem (1024px), 80rem (1280px), 96rem (1536px); radius 50% / 2147483647px (pill).
- Yang BELUM TERAMATI: durasi ganti kartu Services (scroll-driven, tanpa durasi di CSS); interval carousel Offices grup 4–9 (tidak ada autoplay/interval di HTML mentah — Splide/Swiper hanya preloader spin 1 detik di CSS); cookie banner (tidak ada elemen cookie banner di HTML mentah — hanya locale cookie NEXT_LOCALE di data JS); loader (tidak ada elemen loader/spinner di HTML mentah).
- Temuan penting (dicatat, tidak diubah sepihak): hero hitam ternyata ADALAH video — 2 video gradien autoplay terverifikasi di HTML mentah (menjawab pertanyaan observasi "video, gambar diam, atau hanya latar hitam"); status §8A baris 6 TIDAK diubah, menunggu verifikasi Moy. Satu-satunya `blur-xl` di HTML mentah adalah backdrop-blur nav pill, bukan efek loading gambar.
