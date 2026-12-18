# Spesifikasi — Velora 85 (batch 205, #1023)

Situs: https://velora85.example — Velora 85, wearable digital pet (perangkat berbentuk bintang).
Sumber: laporan inspeksi visual batch 205 (`inspeksi-visual-batch205-2026-11-28.md`, bagian #1023).

## §1 Ringkasan
Homepage menampilkan perangkat Velora 85 (bintang bening, papan sirkuit kuning, wajah hitam dengan dua mata hijau oval) dengan H1 "when you wish upon a Velora 85." Produk dijual pre-order dengan harga dalam "US dollar" deskriptif (139–599). Semua sub-halaman (pricing, about, blog, contact, careers) adalah error page server "Cannot GET /…" tanpa H1. Tidak ada testimoni, tidak ada kontak di footer.

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — error page server yang sama: teks polos "Cannot GET /pricing" dst, tanpa H1, tanpa navigasi, tanpa footer, judul tab "Error".
- Header: nav dari listing (tidak terlihat di screenshot atas): shop all, shop stars, shop accessories, about, story, contact, contact us, press kit, instagram, tiktok, twitter, cart, search.
- Footer: wordmark "Velora 85™", link instagram / tiktok / twitter / contact / press kit. Tidak ada email, alamat, atau telepon.

## §3 Homepage — hero
- H1: "when you wish upon a Velora 85."
- H2: "he's just a little guy."
- Panel gambar hero berlabel (perangkat bintang bening; gambar tidak dibangun).
- Paragraf diringkas: Velora 85 adalah hewan peliharaan digital wearable yang berperilaku seperti makhluk hidup; merasakan sekitar lewat kamera, mikrofon, sensor suhu dan accelerometer; tiap perangkat punya kepribadian dan mata unik, lebih dari 400 tampilan; perangkat mandiri, tidak terhubung ke ponsel atau internet; batch pertama pre-order, dibuat sesuai pesanan dalam batch kecil.

## §4 Homepage — produk
- H2: "eye looks". Tombol: "view all 400".
- Produk (nama + harga + stok, semua pre-order):
  - sunshine — 139 US dollar
  - diamond finish aluminium — 599 US dollar
  - snow — 139 US dollar
  - lilac — 139 US dollar
  - magenta — 139 US dollar (0 left)
  - azure — 139 US dollar
  - crystal — 299 US dollar (0 left)
  - brass — 399 US dollar (0 left)
  - aluminum — 249 US dollar (nama dari listing saja)
  - stainless steel — 349 US dollar (4 left) (nama dari listing saja)
- Harga di situs tampil sebagai "US$139" dst; di build ditulis deskriptif "US dollar".
- Coming soon (tanpa harga): Velora 85 egg, Velora 85 dock, cc microbiner.
- Satu H2 kosong di listing (tanpa teks) dibangun sebagai heading kosong.
- Seksi waitlist (listing saja, tidak terlihat di screenshot): label "add brass halo", link "pre-order", textbox "enter email for waitlist", tombol "submit email", tombol "Back".

## §5 Homepage — testimoni dan footer
- Testimoni: tidak ada (tidak terlihat dan tidak ada di listing).
- Footer: wordmark "Velora 85™", link instagram / tiktok / twitter / contact / press kit. Tanpa kontak.

## §6 Sub-halaman (semua error page)
- Teks polos: "Cannot GET /pricing", "Cannot GET /about", "Cannot GET /blog", "Cannot GET /contact", "Cannot GET /careers".
- Tanpa H1, tanpa harga, tanpa heading, tanpa navigasi, tanpa footer. Judul tab "Error".

## §7 Warna dan tipografi (terukur dari terminal)
- Latar putih; teks hitam besar; font 'MillingTriplex1_5mm' + 'MillingTriplex1mm' + Arial, sans-serif.
- H1 hero memakai `<br>` per baris ("when / you / wish / upon a / Velora 85.").
- prefers-reduced-motion: 0 aturan di CSS.

## §8 Animasi — ringkasan
Reveal karakter heading (0,3–1,2 detik), fade-in render (0,5 detik), transisi scale/opacity/filter saat interaksi dan scroll. Gambar perangkat berubah ukuran dan orientasi saat scroll (scroll-linked, durasi tidak diukur). Satu langkah scroll sempat menampilkan viewport putih kosong sebelum seksi "eye looks" muncul.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Character reveal (charReveal, heading) | 0,3 detik; 1,2 detik | cubic-bezier(0.16, 1, 0.3, 1) | Terverifikasi |
| 2 | Render fade-in | 0,5 detik (delay 0,3 detik) | ease-in-out | Terverifikasi |
| 3 | Device scale (interaksi/scroll) | 0,5 detik | ease-out | Terverifikasi |
| 4 | Opacity transition | 0,3 detik | ease-in-out | Terverifikasi |
| 5 | Transform transition | 0,3 detik | ease | Terverifikasi |
| 6 | Filter/blur transition | 0,6 detik | ease | Terverifikasi |
| 7 | Background-color transition | 0,3 detik | ease-in-out | Terverifikasi |
| 8 | Scroll-linked device imagery (ukuran/orientasi berubah saat scroll) | tidak tercatat (durasi tidak diukur; perubahan terikat posisi scroll) | tidak tercatat | Terverifikasi |
| 9 | Blank white viewport saat loading (antara "he's just a little guy." dan "eye looks") | tidak tercatat (durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 10 | Reload memulihkan posisi scroll (grid produk, bukan atas halaman) | tidak tercatat (durasi tidak berlaku) | tidak tercatat | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 15/20.

## §9 Media
- Video: 0 di listing homepage dan 0 di tiap sub-halaman.
- Iframe: 0 di listing homepage dan 0 di tiap sub-halaman.
- Gambar: tidak dibangun (0 elemen img di build).

## §10 Responsif
Grid produk 3 kolom menjadi 2 lalu 1 kolom; H2 mengecil di bawah 640px. Nilai breakpoint mengikuti pola umum (900px / 640px); nilai breakpoint persis dari CSS tidak dicatat terpisah.

## §11 Catatan teknis
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Marker `b205-base` tepat 1× di style.css.
- node --check lolos untuk script.js.
- Tidak ada token USD standalone di build (harga ditulis "US dollar" deskriptif).
- Kalimat no-preview tepat 1× di laporan-beda.

## §12 Perbedaan dan hal yang menunggu Moy
- **Raw HTML (terminal):** H1 raw sama dengan browser ("when you wish upon a Velora 85."); 24 `<img>` raw — tidak dibangun; 0 `<video>`, 0 `<iframe>`; literal "USD" 16× di JSON harga produk (sunshine/snow/lilac/magenta/azure 139, alu 249, diamond 599, clear 299, stainless 349, brass 399, halo 40). Harga "clear" 299 di raw sesuai "crystal" 299 di browser. Halo 40 US dollar hanya ada di raw (seksi "add brass halo" di listing tanpa harga) — tidak dibangun sebagai harga.
- **Angka raw tanpa padanan di browser:** "$201" muncul di raw HTML tanpa nama produk yang jelas — tidak dibangun, hanya dicatat di sini.
- Nama tile "aluminum" / "stainless steel" hanya dari listing (tidak terbaca di screenshot); ejaan listing "aluminum" vs tile terlihat "aluminium" (diamond finish).
- §8A counts: V=10, B=0, X=0. Filled: 15/20.
