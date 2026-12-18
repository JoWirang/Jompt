# Spesifikasi — Lumen Craft 334 (batch 214, #1066)

Situs: https://lumencraft334.example — portfolio pribadi account manager (OnePageLove).
Sumber: laporan inspeksi visual batch 214 (`inspeksi-visual-batch214-2026-11-29.md`, bagian #1066).

## §1 Ringkasan
Portfolio Lumen Craft 334: halaman putih dengan bar atas ("Work", "Story", "Life" kiri; "Say hi!" + ikon Instagram/LinkedIn/X kanan), H1 "Lumen Craft 334", tiga kartu miring (Where I help / How I got here / Life off-screen), seksi perusahaan dan testimoni, seksi cerita, galeri foto, dan CTA "Let's build something". Tanpa footer terpisah, tanpa email/alamat/telepon, tanpa produk/harga. Kelima sub-halaman adalah halaman 404 custom yang sama (Binbows).

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 custom yang sama: latar hitam, foto miring toko "Binbows", teks besar "Lost the page, found Binbows", tombol miring "Back to reality", TANPA H1/H2.
- Judul tab: semua halaman "Lumen Craft 334 — Account Manager · Remote SaaS".

## §3 Homepage — top dan hero
- Bar atas: "Work", "Story", "Life" kiri; "Say hi!" + ikon Instagram, LinkedIn, X kanan (ikon saja, tanpa teks handle).
- Lokasi: green dot + "Porto, PT · Remote · CET/EST-friendly".
- H1 SEEN: "Lumen Craft 334".
- Copy SEEN: "Account Manager who keeps customers close and revenue growing - without pretending the product doesn't matter."
- Pita gradient teal-ke-hijau di bawah layar pertama.

## §4 Homepage — tengah
- H2 listing-only (teks biasa + catatan, BUKAN H2): "What makes me useful".
- H3 listing-only (teks biasa + catatan, BUKAN H3): "A quick pitch". Isi pitch diringkas: account manager yang menggabungkan pemahaman komersial, produk dan pelanggan, dengan penekanan retensi, pertumbuhan dan komunikasi jujur.
- Tiga kartu miring: H3 SEEN "Where I help" (pills "Sales", "Growth", "Product"); H3 SEEN "How I got here" (portrait + foto masa kecil); H3 SEEN "Life off-screen" (mobil hijau "My cute bird" + iPod nano kuning).
- H2 listing-only (teks biasa + catatan, BUKAN H2): "Trusted by users, loved by my cat".
- H3 SEEN: "Companies I've helped grow" — perusahaan SEEN: Deepengine, Caldera, Pipedrive, Vistatec, Webflow, GoDaddy, Wrike, HubSpot (kartu wordmark).
- H3 SEEN: "Kind words from my favorite humans" — nama testimoni saja: Chance Heath SEEN; Sam Olayinka, Michael Bickford, Alexander Krol listing-only. Teks kutipan tidak terverifikasi — panel catatan "quote text not verified", tanpa kutipan yang dibangun.
- H2 SEEN: "How I found my way in"; H3 SEEN: "Origins", "Going places", "The turning point". Ringkasan cerita: masa kecil di Rusia, ketertarikan awal pada komputer dan game, pindah, lalu beralih ke sales dan SaaS account management.
- H2 SEEN: "What my world looks like" — galeri foto personal (travel, makanan, alam, kehidupan sehari-hari).
- H2 SEEN: "Let's build something" — halaman berakhir di sini, dengan ajakan kontak yang diringkas dan link "Say hi!" (listing-only). Tanpa footer terpisah; tanpa email, alamat atau telepon di mana pun.

## §5 Sub-halaman
- Kelima sub-halaman adalah halaman 404 custom yang sama: latar hitam, foto miring toko "Binbows", teks besar SEEN "Lost the page, found Binbows", tombol miring SEEN "Back to reality". Tanpa H1/H2 di listing mana pun, tanpa copy lain di atas.

## §6 Media dan animasi — ringkasan
- Video: 0 di listing homepage; 0 tag `<video>` di HTML mentah.
- Iframe: 0 di listing; 0 di HTML mentah.
- Gambar: 211 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build).
- Animasi: tidak ada elemen bergerak yang tertangkap berubah antar still; konten seksi tengah muncul hanya setelah scroll; kartu miring/rotated dan pita gradient statis. Framer JS-driven appear (13× data-framer-appear), durasi tidak terukur.

## §7 Warna dan tipografi (terukur dari terminal)
- Font: "Instrument Sans Variable", "Inter Display", "Inter", "Caveat", "IBM Plex Mono".
- Warna token: latar #f7f6f2; gelap #070607.
- Breakpoint: 940px, 744px, 640px.
- Radius tersering: 8px.
- `prefers-reduced-motion: reduce` tidak ada di CSS.

## §8 Animasi — ringkasan
Framer JS-driven appear tanpa durasi terukur; tanpa @lumencraft334; 0 video; tanpa loader; easing "ease" hanya 2× di CSS tanpa aturan transition.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Framer appear (data-framer-appear 13×, JS-driven, durasi tidak terukur di CSS) | Framer JS-driven (durasi tidak terukur di CSS) | Framer JS-driven (durasi tidak terukur di CSS) | Terverifikasi |
| 2 | Tidak ada @lumencraft334 di CSS | tidak ada @lumencraft334 di CSS | tidak ada @lumencraft334 di CSS | Terverifikasi |
| 3 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |
| 4 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 5 | Scroll-reveal (konten muncul saat scroll, durasi tidak terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 6 | Blank white stretches + 7 gambar pending saat load pertama (durasi tidak terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 7 | Kartu miring/rotated statis (transform, tanpa animasi terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 8 | Gradient band teal-hijau statis (tanpa animasi terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 9 | Easing "ease" (2× di CSS, tanpa aturan transition) | tidak tercatat | ease (2× di CSS) | Terverifikasi |
| 10 | Tidak ada gerakan teramati di browser (halaman statis) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=5, B=5, X=0. Filled: 9/20.

## §9 Media
- Video: 0 di listing homepage; 0 tag `<video>` di HTML mentah — tidak ada panel video.
- Iframe: 0 di listing; 0 di HTML mentah.
- Gambar: 211 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build); foto dibangun sebagai panel berlabel.

## §10 Responsif
Breakpoint CSS: 940px, 744px, 640px.

## §11 Catatan teknis
- Terminal OK: homepage 769.771 byte; situs Framer; CSS inline saja (5 blok `<style>`, total 195.903 karakter), tanpa file CSS eksternal.
- Raw: 0 tag `<video>`; 0 `<iframe>`; 211 `<img>`; 0 literal "USD".
- Keyframes mentah: tidak ada. Aturan `transition-duration`: tidak ada. "ease" hanya 2× di CSS.
- H1 mentah "Lumen Craft 334" = browser. H2/H3 mentah BERBEDA dari browser: mentah "Where I drive revenue" (H2), "How I move the needle" (H3), "What clients actually say" (H3) — build mengikuti browser, lihat §12.
- "loading" 131× di HTML mentah adalah atribut loading="lazy" pada gambar, bukan elemen loader.

## §12 Perbedaan dan yang menunggu Moy
- H2/H3 mentah berbeda dari browser (mentah "Where I drive revenue" / "How I move the needle" / "What clients actually say" vs browser listing-only "What makes me useful" / "A quick pitch" / "Kind words from my favorite humans") — build mengikuti browser.
- Dua peregangan putih kosong saat scroll pertama di seksi pitch (7 gambar pending saat load pertama) — dibangun sebagai catatan di §12, bukan sebagai konten.
- Foto Binbows pending/kosong saat pertama dibuka di /pricing — dicatat; foto dibangun sebagai panel berlabel.
- Nama testimoni listing-only (Sam Olayinka, Michael Bickford, Alexander Krol) dibangun sebagai nama saja; teks kutipan tidak dibangun.
- Perusahaan Vistatec, Webflow, GoDaddy, Wrike SEEN di browser tetapi tidak ada di HTML mentah — build mengikuti browser.
