Bangun ulang website Tidewater Goods East agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Tidewater Goods East

- URL: https://tidewatergoodseast.example (homepage redirect ke https://tidewatergoodseast.example — Per Appelgren)
- Jenis situs: Portofolio fotografer & director fashion & musik, Paris/London
- Tanggal observasi: 27 Nov 2026 (06:21–06:34 +03), viewport desktop 1919×998; homepage dibuka, di-reload sekali, di-scroll section demi section; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Tidewater Goods East (situs live: Per Appelgren)
- URL: https://tidewatergoodseast.example — homepage redirect ke https://tidewatergoodseast.example
- Jenis situs: Portofolio fotografer & director fashion & musik
- Bahasa: Inggris
- Tanggal observasi: 27 Nov 2026 (06:21–06:34 +03), viewport desktop 1919×998

## §2. PETA SITUS

Homepage + /about adalah satu-satunya halaman nyata; /pricing, /blog, /contact, /careers mengembalikan 404 kustom yang sama.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Redirect ke https://tidewatergoodseast.example termuat |
| Pricing | /pricing | 404 kustom (tetap di tidewatergoodseast.example) |
| About | /about | Redirect trailing-slash ke /about/, termuat |
| Blog | /blog | 404 kustom (tetap di tidewatergoodseast.example) |
| Contact | /contact | 404 kustom (tetap di tidewatergoodseast.example) |
| Careers | /careers | 404 kustom (tetap di tidewatergoodseast.example) |

- TIDAK ADA dialog cookie di homepage maupun subpage mana pun.
- TIDAK ADA loader teks/logo/indikator progress; dua screenshot homepage pertama seluruhnya hitam sebelum satu reload, setelah itu gambar muncul — durasi TIDAK dapat ditiming/diestimasi.
- TIDAK ADA harga di mana pun; TIDAK ADA form di homepage; TIDAK ADA footer/address/contact details/copyright line dalam konten yang terlihat di homepage.
- Rute kontak sebenarnya situs adalah form footer homepage + email di atas; TIDAK ADA halaman /contact yang berdiri sendiri.

## §3. PALET WARNA

- Putih (#FFFFFF) untuk latar homepage
- Hitam (#000000) untuk teks dan footer
- Abu-abu pucat (#F2F2F2 perkiraan) untuk latar 404
- Label proyek: teal gelap, hitam, putih, pucat, cyan, biru pucat

## §4. TIPOGRAFI

- Heading: sans-serif hitam besar ("Per Appelgren" di hero)
- Nav: sans-serif kapital kecil ("ARCHIVE", "CONTACT", "Tidewater Goods East", "WORKS,", "ABOUT", "IG")
- Body: sans-serif kapital besar untuk teks intro

## §5. LAYOUT UMUM

- Layout dua kolom: kolom KIRI fixed/sticky sepanjang scrolling — potret besar model pirang pucat + teks intro di bawahnya; HANYA kolom kanan yang bergerak saat scrolling.
- Header fixed/sticky: "Tidewater Goods East" kiri atas, tombol besar "WORKS," dekat tengah-kiri, "ABOUT" tengah-kanan, "IG" paling kanan; semua sans-serif kapital hitam di atas putih; "WORKS," jauh lebih besar dari item lain; fungsinya TIDAK dapat diverifikasi (klik dilarang).
- Setelah "MUD", scrolling lebih lanjut membawa "SERENA" dan "SUSAN FANG" kembali ke tampilan — galeri LOOPING/mengulang, bukan berakhir.

## §6. URUTAN SECTION PER HALAMAN

- Homepage (index.html): Header fixed ("Tidewater Goods East" / "WORKS," / "ABOUT" / "IG") → hero kolase foto tersebar tumpang tindih + headline besar "Per Appelgren" di tengah → intro (potret B&W Per duduk di studio + 2 paragraf) → showcase proyek kolom kanan (11 proyek berurutan) → tampilan full-screen proyek "CASABLANCA PRE-FALL '26 CAMPAIGN" → footer/kontak hitam.
- About (about.html): Bio lengkap → heading "CONTACT" + tautan → heading "CLIENTS" 13 nama — TIDAK ADA form/harga; layout kolom visual halaman ini TIDAK dapat diverifikasi dari screenshot yang disampaikan.
- 404 (404.html): "ERROR NOPE, THIS ISN'T IT. 404" + gambar alt "404" — TIDAK ADA form/harga; konten visual gambar 404 TIDAK dapat diverifikasi (tidak ada screenshot yang disampaikan).

## §7. KONTEN TEKS (ringkasan per section — salin verbatim string pendek di bawah)

- Header: "ARCHIVE" kiri atas dan "CONTACT" kanan atas (kecil, kapital hitam); setelah scrolling melewati hero, "Per Appelgren" muncul di tengah bar atas; bar terlihat di section utama, tidak ada di screenshot footer/bottom terakhir, muncul kembali saat scrolling ke atas — apakah fixed permanen TIDAK dapat diverifikasi.
- Hero: latar putih dengan kolase foto tumpang tindih tersebar + headline besar sans-serif hitam "Per Appelgren" di tengah; foto hero tengah: wanita ber-headscarf + kacamata hitam, crop top raglan putih/hitam "CASABLANCA" + celana gelap, tangan di pinggul, langit sunset oranye-pink; foto lain yang terlihat: motorcyclist B&W, wanita bertopi "PRADA", close-up beauty berambut platinum, dua figur di pintu, figur bersetelan di lanskap, wanita pirang bertopi pink; TIDAK ADA subheadline atau tombol CTA di hero; heading tersembunyi/SEO "Per Appelgren, fashion and beauty photographer based in Paris and Berlin".
- Intro: potret B&W Per duduk di studio (kacamata, kaos hitam, tato, tripod di kiri) di atas 2 paragraf yang diringkas (fotografer Jerman-Swedia berbasis antara Paris dan Berlin, 10+ tahun; karya "blurs between the lines of fashion and beauty, defined by a bold use of colour, angles and expressions… Celebrating diversity and giving talent the freedom to express themselves without boundaries.").
- Showcase proyek (kolom kanan, berurutan): 1. "SERENA" — close-up ekstrem wajah berbintik dengan fringe gelap, garmen pink ruffled; label teal gelap. 2. "SUSAN FANG" — model headpiece/veil kristal + kemeja putih high-neck ruffled, latar abu-abu pucat; label hitam bawah. 3. "THOM BROWNE S24" — model Black rambut pendek keriting dalam setelan oversized krem/putih + dasi burgundy di atas putih; label putih tengah. 4. "PIERROT" — pria muda rambut keriting gelap + facial piercing di atas pink; label putih. 5. "MABEL" — wanita berambut merah berbaring di sofa velvet hijau olive, atasan putih + high heels putih fluffy, tersenyum tangan ke pipi (gambar kedua di sofa emas/kuning); label pucat. 6. "LOREEN" — foto B&W grainy wanita rambut gelap panjang bergelombang dalam gaun hitam V-neck, latar luar pesisir/gurun; label pucat. 7. "AFTER HOURS" — close-up ekstrem bibir merah glossy + gigi putih; label cyan. 8. "LOOKBOOK" — wanita pirang rambut panjang bergelombang dalam blouse putih high-neck di atas abu-abu pucat, bibir merah gelap; label hitam. 9. "THOM BROWNE S25" — close-up profil samping, rambut silver/putih slicked wet-look, wajah pucat mata menunduk, latar teal gelap; label hitam. 10. "L'OFFICIEL" — wanita rambut gelap panjang basah dalam atasan crochet/lace beige + rok net hitam, lengan terangkat, di atas abu-abu; label teal gelap. 11. "MUD" — wajah/tubuh anak tertutup lumpur hitam, mata terpejam, mulut terbuka, dengan latar air pucat; label biru pucat.
- Tampilan full-screen proyek: "CASABLANCA PRE-FALL '26 CAMPAIGN" (foto Casablanca yang sama besar + judul raksasa "CASABLANCA" tumpang tindih di tepi bawah + label kecil abu-abu).
- Daftar 12 entri proyek dalam teks halaman (berurutan): CASABLANCA PRE FALL '26 CAMPAIGN; PUMA X FERRARI LAS VEGAS SEASONAL; NUMÉRO NETHERLANDS MAGIC & MYTH; PUMA X FERRARI LAS VEGAS REPLICA; AURUM; JUUN J; CASABLANCA; ZARA LARSSON; VOGUE; PRADA; ASTON MARTIN F1 X PUMA; AURUM lagi (AURUM 2× — catat apa adanya); hanya CASABLANCA yang terlihat secara visual dengan judulnya, judul lain hanya teks halaman.
- "NUMÉRO" heading/tautan + 3 paragraf biografi lebih lanjut ada dalam teks halaman tetapi TIDAK terlihat secara visual (celah putih besar antara showcase dan footer) — dicatat sebagai tidak terverifikasi secara visual.
- Footer/kontak (latar hitam): dua kolom atas — "Studio / META STUDIO BERLIN / KÖPENICKER STR. 187/188 10997 BERLIN" dan "Office / PER APPELGREN PHOTOGRAPHY / RATHENAUPLATZ 17 50674 KÖLN / +49 151 2699 5494 / hello@tidewatergoodseast.example"; di bawah "Represented in Europe / SCHIERKE.HOTTAS ARTIST MANAGEMENT ↗ / hello@tidewatergoodseast.example / +49 89 189 55 25 21" dan "PR / MY PR AGENT - LUISE NEUBERT / hello@tidewatergoodseast.example"; tombol pill gelap "INSTAGRAM" dan "YOUTUBE"; form kontak "SEND A MESSAGE" (Name, Email berdampingan, Message lebar penuh, tombol "SEND >" kanan — TIDAK diisi/dikirim); bar bawah kapital kecil abu-abu "COPYRIGHT PER APPELGREN" (kiri), "IMPRINT / LEGAL NOTICE" (tengah), "DESIGN & DEVELOPMENT BY SHAKURO" (kanan, SHAKURO bergaris bawah); TIDAK ADA kolom footer lain.
- About — bio lengkap dari tampilan teks: "Tidewater Goods East IS A PHOTOGRAPHER AND DIRECTOR BASED BETWEEN PARIS AND LONDON. WORKING ACROSS FILM AND DIGITAL, HER PRACTICE CENTERS ON FASHION AND MUSIC. HER IMAGES BALANCE STILLNESS AND INTIMACY, WITH A FOCUS ON CHARACTER, LIGHT, AND EMOTION. SHE HAS WORKED WITH ARTISTS, DESIGNERS, AND BRANDS INTERNATIONALLY, CRAFTING IMAGERY THAT IS BOTH DISTINCTIVE AND EMOTIVE."; lalu heading "CONTACT", tautan "INSTAGRAM", "hello@tidewatergoodseast.example", "BASED IN PARIS", lalu heading "CLIENTS" dengan 13 nama: "VIVIENNE WESTWOOD", "THOM BROWNE", "PARTIBOI69", "UNIVERSAL MUSIC GROUP", "VICTORIA DE ANGELES", "MABLE" (dieja seperti ini di sini, versus proyek "MABEL"), "BANKS", "SUSAN FANG", "SHY GIRL", "JUNGLE", "LOREEN", "SAMPHA", "SOFIANE PAMART".
- 404: judul "Page not found | Per Appelgren"; "404" / "This page no longer exists / or has been moved" / tombol "GO HOME" (TIDAK diklik); desain: latar abu-abu pucat, header sama, foto dalam koridor/terowongan 3D yang menyusut ke tengah (kiri besar: pria bersetelan kotak B&W di atas biru pucat; kanan besar: close-up sepatu B&W PUMA/juun.j; gambar lebih kecil menyusut di antaranya); capture pertama beberapa tab hanya menunjukkan pill hitam kecil di tengah (404 sedang render), setelah menunggu sebentar kelimanya menunjukkan 404 penuh; TIDAK ADA form/footer/pricing/about/blog/contact/careers di halaman mana pun.

## §8. FORMULIR

- Homepage footer — "SEND A MESSAGE": Name, Email berdampingan, Message lebar penuh, tombol "SEND >" kanan — TIDAK diisi/dikirim. Replika: tampilkan form terlihat saja; tombol non-fungsional.
- TIDAK ADA form di /about maupun halaman 404.

## §9. POPUP / OVERLAY

- TIDAK ADA dialog cookie di homepage maupun subpage mana pun.
- TIDAK ADA loader teks/logo/indikator progress; dua screenshot homepage pertama seluruhnya hitam sebelum satu reload, setelah itu gambar muncul — durasi TIDAK dapat ditiming.

## §10. PERILAKU / INTERAKSI

- Satu-satunya gerakan yang benar-benar teramati adalah kolom kanan bergerak saat scrolling sementara header + kolom kiri tetap fixed.
- Animasi yang benar-benar terlihat: (1) parallax di kolase hero — foto bergeser dengan kecepatan berbeda saat scroll, headline "Per Appelgren" terbelah/bergerak saat di-scroll; (2) foto proyek Casablanca membesar saat di-scroll ke dalamnya; (3) kursor bundar putih kustom dengan panah ↗ di atas gambar proyek saat hover; (4) footer memudar/muncul setelah jeda (setelah lompat End layar putih kosong, lalu footer hitam muncul setelah menunggu).
- TIDAK ADA durasi yang diukur; hover TIDAK diuji.
- Galeri LOOPING: setelah "MUD", "SERENA" dan "SUSAN FANG" kembali ke tampilan.

## §11. RESPONSIVE / CATATAN TEKNIS

- Desktop 1919×998. Header fixed/sticky; kolom kiri fixed.
- Header bar terlihat di section utama, tidak ada di screenshot footer/bottom terakhir, muncul kembali saat scrolling ke atas — apakah fixed permanen TIDAK dapat diverifikasi.
- "NUMÉRO" + 3 paragraf biografi hanya teks halaman, TIDAK terlihat secara visual.
- 404: konten visual gambar TIDAK dapat diverifikasi (tidak ada screenshot yang disampaikan).

## §12. ANOTASI / PERBEDAAN YANG DICATAT

- Situs live adalah Per Appelgren (tidewatergoodseast.example) setelah redirect dari tidewatergoodseast.example — replika memakai nama/konten Per Appelgren di homepage dan Tidewater Goods East di /about sesuai observasi.
- TIDAK ADA section lain di homepage — TIDAK ADA footer terpisah selain footer/kontak hitam; JANGAN bangun footer tambahan.
- TIDAK ADA harga; TIDAK ADA dialog cookie; TIDAK ADA loader (state hitam lalu gambar muncul setelah reload + catatan).
- "MABLE" di daftar klien /about dieja persis (versus proyek "MABEL") + catatan.
- AURUM muncul 2× dalam daftar 12 entri proyek — catat apa adanya.
- Layout kolom visual halaman /about TIDAK dapat diverifikasi dari screenshot — catat di spec §12.
- Konten visual gambar 404 TIDAK dapat diverifikasi — replika memakai panel berlabel.
- Rute kontak sebenarnya adalah /about (email hello@tidewatergoodseast.example) dan form footer homepage.


### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---

| 1 | Kolom kanan bergerak saat scroll, kolom kiri fixed | Scroll | Kolom kanan proyek bergerak saat scroll; header + kolom kiri tetap fixed | Tidak ditiming | Terverifikasi |
| 2 | Galeri looping (SERENA/SUSAN FANG kembali setelah MUD) | Scroll | Setelah MUD, SERENA dan SUSAN FANG kembali ke tampilan — galeri mengulang | Tidak ditiming | Terverifikasi |
| 3 | Header tetap fixed/sticky saat scroll | Scroll | Header tetap di atas di setiap tampilan yang di-scroll | Tidak ada | Terverifikasi |
| 4 | State hitam lalu gambar muncul setelah reload | Load halaman | Dua screenshot pertama seluruhnya hitam; setelah satu reload gambar muncul | fade .35s; project enter .65s cubic-bezier(.16,1,.3,1) delay .2s (Vue, entry.css) | Terverifikasi |
| 5 | Efek hover (tautan/tombol/kartu) | Hover | Tidak diuji — hovering/klik dilarang saat observasi | project-fade enter .35s / leave .25s cubic-bezier(.22,1,.36,1); opacity .2–.35s | BELUM terverifikasi |
| 6 | Loader/spinner | Load halaman | Tidak ada loader teks/logo/indikator progress | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 1 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://tidewatergoodseast.example — dicek terminal 27 Nov 2026, homepage 3.221 byte (app shell Nuxt — konten di-render JS), CSS 1 file, total 31.897 karakter (`/_nuxt/entry.BkXJSryM.css`).
- Font: Archivo (Medium) + Helvetica Neue/Arial fallback; `--main-font` dan `--display-font` keduanya Archivo. File woff2: `Archivo-Medium.CbuV28Or.woff2`.
- Warna token: hitam #0a0a0a, putih #fafafa (token lain memakai var `--color-white` dkk., nilai literal tidak ada di CSS yang terambil).
- Prompt box / elemen utama: tidak ada prompt box/form; header fixed, `mix-blend-mode: difference`, warna putih.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  | Fade (Vue) | .35s | — | entry.css (`.fade-enter-active` / `.fade-leave-active`, opacity) |
  | Project enter | .65s, delay .2s | cubic-bezier(.16,1,.3,1) | entry.css (`.project-enter-active`, opacity + transform) |
  | Project leave | .45s | — | entry.css (`.project-leave-active`) |
  | Project-fade enter / leave | .35s / .25s | cubic-bezier(.22,1,.36,1) | entry.css |
  | Video-fade | .4s | ease-in-out | entry.css (opacity + transform + border-radius) |
  | Iconfade | .25s | — | entry.css (opacity + transform + filter) |
  | Transisi umum situs | .2s ease; .12s ease (vp-fast) | ease | entry.css (`--vp-transition`, `--vp-transition-fast`) |
  | Player (vp-) | flash-in .65s forwards; spin .7s linear infinite; live-pulse 1.8s ease-in-out infinite; _1b6o2se0 .5s linear infinite | — | entry.css (library video player, BUKAN animasi situs — tidak dipetakan ke §8A) |
- Layout & mobile: 1rem = 1px (`html` font-size `var(--rem)`, `--rem: 1px`); header 13px → 15px; "WORKS," `clamp(30px, 3vw, 40px)` / 28px di breakpoint kecil; body 16px; breakpoint width ≤900px (13 aturan) dan ≤420px; `prefers-reduced-motion` tidak ada (0 aturan).
- Yang BELUM TERAMATI: H1 tidak ada di HTML mentah (di-render JS); 0 `<video>` di HTML mentah; durasi gerak scroll kolom kanan (native scroll); durasi state hitam awal (tidak ada nilai di code — hanya transisi masuk gambar .35s/.65s).
- Temuan vs observasi browser: 0 `<video>` di HTML mentah — konsisten dengan observasi (tidak ada video). Homepage hanya app shell 3.221 byte; semua konten di-render JS.
