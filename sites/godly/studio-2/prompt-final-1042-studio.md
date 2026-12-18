# PROMPT FINAL — 1042-studio

Buat replika 1:1 situs 1042-studio (https://camberdesignlab.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Homepage load entrance (wordmark spread) | Load | Wordmark "TEN FORTY TWO" mulai terpecah/rapat di layar putih lalu menyebar ke header yang renggang, sementara gambar hero dan teks muncul | tanpa aturan transition/animation di CSS inline; gerakan digerakkan Framer Motion JS; tanpa nilai durasi di CSS | Terverifikasi |
| 2 | Sticky header | Scroll | Bar TEN / FORTY / TWO® / Store tetap di atas viewport sepanjang scroll, termasuk di footer | tanpa aturan transition di CSS inline; tanpa nilai durasi di CSS | Terverifikasi |
| 3 | Scroll-linked gallery change | Scroll | Gambar besar kanan berganti ke gambar proyek berikutnya saat halaman di-scroll (perubahan bergaya slide/crossfade; gradasi gelap di bawah gambar hadir sepanjang waktu), counter kiri bawah naik satu (contoh 7 — 38 ke 8 — 38) | tanpa aturan transition/animation di CSS inline; gerakan digerakkan Framer Motion JS; tanpa nilai durasi di CSS | Terverifikasi |
| 4 | Left-column reveal on scroll | Scroll | Tiap section homepage (philosophy, what we do, projects, clients, awards, footer) tampil bergiliran saat kolom kiri bergulir ke atas; gambar kanan tetap di tempat sementara teks kiri bergerak | tanpa aturan transition/animation di CSS inline; gerakan digerakkan Framer Motion JS; tanpa nilai durasi di CSS | Terverifikasi |
| 5 | Gallery loop | Scroll | Setelah gambar 34 counter kembali ke "1 — 38" dan galeri mulai lagi dari awal, bukan berhenti | tanpa aturan transition/animation di CSS inline; gerakan digerakkan Framer Motion JS; tanpa nilai durasi di CSS | Terverifikasi |
| 6 | Cursor-following label | Hover | Pill hitam kecil bertuliskan "Tell us what you want tomorrow" muncul di posisi kursor di atas galeri kanan di beberapa screenshot (contoh di atas gambar "Drams" dan "EKD"), dan tidak ada di screenshot lain — mengikuti pointer di atas gambar | label tidak ada di HTML mentah; tanpa aturan transition/animation di CSS inline | Terverifikasi |
| 7 | 404 entrance animation | Load | Di /blog, /contact dan /careers capture pertama hampir putih kosong (hanya "TEN" / wordmark yang fade-in samar), lalu sesaat kemudian digit raksasa "404" dan teks "Oh no" kiri bawah sudah bergeser/naik dan fade ke tempatnya; /pricing dan /about sudah settle di capture pertama | tanpa aturan transition/animation di CSS inline; gerakan digerakkan Framer Motion JS; tanpa nilai durasi di CSS | Terverifikasi |
| 8 | Counter auto-advance (kemungkinan) | Load | Counter "3 — 38" di satu view dan "4 — 38" di view berikutnya tanpa scroll di antaranya, jadi galeri mungkin juga maju sendiri — atau dua view itu mengangkangi langkah scroll; tidak dapat dibedakan | tidak tercatat | BELUM terverifikasi |
| 9 | Loader / spinner | Load | Tidak ada spinner, persentase, progress bar atau ikon loading yang terlihat | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 7 gerakan. Belum teramati: 1 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://camberdesignlab.example — dicek terminal 28 Nov 2026, homepage 322.144 byte, CSS 0 file eksternal, inline <style> di homepage total 103.068 karakter (situs Framer, tanpa file CSS eksternal).
- Font: "PP Neue Montreal Medium" (headline hero, --framer-font-family), Inter / Inter Variable, Aspekta Variable.
- Warna token: teks #121212 (11x), latar #fbfaf8, abu #8f8f8f / #6b6b6b / #fcfcfc.
- Prompt box / elemen utama: tidak tercatat — tidak ada prompt box / form utama di homepage. Elemen utama: headline hero "We design for tomorrow" adalah elemen <p> (teks biasa, font PP Neue Montreal Medium, line-height 22px); H1 struktural adalah potongan wordmark "TEN" / "FORTY" / "TWO" (terkonfirmasi di HTML mentah, masing-masing di dalam <h1>).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Semua gerakan (load entrance, gallery change, reveal, loop, 404 entrance) | tidak tercatat — 0 aturan transition, 0 animation, 0 @camberdesignlab di 103.068 karakter CSS inline | tidak tercatat | CSS inline homepage |
  | Transisi default | tidak tercatat | ease (2x, satu-satunya easing di CSS inline) | CSS inline homepage |
  | Gerakan digerakkan JS | Framer Motion (motion.CpBQBV41.mjs dimuat via modulepreload) — durasi ada di JS, bukan di CSS | tidak tercatat | HTML mentah |
- Layout & mobile: breakpoint 810px dan 1200px (mobile ≤809.98px / tablet 810–1199.98px / desktop ≥1200px); font-size terbanyak 18px (42x), lalu 8px, 24px, 16px, 12px; line-height terbanyak 22px (61x); prefers-reduced-motion: 0 aturan; border-radius: tidak ada di CSS inline.
- Yang BELUM TERAMATI: durasi semua animasi (tidak ada nilai durasi di CSS; gerakan digerakkan Framer Motion JS); ukuran font headline hero (properti --framer-font-size tidak ditemukan di sekitar elemen headline di HTML mentah); label kursor "Tell us what you want tomorrow" tidak ada di HTML mentah (di-render JS); apakah galeri auto-advance (tidak ada nilai interval di CSS/HTML mentah).

## GENERATION PROMPT

Bangun replika 1042-studio dari spesifikasi di atas, memakai nilai terminal di atas untuk durasi/easing dan layout. Semua copy dari spesifikasi, bukan dari ringkasan prompt ini.
