# PROMPT FINAL — Mateo Cruz House

Buat replika 1:1 situs Mateo Cruz House (https://mateocruzhouse.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Hero line tampil sebagai H5, bukan H1 | Load | Kalimat hero "We invent, reinvigorate and transform brands." tampil sebagai H5 di page data, BUKAN h1 — tidak ada H1 di halaman mana pun | 0 <h1> di HTML mentah (hero line adalah H5) | Terverifikasi |
| 2 | Gambar proyek besar bergerak naik saat scroll | Scroll | Gambar-gambar proyek besar bergerak ke atas saat halaman di-scroll dan masuk ke viewport dari bawah; tiga entri video player ("CÉ LA VI", "University of Leeds", "Pause") menampilkan frame diam yang berbeda antar screenshot | scroll-linked (tanpa durasi waktu); coverZoom 50 detik linear infinite; 3 <video> autoplay+loop+muted+playsInline di HTML mentah | Terverifikasi |
| 3 | Daftar proyek tampil dengan "View case study" | Scroll | Homepage menampilkan 13 entri proyek dengan gambar; 12 di antaranya bertautan "View case study" (KB&Co, CÉ LA VI, Foundry Æterna, Ophelia Wynne, World Design Congress 2025, Henry Smith Foundation, University of Leeds, Trussell, Uncommon, Create great podcasts 1—18, Arup Annual Report 2023, Imperial Business School, Pause — entri mana yang tidak bertautan tidak terverifikasi) | transisi umum all .2s linear / .3s ease di CSS tema; tidak ada animasi khusus daftar proyek | Terverifikasi |
| 4 | In-image copy tampil di dalam gambar proyek | Load | Copy dalam gambar terlihat di dalam gambar dan dilabeli sebagai in-image copy: "Elevate your impact" (Henry Smith Foundation), "Our year in numbers" dan "ARUP" (Arup), "Future you leads an industry that doesn't exist yet" (Imperial Business School), "Ending hunger together" (Trussell), "London 9—12 September 2025" (World Design Congress 2025) | tidak ada animasi in-image copy di CSS | Terverifikasi |
| 5 | Footer tampil dengan alamat dan email | Load | Footer menampilkan "Mateo Cruz House A3, Studio 103 Design District 6 Soames Walk LondonSE10 0AX", "Project enquiries: hello@mateocruzhouse.example Careers: hello@mateocruzhouse.example", "Social Instagram", dan "Create Great. Mateo Cruz House –© 2026" | tidak ada animasi footer di CSS | Terverifikasi |
| 6 | Sub-page tampil sebagai 404 dengan mark Mateo Cruz House besar di tengah | Load | Semua sub-page menampilkan halaman 404 polos putih dengan mark Mateo Cruz House besar di tengah; teks "404 - Not found" hanya dari page data, tidak terbaca jelas di screenshot | tidak ada animasi halaman 404 di CSS | Terverifikasi |
| 7 | Animasi/gerakan di homepage | Load | Tidak ada loader, animasi, atau gerakan dengan durasi terukur yang terlihat — hanya gambar proyek yang bergerak naik mengikuti scroll dan frame video player yang berbeda antar screenshot | coverZoom 50 detik linear infinite (gambar cover); gerakan scroll tanpa durasi waktu; nprogress-spinner .4s linear infinite | Terverifikasi |
| 8 | Tombol "View case study" (12 tautan) | Klik | Semua tautan "View case study" tidak diklik — tujuan dan isinya tidak terverifikasi | transisi umum all .2s linear; tidak ada animasi khusus tautan di CSS | BELUM terverifikasi |
| 9 | Tautan menu ("Projects", "Studio", "Mateo Cruz House") | Klik | Semua tautan menu tidak diklik — tujuan dan perilakunya tidak terverifikasi | navbar background-color .2s linear; tidak ada animasi khusus menu di CSS | BELUM terverifikasi |
| 10 | Tautan email footer dan Instagram | Klik | Tautan email footer (hello@mateocruzhouse.example, hello@mateocruzhouse.example) dan Instagram tidak diklik — tujuan dan perilakunya tidak terverifikasi | transisi umum .2s linear; tidak ada animasi khusus tautan footer di CSS | BELUM terverifikasi |
| 11 | Form newsletter / kontak | Klik | Tidak ada form newsletter atau kontak yang terlihat | 0 <form> dan 0 <input> di HTML mentah | TIDAK ada |
| 12 | Loader / spinner | Load | Tidak ada loader atau spinner yang terlihat | tidak ada elemen page loader di HTML mentah (hanya preloader PhotoSwipe, donut-rotate 1 detik) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 7 gerakan. Belum teramati: 3 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://mateocruzhouse.example — dicek terminal 27 Nov 2026, homepage 154.382 byte, CSS 3 file, total 193.456 karakter (style.css 1.199 + frontend.min.css 181.020 + mediaelementplayer-legacy.min.css 11.256) + inline <style> 58.733 karakter.
- Font: Open Sans, Lora, Helvetica; woff2 kustom OPX-Medium + 3A8649_0_0.
- Warna token: navbar background #f5f5f5; nprogress #29d.
- Prompt box / elemen utama: tidak ada prompt box. 0 <h1> di HTML mentah (hero line adalah H5). 3 <video> loop+autoplay+muted+playsInline (Vimeo mp4: 720p, 1080p, 540p) di modul video Semplice — bertentangan dengan observasi browser ("frame diam berbeda antar screenshot, autoplay tidak terverifikasi"); dicatat di sini, status/replika TIDAK diubah. Navbar .semplice-navbar position:absolute (default) → fixed saat scroll, transition background-color .2s linear.
- Durasi & easing:

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Gambar cover | 50 detik linear infinite | linear | coverZoom linear 50s, [data-cover-zoom=zoom], transform-origin 50% 80% |
| Transisi umum | 0,2 detik (39×) / 0,3 detik (23×) | linear / ease | transition all .2s linear, all .3s ease di CSS tema |
| Navbar | 0,2 detik | linear | background-color .2s linear |
| Gambar proyek (hover) | 0,3 detik | ease | .thumb .thumb-inner img transition all .3s ease |
| Nprogress spinner | 0,4 detik linear infinite | linear | nprogress-spinner .4s linear infinite |
| Preloader PhotoSwipe | 1 detik infinite | cubic-bezier(.4,0,.22,1) | donut-rotate 1s cubic-bezier(.4,0,.22,1) infinite |
| Keyframe lain | 0,5 detik / 1 detik / 2 detik | linear | clockwise .5s linear infinite, keyframe a 1s, b 2s |
- Layout & mobile: breakpoint 544 / 768 / 992 / 1170; radius 50% (7×), 2px, 4px.
- Yang BELUM TERAMATI: 0 <form>, 0 <input> di HTML mentah; tidak ada elemen dialog cookie di HTML mentah (hanya konfigurasi Koko Analytics use_cookie); tidak ada elemen page loader di HTML mentah (hanya preloader PhotoSwipe + wp-emoji-loader); durasi autoplay video tidak berdurasi waktu (loop).
