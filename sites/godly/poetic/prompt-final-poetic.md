# PROMPT FINAL — RelayFlow Digital

Buat replika 1:1 situs RelayFlow Digital () berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Loader "RelayFlow Digital" hitam dengan kotak biru kecil | Load | Loader hitam full-screen menampilkan "RelayFlow Digital" putih dengan kotak biru kecil di ujung kanan kata — terlihat saat first load, reload, dan sebentar di tiap sub-page; dibangun sebagai panel statis | logo intro 1s linear .5s both; bar biru intro 1s cubic-bezier(.4,0,.2,1) .5s both | Terverifikasi |
| 2 | Loader memberi jalan ke homepage setelah menunggu; reload menampilkan loader lagi | Load | Layar loader hitam memberi jalan ke homepage terang setelah menunggu; reload menampilkan loader hitam lagi, lalu halaman kembali — di posisi footer, bukan di atas | fade-out .45s forwards + cover-wipe .72s cubic-bezier(.7,0,.3,1) both di CSS (class diterapkan JS, tidak ada di HTML mentah) | Terverifikasi |
| 3 | Scroll bertahap menampilkan section demi section | Scroll | Langkah scroll berurutan menampilkan section demi section; tidak ada section yang terlihat beranimasi dalam gerak di screenshot diam | tidak ada aturan reveal-on-scroll di CSS; kemunculan section digerakkan JS | Terverifikasi |
| 4 | Empat kartu statistik tampil sama di setiap view | Scroll | Nilai statistik ("99%", "100%", "99%+", "500,000") tidak berubah antar tampilan; tidak ada counter yang terlihat bergerak | angka statis di HTML mentah; 0 aturan animasi counter di CSS | Terverifikasi |
| 5 | Area video "learning machine" tetap dark still; tidak ada playback terkonfirmasi | Load | Area gambar/video gelap di bawah "RelayFlow Digital is a learning machine." tetap berupa dark still di screenshot; tidak ada video yang terlihat diputar; video still careers berupa gambar blur | 2 <video> autoplay+muted+loop+playsInline terverifikasi di HTML mentah (demo produk + Ria); hover scale 500ms | Terverifikasi |
| 6 | Tombol CTA "Work With Us" / "Explore Careers" di header dan hero | Klik | Tombol CTA di header dan hero tidak diklik — tujuannya tidak terverifikasi | transisi umum .15s cubic-bezier(.4,0,.2,1) (default transition) | BELUM terverifikasi |
| 7 | Kontrol cerita testimonial ("Previous story" / "Next story" / "Show AIG story" dll.) | Klik | Kontrol cerita testimonial hanya ada di page text — tidak terverifikasi legible sebagai kontrol yang bisa diklik dan tidak dipakai | kontrol cerita tidak ada di HTML mentah (hanya page text); tidak ada aturan transition spesifik di CSS | BELUM terverifikasi |
| 8 | Tombol "Explore More Jobs" | Klik | Tombol "Explore More Jobs" tidak diklik — tujuannya tidak terverifikasi | transisi umum .15s cubic-bezier(.4,0,.2,1) (default transition) | BELUM terverifikasi |
| 9 | Tautan footer / email hello@relayflowdigital.example | Klik | Tautan footer dan alamat email tidak diklik — tujuannya tidak terverifikasi | transisi umum .15s cubic-bezier(.4,0,.2,1) (default transition) | BELUM terverifikasi |
| 10 | Tautan navigasi header ("Product", "Careers") | Klik | Tidak ada tautan navigasi header yang diklik — tujuannya tidak terverifikasi | transisi umum .15s cubic-bezier(.4,0,.2,1); header position:relative (bukan sticky/fixed) | BELUM terverifikasi |
| 11 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog, consent banner, atau pop-up yang muncul | 0 'cookie' di HTML mentah; 0 <dialog> | TIDAK ada |
| 12 | Video yang diputar | Load | Tidak ada video yang terlihat diputar; area "RelayFlow Digital is a learning machine." gelap dan "Unable to play media." hanya ada di page text | 2 <video> autoplay+muted+loop+playsInline terverifikasi di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 5 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://relayflowdigital.example — dicek terminal 27 Nov 2026, homepage 124.841 byte, CSS 1 file, total 51.348 karakter.
- Font: suisse (Suisse Intl). File: suisse_intl_regular/book/semibold/bold .ttf (bukan woff2).
- Warna token: #fdfdfc, #000, #0a0a0a, biru #221fc3 (bar loader), amber #fcbb00/#f99c00, cream #fbfbf9.
- Prompt box / elemen utama: tidak ada prompt box; elemen utama: loader intro hitam (logo SVG animate-intro-logo + bar biru 56px animate-intro-bar), video demo produk + video Ria (keduanya autoplay+muted+loop+playsInline).
- Durasi & easing: default transition .15s cubic-bezier(.4,0,.2,1); intro-logo 1s linear .5s both; intro-bar 1s cubic-bezier(.4,0,.2,1) .5s both; intro-fade-out .45s forwards; intro-cover-wipe .72s cubic-bezier(.7,0,.3,1) both; menu-item-in .45s cubic-bezier(.22,1,.36,1) (delay 60ms + baris*70ms); menu-item-out .24s ease-in; sheet-in .24s ease-out; sheet-out .46s; sheet-overlay-in .25s ease-out; sheet-overlay-out .2s ease-in; hover-trail-pop .16s cubic-bezier(.34,1.56,.64,1); pulse 2s cubic-bezier(.4,0,.6,1) infinite; duration classes 200/300/500ms.
- Layout & mobile: container max-w-[1660px]; H1 .text-display 5rem (80px), max-xl 60px, max-md 40px; header position:relative (bukan sticky/fixed); grid 1/2/3/4 kolom; breakpoint 40/48/64/80/96rem.
- Yang BELUM TERAMATI: 0 'cookie', 0 'loader', 0 <dialog> di HTML mentah; class animate-intro-fade-out dan animate-intro-cover-wipe tidak ada di HTML mentah (diterapkan JS); kontrol cerita testimonial tidak ada di HTML mentah (hanya page text).
