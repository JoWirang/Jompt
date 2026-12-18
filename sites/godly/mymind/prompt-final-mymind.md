# PROMPT FINAL — Alder Systems West

Buat replika 1:1 situs Alder Systems West (https://aldersystemswest.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Fade-in teks (pucat → normal) saat load | Load | Heading dan body text mula-mula sangat pucat lalu tampil normal — konsisten dengan fade-in saat load; terlihat juga di halaman pricing, 404, dan Mind Palace | transition all 0,7 detik cubic-bezier(0.19,1,0.22,1) (--ease-out-expo) | Terverifikasi |
| 2 | Header pill mengambang tetap terlihat saat scroll | Scroll | Header pill putih tetap terlihat/pinned di atas selama scroll | header .semplice-navbar position:fixed (class sticky-nav di HTML); transisi none pada .sticky-nav | Terverifikasi |
| 3 | Overlay "Watch the intro" muncul lalu hilang | Scroll | Setelah scroll pertama, overlay "Watch the intro" besar dan tembus pandang terlihat di atas hero yang memudar; tidak ada di screenshot pertama dan hilang di screenshot berikutnya | header-video fade-in 2 detik cubic-bezier(0.25,0.89,0.58,1) (opacity 0 → 1, scale 0,9 → 1) | Terverifikasi |
| 4 | Visual hourglass bertitik berubah saat scroll | Scroll | Visual jam pasir bertitik di section "Just save it" berubah posisi/jumlah titik terisi antar screenshot saat scroll | keyframe donut-rotate ada di CSS tapi tidak dipakai aturan animation mana pun | Terverifikasi |
| 5 | Section panjang pinned/scroll-driven | Scroll | Beberapa langkah scroll 0.7 layar melewati area oranye "Folders are dead" yang sama dan visual "Just save it" yang sama sebelum halaman bergerak — scrollbar bergerak lambat relatif terhadap jumlah langkah scroll | tidak ada position:sticky untuk section di CSS (satu-satunya sticky hanya .wp-block-video [poster] di @aldersystemswest); section pinned digerakkan JS | Terverifikasi |
| 6 | Gambar moodboard dan kartu fitur berubah saat scroll | Scroll | Gambar moodboard dan gambar kartu fitur berubah antar screenshot selagi scroll melewati section tersebut | tidak ada aturan moodboard di CSS; perubahan gambar digerakkan JS (scroll) | Terverifikasi |
| 7 | Pemutaran video "Watch the intro" | Klik | Tombol "Watch the intro" tidak diklik — apakah di baliknya video atau efek scroll tidak terverifikasi | autoplay (header-video: autoplay muted loop terverifikasi di HTML mentah) | BELUM terverifikasi |
| 8 | Demo "SEE THE MAGIC OF SMART BOOKMARKING" | Klik | Tautan tidak diklik — konten demo di baliknya tidak terverifikasi | autoplay (smart-bookmarking-video: muted playsinline autoplay terverifikasi di HTML mentah) | BELUM terverifikasi |
| 9 | "HOW TO SAVE ANYTHING TO YOUR NEW MIND" | Klik | Tautan tidak diklik — konten di baliknya tidak terverifikasi | autoplay (adding-to-mymind-video: muted playsinline autoplay loop terverifikasi di HTML mentah) | BELUM terverifikasi |
| 10 | "WATCH THE VIDEO" | Klik | Tautan tidak diklik — video di baliknya tidak terverifikasi | autoplay (searching-mymind-video: muted playsinline autoplay loop terverifikasi di HTML mentah) | BELUM terverifikasi |
| 11 | Loader / spinner | Load | Tidak ada spinner atau indikator progress loading yang terlihat | 0 elemen loader di HTML mentah; keyframe nprogress-spinner hanya definisi library (tidak dipakai di homepage) | TIDAK ada |
| 12 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog, consent banner, atau pop-up yang terlihat di kunjungan ini | 0 'cookie' di HTML mentah dan CSS | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://aldersystemswest.example — dicek terminal 27 Nov 2026, homepage 134.677 byte, CSS 4 file (1 gagal: fonts.net cssapi mengembalikan halaman HTML error, bukan CSS), 3 file CSS situs total 301.240 karakter (fonts.css 4.280 + home.css 203.344 + styles.css 93.632) + 3 blok <style> inline 6.944 karakter.
- Font: FKRomanStandard-Light/Regular, Inter (Regular/Medium), Louize, Avenir LT (file woff2 di /assets/fonts/).
- Warna token: #000000 (251×), #ff5924 oranye (57×), #777777, #ffffff, #f5f7f9.
- Prompt box / elemen utama: H1 "Remember everything. Organize nothing." class mm-title, --fs: 7.778rem (≈140px pada root 18px), --lh: 6.889rem; header .semplice-navbar position:fixed, class sticky-nav; 6 <video> semua autoplay+muted+loop+playsInline (header-video, video1, video2, smart-bookmarking-video, adding-to-mymind-video, searching-mymind-video).
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Fade-in teks | 0,7 detik | cubic-bezier(0.19,1,0.22,1) | transition: all 0.7s var(--ease-out-expo) (17×) |
| Header-video fade-in | 2 detik | cubic-bezier(0.25,0.89,0.58,1) | .header-video transition: all 2s (opacity 0 → 1, scale 0,9 → 1) |
| Pop / pop-out | 0,2 detik | ease-in-out forwards | keyframe pop / pop-out |
| Transisi umum | 0,15 / 0,2 / 0,25 detik | linear / ease-in-out | transition: all .15s/.2s linear, all .25s ease-in-out |
| Donut-rotate (hourglass) | — | — | keyframe ada di CSS, tidak dipakai aturan animation mana pun |
| NProgress spinner | — | — | keyframe nprogress-spinner hanya definisi library, tidak dipakai di homepage |
- Layout & mobile: breakpoint 544/768/992/1170px; H1 ≈140px desktop (--fs 7.778rem, root 18px).
- Yang BELUM TERAMATI: file CSS fonts.net gagal diunduh (mengembalikan HTML error, bukan CSS); tidak ada aturan moodboard/pinned-section di CSS (perubahan gambar + section pinned digerakkan JS); tidak ada elemen loader/cookie di HTML mentah dan CSS; keyframe donut-rotate tidak dipakai; H1 memakai --fs/--lh variabel (ukuran HP tidak terurai dari CSS yang diunduh).
