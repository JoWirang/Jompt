# Laporan Beda — Cinder Press North (replika vs situs asli)

- **URL:** https://cinderpressnorth.example
- **JENIS SITUS:** Portofolio fotografer / sutradara film
- **Tanggal observasi:** 29 Nov 2026 ~11:07 Makkah
- **Sumber:** laporan inspeksi batch-120-dps-godly (laporan-inspeksi-batch-120-dps.md) + replika-daniellelevitt-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Portraits sebagai view terpisah; Menu overlay di dalam file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, pink, pink pucat, biru pucat, cokelat gelap, cokelat-olive — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero kolase | Delapan foto portrait asli berlapis di atas nama raksasa | Delapan blok placeholder berlabel "Foto kolase" — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 3 | Homepage | Intro | Warna splash dan logo ACAK per load (4 bg × 4 warna logo + 8 set tema) | Warna load pertama dibangun (pink pucat / biru pucat → putih / pink-merah); keacakan dicatat di §11, bukan diacak di build | Tidak ada — warna load pertama sesuai instruksi drafting | — |
| 4 | Homepage | Hero / Bio | Parallax: nama bergerak dan berubah warna saat scroll; background putih → cokelat gelap saat bio muncul | Bio tampil sebagai section cokelat gelap statis di bawah hero; nama tidak bergerak saat scroll (r2 BELUM — posisi/warna ditentukan scroll) | Amati ulang dan verifikasi parallax bila diperlukan; jangan bangun dari tebakan | Low |
| 5 | Homepage | Menu overlay | Overlay pink dibuka dengan transisi CSS (bg 0,5 detik, item stagger 0,5–0,65 detik — nilai terminal) | Overlay dibuka instan tanpa fade/slide (r3 BELUM — dialog tanpa slide/fade teramati di screenshot) | Nilai terminal dicatat di section INSPEKSI TERMINAL; jangan bangun animasi dari nilai itu selama baris §8A BELUM | Low |
| 6 | Homepage | Kolase | Hover foto scale 1,1 selama 0,5 detik (nilai terminal CSS) | Tidak ada efek hover (r4 BELUM — tidak ada perubahan terlihat di screenshot) | Sama seperti No. 5 — nilai terminal-only | Low |
| 7 | Portraits | Grid | Foto-foto asli (PAPER, MAISIE WILLIAMS, HOTEL CHEL…, STYLE, MARINA ABRAMOVIĆ, THE ARTIST AT 80, THE ART ISSUE) | Blok placeholder berlabel dengan teks di dalam foto yang dikutip apa adanya | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 8 | Portraits | Grid | Placeholder gelap dulu, lalu foto muncul ~6 detik (loading) | Grid langsung menampilkan placeholder berlabel (loading tidak dibangun) | Amati ulang mekanisme load bila diperlukan; placeholder gelap adalah loading, bukan animasi terverifikasi | Low |
| 9 | Semua | Semua | Homepage + Portraits sebagai halaman terpisah (URL berbeda) | Satu file index.html; Portraits sebagai view terpisah yang diganti lewat overlay Menu (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 10 | Homepage | Kontak | Link Instagram dan alamat email (tujuan klik tidak teramati) | Link tampil sebagai teks; tidak berfungsi di build (tujuan BELUM TERAMATI) | Cek tujuan tautan di situs asli | Low |
| 11 | Homepage | Penutup | "Back to top" (perilaku klik tidak teramati) | Teks tampil; klik menggulir ke atas di build (perilaku standar, bukan teramati) | Cek perilaku klik di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk bio "Cinder Press North¹ is a film director and photographer whose work covers two decades of documenting music, art, fashion, and celebrity." (superscript "1" tanpa footnote, sesuai aslinya), seluruh kontak empat kolom (Studio, Syndication, Social, Agent), dan "Index — Back to top".
- Top bar: "D — L" kiri, "Menu" kanan.
- Menu overlay: "D — L", "Close", "Portraits¹²³", "Projects⁵³", "Commissions⁵⁵", "Film²⁶", "Diary³⁰¹", "Books", "Instagram — 2026©", "About" — persis termasuk superscript angka.
- Halaman Portraits: grid foto saja, tanpa heading — sesuai aslinya.
- Teks di dalam foto Portraits dikutip apa adanya: "PAPER", "MAISIE WILLIAMS", "HOTEL CHEL…" (terpotong, tidak dilengkapi), "STYLE", "MARINA ABRAMOVIĆ", "THE ARTIST AT 80", "THE ART ISSUE".
- Intro animasi §8A r1 dibangun dengan timing terukur: splash tampil 3 detik, keluar 0,5 detik; nama ganti warna 0,5 detik; kolase fade + scale 0,5 detik (media delay 0,5 detik); timeline mulai 4 detik.
- Animasi §8A r2–r5: tidak ada yang dibangun — semuanya BELUM, durasi "tidak tercatat", sesuai keputusan parent.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Teks footnote untuk superscript "1" di bio.
- Perilaku hover 7 foto kolase yang tidak di-hover.
- Perilaku hover/klik link kontak (Instagram, alamat email).
- Perilaku klik "Back to top".
- Isi halaman Projects, Commissions, Film, Diary, Books, About.
- Teks lengkap di dalam foto Portraits selain yang dikutip ("HOTEL CHEL…" terpotong).
- Durasi / easing baris §8A r2, r3, r4, r5 (tidak tercatat).
- Tablet dan mobile: not verified.
