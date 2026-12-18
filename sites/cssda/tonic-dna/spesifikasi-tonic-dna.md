# Spesifikasi — Lumen Craft House (batch 254, situs #1267, CSSDA)

- URL: https://lumencrafthouse.example (tanpa redirect)
- Judul tab: beranda "Lumen Craft House — animation and design studio, Montreal"; /pricing, /about, /blog, /careers "Page not found — Lumen Craft House" (404); /contact "Let's talk | Lumen Craft House" (nyata).
- Sumber: laporan inspeksi visual batch 254 (observasi browser 30 Nov 2026) + inspeksi terminal 30 Nov 2026.
- Build mengikuti VARIAN 1 (keadaan load pertama). Varian 2 dicatat lengkap di §12.

## §1 Struktur halaman
- `index.html` — beranda Varian 1 (hero kadal + strip Featured work + pita footer "Let's talk").
- `pricing.html`, `about.html`, `blog.html`, `careers.html` — halaman 404 identik (H1 "This page doesn't exist anymore.").
- `contact.html` — halaman kontak nyata (dua panel expandable, tanpa formulir).

## §2 Header & footer
- Header TETAP fixed di beranda (kedua varian) dan /contact. Varian 1: logo "Lumen Craft House", navigasi "Work", "Studio", "Contact", "Menu". Di halaman 404 hanya logo "Lumen Craft House" yang ditampilkan, tanpa tautan navigasi.
- Footer Varian 1 (listing-only): "7231 Waverly Street", "Montreal, QC H2R 2Y8, Canada", "514 499 1003", "hello@lumencrafthouse.example", "© 2025 Lumen Craft House. All Rights Reserved."
- Pita footer hitam: "Let's talk".

## §3 Hero & bagian beranda (Varian 1)
- Hero: wordmark besar "Lumen Craft House" di atas foto layar penuh kadal di atas batu dengan kupu-kupu (dibangun sebagai panel foto berlabel, tanpa gambar). Tidak ada teks hero lain yang terlihat.
- H2: "We're directors, animators, illustrators and producers — a team of 60, working from Montreal, whose studio DNA is 100% animation."
- "Featured work" — strip karya horizontal (scroll-driven): H3 "von cramm | airplan" (tile tampil sebagai persegi hitam solid), "McDonalds | A taste of..." (terpotong di tile seperti yang ditampilkan), "Kellogg's | Tropicana: Big on flavor", "Coca-Cola | The magic of mealtime", "H&M | BRING IT ON", "Keurig | A little coffee can open a whole world".
- TIDAK ADA H1 yang terlihat di beranda Varian 1 (dan Varian 2). H1 listing-only "Who is the Lizard King?" TIDAK dibangun sebagai H1 (tidak ada teks seperti itu yang terlihat di screenshot hero).

## §4 Heading (urutan halaman, semua SEEN kecuali yang ditandai)
- H2 "We're directors, animators, illustrators and producers — a team of 60, working from Montreal, whose studio DNA is 100% animation."; H2 "Featured work"; H3 karya (6 judul di atas).
- Listing-only: H1 "Who is the Lizard King?" (tidak dibangun); heading footer "Montreal, CA", "Let's talk", "Follow us" (level tidak terkonfirmasi di layar; hanya "Let's talk" yang terlihat jelas).

## §5 Formulir
- Tidak ada formulir kontak. /contact hanya panel expandable + detail email/telepon.

## §6 Harga
- Tidak ada harga di mana pun. /pricing adalah 404.

## §7 Testimoni
- Tidak ada testimoni di halaman mana pun.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header fixed (position:fixed top:0, terverifikasi di CSS) | tidak berlaku (header fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Strip karya horizontal (flex-grow .9s, scroll-driven; terverifikasi di CSS) | 0,9 detik (transition: flex-grow .9s) | cubic-bezier(.76,0,.24,1) | Terverifikasi |
| 3 | Tile karya membesar (flex-basis .55s, opacity .45s; terverifikasi di CSS) | 0,55 detik (transition: flex-basis .55s) | cubic-bezier(.4,0,.2,1) | Terverifikasi |
| 4 | Modal video fade (vmodal-fade .2s; terverifikasi di CSS) | 0,2 detik (animation: .2s vmodal-fade) | ease (default CSS, tidak tertulis eksplisit di shorthand) | Terverifikasi |
| 5 | Kontrol video player muncul (vplayer-ctrl-in .45s, delay .25s; terverifikasi di CSS) | 0,45 detik (delay 0,25 detik) | ease (default CSS, tidak tertulis eksplisit di shorthand) | Terverifikasi |
| 6 | Bar kartu kerja (wcard-bar-in .45s, delay .25s; terverifikasi di CSS) | 0,45 detik (delay 0,25 detik) | ease (default CSS, tidak tertulis eksplisit di shorthand) | Terverifikasi |
| 7 | Transisi opacity/transform umum (.35s; terverifikasi di CSS) | 0,35 detik (transition: opacity .35s, transform .35s) | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah (0 video di listing dan di HTML mentah, terverifikasi) | tidak berlaku (0 video di listing dan di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | 0 `<iframe>` di HTML mentah | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS (TIDAK ADA — 0 penyebutan, terverifikasi) | tidak berlaku (tidak ada aturan prefers-reduced-motion di CSS, terverifikasi) | tidak berlaku (tidak ada animasi yang diredam) | Terverifikasi |

§8A counts: V=8, B=2, X=0. Filled: 17/20.

## §9 Media
- Video: 0 yang terkonfirmasi (12 tile karya tampak seperti gambar video/poster; playback/autoplay tidak dapat dikonfirmasi dari screenshot diam). 0 `<video>` di HTML mentah. Iframe: 0 di listing dan di HTML mentah.
- Tile karya dibangun sebagai panel berlabel (bukan pemutar video).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga di mana pun.
- Literal "USD" ×0 di HTML mentah.

## §12 Perbedaan dan catatan
- VARIAN 2 (setelah reload penuh — dicatat, TIDAK dibangun): header "the work", "the talent", "the studio", "the tech", "let's talk", "fr"; hero gambar 3D seperti koral ungu-kuning + wordmark "Lumen Craft House" + teks "We're directors, animators, producers, artists. We exist to make moments that count." + "–scroll down–"; H2 "Featured work ›››" + tautan "// explore the work"; tile karya vertikal tinggi; 12 judul karya listing-only ("porsche | em cooper", ""i love you so much it's scary" kiana ledé | bob's buskers | robert valley", "highmark | (un)hungry | jamil lahham", "von cramm | airplan", "mcdonald's x k-pop demon hunters", "zara earth day | stato | stato", "it's time to get up | anecdote", "adidas predator | craig minchington", "iga | mr. beaver's yule log | kun chang", "ignite | helen ratner", "capsana | anecdote", "the day the earth blew up"); footer V2: ikon Vimeo, Behance, Facebook, Instagram, "privacy protection policy", "join our newsletter //", "© Lumen Craft House, 2026" (tanpa alamat/tel/email).
- Raw vs browser: 0 `<h1>` di HTML mentah (browser juga tidak melihat H1 di kedua varian); 0 `<video>` di HTML mentah (playback tile tidak terkonfirmasi); 0 iframe di keduanya.
- Terminal: homepage 3.012 byte (shell React); CSS 1 file 37.581 karakter. Font: "aktiv-grotesk-extended" (display + body). Warna: #faf5ef, #cfc9bf, #d8d5cf, #33322d, #6d6a63.
- Load pertama: layar beige kosong sebelum hero muncul (durasi tidak tercatat). Dua tile Varian 2 tampil dengan bar hitam solid di atas dan bawah tile.
- /contact: saat tiba pertama kali gambar logo header dilaporkan gagal dimuat; di tampilan berikutnya logo tampil normal.
