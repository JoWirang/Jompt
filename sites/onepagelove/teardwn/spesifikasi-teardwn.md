# Spesifikasi — Vespera 24 (batch 217, #1085)

Situs: https://vespera24.example — "Vespera 24: Fractional Chief of Copy for DTC & eCommerce brands". Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: lavender pucat/putih, tanpa menu navigasi konvensional; logo oval ungu "Vespera 24"; link atas "YOUR COPY NEEDS A GROWN-UP"; hero kolase foto (pria memegang kertas robek, tanda "X" merah dan hitam besar); TIDAK ADA heading semantik sama sekali (no H1–H6) — semua baris display dibangun sebagai teks biasa, index H1 count 0.
- Baris: "Tear it" / "down", "If your copy isn't converting, it's not your product.", "You think your copy could be better, but you're not sure how.", "Your copy needs a grown-up.", "I have a theory that great copy", "The 2 reasons your business has a revenue ceiling:", "Reason #1" + "You only have 24 hours in a day.", "Reason #2" + "You're too close to your own business to see it clearly.", "What you get", tier "THE LIL' ONE" $3,000 per month / "THE BIG ONE" $5,000 per month / "THE 'WUT' ONE" $9,000 per month, "Copy that converts (without the cringe)", "This stuff works.", "Here are 3 ways we can work together:", "You think we might be a good match?", "Upgrade your site's persuasion fuego"; strip berulang "SALES PAGES" / "LANDING PAGES" / "EMAILS" / "FUNNELS" / "ADS" / "WEBSITES" / "PRODUCT PAGES" (gerakan TIDAK dikonfirmasi — strip teks biasa, BUKAN marquee); testimoni nama "Rowan" SAJA + panel "quote text not verified"; email hello@vespera24.example (listing-only); founder Theo, pengalaman 13 tahun (ringkasan).
- Semua 5 sub-halaman (/pricing, /about, /blog, /contact, /careers) 404 minimal yang sama: "PAGE" / "NOT" / "FOUND" (kapital abu-abu pucat, BUKAN heading) + "made on pagecraft".
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0. Gambar mentah: 89 `<img>`.

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 minimal yang sama.
- `style.css`, `script.js` — gaya + penanda JS siap (tidak ada elemen interaktif yang teramati).

## §3 Homepage
- Header: logo oval ungu "Vespera 24" (kiri atas); link biru kecil "YOUR COPY NEEDS A GROWN-UP" (kanan atas).
- Hero: kolase foto → panel berlabel (pria memegang kertas robek, tanda "X" merah dan hitam besar, foto kertas robek yang tumpang tindih, gambar potongan).
- "Tear it" / "down" (teks biasa); "If your copy isn't converting, it's not your product." (teks biasa).
- "You think your copy could be better, but you're not sure how." (teks biasa); "Your copy needs a grown-up." (teks biasa); "I have a theory that great copy" (teks biasa, kalimat tidak lengkap seperti terlihat).
- Ringkasan: sales page untuk jasa fractional copy chief; copy yang lemah (bukan produk) membatasi konversi; founder Theo punya pengalaman copywriting 13 tahun; pemilik bisnis kekurangan waktu dan terlalu dekat dengan bisnisnya sendiri; layanan menyediakan strategi, copy dan tim copy.
- "The 2 reasons your business has a revenue ceiling:" (teks biasa); "Reason #1" + "You only have 24 hours in a day."; "Reason #2" + "You're too close to your own business to see it clearly."
- "What you get" (teks biasa); tier: "THE LIL' ONE" — $3,000 per month; "THE BIG ONE" — $5,000 per month; "THE 'WUT' ONE" — $9,000 per month; masing-masing dengan daftar item (ringkasan: copy, strategi dan dukungan tim, bervariasi per tier).
- Strip berulang (teks biasa, BUKAN marquee): "SALES PAGES", "LANDING PAGES", "EMAILS", "FUNNELS", "ADS", "WEBSITES", "PRODUCT PAGES".
- "Copy that converts (without the cringe)" (teks biasa).
- "This stuff works." (teks biasa); kartu testimoni berulang — nama "Rowan" SAJA + panel "quote text not verified" (tidak ada nama penulis lain yang terbaca jelas; teks testimoni tidak dikutip).
- "Here are 3 ways we can work together:" (teks biasa); ringkasan: tiga cara bekerja sama; layanan menyediakan strategi, copy dan tim copy.
- "You think we might be a good match?" (teks biasa); "Upgrade your site's persuasion fuego" (teks biasa, baris/link terakhir di bawah halaman).
- Email hello@vespera24.example (listing-only). TANPA footer konvensional, alamat, atau telepon.
- Panel catatan: semua baris display adalah teks biasa karena listing tidak mengekspos elemen heading semantik.

## §4 Sub-halaman
- Semua 5 sub-halaman 404 template minimal yang sama: hanya "PAGE" / "NOT" / "FOUND" (kapital abu-abu pucat besar, BUKAN heading) + link kecil "made on pagecraft". Tanpa heading, navigasi, atau konten lain. Masing-masing juga menampilkan black circular cursor follower di kiri bawah (dekoratif, §12 saja).

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0. Gambar mentah: 89 `<img>` (dibangun sebagai panel berlabel).
- Gambar dimuat progresif (banyak "pending" di tampilan awal, lalu "decoded"; 0 unavailable). Beberapa celah lavender kosong yang sangat tinggi antar seksi selama scroll (mis. antara pricing dan testimoni, dan sebelum seksi penutup) — tidak dapat ditentukan apakah spasi disengaja atau loading lambat.
- Black circular cursor follower terlihat di kiri bawah di beberapa screenshot (termasuk halaman 404) dan berpindah antar tampilan — dekoratif, dicatat di §12 saja.
- Strip berulang dan kartu "Rowan" yang berulang mengesankan strip bergaya marquee, tetapi TIDAK ADA gerakan yang terukur dari screenshot diam.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Display Rounded Variable", "Text Sans", Arial, sans-serif.
- Warna: latar lavender pucat #f6f0fa (observasi browser); teks #080808 / #212121; ungu logo #7b5cff (observasi browser); aksen #12e2b0, #fec84e di CSS.
- Breakpoint: max-width 600px / 640px / 800px. `prefers-reduced-motion: reduce` ADA.

## §7 Animasi — ringkasan
- Keyframes (12): medallion 10s linear infinite; spin 15s linear infinite; tada 2.5s linear infinite; bounce 2s linear infinite; flash 2s linear infinite; bungee 2s linear infinite; wobble-alt 2s linear infinite; shake 2s linear infinite; pulse 2s linear infinite; block-wobble-on-hover .5s ease-in-out; pc-lightbox-fade-in .16s ease-out; pc-lightbox-spin .8s linear infinite; pc-lightbox-zoom-in .16s ease-out.
- Transisi tersering: .1s ease-in-out (banyak); fill .1s cubic-bezier(.4,0,1,1) (4×); all .15s ease-in-out.
- Easing tersering: ease-in-out (22×), linear (13×), cubic-bezier(.4,0,1,1) (8×).
- Animasi di atas adalah class .with-animation platform pagecraft.dev (block-content / mw_preview-box); TIDAK ADA gerakan yang terverifikasi dari still browser.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | medallion 10s linear infinite | 10 detik | linear | Terverifikasi |
| 2 | spin 15s linear infinite | 15 detik | linear | Terverifikasi |
| 3 | tada 2.5s linear infinite | 2,5 detik | linear | Terverifikasi |
| 4 | bounce 2s linear infinite | 2 detik | linear | Terverifikasi |
| 5 | flash 2s linear infinite | 2 detik | linear | Terverifikasi |
| 6 | bungee 2s linear infinite | 2 detik | linear | Terverifikasi |
| 7 | wobble-alt / shake / pulse 2s linear infinite | 2 detik | linear | Terverifikasi |
| 8 | block-wobble-on-hover .5s ease-in-out | 0,5 detik | ease-in-out | Terverifikasi |
| 9 | Transisi tersering 0.1s ease-in-out | 0,1 detik | ease-in-out | Terverifikasi |
| 10 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 20/20.

## §9 Media
- Video: 0 di HTML mentah; 0 di listing. Iframe: 0. Gambar mentah: 89 `<img>` (dibangun sebagai panel berlabel).

## §10 Testimoni
- Nama SAJA: "Rowan" (berulang di banyak kartu). Tidak ada nama penulis testimoni lain yang terbaca jelas. Teks testimoni tidak dikutip — panel "quote text not verified".

## §11 Harga
- Tier layanan (SEEN): "THE LIL' ONE" $3,000 per month; "THE BIG ONE" $5,000 per month; "THE 'WUT' ONE" $9,000 per month. Tidak ada produk e-commerce.

## §12 Catatan dan perbedaan
- **H1 mentah vs browser:** H1 di HTML mentah adalah "Vespera 24: Fractional Chief of Copy for DTC & eCommerce brands" (judul tab) — listing browser TIDAK mengekspos elemen heading semantik. Build mengikuti browser (tanpa H1); menunggu verifikasi Moy.
- **Raw HTML (terminal):** homepage 354.723 byte; 0 H2 / 0 H3; 0 tag `<video>`; 0 `<iframe>`; 89 `<img>`; 0 literal "USD".
- **Celah lavender kosong:** beberapa langkah scroll 0,7 layar menampilkan latar hampir kosong antar seksi (antara pricing dan testimoni, dan sebelum seksi penutup) — tidak dapat ditentukan apakah spasi disengaja atau loading lambat; tidak ada pesan error.
- **Cursor follower:** black circular cursor follower terlihat di kiri bawah di beberapa screenshot (termasuk halaman 404) — dekoratif, tidak dibangun.
- **Strip marquee tidak dikonfirmasi:** strip "SALES PAGES" / "LANDING PAGES" / "EMAILS" / "FUNNELS" / "ADS" / "WEBSITES" / "PRODUCT PAGES" dibangun sebagai strip teks biasa; TIDAK ADA animasi marquee di CSS mentah.
- **Tab title:** homepage "Vespera 24: Fractional Chief of Copy for DTC & eCommerce brands"; semua sub-halaman "Page Not Found".
- **§8A counts:** V=10, B=0, X=0. Filled: 20/20.
