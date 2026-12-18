# SPESIFIKASI REPLIKA — Aurelia Lab East

- URL: https://aurelialabeast.example (tidak ada redirect yang teramati)
- JENIS SITUS: Portfolio interaction designer — homepage kartu horizontal + ke-5 sub-halaman 404
- Tanggal observasi: 28 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Aurelia Lab East
- URL: https://aurelialabeast.example
- Judul tab homepage: "Aurelia Lab East"
- Bahasa: Inggris.
- Jenis: homepage berupa deretan kartu horizontal yang digerakkan scroll vertikal + /pricing, /about, /blog, /contact, /careers semuanya 404 identik (H1 "404", teks "This page could not be found.", link "Go back home").

## §2. PETA SITUS

- / (homepage) — LOADED: Hero / "Devouring Details" / "Craft" / "History of Software Design" / "Projects" / "Field Notes" / Links card / Closing yellow panel "Make it…".
- /pricing — 404 (tab "404: This page could not be found", H1 "404", teks "This page could not be found.", link "Go back home").
- /about — 404, identik dengan /pricing.
- /blog — 404, identik dengan /pricing.
- /contact — 404, identik dengan /pricing.
- /careers — 404, identik dengan /pricing.

## §3. PALET WARNA

- Latar halaman: abu sangat terang.
- Kartu hero: putih.
- Kuning: #FFFF02 / #FFEF00 (lingkaran hero, panel penutup).
- Oranye: #FF6100 / #FF4D00 (lingkaran / setengah lingkaran "Devouring Details").
- Merah: huruf serif besar "History of Software Design" + teks handwritten "Aurelia Lab East's Field Notes".
- Biru: #3291ff / #1e90ff (tangan pixel / pointer).
- Teks: hitam (#000), abu (#666).
- Font: Georgia serif, JetBrains Mono, dan font body (file woff2: dd.woff2).

## §4. HEADER

- Tidak ada header / nav: tidak ada logo, menu, link nav, header atau footer di struktur halaman yang terekspos saat observasi.
- Satu-satunya elemen yang tetap di atas saat scroll: baris kecil tick vertikal abu tipis di tengah atas, dengan kotak kecil bergaris yang bergerak ke kanan sepanjang baris itu saat scroll. Bukan nav bar, tidak berisi link atau teks.
- Tidak ada announcement bar.

## §5. URUTAN SECTION HOMEPAGE

Homepage adalah deretan kartu horizontal besar, digerakkan oleh scroll vertikal. Urutan kartu/panel:

1. Hero — H1: "Aurelia Lab East is an Estonian interaction designer working with Vercel and Devouring Details", ditampilkan dalam beberapa baris besar: "Aurelia Lab East" / "is an Estonian" / "interaction" / "designer" / "working with Vercel" / "and Devouring Details". Tidak ada copy hero lain atau tombol hero. Lingkaran kuning besar di kanan kartu hero, dengan tanda "+" kecil di dekat tengahnya. Kartu hero putih di atas latar halaman abu pucat.
2. "Devouring Details" — label kecil "Devouring Details" di atas, huruf raksasa hitam "DD", dan lingkaran / setengah lingkaran oranye yang terungkap saat panel bergerak.
3. "Craft" — label kecil "Craft", kata raksasa "Craft".
4. "History of Software Design" — label "History of Software Design", kata yang sama dalam huruf serif merah sangat besar ("History of" / "Software" / "Design"), dengan grafik tangan/pointer pixel biru besar menunjuk ke atas.
5. "Projects" — heading (H3) "Projects", kata raksasa "Projects", dan gambar/grafik besar di kanan panel yang isinya tidak terbaca jelas di observasi.
6. "Field Notes" — label "Field Notes", dengan teks gaya handwritten merah "Aurelia Lab East's Field Notes" di tengah kartu.
7. Links card — kartu putih berisi "Twitter" (kiri atas), "2023" (kanan atas), "Email" (tengah), "2022" (kiri bawah) dan "GitHub" (kanan bawah). Struktur halaman juga mencantumkan tombol "Copy email"; secara visual kartu menampilkan "Email". Teks "Copied" juga ada di teks yang diekstrak, tapi state itu tidak terlihat secara visual.
8. Closing yellow panel — tanpa heading, kuning terang, dengan baris persis:
"Make it fast."
"Make it beautiful."
"Make it consistent."
"Make it carefully."
"Make it timeless."
"Make it soulful."
"Make it."

## §6. HARGA & STATISTIK

- Tidak ada harga di mana pun di homepage, dan tidak ada mata uang yang ditampilkan. Tidak ada section pricing, daftar harga, atau tombol beli di homepage.
- Tidak ada statistik angka.

## §7. DETAIL HOMEPAGE

- Hero: H1 persis seperti §5 butir 1; baris H1 memakai class clipReveal dengan inline style transform translateY(100px) di HTML mentah (reveal intro); varian offset memakai margin-left 64px.
- Tick strip tengah atas: baris tick vertikal abu tipis + kotak kecil yang bergerak ke kanan saat scroll; di halaman 404 strip yang sama muncul dengan kotak kecil berisi kuning di kirinya.
- Tidak ada footer terpisah, copyright, atau link footer — setelah panel kuning "Make it…" hanya ada ruang kosong abu pucat; scroll lebih jauh tidak menghasilkan gerakan atau konten baru. Links card (§5 butir 7) adalah yang paling dekat dengan konten footer/kontak.
- Tidak ada loader/spinner, cookie dialog, pop-up, atau video di homepage maupun sub-page.
- Teks yang hanya terlihat sebagian di tepi panel (termasuk kata besar sebagian berawalan "En" di tepi kanan saat transisi Field Notes ke links card) TIDAK dibangun utuh — hanya dicatat di §12.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Hero intro reveal | Load | Baris headline hero terpotong / hanya sebagian ada di capture pertama, lalu tampil penuh di capture berikutnya (load pertama dan setelah reload) | clipReveal span inline transform translateY(100px); fade .25s ease .2s forwards; index_fadeFrames .35s ease-in-out .8s forwards (terverifikasi di CSS/HTML mentah) | Terverifikasi |
| 2 | Scroll vertikal menggerakkan kartu horizontal | Scroll | Deretan kartu bergeser ke kiri saat halaman di-scroll ke bawah; panel masuk dari kanan dan keluar ke kiri, huruf raksasa dan lingkaran terpotong di tepi kartu dan viewport saat bergerak | digeser scroll (terverifikasi observasi); tanpa nilai durasi di CSS (gerakan digerakkan JS) | Terverifikasi |
| 3 | Indikator tick tengah atas | Scroll | Kotak kecil bergaris bergerak ke kanan sepanjang baris tick vertikal abu tipis saat scroll ke bawah | keyframe animate 5s linear infinite (offset-distance 100%) ada di CSS; pasangan ke indikator tick tidak terkonfirmasi; gerakan indikator digerakkan scroll | Terverifikasi |
| 4 | Lingkaran hero & panel "Devouring Details" | Scroll | Lingkaran kuning hero dan lingkaran oranye panel "Devouring Details" bergerak ke kiri bersama kartunya dan makin terpotong / terungkap di tepi panel saat scroll | bergerak bersama kartu saat scroll (terverifikasi observasi); tanpa nilai durasi di CSS | Terverifikasi |
| 5 | Loader / spinner | Load | Tidak ada spinner, teks loading, atau progress bar yang terlihat di load pertama maupun setelah reload | 0 elemen loader/spinner di HTML mentah (satu-satunya kemunculan kata "loader" adalah "scriptLoader" di data Next.js) | TIDAK ada |
| 6 | Video | Load | Tidak ada video player, autoplay, mute, atau kontrol loop yang terlihat di mana pun | 0 <video> di HTML mentah | TIDAK ada |
| 7 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog atau pop-up di homepage maupun sub-page; tidak ada teks atau tombol dialog yang bisa dikutip | tidak ada cookie dialog yang teramati di browser | TIDAK ada |
| 8 | Header / nav | Load | Tidak ada header, logo, menu, atau nav di situs ini — hanya tick strip tengah atas yang bukan nav | tidak ada header/nav di situs (terverifikasi observasi) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 0 gerakan. Tidak ada: 4 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §8. KOMPONEN & INTERAKSI

- Link ("Devouring Details", "Craft", "History of Software Design", "Projects", "Field Notes", "Twitter", "GitHub", "2023", "2022"): tidak diklik — tujuan tidak terverifikasi.
- Kontrol "Copy email" / "Email": tidak diklik — alamat email di baliknya dan apakah state "Copied" bekerja tidak terverifikasi.
- Semua link/tombol lain: tidak diklik — tujuan tidak terverifikasi.

## §9. SUBPAGE

- /pricing: 404. Tab "404: This page could not be found". H1 "404", teks "This page could not be found.", link "Go back home". Tidak ada announcement bar, header, nav, hero, harga, cookie dialog, pop-up, video atau loader — hanya teks 404 hitam di atas putih gaya Next.js dan link "Go back home". Tick strip tengah atas juga muncul, dengan kotak kecil berisi kuning di kirinya. Link "Go back home" tidak diklik.
- /about: 404, identik dengan /pricing.
- /blog: 404, identik dengan /pricing.
- /contact: 404, identik dengan /pricing.
- /careers: 404, identik dengan /pricing.

## §10. FOOTER

- Tidak ada footer terpisah, copyright, atau link footer. Links card (§5 butir 7) adalah yang paling dekat dengan konten footer/kontak.

## §11. ALUR (FLOW)

- Homepage: load → hero reveal (baris headline muncul penuh) → scroll vertikal bertahap → kartu horizontal bergeser ke kiri, tick strip bergerak ke kanan → panel kuning "Make it…" → ruang kosong abu pucat → reload → hero reveal lagi.
- Sub-page: navigasi langsung via URL; kelima URL → 404 identik.

## §12. YANG BELUM PASTI

- Tujuan link mana pun ("Devouring Details", "Craft", "History of Software Design", "Projects", "Field Notes", "Twitter", "GitHub", "2023", "2022") — tidak diklik.
- Alamat email di balik kontrol "Copy email" / "Email" dan apakah state "Copied" bekerja — tidak diklik.
- Wording lengkap teks yang hanya terlihat sebagian di tepi panel, termasuk kata besar sebagian berawalan "En" di tepi kanan saat transisi Field Notes ke links card — TIDAK dibangun.
- Isi gambar/grafik besar di kanan panel "Projects" — tidak terbaca di screenshot dan tidak ada di teks halaman yang diekstrak — TIDAK dibangun (diganti panel berlabel).
- Apakah teks merah "Aurelia Lab East's Field Notes", grafik tangan pixel biru, dan lingkaran warna besar adalah gambar, grafik, atau teks — tidak muncul di teks halaman yang diekstrak.
- Apa tick strip tengah atas itu, apa arti kotak kuning di halaman 404, dan apakah ia dimaksudkan sebagai indikator progress scroll.
- Apakah lingkaran hero dan panel beranimasi sendiri, atau hanya bergerak karena kartunya bergerak dengan scroll.
- Nama font, nilai warna persis, dan perilaku situs di ukuran viewport lain, di sentuhan, atau setelah interaksi — hanya view desktop 1919 × 998 tanpa klik yang diobservasi.
- Apakah konten pricing, about, blog, contact atau careers ada di URL lain — hanya lima URL yang diberikan yang dicek, dan kelimanya mengembalikan 404 di atas.
- H1 counts: 1/1/1/1/1/1. §8A: 4V / 0B / 4X.
