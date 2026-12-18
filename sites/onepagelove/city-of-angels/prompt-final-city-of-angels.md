# Prompt Final — Ridgeline 172 (batch 212, #1059)

Replika website https://ridgeline172.example (Ridgeline 172 — landing buku). Semua copy ditulis dari laporan inspeksi visual batch 212 bagian #1059; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage slideshow: header, H1 "Ridgeline 172", panel foto sampul, subjudul, intro, 6 slide press, panel catatan.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 hitam polos yang sama: logo "A" putih-pink, H1 "404: Not found", "Path: /<path>".

## Struktur homepage
- Header: teks biasa "JASMINE BENJAMIN" (BUKAN heading) di kiri atas; ikon menu hamburger di kanan atas.
- H1 "Ridgeline 172" — SEEN, biru raksasa, uppercase.
- Panel foto sampul berlabel: dua orang di pantai di antara pohon palem, pasir, dan langit.
- H2 "A Book About L.A Style" — SEEN sebagai "A BOOK ABOUT L.A. STYLE".
- Intro diringkas: buku baru Jasmine Benjamin menjelajahi gaya Los Angeles lewat orang-orang yang membentuk jalanannya — seniman, desainer, streetwear, dan figur budaya surf.
- Slide press — H2 SEEN saat scroll, masing-masing dengan panel potret berlabel: VOGUE, JEFFERY DEITCH, CHIOMA NNADI, COMPLEX MAGAZINE, GQ, LA TIMES. Teks kutipan press TIDAK dikutip — hanya nama atribusi + panel "quote text not verified".
- Panel catatan: urutan slide berulang (loop) setelah LA TIMES; tidak ada produk, harga, footer, atau kontak; dialog Menu listing-only (tidak dibangun sebagai menu terlihat); footer tidak pernah tercapai setelah 12 scroll.
- Sub-halaman 404: H1 "404: Not found" + "Path: /pricing" (dst per path).

## Gaya
- Latar biru pucat #e4f8fd; judul biru #06aeef; teks #0a0a0b.
- Font: "ABC Diatype", Helvetica, Arial, sans-serif; "Founders Grotesk Mono" (mono).

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b212-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://ridgeline172.example — dicek terminal 29 Nov 2026, homepage 23.282 byte, CSS 1 file (index.BM1xFwx4.css 15.694 byte, 15.692 karakter); 0 blok inline `<style>`.
- Font: ABC Diatype, Founders Grotesk Mono.
- Warna token: latar #e4f8fd; biru #06aeef; abu #a0a0a0.
- Durasi & easing: rotateY 3s var(--ease-quart-inout) infinite (bintang menu, saat .is-open); bintang homepage `transform:rotateY(calc(var(--scroll-progress)*1turn*2))` (scroll-driven); opacity .5s var(--ease-quart); transform .6s / .75s var(--ease-quart-inout); transform .3s, opacity .3s; color .2s ease-out; --ease-quart cubic-bezier(.165,.84,.44,1); --ease-quart-inout cubic-bezier(.76,0,.24,1); --ease-cubic cubic-bezier(.33,1,.68,1); --ease-cubic-inout cubic-bezier(.785,.135,.15,.86).
- Keyframes: rotateY saja.
- Layout & mobile: breakpoint width>=768px / width<=767px; H1 `.title-huge` clamp(2rem,20vw,4.4rem) / desktop clamp(2.4rem,10vw,10rem), uppercase, font-weight 800.
- Yang BELUM TERAMATI: tidak ada — semua nilai di atas terukur (durasi animasi slide adalah scroll-driven, tanpa milidetik).
- Raw: 0 `<video>`; 0 `<iframe>`; 6 `<img>`; 0 literal "USD". H1 mentah "Ridgeline 172" (span per kata) — sama dengan listing.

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
