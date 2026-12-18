# PROMPT FINAL — juniq-designs

Buat replika 1:1 situs juniq-designs () berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Marquee H1 "See Ideas Fly Into Brands" bergerak ke kiri | Load | Marquee hero bergerak ke kiri, sehingga bagian berbeda dari frasa berulang tampak di tepi layar pada tampilan berurutan | marquee 40 detik linear infinite (default var(--marquee-duration, 40s)); data-marquee-animation kosong di HTML mentah (arah diisi JS) | Terverifikasi |
| 2 | Video hero kupu-kupu menampilkan frame berbeda | Load | Video hero kupu-kupu hitam-putih menampilkan frame berbeda antar tampilan — dibangun sebagai panel berlabel, bukan tag video | 5 <video> muted+loop+playsInline di HTML mentah, tanpa atribut autoplay (diputar JS) | Terverifikasi |
| 3 | Teks "WHO WE ARE" bergeser ke kiri dan terpotong di tepi kiri | Scroll | Heading dan teks "WHO WE ARE" bergeser ke kiri saat scroll dan makin terpotong di tepi kiri screenshot | motion-glideIn/motion-slideIn 1200ms cubic-bezier(.645,.045,.355,1) backwards (paused sampai data-motion-enter=done, dipicu JS saat scroll) | Terverifikasi |
| 4 | Panel "Why Brands Choose Pica Collective West" berubah posisi/layout saat scroll | Scroll | Panel berubah posisi dan layout saat scroll; satu panel putih tampak kosong di satu tampilan sebelum kartunya terlihat, dan panel "Consistency" berubah dari teks tengah di atas hitam menjadi gambar bidak catur di kiri dengan teks di kanan | motion-fadeIn/motion-glideIn 1200ms cubic-bezier(.645,.045,.355,1) backwards (paused sampai data-motion-enter=done) | Terverifikasi |
| 5 | Kartu reel bergerak horizontal ke kiri saat scroll | Scroll | Kartu reel bergerak horizontal ke kiri saat scroll dan terpotong di atas dan bawah | SlideshowRepeater 1 detik ease-in-out (--transitionDuration:1); slide .6s cubic-bezier(.83,0,.17,1) | Terverifikasi |
| 6 | Header bersembunyi saat scroll | Scroll | Header tidak terlihat di beberapa screenshot tengah halaman, tampaknya bersembunyi saat scroll | header position:sticky top:0 (terverifikasi di CSS); perilaku sembunyi saat scroll digerakkan JS, tanpa aturan di CSS | Terverifikasi |
| 7 | Tombol "CONTACT" / "SERVICES" / "START NOW" / "Explore" / "CONTACT US" / "GET IN TOUCH" / "Submit" | Klik | Tombol-tombol tersebut tidak diklik — tujuannya tidak terverifikasi | transisi tombol Wix all .2s (Default) / all .4s (StylableButton); tanpa aturan transition di rule tombol itu sendiri | BELUM terverifikasi |
| 8 | Tautan media sosial (YouTube, LinkedIn, Instagram, Facebook, X) | Klik | Tautan media sosial tidak diklik — tujuannya tidak terverifikasi | tautan media sosial (wixui-rich-text__text) tanpa aturan transition khusus di CSS yang diunduh | BELUM terverifikasi |
| 9 | Tautan footer (Home, About us, Services, Contact us) | Klik | Tautan footer tidak diklik — tujuannya tidak terverifikasi | tautan footer (wixui-rich-text__text) tanpa aturan transition khusus di CSS yang diunduh | BELUM terverifikasi |
| 10 | Tombol 404 "Go to Homepage" dan kontrol "Previous" / "Next" testimonial | Klik | Tombol "Go to Homepage" di halaman 404 dan kontrol panah "Previous" / "Next" testimonial tidak diklik — perilakunya tidak terverifikasi | kontrol Previous/Next: SlideshowRepeater 1 detik ease-in-out; tombol 'Go to Homepage' ada di halaman 404 (bukan homepage, tidak diinspeksi terminal) | BELUM terverifikasi |
| 11 | Loader / spinner | Load | Tidak ada loader, cookie banner, dialog, atau pop-up yang muncul | 0 elemen spinner di HTML mentah; class spinner (rotate 2s linear infinite, dash 1.5s ease-in-out infinite) hanya definisi CSS, tidak dipakai elemen mana pun | TIDAK ada |
| 12 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog, consent banner, atau pop-up yang muncul | 0 elemen dialog cookie di HTML mentah; kata 'cookie' hanya di data/JS Wix (smSessionCookie, document.cookie) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://picacollectivewest.example — dicek terminal 27 Nov 2026, homepage 1.399.878 byte, CSS 26 file, total 423.656 karakter (+ 39 blok <style> inline 916.071 karakter). Situs Wix.
- Font: aether, barlow, eb garamond, fraunces_120pt-light, madefor-text, poppins, syne, helvetica. File woff2 via static.parastorage.com (madefor-text, helvetica, fraunces_120pt-light, aether).
- Warna token: #FFFFFF, #000000, oranye #EA6020, #116dff, #df3131, #646464, #F6F6F5.
- Prompt box / elemen utama: tidak ada prompt box; elemen utama hero: marquee H1 (uTPIHe), video hero (5 <video> muted+loop+playsInline, tanpa autoplay), tombol StylableButton (transisi komponen all .2s/.4s).
- Durasi & easing: marquee default 40 detik linear infinite (var(--marquee-duration, 40s)); motion-fadeIn/floatIn/glideIn/revealIn/slideIn 1200ms cubic-bezier(.645,.045,.355,1) / cubic-bezier(.445,.05,.55,.95) backwards, paused sampai data-motion-enter=done (41 elemen, dipicu JS saat scroll); motion-pulse-057 2300ms linear infinite; motion-spin-1 7000ms linear infinite; motion-rubber-033 3000ms linear infinite; SlideshowRepeater 1 detik ease-in-out (--transitionDuration:1); slide .6s cubic-bezier(.83,0,.17,1); spinner rotate 2s linear infinite + dash 1.5s ease-in-out infinite (hanya definisi CSS).
- Layout & mobile: header #comp-kbgakxea position:sticky top:0, z-50; H1 .font_0 font-size max(40px, min(120px, calc(80 * var(--theme-spx-ratio)))); breakpoint 320–750px (mobile) / 320–1000px (tablet).
- Yang BELUM TERAMATI: 0 elemen spinner dan 0 elemen dialog cookie di HTML mentah (kata 'cookie' hanya di data/JS Wix: smSessionCookie, document.cookie); atribut data-marquee-animation kosong di HTML mentah (arah marquee diisi JS saat runtime); teks H1 di HTML mentah "See Ideas fly Into Brands" (huruf kecil 'fly', beda kapitalisasi dengan observasi browser).
