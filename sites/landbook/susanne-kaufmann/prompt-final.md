# PROMPT FINAL — Terra & Clay One

Buat replika 1:1 situs Terra & Clay One (https://terraclayone.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Dialog cookie tetap di tengah di semua halaman | Load | Dialog "Your cookie settings" hadir di tengah di setiap halaman yang dikunjungi (homepage, 404, journal, contact), tetap di tengah saat scroll; TIDAK ada tombol tutup (x) yang terlihat | Tidak ditiming | Terverifikasi |
| 2 | Pop-up kompetisi muncul saat scroll | Scroll | Pop-up "WIN our 2026 Advent Calendar" TIDAK terlihat di tampilan awal; muncul sendiri setelah beberapa langkah scroll, tetap di tengah, halaman di belakang meredup | Tidak ditiming | Terverifikasi |
| 3 | Header sticky | Scroll | Header putih/krem tetap terlihat di atas di setiap screenshot saat scroll; promo bar hitam hilang dari pandangan setelah scroll pertama | Tidak ditiming | Terverifikasi |
| 4 | Promo bar hilang saat scroll | Scroll | Promo bar hitam di atas ("YOUR GIFT: SKINCARE SET & TRAVEL BAG WITH ORDERS OVER €180" / "BLACK FRIDAY: 25% OFF") hilang setelah scroll pertama | Tidak ditiming | Terverifikasi |
| 5 | Pop-up kompetisi TIDAK muncul lagi setelah reload | Reload | Setelah reload, dialog cookie muncul lagi dengan teks dan tombol yang sama; pop-up "WIN our 2026 Advent Calendar" TIDAK muncul lagi (tidak ada pop-up di halaman yang di-reload) | Tidak ditiming | Terverifikasi |
| 6 | Pemicu / waktu muncul pop-up kompetisi | Scroll / waktu | Saat / pemicu persis pop-up TIDAK terukur; apakah muncul lagi setelah jeda lebih lama juga TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Carousel produk auto-advance | Otomatis | Carousel bestseller dan new arrivals TIDAK terlihat berpindah otomatis selama observasi; gambar hero dan produk statis di screenshot | Tidak ditiming | BELUM terverifikasi |
| 8 | Video di kartu Body Butter for the Senses | Load | Satu kartu produk menampilkan elemen video; video TIDAK terlihat diputar selama observasi | loop + muted + playsInline terverifikasi, tanpa autoplay (3 <video> di HTML mentah) | BELUM terverifikasi |
| 9 | Loader / splash screen | Load | Tidak ada loader atau spinner saat load awal maupun reload; hero langsung tampil (satu gambar masih loading saat screenshot pertama diambil: "1 pending") | Tidak ada | TIDAK ada |
| 10 | Animasi gerakan dengan durasi terukur | Scroll / load | TIDAK ADA gerakan dengan durasi yang bisa diukur yang teramati; satu-satunya perubahan antar tampilan adalah munculnya dialog cookie dan lalu pop-up kompetisi | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 3 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://terraclayone.example — dicek terminal 27 Nov 2026, homepage 1.228.827 byte, CSS 2 file, total 104.043 karakter (theme.css 84.621 + styles.css 19.422). CSS pihak ketiga (Okendo, freegifts, accelerated-checkout) tidak diunduh — bukan CSS situs.
- Font: Martina Plantijn (serif) + KaufmannSans; woff2 KaufmannSans-Bold, KaufmannSans-Regular, martina-plantijn-regular.
- Warna token: --color-black #000, --color-off-black #1e1e1e, --color-off-white #f2eeeb, --color-red #da291c, --color-grey #dfdfdf, --color-light-grey #e6e6e6.
- Prompt box / elemen utama: tidak ada prompt box; elemen utama: dialog <dialog> hanya 2 di HTML mentah — mobile menu + cart drawer (bukan dialog cookie).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Transisi default | 0,15 detik | — | theme.css (--default-transition-duration:.15s) |
  | Transisi umum | all 0,6 detik (7×), all 0,1 detik (6×), all 0,2 detik, all 1 detik | var(--ease-out-circ) = cubic-bezier(0,.55,.45,1); var(--ease-out-quart) = cubic-bezier(.25,1,.5,1) | theme.css |
  | slide-in (PDP saja) | 0,6 detik (gambar) / 0,8 detik (info), delay 0,1/0,2 detik | cubic-bezier(0,.55,.45,1), forwards | theme.css (--animate-pdp-images, --animate-pdp-info) — hanya halaman produk, tidak dipetakan ke §8A homepage |
  | Pulse | 2 detik, cubic-bezier(.4,0,.6,1), infinite | — | theme.css (--animate-pulse) |
  | product-recommendation-fade-in | 0,4 detik, forwards | — | theme.css |
  | prevent-scroll | 20ms | — | theme.css |
- Layout & mobile: H1 font-serif text-2xl 26px (--text-2xl 1.625rem) / lg:text-3xl 32px (--text-3xl 2rem); breakpoint 48rem (768px) 18×, 64rem (1024px), 80rem (1280px), 96rem (1536px); prefers-reduced-motion 3 aturan.
- Yang BELUM TERAMATI: dialog cookie + pop-up kompetisi tidak ada sebagai elemen di HTML mentah (teks cookie hanya ada di config JSON consent tool; 2 <dialog> yang ada adalah mobile menu + cart drawer) — durasi kemunculannya tidak bisa diukur dari CSS; durasi header sticky / promo bar hilang / carousel auto-advance tidak ada di CSS (carousel Embla, JS-driven); 3 <video> di HTML mentah (playsinline + loop + muted, preload none, TANPA autoplay — 2× Body Butter for the Senses + 1) — konsisten dengan observasi (video tidak terlihat diputar).
