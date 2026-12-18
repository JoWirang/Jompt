# PROMPT FINAL — Driftless East

Buat replika 1:1 situs Driftless East (https://driftlesseast.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Carousel showcase menampilkan "1 / 16" | Scroll | Carousel "Trusted by founders & Fortune 500s" menampilkan label "1 / 16" sampai "16 / 16" di tampilan berbeda | carousel memakai Finsweet slider (fs-slider_instance); tanpa durasi/interval di CSS/HTML mentah | Terverifikasi |
| 2 | Tombol Intercom muncul setelah reload | Load | Tombol bundar hitam Intercom terlihat di kiri bawah setelah reload (tidak terlihat sebelum reload) | tombol Intercom diinjeksikan JS (intercomSettings); tanpa durasi di CSS/HTML mentah | Terverifikasi |
| 3 | Reload mengembalikan posisi scroll di tengah halaman | Load | Reload mengembalikan posisi scroll di sekitar "Built to scale", bukan ke atas halaman | Tidak ditiming | Terverifikasi |
| 4 | Tab "Build with AI" / "Edit visually" / "Publish (or export code)" | Klik | Tab di bawah "Full Control, Code Optional" tidak diklik — copy tab selain yang terpilih tidak terverifikasi | tab (w-tabs) tanpa aturan transition di CSS yang diunduh | BELUM terverifikasi |
| 5 | FAQ "What is Driftless East?" expand/collapse | Klik | Jawaban FAQ collapsed dan tidak diklik — teks jawaban tidak terverifikasi | accordion (w-dropdown) tanpa aturan transition di CSS yang diunduh | BELUM terverifikasi |
| 6 | Toggle pricing Monthly / Annual | Klik | Toggle "Monthly" / "Annual" tidak diklik — harga aktif (monthly vs annual) tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Kontrol carousel showcase | Klik | Kontrol carousel tidak diklik — kartu showcase selain yang terlihat tidak terverifikasi | kontrol carousel bagian dari Finsweet slider (fs-slider); tanpa durasi di CSS/HTML mentah | BELUM terverifikasi |
| 8 | Dropdown header (Product, Services, Solutions, Resources) | Klik | Dropdown header tidak diklik — isi menu tidak terverifikasi | dropdown header (w-dropdown) tanpa aturan transition di CSS yang diunduh | BELUM terverifikasi |
| 9 | Tombol "Book a demo" / "Start building" / "Sign in" | Klik | Tombol header tidak diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Loader / spinner | Load | Tidak ada loader atau spinner yang terlihat di homepage maupun subpage | elemen loader ADA di HTML mentah (ripples.svg alt='Loader animation', teks 'Creating your project'); tanpa durasi di CSS | TIDAK ada |
| 11 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog atau pop-up yang muncul di kunjungan ini | tidak ada elemen dialog cookie di HTML mentah ('cookie' hanya fungsi helper JS createOrUpdateCookie/getCookie) | TIDAK ada |
| 12 | Announcement bar | Load | Tidak ada announcement bar yang terlihat di atas homepage | tidak ada elemen announcement bar di HTML mentah (0 kemunculan 'announcement') | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 6 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://driftlesseast.example — dicek terminal 27 Nov 2026, homepage 71.746 byte, CSS 1 file, total 326.377 karakter (weweb-dc9acb.webflow.shared.0e19378f9.min.css) + 4 blok `<style>` inline.
- Font: Manrope (H1), Inter, Suisseintl book webs, Arial/sans-serif.
- Warna token: --gray--950 (teks H1); token lain memakai variabel Webflow (--gray--*) yang tidak terurai nilainya di file yang diunduh.
- Prompt box / elemen utama: prompt box hero `#wf-form-Prompt-Form` dengan placeholder "I want a beautiful dashboard..." (textarea `.w-input`); tanpa aturan transition inline di HTML mentah. H1 `#hero-copy.h1.hero` font-size 72px, line-height 72px, letter-spacing -4.6px, Manrope 600, max-width 850px. Nav `.navigation` position:sticky, top:-8px, height 72px. Container `.max-width-950` max-width 950px.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Transisi umum | all 0,3 detik (8×); color 0,2–0,3 detik; transform 0,24 detik; background-color 0,16 detik | cubic-bezier(.2,.7,.2,1) 11× (tersering) | CSS webflow shared |
| Spinner | 0,8 detik linear infinite | linear | CSS: `animation:.8s linear infinite spin` (satu-satunya @driftlesseast) |
| Slider dot | background-color 0,1 detik | — | CSS: `.w-slider-dot { transition:background-color .1s, color .1s }` |
| Tab (w-tabs) / dropdown (w-dropdown) / accordion | tanpa aturan transition di CSS | — | CSS: `.w-tab-link`, `.w-dropdown-list { display:none }` → `.w--open { display:block }`, tanpa transition |
| Elemen loader | tanpa durasi di CSS | — | elemen loader ADA di HTML mentah (ripples.svg alt="Loader animation", teks "Creating your project") |
- Layout & mobile: breakpoint max-width 479 / 767 / 991px, min-width 1920px; radius tersering 4px (145×), lalu 50%, 12px, 8px; font-size tersering 14px (94×), 16px, 12px, 18px.
- Yang BELUM TERAMATI: tidak ada elemen dialog cookie di HTML mentah ("cookie" hanya fungsi helper JS createOrUpdateCookie/getCookie); tidak ada elemen announcement bar di HTML mentah (0 kemunculan "announcement"); 0 `<video>` di HTML mentah; carousel showcase memakai Finsweet slider (fs-slider_instance) — tanpa durasi/interval di CSS/HTML mentah; tombol Intercom diinjeksikan JS (intercomSettings) — tanpa durasi di CSS/HTML mentah; toggle pricing Monthly/Annual ada di subdomain driftlesseast.example, tidak diinspeksi terminal.
