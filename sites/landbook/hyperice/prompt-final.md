# PROMPT FINAL — Arunika Digital

Buat replika 1:1 situs Arunika Digital (https://arunikadigital.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Announcement bar berputar 6 slide | Waktu / Load | Bar pengumuman hitam berputar melalui 6 slide ("Shop Black Friday sale"; "Hyperboot sale now live"; "Introducing Normatec Elite Heat Legs. Preorder now."; "Order online and pick up at Best Buy today."; "Use your FSA/HSA card at checkout."; "Free shipping on orders over $49.") | 3 detik (autoplay-delay='3000', swiper pengumuman) | Terverifikasi |
| 2 | Hero slideshow berpindah sendiri (slide 1 → 2) | Waktu / Scroll | Slideshow hero berpindah sendiri saat observasi: slide 1 "Your recovery era, for less" saat load, slide 2 "Introducing Normatec Elite Heat Legs" saat scroll | Tidak ditiming | Terverifikasi |
| 3 | Header pill sticky + berubah abu-abu transparan di seksi gelap | Scroll | Pill header putih tetap di atas viewport di setiap langkah scroll; di atas seksi gelap tampil sebagai pill abu-abu transparan, di atas seksi terang tampil putih | 0,5 detik (medium, opacity header) | Terverifikasi |
| 4 | Carousel reset ke slide 1 setelah reload | Reload | Setelah reload, carousel pengumuman dan hero kembali ke Slide 1 (sebelum reload hero sudah maju ke Slide 2) | Tidak ditiming | Terverifikasi |
| 5 | Slide pengumuman 2–6 terlihat di screenshot | Waktu | Hanya Slide 1 ("Shop Black Friday sale") yang terlihat di screenshot sebagai slide aktif; slide 2–6 hanya dari page text | Tidak ditiming | BELUM terverifikasi |
| 6 | Gambar/layout hero slide 3 | Waktu | Slide 3 ("Slide into recovery" / Nike Air Zoom Hyperslide) hanya dari page text; gambarnya TIDAK PERNAH menjadi slide yang terlihat di screenshot | Tidak ditiming | BELUM terverifikasi |
| 7 | Tombol chat membuka jendela pesan | Klik | Tombol chat bulat kiri-bawah TIDAK diklik — apa yang dibukanya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Loader / splash screen | Load | Tidak ada loader, spinner, atau layar loading yang terlihat saat load pertama maupun reload | Tidak ada | TIDAK ada |
| 9 | Cookie dialog / banner | Load | Tidak ada cookie dialog, banner persetujuan, atau pop-up apa pun yang muncul di arunikadigital.example | Tidak ada | TIDAK ada |
| 10 | Pop-up / modal | Load / Scroll | Tidak ada pop-up newsletter, modal, atau dialog lain yang muncul selama observasi | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 3 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://arunikadigital.example (diunduh 27 Nov 2026); homepage 894.937 byte; 3 file CSS, total 227.412 karakter (theme index 200.053, best-buy 13.547, accelerated-checkout 13.812).
- Font: Suisse Intl (woff2 Medium/Regular, `--font-family-primary`). H1 hanya logo "Arunika Digital" (sr-only, tidak ada headline terlihat).
- Warna token: latar #f7f5f3, header pill #e3e3e385, header transparan #000000a6, teks/foreground hitam-putih (variabel --color-white/black/foreground/background, --color-grey-400/600).
- Prompt box / elemen utama: tidak ada prompt box. Transisi default 150ms; variabel durasi --transition-duration-fast:.3s / medium:.5s / slow:1s.
- Durasi & easing (terukur dari CSS/HTML):

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Announcement bar (6 slide) | 3 detik per slide | (autoplay swiper) | swiper-container autoplay='true' autoplay-delay='3000' |
| Hero product carousel | 3 detik | (autoplay) | hero-product-carousel data-autoplay-delay='3' |
| Header transparan (opacity) | 0,5 detik | (medium) | header opacity transition-duration var(--transition-duration-medium) |
| Pagination bullet hero (progres auto-rotate) | 1 detik | (slow) | .hero-section--auto-rotate .swiper-pagination-bullet transition-duration var(--transition-duration-slow) |
| Hot-point ping | 2 detik | cubic-bezier(0,0,.2,1) infinite | hot-point-ping 2s |
| Pulse | 2 detik | (keyframe pulse) | @arunikadigital pulse |
| Parallax hero/footer | scroll-linked, tanpa durasi waktu | linear both | animation: linear both parallax / parallax-footer |
| Text-roll (tombol) | 0,3 detik | linear | text-roll animation-duration:.3s linear |
| Best-buy spin | 0,8 detik | (spin) | best-buy spin 0.8s |
| Shopify spinner (dash/rotator) | 1,4 detik | (keyframe) | shopify-dash / rotator 1.4s |
| Announcement bar (tinggi) | 300 ms | ease-in-out | [data-announcement-bar] transition: height 300ms ease-in-out |
| Modal konten (opacity) | 0,3 detik | ease-in-out | .modal__content transition-duration var(--transition-duration-fast) |

- Layout & mobile: hero memakai video terpisah mobile + desktop; header pill backdrop-blur 10px/20px.
- Video di HTML mentah: 2 `<video>` — versi mobile + desktop dari video hero yang sama, keduanya autoplay+loop+muted+playsinline (dengan tombol play/pause). CATATAN: tidak ada baris §8A khusus video hero di batch ini, jadi temuan ini hanya dicatat di section; status §8A tidak diubah.
- Yang BELUM TERAMATI: interval ganti slide hero utama (tidak ada nilai autoplay di tag swiper hero — digerakkan JS lewat --auto-rotate-progress; hanya progres bullet 1 detik yang terukur); durasi reset carousel setelah reload (perilaku JS); durasi buka tombol chat (tidak ada transisi chat di CSS); loader (0 kemunculan di CSS); cookie dialog — markup consent cookie ada di HTML (466 kemunculan kata "cookie") tapi tidak ada banner yang muncul saat observasi dan tidak ada nilai animasinya di CSS; pop-up/modal — tidak ada yang muncul saat observasi (nilai transisi modal 0,3 detik di atas hanya komponen, bukan gerakan teramati).
