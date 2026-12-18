# PROMPT FINAL — vantagegridone.example

Buat replika 1:1 situs vantagegridone.example (https://vantagegridone.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header sticky | Scroll | Header tetap terlihat di atas viewport di setiap langkah scroll, latar putih, tanpa perubahan ukuran/warna/isi | header .hdr sticky tanpa transisi di CSS | Terverifikasi |
| 2 | Dialog cookie tampil di semua halaman | Load | Kartu putih kanan-bawah "We value your privacy" muncul di setiap halaman dan tab, juga setelah reload | masuk .28s cubic-bezier(.22,1,.36,1); keluar .2s cubic-bezier(.23,1,.32,1) | Terverifikasi |
| 3 | Accordion modul "Core HR" — "People directory" expanded default | Load | "People directory" tampil expanded secara default; 5 modul lain collapsed | .taito-collapsible .4s cubic-bezier(.215,.61,.355,1) | Terverifikasi |
| 4 | FAQ homepage — jawaban pertama expanded default | Load | Jawaban pertanyaan pertama tampil terbuka; 9 jawaban lain collapsed | .taito-collapsible .4s cubic-bezier(.215,.61,.355,1) | Terverifikasi |
| 5 | Carousel kartu "Why vantagegridone.example" (Previous/Next card) | Klik | Tombol "Previous card" / "Next card" TIDAK diklik — pergantian kartu tidak terverifikasi | scroll-snap carousel tanpa transisi/animasi di CSS | BELUM terverifikasi |
| 6 | Carousel quote pelanggan (Previous/Next quote) | Klik | Quote 1 dari 5 terlihat; quote 2–5 TIDAK dibuka — tidak terverifikasi | toggle visibilitas .tq-card via data-on; transisi tidak ditemukan di CSS | BELUM terverifikasi |
| 7 | Dropdown header "Product" / "Solutions" | Klik | Dropdown TIDAK dibuka — isinya tidak terverifikasi | masuk .28s cubic-bezier(.22,1,.36,1); keluar .2s cubic-bezier(.23,1,.32,1); geser 13rem | BELUM terverifikasi |
| 8 | Baris integrations tampak seperti marquee horizontal | Load / Scroll | Baris melampaui tepi kanan (Gmail terpotong sebagian); gerak marquee TIDAK teramati — hanya tampilan | bukan marquee di CSS (.logos/.logo-grid tanpa animasi; grid statis) | BELUM terverifikasi |
| 9 | FAQ jawaban 2–10 (homepage) dan 2–9 (/pricing) | Klik | Jawaban TIDAK dibuka — tidak terverifikasi | .taito-collapsible .4s cubic-bezier(.215,.61,.355,1) | BELUM terverifikasi |
| 10 | Loader / splash screen | Load | Tidak ada loader, spinner, atau layar loading yang terlihat | tidak ada elemen loader di HTML mentah | TIDAK ada |
| 11 | Pop-up / modal lain | Load / Scroll | Tidak ada pop-up/modal selain dialog cookie | tidak ada elemen dialog/modal di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 5 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://vantagegridone.example — diunduh 27 Nov 2026 via curl (homepage 203.473 byte; 3 file CSS, total 200.490 karakter: BaseLayout.2TyhS37V.css 150.002, index.CIm17j76.css 19.689, product.BpFtSVMp.css 30.799; plus 4 blok <style> inline di HTML). Tidak ada blokir.

Font: Geist (sans utama) + Reckless (serif display); file woff2 /_astro/fonts/0ecf16e8545994b8.woff2 dan da2a69959b361cc6.woff2. H1 hero (#hero-h, class .t-hero .t-trim): fluid type --step-5 clamp(2.4883rem, 2.1734rem + 1.3999cqi, 3.4332rem) / --step-6 clamp(2.986rem, 2.5508rem + 1.9341cqi, 4.2915rem).

Warna token: latar #f7f7f1, teks gelap #1f2423 dan hijau gelap #14302a; aksen lewat variabel tema (activate-green, coral-300, amplify-yellow) — nilai hex tidak terurai dalam inspeksi ini.

Elemen utama: header .hdr sticky tanpa transisi di CSS. Default transition 150ms. Cookie consent #cookie-consent (8 kemunculan di HTML): masuk .28s cubic-bezier(.22,1,.36,1), keluar .2s cubic-bezier(.23,1,.32,1), opsi expand .22s. Accordion .taito-collapsible (48 kemunculan di HTML, dipakai Core HR dan FAQ): --taito-collapsible-duration .4s, --taito-collapsible-ease cubic-bezier(.215,.61,.355,1); konten grid-template-rows + opacity .4s. Dropdown nav .taito-nav__content: masuk .28s cubic-bezier(.22,1,.36,1), keluar .2s cubic-bezier(.23,1,.32,1), geser --taito-nav-slide 13rem. Jendela produk hero .pf [data-pf-win=app] (data-pf-win x3): animasi pf-arrive .6s var(--ease-arrive) both; pf-show 0s 4s forwards. Context menu (menu logo): masuk .14s cubic-bezier(.16,1,.3,1), keluar .1s cubic-bezier(.4,0,1,1).

Durasi & easing:

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Cookie consent masuk | .28s | cubic-bezier(.22,1,.36,1) | BaseLayout.css, #cookie-consent |
| Cookie consent keluar | .2s | cubic-bezier(.23,1,.32,1) | BaseLayout.css, #cookie-consent |
| Accordion Core HR / FAQ (.taito-collapsible) | .4s | cubic-bezier(.215,.61,.355,1) | BaseLayout.css |
| Dropdown header masuk | .28s | cubic-bezier(.22,1,.36,1) | BaseLayout.css, .taito-nav__content |
| Dropdown header keluar | .2s | cubic-bezier(.23,1,.32,1) | BaseLayout.css, .taito-nav__content |
| Jendela produk hero (pf-arrive) | .6s | var(--ease-arrive) = cubic-bezier(.22,1,.36,1) | BaseLayout.css, .pf [data-pf-win=app] |
| Context menu logo masuk | .14s | cubic-bezier(.16,1,.3,1) | BaseLayout.css |
| Context menu logo keluar | .1s | cubic-bezier(.4,0,1,1) | BaseLayout.css |
| Default transition | 150ms | — | BaseLayout.css |
| Header .hdr sticky | tanpa transisi | — | BaseLayout.css |
| Carousel "Why vantagegridone.example" (.why-track) | scroll-snap, tanpa transisi/animasi | — | BaseLayout.css |
| Baris integrations (.logos/.logo-grid) | bukan marquee, tanpa animasi | — | BaseLayout.css |

Layout & mobile: container --grid-max-width 83.25rem (1332px); H1 fluid clamp seperti di atas; breakpoint width>=40rem (640px), >=48rem (768px), container query >=1280px; carousel "Why" adalah scroll-snap horizontal (scroll-snap-type:x mandatory, overflow-x:auto) tanpa transisi; quote carousel (.tq-card/.tq-l) mengganti visibilitas lewat data-on, transisi tidak ditemukan di CSS yang dibedah.

Yang BELUM TERAMATI: durasi/easing carousel quote pelanggan tidak ada di CSS (toggle visibilitas lewat JS); animasi toaster-spin 1s linear infinite ada di CSS tetapi TIDAK ada elemen toaster di HTML mentah — tidak dipetakan ke §8A; tidak ada elemen loader di HTML mentah (26 kemunculan kata "loading" hanya atribut loading="lazy" pada <img>); tidak ada elemen dialog/modal di HTML mentah; 0 <video> di HTML mentah.
