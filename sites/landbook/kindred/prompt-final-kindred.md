# PROMPT FINAL — Kestrel Works 19

Buat replika 1:1 situs Kestrel Works 19 (https://kestrelworks19.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header transparan/teks putih di atas hero menjadi putih solid/teks hitam saat scroll | Scroll | Header transparan dengan teks putih di atas hero; setelah scroll menjadi putih solid dengan teks hitam; header tetap di atas di setiap screenshot | header transition warna/latar 300ms; perubahan header scroll-driven (top-nav-below-banner, animation-timeline:scroll(root)) | Terverifikasi |
| 2 | Placeholder abu-abu terisi foto saat scroll/reload | Scroll / Reload | Hero awalnya kotak abu polos dan logo "As seen in" serta foto kartu rumah berupa placeholder abu; setelah scroll dan reload terisi foto | placeholder-animation 0,3 detik ease-out forwards; skeleton-shimmer (placeholder abu-abu) | Terverifikasi |
| 3 | Cookie dialog muncul setelah scroll pertama, muncul lagi di tiap tab baru | Scroll / Load | Dialog cookie muncul di kanan bawah setelah langkah scroll pertama, dibiarkan terbuka, dan muncul lagi tanpa ditutup di tiap tab yang baru dibuka | tidak ada elemen cookie dialog di HTML mentah (di-render JS; hanya pengecekan cookie di JS) | Terverifikasi |
| 4 | Navigasi carousel testimoni (to previous slide / to next slide) | Klik | Kontrol carousel terlihat; carousel TIDAK dinavigasi — isi slide lain tidak terverifikasi | tidak ada autoplay/interval di HTML mentah | BELUM terverifikasi |
| 5 | Interaksi kalkulator harga (ganti kota / jumlah malam) | Klik | Kalkulator TIDAK diubah — hanya contoh default New York 5 malam yang terlihat | kalkulator di-render JS (teks "Estimated cost" tidak ada di HTML mentah) | BELUM terverifikasi |
| 6 | Alur "Is my home a fit?" | Klik | Tombol TIDAK diklik — alurnya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Jawaban FAQ selain pertanyaan penyewa pertama | Klik | Hanya jawaban pertanyaan pertama yang terlihat lengkap; jawaban lain tidak terverifikasi | FAQ accordion-in 0,5 detik | BELUM terverifikasi |
| 8 | Tujuan strip "Newly launched: The Empty Nesters Circle" | Klik | Strip TIDAK diklik — tujuannya tidak terverifikasi | strip di-render JS (label hanya ada di data i18n JSON, bukan elemen HTML) | BELUM terverifikasi |
| 9 | Tujuan kontrol "Download the app" di footer | Klik | Kontrol TIDAK diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Loader / spinner | Load | Tidak ada spinner, layar loader, atau pop-up lain yang terlihat | tidak ada elemen loader di HTML mentah | TIDAK ada |
| 11 | Pop-up selain cookie dialog | Load / Scroll | Tidak ada pop-up lain yang muncul | tidak ada elemen pop-up lain di HTML mentah (selain cookie dialog yang di-render JS) | TIDAK ada |
| 12 | Carousel testimoni bergerak otomatis | Load | Tidak ada gerakan carousel, animasi hitung, atau gerakan lain yang jelas terlihat berubah antar screenshot | tidak ada autoplay/interval di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 6 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kestrelworks19.example — dicek terminal 27 Nov 2026, homepage 353.354 byte, CSS 2 file, total 448.771 karakter (0mmb9n9lrxmwt.css 447.613; 3gj5gbsilh3qv.css 1.158) + 1 blok <style> inline.
- Font: Diatype (diatype_regular-s.p.woff2; Diatype Semibold), Otto (H1, font-otto).
- Warna token: latar #f6f5f3, cokelat #97826d, teks #141414, hijau #559362.
- Elemen utama: header `<header class="w-full transition-[color,background-color,border-color,opacity] duration-300 relative bg-transparent text-inverse opacity-0">`. H1 `.header-2xl` font-size calc(4rem * .625) = 40px / `lg:text-[55px]` (55px desktop), `leading-[1.1]`, font-otto.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Default transition | 150ms | (default) | `--default-transition-duration:.15s`; duration classes 100–4000ms |
  | Header (warna/latar) | 300ms | (default) | `transition-[color,background-color,border-color,opacity] duration-300` di elemen header |
  | Perubahan header saat scroll | scroll-driven, tanpa durasi waktu | linear | `animation:linear both top-nav-below-banner;animation-timeline:scroll(root);animation-range:0px var(--top-banner-height)` |
  | Placeholder gambar | 0,3 detik | ease-out forwards | `animation:.3s ease-out forwards placeholder-animation` (13 pemakaian placeholder/skeleton di HTML mentah) + `skeleton-shimmer` |
  | FAQ accordion | 0,5 detik | (default) | `animation:.5s accordion-in` (5 pemakaian di HTML mentah) |
  | Modal (masuk/keluar) | 0,5 detik / zoom 0,6 detik | (default) | `animation:.5s both modalSlideInUp/Left/Right`, `.6s both modalZoomIn/Out` — 0 pemakaian `modalSlideInUp` di HTML mentah homepage |
  | Strip member-types (marquee) | 20 detik (default) | linear infinite | `.animate-marquee{animation:marquee var(--marquee-duration,20s) linear infinite}` |
  | Kursor ketik (caret blink) | 1,2 detik | ease-out infinite | `animation:1.2s ease-out infinite caret-blink` |
  | Pesan chat | 0,22 detik | cubic-bezier(.2,.8,.2,1) | `animation:.22s cubic-bezier(.2,.8,.2,1) both chat-msg-in` |
  | Video (member-types + testimoni) | tanpa autoplay | — | 8 `<video muted playsInline loop preload="none" class="... animate-fast opacity-0">` tanpa atribut autoplay di HTML mentah |
- Layout & mobile: breakpoint 400/640/768/1023/1280/1440/1600/1920px; radius 9999px (pill); `prefers-reduced-motion:reduce` 6 aturan.
- Yang BELUM TERAMATI: durasi kalkulator harga (di-render JS — teks "Estimated cost" tidak ada di HTML mentah); alur "Is my home a fit?" (tidak ada durasi di CSS); strip "Newly launched: The Empty Nesters Circle" (di-render JS — label hanya ada di data i18n JSON, bukan elemen HTML); cookie dialog (di-render JS — 0 elemen cookie di HTML mentah, hanya pengecekan `cookie.split` di JS); tombol "Download the app" (tanpa durasi di CSS).
- Temuan penting (dicatat, tidak diubah sepihak): 8 video loop+muted+playsInline tanpa autoplay terverifikasi (konsisten dengan observasi "tidak ada video autoplay"). Cookie dialog tidak ada sebagai elemen di HTML mentah — kemunculannya setelah scroll pertama berasal dari JS.
