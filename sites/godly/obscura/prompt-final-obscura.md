# PROMPT FINAL — VergeCloud 21

Buat replika 1:1 situs VergeCloud 21 (https://vergecloud21.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Hero fade-in on load (fade-in-up) | Load | Teks hero tidak ada di screenshot pertama lalu hadir di view berikutnya | 0,5s, ease-out | Terverifikasi |
| 2 | Starfield twinkle / drift (twinkle, drift) | Load | Titik-titik emas/putih berkedip dan bergeser pelan, posisi dan kecerahan berbeda antar screenshot | twinkle 4s, ease-in-out infinite; drift 3s / 20s, ease-in-out infinite | Terverifikasi |
| 3 | Gold radial glow pulse (pulse-glow) | Load | Glow emas di belakang headline hero dan CTA akhir; kecerahan tampak bervariasi antar capture, pulse sengaja tidak terverifikasi jelas | pulse-glow 2s / 4s, ease-in-out infinite | BELUM terverifikasi |
| 4 | Scroll-reveal section & kartu (fade-in-up) | Scroll | Section dan kartu muncul berurutan saat di-scroll ke viewport | 0,5s, ease-out | Terverifikasi |
| 5 | Logo mark orbit (orbit, orbit-outer) | Load | Titik emas kecil di logo melingkar bergerak mengelilingi cincin (posisi berbeda antar screenshot) | orbit 3s–9s, linear infinite; orbit-outer 5,4s–14,4s, linear infinite | Terverifikasi |
| 6 | Sticky header | Scroll | Header tetap di atas dalam bentuk yang sama saat halaman bergulir di bawahnya; tidak ada animasi | position:sticky (terverifikasi di CSS); tanpa nilai durasi di CSS | Terverifikasi |
| 7 | Cookie banner muncul / tetap | Load | Banner fixed di tengah bawah; tidak bergerak, tidak bergeser, tidak hilang saat scroll, reload atau ganti halaman | position:fixed (terverifikasi di CSS); tanpa nilai durasi di CSS | Terverifikasi |
| 8 | Indikator "SCROLL" dan panah "↓" | Load | Statis di setiap screenshot; tidak ada bobbing, pulsing atau gerakan lain yang terverifikasi | tidak tercatat | BELUM terverifikasi |
| 9 | Pricing highlight (MOST POPULAR, toggle MONTHLY) | Load | Kartu Strategist ber-border emas dan pill "MOST POPULAR" emas; toggle MONTHLY tampil dalam state terpilih emas; tidak ada gerakan yang terlihat | tidak tercatat | BELUM terverifikasi |
| 10 | Stats count-up pipeline | Load | Tiga statistik pipeline hanya menampilkan "—" emas di tempat angka, di semua view; tidak ada digit yang menganimasi masuk | tidak tercatat | BELUM terverifikasi |
| 11 | Loader / spinner | Load | Tidak ada loader, spinner, progress bar atau teks "loading" yang terlihat di halaman mana pun | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 4 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vergecloud21.example — dicek terminal 28 Nov 2026, homepage 195.188 byte, CSS 2 file, total 125.683 karakter.
- Font: DM Sans (sans) + Playfair Display (serif, untuk italic emas). File woff2: 2a65768255d6b625-s.p.14by5b4al-y~f.woff2, 5c285b27cdda1fe8-s.p.0yo6-5yoeeudq.woff2.
- Warna token: emas #d4a853 (50x di CSS), latar #0a0a0f, kartu #16161a, teks #e8e4dd, abu #9a9590 / #5a5550 / #3a3530, putih #fafafa.
- Prompt box / elemen utama: tidak tercatat — tidak ada prompt box / form utama di homepage. Elemen utama: H1 tidak ditemukan di HTML mentah (di-render JS); container max-w-[1200px]; grid 1 kolom HP / md:2–3 / lg:3.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Hero fade-in / scroll-reveal (fade-in-up) | 0,5s | ease-out | CSS |
  | Starfield twinkle | 4s (var --duration, default 4s) | ease-in-out infinite | CSS |
  | Starfield drift | 3s / 20s | ease-in-out infinite | CSS |
  | Gold glow pulse (pulse-glow) | 2s / 4s | ease-in-out infinite | CSS |
  | Logo orbit (orbit) | 3s–9s | linear infinite | CSS |
  | Logo orbit-outer | 5,4s–14,4s | linear infinite | CSS |
  | Oracle shimmer | 3s | ease-in-out infinite | CSS |
  | Spin slow / spin-reverse | 60s / 45s | linear infinite | CSS |
  | Transisi default | 150ms (--default-transition-duration:.15s) | ease | CSS |
  | Kelas durasi Tailwind | 100 / 150 / 200 / 300 / 400 / 500 / 700ms | tidak tercatat | CSS |
  | Easing tersering | — | ease (15x), ease-in-out (12x), cubic-bezier(.4, 0, .2, 1), cubic-bezier(.16,1,.3,1) | CSS |
- Layout & mobile: container max-w-[1200px] (juga 1000px / 800px / 720px / 700px / 600px / 500px / 400px); grid 1 kolom HP / md:2 / md:3 / md:4 / lg:3; breakpoint 40rem (640px) / 48rem (768px) / 64rem (1024px) / 80rem (1280px) / 96rem (1536px); radius tersering 24px / 30px / 23px; font-size terbanyak 16px lalu 52px / 32px / 28px; prefers-reduced-motion: 0 aturan.
- Yang BELUM TERAMATI: H1 tidak ada di HTML mentah (di-render JS, class H1 tidak terukur); teks cookie tidak ada di HTML mentah (di-render JS); durasi animasi indikator "SCROLL" dan panah "↓" (tidak ada di CSS yang terambil); durasi highlight pricing (tidak ada di CSS yang terambil); angka statistik pipeline (hanya garis "—" di observasi, tidak ada nilai di HTML mentah).

## GENERATION PROMPT

Bangun replika VergeCloud 21 dari spesifikasi di atas, memakai nilai terminal di atas untuk durasi/easing dan layout. Semua copy dari spesifikasi, bukan dari ringkasan prompt ini.
