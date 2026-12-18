# PROMPT FINAL — LatticeCore Prime

Buat replika 1:1 situs LatticeCore Prime (https://latticecoreprime.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Layar putih kosong saat first load, lalu hero hitam | Load | Halaman pertama menampilkan layar putih kosong sebelum header dan hero hitam muncul; gambar alt "Loading" ada di data halaman | gambar SVG aria-label 'Loading' ada di HTML mentah; tidak ada nilai durasi loader di CSS | Terverifikasi |
| 2 | Gambar hero pending (1961 × 1028), hero hitam lalu gradien cokelat-emas setelah reload | Load | Gambar hero dilaporkan pending di tampilan awal; hero mula-mula hitam kosong, setelah reload menampilkan gradien cokelat-emas; H1 tidak terbaca jelas di screenshot | 0 <video> di HTML mentah; gambar hero di-render JS | Terverifikasi |
| 3 | Kartu Featured News berubah "PROGRESS: LOADING..." menjadi "PROGRESS: 100%" | Scroll | Satu kartu di tampilan scroll menunjukkan "TRADITIONAL SYSTEMS MIGRATION", "WITH LatticeCore Prime AIP", "PROGRESS: LOADING..." lalu di screenshot berikutnya "PROGRESS: 100%" | Tidak ditiming | Terverifikasi |
| 4 | Heading besar subpage hanya sebagian terlihat saat load ("Why We'r", "LatticeCore Prime Blo", "Conta") | Load | Heading besar /about, /blog, /contact hanya sebagian terlihat di screenshot saat load, sementara teks lengkap tercantum di data halaman | Tidak ditiming | Terverifikasi |
| 5 | Menu hamburger / pencarian / "Get Started" di header | Klik | Menu, pencarian, dan tombol "Get Started" tidak diklik — isinya tidak terverifikasi | hamburger 0,08–0,275 detik cubic-bezier(.55,.055,.675,.19)/(.215,.61,.355,1) (library hamburgers di file CSS situs; varian yang dipakai tidak terverifikasi) | BELUM terverifikasi |
| 6 | Tombol "SEE ALL" dan filter Featured News (ShipOS, Warp Speed, ...) | Klik | Filter dan tombol "SEE ALL" tidak diklik — perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Tautan "Request a Demo" / "Start Building" | Klik | Tautan penutup tidak diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Tombol "Cookie Settings" di footer | Klik | Tombol "Cookie Settings" tidak diklik — dialog di baliknya tidak terverifikasi | tidak ada elemen dialog cookie di HTML mentah (hanya tautan 'Cookies' ke /cookie-statement di data JSON) | BELUM terverifikasi |
| 9 | Tautan "Learn More on the LatticeCore Prime Careers Webpage" | Klik | Tautan teaser careers tidak diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog, consent banner, atau pop-up yang muncul di kunjungan ini | tidak ada elemen dialog cookie di HTML mentah (hanya tautan footer 'Cookies') | TIDAK ada |
| 11 | Video hero memutar | Load | Video background hero tidak terverifikasi memutar — area hero hitam lalu gradien, gambar pending | 0 <video> di HTML mentah; video hanya referensi Vimeo di data JSON (vimeoVideoId 877938815) | TIDAK ada |
| 12 | Harga | Load | Tidak ada harga yang terlihat di homepage maupun atas subpage | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 5 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://latticecoreprime.example — dicek terminal 27 Nov 2026, homepage 477.592 byte (Next.js; konten di-render JS), CSS 3 file, total 65.811 karakter (0bb5a1be7a9ac24e.css 38.049 + 1ed43d94fcc44917.css 10.667 + 567b6efa152398f0.css 17.093).
- Font: Alliance No.1 / Alliance No.2 (headline var --headline-100/200/300-family). Ukuran headline: 1,8888888889rem (34px) → 2,2222222222rem (40px) → 2,7777777778rem (50px) → 4rem (64px) → 5,5555555556rem (100px) per breakpoint.
- Warna token: body #1e2124; aksen #00a396, #13c9ba, #147eb3, #2d9cdb, #368cff; teks #29292c, #636363.
- Prompt box / elemen utama: tidak ada prompt box. Modal wrapper transition:background-color .25s ease-in-out; search container position:sticky top:-1,3888888889rem; page container position:fixed (overlay wipe, --gray-wipe-x:-110%, --rotate:28deg).
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Transisi umum | 0,15 / 0,2 / 0,25 / 0,4 detik | ease-in-out, ease-out | transition-duration .15s/.2s/.25s/.4s di file CSS (mis. modal wrapper background-color .25s ease-in-out) |
| Hamburger menu | 0,08–0,275 detik | cubic-bezier(.55,.055,.675,.19), cubic-bezier(.215,.61,.355,1) | library hamburgers di file CSS situs (varian yang dipakai situs tidak terverifikasi dari CSS saja) |
| Keyframe | tidak ada | — | 0 @latticecoreprime dan 0 animation shorthand di ketiga file CSS; semua gerakan berupa transition |
- Layout & mobile: breakpoint min-width 35em / 47,5em / 60em / 90em; prefers-reduced-motion:reduce ada (1 aturan); radius 4px.
- Yang BELUM TERAMATI: 0 <video>, 0 <h1>, 0 <header> di HTML mentah (konten di-render JS); tidak ada elemen dialog cookie di HTML mentah (hanya tautan footer "Cookies" ke /cookie-statement di data JSON); gambar SVG aria-label="Loading" ADA di HTML mentah (tanpa nilai durasi di CSS); video hero hanya referensi Vimeo di data JSON (vimeoVideoId 877938815), bukan elemen <video>; durasi reveal heading subpage dan progres kartu "PROGRESS: LOADING... → 100%" tidak ada di CSS (digerakkan JS).
