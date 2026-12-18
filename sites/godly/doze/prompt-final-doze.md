# PROMPT FINAL — Clearway 48 (#698, Godly, batch 140)

Replika 1:1 situs Clearway 48 (https://clearway48.example) — homepage + 5 sub-halaman 404. Tulis SEMUA copy dari spesifikasi `spesifikasi-doze.md`; jangan mengarang teks apa pun.

## STRUKTUR
- TIDAK ada header/nav. TIDAK ada announcement bar.
- Homepage SATU viewport, latar navy gelap berbintang, lalu footer.
- Hero Varian A (utama): H1 "Fall asleep faster."; copy "Fall asleep in minutes with Clearway 48, the guided sleep app designed to help you sleep more deeply and wake up refreshed."; tombol "App Store" dan "Buy". Logo "Clearway 48" (huruf O bulan sabit) di dalam hero.
- Panel anotasi jujur di bawah hero: homepage juga pernah menampilkan Varian B — H1 "Upgrade your sleep experience", copy "Ultra-relaxing sounds and stories that are designed to give you incredible sleep.", tombol "Download for iPhone" dan "Download for Android", mockup HP dengan teks "Clearway 48", "DREAMSCAPE", "Breathe", "NARRATION", "Relax Into Sleep", "Bethany", "Timer", "Restart", "Pause", "3D Voice", "More" — sebab perubahan varian TIDAK terverifikasi (rotasi / A/B testing / caching / variasi server-side tidak terlihat di halaman).
- Video latar bintang: panel berlabel (bukan video) — "Background video panel: moving-through-stars-in-space (autoplay, loop, muted, playsinline di HTML mentah; tidak terlihat bergerak di observasi browser)".
- Footer (strip gelap): kiri "Clearway 48" + tautan "Home", "Buy", "Terms and Privacy", "Press Kit"; kanan tautan "hello@clearway48.example". TANPA baris copyright, alamat, atau ikon media sosial.

## SUB-HALAMAN
- pricing.html, about.html, blog.html, contact.html, careers.html: halaman error polos identik, latar putih, TANPA header/footer/nav/H1/H2/copy selain teks error, gambar, tombol, atau harga. Baris atas: "404 Not Found". Baris kedua: "openresty/1.13.6.2". Judul tab: "404 Not Found". JANGAN membangun H1 di halaman-halaman ini.

## ATURAN
- 0 video, 0 gambar, 0 inline script. Mockup HP diganti panel berlabel.
- TIDAK ada harga di situs ini.
- JANGAN mengarang testimoni/kutipan.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Video latar bintang | 1 <video> di HTML mentah (autoplay, loop, muted, playsinline; opacity 0.2 di CSS); tidak terlihat bergerak di observasi browser | tidak tercatat | terverifikasi |
| 2 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Header (tidak ada) | tidak ada header (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Footer | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 5 | Tombol/hover | transform 200ms ease ada di CSS | ease | terverifikasi |
| 6 | Loader | 0 elemen loader/spinner di HTML mentah | tidak tercatat | terverifikasi |
| 7 | Scroll/reveal | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Homepage: 5.495 byte (curl, 28 Nov 2026); CSS: css/normalize.css + css/webflow.css (38.531 byte, library) + css/dozeapp.webflow.css (48.472 byte, 48.472 karakter, CSS situs).
- Body: background #090c19; font europa, sans-serif; color #f7f3eb.
- Warna token: #000, #090c19, #121933, #253266, #2f9e52, #353540, #d36363, #f7f3eb, #fff.
- H1 (.features-heading): font europa, sans-serif; font-size 47px; line-height 125%; weight 700; max-width 500px; margin-bottom 20px. Mobile: 40px (≤767px), 34px (≤479px).
- H1 di HTML mentah saat inspeksi terminal: "Upgrade your sleep experience" (Varian B) — situs menyajikan Varian B pada saat curl; Varian A teramati di browser saat load awal + reload. Perbedaan varian dicatat jujur; build memakai Varian A sebagai utama.
- Transisi: hanya transform 200ms ease (default Webflow). TIDAK ada @clearway48 dan TIDAK ada aturan animation di CSS situs. Durasi terukur: 200ms.
- Breakpoint: max-width 991 / 767 / 479 px.
- Video latar: 1 `<video>` di HTML mentah (autoplay, loop, muted, playsinline; sumber videos/moving-through-stars-in-space_-1zccenlb__D-transcode.mp4/.webm; poster jpg); kelas CSS .background-video (position absolute, lebar 100%, tinggi 107vh, opacity 0.2).
- 2 `<img>` di HTML mentah: images/apple.svg, images/Android_greenrobot_white.svg (ikon tombol download).
- Teks mockup HP Varian B (Clearway 48, DREAMSCAPE, Breathe, NARRATION, Bethany, Timer, 3D Voice, dll.) TIDAK ada di HTML mentah — mockup adalah gambar.
- Meta description: TIDAK ada di HTML mentah.
- Folder /tmp/doze-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
