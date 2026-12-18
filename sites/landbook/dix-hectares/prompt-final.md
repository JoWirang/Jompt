# PROMPT FINAL — Hearth & Mill West

Buat replika 1:1 situs Hearth & Mill West (https://hearthmillwest.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Loader krem + compass rose N/E/S/O saat load pertama | Load | Layar krem polos dengan mark compass rose rust (N, E, S, O) di tengah selama load pertama (setidaknya 5 detik + 2 langkah scroll pertama) | Tidak ditiming | Terverifikasi |
| 2 | Baris kedua H1 tampak lebih redup (fade-in) | Load | Setelah reload, baris kedua H1 terlihat lebih redup dari baris pertama, seolah masih fading in | 1 detik (transition-duration .u-anim; delay bertingkat 0,1 detik + 0,3 detik) | Terverifikasi |
| 3 | Foto pop-up newsletter termuat bertahap | Scroll | Foto pop-up termuat bertahap: blank krem, lalu hanya strip atas (dahi dan mata wanita), lalu foto penuh (wanita turtleneck krem, mata tertutup, langit biru) | Tidak ditiming | Terverifikasi |
| 4 | Halaman meredup / blur saat pop-up dan modal terbuka | Scroll | Halaman di belakang pop-up newsletter dan modal bahasa/negara tampak redup dan blur | 0,5 detik cubic-bezier(.4,0,.2,1) (overlay-panel, opacity) | Terverifikasi |
| 5 | Header sticky saat scroll | Scroll | Header TIDAK PERNAH terlihat dalam keadaan scroll yang terbaca — scroll pertama hanya krem polos lalu pop-up; scroll setelah reload langsung memunculkan modal bahasa | Tidak ditiming | BELUM terverifikasi |
| 6 | Carousel produk berganti dengan panah | Klik | Panah carousel ada di page text (satu disabled, satu enabled) tetapi TIDAK PERNAH dilihat atau dipakai | Tidak ditiming | BELUM terverifikasi |
| 7 | Hero berupa video atau foto diam | Load | Hero tampak seperti foto di satu-satunya screenshot yang terbaca, tetapi gerakan tidak bisa diperiksa | 3 <video autoplay loop muted playsInline> di HTML mentah (dari 5 <video>) | BELUM terverifikasi |
| 8 | Modal bahasa/negara menerapkan preferensi | Klik | Tombol "APPLY MY PREFERENCES" TIDAK diklik — apa yang terjadi setelah diterapkan tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Cookie dialog di homepage | Load | TIDAK ADA cookie dialog yang terlihat di homepage pada kedua load | Tidak ada | TIDAK ada |
| 10 | Pop-up newsletter menutup sendiri | Scroll / Waktu | Pop-up TIDAK menutup sendiri — tetap di tengah dan tidak berubah selama langkah scroll 4–8 | Tidak ada | TIDAK ada |
| 11 | Animasi scroll-triggered lain yang terukur | Scroll | Tidak ada gerakan fade/slide lain yang terukur dari screenshot — sebagian besar halaman tidak pernah terlihat | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 4 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://hearthmillwest.example (diunduh 27 Nov 2026); homepage 1.048.504 byte; 5 file CSS, total 355.359 karakter (theme styles.CW9h_SDS 325.288, okendo 1.544/612/14.103, accelerated-checkout 13.812).
- Font: Francesco-Regular, Ceraph-Italic, EngraversMTPro, LTC Caslon Pro, Sackers Gothic Std, CartaNueva (woff2). H1 (`.u-cover-title-new`): 14px mobile / 18px desktop, huruf kapital, letter-spacing 0,35rem/0,225rem.
- Warna token: latar krem #efe5d7, teks rust #a85435 (body); abu-abu Tailwind #111827/#374151/#6b7280/#9ca3af/#d1d5db/#e5e7eb.
- Prompt box / elemen utama: tidak ada prompt box. Transisi umum 0,15 detik (34x) / 0,3 detik (21x); easing paling sering cubic-bezier(.4,0,.2,1) (64x). Transisi halaman (Swup) 0,5 detik (`--swup-fade-theme-duration:.5s`).
- Durasi & easing (terukur dari CSS):

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Reveal scroll (.u-anim) | 1 detik | var(--easing) = var(--power2-out) | .u-anim transition-duration:1s; delay bertingkat 0,1 detik + 0,3 detik (-delay-1 = 0,4 detik, -delay-2 = 0,5 detik) |
| Overlay/panel redup (modal & pop-up) | 0,5 detik | cubic-bezier(.4,0,.2,1) | .overlay-panel transition-duration:.5s, opacity |
| Keyframe shopify-dash / rotator | 1,4 detik | (keyframe) | @hearthmillwest shopify-dash, rotator |
| Keyframe oke-spin | 1 detik | (keyframe) | @hearthmillwest oke-spin |

- Layout & mobile: breakpoint mengikuti tema Shopify (mobile/desktop lewat kelas `.u-cover-title-new.--hp`); H1 versi Prancis di HTML mentah ("NÉS SUR UN DOMAINE D'EXCEPTION EN FRANCE...").
- Video di HTML mentah: 5 `<video>` — 3 autoplay+loop+muted+playsinline, 1 loop+muted+playsinline tanpa autoplay, 1 footer muted+loop+playsinline (src Footer3.mp4). CATATAN: observasi browser mencatat hero tampak seperti foto diam dan gerakan tidak bisa diperiksa — keberadaan 3 video autoplay di HTML mentah dicatat di sini, status §8A tidak diubah sepihak; perlu verifikasi ulang saat observasi live berikutnya.
- Yang BELUM TERAMATI: durasi loader krem + compass rose (tidak ada nilai loader di CSS — hanya `.css-loader` tombol; loader halaman digerakkan JS); durasi load bertahap foto pop-up newsletter (loading gambar, bukan animasi CSS); durasi ganti carousel produk (tidak ada transisi carousel di CSS); durasi modal bahasa/negara (tidak ada transisi modal di CSS); cookie dialog — teks cookie ada di HTML (10x, tautan footer/kebijakan) tapi tidak ada elemen dialog dengan nilai animasi di CSS.
