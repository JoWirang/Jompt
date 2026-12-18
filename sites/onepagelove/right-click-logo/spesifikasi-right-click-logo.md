# Spesifikasi — Right-Click Logo (batch 206, #1026)

Situs: https://kestrelworks87.example — alat untuk menambahkan menu brand lewat klik kanan pada logo website.
Sumber: laporan inspeksi visual batch 206 (`inspeksi-visual-batch206-2026-11-28.md`, bagian #1026).

## §1 Ringkasan
Halaman split-screen fixed-height: kiri dua pertiga lebar adalah lukisan pemandangan (bukit, danau, langit pucat) dengan logo "Kestrel Works 87" dan "by @kestrelworks87"; kanan panel krem berisi H1, fitur bertanda centang, tombol, blok kode gelap, seksi no-code, dan tiga testimoni (nama saja). Scroll TIDAK bergerak — footer tidak pernah terlihat. Semua sub-halaman menyajikan homepage yang sama di bagian atas. Tidak ada harga dan tidak ada kontak.

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — replika homepage yang sama di bagian atas, sesuai observasi (bukan 404, bukan redirect), masing-masing dengan panel catatan.
- Header: logo "Kestrel Works 87" di kiri atas panel kiri; tidak ada nav konvensional yang terlihat.
- Footer: tidak pernah tercapai secara visual; "© 2026 Kestrel Works 87" hanya ada di listing (panel catatan).

## §3 Homepage — hero
- H1: "Add a right-click brand menu to your website logo."
- Paragraf ringkasan: tempel prompt ke alat coding AI (Claude, Cursor, ChatGPT, Copilot), menu terpasang ke situs, alat meminta aset brand asli, dan menu pada logo bisa dicoba lewat klik kanan.
- Fitur: "✓ ~5KB lite script", "✓ No dependencies", "✓ MIT license".
- Tombol: "Copy prompt", "Watch trailer 72s", "Expand ↓", "Open menu builder".
- Panel gambar hero berlabel (lukisan pemandangan tidak dibangun).

## §4 Homepage — blok kode dan no-code
- Blok kode gelap: prompt tugas (diringkas) untuk mengintegrasikan Kestrel Works 87 ke source situs dengan menemukan logo utama asli dan membuat perubahan terkecil yang aman.
- H2: "Using a no-code platform?" — ringkasan: bangun menu di sini untuk Framer, Webflow, Wix atau Squarespace, lalu tempel sebagai satu snippet ke blok kode, tanpa agent.
- Builder (collapsed saat observasi, tidak dibuka): H2 "LOGO TARGET" hanya dari listing (dibangun sebagai teks biasa + panel catatan); kontrol: "Insert item here", "COPY-SVG", "DOWNLOAD", "SEPARATOR", "PALETTE", "Selector" "[data-rcl-logo]", "Scope" "First match" / "All matches", "Theme" "Auto" / "Light" / "Dark"; tip: "Tip: add data-rcl-logo to your logo so this never breaks."

## §5 Homepage — menu, testimoni, area kosong
- Menu klik kanan (terlihat terbuka di bawah logo): "Copy mark (SVG)", "Copy logo (SVG)", "Download mark (SVG)", "Download logo (SVG)", "Download all (.zip)", "Brand palette" — warna: Ink #0C0C0D, Olive Dark #4D4830, Olive #625C3B, Cream #F8F3EB.
- Testimoni: nama saja — Pablo, Mateus, Liam. Teks kutipan tidak diverifikasi dan tidak dibangun.
- Area putih kosong di bawah testimoni Liam, sesuai observasi.
- Tidak ada harga, produk, atau kontak di mana pun.

## §6 Sub-halaman (semua replika homepage)
- Kelima URL menyajikan konten homepage yang sama di bagian atas, dengan H1 yang sama dan judul tab yang sama ("Add a right-click brand menu to your website logo."). Tidak ada konten pricing/about/blog/contact/careers yang berbeda, tidak ada 404, tidak ada redirect.

## §7 Warna dan tipografi (terukur dari terminal)
- Panel kanan krem (#F8F3EB); teks utama gelap; blok kode gelap; palet brand: Ink #0C0C0D, Olive Dark #4D4830, Olive #625C3B, Cream #F8F3EB.
- Font: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace.
- Easing tersering di CSS: cubic-bezier(.4,0,.2,1) (7), cubic-bezier(.22,.61,.36,1) (6).
- prefers-reduced-motion: 2 aturan di CSS.

## §8 Animasi — ringkasan
Animasi menu (pop-in 0,16 detik, frame-in 0,24 detik), cursor press 0,26 detik, fade-in 0,2 detik, hop 0,5 detik, pulse 0,55 detik; expand/collapse baris grid 0,3–0,42 detik; transform panel 0,95 detik; transisi opacity 0,3 detik. Tidak ada gerakan spontan yang terlihat di screenshot statis; scroll tidak bergerak (viewport fixed-height).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Menu pop-in (rcl-pop-in) | 0,16 detik | ease | Terverifikasi |
| 2 | Menu frame-in (rcl-frame-in) | 0,24 detik | cubic-bezier(.22,.61,.36,1) | Terverifikasi |
| 3 | Cursor press (rcl-cursor-press) | 0,26 detik | ease | Terverifikasi |
| 4 | Fade-in (rcl-fade-in) | 0,2 detik | ease | Terverifikasi |
| 5 | Hop (rcl-hop) | 0,5 detik | ease | Terverifikasi |
| 6 | Pulse (rcl-pulse) | 0,55 detik | ease-out | Terverifikasi |
| 7 | Expand/collapse baris grid | 0,3 detik; 0,42 detik | cubic-bezier(.22,.61,.36,1) | Terverifikasi |
| 8 | Transform panel | 0,95 detik | cubic-bezier(.22,.61,.36,1) | Terverifikasi |
| 9 | Transisi default (opacity) | 0,3 detik | ease | Terverifikasi |
| 10 | Scroll tidak bergerak (viewport fixed-height) | tidak ada scroll (viewport fixed-height; scroll tidak bergerak di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 20/20.

## §9 Media
- Video: 0 di listing homepage (tombol "Watch trailer 72s" ada, tetapi tidak ada elemen video; tidak ada video yang diputar).
- Iframe: 0 di listing.
- Gambar: 4 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build).

## §10 Responsif
Layout split 2 kolom; di bawah 640px panel menumpuk (nilai breakpoint terukur dari CSS: 640px, 1024px). H1 mengecil di bawah 640px.

## §11 Catatan teknis
- Terminal OK: homepage 48.443 byte; CSS 1 file eksternal 21.616 karakter + 1 blok inline style.
- Raw: H1 sama dengan browser; 0 `<video>`; 0 `<iframe>`; 0 literal "USD".

## §12 Perbedaan dan yang menunggu Moy
- H2 "LOGO TARGET" dan kontrol builder hanya dari listing (builder collapsed, tidak dibuka) — dibangun sebagai teks + panel catatan.
- Semua sub-halaman adalah replika homepage — sesuai observasi (tidak ada konten berbeda di URL tersebut).
- Raw vs browser: tidak ada perbedaan H1, video, atau harga yang tercatat.
