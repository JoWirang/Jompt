# PROMPT FINAL — VergeCloud Systems

Buat replika 1:1 situs VergeCloud Systems (https://vergecloudsystems.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Blank-white load homepage | Load | Halaman putih kosong ~15 detik sebelum konten muncul, di load pertama dan setelah reload; tanpa spinner/teks loader yang terlihat | 0 <video> di HTML mentah; 1 kemunculan kata "loader" di HTML mentah, bukan elemen loader terlihat; keyframe spin 1s linear infinite + skeleton shimmer 1.2s infinite ada di CSS | Terverifikasi |
| 2 | Sidebar tetap di tempat | Scroll | Sidebar kiri (navigasi) tetap di tempat saat scroll dicoba; halaman tidak bisa di-scroll | position:sticky (terverifikasi di CSS) | Terverifikasi |
| 3 | Hover tooltip "Use Computer" | Hover | Tooltip "Use Computer" / "For work…" muncul saat pointer di atas kartu | animasi fadeIn 0,15s cubic-bezier(.16,1,.3,1) ada di CSS; pemakaian oleh tooltip tidak terkonfirmasi di markup | Terverifikasi |
| 4 | Baris "Trending:" | Load | Baris "Trending:" tidak bergerak antar view | keyframe marqueeLeft ada di CSS; 0 "marquee" di HTML mentah | Terverifikasi |
| 5 | Cookie dialog muncul | Load | Dialog cookie kanan-bawah muncul setelah load, tidak di-dismiss | teks cookie ada di HTML mentah (4×); tanpa nilai durasi di CSS | Terverifikasi |
| 6 | Video | Load | Tidak ada video player di homepage atau halaman lain yang diobservasi | 0 <video> di HTML mentah | Terverifikasi |
| 7 | Scroll tidak menggerakkan halaman | Scroll | Dua percobaan scroll ~0,7 layar tidak menghasilkan gerakan, section baru, atau footer | tidak ada scroll — viewport tetap (terverifikasi observasi) | Terverifikasi |
| 8 | Reload | Load | Setelah reload hasil identik: blank putih ~15 detik lalu tampilan sama + dialog cookie sama | posisi scroll setelah reload digerakkan browser (scroll restoration); tanpa nilai durasi di CSS | Terverifikasi |
| 9 | Spinner / skeleton (CSS saja) | Load | Tidak ada spinner/skeleton yang terlihat di observasi; keyframe spin dan skeleton shimmer ada di CSS | spin 1s linear infinite; skeleton shimmer 1.2s infinite (di CSS) | BELUM terverifikasi |
| 10 | 404 in-app (/pricing, /contact) | Load | Halaman 404 "Page not found" + "Error 404. Check the address and try again." + tombol "Return home"; grafis bintang besar di atas heading | H1 "Page not found" tidak ada di HTML mentah (dirender JS); tanpa nilai durasi di CSS | Terverifikasi |

Ringkasan §8A: Terdokumentasi: 9 gerakan. Belum teramati: 1 gerakan. Tidak ada: 0 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vergecloudsystems.example — dicek terminal 28 Nov 2026, homepage 20.771 byte, CSS 1 file, total 696.847 karakter.
- Font: Curious-Sans-1.002-VF + Curious-Serif-1.002-VF (woff2, preload). Fallback: -apple-system, BlinkMacSystemFont, Segoe UI, Helvetica, Arial, sans-serif.
- Warna token: --bg-subtle #d8f0f0 dan #eeece8; skala biru "fenrir" #f4f4ff s.d. #0f1a3e.
- Prompt box / elemen utama: kotak pencarian "Ask anything..." — H1 "What do you want to know?" tidak ditemukan di HTML mentah (dirender JS); container max-w dan grid tidak tercatat di HTML mentah (tidak ada class max-w-[...] / grid-cols-...).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Blank-white load | ~15 detik blank (observasi); 1 kemunculan kata "loader" di HTML, bukan elemen loader | tidak tercatat | HTML mentah + observasi |
  | Sidebar tetap di tempat | tidak berlaku (tanpa animasi) | tidak tercatat | CSS (position:sticky 5×) |
  | Hover tooltip | 0,15s (fadeIn) | cubic-bezier(.16,1,.3,1) | CSS (animasi fadeIn; pemakaian tooltip tidak terkonfirmasi) |
  | Baris "Trending:" | tidak tercatat | tidak tercatat | CSS (keyframe marqueeLeft ada; 0 "marquee" di HTML) |
  | Cookie dialog | tidak tercatat | tidak tercatat | HTML (teks cookie 4×) |
  | Video | 0 <video> di HTML mentah | tidak tercatat | HTML mentah |
  | Scroll tidak menggerakkan halaman | tidak tercatat | tidak tercatat | Observasi |
  | Reload | digerakkan browser (scroll restoration) | tidak tercatat | — |
  | Spinner / skeleton | spin 1s linear infinite; skeleton shimmer 1.2s infinite | linear / tidak tercatat | CSS (keyframe spin, _skeleton-shimmer-legacy) |
  | 404 in-app | tidak tercatat | tidak tercatat | HTML (H1 dirender JS) |
- Layout & mobile: breakpoint width>=640 / 768 / 1024 / 1280 / 1536; prefers-reduced-motion: reduce ada (12 aturan); radius tersering 4px, 12px, 24px, 32px, 999px; font-size tersering 0.875rem, 1rem, 0.75rem, 1.5rem; H1 HP/desktop tidak tercatat di HTML mentah (dirender JS).
- Yang BELUM TERAMATI: durasi/easing tooltip (animasi fadeIn di CSS belum tentu dipakai tooltip); apakah spinner/skeleton di CSS benar-benar tampil saat load (tidak terlihat di observasi); durasi blank-white ~15 detik adalah pengukuran observasi, bukan nilai CSS; ukuran H1 HP/desktop; apakah sidebar benar-benar sticky.

## GENERATION PROMPT

Bangun replika VergeCloud Systems dari spesifikasi di atas, memakai nilai terminal di atas untuk durasi/easing dan layout. Semua copy dari spesifikasi, bukan dari ringkasan prompt ini.
