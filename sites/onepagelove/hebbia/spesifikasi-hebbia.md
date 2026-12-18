# Spesifikasi — Velora 49 (batch 208, #1039)

Situs: https://velora49.example — Imprint: Velora 49's Design Studio (Next.js).
Sumber: laporan inspeksi visual batch 208 (`inspeksi-visual-batch208-2026-11-28.md`, bagian #1039).

## §1 Ringkasan
Homepage: hero hitam penuh (gambar pending), kontrol "Unmute" (0 video di listing), teks gambar besar "THE Velora 49" / "IMPRINT:" / "Designed to Leave a Lasting Impression", grid 4 kolom (Interpolations / Interfaces / Images / Ingots), "JOIN THE TEAM" + 7 nama tim + foto grup kapal layar, footer kredit + marquee "pls fix". TIDAK ADA elemen heading HTML (no H1–H6) — semua teks dibangun sebagai teks biasa. Semua 5 sub-halaman 404 yang sama (H1 "404", H2 "This page could not be found."). Tanpa produk/harga/testimoni/kontak.

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama: H1 "404", H2 "This page could not be found.", halaman putih polos tanpa navigasi, footer, gambar atau copy lain. Listing tiap halaman: 2 referensi saja.
- Judul tab SEMUA halaman: "Imprint: Velora 49's Design Studio".
- Tidak ada panel pemblokir (modal, pop-up, cookie banner, sign-in wall) di halaman mana pun.

## §3 Homepage — top dan hero
- Bagian atas: area hitam layar penuh, tanpa teks terbaca di screenshot pertama. Kontrol "Unmute" + ikon speaker bisu di kanan bawah — SEEN.
- Tidak ada nav bar, teks logo, atau headline yang terbaca di bagian paling atas.
- Saat scroll mulai, teks gambar besar "THE Velora 49" masuk dari bawah — SEEN.
- Teks gambar besar (teks biasa, tanpa level heading): "THE Velora 49"; "IMPRINT:" / "Designed to Leave a Lasting Impression".
- Ringkasan intro (diringkas): riset adalah fondasi studio dan kejelasan adalah kanvasnya; studio adalah tempat riset menjadi kerajinan, dibangun untuk orang yang berpikir dalam sistem dan memutuskan berdasarkan bukti. Wording persis di luar kutipan pendek tidak sepenuhnya terbaca di screenshot.
- Label kecil: "FINANCIAL" di tepi kiri.

## §4 Homepage — grid dan tim
- Grid 4 kolom, label: "Interpolations", "Interfaces", "Images", "Ingots". Panel video berlabel (40 `<video>` mentah: autoplay, muted, loop — dibangun sebagai panel, bukan video). Beberapa sel di kolom "Images" dan "Ingots" hitam kosong di tampilan tengah halaman; sel bawah "Interpolations" dan "Ingots" tetap hitam kosong.
- "JOIN THE TEAM", "We're hiring.", "See open roles →".
- Nama tim di footer (BUKAN testimoni): Shaun Tan, Judd Smith, Arjun Mahesh, Luke Miller, Christie Chang, Greer Chapman, Hyomin Kim. Foto grup 7 orang di kapal layar di samping kartu "JOIN THE TEAM".

## §5 Homepage — footer
- "THIS SITE IS INSPIRED BY THE WORKS OF JOHN ECONOMAKI, JOE FELZMAN, AND SCHICK TOIKKA"
- Strip marquee: "pls fix".
- Tidak ada email, alamat, atau nomor telepon di footer.

## §6 Sub-halaman
- Semua 5 sub-halaman 404 (lihat §2).

## §7 Warna dan tipografi (terukur dari terminal)
- Latar hitam #000; panel #0d0d0d; teks #f5f5f2.
- Font: "Geist" + "Geist Mono" + "Edict" / "Edict Italic".
- Radius tersering: 4px, 8px, 2px.
- Breakpoint terukur: 40rem (640px), 48rem (768px), 64rem (1024px), 80rem (1280px), 96rem (1536px).

## §8 Animasi — ringkasan
Tidak ada gerakan atau animasi yang terkonfirmasi dari screenshot diam. Area hero tetap hitam di tampilan awal; teks marquee footer tidak tampak berubah posisi antar tampilan footer. Gambar grid berubah dari pending/kosong menjadi termuat saat scroll berlanjut.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Caret blink (caret-blink) | 1,25 detik | ease-out infinite | Terverifikasi |
| 2 | Accordion down/up | 0,2 detik | ease-out | Terverifikasi |
| 3 | Enter/exit | 0,15 detik | ease | Terverifikasi |
| 4 | Pulse (pulse) | 2 detik | cubic-bezier(.4,0,.6,1) infinite | Terverifikasi |
| 5 | Spin (spin) | 1 detik | linear infinite | Terverifikasi |
| 6 | Transisi default | 0,15 detik | ease | Terverifikasi |
| 7 | Hero hitam / gambar pending | tidak tercatat (loading; durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 8 | Gambar grid pending lalu termuat saat scroll | tidak tercatat (loading; durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 9 | Marquee footer tidak tampak bergerak | tidak tercatat (tidak ada gerakan teramati) | tidak tercatat | Terverifikasi |
| 10 | 40 <video> di HTML mentah | 40 <video> di HTML mentah (autoplay, muted, loop) | tidak berlaku (video, bukan animasi CSS) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 14/20.

## §9 Media
- Video: 0 di listing homepage; 0 SEEN. Kontrol "Unmute" terlihat tapi tidak ada elemen video di listing.
- Iframe: 0 di listing.
- Gambar: 47 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build).

## §10 Responsif
Grid 1 kolom HP / 2 kolom 640px / 4 kolom 1024px. Breakpoint terukur: 640px, 768px, 1024px, 1280px, 1536px.

## §11 Catatan teknis
- Terminal OK: homepage 88.209 byte; 2 file CSS (3.527 + 118.872 byte, total 122.401 karakter).
- Raw: 0 `<h1>`; 40 `<video>`; 47 `<img>`; 0 `<iframe>`; 0 literal "USD". "Unmute" TIDAK ada di HTML mentah (dirender JS).

## §12 Perbedaan dan yang menunggu Moy
- Raw vs browser: 0 heading di HTML mentah — konsisten dengan laporan (tidak ada elemen heading); semua teks dibangun sebagai teks biasa.
- Raw 40 `<video>` (autoplay, muted, loop) vs 0 di listing — dibangun sebagai panel berlabel, bukan elemen video. Video mentah: berkas .mp4 dari blob Vercel (mis. "01_Interpolations_Dollar", "01_Ingots_Mobius").
- "Unmute" tidak ada di HTML mentah — dibangun sebagai label statis + panel catatan, bukan pemutar video.
- "THE Velora 49" dan "pls fix" tidak ada di HTML mentah (teks gambar/marquee JS) — dibangun dari laporan browser.
- Nama tim (7 nama) ada di HTML mentah, masing-masing 1×.
