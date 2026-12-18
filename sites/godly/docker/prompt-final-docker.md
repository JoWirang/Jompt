# PROMPT FINAL — Metrik North

Buat replika 1:1 situs Metrik North (https://metriknorth.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Label partikel hero "AGENT 1"–"AGENT 6" berpindah posisi | Scroll | Label partikel hero berada di posisi berbeda antar screenshot, konsisten dengan visual bergerak | label partikel digerakkan JS via CSS vars (--fx/--fy/--ix/--iy), tanpa durasi animasi di CSS; field partikel fade-in opacity 0,6 detik ease-out (.home-hero__particles.is-ready) | Terverifikasi |
| 2 | Baris logo perusahaan berubah urutan/setelah reload | Load | Baris logo menampilkan set/urutan berbeda di atas setelah reload (mis. Cloudflare dulu setelah reload, Adobe dulu saat first load), konsisten dengan logo strip bergerak | logo strip digerakkan JS (DS.logoSwap, data-cells=5); tanpa durasi/interval di CSS/HTML mentah | Terverifikasi |
| 3 | Gambar blog pending lalu decoded dan terlihat | Load | Di satu langkah scroll atas section blog, tiga gambar blog pending dan tampil sebagai placeholder abu-abu; di screenshot berikutnya gambar blog sudah decoded dan terlihat | Tidak ditiming | Terverifikasi |
| 4 | Reload mengembalikan posisi scroll di footer | Load | Reload mengembalikan posisi scroll di footer, bukan ke atas halaman | Tidak ditiming | Terverifikasi |
| 5 | Kontrol "MAC" / "WINDOWS" / "LINUX" di section Containers | Klik | Kontrol OS tidak diklik — konten per OS selain LINUX (yang terlihat tertekan) tidak terverifikasi | kontrol MAC/WINDOWS/LINUX tidak ada di HTML mentah (di-render JS) | BELUM terverifikasi |
| 6 | Tombol "Copy command" ("$ sbx run claude") | Klik | Tombol "Copy command" tidak diklik — perilakunya tidak terverifikasi | tombol .sbx-copy (.btn--ghost): transition background-color/color/border-color/transform var(--motion-duration-fast) ease — nilai var tidak terurai di file yang diunduh | BELUM terverifikasi |
| 7 | Game terminal 404 ("CALL ME ISHMAEL", "Click or press an arrow key to play") | Klik | Game terminal di halaman 404 tidak dimainkan — perilakunya tidak terverifikasi | animasi blink 1s steps(1) infinite ada di CSS tema (.window__rule/.machine__h) tapi elemennya tidak ada di HTML mentah homepage; game terminal ada di halaman 404, tidak diinspeksi | BELUM terverifikasi |
| 8 | Menu header (Products, Solutions, Support) | Klik | Menu header tidak diklik — isi menu tidak terverifikasi | header .nav position:sticky top:0 (terverifikasi di CSS); durasi memakai var(--motion-duration-base) yang tidak terurai di file yang diunduh | BELUM terverifikasi |
| 9 | Kontrol "Page view" Human / Machine di footer | Klik | Kontrol "Page view" tidak diklik — perilakunya tidak terverifikasi | kontrol 'Page view' Human/Machine tidak ada di HTML mentah (0 kemunculan 'Machine') | BELUM terverifikasi |
| 10 | Loader / spinner | Load | Tidak ada loader, spinner, atau timing yang terlihat atau diukur | tidak ada elemen loader di HTML mentah ('loader' hanya konfigurasi New Relic JS) | TIDAK ada |
| 11 | Video hero | Load | Tidak ada video yang terlihat memutar di hero | 1 <video> di HTML mentah (bento section, muted+loop+playsInline, TANPA autoplay, data-lazy-src) — bukan di hero | TIDAK ada |
| 12 | Sign-in dialog | Load | Tidak ada sign-in dialog yang terlihat di homepage | tidak ada elemen dialog sign-in di HTML mentah (hanya tautan 'Sign in' ke metriknorth.example) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 5 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://metriknorth.example — dicek terminal 27 Nov 2026, homepage 405.141 byte, CSS 5 file, total 206.221 karakter (components.css 119.321 byte; screen.css 82.560 byte; base.css 3.941 byte; index.css 428 byte; pill-style.css 0 byte — kosong) + 28 blok `<style>` inline (53.619 karakter).
- Font: GT Planar / GT Standard (body), GT Mono (mono); ukuran memakai variabel (--text-h1-size, --text-body-size) yang tidak terurai nilainya di file yang diunduh.
- Warna token: --color-ink, --color-bg, --color-primary, --color-line, --color-hover (variabel tema, nilai tidak terurai di file yang diunduh).
- Prompt box / elemen utama: tidak ada prompt box. H1 `.t-h1.home-hero__title` dengan span `data-hero-in` (animation-delay .05s / .2s); ukuran font H1 tidak tercatat (var --text-h1-size tidak terurai). Header `.site-header`; nav `.nav` position:sticky, top:0, z-index 20.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Field partikel hero (.home-hero__particles) | fade-in opacity 0,6 detik | ease-out | inline `<style>`: `transition:opacity .6s ease-out` (opacity:0 → .is-ready opacity:1) |
| Label partikel hero (.home-agent) | tanpa durasi animasi di CSS | — | posisi digerakkan JS via CSS vars (--fx/--fy/--ix/--iy) |
| Stats strip "home-run" | marquee 36 detik / 48 detik linear infinite | linear | inline `<style>`: `.home-run__fs { animation:home-run-marquee 36s linear infinite }`, `.home-run__stats-track { animation:home-run-marquee 48s linear infinite }` |
| Grid drift | 40 detik linear infinite | linear | CSS: `animation:grid-drift 40s linear infinite` |
| Era section | eraDraw 2,2 detik; eraDrift 7 detik ease-in-out infinite; eraRow 0,6 detik; eraRowOut 0,4 detik | var(--motion-ease-out) / ease-in-out | CSS |
| Globe bump | 0,5 detik | var(--motion-ease-out) | CSS: `animation: globe-bump .5s var(--motion-ease-out)` |
| Terminal blink | 1 detik steps(1) infinite | steps(1) | CSS: `animation: blink 1s steps(1) infinite` (.window__rule / .machine__h) — elemennya tidak ada di HTML mentah homepage |
| Tombol (.btn) | transition background-color/color/border-color/transform var(--motion-duration-fast) ease | ease | CSS: `.btn { transition: ... var(--motion-duration-fast) ease }` — nilai var tidak terurai di file yang diunduh |
| Transisi umum | all 0,4 detik (8×); transform 0,3 detik | ease / var(--motion-ease-out) | CSS design-system |
- Layout & mobile: breakpoint max-width 599 / 767 / 1023px, min-width 61.25rem / 67.5rem / 75rem; prefers-reduced-motion: reduce 7+2 aturan; radius hampir tidak dipakai (50% / 4px / 1px, masing-masing 1×).
- Yang BELUM TERAMATI: tidak ada elemen loader di HTML mentah ("loader" hanya konfigurasi New Relic JS); kontrol MAC/WINDOWS/LINUX tidak ada di HTML mentah (di-render JS); kontrol "Page view" Human/Machine tidak ada di HTML mentah (0 kemunculan "Machine"); tidak ada elemen dialog sign-in di HTML mentah (hanya tautan "Sign in" ke metriknorth.example); logo strip digerakkan JS (DS.logoSwap, data-cells=5) — tanpa durasi/interval di CSS/HTML mentah; 1 `<video>` di HTML mentah ada di bento section (muted+loop+playsInline, TANPA autoplay, data-lazy-src) — bukan di hero; ukuran font H1 dan nilai var --motion-duration-* tidak terurai di file yang diunduh.
