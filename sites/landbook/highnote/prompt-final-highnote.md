# PROMPT FINAL — BeaconStack Systems

Buat replika 1:1 situs BeaconStack Systems (https://beaconstacksystems.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Kata hero berputar: Issuing → Acquiring → Credit | Load / Reload | Kata tunggal yang berputar di atas "Built for You." terbaca "Issuing" di tampilan pertama, "Acquiring" di tampilan kedua, dan "Credit" setelah reload dan kembali ke atas; H1 di struktur halaman adalah "The only payments platform built for you." | rotasi kata 15 detik cubic-bezier(.16,1,.3,1) infinite; tiap kata delay 2,5 detik (6 slot: 0/2,5/5/7,5/10/12,5 detik) | Terverifikasi |
| 2 | Video customer stories diputar (caption berubah) | Load | Video customer stories tampak diputar: caption WorkWhile berubah antar tampilan, termasuk "pay your labor immediately.", dan caption Coinflow mencakup "is connecting networks," | 0 <video> di HTML mentah (video customer stories dimuat via JS/iframe) | Terverifikasi |
| 3 | Panel kode developer diketik ulang | Load / Scroll | Panel kode developer berubah antar tampilan: di satu tampilan query dan response lengkap terlihat; di tampilan berikutnya hanya baris pembuka sampai "createPaymentCard(" yang terlihat, seolah kode sedang diketik lagi | Tidak ditiming | Terverifikasi |
| 4 | /pricing: heading dan kartu blur dengan glow hijau lalu tajam | Load | Di /pricing, screenshot pertama menampilkan heading dan kartu blur dengan glow hijau, dan tampilan berikutnya tajam | glow hijau 1,6 detik forwards (LtC6Qa_glowPulse, CSS) + entrance fadeup .5–.6 detik ease | Terverifikasi |
| 5 | Gambar termuat progresif | Load | Gambar termuat progresif: saat load pertama 11 gambar homepage masih pending, dan screenshot berikutnya menampilkannya ter-decode; gambar artikel insights dan dua ikon kecil seksi developer masih kotak abu-abu kosong di satu screenshot tengah scroll, lalu termuat kemudian | gambar loading=lazy di HTML mentah; skeleton sweep 1 detik linear infinite hanya definisi di CSS (tidak dipakai di homepage) | Terverifikasi |
| 6 | Lompatan posisi scroll kembali ke customer stories | Scroll | Satu anomali scroll teramati: setelah mencapai seksi developer, satu scroll ke bawah ~0.7 layar menampilkan seksi customer-stories lagi, bukan seksi insights; scroll berikutnya kembali ke seksi developer, dan langkah berikutnya mencapai insights, closing call to action, dan footer secara normal; penyebab tidak diketahui | Tidak ditiming | Terverifikasi |
| 7 | Header tidak sticky | Scroll | Header ada di atas halaman, tetapi di setiap screenshot setelah scroll ke bawah tidak lagi terlihat di atas viewport, dan scroll ke atas ~0.7 layar dari dekat footer tidak mengembalikannya ke tampilan; header terlihat lagi hanya setelah kembali ke bagian paling atas halaman | nav position:relative (bukan sticky/fixed) di HTML mentah; tidak ada elemen <header> di HTML mentah (di-render JS) | Terverifikasi |
| 8 | Kata berputar hero di luar Issuing / Acquiring / Credit | Load | Hanya tiga kata yang terlihat ("Issuing", "Acquiring", "Credit"); apakah kata berputar bersiklus melalui kata lain tidak terverifikasi | rotasi kata mencakup lebih dari 3 kata: 6 slot di CSS; teks di HTML mentah: Issuing, Acquiring, Credit, Money Movement, Real-Time Ledgering | BELUM terverifikasi |
| 9 | Mekanisme header: non-sticky vs sembunyi saat scroll | Scroll | Hanya teramati header tidak ada setelah scroll ke bawah dan tidak kembali setelah satu scroll ke atas 0.7 layar; apakah header secara teknis non-sticky atau bersembunyi saat scroll ke bawah dan muncul kembali setelah scroll ke atas yang lebih panjang tidak terverifikasi | nav position:relative (bukan sticky/fixed) di HTML mentah; tidak ada aturan sticky header di CSS | BELUM terverifikasi |
| 10 | Ejaan baris fitur pricing "Apple Pay and Goggle Pay wallet support" | Load | Page text memberikan satu baris fitur pricing sebagai "Apple Pay and Goggle Pay wallet support"; ejaan itu tidak dapat dikonfirmasi dari screenshot, jadi tidak dikutip sebagai terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 11 | Loader / spinner sebagai elemen tersendiri | Load | Tidak ada loader atau spinner yang terlihat sebagai elemen tersendiri | tidak ada elemen loader di HTML mentah (0 kemunculan 'loader' di HTML; keyframe loader 2 detik ease-in-out infinite hanya definisi di CSS) | TIDAK ada |
| 12 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog, consent banner, pop-up, jendela chat, atau overlay newsletter yang muncul di homepage atau sub-page mana pun, dan tidak ada yang ditutup | tidak ada elemen cookie di HTML mentah dan CSS (0 kemunculan 'cookie') | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 7 gerakan. Belum teramati: 3 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://beaconstacksystems.example — dicek terminal 27 Nov 2026, homepage 101.912 byte, CSS 4 file Next.js, total 380.691 karakter (12na2x_8dlglo.css 13.485 + 2bsl7snsogit5.css 228.234 + 2pxyv1xk4hy65.css 116.765 + 3dva-hs7-dolf.css 22.207).
- Font: Helvetica Now Display (H1) + Helvetica Now Text + SF Mono / Space Mono (kode). H1: "The only payments platform built for you." (sr-only di HTML), 11vw HP / 60px (md:text-6xl) / 100px desktop (lg:text-[100px]).
- Warna token: teks #0a0a0a, latar krem #f5f3eb, ash #e2e0d6, hijau lime #4eed9b / #55f5a3, #e1ff25; radius tersering 10px (34×), tombol 25px, nav 28px, halaman 40px.
- Prompt box / elemen utama: nav position:relative (bukan sticky/fixed); tidak ada elemen <header> di HTML mentah (di-render JS); default transition 150ms (--default-transition-duration:.15s); easing tersering cubic-bezier(.76,0,.24,1) 103×.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Rotasi kata hero | 15 detik infinite, tiap kata delay 2,5 detik (6 slot: 0/2,5/5/7,5/10/12,5) | cubic-bezier(.16,1,.3,1) | CSS (._ahdkW_word, _ahdkW_rotateWord) |
  | Text cycle (demo) | 14 detik step-end infinite | step-end | CSS (_xqChq_textCycle, gsNWLa_textCycle) |
  | Card glow hijau | 1,6 detik forwards | — | CSS (LtC6Qa_glowPulse) |
  | Entrance fadeup | 0,5–0,6 detik, delay 0,2–0,5 detik | ease | CSS (fadeup) |
  | Entrance komponen | 0,6 detik, delay 0,2 / 0,35 detik | — | CSS (*_entrance) |
  | Timeline rail head | 0,44 detik | linear | CSS (hn-timeline-rail-head) |
  | Toggle / tile | 0,5 detik | — | CSS (*_toggleOn, *_tileIn) |
  | Marquee | 40 detik linear infinite | linear | CSS (--animate-marquee) — TIDAK dipakai di homepage (0 kemunculan animate-marquee di HTML) |
  | Loader (definisi) | 2 detik ease-in-out infinite | ease-in-out | CSS (--animate-loader) — TIDAK dipakai di homepage |
  | Skeleton sweep (definisi) | 1 detik linear infinite | linear | CSS (mint-skeleton-sweep) — TIDAK dipakai di homepage |
  | Transisi umum | 0,2 / 0,24 / 0,3 / 0,4 / 0,5 / 0,55 / 0,7 detik | cubic-bezier(.22,1,.36,1) / cubic-bezier(.76,0,.24,1) | CSS |
- Layout & mobile: breakpoint 640 / 1024px (48rem / 64rem / 80rem / 96rem); container max-w-screen-xl (1280px); H1 11vw HP / 60px tablet / 100px desktop; prefers-reduced-motion: reduce 35 aturan.
- Yang BELUM TERAMATI: durasi pengetikan panel kode developer (panel Query/Response TIDAK ada di HTML mentah — di-render JS; tidak ada keyframe pengetikan yang dapat dipetakan); durasi/penyebab lompatan posisi scroll (anomali scroll; ada keyframe scroll di CSS — xzOgaG_scroll, jTXd5G_scroll — tetapi durasi lompatan tidak terukur); ejaan baris fitur pricing (bukan animasi).
- Temuan penting: 0 <video> di HTML mentah (video customer stories dimuat via JS/iframe) — dicatat di §8A baris 2. Rotasi kata hero mencakup LEBIH dari 3 kata: 6 slot di CSS dengan teks di HTML mentah Issuing, Acquiring, Credit, Money Movement, Real-Time Ledgering — dicatat di §8A baris 8, status tetap "BELUM terverifikasi" (perlu keputusan Moy apakah status harus berubah). Marquee 40 detik, loader 2 detik, dan skeleton sweep 1 detik hanya definisi di CSS (tidak dipakai di homepage) — sengaja tidak dipetakan sebagai animasi aktif.
