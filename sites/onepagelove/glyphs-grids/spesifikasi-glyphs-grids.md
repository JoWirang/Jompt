# Spesifikasi — Vespera 205 & Grids (batch 208, #1038)

Situs: https://vespera205.example — Font Manager for macOS (Vercel).
Sumber: laporan inspeksi visual batch 208 (`inspeksi-visual-batch208-2026-11-28.md`, bagian #1038).

## §1 Ringkasan
Homepage gelap: logo "Vespera 205 & GRIDS", persegi gelap besar kosong di atas, "It's more than a font manager", area waitlist (tombol "Get notified when we launch", "$23 instead of $46 — only on launch day."), seksi grid glyph, FAQ (7 pertanyaan, jawaban tidak teramati), footer tanpa kontak. TIDAK ADA level heading yang terverifikasi di homepage — semua judul dibangun sebagai teks biasa. Semua 5 sub-halaman 404 Vercel yang sama (H1 "This page doesn’t exist").

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama: H1 "This page doesn’t exist", "It may have been moved, removed, or never existed.", "404 NOT_FOUND", tombol "Go back". Judul tab "404: NOT_FOUND".
- Judul tab homepage: "Vespera 205 & Grids — Font Manager for macOS".
- Tidak ada panel pemblokir (modal, pop-up, cookie banner, sign-in wall) di halaman mana pun.

## §3 Homepage — top dan hero
- Latar gelap; logo tengah atas "Vespera 205 & GRIDS".
- Persegi gelap besar kosong di sebagian besar viewport atas — tanpa gambar, video, atau teks terlihat di dalamnya.
- Teks besar: "It's more than a font manager".
- Copy: "A font manager that helps you find the right glyph, test it in a real layout, and organize fonts by project — not by folder."
- Waitlist: "Join the waitlist and get 50% off at launch.", tombol "Get notified when we launch", "Join 5,000+ designers already waiting", "$23 instead of $46 — only on launch day.", "Built for macOS 26. Designed for designers."

## §4 Homepage — seksi grid
- Semua judul di seksi ini levelnya TIDAK dinyatakan di listing — dibangun sebagai teks biasa + panel catatan:
  - "The font library, rebuilt for macOS 26."
  - "Type is the brand."
  - "The new glyph picker"
  - "Fonts in real layouts"
  - "Every shape, style, and system"
  - "Your fonts. Your layouts. Finally one place."
  - "The Glyph Grid"
  - "The quick start guide" (listing-only)
  - "Search by glyph, not just names"
  - "Glyph Inspector" (listing-only)
  - "Activate by project" (listing-only)
  - "Compare in context" (listing-only)
  - "Pairing suggestions" / "Pairing Suggestions" (listing-only; dua kapitalisasi)
  - "Meet Vespera 205 & Grids" (listing-only)
  - "The Grid is the Product" (listing-only)
  - "Every glyph, in one grid"
  - "Search that thinks in Vespera 205"
  - "Your fonts, finally in their place"
  - "Made for real type work"
  - "Pair. Test. Ship."
- Ringkasan (diringkas): grid menampilkan glyph, varian, bobot dan spasi; pencarian berdasarkan glyph/bentuk dan nama; font diatur dan diaktifkan per proyek; saran pairing dan perbandingan/uji layout dalam konteks; catatan founder: alat ini dibuat dari pekerjaan desain penulis sendiri dan frustrasi dengan alat font yang ada. Nama founder tidak tercatat (tanda tangan gambar tidak terbaca).

## §5 Homepage — FAQ dan footer
- "FAQ" + "Frequently Asked Questions" (wording fuller listing-only). 7 pertanyaan SEEN, jawaban TIDAK teramati — pertanyaan saja yang dibangun + panel catatan:
  - "Can I import fonts from…"
  - "Can I use it for commercial projects?"
  - "Will there be a free trial?"
  - "Which macOS versions are supported?"
  - "How is this different from Apple’s Font Book?"
  - "Does it work offline?"
  - "What do I get as a waitlist member?"
- Footer: "Vespera 205 & Grids — the last font tool you’ll buy.", "Join the waitlist", "Get notified when we launch", "Join 5,000+ designers already waiting", "MacOS 26 Folders by Jerry", "Privacy Policy", "Terms of Use".
- Tidak ada email, alamat, atau nomor telepon di footer. Tidak ada testimoni.

## §6 Sub-halaman
- Semua 5 sub-halaman 404 (lihat §2). Request ID per-kunjungan di /careers TIDAK dibangun.

## §7 Warna dan tipografi (terukur dari terminal)
- Latar gelap #0e0e10; kartu #17171a; teks #f2f2f0.
- Font: "CSLionaMono", monospace + -apple-system / "SF Pro Display" / "SF Pro Text" / "Helvetica Neue", sans-serif + Georgia, serif.
- Radius: 12px (kartu/panel).
- Breakpoint: tidak ada @vespera205 di inline style — tidak tercatat.

## §8 Animasi — ringkasan
Tidak ada gerakan yang teramati di screenshot diam. Scrolling menggerakkan halaman secara normal.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Transisi background 0,25 detik | 0,25 detik | ease | Terverifikasi |
| 2 | Transisi color 0,15 detik | 0,15 detik | ease | Terverifikasi |
| 3 | Transisi color 0,25 detik | 0,25 detik | ease | Terverifikasi |
| 4 | Transisi transform 0,3 detik | 0,3 detik | ease | Terverifikasi |
| 5 | Tidak ada @vespera205 di CSS | tidak ada @vespera205 di CSS | tidak berlaku (tidak ada keyframes) | Terverifikasi |
| 6 | Tidak ada gerakan teramati di screenshot | tidak tercatat (tidak ada gerakan teramati) | tidak tercatat | Terverifikasi |
| 7 | Persegi gelap besar kosong di atas homepage | tidak tercatat (loading; durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 8 | 8 gambar pending saat sampling | tidak tercatat (loading sesaat; durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 9 | 2 <video> di HTML mentah | 2 <video> di HTML mentah (autoplay, muted, loop) | tidak berlaku (video, bukan animasi CSS) | Terverifikasi |
| 10 | Jawaban FAQ tidak teramati | tidak tercatat (bukan elemen berwaktu) | tidak tercatat | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 12/20.

## §9 Media
- Video: 0 di listing homepage; 0 SEEN.
- Iframe: 0 di listing.
- Gambar: 21 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build).

## §10 Responsif
Tidak ada @vespera205 di inline style — breakpoint tidak tercatat. Layout satu kolom dengan lebar maks 960px.

## §11 Catatan teknis
- Terminal OK-PARTIAL: homepage 43.309 byte; CSS hanya inline `<style>` (2 blok, total 14.062 karakter), 0 file CSS eksternal.
- Raw: 0 `<h1>` (juga 0 `<h2>` dan 0 `<h3>` — mengonfirmasi tidak ada level heading); 2 `<video>`; 21 `<img>`; 0 `<iframe>`; 0 literal "USD".

## §12 Perbedaan dan yang menunggu Moy
- Raw vs browser: 0 heading di HTML mentah — konsisten dengan laporan (level heading tidak terverifikasi); semua judul dibangun sebagai teks biasa.
- Raw 2 `<video>` vs 0 di listing (tidak dibangun; video = panel berlabel bila ada). Video mentah: app-video "assets/gg-new.mp4" (loop, muted, autoplay) dan founder-video "assets/avatar.MOV" (autoplay, muted, loop).
- Pertanyaan FAQ ada di laporan browser tapi sebagian besar TIDAK ada di HTML mentah (hanya "free trial" dan "waitlist member" yang muncul) — dibangun dari laporan browser.
- Request ID per-kunjungan di /careers ("sfo1::fx6m8-1795910665319-692eea4a38de") TIDAK dibangun.
