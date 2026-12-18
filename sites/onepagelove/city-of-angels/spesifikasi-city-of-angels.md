# Spesifikasi — Ridgeline 172 (batch 212, #1059)

Situs: https://ridgeline172.example — landing buku (OnePageLove).
Sumber: laporan inspeksi visual batch 212 (`inspeksi-visual-batch212-2026-11-29.md`, bagian #1059).

## §1 Ringkasan
Landing buku "Ridgeline 172" karya Jasmine Benjamin: latar biru pucat, judul biru raksasa H1 "Ridgeline 172", foto sampul di tengah, lalu slideshow scroll-driven yang berulang (sampul + 6 slide press, lalu loop). Tidak ada produk, harga, footer, atau kontak yang terlihat atau terdaftar. Kelima sub-halaman adalah halaman 404 hitam polos yang sama (H1 "404: Not found" + "Path: /<path>").

## §2 Struktur halaman
- `index.html` — homepage slideshow: header, H1, foto sampul, subjudul, intro, 6 slide press, panel catatan.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 hitam polos yang sama: logo "A" putih-pink, H1 "404: Not found", "Path: /<path>".
- Judul tab: homepage "Ridgeline 172 – A Book About L.A Style"; sub-halaman "404: Not Found" — SEEN.

## §3 Homepage — top dan hero
- Latar biru pucat; teks kecil "JASMINE BENJAMIN" di kiri atas (teks biasa, BUKAN heading) dan ikon menu hamburger di kanan atas — SEEN.
- Judul sangat besar biru di tengah; foto sampul di tengah menutupi sebagian judul: dua orang di pantai di antara pohon palem, pasir, dan langit — SEEN (dibangun sebagai panel berlabel, bukan gambar).
- Kanan bawah: "A BOOK ABOUT L.A. STYLE" — SEEN.
- H1 "Ridgeline 172" — SEEN (mentah: "Ridgeline 172" dengan span per kata + text-transform uppercase).
- H2 "A Book About L.A Style" — SEEN sebagai "A BOOK ABOUT L.A. STYLE".
- H2 "JASMINE BENJAMIN" — listing-only (di dalam dialog menu yang tidak dibuka; kata yang sama SEEN sebagai teks header biasa, bukan heading) — dibangun sebagai teks biasa, BUKAN heading.
- Intro (kiri bawah, diringkas): buku baru Jasmine Benjamin menjelajahi gaya Los Angeles lewat orang-orang yang membentuk jalanannya — seniman, desainer, streetwear, dan figur budaya surf.
- Dialog "Menu" listing-only (tidak pernah terlihat di screenshot, tidak pernah dibuka): BACK, BUY NOW, HOME, ABOUT, CONTACT, WEBSITE, INSTAGRAM, WEBSITE BY — tidak dibangun sebagai menu terlihat; hanya panel catatan.

## §4 Homepage — bawah hero dan footer
- Slide press (H2 SEEN saat scroll, masing-masing dengan foto potret): VOGUE, JEFFERY DEITCH, CHIOMA NNADI, COMPLEX MAGAZINE, GQ, LA TIMES. Teks kutipan press TIDAK dikutip — hanya nama atribusi + panel "quote text not verified".
- Setiap scroll ~0,7 layar mengganti foto tengah dan atribusi/kutipan press di kiri, sementara judul besar tetap di layar. Setelah slide LA TIMES, urutan kembali ke foto sampul dan teks pengantar, lalu mengulang VOGUE dan JEFFERY DEITCH — loop.
- Judul sebagian terpotong oleh gambar tengah di beberapa tampilan scroll (mis. hanya "Ridgeline 172" yang jelas di satu tampilan).
- Footer TIDAK pernah tercapai setelah dua belas kali scroll ~0,7 layar — halaman menyelesaikan satu siklus penuh enam slide press dan memulai siklus kedua tanpa footer, seksi produk, atau seksi kontak muncul. Tidak ada footer/kontak yang dibangun.
- Tidak ada produk/harga: "BUY NOW" hanya tautan listing-only di dalam dialog menu yang tidak dibuka, tanpa harga.
- Reload sekali: berhasil, tetapi mengembalikan posisi scroll ke slide JEFFERY DEITCH, bukan ke atas; judul dan URL tidak berubah.

## §5 Sub-halaman
- Kelimanya halaman 404 (SEEN): halaman hitam polos yang sama dengan logo "A" putih-pink (SEEN), H1 "404: Not found" (SEEN), dan baris pendek penama path: "Path: /pricing" (dan pola yang sama untuk /about, /blog, /contact, /careers). Tanpa H2.

## §6 Media dan animasi — ringkasan
- Video: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Iframe: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Gambar: 6 HTML image di listing (foto sampul + 5 potret); tiap cek screenshot: 1 gambar ter-decode, 0 pending, 0 unavailable — gambar slide yang sedang tampil; tidak ada blank area — tidak dibangun (0 elemen img di build).
- Animasi teramati di browser: tidak ada video, autoplay, atau animasi berwaktu; saat scroll, foto tengah berubah dan kutipan/atribusi press kiri berubah bersamanya; judul besar tetap di layar. Tidak ada durasi yang diukur dari browser.

## §7 Warna dan tipografi (terukur dari terminal)
- Font: ABC Diatype (body), Founders Grotesk Mono (mono).
- H1: class `.title-huge`, font-size clamp(2rem, 20vw, 4.4rem) / desktop clamp(2.4rem, 10vw, 10rem), text-transform uppercase, font-weight 800, line-height 1.
- Warna: latar biru pucat #e4f8fd; biru judul #06aeef; abu #a0a0a0.
- Easing var: --ease-quart cubic-bezier(.165,.84,.44,1); --ease-quart-inout cubic-bezier(.76,0,.24,1); --ease-cubic cubic-bezier(.33,1,.68,1); --ease-cubic-inout cubic-bezier(.785,.135,.15,.86).
- Breakpoint: width>=768px (20×); width<=767px (1×).
- Bintang: `transform:rotateY(calc(var(--scroll-progress)*1turn*2))` — rotasi scroll-driven.

## §8 Animasi — ringkasan
Bintang rotateY scroll-driven, foto slide berubah saat scroll, atribusi press berubah saat scroll, rotateY bintang menu 3s (menu tidak pernah dibuka), fade opacity 0,5s, transform 0,6s/0,75s, transform/opacity 0,3s, warna 0,2s ease-out. Tidak ada video autoplay.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Bintang rotateY scroll-driven (transform: rotateY(calc(var(--scroll-progress)*1turn*2))) | scroll-driven | tidak tercatat | Terverifikasi |
| 2 | Foto slide berubah saat scroll (scroll-driven) | scroll-driven | tidak tercatat | Terverifikasi |
| 3 | Atribusi press berubah saat scroll (scroll-driven) | scroll-driven | tidak tercatat | Terverifikasi |
| 4 | Bintang menu rotateY (rotateY 3s var(--ease-quart-inout) infinite, saat .is-open) | 3 detik | cubic-bezier(.76,0,.24,1) infinite | Terverifikasi |
| 5 | Fade opacity (opacity .5s var(--ease-quart)) | 0,5 detik | cubic-bezier(.165,.84,.44,1) | Terverifikasi |
| 6 | Transform slide (transform .6s var(--ease-quart-inout)) | 0,6 detik | cubic-bezier(.76,0,.24,1) | Terverifikasi |
| 7 | Transform slide (transform .75s var(--ease-quart-inout)) | 0,75 detik | cubic-bezier(.76,0,.24,1) | Terverifikasi |
| 8 | Transform/opacity (transform .3s, opacity .3s) | 0,3 detik | tidak dinyatakan | Terverifikasi |
| 9 | Warna (color .2s ease-out) | 0,2 detik | ease-out | Terverifikasi |
| 10 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 16/20.

## §9 Media
- Video: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Iframe: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Gambar: 6 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build).

## §10 Responsif
Breakpoint CSS: width>=768px / width<=767px. Replica memakai 768px untuk ukuran H1.

## §11 Catatan teknis
- Terminal OK: homepage 23.282 byte; 1 file CSS (index.BM1xFwx4.css 15.694 byte, 15.692 karakter); 0 blok inline `<style>`.
- Raw: 0 `<video>`; 0 `<iframe>`; 6 `<img>`; 0 literal "USD". H1 mentah "Ridgeline 172" (span per kata) — sama dengan listing (uppercase via CSS).
- H2 mentah: "Tour", "Press", "Jasmine Benjamin" — H2 "Tour"/"Press" tidak teramati di browser; H2 press (VOGUE dst.) adalah konten slide yang dirender — build mengikuti browser.
- Keyframes mentah: rotateY saja (`@keyframes rotateY{0%{transform:rotateY(0)}80%,to{transform:rotateY(1turn)}}`).
- `prefers-reduced-motion` tidak ditemukan di CSS.

## §12 Perbedaan dan yang menunggu Moy
- H2 mentah "Tour" dan "Press" tidak teramati di browser — tidak dibangun sebagai seksi terlihat.
- Animasi rotateY 3s milik bintang di dialog menu yang tidak pernah dibuka — durasi terukur di CSS, dicatat; menunggu Moy apakah perlu diterapkan.
- Footer tidak pernah tercapai (halaman loop) — tidak ada footer/kontak yang dibangun.
- Reload mengembalikan posisi scroll ke slide JEFFERY DEITCH, bukan ke atas.
