# PROMPT FINAL — Julian Weber Works

Buat replika 1:1 situs Julian Weber Works (https://julianweberworks.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | 1 gambar HTML pending saat first load, lalu decoded | Load | Saat first load, 1 gambar HTML pending di (619, 536), ukuran 96 × 40 source pixel; di screenshot berikutnya gambar yang diperiksa sudah ter-decode, 0 pending | Tidak ditiming | Terverifikasi |
| 2 | Reload menampilkan area putih kosong besar di atas section penutup, lalu konten kembali | Load | Setelah reload, screenshot pertama menunjukkan area putih kosong besar di atas "That’s all. What now?"; setelah scroll ke atas, hero dan section Stripe hadir dan tidak berubah | Tidak ditiming | Terverifikasi |
| 3 | Player YouTube menampilkan thumbnail dengan kontrol play, tidak diputar | Load | Kedua player YouTube menampilkan thumbnail dengan kontrol play dan tidak diputar | Tidak ditiming | Terverifikasi |
| 4 | Tautan "Blog" di header | Klik | Tautan "Blog" tidak diklik — tujuannya tidak terverifikasi | color .35s cubic-bezier(.37,0,.63,1) (.Header__navLink) | BELUM terverifikasi |
| 5 | Tautan "RSS" / "LinkedIn" / "Email" di header | Klik | Tautan header "RSS", "LinkedIn" dan "Email" tidak diklik — tujuannya tidak terverifikasi | color .35s cubic-bezier(.37,0,.63,1) (.Header__navLink) | BELUM terverifikasi |
| 6 | Kontrol play video (Kinference, CreativeMornings) | Klik | Kontrol play video tidak diklik — video tidak diputar | Tidak ditiming | BELUM terverifikasi |
| 7 | Tombol "Subscribe" dan field email newsletter di /blog | Klik | Field email dan tombol "Subscribe" tidak diisi/diklik — perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Tautan kategori di /blog (All, Cushion, Design Town, Life, Random, Redesign, Talk, Work) | Klik | Filter kategori tidak diklik — perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | "VIEW DOCUMENTATION" / "COPY DEBUG PROMPT" di halaman 404 | Klik | Kontrol halaman 404 tidak diklik — perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Loader / spinner | Load | Tidak ada loader atau spinner yang terlihat di homepage maupun subpage | tidak ada elemen loader di HTML mentah dan CSS | TIDAK ada |
| 11 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog, consent banner, atau pop-up yang muncul di kunjungan ini | tidak ada elemen dialog cookie di HTML mentah dan CSS | TIDAK ada |
| 12 | Footer | Load | Tidak ada footer terpisah yang terlihat — halaman berakhir di "That’s all. What now?" dan dua tautannya | tidak ada elemen <footer> di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 6 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://julianweberworks.example — dicek terminal 27 Nov 2026, homepage 53.003 byte, CSS 2 file (_astro/BaseLayout 5.167 + index 8.692 karakter, total 13.859 karakter) + 1 blok <style> inline 1.198 karakter.
- Font: tidak ada @julianweberworks-face di CSS; font-family monospace (fallback); tidak ada file woff2 di HTML.
- Warna token: #fff, #545454, #aa5d00, #007faa, #d91e18, #222.
- Prompt box / elemen utama: tidak ada prompt box; header position:sticky top:0; H1 ada di HTML mentah ("Julian Weber Works is an independent design engineer in New York."); 1 <video> Carousel (data-autoplay="true", data-lazy, playsinline, loop, preload="none"); 0 'cookie' di HTML mentah dan CSS; 0 elemen loader di HTML mentah dan CSS; 0 <footer> di HTML mentah.
- Durasi & easing:

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Transisi umum (var --duration) | .35s | cubic-bezier(.37,0,.63,1) (--easing) | CSS :root |
| Tautan header (.Header__navLink) | color .35s | cubic-bezier(.37,0,.63,1) | CSS |
| Nav header (.Header__nav) | opacity .35s | cubic-bezier(.37,0,.63,1) | CSS |
| Baris Stripe (.StripeCapital) | transform/opacity .75s | cubic-bezier(.23,1,.32,1) | CSS |
| Baris Stripe (2) | transform 1s | cubic-bezier(.165,.84,.44,1) | CSS |

- Layout & mobile: breakpoint width>=600px (18×), width<=599px (9×), >=900/1200/1500/1800 px; H1 tanpa class ukuran di HTML mentah.
- Yang BELUM TERAMATI: 0 @julianweberworks di CSS (semua gerakan digerakkan JS); durasi gambar pending saat first load (tidak ada aturan transisi pada img di CSS); durasi area putih kosong setelah reload; durasi player YouTube (iframe, bukan CSS situs); durasi kontrol play video, tombol Subscribe, filter kategori, kontrol halaman 404 (tidak diklik saat observasi; tidak ada aturan di CSS); video Carousel data-autoplay="true" (JS-lazy, preload="none") — status autoplay sebenarnya tidak terverifikasi dari atribut HTML saja.
