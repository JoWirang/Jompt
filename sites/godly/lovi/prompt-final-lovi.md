# PROMPT FINAL — MetricFlow Works

Buat replika 1:1 situs MetricFlow Works (https://metricflowworks.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Sticky header | Load | Header (logo Lóvi + badge Google Play / App Store) tetap di atas saat halaman di-scroll ke footer | header position:fixed (terverifikasi di CSS); backdrop-filter 0,3s linear | Terverifikasi |
| 2 | Scroll-reveal sections | Scroll | Heading, phone mockup, kartu produk, stats dan kartu testimoni muncul / slide up saat masuk viewport | 0 @metricflowworks/animasi di CSS; reveal digerakkan JS (Framer Motion) | Terverifikasi |
| 3 | Face-scan phone mockup | Load | Scan frame / overlay dan kartu metrik (Skin age, Hydration, Skin Score) tampil di ponsel | 0 animasi di CSS; mockup digerakkan JS (Framer Motion) | Terverifikasi |
| 4 | Product / testimonial carousel | Scroll | Kartu tersusun dalam baris horizontal dengan panah ">" | tidak ada aturan marquee di CSS; carousel digerakkan JS | Terverifikasi |
| 5 | "WHAT IS LÓVI" strip (/careers) | Load | Strip teks berulang di /careers, bergaya marquee; gerakan horizontal tidak terkonfirmasi dari still screenshot | tidak ada aturan marquee di CSS/HTML mentah | BELUM terverifikasi |
| 6 | Routine-progress visual | Scroll | Progress bar / timeline ("Routine progress 62%", Week 1–Week 4) berubah dengan posisi scroll; statis di tiap still | 0 aturan animasi progress di CSS; digerakkan JS | Terverifikasi |
| 7 | Lazy-load / fade-in gambar | Load | Beberapa gambar homepage dilaporkan belum ter-decode di load pertama, lalu ter-decode saat scroll | 0 @metricflowworks fade di CSS; lazy-load digerakkan JS | Terverifikasi |
| 8 | Careers loading spinner | Load | Arc hitam melengkung di tengah halaman putih kosong, terlihat sebentar saat /careers pertama dibuka, lalu halaman ter-render | 0 elemen loader/spinner di HTML mentah | Terverifikasi |
| 9 | Video (11 <video> di HTML mentah) | Load | Tidak ada video yang terlihat diputar di observasi browser; HTML mentah berisi 11 <video> (loop+muted+playsinline, tanpa autoplay) | 11 <video> (loop+muted+playsinline, tanpa autoplay) di HTML mentah | BELUM terverifikasi |
| 10 | Cookie dialog muncul | Load | Pill gelap bawah-tengah "We use cookies here" + satu tombol "OK", hanya di load pertama | teks cookie tidak ada di HTML mentah (dialog dirender JS); tanpa nilai durasi di CSS | Terverifikasi |
| 11 | Loader / spinner homepage | Load | Tidak ada loader, spinner, atau teks "loading" di homepage, di load pertama maupun setelah reload | 0 elemen loader/spinner di HTML mentah | TIDAK ada |
| 12 | Reload mengembalikan posisi scroll ke footer | Load | Setelah reload, viewport tetap di footer (posisi scroll dipulihkan), tidak kembali ke atas | posisi scroll setelah reload digerakkan browser (scroll restoration); tanpa nilai durasi di CSS | Terverifikasi |

Ringkasan §8A: Terdokumentasi: 9 gerakan. Belum teramati: 2 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://metricflowworks.example — dicek terminal 28 Nov 2026, homepage 1.091.788 byte, CSS 0 file eksternal, total 332.300 karakter (6 blok <style> inline di homepage, situs Framer).
- Font: "ES Rebond Grotesque" (Regular / Medium), "Inter Display", "Inter", "Geist", "Apfel Grotezk". File woff2: nama hash acak (mis. 05KsVHGDmqXSBXM4yRZ65P8i0s.woff2).
- Warna token: latar #f6f5f4, #f6f6fa; teks #292824; putih #fefefe; aksen hijau #0fd97e; #eeefff, #151581.
- Prompt box / elemen utama: tidak tercatat — tidak ada prompt box / form utama di homepage. Elemen utama hero: H1 tidak ditemukan sebagai string utuh di HTML mentah (teks dirender JS dalam span Framer); container max-width 1200px.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Header backdrop-filter | 0,3s | linear | HTML inline style (6x) |
  | Scroll-reveal / section arrive | tidak tercatat di CSS | tidak tercatat | CSS (0 @metricflowworks/animasi) |
  | Face-scan mockup | tidak tercatat di CSS | tidak tercatat | CSS (0 @metricflowworks/animasi) |
  | Carousel produk / testimoni | tidak tercatat di CSS | tidak tercatat | CSS (tidak ada aturan marquee) |
  | "WHAT IS LÓVI" strip | tidak tercatat di CSS | tidak tercatat | CSS/HTML (0 "marquee") |
  | Routine-progress | tidak tercatat di CSS | tidak tercatat | CSS (0 aturan animasi progress) |
  | Lazy-load / fade-in gambar | tidak tercatat di CSS | tidak tercatat | CSS (0 @metricflowworks fade) |
  | Careers spinner | tidak tercatat di CSS | tidak tercatat | HTML (0 elemen loader/spinner) |
  | Video | 11 <video> loop+muted+playsinline, tanpa autoplay | tidak tercatat | HTML mentah |
  | Cookie dialog | tidak tercatat di CSS | tidak tercatat | HTML (teks cookie tidak ada di HTML mentah) |
  | Loader homepage | tidak tercatat di CSS | tidak tercatat | HTML (0 elemen loader/spinner) |
  | Scroll restoration setelah reload | digerakkan browser | tidak tercatat | — |
- Layout & mobile: container max-width 1200px; breakpoint 810px / 1200px; header position:fixed (2x di CSS); radius tersering 40px (19x), 24px (17x), 48px (12x); font-size tersering 16px, 48px, 36px; H1 HP/desktop tidak tercatat di HTML mentah (dirender JS).
- Yang BELUM TERAMATI: durasi/easing semua gerakan (0 @metricflowworks, 0 animation shorthand, 0 transition-duration di CSS — gerakan digerakkan JS Framer Motion, nilainya tidak ada di CSS/HTML yang terambil); ukuran H1 HP/desktop; apakah strip "WHAT IS LÓVI" bergerak; apakah video di HTML mentah diputar (autoplay tidak ada di markup, preload none).

## GENERATION PROMPT

Bangun replika MetricFlow Works dari spesifikasi di atas, memakai nilai terminal di atas untuk durasi/easing dan layout. Semua copy dari spesifikasi, bukan dari ringkasan prompt ini.
