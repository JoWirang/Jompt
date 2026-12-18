# SPESIFIKASI — SignalOps Two (#674)

## §1. Ringkasan
- URL: https://signalopstwo.example
- Sumber: Godly (fase 2, #674)
- Tanggal observasi: 2026-11-28
- Jenis: Platform live-streaming — homepage berupa carousel live-stream tanpa H1, 30 section kategori/channel, header + nav kiri sticky, banner ungu "Join the SignalOps Two community!".
- Bahasa: Inggris (AS). Tidak ada harga di mana pun.

## §2. Navigasi
- Header (sticky, terverifikasi): logo SignalOps Two, "Browse", "More Options" (tiga titik), "Search Input" dengan "Search Button" yang nonaktif, "Prime offers", "Log In", tombol ungu "Sign Up", "User Menu", ikon notifikasi dengan badge merah "11". Tetap terlihat di setiap langkah scroll.
- Nav kiri (juga tetap terlihat saat kolom utama scroll): "Live Channels" / "Recommended Channels" (judul berubah antar tampilan), dengan nama channel, game/kategori, dan jumlah penonton live.
- Tidak ada announcement bar. /pricing dan /careers memakai header + nav kiri yang sama. /contact memakai header bantuan berbeda ("SignalOps Two", "Topics", "Topic Catalog", "Login", "Search…", "Preferred Language English (US)") — sticky tidak diuji. /about dan /blog tidak punya header, navigasi, atau footer sama sekali.
- /contact redirect ke https://signalopstwo.example /about, /blog, /pricing, /careers tanpa redirect.

## §3. Warna
- Ungu utama: #9147ff (13× di CSS); ungu lain: #a970ff, #772ce8, #5c16c5, #bf94ff, #8205b4.
- Teks: #0e0e10; abu-abu latar: #efeff1; teks sekunder #26262c; merah live: #eb0400 (perkiraan visual); emas: #e2be53; biru: #1e69ff.
- Warna terukur di CSS: #9147ff (13×), #efeff1 (10×), #0e0e10 (10×), #a970ff (8×), #772ce8 (8×), #5c16c5 (7×), #bf94ff (6×), #e2be53 (4×), #8205b4 (4×), #26262c, #1e69ff, #976700.

## §4. Tipografi
- Font: Inter, Roobert (display), Noto Sans Arabic, Tajawal, monospace (terukur di CSS).
- Ukuran di CSS terambil: 1.6rem, 4.8rem, 1rem, 18px (masing-masing 1× — sebagian besar ukuran di JS/inline, tidak terukur).
- H2 section: 20px (perkiraan visual). H1: tidak ada di homepage.

## §5. Layout
- Breakpoint terukur: max-width 768px (2×), 55rem, 919px; min-width 920px; prefers-reduced-motion 1×. Max-width di HTML mentah: 40rem, 640px, 767px, 1023px.
- Radius terukur: 50% (2×), 1rem (2×), 5px, 2px, .4rem.
- position:fixed 2×, position:sticky 1× di CSS.
- Layout: nav kiri 240px + kolom utama; tile carousel horizontal per section.

## §6. Komponen
- Player video: panel hitam dengan kontrol play (tidak memutar).
- Tile channel/kategori: thumbnail + nama + kategori + titik merah live + jumlah penonton.
- Banner ungu fixed di bawah: "Join the SignalOps Two community! Discover the best live streams anywhere." + tombol "Sign Up".
- Modal dialog bantuan (contact): "How would you like to get help?" + opsi Chat/Email.
- Panel gambar/video: placeholder berlabel menggantikan thumbnail, foto, dan player.

## §7. Konten
- Homepage TANPA H1, tanpa headline/copy hero. Hero: carousel live-stream — player video besar di tengah + kartu preview live-stream di kiri dan kanan. Setelah reload featured stream "Moosfortune World of Warcraft 1.2K viewers"; kartu preview: "DarthMicrotransaction World of Warcraft Live 3.1K viewers", "Moosfortune World of Warcraft Live 1.2K viewers", "Apex Legends Live 47 viewers". Tidak ada tombol hero berteks; player tengah menampilkan kontrol play.
- Nav kiri (contoh satu tampilan): "C2NCEL Grand Theft Auto VI Live 508 viewers", "Jynxzi Just Chatting Live 24.7K viewers", "HasanAbi Grand Theft Auto VI Live 22.7K viewers", "Lacy Just Chatting Live 12.4K viewers", "stableronaldo Just Chatting Live 39.9K viewers", "safah9 Just Chatting Live 20 viewers", "w6wa6 Just Chatting Live 74 viewers".
- 30 section homepage (H2 persis, lihat index.html): "Live on SignalOps Two", "Categories we think you'll like", "Just Chatting & IRL", "Team FPS", "Music", "Survival Games", "Creative", "Recommended Grand Theft Auto VI channels", "MOBA Games", "MMORPGs", "Categories we think you'll like" (kedua), "New Games", "Khaleeji Streamers", "Pro Players", "Sports Games", "Indie Games", "Party Games", "VTubers", "Horror Games", "RPGs", "Board Games", "Platformers", "Animals", "Fighting Games", "Racing", "Chess", "Sports", "DJs", "Coding".
- Footer homepage: tidak ada footer konvensional (tautan, copyright, kontak). Di paling bawah, di tengah, gambar "an amazon company" tepat di atas banner ungu "Join the SignalOps Two community!".
- /pricing: H1 "Pricing". Copy: "Pricing is offline." (H2), "4 followers", banner ungu berisi "pricing". Tombol: "Follow", "Subscribe" (panah bawah), "Sign Up". Area video hitam: "Unable to play media." + tombol "Play". Banner bawah varian: "Sign up to experience the best of Pricing" dan "Chat, follow or subscribe – SignalOps Two is your oyster." + "Sign Up". BUKAN halaman harga — tidak ada harga di sini.
- /careers: tanpa H1/H2, tanpa hero. Area utama: ikon hantu abu-abu, teks "This channel has been closed by the user.", tombol ungu "Browse channels". Ini halaman channel tertutup, bukan halaman karier.
- /about dan /blog: hanya halaman error XML polos: `<?xml version="1.0" encoding="UTF-8"?>` + `<Error><Code>AccessDenied</Code><Message>Access Denied</Message>` dengan RequestId dan HostId (nilai tidak tercantum di laporan). Screenshot putih kosong. Tab title kosong.
- /contact (signalopstwo.example): tanpa H1. H2 "Get help now, skip the wait" + tautan "Follow us on X". H3 "Contact Us". Modal: heading "How would you like to get help?", copy "Choose the option that works for you.", "Chat with us", "Get a response in minutes", "Login to Chat", "Email us", "We'll respond within 24 hours", "Send email". Tanpa tombol close yang terlihat. Form: "Your name", "Your SignalOps Two User Name", "Login", "Email...", "Country United States +1", "*Category --None--", tombol "Submit Case" nonaktif. Footer (di page text di bawah form): "SignalOps Two - home", "About", "Careers", "Blog", "Press", "Brand", "Developers", "Platforms", "Prime", "Bits", "Extensions", "Advertise", "Music", "Partners", "Affiliates", "Mobile", "Legal".
- Tidak ada harga di mana pun.

## §8. Animasi (ringkasan)
- Skeleton placeholder saat load pertama; gambar loading progresif; jumlah penonton live berubah; daftar channel nav kiri berubah; carousel hero ganti featured stream setelah reload; halaman contact memuat (blank lalu muncul + spinner); header + nav kiri sticky; video hero frame hitam tidak memutar; tidak ada dialog cookie.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN
| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
| V1 | Skeleton placeholder load pertama | Load | Placeholder abu-abu (persegi dan garis kosong) sebelum konten muncul | 9 sebutan "loader" + 7 "spinner" di HTML mentah; 0 "skeleton" di CSS | Terverifikasi |
| V2 | Gambar/thumbnail loading progresif | Load / Scroll | Gambar ter-decode progresif saat scroll; pending turun dari 11 ke 0 | gambar ter-decode progresif (teramati); tanpa nilai durasi | Terverifikasi |
| V3 | Jumlah penonton live berubah | Otomatis | Angka penonton berubah antar tampilan (C2NCEL 508 lalu 489; HasanAbi 22.7K lalu 22.2K) | angka live berubah antar tampilan (teramati); tanpa nilai durasi | Terverifikasi |
| V4 | Daftar channel nav kiri berubah | Otomatis | Channel muncul, hilang, dan berganti urutan antar tampilan | daftar channel berubah antar tampilan (teramati); tanpa nilai durasi | Terverifikasi |
| B1 | Carousel hero ganti featured stream | Load | Setelah reload featured stream berbeda ("Moosfortune World of Warcraft 1.2K viewers") | featured stream berbeda setelah reload (teramati); auto-advance tidak tercatat | BELUM terverifikasi |
| V5 | Halaman Contact memuat | Load | Halaman putih kosong, lalu halaman bantuan muncul dengan spinner titik-titik abu-abu di tengah bawah | 7 sebutan "spinner" di HTML mentah; spin .5s linear infinite di CSS | Terverifikasi |
| V6 | Header + nav kiri sticky | Scroll | Header tetap terlihat di atas di setiap langkah scroll; nav kiri tetap terlihat saat kolom utama scroll | position:sticky 1×, position:fixed 2× di CSS | Terverifikasi |
| B2 | Video hero (frame hitam) | Load | Player video di tengah carousel berupa frame hitam dengan kontrol play; tidak memutar | 0 <video> di HTML mentah; "video" 103× di CSS; autoplay/muted/loop tidak tercatat | BELUM terverifikasi |
| X1 | Dialog cookie | Load | Tidak ada dialog cookie di halaman mana pun | 12 sebutan "cookie" di HTML mentah; dialog tidak pernah tampil | TIDAK ada |

Ringkasan §8A: 9 baris — 6V / 2B / 1X. Sel Durasi/Easing terisi: 9.
Keterangan Status: V = Terverifikasi (teramati + terukur terminal); B = BELUM terverifikasi (teramati tapi durasi/easing tidak terukur); X = TIDAK ada (tidak teramati dan tidak ada di HTML/CSS mentah).

## §9. Responsif
- Breakpoint terukur: 768px, 919px, 920px, 55rem. Mobile: nav kiri disembunyikan, hero jadi kolom, preview full width.

## §10. Aksesibilitas
- prefers-reduced-motion:reduce didukung di CSS (1×). Tombol "Search Button" nonaktif (disabled) sesuai observasi.

## §11. Teknis
- Homepage: 226.729 byte HTML mentah; 0 <h1>, 0 <video>, 9 "loader", 7 "spinner", 0 "skeleton", 12 "cookie".
- CSS: 1 file (core-591b77c4aef813f160b5.css, 95.009 karakter).
- "Join the SignalOps Two community" dan "Live Channels"/"Recommended Channels" 0× di HTML mentah — dirender JS.
- 0 <video>, 0 <img>, 0 inline <script> di build replika (script eksternal src= saja).

## §12. Catatan
- Homepage TANPA H1 — jangan pernah membangun H1 di homepage SignalOps Two.
- /pricing BUKAN halaman harga; /careers BUKAN halaman karier (channel tertutup); /about dan /blog hanya halaman error XML AccessDenied.
- Nilai RequestId/HostId XML tidak tercantum di laporan — tidak dibangun nilainya.
- Jumlah penonton live dan daftar channel berubah terus — angka di build adalah contoh satu tampilan, bukan angka tetap.
- Tidak ada harga di situs. Tidak ada testimoni/kutipan.
- H1 counts: 0/1/0/0/0/0. §8A: 6V / 2B / 1X.
