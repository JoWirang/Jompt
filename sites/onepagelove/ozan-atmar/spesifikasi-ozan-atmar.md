# Spesifikasi — Clearway 650 (batch 212, #1058)

Situs: https://clearway650.example — portfolio operations (OnePageLove).
Sumber: laporan inspeksi visual batch 212 (`inspeksi-visual-batch212-2026-11-29.md`, bagian #1058).

## §1 Ringkasan
Portfolio pribadi Clearway 650 berupa kanvas dotted besar yang digeser diagonal saat scroll/drag — bukan halaman vertikal biasa. Homepage redirect https://clearway650.example → https://clearway650.example Node utama H1 "Clearway 650.", node proyek (Supply chain systems, Clearway 650 Horeca, hiring, Namedrop, Truvex), node kontak "[ output ]" dengan email hello@clearway650.example. Kelima sub-halaman adalah node 404 yang sama ("You seem lost." + "[ come here ]") tanpa H1/H2. Tanpa footer konvensional, tanpa produk/harga/testimoni.

## §2 Struktur halaman
- `index.html` — homepage kanvas: panel pengunjung, node utama, petunjuk scroll/drag, node proyek, node kontak "[ output ]".
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — node 404 yang sama di kanvas dotted: copy "You seem lost." + tautan "[ come here ]", TANPA H1/H2.
- Judul tab: homepage "Clearway 650: Operations & Supply Chain Manager"; sub-halaman "Not Found | Clearway 650" — SEEN.

## §3 Homepage — top dan hero
- Kanvas dotted pucat; di atas: "the internet's best workflow" di tengah dan panel data pengunjung di kanan atas (lokasi, waktu lokal, detail device/browser) — SEEN. Nilai panel adalah data live per kunjungan — TIDAK dibangun nilainya (hanya panel berlabel).
- Kartu utama di kiri atas: H1 "Clearway 650." — SEEN; baris peran "Operations & Supply Chain Manager" — SEEN.
- Petunjuk di bawah kanvas: "SCROLL, DRAG, OR ARROW KEYS TO EXPLORE" — SEEN.
- Tidak ada header atau navigation bar konvensional di atas — SEEN.
- H1 mentah sama dengan listing browser.

## §4 Homepage — bawah hero dan footer
- H2 "Supply chain systems" — SEEN; ringkasan: sistem untuk food brands (sourcing, production, fulfilment, delivery), penekanan pada keandalan operasional.
- H2 "Clearway 650 Horeca" — SEEN; ringkasan: bisnis dropshipping, skala yang diklaim, dan cerita first-hire.
- H2 "Hiring your best engineer is the cheapest decision you'll ever make." — SEEN (sebagian, di tepi kanan tampilan atas); ringkasan: argumen merekrut engineer kuat sejak awal. H2 mentah BERBEDA: "Hiring, or need a process fixed?" (lihat §12) — build mengikuti browser.
- H2 "Namedrop" — listing-only (hanya header node "PROJECT prj_namedrop" terlihat di tepi bawah) — dibangun sebagai teks biasa + panel catatan, BUKAN heading; ringkasan: alat saran nama.
- H2 "Truvex" — listing-only (tidak terlihat di screenshot) — dibangun sebagai teks biasa + panel catatan, BUKAN heading; ringkasan: layanan trade-credit.
- Node kontak H2 "[ output ]" — SEEN saat scroll: "Book 20 minutes" — SEEN; "The most reliable 20 minutes of your week." — SEEN; email "hello@clearway650.example" — SEEN; sosial "LinkedIn", "x.com", "GitHub", "Instagram", "YouTube" — SEEN.
- Tidak ada footer konvensional; tidak ada alamat pos dan nomor telepon (tidak SEEN dan tidak ada di listing).
- Area dotted kosong yang luas antar node adalah bagian desain, bukan kegagalan.

## §5 Sub-halaman
- Kelimanya node 404 nyata (SEEN): node kecil di tengah kanvas dotted, copy "You seem lost." dan tautan "[ come here ]" — SEEN (termasuk di screenshot /careers terakhir). Tanpa H1/H2 dan tanpa copy lain di atas. Kontak hanya tersedia sebagai node "[ output ]" di homepage.

## §6 Media dan animasi — ringkasan
- Video: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Iframe: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Gambar: sebelum reload 2 HTML image ter-decode, 0 pending, 0 unavailable; segera setelah reload, 2 gambar yang sama dilaporkan pending (336 × 137 px) saat sampling — kemungkinan loading sementara, bukan kegagalan terkonfirmasi; 4 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build).
- Animasi teramati di browser: tidak ada video autoplay atau animasi berwaktu; satu-satunya gerakan adalah kanvas yang bergeser saat scroll/drag, node bergerak relatif terhadap viewport. Panel pengunjung menampilkan data lokasi/waktu live.

## §7 Warna dan tipografi (terukur dari terminal)
- Font: Inter (+ Inter Fallback), JetBrains Mono (+ JetBrains Mono Fallback).
- H1: inline style font-family var(--font-display), font-size var(--text-display) = 2.25rem (36px), font-weight 600, letter-spacing -0.025em, line-height 1.15, color var(--ink-primary) = #0a0a0b.
- Variabel: --duration-fast .12s; --duration-base .24s; --ease-standard cubic-bezier(.32, .72, 0, 1); --wire-dot-dur 6s.
- Breakpoint: min-width 40rem / 48rem / 64rem / 80rem / 96rem; `prefers-reduced-motion: reduce` ada (3 aturan).

## §8 Animasi — ringkasan
Wire dot traverse 6s linear infinite, mobile dot drop 2s linear infinite, link underline pulse 4s ease-in-out infinite, transisi base 0,24s dan fast 0,12s (cubic-bezier(.32,.72,0,1)), pan kanvas scroll-driven, panel pengunjung live tanpa interval terukur, dialog transition 80ms. Tidak ada video autoplay.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Wire dot traverse (wire-dot-traverse var(--wire-dot-dur,6s) linear infinite) | 6 detik | linear infinite | Terverifikasi |
| 2 | Mobile dot drop (mobile-dot-drop var(--wire-dot-dur,2s) linear infinite) | 2 detik | linear infinite | Terverifikasi |
| 3 | Link underline pulse (link-underline-pulse 4s ease-in-out infinite) | 4 detik | ease-in-out infinite | Terverifikasi |
| 4 | Transisi base (var(--duration-base) .24s var(--ease-standard)) | 0,24 detik | cubic-bezier(.32,.72,0,1) | Terverifikasi |
| 5 | Transisi fast (var(--duration-fast) .12s var(--ease-standard)) | 0,12 detik | cubic-bezier(.32,.72,0,1) | Terverifikasi |
| 6 | Pan kanvas saat scroll/drag (scroll-driven) | scroll-driven | tidak tercatat | Terverifikasi |
| 7 | Panel pengunjung live (lokasi/waktu/device, interval tidak terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 8 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |
| 9 | Hanya 3 @clearway650 di CSS (link-underline-pulse, mobile-dot-drop, wire-dot-traverse) | 3 keyframes terukur | 3 keyframes terukur | Terverifikasi |
| 10 | Transisi dialog (transition-duration 80ms) | 0,08 detik | tidak dinyatakan | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 16/20.

## §9 Media
- Video: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Iframe: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Gambar: 4 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build).

## §10 Responsif
Breakpoint CSS: min-width 40rem / 48rem / 64rem / 80rem / 96rem. Replica memakai 40rem untuk padding kanvas.

## §11 Catatan teknis
- Terminal OK: homepage 54.574 byte (redirect /mar terkonfirmasi og:url https://clearway650.example); 1 file CSS (04vhu4zj2pfpb.css 18.520 byte, 18.520 karakter); 0 blok inline `<style>`.
- Raw: 0 `<video>`; 0 `<iframe>`; 4 `<img>`; 0 literal "USD". H1 mentah sama dengan listing browser.
- H2 mentah: "Supply chain systems", "Clearway 650 Horeca", "Namedrop", "Truvex", "Hiring, or need a process fixed?" — H2 hiring mentah BERBEDA dengan H2 browser ("Hiring your best engineer is the cheapest decision you'll ever make.").
- Keyframes mentah: link-underline-pulse, mobile-dot-drop, wire-dot-traverse.
- `prefers-reduced-motion: reduce` ada (3 aturan).

## §12 Perbedaan dan yang menunggu Moy
- H2 hiring mentah "Hiring, or need a process fixed?" vs H2 browser "Hiring your best engineer is the cheapest decision you'll ever make." — build mengikuti browser; menunggu Moy.
- Label "[ output ]" tidak ada sebagai teks di HTML mentah (hanya aria-label "Output node") — dibangun dari observasi browser.
- Panel pengunjung menampilkan data live per kunjungan — nilainya tidak dibangun.
- 2 gambar dilaporkan pending segera setelah reload — kemungkinan loading sementara, bukan kegagalan terkonfirmasi.
- "Namedrop" dan "Truvex" listing-only — dibangun sebagai teks biasa, bukan heading.
