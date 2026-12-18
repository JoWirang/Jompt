# Laporan Beda — OrbitDesk House (replika vs situs asli)

- **URL:** https://orbitdeskhouse.example
- **JENIS SITUS:** Company profile / landing page (SaaS — desain open-source, open canvas)
- **Tanggal observasi:** 26 Nov 2026, 04:37–04:41 +03
- **Sumber:** laporan inspeksi batch-03-landbook (laporan-inspeksi-batch-03.md) + replika-grida-co-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Pricing sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Canvas showcase | Mock-up canvas desain berbingkai dengan toolbar, chip pengguna, dan thumbnail pastel | Blok placeholder berwarna deskriptif (canvas tiruan dengan toolbar dan chip) — mock-up asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Homepage | Templates | Kartu template dengan thumbnail kecil berwarna | Nama kartu sebagai teks; thumbnail diganti blok berwarna deskriptif | Ganti placeholder dengan tangkapan asli bila tersedia | Low |
| 3 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam, abu-abu — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 4 | Homepage | Canvas showcase, Workspace | Durasi / easing pergantian tab dan pergeseran carousel persis | Nilai transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 5 | Homepage | Canvas showcase | Isi kartu audiens Marketing, Education, Personal | Hanya kartu "Product design" dan "Game studios" yang ditampilkan (tab lain BELUM TERAMATI) | Buka tab audiens lain di situs asli dan tambahkan isinya | Medium |
| 6 | Semua | Semua | Homepage + Pricing sebagai halaman terpisah (URL berbeda) | Satu file index.html; Pricing sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 7 | Homepage | Header | Tujuan tautan nav "Design", "Canvas", "AI", "Docs", "Changelog", "Templates", "Log in" dan tautan "Learn more" | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |
| 8 | Pricing | Footer | Footer halaman Pricing | Footer homepage dipakai ulang (footer Pricing BELUM TERAMATI terpisah) | Cek footer halaman Pricing di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk headline hero "Make room for your ideas.", subheadline "Design, present, and automate — all in one open canvas. Free and open source.", "1,150+ designers, teams, and studios design with OrbitDesk House.", panel tab Design "The design, your stage.", panel Present "Less, but better." / "A quieter way to live.", panel Automate "Generate scenes as you write." / "Prompt once. OrbitDesk House builds the world for you." dan field prompt "Chalk terraces. Pale fan trees. Room to wander."
- Header: wordmark "OrbitDesk House", nav Design, Canvas, AI, Docs, Changelog, Templates, Pricing, "Log in", pill hitam "Start for free".
- Canvas showcase: tab Design / Present / Automate mengganti isi canvas di tempat; tab audiens dengan kartu Game studios "Ship the game, not the deck."
- Feature cards: Open source, Open formats, AI-native, Private by default, Self-host, Free forever, masing-masing dengan "Learn more".
- Privacy: "OrbitDesk House keeps your data exactly where it belongs — with you." dan body "No accounts. No tracking. No surprises." persis.
- Templates: sepuluh nama kartu persis (Minimal Portfolio, Presentation, Docs, Charts, Moodboards, Pitch Deck, Dashboard, Business Card, Poster, Newsletter).
- Workspace: "From first sketch to final slide.", daftar "01 Sketch", "02 Present", "03 Publish", "04 Ship it", dan carousel kartu dengan tombol "Next topics".
- Closing: "Create without limits." dengan CTA "Start for free" dan "Explore templates".
- Footer: kolom OrbitDesk House / Explore / Company / Resources dan baris "OrbitDesk House is an open-source project" persis.
- Pricing: Free $0/mo dengan delapan fasilitas, Custom "By agreement" dengan tujuh fasilitas, dan teks paket kredit AI $10–$500 persis.
- Animasi §8A: pergantian isi canvas, pergantian kartu audiens, pergeseran carousel "Next topics" — diterapkan; reveal saat scroll — tidak ditebak.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Reveal saat scroll.
- Tujuan tautan nav "Design", "Canvas", "AI", "Docs", "Changelog", "Templates", "Log in" dan tautan "Learn more".
- Isi kartu audiens Marketing, Education, Personal.
- Detail isi tiap kartu template.
- Footer halaman Pricing (terpisah).
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
