# Spesifikasi — Beacon Labs 84 (#1017, batch 204)

## §1 Identitas
- Nama: Beacon Labs 84
- URL: https://beaconlabs84.example (redirect ke https://beaconlabs84.example)
- Sumber: OnePageLove
- Nomor: #1017
- Batch: 204
- Tanggal observasi visual: 29 Nov 2026
- Tanggal inspeksi terminal: 29 Nov 2026

## §2 Ringkasan
Beacon Labs 84 adalah halaman pemutar musik satu layar (Sitecraft): halaman putih, "Beacon Labs 84" tulisan tangan biru gelap, tautan "Open in Streamify", sampul album besar (jejak cahaya hati putih/biru di hitam + CD menonjol di kanan), "Hypnotized", kontrol pemutar, 14 thumbnail track, "Aug 25", "<< scroll timeline >>>", "Made in Sitecraft". TIDAK ADA heading sama sekali. Halaman TIDAK bisa di-scroll. SEMUA 5 sub-path redirect ke homepage.

## §3 Struktur halaman
- index.html — wordmark + "Open in Streamify" + sampul album + "Beacon Labs 84" + "Hypnotized" + kontrol pemutar + 14 judul track + "Aug 25" + "<< scroll timeline >>>" + "2026" + "Made in Sitecraft" + panel catatan.
- pricing.html / about.html / blog.html / contact.html / careers.html — replika homepage yang sama di URL itu (live: redirect ke homepage), masing-masing dengan panel catatan redirect.

## §4 Warna & tipografi
- Latar: putih; teks hitam/abu; wordmark biru gelap (tulisan tangan); CD abu-abu.
- Font (terukur di CSS mentah): generic sans-serif (default Sitecraft).
- Judul track tebal; "Beacon Labs 84" kecil abu-abu di bawah sampul.

## §5 Komponen
- Wordmark "Beacon Labs 84" (tulisan tangan biru gelap, tengah atas).
- Tautan pil "Open in Streamify".
- Sampul album: panel berlabel (jejak cahaya hati putih/biru di hitam) + cakram CD menonjol di tepi kanan (transisi transform 0,8 detik).
- Kontrol pemutar bentuk pil: previous / play / next.
- 14 thumbnail track (kotak kecil): "Hypnotized" (pertama, digarisbawahi/outline), "So Long", "Moving On", "Alive", "Every Part of Me", "Isolation", "Escape", "Don't Stop", "Sunshine", "A Little Bit", "Letting Go", "Reminiscence", "Longing For You", "What Is Life".
- Bawah: "Aug 25" (kiri), "<< scroll timeline >>>" (tengah), "Made in Sitecraft" (kanan), "2026".

## §6 Konten & copy
- TIDAK ADA H1/H2/H3 di listing — semua teks dibangun sebagai teks biasa + panel catatan.
- Teks terlihat: "Beacon Labs 84", "Hypnotized", "Open in Streamify", "<< scroll timeline >>>", "Aug 25", "2026", "Made in Sitecraft".
- TANPA harga/produk/testimoni/statistik/nav menu. TANPA email/alamat/telepon. TANPA cookie banner.

## §7 Media
- 0 video, 0 iframe di listing homepage. 23 gambar HTML ter-decode setelah loading (0 pending, 0 unavailable).
- Area pemutar tengah secara visual menyerupai embed Streamify, tetapi listing tidak mencatat video maupun iframe — dibangun sebagai panel berlabel, bukan embed.
- 0 elemen `<video>`, 0 `<img>`, 0 inline `<script>` di build.

## §8 Animasi & interaksi
- Animasi diisi dari inspeksi terminal (lihat §8A). Tidak ada gerakan teramati di screenshot diam; durasi tidak diukur dari browser.
- Halaman satu layar: scroll 5× ~0,7 layar tidak menggerakkan halaman; tidak ada footer yang tercapai.

## §8A
| # | Elemen | Durasi | Easing | Status |
| 1 | CD disc transition | 0,8 detik | cubic-bezier(0.4, 0, 0.2, 1) | Terverifikasi |
| 2 | Transisi width (CSS Sitecraft) | 0,5 detik | cubic-bezier(0.16, 1, 0.3, 1) | Terverifikasi |
| 3 | Spinner Sitecraft (di CSS) | 0,8 detik | linear | Terverifikasi |
| 4 | Transisi umum all | 0,1 detik / 0,3 detik | tidak tercatat | Terverifikasi |
| 5 | Transisi transform/opacity | 0,5 detik | cubic-bezier(0.16, 1, 0.3, 1) | Terverifikasi |
| 6 | Tidak ada gerakan teramati | tidak ada gerakan teramati (semua screenshot statis) | tidak ada easing | Terverifikasi |
| 7 | Viewport satu layar (tidak scroll) | tidak ada animasi scroll (halaman satu layar, tidak bergerak) | tidak ada easing | Terverifikasi |
| 8 | Player WaveCloud (14 iframe mentah) | tidak tercatat (durasi tidak diukur; player tidak dimainkan) | tidak tercatat | BELUM TERAMATI |
| 9 | Image loading (3 decoded + 5 pending → 23 decoded) | tidak tercatat (transien; durasi tidak diukur) | tidak tercatat | BELUM TERAMATI |
| 10 | Reload | tidak tercatat (durasi tidak diukur) | tidak tercatat | BELUM TERAMATI |

## §9 Responsif
- Breakpoint CSS mentah: max-width 479px / 767px / 991px; min-width 1920px.
- Build memakai layout satu kolom + breakpoint 767px (sampul dan CD lebih kecil).

## §10 Aksesibilitas / SEO
- Judul tab: "Beacon Labs 84" (semua halaman, karena redirect).
- Sampul album dan kontrol pemutar diberi label teks (role="note" / aria-label).
- 0 video/iframe di build; tidak ada konten yang hanya mengandalkan gambar.

## §11 Catatan build
- Marker `b204-base` tepat 1× di style.css. `node --check` lolos untuk script.js.
- H1 per halaman: index 0, pricing 0, about 0, blog 0, contact 0, careers 0.
- Tidak ada token `USD` berdiri sendiri di HTML/CSS/JS build.

## §12 Perbedaan & hal yang belum terverifikasi
- §8A counts: V=7, B=3, X=0; filled 11/20.
- Homepage redirect: beaconlabs84.example → beaconlabs84.example (final URL observasi). SEMUA 5 sub-path redirect ke homepage — dibangun sebagai replika homepage di URL itu.
- Raw vs browser (menunggu Moy): 0 `<h1>` mentah (sama dengan listing); 0 `<video>` mentah vs 0 listing; 175 `<img>` mentah vs 23 ter-decode di listing; 14 `<iframe>` mentah — semuanya pemutar WaveCloud (satu per track, mis. soundcloud.com/Beacon Labs 84/hypnotized-1) vs 0 iframe di listing; literal "USD" 0×.
- Halaman tidak bisa di-scroll; footer tidak tercapai (hanya badge "Made in Sitecraft").
