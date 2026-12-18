# Spesifikasi — Vespera 865 (batch 213, #1062)

Situs: https://vespera865.example — editor Markdown native Mac (OnePageLove).
Sumber: laporan inspeksi visual batch 213 (`inspeksi-visual-batch213-2026-11-29.md`, bagian #1062).

## §1 Ringkasan
Landing Vespera 865, editor Markdown native untuk Mac: header "Vespera 865" + navigasi "Release notes", "Help", "Download"; hero dengan screenshot aplikasi besar + toggle "Source" / "Preview"; copy "Free while in beta" dan "Download for macOS". Tanpa produk berharga, tanpa testimoni. Kelima sub-halaman adalah halaman 404 yang sama.

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama: H1 "Page not found." + "404" + "The page you're looking for doesn't exist or has been moved." + tautan "Back to home" dan "Download", dengan header dan footer situs yang sama.
- Judul tab: homepage "Vespera 865: Beautiful, Native Markdown Editor for Mac"; kelima sub-halaman "Page not found · Vespera 865".

## §3 Homepage — top dan hero
- Header: glyph/logo Vespera 865 + "Vespera 865"; navigasi "Release notes", "Help", "Download".
- H1 "Vespera 865 —" / "Write beautifully." — SEEN (dua baris).
- Hero: screenshot aplikasi besar (dokumen Markdown di editor) — dibangun sebagai panel berlabel dengan toggle "Source" / "Preview", bukan gambar.
- Copy SEEN: "Free while in beta", "Download for macOS", "Source", "Preview".
- Ringkasan hero: editor Markdown native Mac yang cepat dan bebas distraksi.

## §4 Homepage — bawah hero dan footer
- H2 SEEN: "Write your way.", "Beautiful, native, and fast.", "Writing, in the flow.", "Let AI be your co-writer.", "Crafted down to the details.", "At a glance", "Everything you need.", "Typefully", "Free while in beta.", "Stay in the loop.".
- H3 SEEN: "Keyboard-first", "Themes", "Focus", "Wiki links & backlinks", "Folders & tags", "Documents, beautifully organized.", "AI agents", "Frontmatter", "Themes" (kemunculan kedua), "Markdown files", "Tables", "Math", "Keyboard-first" (kemunculan kedua), "No account", "No lock-in", "Download for macOS".
- Ringkasan seksi: "Write your way" — aplikasi macOS native, bukan web wrapper; AI — agen AI dalam aplikasi untuk drafting, editing dan mencari catatan; "Crafted" — perhatian pada tipografi, tema dan detail kecil; Typefully — koneksi companion/social-publishing; beta — aplikasi gratis selama beta + ajakan newsletter ("Stay in the loop.").
- Copy SEEN: "No account. No subscription.", "Built by Fabrizio Rinaldi", "Privacy", "Terms", "hello@vespera865.example".
- Newsletter: embed Substack bersarang (2 iframe di listing, 1 di HTML mentah) — dibangun sebagai panel formulir berlabel, BUKAN iframe.
- Footer: email "hello@vespera865.example" SEEN; "Built by Fabrizio Rinaldi"; tautan "Privacy", "Terms". Tanpa alamat dan tanpa telepon.
- Tanpa testimoni (SEEN maupun listing-only). Tanpa harga (hanya pernyataan "Free while in beta").

## §5 Sub-halaman
- Kelima sub-halaman adalah halaman 404 nyata dengan layout yang sama: H1 "Page not found." SEEN, "404", "The page you're looking for doesn't exist or has been moved.", tautan "Back to home" dan "Download". Tanpa H2. Header dan footer sama dengan homepage. Area putih polos besar di bawah pesan singkat adalah layout halaman, bukan kegagalan muat.

## §6 Media dan animasi — ringkasan
- Video: 0 di listing homepage; 0 SEEN; 0 di HTML mentah.
- Iframe: 2 di listing homepage (embed Substack bersarang — iframe luar berisi iframe kedua); 0 di sub-halaman; 1 di HTML mentah (https://vespera865.example).
- Gambar: 22 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build); 2–3 HTML image ter-decode per screenshot, 0 pending, 0 unavailable.
- Animasi: tidak ada gerakan/animasi yang teramati di screenshot diam; scroll bergerak halus; tanpa durasi terukur.

## §7 Warna dan tipografi (terukur dari terminal)
- Font: Geist, Geist Fallback; Geist Mono, Geist Mono Fallback; "SF Pro Text", "SF Pro", -apple-system, BlinkMacSystemFont, system-ui, sans-serif; "SF Mono", ui-monospace.
- `--default-transition-duration:.15s` di CSS situs. Kelas duration-150 (1×) dan duration-200 (1×). Easing tersering ease (8×), ease-out (4×); cubic-bezier(0, 0, .2, 1), cubic-bezier(.4, 0, .2, 1).
- Breakpoint: min-width 40rem, min-width 64rem; hover:hover; prefers-color-scheme:dark. Radius tersering .25rem, 1.5rem, 2147483647px (pill).
- Container teks hero: max-w-[630px].

## §8 Animasi — ringkasan
Transisi default 0,15s; kelas duration-150/200; tanpa @vespera865; tanpa animation shorthand; halaman tampak statis di browser.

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

## §9 Media
- Video: 0 di listing homepage; 0 SEEN; 0 di HTML mentah.
- Iframe: 2 di listing homepage (Substack bersarang); 1 di HTML mentah — tidak dibangun (0 elemen iframe di build; panel formulir berlabel sebagai gantinya).
- Gambar: 22 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build).

## §10 Responsif
Breakpoint CSS: min-width 40rem, min-width 64rem. Container teks hero max-w-[630px].

## §11 Catatan teknis
- Terminal OK: homepage 105.421 byte; 1 file CSS (0r6blk3lguu0w.css 38.533 byte, 38.534 karakter); 0 blok inline `<style>`.
- Raw: 0 `<video>`; 1 `<iframe>` (embed Substack); 22 `<img>`; 2 literal "USD" (keduanya di JSON-LD `priceCurrency:"USD"` dengan price "0" — §12 saja, build 0 token USD).
- Keyframes mentah: tidak ada. `prefers-reduced-motion` tidak ada di CSS.
- H1 mentah BERBEDA dari browser: "A quiet, beautiful, native app for your (and your agents’) Markdown files." — build mengikuti browser ("Vespera 865 — / Write beautifully."), lihat §12.

## §12 Perbedaan dan yang menunggu Moy
- H1 mentah ("A quiet, beautiful, native app for your (and your agents’) Markdown files.") berbeda dari H1 browser ("Vespera 865 —" / "Write beautifully.") — build mengikuti browser; H1 mentah tidak dibangun sebagai copy terlihat.
- 2 literal "USD" di HTML mentah hanya di JSON-LD (price "0", priceCurrency "USD") — bukan harga tampil; dicatat di sini saja.
- Iframe listing 2 vs mentah 1: embed Substack bersarang (iframe luar berisi iframe kedua) — dibangun sebagai panel formulir, bukan iframe.
- Deskripsi panjang tiap kartu fitur tidak terlihat di screenshot — dibangun sebagai ringkasan satu baris dari laporan.
