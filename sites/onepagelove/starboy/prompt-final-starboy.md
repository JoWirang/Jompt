# Prompt Final — Velora 85 (batch 205, #1023)

Replika website https://velora85.example (Velora 85) — wearable digital pet berbentuk bintang. Semua copy ditulis dari laporan inspeksi visual batch 205 bagian #1023; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — error page server yang sama: teks "Cannot GET /…" tanpa H1.

## Struktur homepage
- Header: logo "Velora 85™", nav dari listing (shop all, shop stars, shop accessories, about, story, contact, contact us, press kit, instagram, tiktok, twitter, cart, search) + panel catatan nav tidak terlihat di screenshot atas.
- Hero: panel gambar perangkat berlabel, H1 "when you wish upon a Velora 85.", H2 "he's just a little guy.", paragraf ringkasan (hewan peliharaan digital, sensor kamera/mikrofon/suhu/accelerometer, 400+ tampilan, mandiri tanpa ponsel/internet, pre-order batch kecil).
- H2 "eye looks" + tombol "view all 400" + 10 produk pre-order: sunshine 139, diamond finish aluminium 599, snow 139, lilac 139, magenta 139 (0 left), azure 139, crystal 299 (0 left), brass 399 (0 left), aluminum 249, stainless steel 349 (4 left) — semua ditulis deskriptif "US dollar".
- Coming soon: Velora 85 egg, Velora 85 dock, cc microbiner. Satu H2 kosong (sesuai listing).
- Seksi waitlist (listing saja): "add brass halo", "pre-order", "enter email for waitlist", "submit email", "Back".
- Panel catatan: langkah scroll putih kosong sebelum "eye looks".
- Footer: "Velora 85™", link instagram / tiktok / twitter / contact / press kit. Tanpa kontak.

## Gaya
- Latar putih; teks hitam sangat besar.
- Font: 'MillingTriplex1_5mm' + 'MillingTriplex1mm' + Arial, sans-serif.
- Animasi terukur dari terminal: charReveal 0,3/1,2 detik cubic-bezier(0.16, 1, 0.3, 1), renderFadeIn 0,5 detik ease-in-out (delay 0,3 detik), scale 0,5 detik ease-out, opacity 0,3 detik ease-in-out, transform 0,3 detik ease, filter 0,6 detik ease, background-color 0,3 detik ease-in-out.
- Breakpoint 900px / 640px.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build (harga "US dollar" deskriptif).
- Marker `b205-base` tepat 1× di style.css.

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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Homepage: HTTP 200, 199.512 byte. CSS: 0 file eksternal; 1 blok `<style>` inline 38.831 karakter.
- Font: 'MillingTriplex1_5mm' + 'MillingTriplex1mm', Arial, sans-serif.
- Keyframes (2): charReveal, renderFadeIn.
- Nilai terukur: charReveal 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards; charReveal 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards; renderFadeIn 0.5s ease-in-out 0.3s forwards; transition scale 0.5s ease-out; scale 0.1s ease-in; opacity 0.3s ease-in-out; transform 0.3s ease, opacity 0.3s ease; opacity 0.2s ease; background-color 0.3s ease-in-out; filter 0.6s ease.
- Easing lain: cubic-bezier(0.33, 0.03, 0.12, 1) 1×, cubic-bezier(0.38, 0.05, 0, 1) 1×.
- H1 raw: `<h1 class="hero-heading hero-text">when<br>you<br>wish<br>upon a<br>Velora 85.</h1>` — sama dengan browser.
- Raw: 0 `<video>`, 0 `<iframe>`, 24 `<img>`, 1 `<h1>`; literal "USD" 16× (JSON harga produk); harga raw "$201" tanpa nama produk jelas.
- prefers-reduced-motion: 0 aturan.

## §12 Perbedaan dan hal yang menunggu Moy
Lihat §12 di `spesifikasi-starboy.md` (harga raw halo/$201, ejaan aluminum/aluminium, H2 kosong).
