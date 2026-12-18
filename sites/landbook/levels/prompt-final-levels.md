# PROMPT FINAL — SignalOps West

Buat replika 1:1 situs SignalOps West (https://signalopswest.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Cookie notice hitam di bawah viewport | Load / Scroll | Bar hitam "Cookie Notice" menempel di bawah viewport selama sebagian besar scroll pertama; hilang setelah reload | cookie notice diinjeksikan JS (OneTrust/CookiePro); tidak ada elemen cookie di HTML mentah, tanpa nilai transisi di CSS | Terverifikasi |
| 2 | Header hitam sticky | Scroll | Header hitam tetap terlihat di atas di setiap screenshot scroll | header position:fixed di CSS (bukan sticky); tanpa transisi di CSS | Terverifikasi |
| 3 | Gambar muncul bertahap: kotak kosong/hitam/blur lalu foto | Scroll | Beberapa gambar awalnya kotak putih kosong, kotak hitam, atau placeholder blur, lalu menampilkan foto/layar aplikasi; potret testimoni awalnya siluet abu-abu lalu foto | tidak ada aturan fade-in/transisi gambar di CSS (keyframe fadeIn 1 detik ada tapi 0 pemakaian di HTML mentah) | Terverifikasi |
| 4 | Isi di balik tombol "Sneaky Spikers" (Oat milk latte, Granola bowl, Green smoothie, Eggs + avocado) | Klik | Tombol TIDAK diklik — nilai makanan/glukosa di baliknya tidak terverifikasi | tombol transition-all (default 150ms, --default-transition-duration:.15s); isi di balik tombol di-render JS | BELUM terverifikasi |
| 5 | Alur kuis "Take the quiz to find your starting point" | Klik | Kuis TIDAK dibuka — langkah dan isinya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 6 | Tujuan tombol "Buy now" dan "Login" | Klik | Tombol TIDAK diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Tujuan tautan footer (What We Measure, AI Assistants, For Employers, Careers, Partner With Us, Media & Creators, Contact Us, Support, Research, Blog, Gift SignalOps West, Refund Policy) | Klik | Tautan TIDAK diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Animasi hitung naik pada statistik 81% / 79% / 84% | Scroll | Statistik terlihat sebagai angka statis di screenshot; apakah menghitung naik tidak terverifikasi | tidak ada animasi count-up di CSS (angka statistik statis di HTML mentah) | BELUM terverifikasi |
| 9 | Loader / spinner | Load | Tidak ada loader atau spinner yang terlihat | nprogress-spinner 400ms linear infinite di CSS (progress bar transisi halaman); tidak ada elemen loader visual di HTML mentah | TIDAK ada |
| 10 | Video autoplay | Load | Tidak ada video autoplay yang terlihat berubah antar screenshot | 1 <video> hero autoplay+loop+muted+playsInline terverifikasi di HTML mentah (poster hero-poster.webp, opacity-45) | TIDAK ada |
| 11 | Carousel testimoni bergerak otomatis | Load | Testimoni tampil sebagai 4 tombol dengan "WATCH STORY"; tidak ada gerakan otomatis yang terlihat | tidak ada autoplay/interval di HTML mentah; tombol testimoni hover translate-y 200ms (transition-transform duration-200) | TIDAK ada |
| 12 | Pop-up selain cookie notice | Load / Scroll | Tidak ada pop-up lain yang terlihat | tidak ada elemen dialog/modal di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 5 gerakan. Tidak ada: 4 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://signalopswest.example (redirect dari https://signalopswest.example) — dicek terminal 27 Nov 2026, homepage 118.771 byte, CSS 2 file, total 439.898 karakter (302b991e1c3d507c.css 437.508; ee5744d538247266.css 2.390) + 1 blok <style> inline.
- Font: TT Hoves (body, TT-Hoves/ttHoves) + gtSectraFine (serif); woff2 `407ff2805ebd2ccb-s.p.woff2`, `4abe38faa13fc369-s.p.woff2`, `6b0746e967485895-s.p.woff2`.
- Warna token: hijau #127868 (34x), teks #131413, aksen mint #31d0b4, lime #CDFF00, hijau gelap #003b31.
- Elemen utama: header `fixed inset-x-0 z-50 border-b border-white/10 bg-[#131413]/85 backdrop-blur` (position fixed, BUKAN sticky seperti catatan observasi), `style="top:0"`, tanpa transisi di CSS. H1 `max-w-4xl text-[3.5rem] md:text-[6.4rem]` = 56px HP / 102,4px desktop, tracking -0,05em.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Default transition | 150ms | (default) | `--default-transition-duration:.15s` di CSS |
  | Accordion down/up | 0,2 detik | ease-out | `animation:accordion-down/up .2s ease-out` |
  | Overlay/dialog show | 0,15 detik | cubic-bezier(.16,1,.3,1) | `animation:overlay-show/content-show .15s cubic-bezier(.16,1,.3,1)` |
  | Slide down/up | 0,3 detik | cubic-bezier(.87,0,.13,1) | `animation:slideDown/slideUp .3s cubic-bezier(.87,0,.13,1)` |
  | Fade-in (keyframe) | 1 detik | ease-in-out forwards | `@signalopswest fadeIn`, `animation:fadeIn 1s ease-in-out forwards` — 0 pemakaian di HTML mentah |
  | Progress bar halaman (nprogress) | 400ms | linear infinite | `animation:nprogress-spinner 400ms linear infinite` |
  | Tombol "Sneaky Spikers" | 150ms (default) | (default) | `transition-all` (tanpa duration class) |
  | Tombol testimoni (hover) | 200ms | (default) | `transition-transform duration-200 hover:-translate-y` |
  | Video hero | autoplay | — | `<video autoPlay loop muted playsInline poster="/assets/site/hero-poster.webp" class="... opacity-45">` di HTML mentah |
- Layout & mobile: container max-w-[1360px] (header) / max-w-[1280px]; grid 1 kolom HP / md:2 / lg:3 kolom; breakpoint 40rem (640px), 48rem (768px), 64rem (1024px), 80rem (1280px), 96rem (1536px); radius tersering 16px lalu .3125rem (5px); font-size tersering 36px/40px.
- Yang BELUM TERAMATI: durasi alur kuis, tujuan tombol "Buy now"/"Login", tujuan tautan footer (tidak ada nilai di CSS); animasi hitung naik statistik (tidak ada keyframe/aturan count-up di CSS — angka statis di HTML mentah); cookie notice — OneTrust/CookiePro diinjeksikan JS, tidak ada elemen cookie di HTML mentah dan tanpa nilai transisi di CSS.
- Temuan penting (dicatat, tidak diubah sepihak): (1) hero ADALAH video autoplay (lihat tabel di atas) — berbeda dari observasi browser yang mencatat "tidak ada video autoplay"; status §8A baris 10 TIDAK diubah, menunggu verifikasi Moy. (2) Header adalah `position:fixed`, bukan sticky. (3) Keyframe `fadeIn` 1 detik ada di CSS tapi 0 pemakaian di HTML mentah, jadi kemunculan gambar bertahap tidak punya durasi terukur.
