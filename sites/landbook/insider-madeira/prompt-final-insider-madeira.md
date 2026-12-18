# PROMPT FINAL — Pica Collective Press

Buat replika 1:1 situs Pica Collective Press (https://picacollectivepress.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header tetap di atas saat scroll | Scroll | Header "Pica Collective Press" tetap terlihat di atas di setiap screenshot scroll | navbar position:fixed di CSS (inset 0% 0% auto); tanpa transisi | Terverifikasi |
| 2 | Section "A Day with Pica Collective Press" dan panel destinasi bergerak horizontal saat scroll vertikal | Scroll | Section horizontal-scroll bergerak menyamping saat scroll vertikal; beberapa langkah scroll 0,7 layar dibutuhkan untuk melewatinya | gerakan horizontal scroll-driven (JS/Webflow IX, tanpa durasi di CSS); panel destinasi: flex-grow 0.72 detik + gambar transform 1 detik cubic-bezier(.22,1,.36,1) saat expand | Terverifikasi |
| 3 | Langkah pertama "How We Plan Your Perfect Trip" tampil hitam solid | Load | Langkah "Personalised Consultation" ditampilkan hitam solid sementara langkah lain abu pucat; tidak ada perubahan highlight antar capture | tidak ada aturan transisi/highlight langkah di CSS | Terverifikasi |
| 4 | Gambar termuat progresif (abu/hitam lalu foto) | Scroll | Beberapa gambar besar awalnya kotak abu/hitam lalu menampilkan foto setelah di-scroll ke view — foto CTA cliff dan foto galeri termuat dengan cara ini | tidak ada transisi fade pada gambar di CSS (kelas .wtg-img opacity .8s ada tapi 0 pemakaian di homepage) | Terverifikasi |
| 5 | Grafik tanda seru 404 termuat (pending lalu tampil) | Load | Grafik tanda seru halaman 404 masih loading saat /pricing dibuka, lalu tampil di tab 404 berikutnya | Tidak ditiming | Terverifikasi |
| 6 | Foto hero | Load | Tidak ada foto atau video hero yang terlihat; latar hero abu pucat/krem di setiap capture — tidak dapat dipastikan apa yang seharusnya tampil | hero BUKAN foto — 1 <video> autoplay+loop+muted+playsinline (hero.mp4) di HTML mentah | BELUM terverifikasi |
| 7 | Foto panel Pica Collective Press dan Açores | Load | Kedua panel destinasi tetap placeholder abu di setiap capture; hanya alt text yang memastikan subjeknya | gambar panel transform 1 detik cubic-bezier(.22,1,.36,1); panel flex-grow 0.72 detik cubic-bezier(.22,1,.36,1) | BELUM terverifikasi |
| 8 | Foto panel "A Day with Pica Collective Press" 10:00, 16:00, 20:00 | Load | Ketiga panel menunjukkan kotak hitam/abu saat capture; fotonya tidak dapat dipastikan (hanya foto 06:00 sailing sunrise yang tampil jelas) | panel 10:00/16:00/20:00 adalah <video> autoplay+loop+muted+playsinline di HTML mentah (bukan foto) | BELUM terverifikasi |
| 9 | Tile "Why work with Pica Collective Press" (ikon final atau placeholder) | Load | Tile menampilkan ubin beige dengan ikon garis kecil; tidak dapat dipastikan apakah itu ikon final atau placeholder | tidak ada transisi pada kartu why di CSS (.why-card tanpa transition) | BELUM terverifikasi |
| 10 | Loader / animasi loading | Load | Tidak ada loader atau animasi loading yang terlihat | 0 elemen loader di HTML mentah; spin 0.8 detik di CSS hanya spinner lightbox Webflow | TIDAK ada |
| 11 | Cookie dialog / banner | Load | Tidak ada cookie dialog, consent banner, atau pop-up yang terlihat selama kunjungan | elemen #cookie-banner ada di HTML (class is-hidden, display:none); position:fixed bottom 1.5rem; tanpa transisi di CSS | TIDAK ada |
| 12 | Pop-up | Load / Scroll | Tidak ada pop-up yang terlihat | 2 modal ada di HTML (form-modal, login-modal), display:none, tanpa transisi di CSS; bukan pop-up yang muncul saat observasi | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 4 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://picacollectivepress.example (redirect dari picacollectivepress.example) — dicek terminal 27 Nov 2026, homepage 249.297 byte, CSS 1 file, total 195.323 karakter (Webflow shared).
- Font: GT Super Display (H1/serif) / PP Mori (sans).
- Warna token: --base-color-brand--black #201f1d, --base-color-brand--white white, --base-color-brand--beige #f1ede5, #f9f9f9.
- Prompt box / elemen utama: tidak ada prompt box; hero H1 .home-hero-h1 "Your Exclusive Gateway to Portugal's Atlantic Islands"; navbar .navbar position:fixed.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Panel destinasi (flex-grow/flex-basis) | 0,72 detik | cubic-bezier(.22,1,.36,1) | CSS |
  | Gambar panel destinasi (transform) | 1 detik | cubic-bezier(.22,1,.36,1) | CSS |
  | Detail panel destinasi (opacity/transform/max-height) | 0,35 detik / 0,6 detik / 0,6 detik | cubic-bezier(.22,1,.36,1) | CSS |
  | Gambar .wtg-img (opacity) | 0,8 detik | — | CSS (0 pemakaian di homepage) |
  | Spinner lightbox | 0,8 detik | linear infinite | CSS (Webflow) |
  | Transisi generik (background/color) | 0,1–0,6 detik | ease-in-out | CSS |
- Layout & mobile: breakpoint max-width 767 / 991 / 479 px; H1 3.375em (54px) desktop / 2.5625rem (41px) mobile; navbar position:fixed (inset 0% 0% auto), tanpa transisi; radius tersering 100%/50% (lingkaran).
- Yang BELUM TERAMATI: durasi gerakan horizontal scroll (scroll-driven JS/Webflow IX, tanpa durasi di CSS); mekanisme pemuatan grafik 404 (halaman 404 tidak diinspeksi); elemen "Verifying..." (0 kemunculan di HTML mentah, di-render JS); nama media outlet di /about; foto panel Pica Collective Press/Açores sebagai foto vs video (panel memakai gambar .home-destination-image; video yang ada di HTML adalah hero + panel "A Day with Pica Collective Press").
