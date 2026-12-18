# PROMPT FINAL — yza-voku

Buat replika 1:1 situs yza-voku (https://soratakahashipress.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Carousel maju satu proyek per scroll | Scroll | Setiap langkah scroll memajukan carousel layar penuh tepat satu proyek; ketiga panel berubah dan judul di garis tengah berubah; setelah proyek ke-22 kembali ke proyek pertama (loop) | media proyek transition transform .4s cubic-bezier(0.455,0.03,0.515,0.955); advance per scroll digerakkan JS | Terverifikasi |
| 2 | Cincin thumbnail bergeser antar tampilan | Scroll | Cincin thumbnail kecil di atas panel tengah bergeser posisinya antar tampilan | cincin thumbnail digerakkan JS per scroll; class .basic-marquee (8s linear infinite) ada di CSS tapi 0 pemakaian di HTML mentah | Terverifikasi |
| 3 | Frame transisi hitam sebelum panel muncul | Load | Frame pertama saat buka tab putih kosong, lalu layar hitam; panel besar baru muncul setelahnya. Frame hitam serupa muncul setelah reload | frame hitam = #Preloader (overlay hitam layar penuh, background var(--black)); tanpa aturan transisi di CSS — muncul/hilang digerakkan JS (preload.js) | Terverifikasi |
| 4 | Disc 404 tumbuh dan berubah warna | Load | Di halaman 404, disc bercahaya di tengah tampak kecil dan merah di frame pertama, lalu tumbuh menjadi disc putih besar dengan rim oranye di frame berikutnya | Tidak ditiming | Terverifikasi |
| 5 | Reload mereset carousel ke proyek berbeda | Load | Setelah reload, carousel kembali ke awal tetapi menetap di proyek "Lost Lynch." (bukan proyek pertama saat load pertama, "Steps that leave no trace") | proyek awal dipilih JS saat load; tanpa nilai durasi di CSS | Terverifikasi |
| 6 | Cookie dialog hadir di semua tampilan | Load | Cookie dialog di kanan bawah hadir di setiap tampilan (homepage dan kelima sub-page) dan dibiarkan terbuka, tidak pernah ditutup | dialog #CMP ADA di HTML mentah (role=dialog); toggle switch thumb transition transform .1s ease-out; dialog sendiri tanpa aturan transition di CSS (tampil/sembunyi via aria-expanded) | Terverifikasi |
| 7 | Tautan "Archive" dan "Info & Contact" | Klik | Tautan di garis tengah tidak diklik — tujuan dan perilakunya tidak terverifikasi | tautan garis tengah transition opacity .4s ease-out; hover .2s ease-in | BELUM terverifikasi |
| 8 | Kontrol "Prev" / "Next" carousel | Klik | Kontrol player tidak diklik — perilakunya tidak terverifikasi | kontrol Prev/Next ada di HTML mentah tapi 0 aturan transition/animasi untuk kontrol di CSS; perilaku digerakkan JS | BELUM terverifikasi |
| 9 | Kontrol player (Play, Pause, Sound, Fullscreen, dll.) | Klik | Kontrol player hanya page-text-only dan tidak diklik — perilakunya tidak terverifikasi | kontrol player (Play/Pause/Sound/Fullscreen) hanya page-text-only; 0 aturan transition/animasi untuk kontrol di CSS; perilaku digerakkan JS | BELUM terverifikasi |
| 10 | Tautan footer / legal (Accessibility, Privacy, Legal, Cookies) | Klik | Tautan footer/legal hanya page-text-only dan tidak diklik — tujuannya tidak terverifikasi | tautan footer/legal tanpa aturan transition di CSS (hanya :focus outline) | BELUM terverifikasi |
| 11 | Loader / spinner berteks | Load | Tidak ada teks loader atau spinner yang terlihat — hanya frame putih kosong lalu layar hitam sebelum panel muncul | elemen #Preloader ADA di HTML mentah (overlay hitam layar penuh + progress bar .thumb scaleX(0)); tanpa teks loader dan tanpa aturan animasi/transisi di CSS | TIDAK ada |
| 12 | Pop-up selain cookie dialog | Load | Tidak ada pop-up lain selain cookie dialog yang muncul | 0 elemen dialog/pop-up lain di HTML mentah (satu-satunya role=dialog adalah #CMP cookie) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://soratakahashipress.example — dicek terminal 27 Nov 2026, homepage 125.743 byte, CSS 1 file, total 56.313 karakter (assets/main.ca6048d744ba7feb6ff3.css).
- Font: Neue Haas Grotesk Display Pro (sans) + Neue Haas Grotesk Display Mono (mono); file .woff di /assets/fonts/ (NeueHaasDisplayBold/Medium/MediumMono.woff).
- Warna token: --white #fff, --black #000, --grey #666, --red red, #f0f0f0, #4dc247 (sukses); --duration .4s; --time .4s; --ease var(--ease-in-out-quad) cubic-bezier(0.455,0.03,0.515,0.955).
- Prompt box / elemen utama: H1 "Sora Takahashi Press™" (2× di HTML mentah — varian desktop/mobile), font Neue Haas Grotesk Display Pro bold, ukuran var(--font-size-title) (nilai tidak terurai di file yang diunduh); garis tengah .header__voku position:relative, holder position:absolute; .project height 100vh; container max-width 1024px (breakpoint).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Media proyek (.project-image img/svg/video) | transform .4s (--time) | cubic-bezier(0.455,0.03,0.515,0.955) (--ease-in-out-quad) | main.css |
  | Hover media proyek | transform .2s | cubic-bezier(0.25,0.46,0.45,0.94) (--ease-out-quad) | main.css |
  | Tautan garis tengah (.header__voku>a) | opacity .4s; hover .2s | ease-out / ease-in | main.css |
  | Toggle cookie (.check:after) | transform .1s | ease-out | main.css |
  | Cursor follow ([data-cursor-follow]) | transform .5s | cubic-bezier(.165,.84,.44,1) | main.css |
  | Marquee (.basic-marquee) | 8s infinite | linear | main.css (0 pemakaian di HTML mentah) |
  | Transisi umum | opacity .2s ease-in / .4s ease-out; transform .4s/.5s | — | main.css |
- Layout & mobile: breakpoint max-width 480px (29×) / 900px / 1024px / 1174px; font-size clamp(14px, 1.1111vw, 48px); prefers-reduced-motion tidak ada di CSS.
- Yang BELUM TERAMATI: durasi disc 404 tumbuh/berubah warna (hanya ada di sub-page 404 — tidak diinspeksi terminal); durasi advance carousel per scroll dan pergeseran cincin thumbnail (keduanya digerakkan JS); durasi muncul/hilang #Preloader dan #CMP (tanpa aturan transisi di CSS — dikendalikan JS); ukuran H1 persis (var --font-size-title tidak terurai).
- Temuan vs observasi browser: karya homepage TERNYATA video — 10 <video> di HTML mentah: 1 video test autoplay+muted+playsinline, 9 video proyek Vimeo CDN (muted+defaultmuted+playsinline, preload none, TANPA autoplay — diputar JS), menjawab "artwork appears to be rendered by canvas/video/CSS" di observasi; frame hitam transisi = elemen #Preloader (overlay hitam layar penuh + progress bar .thumb scaleX(0), tanpa teks loader); dialog cookie #CMP role=dialog ADA di HTML mentah; 0 elemen dialog/pop-up lain (satu-satunya role=dialog adalah #CMP); class .basic-marquee (8s linear infinite) ada di CSS tapi 0 pemakaian di HTML mentah. Status §8A tidak diubah.
