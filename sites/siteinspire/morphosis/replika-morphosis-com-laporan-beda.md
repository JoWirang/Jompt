# Laporan Beda — Forma Studio Group (formastudiogroup.example)

- Nomor gabungan: 491 (DPS-500 #291), SiteInspire.
- Sumber: laporan inspeksi batch 59 (observasi live 28 Nov 2026) + inspeksi terminal batch 59.
- Build: `index.html` — satu file mandiri (CSS/JS inline, tanpa aset eksternal, tanpa gambar).

## Yang direplika

1. Load: layar hitam yang memudar ke foto layar penuh — fade 50ms ease, nilai terukur terminal (`.mobile-video` fadeIn 50ms ease) untuk gerakan load yang terverifikasi browser (§8A No. 1).
2. Menu kiri fixed: "Forma Studio Group", "Architecture", "Planning", "Tangents", "Research", "News" (kuning); ikon kamera kecil abu-abu di kanan atas (digambar dengan CSS).
3. Hero layar penuh berupa placeholder foto berlabel: gedung modern abu-abu pucat berfasad melengkung, siluet pohon gelap, langit abu-abu biru.
4. Hover "News" memunculkan panel preview putih berisi teks miring kuning "Performance Hall and Music Building takes shape at UT Dallas" — muncul seketika tanpa animasi, sesuai observasi browser.
5. Halaman Architecture sebagai tampilan kedua di file yang sama (tautan "Architecture" di menu): halaman putih, menu yang sama dengan latar abu-abu gelap, filter "A-Z", "Year", "Type", tanpa proyek.

## Yang tidak direplika / berbeda

1. Foto hero adalah placeholder berlabel, bukan foto asli.
2. Panel preview hover News TIDAK memakai fade terminal `.news-box` 1s ease + delay 1s — observasi browser menunjukkan panel muncul tanpa gerakan teramati, jadi nilai terminal itu hanya tercatat di section INSPEKSI TERMINAL prompt.md dan §12 spec, tidak dipakai di build maupun di §8A.
3. Ukuran huruf menu di build memakai 2.5rem (nilai terukur breakpoint kecil di terminal) agar "Architecture" muat dalam menu 300px; nilai desktop terukur adalah 3.5rem.
4. "Planning", "Tangents", dan "Research" tidak berfungsi di build — isinya tidak diamati di observasi.
5. Tidak ada banner cookie/consent di build — tidak ada yang terlihat di observasi.
6. Tidak ada headline/body copy dan tidak ada footer di build — tidak ada yang teramati.
7. Durasi animasi: §8A 1/2 terverifikasi (No. 1: 50ms, ease; No. 2: BELUM TERAMATI, tidak tercatat).
8. Hanya ukuran desktop yang diobservasi; tampilan lain tidak terverifikasi.
