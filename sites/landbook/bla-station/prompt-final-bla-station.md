# PROMPT FINAL — Index Weekly Group

Buat replika 1:1 situs Index Weekly Group (https://indexweeklygroup.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Gambar hero kosong putih saat pertama load, lalu muncul | Load | Area hero kosong putih saat pertama load dan segera setelah reload; foto muncul di observasi berikutnya, tanpa teks loader atau spinner | fade-in-on-load opacity 0.7s ease-in-out; konten fade-in-up opacity + transform 0.7s ease-in-out | Terverifikasi |
| 2 | Gambar-gambar bawah terisi saat scroll | Scroll | Beberapa gambar di bawah halaman kosong putih atau dilaporkan masih loading saat satu langkah scroll, lalu terisi di langkah berikutnya; menyisakan celah putih besar di beberapa screenshot | fade-in-up opacity + transform 0.7s ease-in-out (saat masuk viewport) | Terverifikasi |
| 3 | Footer hitam kosong lalu terisi | Scroll | Teks dan kolom footer berupa pita hitam kosong di satu langkah, lalu terlihat penuh di langkah berikutnya di bagian bawah | fade-in-footer opacity 0.7s ease-in-out; fade-in-up-footer 0.7s ease-in-out | Terverifikasi |
| 4 | Gambar kartu "THE LATEST" kosong lalu terisi | Load | Dua gambar kartu berita masih loading (kosong) saat capture di satu langkah dan terisi di langkah berikutnya | fade-in-up opacity + transform 0.7s ease-in-out; skeleton pulse 1.5s ease-in-out infinite (b-posts-skeleton-pulse) | Terverifikasi |
| 5 | Konten 404 / Contact kosong putih di capture pertama, muncul saat observasi ulang | Load | Setiap sub-page /pricing, /about, /blog, /contact, /careers di capture pertama hanya menampilkan header di atas area putih kosong; konten 404 atau Contact muncul saat observasi ulang | fade-in-up opacity + transform 0.7s ease-in-out | Terverifikasi |
| 6 | Header sticky tetap terlihat saat scroll | Scroll | Header tetap terlihat di atas di setiap screenshot saat scroll, dengan logo, navigasi, search, dan hamburger yang sama | header .c-site-header position:sticky top:0; transition opacity .25s ease-out delay .4s | Terverifikasi |
| 7 | Tombol carousel SOMA "Go to slides…" | Klik | Tombol TIDAK diklik — perilaku carousel tidak terverifikasi | carousel c-horizontal-scroll (scroll JS, tanpa durasi autoplay di CSS) | BELUM terverifikasi |
| 8 | Tombol "PLAY" / "PAUSE" di area ABLE TABLE | Klik | Tombol TIDAK diklik — perilaku autoplay tidak terverifikasi | video able-table.mp4 autoplay+loop+muted+playsInline terverifikasi; tombol toggle .c-video-player__toggle | BELUM terverifikasi |
| 9 | Kontrol "Search products" dan hamburger | Klik | Kontrol TIDAK diklik — isi pencarian/menu tidak terverifikasi | modal .c-modal animation-duration .3s ease-in-out (animate-in-menu / animate-out-menu) | BELUM terverifikasi |
| 10 | Hero foto diam atau video | Load | Tidak ada kontrol video yang terlihat di hero; tidak dibuka DevTools — tidak dapat dipastikan | hero 0 <video> di HTML mentah (foto); satu-satunya video adalah able-table.mp4 di seksi ABLE TABLE | BELUM terverifikasi |
| 11 | Loader / splash screen | Load | Tidak ada teks loader, spinner, atau cookie dialog yang terlihat di homepage, sebelum/sesudah reload, atau di sub-page mana pun | tidak ada elemen loader di HTML mentah; yang ada hanya nprogress (spinner 400ms linear infinite) | TIDAK ada |
| 12 | Cookie dialog | Load / Scroll | Tidak ada cookie dialog yang terlihat di homepage maupun sub-page | tidak ada elemen cookie dialog di HTML mentah (teks notice hanya di config JSON; dialog di-render JS) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://indexweeklygroup.example — dicek terminal 27 Nov 2026. Homepage 637.879 byte. 2 file CSS eksternal (Next.js, 416.900 + 11.812 = 428.712 karakter) + 1 blok <style> inline (1.108 karakter) = total 429.820 karakter.

Font: Helvetica Neue (body + heading, --font-body/--font-heading). H1 .b-page-header-full__title 2.625rem (42px) mobile / 3.84375rem (61.5px) desktop.

Warna token: --color-black #000, --color-white #fff, --color-border #ececec, --color-navigation hsla(0,0%,85%,.3).

Prompt box / elemen utama: hero foto (bukan video) + judul ABLE STAND (fade-in-on-load); video ABLE TABLE (able-table.mp4, autoplay+loop+muted+playsInline, tombol toggle .c-video-player__toggle); modal menu/search (.c-modal); carousel horizontal-scroll (c-horizontal-scroll, scroll JS); nprogress (route progress).

Durasi & easing:

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| fade-in-on-load (hero) | 0.7s | ease-in-out (opacity) | CSS |
| fade-in-up (konten saat scroll) | 0.7s | ease-in-out (opacity + transform) | CSS |
| fade-in-footer / fade-in-up-footer | 0.7s | ease-in-out | CSS |
| curtain-reveal | 1s | cubic-bezier(.16,1,.3,1) forwards | CSS |
| content-zoom-in | 1.2s | ease-out forwards | CSS |
| word-by-word | 0.6s | ease-in-out | CSS |
| Header (.c-site-header, opacity) | 0.25s | ease-out, delay 0.4s | CSS |
| Modal menu/search (.c-modal) | 0.3s | ease-in-out | CSS |
| Skeleton pulse (b-posts-skeleton-pulse) | 1.5s | ease-in-out infinite | CSS |
| nprogress spinner | 400ms | linear infinite | CSS |
| Transisi default (--transition) | 0.25s | ease-out | CSS |
| Transisi lambat (--transition-slow) | 0.6s | cubic-bezier(0.36,0.64,0.23,0.94) | CSS |
| Transisi cepat (--transition-quick) | 0.1s | ease-out | CSS |
| Video ABLE TABLE | autoplay+loop+muted+playsInline | — | HTML mentah |

Layout & mobile: breakpoint min-width 576/768/992/1280/1440/1680px; H1 42px mobile / 61.5px desktop.

Yang BELUM TERAMATI: durasi autoplay carousel tidak ada di CSS (carousel digerakkan scroll JS); keyframe animate-in/out-menu/search/modal dipakai via animation-name tanpa shorthand durasi (durasi diambil dari .c-modal 0.3s); elemen cookie dialog tidak ada di HTML mentah (teks notice hanya di config JSON); tidak ada elemen loader di HTML mentah (hanya nprogress).
