# Prompt Final — Vespera 865 (batch 213, #1062)

Replika website https://vespera865.example (Vespera 865 — editor Markdown native Mac). Semua copy ditulis dari laporan inspeksi visual batch 213 bagian #1062; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage lengkap: header, hero dengan panel screenshot aplikasi + toggle Source/Preview, seksi fitur, AI, At a glance, Typefully, beta, newsletter.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama: H1 "Page not found." + "404" + "The page you're looking for doesn't exist or has been moved." + tautan "Back to home" dan "Download", header + footer situs.

## Struktur homepage
- Header: logo "Vespera 865", navigasi "Release notes", "Help", tombol "Download".
- Hero: H1 "Vespera 865 —" / "Write beautifully." (dua baris); ringkasan "A native Mac Markdown editor — fast and distraction-free."; tombol "Download for macOS"; "Free while in beta".
- Panel screenshot aplikasi berlabel dengan toggle "Source" / "Preview" (bukan gambar).
- H2: "Write your way.", "Beautiful, native, and fast.", "Writing, in the flow.", "Let AI be your co-writer.", "Crafted down to the details.", "At a glance", "Everything you need.", "Typefully", "Free while in beta.", "Stay in the loop.".
- H3: "Keyboard-first", "Themes", "Focus", "Wiki links & backlinks", "Folders & tags", "Documents, beautifully organized.", "AI agents", "Frontmatter", "Themes", "Markdown files", "Tables", "Math", "Keyboard-first", "No account", "No lock-in", "Download for macOS".
- Ringkasan seksi (dari laporan): aplikasi macOS native bukan web wrapper; agen AI untuk drafting/editing/mencari catatan; perhatian pada tipografi, tema dan detail kecil; Typefully koneksi companion/social-publishing; aplikasi gratis selama beta.
- "No account. No subscription."
- Newsletter "Stay in the loop." sebagai panel formulir berlabel (bukan iframe).
- Footer: "Built by Fabrizio Rinaldi", "Privacy", "Terms", "hello@vespera865.example". Tanpa alamat/telepon. Tanpa harga/testimoni.

## Gaya
- Latar putih; teks #0a0a0a; teks lembut #525252; garis #e5e5e5.
- Font: Geist, Geist Fallback; "SF Pro Text", system-ui, sans-serif; "SF Mono", ui-monospace.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=. 0 `<iframe>` (embed Substack dibangun sebagai panel formulir).
- Tidak ada token USD standalone di build.
- Marker `b213-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vespera865.example — dicek terminal 29 Nov 2026, homepage 105.421 byte, CSS 1 file (0r6blk3lguu0w.css 38.533 byte, 38.534 karakter); 0 blok inline `<style>`.
- Font: Geist, Geist Fallback; Geist Mono, Geist Mono Fallback; "SF Pro Text", "SF Pro", -apple-system, BlinkMacSystemFont, system-ui, sans-serif.
- Warna token: theme-color #ffffff (light) / #0a0a0a (dark).
- Durasi & easing: `--default-transition-duration:.15s`; kelas duration-150 dan duration-200; transition-duration var(--tw-duration, var(--default-transition-duration)); transition-property all / color,background-color,border-color / opacity / transform,translate,scale,rotate; easing tersering ease (8×), ease-out (4×); cubic-bezier(0, 0, .2, 1), cubic-bezier(.4, 0, .2, 1).
- Keyframes: tidak ada. Animation shorthand: tidak ada.
- Layout & mobile: breakpoint min-width 40rem, min-width 64rem; container teks hero max-w-[630px]; radius tersering .25rem, 1.5rem, pill.
- Yang BELUM TERAMATI: gerakan/animasi apa pun di browser (halaman statis); durasi animasi iframe Substack.
- Raw: 0 `<video>`; 1 `<iframe>` (embed Substack); 22 `<img>`; 2 literal "USD" (JSON-LD price "0"). H1 mentah berbeda dari browser (lihat §12 spesifikasi).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Transisi default (--default-transition-duration:.15s) | 0,15 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 2 | Kelas duration-200 | 0,2 detik | tidak dinyatakan | Terverifikasi |
| 3 | Kelas duration-150 | 0,15 detik | tidak dinyatakan | Terverifikasi |
| 4 | Tidak ada @vespera865 di CSS | tidak ada @vespera865 di CSS | tidak ada @vespera865 di CSS | Terverifikasi |
| 5 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |
| 6 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 7 | Transisi transform/opacity (durasi var default 0,15s) | 0,15 detik (var default) | tidak dinyatakan | Terverifikasi |
| 8 | Easing tersering di CSS | tidak tercatat | ease (8× di CSS) | Terverifikasi |
| 9 | Tidak ada gerakan teramati di browser (halaman statis) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | Iframe Substack bersarang (2 di listing, 1 di HTML mentah) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=8, B=2, X=0. Filled: 12/20.
