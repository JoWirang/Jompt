# PROMPT FINAL — Kopi Senja Press

Buat replika 1:1 situs Kopi Senja Press (https://kopisenjapress.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Loader "LOADING ..." lalu hero muncul | Load | Load pertama dan reload sama-sama diawali layar loader putih polos "LOADING ..." lalu hero muncul | loader .overlay-black fixed, fade-out opacity 0.5 detik ease-out; titik loading dotBlink 1.4 detik infinite (delay .2/.4 detik) | Terverifikasi |
| 2 | Pinned statement berubah kata per kata saat scroll | Scroll | Section statement panjang berubah kata per kata antar langkah scroll 0,7 layar, dengan area putih kosong yang luas di antara frasa yang terlihat | teks statement tidak ada di HTML mentah (di-render JS React); tidak ada animation-timeline/scroll-driven di CSS | Terverifikasi |
| 3 | Logo klien tersebar berubah posisi/sudut | Scroll | Logo di section trusted-by tampak tersebar di posisi/sudut berbeda antar screenshot | .logoMarquee display:none di CSS; .rfm-marquee tidak ada di HTML mentah (di-render JS) | Terverifikasi |
| 4 | Heading "LET'S GET IN TOUCH" huruf tersebar lalu rapi | Scroll | Huruf heading tampak tersebar dan bergeser di screenshot tengah scroll, lalu rapi sebagai heading lurus | heading tidak ada di HTML mentah (di-render JS React) | Terverifikasi |
| 5 | Header pill sticky | Scroll | Header pill putih tetap terlihat di atas di setiap screenshot scroll | header .main-navbar position:fixed top:16px (bukan sticky); tautan nav inline transition:color 0.3s ease | Terverifikasi |
| 6 | Blok game "READY TO BREAK UP WITH YOUR COPIER?" muncul | Load | Blok game ada di page text ("READY TO BREAK UP WITH YOUR COPIER?", tombol "LET'S PLAY!", tombol "CLOSE") tapi tidak pernah terlihat di screenshot — kapan/bagaimana muncul tidak terverifikasi | blok game tidak ada di HTML mentah homepage | BELUM terverifikasi |
| 7 | Jawaban FAQ selain yang pertama | Klik | Pertanyaan FAQ selain yang pertama tidak diklik — jawabannya tidak terverifikasi | ikon accordion .uk-accordion-icon transition .3s transform; konten tanpa durasi transisi di CSS | BELUM terverifikasi |
| 8 | Tab Lease / Buy / Rent | Klik | Tab Lease/Buy/Rent tidak diklik — perilakunya tidak terverifikasi | 'LEASE IT' tidak ada di HTML mentah (tab di-render JS) | BELUM terverifikasi |
| 9 | Tujuan tautan header (Features, Services, About, Pricing, Copier Match™) | Klik | Tautan header tidak diklik — tujuannya tidak terverifikasi | tautan header inline transition:color 0.3s ease | BELUM terverifikasi |
| 10 | Gambar Guarantee pending lalu termuat | Load | Satu gambar di section Guarantee dilaporkan pending pada satu langkah scroll; dua foto handshake di area itu tetap terlihat di screenshot; status akhirnya tidak terverifikasi dari satu pengecekan itu | gambar section Guarantee loading='lazy' di HTML mentah; tanpa durasi animasi di CSS | BELUM terverifikasi |
| 11 | Cookie dialog | Load | Tidak ada cookie dialog yang terlihat | tidak ada elemen cookie di HTML mentah; 0 'cookie' di CSS | TIDAK ada |
| 12 | Video hero | Load | Tidak ada foto copier atau video yang terlihat di hero | 0 <video> di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 5 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kopisenjapress.example — dicek terminal 27 Nov 2026, homepage 82.572 byte, CSS 1 file, total 55.021 karakter (React SPA; sebagian besar konten di-render JS, tidak ada di HTML mentah).
- Font: Helvetica Neue (Roman/Medium/Bold, woff2) + Helvetica Neue Light + Helvetica Now Display Extra Bold.
- Warna token: lime #c9fe6e, hitam #121212/#110e0e, merah #c72a09, abu #97979b, border #dbdbdb, latar #f1f1f1.
- Prompt box / elemen utama: header .main-navbar position:fixed top:16px; loader .overlay-black position:fixed inset:0; H1 hero .main-text h1 80px.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Loader fade-out | opacity 0.5s | ease-out (.overlay-black) | CSS |
  | Titik loading | dotBlink 1.4s | infinite (delay .2/.4 detik) | CSS |
  | Scribble | flipScribble 0.2s | infinite steps(1) | CSS |
  | Tautan nav | color 0.3s | ease (inline) | HTML mentah |
  | Ikon accordion FAQ | transform 0.3s | (.uk-accordion-icon) | CSS (UIkit) |
  | Tombol bouncy | box-shadow 0.2s, scale 0.85s | cubic-bezier(.4,0,.2,1) / linear | CSS |
  | Transisi umum | 0.1–0.5s | ease | CSS |
- Layout & mobile: H1 hero 80px desktop / 63px ≤1063px / 40px ≤600px (53px bila viewport pendek); breakpoint max-width 1048/1063/800/768/600/536px; radius tersering 16px/8px (6×); font-size tersering 16px (22×).
- Yang BELUM TERAMATI: durasi statement pinned (teks tidak ada di HTML mentah, di-render JS); durasi logo marquee (.logoMarquee display:none; .rfm-marquee tidak ada di HTML mentah); durasi heading "LET'S GET IN TOUCH" (tidak ada di HTML mentah); durasi tab Lease/Buy/Rent (tidak ada di HTML mentah); durasi muncul blok game (tidak ada di HTML mentah); durasi konten accordion FAQ (ikon terukur, konten tanpa durasi di CSS).
