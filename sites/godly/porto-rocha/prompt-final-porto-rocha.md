# PROMPT FINAL — Fieldnotes Co

Buat replika 1:1 situs Fieldnotes Co (https://fieldnotesco.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Homepage pertama kali tampil putih kosong, lalu konten ter-paint penuh | Load | Dua screenshot homepage pertama putih kosong dengan konten hadir di data halaman tetapi belum ter-paint; di pembacaan berikutnya halaman ter-paint penuh | opacity .5s (.home__cards; saat loading opacity:0) | Terverifikasi |
| 2 | Blank-white first paint di tiap sub-page sebelum konten/404 ter-paint | Load | First paint putih kosong yang sama terlihat di tiap sub-page sebelum konten atau halaman "Page not found" ter-paint | opacity .5s (.home__cards; saat loading opacity:0) | Terverifikasi |
| 3 | Indeks proyek kiri tetap (fixed) sementara feed kanan di-scroll | Scroll | Indeks proyek kiri tetap di tempat yang sama di viewport sementara feed kanan di-scroll | nav/index position:sticky di CSS | Terverifikasi |
| 4 | Baris tanggal/waktu live berubah antar pembacaan | Load | Baris tanggal/waktu berubah antar pembacaan, misalnya "New York, 07:35:02" menjadi "New York, 07:37:23" setelah reload | Tidak ditiming | Terverifikasi |
| 5 | Satu gambar besar pending dengan area abu-abu, lalu ter-paint | Load | Di satu langkah scroll pertama, satu gambar besar dilaporkan masih loading/pending dengan area abu-abu terlihat; di pembacaan berikutnya gambar sudah ter-paint | Tidak ditiming | Terverifikasi |
| 6 | Pill "Show all projects" / toggle tanpa label | Klik | Kontrol "Show all projects" dan toggle tidak diklik — perilakunya tidak terverifikasi | pill .page__button background-color .5s; toggle .nav__light__mode background-color .5s, transform .5s | BELUM terverifikasi |
| 7 | Tautan proyek di indeks kiri | Klik | Tautan proyek tidak diklik — tujuannya tidak terverifikasi | kartu indeks .nav__card__inner background-color .5s; tautan color .5s | BELUM terverifikasi |
| 8 | Tautan pill "Back to Home" di halaman 404 | Klik | Tautan "Back to Home" tidak diklik — tujuannya tidak terverifikasi | pill .page__button background-color .5s | BELUM terverifikasi |
| 9 | Tautan "Order" (Black Tote $20) di /about | Klik | Tautan "Order" tidak diklik — tujuannya tidak terverifikasi | tautan color .5s (aturan global body a di CSS) | BELUM terverifikasi |
| 10 | Filter kategori klien di /about (All, Art & Culture, Tech, Fashion, Entertainment, Hospitality, Retail, Finance, Non-profit) | Klik | Filter klien tidak diklik — perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 11 | Cookie dialog / pop-up / teks loader | Load | Tidak ada cookie dialog, consent banner, pop-up, kotak newsletter, atau teks loader yang terlihat di kunjungan ini | tidak ada elemen dialog cookie di HTML mentah (hanya fungsi getCookie di JS) | TIDAK ada |
| 12 | Footer | Load | Tidak ada footer yang terlihat — tidak ada elemen footer, baris copyright, blok alamat, daftar tautan, atau penutup di bawah homepage | tidak ada elemen <footer> di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 5 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://fieldnotesco.example — dicek terminal 27 Nov 2026, homepage 567.988 byte, CSS 6 file, total 13.876 karakter (+ 34.146 karakter <style> inline).
- Font: fk-olympikus, sf-pro-display, sf-pro-text (fonts.css 1.230 karakter).
- Warna token: #000 (51×), #e2e6e3 (34×), #007aff (17×), #fff (17×).
- Prompt box / elemen utama: tidak ada prompt box; H1 ada di HTML mentah tetapi visually-hidden ("Fieldnotes Co"); nav position:sticky; 0 <video> di HTML mentah; 357 <img>; 0 elemen <footer> di HTML mentah; tidak ada elemen dialog cookie (hanya fungsi getCookie di JS).
- Durasi & easing:

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Transisi umum | .5s | ease (tersering) | CSS |
| Kartu homepage (.home__cards) | opacity .5s | — | CSS |
| Pill (.page__button) | background-color .5s | — | CSS |
| Toggle (.nav__light__mode) | background-color .5s, transform .5s | — | CSS |
| Kartu indeks (.nav__card__inner) | background-color .5s | — | CSS |
| Tautan (global body a) | color .5s | — | CSS |
| Page enter/leave | opacity .5s | — | CSS |
| Preload | opacity .5s | — | CSS |

- Layout & mobile: breakpoint max-width 768px (47×), 656/912/1024/1280 px; radius 50% (5×), 40px (4×), 10px (4×); H1 font-size inherit (tidak ada ukuran spesifik di CSS).
- Yang BELUM TERAMATI: interval jam live (tidak ada setInterval di HTML mentah; interval ada di JS bundle, tidak terukur); durasi gambar pending saat load; durasi filter kategori klien (tidak ada aturan transition pada tombol filternya); 0 @fieldnotesco di CSS.
