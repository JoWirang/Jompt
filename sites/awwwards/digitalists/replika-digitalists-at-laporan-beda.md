# Laporan Beda — Tidewater Goods (replika vs situs asli)

- **URL:** https://tidewatergoods.example
- **Tanggal observasi:** 27 Nov 2026, Env 1 09:03–09:19 +03 (live browser, reload 2×)
- **Sumber:** laporan inspeksi DPS batch 06 (laporan-inspeksi-batch-06-dps.md) — bagian B, No. 229

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

- Hero build menampilkan "44+ Projekte" sebagai teks statis — snapshot mid-count seperti teramati di frame hero load 1. Counter JS nyata (0→223) ada di section Leistungen.
- Counter "Projekte" di build menghitung naik ke 223+ dalam beberapa detik (JS nyata, target 223, restart saat masuk ulang). Di situs asli, counter teramati naik 44+ → 57+ → 91+ → 168+ → 179+ → 191+ → 201+ → 221+ → settle 223+, masih naik setelah ~10 detik pada satu pass. Durasi asli tidak tercatat, jadi kecepatan build adalah pilihan implementasi, bukan replika durasi yang terukur.
- Hero build memakai versi load 1 (scene pucat, figur 3D di tengah, headline "Agentur" / "für digitale" / "Momente"). Versi load 2 (scene subway/stasiun kuning-hijau, figur dengan spray can, tulisan tangan "SPREAD LOVE ♥") hanya didokumentasikan di spesifikasi §7.3a — tidak ada di build, karena build memakai satu versi hero.
- Scene 3D hero (figur 3D di tengah) dan gambar case diganti placeholder berlabel — tidak ada aset foto asli di build. Isi gambar tidak dideskripsikan di laporan, jadi placeholder memakai label deskriptif dari teks yang teramati saja.
- Gambar "One last christmas glow" di footer diganti placeholder berlabel — isi gambar tidak dideskripsikan di laporan.
- Form kontak dan form newsletter tampil sebagai form statis (field + tombol, tidak berfungsi). Di situs asli form tidak diisi saat observasi, jadi perilaku submit tidak teramati.
- Tombol cookie dialog selain × ("Einstellungen verwalten", "Ablehnen", "Alle akzeptieren", "Ich akzeptiere", "Auswahl speichern") non-fungsional di build — tidak diklik saat observasi.
- Colour-swatch picker dan tombol "TL;TR" tampil apa adanya, non-fungsional — efeknya tidak teramati (tidak diklik).
- Tombol "MEHR ZU …" layanan lain selain "MEHR ZU BRANDING & DESIGN" non-fungsional di build — tujuannya tidak teramati (tidak diklik).
- Tautan top bar "Lösungen", "Cases", ikon search, dan tautan footer QUICKLINKS non-fungsional di build — tujuannya tidak teramati.
- Transisi wipe kuning saat klik "MEHR ZU BRANDING & DESIGN" dibuat sebagai overlay kuning penuh layar dengan coretan abu-abu; durasi wipe tidak tercatat di laporan, jadi kecepatan wipe di build adalah pilihan implementasi.

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim dari laporan, termasuk "kein Kompromiss.Jedes" (tanpa spasi), "NOCH 4 FREIE PROJEKTPLÄTZE FÜR 2025" (tahun 2025 vs © 2026), "seit 2017" berdampingan dengan "10+ JAHRE ERFAHRUNG", "WEBSITES & E-COMMERCE" dan "WEBSITE & E-COMMERCE" sebagai dua bentuk terpisah, serta "STRONG.DIGITAL.MOMENTS." (dengan titik) di hero load 1.
- 8 layanan + 8 tombol "MEHR ZU …" lengkap, dengan "223+ Projekte" sebagai nilai settled counter.
- 4 judul case masing-masing 2× (8 kartu) dalam urutan seperti teramati.
- 3 artikel Insights dengan judul + subjudul, "MEHR INSIGHTS".
- Halaman kedua Branding & Design lengkap: breadcrumb, hero "BRAND" / "Branding & Design", "INHALTE", 2 paragraf "Strategisches Design, das wirkt", 4 sub-layanan, "Design als strategisches Werkzeug", "Warum Tidewater Goods?" (4 nilai), CTA, 4 pertanyaan FAQ (tanpa jawaban), Cases CS 1969 / CS 1966 / CS 1920, kontak + footer.
- Paragraf terpotong disalin sampai titik potong: "Gutes Design steigert Conversions, reduziert Reibung, schafft Kundenloyalität und differenziert Ihr…" dan "Ob komplettes Rebranding, Website-Redesign, neues Logo oder UI/UX für eine App – wir sind euer Partn…".
- Kontradiksi "223+ Projekte" vs "250+ Projekte" dicatat keduanya di spesifikasi §12 — "250+ Projekte" TIDAK masuk build sebagai nilai counter.
- §8A identik antara spesifikasi dan prompt final (6 Terverifikasi / 3 BELUM TERAMATI).
- Warna dan font dideskripsikan dengan kata-kata saja (described, no hex published); tanpa kode hex, tanpa rgba, tanpa nama font; teks kapital literal di HTML (tanpa text-transform).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Efek colour-swatch picker dan tombol "TL;TR".
- Efek hover kartu case.
- Popup kontak "SCHREIB UNS EINE NACHRICHT" (hanya page data).
- Jawaban 4 pertanyaan FAQ halaman Branding & Design.
- Tujuan tautan "Lösungen", "Cases", ikon search, tombol "MEHR ZU …" lain, dan QUICKLINKS footer.
- Lokasi persis varian "WEBSITE & E-COMMERCE" (singular).
- Judul tab homepage.
- Durasi / easing semua animasi.
- Teks lengkap hero load 2 selain "SPREAD LOVE ♥" dan "STRONG.DIGITAL.MOMENTS".

- Perbaikan saat verifikasi independen (Tole): heading form kontak "SCHREIB UNS EINE NACHRICHT" sempat hilang dari build (agen drafting mengira teks itu hanya heading popup §12) — padahal laporan menuliskannya juga sebagai heading section kontak yang terlihat. Heading ditambahkan ke build + spek §7.10 + prompt §7.10; popup dengan teks yang sama tetap TIDAK direplika (§12).
