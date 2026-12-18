# PROMPT FINAL — Kopi Senja 84

Buat replika 1:1 situs Kopi Senja 84 (https://kopisenja84.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | H1 hero reveal (kosong lalu muncul) | Load | Area H1 kosong abu-abu terang di capture pertama; di capture berikutnya H1 terlihat dengan baris kedua abu-abu mid-reveal | H1 split per-kata visibility:hidden inline, reveal digerakkan JS; durasi reveal tidak ada di CSS | Terverifikasi |
| 2 | Counter "Capital deployed so far" naik selama kunjungan | Load | Angka counter "$7,083,700,000" saat load pertama, naik selama kunjungan (mis. "$7,083,700,297" setelah reload); digit tumpang-tindih saat menganimasi | counter number-flow (JS web component); durasi count-up tidak ada di CSS | Terverifikasi |
| 3 | Seksi underwriting pinned — langkah maju saat scroll | Scroll | Seksi tetap pinned saat scroll; scroll berulang memajukan indikator "Step1of3" → "Step2of3" → "Step3of3" alih-alih langsung lewat | 0 animation-timeline di CSS; seksi pinned digerakkan JS (scroll), tanpa durasi di CSS | Terverifikasi |
| 4 | Teks CTA akhir kadang tidak ter-render | Load | Pita gradien biru CTA akhir terlihat tanpa teks di satu capture, konsisten dengan animasi reveal yang sama seperti hero | reveal teks CTA digerakkan JS (sama seperti hero); durasi tidak ada di CSS | Terverifikasi |
| 5 | Cookie dialog muncul saat scroll | Scroll | Cookie dialog ada di page sejak awal tetapi tidak terlihat di screenshot pertama; pertama terlihat saat scroll di tahap FAQ, sebagai kartu putih kecil kiri bawah | 0 'We use cookies' di HTML mentah (dialog diinjeksikan JS; 10 kemunculan 'cookie' hanya atribut disable-cookies + tautan kebijakan) | Terverifikasi |
| 6 | Isi panel preview produk hero (video / gambar / interaktif) | Load | Area preview panel onboarding tampil sebagai kotak putih besar kosong dengan tanda sudut kecil — apakah video, gambar, atau preview interaktif tidak terverifikasi dari capture | panel preview = 1 <mux-player> autoplay='muted', fade opacity 200ms ease-out (transition-duration 400ms); 8 <video> muted+loop+playsInline tanpa autoplay | BELUM terverifikasi |
| 7 | Wording lengkap kutipan testimoni homepage dan /contact-us | Load | Page text memotong kutipan testimoni — wording lengkap tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Deskripsi langkah underwriting 01 dan 03 | Load | Deskripsi langkah 01 berakhir "…assess your business perform" dan langkah 03 diawali kalimat yang terpotong — wording lengkap tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Isi grid foto careers | Load | Sebagian besar foto grid WayCon masih hitam / loading saat capture — isinya tidak terverifikasi selain alt text | Tidak ditiming | BELUM terverifikasi |
| 10 | Keadaan akhir H1 setelah animasi di /products dan /careers | Load | H1 kosong di capture pertama dan hanya terlihat di capture homepage berikutnya — keadaan akhir render di /products dan /careers tidak tertangkap | Tidak ditiming | BELUM terverifikasi |
| 11 | Loader / splash screen | Load | Tidak ada loader atau loading screen yang terlihat; halaman langsung tampil | 0 'loader' di HTML mentah maupun CSS | TIDAK ada |
| 12 | Pop-up / modal | Load / Scroll | Tidak ada pop-up lain selain cookie dialog | 0 <dialog> di HTML mentah; tidak ada elemen pop-up selain cookie dialog | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 5 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kopisenja84.example — dicek terminal 27 Nov 2026, homepage 749.036 byte, CSS 2 file Next.js (total 520.312 karakter).
- Font: BBHHegarty, KTFCompact, Inter (body/heading via var --font-body/--font-sans).
- Warna token: #001eff (biru), #fe634d (oranye-merah), #0d0d0d, #0c0d0d, #e5e6e6, #000, #fff.
- Prompt box / elemen utama: H1 `.text-ds-heading-h3` 32px / md `.text-ds-display-sm` 48px / lg `.text-ds-display-md` 64px, max-w-[1280px]; header `<header>` position:fixed, h 68px (lg 72px), transition background/border/backdrop-filter 200ms ease-out; counter memakai komponen number-flow-react (JS); announcement bar gradient biru-ungu-pink-oranye.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Hero preview video (mux-player) | fade 200ms ease-out, transition-duration 400ms | ease-out | HTML inline (wf-mux-player autoplay='muted', onboarding step 1) |
  | Video kartu customer (8 <video>) | tanpa autoplay di markup | muted+loop+playsInline, preload none | HTML |
  | Values marquee | 22 / 45 / 55 / 60 / 65 / 80 / 90 detik | linear infinite (beberapa reverse) | CSS (values-marquee) |
  | Logo marquee (wf-marquee-left/right) | 60 detik | linear infinite | CSS |
  | Live indicator pulse | 2 detik | cubic-bezier(.77,0,.175,1) infinite | CSS |
  | Play ring | 2,4 detik | ease-out infinite | CSS |
  | Ping | 1 detik | cubic-bezier(0, 0, .2, 1) infinite | CSS (--animate-ping) |
  | Spend-key (ilustrasi) | 320ms | cubic-bezier(.4,0,.2,1) | CSS (spend-key-ink/press/shadow) |
  | Confetti fade (funding eligibility) | 2,4 detik | ease-out forwards | CSS |
  | Shimmer | 1,6 detik | infinite | CSS |
  | Header transition | 200ms | ease-out | HTML (header fixed) |
  | Default transition | 150ms | (--default-transition-duration:.15s) | CSS |
  | Durasi umum | 120/150/180/200/240/300/400/500/700/900/1200ms | ease / cubic-bezier(0,0,.2,1) / cubic-bezier(.4,0,.2,1) | CSS (duration classes) |
- Layout & mobile: H1 32px HP / 48px md / 64px lg; container max-w 1280px; breakpoint min-width 375/416/624/768/1024/1056/1280/1440/1680px; radius tersering 200px (pill), 12px, 16px; prefers-reduced-motion 103 kemunculan (8 aturan @kopisenja84).
- Yang BELUM TERAMATI: 0 'We use cookies' / 0 'Deny All' di HTML mentah (cookie dialog diinjeksikan JS); 0 'loader' di HTML mentah maupun CSS; 0 <dialog> di HTML mentah; 0 animation-timeline di CSS (seksi underwriting pinned digerakkan JS scroll, tanpa durasi di CSS); durasi reveal H1 dan CTA akhir tidak ada di CSS (H1 split per-kata visibility:hidden inline, reveal JS); durasi count-up counter tidak ada di CSS (number-flow JS); durasi accordion FAQ tidak ada di CSS (0 kemunculan radix-accordion).
