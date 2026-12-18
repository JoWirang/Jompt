# PROMPT FINAL — Camber Design Digital

Buat replika 1:1 situs Camber Design Digital (https://camberdesigndigital.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header hilang saat scroll (tidak sticky) | Scroll | Header hanya terlihat di paling atas; setelah scroll setengah layar header tidak lagi terlihat di screenshot mana pun saat scroll ke bawah; terlihat lagi setelah kembali ke atas | Tidak ditiming | Terverifikasi |
| 2 | Hero blank putih lalu tampil | Load | Saat load pertama hero hampir seluruhnya blank putih di 2 screenshot pertama (hanya teks "Contact Us" / "Get Started" yang samar); hero pita oranye baru muncul setelah scroll setengah layar. Setelah reload hero tampil penuh saat kembali ke atas | Tidak ditiming | Terverifikasi |
| 3 | Cookie dialog menutupi konten tengah saat scroll | Scroll | Kartu cookie putih di tengah-bawah viewport tetap di posisi yang sama selama scroll dan berulang kali menutupi konten tengah: sebagian subhead hero, heading Services, heading network, dan CTA footer | Tidak ditiming | Terverifikasi |
| 4 | Cookie banner hilang lalu muncul lagi setelah reload | Reload | Di screenshot pertama segera setelah reload, cookie banner tidak terlihat di atas footer; banner muncul lagi di screenshot berikutnya setelah kembali ke atas | Tidak ditiming | Terverifikasi |
| 5 | Kartu carousel sebagian di luar layar kanan | Load | Kartu case study di tepi kanan tampak sebagian terpotong/keluar layar, konsisten dengan carousel yang bisa di-scroll horizontal | Tidak ditiming | Terverifikasi |
| 6 | Durasi fade-in hero | Load | Tidak ada durasi yang terukur untuk fade-in / first paint hero yang blank putih | Tidak ditiming | BELUM terverifikasi |
| 7 | Rotasi carousel testimoni & case studies | Waktu / Klik | Panah dan dot carousel terlihat tapi TIDAK diklik; apakah carousel berputar otomatis, kecepatannya, dan arahnya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Gerakan logo grid "Brands We've Worked With" | Load / Scroll | Logo di baris bawah sempat tampak tumpang tindih/terpotong di satu screenshot — mungkin tangkapan tengah transisi grid yang bergerak, tapi tidak terkonfirmasi | tidak ada marquee di CSS (0 kemunculan 'marquee'); gerakan logo grid digerakkan JS | BELUM terverifikasi |
| 9 | Durasi muncul kembali cookie banner setelah reload | Reload | Jeda kemunculan kembali banner setelah reload tidak diukur | Tidak ditiming | BELUM terverifikasi |
| 10 | Loader / spinner | Load | Tidak ada layar loader, spinner, atau teks loading yang terlihat saat load pertama maupun reload | Tidak ada | TIDAK ada |
| 11 | Pop-up newsletter / modal | Load / Scroll | Tidak ada pop-up newsletter, modal, chat widget, atau dialog sign-in yang terlihat di homepage | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://camberdesigndigital.example — dicek terminal 27 Nov 2026, homepage 99.398 byte, CSS 1 file, total 208.125 karakter (207.342 eksternal + 793 inline).
- Font: Manrope + Inter (Webflow; tidak ada woff2 di HTML mentah).
- Warna token: #fff, #edecee, navy #12273e, oranye #f56b20.
- Prompt box / elemen utama: tidak tercatat (tidak ada form di homepage).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Transisi umum | 0.2s / 0.3s | tidak tertulis (default ease) | brand-federation.webflow.shared.169eb1bee.css (all .2s / all .3s) |
  | Background-color | 0.1s / 0.35s | — | CSS Webflow |
  | Border-color | 0.2s / 0.325s | — | CSS Webflow |
  | Color / transform | 0.2s | — | CSS Webflow |
  | spin (satu-satunya @camberdesigndigital) | 0.8s linear infinite | linear | CSS Webflow (spinner lightbox, bukan loader halaman) |
  | Marquee / carousel | tidak ada di CSS (0 kemunculan "marquee") | — | CSS Webflow |
- Layout & mobile: H1 .h1 5.5em Manrope, line-height 1.2em; body font-size fluid 0.952vw (16px maks ≥1680px, 9.44px min ≤991px); container max-width 1680px; breakpoint Webflow 479 / 767 / 991 / 1680px.
- Yang BELUM TERAMATI: durasi fade-in hero, rotasi carousel testimoni & case studies, interval carousel, kemunculan kembali cookie banner (tidak ada nilai di CSS); 2 <video> di HTML mentah — autoplay+muted+playsInline, TANPA loop (hero animation + #home-hero) — observasi browser tidak mencatat video; tidak ada baris §8A video, status tidak diubah; dialog cookie TIDAK ada di HTML mentah (0 kemunculan "cookie" — banner diinjeksikan JS, durasi tidak terukur); 1 kemunculan "loader" di HTML hanyalah id script HubSpot (hs-script-loader), bukan loader visual.
