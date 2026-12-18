# Spesifikasi — Harbor Craft 84 (batch 211, #1051)

Situs: https://harborcraft84.example — landing SaaS (OnePageLove).
Sumber: laporan inspeksi visual batch 211 (`inspeksi-visual-batch211-2026-11-29.md`, bagian #1051).

## §1 Ringkasan
Homepage sangat minimal: latar abu-biru pucat, logo aplikasi kecil di tengah atas, H1 "Design in your codebase with your agents and team." (satu-satunya heading), tombol pill putih "Join the waitlist", gambar hero besar (interface "Dashboard v2"), baris "Works with your subscriptions, local or cloud.", footer hanya tiga tautan (Privacy, Terms, Follow). Tanpa produk, harga, testimoni, atau kontak. Kelima sub-halaman adalah kartu 404 yang sama: H1 "Not found" + tautan "Back to files". Tanpa video/iframe di listing.

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — kartu 404 yang sama: H1 "Not found" + tautan "Back to files", di halaman putih kosong dengan ikon kecil di tengah.
- Judul tab: keenam halaman "Harbor Craft 84" — SEEN.

## §3 Homepage — top dan hero
- Latar abu-biru pucat; logo aplikasi kecil di tengah atas (panel, bukan gambar).
- H1 "Design in your codebase with your agents and team." — SEEN, tengah, dua baris (class mentah: `heading`, `font-size:clamp(24px,6.6vw,32px)`, font-weight 700, letter-spacing -0.025em).
- Tombol pill putih "Join the waitlist".
- Gambar hero besar memenuhi sebagian besar viewport — dibangun sebagai panel berlabel, bukan gambar: interface "Dashboard v2" dengan panel chat/aktivitas kiri, kartu sticky-note berwarna, panel chart, dan panel "Properties" kanan.
- Di dalam gambar hero (bukan harga produk): angka "$1,420,380" sebagai revenue mock chart ("Revenue, last 30 days") dan "$48,210" pada tooltip bar — dibangun sebagai data mock di dalam panel + panel catatan; BUKAN harga produk.
- Nama "Vincent", "Xavier", "Jordan", "Ardent 2", "Ardent 3" adalah label di dalam mock-up produk, BUKAN testimoni — dibangun sebagai label mock + panel catatan.

## §4 Homepage — bawah hero dan footer
- Baris "Works with your subscriptions, local or cloud." — SEEN di tampilan footer, di bawah gambar hero.
- Nama agen di strip "Works with…" TIDAK dibangun sebagai copy terverifikasi: listing berubah antar load (five vendor agent names in one load vs four in another) dan tidak terbaca jelas di screenshot — dibangun sebagai panel catatan, lihat §12.
- Footer: hanya tautan "Privacy", "Terms", "Follow" — SEEN. Tanpa email, alamat, atau telepon.
- Tidak ada paragraf marketing panjang di homepage selain H1 dan baris "Works with…".
- Homepage sangat pendek: scroll pertama ~0,7 layar sudah mencapai footer; scroll kedua tidak bergerak lagi.

## §5 Sub-halaman
- Kelima sub-halaman adalah kartu 404 nyata (bukan halaman error browser): ikon kecil di tengah halaman putih kosong, H1 "Not found", tautan "Back to files".
- Catatan listing-only "Your browser is out of date." muncul di listing tiap halaman 404 tetapi tidak terbaca jelas di screenshot — TIDAK dibangun sebagai copy terlihat; dicatat di §12.

## §6 Media dan animasi — ringkasan
- Video: 0 di listing homepage; 0 SEEN; 0 di HTML mentah.
- Iframe: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Gambar: 2 `<img>` di HTML mentah (logo 79×79 + hero 1360×899) — tidak dibangun (0 elemen img di build); 2 gambar sempat pending saat load pertama, lalu ter-decode penuh saat scroll/reload.
- Animasi: tidak ada gerakan/animasi yang teramati di browser (halaman tampak statis); perubahan nama agen di listing antar load tidak terkonfirmasi visual sebagai gerakan.

## §7 Warna dan tipografi (terukur dari terminal)
- Font: neutralSans (+ Fallback), neutralSerif, a mono face, system-ui.
- H1: clamp(24px, 6.6vw, 32px), font-weight 700, line-height 1.15, letter-spacing -0.025em, text-wrap balance.
- Transisi tersering di CSS: 0,15s (default transition); easing tersering ease-out (57×), ease (47×).
- Breakpoint: 40rem / 48rem / 64rem / 80rem / 96rem; max-width 720px (1×).
- Radius tersering: 999px (12×), 6px (11×), 4px.

## §8 Animasi — ringkasan
Enter hero 0,15s–0,3s ease-out (delay sampai 6 detik untuk elemen late), feature hint bob 2s infinite, file switch 0,16s/0,1s, transisi default 0,15s. Tidak ada autoplay video atau animasi berwaktu lain yang teramati di browser.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Hero enter (frame-enter 0.15s ease-out backwards) | 0,15 detik | ease-out | Terverifikasi |
| 2 | Enter late (frame-enter-late 0.16s ease-out 0.5s both) | 0,16 detik (delay 0,5 detik) | ease-out | Terverifikasi |
| 3 | Enter ground late (frame-enter-ground-late 0.16s ease-out 6s both) | 0,16 detik (delay 6 detik) | ease-out | Terverifikasi |
| 4 | Logo late enter (frame-enter-logo-late 0.16s ease-out 6s forwards) | 0,16 detik (delay 6 detik) | ease-out | Terverifikasi |
| 5 | Feature hint enter (hc-feature-hint-enter 0.175s ease-out 0.5s both) | 0,175 detik (delay 0,5 detik) | ease-out | Terverifikasi |
| 6 | Feature hint bob (hc-feature-hint-bob 2s cubic-bezier(.37,0,.63,1) infinite) | 2 detik | cubic-bezier(.37,0,.63,1) infinite | Terverifikasi |
| 7 | File switch in/out (0.16s / 0.1s ease-out) | 0,16 detik / 0,1 detik | ease-out | Terverifikasi |
| 8 | Transisi tersering 0,15s (default) | 0,15 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 9 | Frame inspect zone enter (80ms cubic-bezier(.22,1.06,.36,1) both) | 0,08 detik | cubic-bezier(.22,1.06,.36,1) | Terverifikasi |
| 10 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 20/20.

## §9 Media
- Video: 0 di listing homepage; 0 SEEN; 0 di HTML mentah.
- Iframe: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Gambar: 2 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build).

## §10 Responsif
Breakpoint CSS: 40rem / 48rem / 64rem / 80rem / 96rem; max-width 720px. Replica memakai 768px untuk grid mock (4 kolom).

## §11 Catatan teknis
- Terminal OK: homepage 38.053 byte; 3 file CSS (0y1_uuj-9pi-m.css 1.082 byte + 1qlgxx4leixmz.css 370.916 byte + 2y_ymdj2q3v7f.css 3.765 byte, total 375.758 karakter); 0 blok inline `<style>`.
- Raw: 0 `<video>`; 0 `<iframe>`; 2 `<img>`; 0 literal "USD". H1 mentah sama dengan listing (`Design in your codebase<br/>with your agents and team.`).
- Keyframes mentah: enter, exit, frame-inspect-zone-enter, frame-enter, frame-enter-ground, frame-enter-ground-late, frame-enter-late, frame-enter-logo-late, frame-file-switch-in, frame-file-switch-out, hc-feature-hint-bob, hc-feature-hint-enter, new-day-frame-refresh, progress-bounce (1.4s infinite alternate), pulse, scroll-fade-reveal-b, sd-blurIn, sd-fadeIn, sd-markerIn, sd-slideUp, sidebar-scroll-top-fade, sidebar-scrolled, spin.
- `--default-transition-duration:.15s` di CSS situs. `prefers-reduced-motion: reduce` ada (18 aturan).

## §12 Perbedaan dan yang menunggu Moy
- Nama agen di strip "Works with…" berubah antar load dan tidak terbaca jelas di screenshot — tidak dibangun sebagai copy terverifikasi (hanya panel catatan).
- Angka "$1,420,380" dan "$48,210" hanya di dalam gambar hero sebagai data mock chart — bukan harga produk; dibangun sebagai data mock + panel catatan.
- Nama "Vincent", "Xavier", "Jordan", "Ardent 2", "Ardent 3" adalah label mock-up, bukan testimoni — dibangun sebagai label mock + panel catatan.
- "Your browser is out of date." listing-only di halaman 404 — tidak dibangun sebagai copy terlihat.
- 2 gambar sempat pending saat load pertama (logo + hero) — keduanya ter-decode penuh setelah scroll/reload; tidak ada ikon gambar rusak.
