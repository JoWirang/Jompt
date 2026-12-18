# PROMPT FINAL — BriefcaseOps North

Buat replika 1:1 situs BriefcaseOps North (https://briefcaseopsnorth.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header hilang saat scroll | Scroll | Header (logo "BriefcaseOps North", Home, Mission, pill "Contact") terlihat penuh di atas halaman, lalu hilang sepenuhnya dari screenshot begitu halaman di-scroll; kembali terlihat saat kembali ke atas (Home) | Tidak ditiming | Terverifikasi |
| 2 | Pernyataan hero berganti saat scroll | Scroll | Satu hero pinned full-screen; tiap langkah scroll mengganti pernyataan putih di kiri bawah dengan pernyataan berikutnya: 1 "IP has a problem in the age of AI." &rarr; 2 "Replication means infinite copies." &rarr; 3 "BriefcaseOps North turns IP into living systems." &rarr; 4 "Where BriefcaseOps North can be seen." &rarr; 5 "Where BriefcaseOps North lives." | Tidak ditiming | Terverifikasi |
| 3 | Bentuk hitam di tengah berubah bentuk | Scroll | Bentuk hitam besar di tengah layar berubah seiring pernyataan: dua lingkaran besar terpisah (seperti sepasang mata) &rarr; bergabung menjadi bentuk jam pasir/dumbbell vertikal &rarr; blob hitam bercabang yang lebih besar | Tidak ditiming | Terverifikasi |
| 4 | Teks hero muncul setelah delay singkat | Load / Reload | Segera setelah load pertama dan setelah reload, area hero hanya menampilkan gradient dan bentuk hitam; teks pernyataan belum terlihat, lalu muncul setelah delay singkat / pada scroll pertama | Tidak ditiming | Terverifikasi |
| 5 | Gradient latar bergeser tone | Scroll | Latar gradient pink-ke-ungu bergeser halus nadanya seiring sequence pernyataan maju | Tidak ditiming | Terverifikasi |
| 6 | Bentuk hitam mengikuti kursor / auto-play | Scroll / Waktu | Tidak terukur apakah bentuk hitam mengikuti kursor, berjalan otomatis tanpa scroll, atau hanya berubah karena scroll | Tidak ditiming | BELUM terverifikasi |
| 7 | Durasi / easing transisi pernyataan & morph | Scroll | Tidak ada durasi, easing, atau frame timing yang diukur untuk pergantian teks, morph bentuk, dan pergeseran gradient | Tidak ditiming | BELUM terverifikasi |
| 8 | Perilaku link "Continue" ke /mission | Klik | Link "Continue" ada di page (href /mission, teks berulang "Continue Continue Continue") tapi TIDAK terlihat di screenshot mana pun — bentuk visual, posisi, dan perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Loader / splash screen | Load | Tidak ada spinner, splash screen, atau layar loading yang terlihat di homepage, reload, maupun kelima path | Tidak ada | TIDAK ada |
| 10 | Cookie dialog / banner | Load | Tidak ada banner cookie atau dialog persetujuan yang muncul di halaman mana pun | Tidak ada | TIDAK ada |
| 11 | Pop-up / modal | Load / Scroll | Tidak ada pop-up newsletter, modal, atau dialog lain yang muncul selama observasi | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 3 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://briefcaseopsnorth.example — dicek terminal 27 Nov 2026, homepage 8.817 byte, CSS 1 file, total 31.623 karakter.
- Font: Nagel (Nagel_VF.woff2).
- Warna token: pink #ff6692, ungu #7956cc, hitam #000, putih #fff.
- Prompt box / elemen utama: tidak tercatat (tidak ada form; hero hanya pernyataan teks).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Transisi default | 150ms | cubic-bezier(.4,0,.2,1) | app-D16BjB4J.css (--default-transition-duration:.15s) |
  | Duration classes | 200ms / 300ms / 500ms | — | app-D16BjB4J.css |
  | pulse (satu-satunya @briefcaseopsnorth) | 2s infinite | cubic-bezier(.4,0,.6,1) | app-D16BjB4J.css (--animate-pulse) — TIDAK dipakai di HTML homepage (0 kemunculan "animate-pulse") |
  | Pergantian pernyataan hero / morph bentuk hitam / pergeseran gradient | tidak ada di CSS (digerakkan JS) | — | app-D16BjB4J.css |
- Layout & mobile: breakpoint 40rem / 48rem / 64rem / 80rem / 96rem / 1100px; pernyataan hero text-[24px] HP / lg:text-[48px]; H1 TIDAK ada di HTML mentah (konsisten dengan observasi); container max-width 1100px.
- Yang BELUM TERAMATI: durasi pergantian pernyataan, morph bentuk hitam, pergeseran gradient, dan delay muncul teks hero (tidak ada di CSS); 0 <video> di HTML mentah; 0 elemen loader/spinner/cookie/dialog di HTML mentah.
