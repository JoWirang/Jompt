# PROMPT FINAL — MetricFlow Group

Buat replika 1:1 situs MetricFlow Group (https://metricflowgroup.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Announcement bar + header sticky | Scroll | Bar pengumuman lime dan header putih KEDUANYA tetap menempel di atas viewport di setiap posisi scroll yang diamati, termasuk di footer | 0,38 detik cubic-bezier(.215,.61,.355,1) (background-color nav) | Terverifikasi |
| 2 | Header menutupi baris atas footer | Scroll | Di bawah halaman, header sticky menutupi baris atas footer (logo footer sebagian terpotong olehnya) | tidak tercatat | Terverifikasi |
| 3 | Cookie dialog di semua halaman | Load | Dialog "We use cookies" muncul di SEMUA halaman/tab termasuk halaman 404 bermerek; TIDAK pernah ditutup | tidak tercatat | Terverifikasi |
| 4 | Cookie dialog menutupi pojok kanan bawah | Scroll | Dialog menutupi konten di pojok kanan bawah di setiap posisi scroll — terutama bagian bawah footer dan, di halaman blog/contact, sebagian konten kanan | tidak tercatat | Terverifikasi |
| 5 | Cookie dialog muncul lagi setelah reload | Reload | Setelah reload, dialog cookie muncul lagi di pojok kanan bawah, kembali menutupi sebagian baris bawah footer | tidak tercatat | Terverifikasi |
| 6 | Logo strip render setelah gagal decode awal | Load | Saat load pertama, 14 logo di strip "TRUSTED BY GLOBAL LEADERS" dilaporkan gagal decode; di tampilan berikutnya strip ter-render | tidak tercatat | Terverifikasi |
| 7 | Section tinggi / pinned saat scroll lambat | Scroll | Seksi statistik/outcomes dan seksi kategori butuh beberapa langkah scroll 0,7–1,0 layar untuk dilewati; posisi tampak bergerak sedikit antar langkah — konsisten dengan section tinggi/pinned, tapi TIDAK diukur | tidak tercatat | BELUM terverifikasi |
| 8 | Statistik count-up saat scroll | Scroll | Apakah angka statistik menghitung naik (count-up) saat scroll TIDAK terverifikasi | tidak tercatat | BELUM terverifikasi |
| 9 | Logo strip bergerak | Scroll | Apakah strip logo bergerak (marquee) TIDAK terverifikasi | tidak ada animasi marquee di CSS | BELUM terverifikasi |
| 10 | Hero video / lightbox diputar | Klik | Area video/lightbox hero TIDAK dimainkan; kontrol "open lightbox" TIDAK diklik | 0,8 detik linear infinite (spinner lightbox); 6 <video> tab-video tanpa autoplay di HTML mentah | BELUM terverifikasi |
| 11 | Kartu carousel Categories selain yang terlihat | Klik | Carousel "1 / 4"–"4 / 4" TIDAK digeser (tombol Next TIDAK diklik); kartu ke-4 "Global Trade" TERPOTONG ("So finance doesn’t …") | tidak tercatat | BELUM terverifikasi |
| 12 | Dropdown menu header dibuka | Klik | Dropdown "AI Teams", "Company", "Learn" TIDAK dibuka — isinya TIDAK terverifikasi | 0,34 detik cubic-bezier(.165,.84,.44,1) (ikon dropdown); link 0,3 detik | BELUM terverifikasi |
| 13 | Loader / splash screen | Load | Tidak ada loader, splash screen, spinner, atau interstitial di homepage maupun kelima path | Tidak ada | TIDAK ada |
| 14 | Harga produk | Load | Tidak ada harga produk, tier, atau jumlah mata uang untuk produk di mana pun; /pricing adalah 404 | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 6 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://metricflowgroup.example — diperiksa 27 Nov 2026 via curl (terminal). Homepage 191.237 byte. 2 file CSS Webflow, total 122.779 karakter. Tidak ada situs yang diblokir.

Font: "Fustat" (sans), "BL Pylon Serif", "Geist Mono".

Warna token: tidak ada token warna bernama di CSS (Webflow menulis nilai hex langsung di aturan; contoh yang muncul: #0082f3, #0d0b08).

Prompt box / elemen utama: nav_component background-color; H1: 72px (4,5rem) desktop / 52px (≤991px) / 40px (≤767px). 6 `<video class="tab-video" muted playsinline preload="none">` di HTML mentah, 0 di antaranya punya atribut autoplay. Lightbox hero memakai spinner Webflow.

Durasi & easing:

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Nav background-color (nav_component) | 0,38 detik | cubic-bezier(.215,.61,.355,1) | webflow.css |
| Ikon dropdown nav (nav_dropdown-icon) | 0,34 detik | cubic-bezier(.165,.84,.44,1) | webflow.css |
| Link dropdown nav | 0,3 detik / 0,2 detik | — (border-color / background-color / color) | webflow.css |
| Hamburger (nav_hamburger_line/inner) | 0,28 detik | cubic-bezier(.215,.61,.355,1) | webflow.css |
| Overlay navbar (navbar_overlay, opacity) | 0,5 detik | ease | webflow.css |
| Spinner lightbox (.w-lightbox-spinner, spin) | 0,8 detik | linear infinite | webflow-shared.css |
| Wrapper gambar/video (transform) | 1,4 detik | cubic-bezier(.415,1.067,.754,.967) | webflow.css |
| Transisi umum (opacity, color, background) | 0,38 detik | cubic-bezier(.215,.61,.355,1) dominan (27×) | webflow.css |

Layout & mobile: breakpoint 479px / 767px / 991px; border-radius .625rem (10px), 50%.

Yang BELUM TERAMATI: durasi masuk cookie dialog (0 elemen cookie di HTML mentah maupun CSS — banner disuntik JS); durasi count-up statistik; durasi geser carousel Categories; apakah logo strip bergerak (tidak ada animasi marquee di CSS); durasi masuk section pinned/tinggi.
