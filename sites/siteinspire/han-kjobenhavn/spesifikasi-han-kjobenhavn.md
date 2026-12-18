# Spesifikasi — Alder Systems 374 (aldersystems374.example)

- Situs: https://aldersystems374.example
- Batch: 191 (#955)
- Sumber: SiteInspire
- Observasi visual langsung oleh pengamat via browser, 28 Nov 2026 (Environment 1)
- Inspeksi terminal: DIBLOKIR (bot-protection) — lihat bagian Inspeksi Terminal di bawah

## H1 per halaman (teramati di browser)
- index.html: 1 — wordmark/logo ASCII-art TANPA teks heading yang terbaca; baris terlihat di dalamnya: "ALDER SYSTEMS 374", "SKIN IN THE GAME!", "INITIALIZING MAINFRAME V_5_2026"
- pricing.html: 1 — "Oops"
- about.html: 1 — "Oops"
- blog.html: 1 — "Oops"
- contact.html: 1 — "Oops"
- careers.html: 1 — "Oops"

## Video per halaman (teramati di browser)
- Semua halaman: 0 video.

## Iframe per halaman (teramati di browser)
- Semua halaman: 0 iframe.

## Gambar per halaman (teramati di browser)
- Homepage: 7 gambar HTML; saat scroll pertama 2 gambar produk masih pending; saat reload 3 gambar produk pending (1 decoded saat itu); pada cek berikutnya semua 7 decoded, 0 pending, 0 unavailable.
- /pricing, /about, /blog, /contact, /careers: 0 gambar.

## Inspeksi Terminal — Nilai CSS Terukur
- **DIBLOKIR.** curl terhadap homepage mengembalikan halaman tantangan bot-protection ("Verifying your connection...") — 11.872 byte, 0 CSS href, 1 H1 halaman tantangan ("Your connection needs to be verified before continuing.") yang BUKAN konten situs. Retry 1: hasil sama. STOP sesuai panduan; tidak ada bypass.
- Akibatnya jumlah mentah (video/img/h1/iframe di HTML mentah), nama font, durasi/easing transisi dan animasi CSS: **BELUM TERAMATI**.
- H1 halaman tantangan bot-protection TIDAK dihitung dan TIDAK dibangun.
- §8A memakai nilai "(teramati)" dari observasi browser di mana ada; sel tanpa observasi ditulis "tidak tercatat"/BELUM TERAMATI (aturan tim 28 Nov 2026 00:15 WIB).

## Halaman utama
- H1 wordmark/logo ASCII-art tanpa teks heading yang terbaca; baris terlihat: "ALDER SYSTEMS 374", "SKIN IN THE GAME!", "INITIALIZING MAINFRAME V_5_2026". Dibangun sebagai H1 berisi teks ASCII-art tersebut + panel catatan.
- H2 "LATEST PRODUCTS".
- H2 "AlderAmp" + H3 "PLAYLIST" + H3 "EQUALIZER" ada di kode halaman tetapi TIDAK terlihat di screenshot mana pun — dibangun sebagai heading + panel catatan yang menyatakan tidak terlihat.
- Baris boot/status dikutip persis: "> KERNEL.......... OK", "> STOREFRONT SYNC.... PRODUCTS / CATEGORIES OK", "> CAMPAIGN MODULE.... PUBLISHED", "> GDPR CONSENT....... AWAITING USER".
- Label header/nav di kode halaman (tidak terlihat di screenshot): "MEN", "WOMEN", "WISHLIST", "SIGN IN", "CART (items: 0)" — dibangun sebagai nav + panel catatan.
- Label AlderAmp di kode halaman (tidak terlihat di screenshot): "NOW PLAYING", "STOPPED", "VOLUME", "ALDER SYSTEMS 374 RADIO", "AlderAmp", "PLAYLIST", "EQUALIZER", "ALDER SYSTEMS 374 RADIO — LIVE FROM THE MAINFRAME". Nama trek di kode: "TRACK 1: ALDER SYSTEMS 374 RUNNING MIX", "TRACK 2: NORHAVN NIGHT DRIVE", "TRACK 3: MAINFRAME AMBIENCE", "TRACK 4: SKIN IN THE GAME".
- 4 produk LATEST PRODUCTS dengan harga $: "Alder Systems 374 x Kestrel Cap Yellow" $30; "Alder Systems 374 x Kestrel Gilet Black" $175; "Alder Systems 374 x Kestrel Shorts Black" $130; "Alder Systems 374 x Kestrel Socks Yellow" $35.
- 3 tile gambar besar: "ALDER SYSTEMS 374 RUNNING IN NORHAVN", "THE NEW COLLECTION AW25", "THE ALDER SYSTEMS 374 WORLD".
- Cookie banner: kotak berbingkai DALAM ALUR HALAMAN di bawah hero (BUKAN overlay tetap), heading "🍪 WE NEED YOUR ACCEPT", teks isi dikutip persis seperti tercatat, tombol "DECLINE", "SETTINGS", "ACCEPT ALL" (ACCEPT ALL terisi biru). Tidak ada yang diklik/ditutup. Setelah satu reload, banner muncul lagi di atas halaman. Tidak ada cookie banner di sub-halaman 404.
- Homepage TIDAK punya elemen footer sama sekali; scroll ke bawah berakhir dengan tiga tile gambar dan ruang putih di bawahnya.
- Homepage sebagian besar ruang putih kosong, dengan kolom sempit teks monospace biru rata kiri; ~250 px teratas kosong putih di setiap screenshot.
- Tidak ada email, alamat, atau nomor telepon. Tidak ada testimoni.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: 404 putih polos yang SAMA. Tanpa navigasi, footer, gambar, video, atau iframe; ruang putih kosong yang besar di bawah kotak berbingkai. H1 "Oops", H2 "404", baris intro "/pricing not found", "/about not found", "/blog not found", "/contact not found", "/careers not found" sesuai halaman. Judul tab kosong. Tidak ada konten pricing/about/blog/contact/careers yang sesungguhnya.

## §8A — Durasi & Easing Animasi
| # | Elemen | Durasi | Easing | Status |
|---|--------|--------|--------|--------|
| 1 | Video (0 video di semua halaman) | 0 video di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 2 | Gambar (7 gambar decoded di homepage) | 7 gambar decoded di homepage (teramati) | tidak tercatat | Terverifikasi |
| 3 | H1 (1 H1 di homepage, wordmark ASCII-art) | 1 H1 di homepage (teramati) | tidak tercatat | Terverifikasi |
| 4 | Iframe (0 iframe di semua halaman) | 0 iframe di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 5 | Header/nav + AlderAmp ada di kode tapi tidak terlihat di screenshot | tidak tercatat (bukan fakta timing) | tidak tercatat | Terverifikasi |
| 6 | 2–3 gambar produk pending saat sampling | 2–3 gambar produk pending saat sampling, lalu decoded (teramati) | tidak tercatat | Terverifikasi |
| 7 | Animasi di CSS | BELUM TERAMATI (terminal diblokir bot-protection) | tidak tercatat | BELUM |
| 8 | Transition di CSS | BELUM TERAMATI (terminal diblokir bot-protection) | tidak tercatat | BELUM |
| 9 | Homepage sebagian besar ruang putih kosong, kolom teks monospace biru | tidak tercatat (bukan fakta timing) | tidak tercatat | Terverifikasi |
| 10 | Gerakan di semua halaman | tidak ada gerakan teramati (terverifikasi) | tidak tercatat | Terverifikasi |
§8A counts: 10 baris (8V/2B/0X); sel Durasi/Easing terisi: 2/20.

## §12 Catatan lain
- H1 homepage adalah wordmark ASCII-art tanpa teks heading yang terbaca — dibangun sebagai H1 berisi baris-baris teks yang terlihat + panel catatan.
- H2 "AlderAmp" + H3 "PLAYLIST"/"EQUALIZER" dan label header/nav ada di kode halaman tetapi TIDAK terlihat di screenshot mana pun — dibangun sebagai heading/nav + panel catatan.
- Cookie banner adalah kotak berbingkai DALAM ALUR HALAMAN di bawah hero, bukan overlay tetap; setelah reload muncul lagi di atas halaman.
- Homepage TIDAK punya footer sama sekali.
- Raw-vs-browser: tidak ada (terminal diblokir; tidak ada jumlah mentah).
