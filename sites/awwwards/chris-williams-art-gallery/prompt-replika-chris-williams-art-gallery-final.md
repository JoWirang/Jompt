# PROMPT FINAL — REPLIKA Northbound Collective

Bangun ulang website Northbound Collective (https://northboundcollective.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Lukisan diganti panel berlabel dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Northbound Collective

- URL: https://northboundcollective.example
- Jenis situs: galeri seni (galeri seni kontemporer, London)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Northbound Collective
- URL: https://northboundcollective.example
- Jenis situs: galeri seni (galeri seni kontemporer, East London; mewakili tujuh pelukis)
- Tanggal observasi: 26 Nov 2026 19:40–19:46 +03 — observasi visual live desktop oleh Agot sendiri via browser
- Judul halaman homepage: tidak tercatat di laporan observasi (judul List: "Index of works | Northbound Collective"; /about/: "About | Northbound Collective"; /contacts/: "Contacts | Northbound Collective"; 404: "Page not found | Northbound Collective")

## §2. PETA SITUS

Situs BANYAK HALAMAN: homepage (Field/List) + /list + /about/ + /contacts/; /pricing, /blog, /contact (tunggal), /careers 404.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage (Field) | / | Termuat |
| List (Index of works) | /list | Termuat ("Index of works \| Northbound Collective") |
| Pricing | /pricing/ | 404 ("Page not found \| Northbound Collective") |
| About | /about/ | Termuat ("About \| Northbound Collective") |
| Blog | /blog/ | 404 |
| Contact (tunggal) | /contact/ | 404 |
| Contacts (jamak) | /contacts/ | Termuat ("Contacts \| Northbound Collective") — nav memakai bentuk jamak "contacts" |
| Careers | /careers/ | 404 |

Catatan peta situs:

- Header: kiri "gallery area", "about", "contacts"; kanan "Northbound Collective", "Art gallery", marka abstrak hitam.
- Footer: "created by", "nikolaev.agency", "Field", "List", "sound", "all rights reserved 2026", "CSS Design Awards nominee", "Awwwards nominee".
- Status HTTP disimpulkan dari judul browser dan konten halaman; browser tidak menampilkan status HTTP numerik.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih-krem / abu-abu pucat | #F2F0EB | Latar utama |
| Hitam | #111111 | Teks utama, navigasi |
| Hijau kalem | #6A7A5A | Lukisan (perkiraan) |
| Biru kalem | #5A6A7A | Lukisan (perkiraan) |
| Cokelat | #8A6A4A | Lukisan (perkiraan) |
| Ochre | #C8A040 | Lukisan (perkiraan) |

## §4. TIPOGRAFI

- Nama seniman sangat besar untuk tampilan Field (teramati).
- Teks isi sans-serif ukuran sedang; label kecil untuk kolom indeks.
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Minimal, lebar penuh, satu kolom scrolling di tampilan Field.
- Indeks seperti tabel tiga kolom di tampilan List (number / project / artist) dengan panel seniman besar dan gambar lukisan besar di kanan.
- Latar pucat dengan grid samar di Field; badge penghargaan di tepi kiri (badge hitam bundar) dan tepi kanan (badge vertikal "W." / "Nominee").

## §6. URUTAN SECTION PER HALAMAN

Homepage (Field), dari atas ke bawah:

1. Header: "gallery area", "about", "contacts" (kiri); "Northbound Collective", "Art gallery", marka abstrak hitam (kanan)
2. "Field" lukisan yang tersebar di latar pucat dengan grid samar
3. Nama-nama seniman besar dengan biografi pendek (saat scroll)
4. Footer: "created by", "nikolaev.agency", "Field", "List", "sound", "all rights reserved 2026", "CSS Design Awards nominee", "Awwwards nominee"
5. Dialog cookie di kiri bawah ("Decline", "Accept") — tidak diklik
6. Badge hitam bundar di tepi kiri; badge vertikal "W." / "Nominee" di tepi kanan

Halaman /list ("Index of works"):

1. Indeks tiga kolom: "number", "project", "artist" — 36 karya bernomor 01–36
2. Panel seniman besar dan gambar lukisan besar di kanan

Halaman /about/:

1. Heading "Northbound Collective shows contemporary painting in East London."
2. Label "About the gallery"; fakta "Founded 2009", "Exhibitions 54", "Artists 7", "Address 14 Marlow Yard, London E2"
3. Section "History" (subheading: "Opening", "Jack Wolfstein", "Sea Pieces", "The ground floor", "Mira Lindqvist", "Exhibition texts", "Tobias Kern", "Benefit sale", "Studio residency", "Amara Osei", "River Cole", "Closure", "Ines Calder", "Sam Ferreira", "Online collection", "Today")
4. Baris penutup: "Open Wednesday to Sunday. Admission is free."
5. Tautan "View the collection"

Halaman /contacts/:

1. Tautan "contact us"
2. "14 MARLOW YARD", "LONDON E2 9AG", "BETHNAL GREEN STATION, 5 MIN"
3. "WEDNESDAY TO SATURDAY, 11:00 TO 18:00", "SUNDAY, 12:00 TO 17:00", "ADMISSION FREE"
4. "hello@northboundcollective.example", "hello@northboundcollective.example", "hello@northboundcollective.example", "+44 (0)20 7946 0318", "Northbound Collective, DIRECTOR"

Halaman 404 (sama untuk /pricing/, /blog/, /contact/, /careers/):

1. "Error 404", heading "Page not found"
2. Kalimat: halaman sudah pindah atau tidak ada lagi (ringkasan observasi)
3. Tautan "View the collection" dan "Contacts"
4. Satu karya unggulan (berbeda per halaman)

## §7. PER SECTION

- Header: kiri "gallery area", "about", "contacts"; kanan "Northbound Collective", "Art gallery", dengan marka abstrak hitam. Tidak ada hero headline konvensional.
- Field: area utama berupa "Field" lukisan yang tersebar di latar pucat dengan grid samar. Di bawah, scrolling menampilkan nama-nama seniman besar dengan biografi pendek (teks terpotong dalam tampilan halaman, jadi hanya diringkas di sini). Tujuh seniman diwakili: "Jack Wolfstein", "Mira Lindqvist", "Tobias Kern", "Amara Osei", "River Cole", "Ines Calder", "Sam Ferreira". Lukisan diganti panel berlabel (bukan foto).
- List (/list): indeks 36 karya bernomor, 01–36, di bawah kolom "number", "project", "artist". Judul yang tercatat di laporan observasi: "01", "Before the Squall", "Jack Wolfstein"; "07", "The Northern Coast", "Jack Wolfstein"; "08", "Breakers", "Jack Wolfstein"; "09", "Festival in the Square", "Mira Lindqvist"; "36", "Pinned Notice", "Sam Ferreira". Judul karya 02–06 dan 10–35 TIDAK tercatat di laporan observasi — tidak dikarang; barisnya ditampilkan bernomor tanpa judul. Catatan: dalam kutipan teks Field yang dibaca, karya 07–08 tidak tampil (daftar melompat dari 06 ke 09); dalam tampilan List keduanya muncul.
- Footer: "created by", "nikolaev.agency", "Field", "List", "sound", "all rights reserved 2026", plus "CSS Design Awards nominee" dan "Awwwards nominee". Badge hitam bundar di tepi kiri dan badge vertikal "W." / "Nominee" di tepi kanan.
- Dialog cookie di kiri bawah: "We use cookies to remember your settings and to see how visitors move through the gallery.", tombol "Decline" dan "Accept" (tidak diklik).
- /about/: heading "Northbound Collective shows contemporary painting in East London." Label "About the gallery". Fakta: "Founded", "2009"; "Exhibitions", "54"; "Artists", "7"; "Address", "14 Marlow Yard, London E2". Section "History" dengan subheading "Opening", "Jack Wolfstein", "Sea Pieces", "The ground floor", "Mira Lindqvist", "Exhibition texts", "Tobias Kern", "Benefit sale", "Studio residency", "Amara Osei", "River Cole", "Closure", "Ines Calder", "Sam Ferreira", "Online collection", "Today". Halaman merangkum galeri sebagai dibuka 2009, mewakili tujuh pelukis, dengan lima pameran solo per tahun. Baris penutup: "Open Wednesday to Sunday. Admission is free." Tautan: "View the collection". Isi tiap subheading History tidak tercatat verbatim — tidak diinvent.
- /contacts/: tautan "contact us"; "14 MARLOW YARD", "LONDON E2 9AG", "BETHNAL GREEN STATION, 5 MIN", "WEDNESDAY TO SATURDAY, 11:00 TO 18:00", "SUNDAY, 12:00 TO 17:00", "ADMISSION FREE", "hello@northboundcollective.example", "hello@northboundcollective.example", "hello@northboundcollective.example", "+44 (0)20 7946 0318", "Northbound Collective, DIRECTOR".
- Halaman 404: "Error 404", heading "Page not found", kalimat yang diringkas sebagai: halaman sudah pindah atau tidak ada lagi, tautan "View the collection" dan "Contacts", dan satu karya unggulan: di /pricing/ "Garden Roses", "Ines Calder"; di /blog/ "Jeanne", "River Cole"; di /contact/ "Table with Pewter and Glass", "Sam Ferreira"; di /careers/ "Man in a Black Coat", "Tobias Kern".
- Harga/uang: tidak ada. Tidak ada harga, simbol mata uang (£, $, €), atau angka uang yang terlihat di homepage, /about, /contacts, atau halaman 404 mana pun yang dicek. Satu-satunya kata terkait harga adalah "Admission is free." / "ADMISSION FREE". Angka yang terlihat bukan uang: "2009", "54", "7", "14 Marlow Yard", jam buka, dan tahun lahir seniman "1968, Whitby".

## §8. KOMPONEN & INTERAKSI

- Loader persentase layar penuh di setiap pemuatan halaman (nilai terlihat 0%, 2%, 8%, 15%, 28%, 30%, 34%, 35%, 44%, 66%, 76%, 81%, 100%); durasi tidak ditiming.
- Distorsi / RGB-split yang terkait scroll pada nama seniman besar di tampilan Field.
- Di tampilan List, hover di atas baris karya menampilkan gambar pratinjau mengambang di dekat kursor.
- Tidak ada video, video autoplay, carousel, atau slideshow.
- Tidak ada audio yang berbunyi selama 10 detik mendengarkan di homepage, meskipun ada kontrol "sound" dengan bar equaliser dan tombol berlabel "Turn sound off"; kontrol suara tidak diklik, jadi perilakunya tidak terverifikasi — di replika kontrol ditampilkan statis tanpa suara.
- Dialog cookie tampil di kiri bawah; tombolnya tidak diklik.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader persentase layar penuh | Page load | Loader persentase layar penuh di setiap pemuatan halaman, nilai terlihat 0%, 2%, 8%, 15%, 28%, 30%, 34%, 35%, 44%, 66%, 76%, 81%, 100% | tidak tercatat | V |
| 2 | Distorsi / RGB-split nama seniman terkait scroll (Field) | Scroll | Distorsi / RGB-split pada nama seniman besar di tampilan Field saat halaman di-scroll | tidak tercatat | V |
| 3 | Hover baris karya di List menampilkan pratinjau mengambang | Hover | Hover di atas baris karya di tampilan List menampilkan gambar pratinjau mengambang di dekat kursor | 0.25s power2.out (muncul); 0.2s power2.out (hilang) — GSAP, main.js | V |
| 4 | Klik halaman karya individu | Klik | Halaman karya tidak dibuka/diuji | 0.9s cubic-bezier(0.45,0,0.15,1), delay 0.15s (fade-in work-hero, main.js) | B |
| 5 | Klik tombol nama seniman di List | Klik | Tombol tidak diklik/diuji (hover menampilkan pratinjau tetapi tidak mengubah panel seniman di kanan) | tidak tercatat | B |
| 6 | Hover lukisan tampilan Field | Hover | Hover lukisan tidak terverifikasi (satu percobaan ditolak karena tertutup) | 0.9s cubic-bezier(.22,1,.36,1) (transform scale 1.04 — jalur no-WebGL; jalur WebGL via canvas) | B |
| 7 | Klik "View the collection", "Contacts", "contact us", "nikolaev.agency", badge penghargaan | Klik | Tautan tidak diklik/diuji | 0.32s ease (fade pergantian view, main.js) | B |
| 8 | Tombol cookie "Decline" / "Accept" | Klik | Tombol cookie tidak diklik/diuji | 0.35s cubic-bezier(.34,1.56,.64,1) (transform); 0.2s (opacity/background) | B |
| 9 | Tombol "Turn sound off" / suara | Klik | Kontrol suara tidak diklik; tidak ada audio selama 10 detik mendengarkan di homepage | 1.15s ease-in-out infinite (sound-bar, bar equaliser) | B |
| 10 | Durasi loader | Page load | Durasi loader tidak ditiming | tidak tercatat | B |
| 11 | Layout mobile/responsif | Resize | Layout mobile/responsif tidak terverifikasi | tidak tercatat | B |
| 12 | Video | Page load | TIDAK ADA video, video embedded, autoplay, video player, atau durasi video yang terlihat | tidak tercatat | X |
| 13 | Autoplay | Page load | TIDAK ADA video autoplay yang teramati | tidak tercatat | X |
| 14 | Carousel / slideshow | Page load | TIDAK ADA carousel atau slideshow yang terlihat | tidak tercatat | X |
| 15 | Pop-up | Page load | TIDAK ADA pop-up yang terlihat | tidak tercatat | X |
| 16 | Modal | Page load | TIDAK ADA modal yang terlihat | tidak tercatat | X |
| 17 | Marquee | Page load | TIDAK ADA marquee yang teramati | tidak tercatat | X |
| 18 | Counter animasi | Scroll | TIDAK ADA counter animasi yang terverifikasi | tidak tercatat | X |
| 19 | Efek typing | Page load | TIDAK ADA efek typing yang teramati | tidak tercatat | X |

Documented: 3 movement(s). Not observed: 16 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northboundcollective.example — dicek terminal 27 Nov 2026, homepage 20.267 byte, CSS 1 file, total 28.492 karakter (/assets/cookie-banner-BivkrQyR.css — file ini berisi SELURUH stylesheet situs, 189 selector termasuk .field, .list-tile, .work-hero, .cookie-banner; namanya dari build Vite, bukan hanya CSS banner). Font Google Sans Flex via Google Fonts.
- Font: "Google Sans Flex", "Helvetica Neue", Arial, sans-serif (--font-base). Tidak ada woff2 di HTML mentah.
- Warna token: --color-bg #f4f5f5, --color-fg #282828, --color-muted #aaa, --color-placeholder #d9d9d9.
- Prompt box / elemen utama: tidak ada form/prompt box. Tidak ada H1 di HTML mentah (situs client-rendered); judul about 56px / 32px / 34px di CSS.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | work-hero fade-in | 0.9s, delay 0.15s | cubic-bezier(0.45,0,0.15,1) | main-BI72TiIn.js |
  | view-switch fade (Ta) | 0.32s | ease | main-BI72TiIn.js |
  | reveal umum ha() | 0.4s | ease | main-BI72TiIn.js |
  | reveal va() | 1.35s (opacity 1.08s, transform 1.35s) | cubic-bezier(0.45,0,0.15,1) | main-BI72TiIn.js |
  | hover preview List | 0.25s muncul / 0.2s hilang | power2.out (GSAP) | main-BI72TiIn.js |
  | lightbox buka / tutup | 0.35s / 0.25s | power2.out | main-BI72TiIn.js |
  | overlay fade | 0.9s | power2.inOut | main-BI72TiIn.js |
  | field-tile hover (jalur no-WebGL) | transform 0.9s (scale 1.04) | cubic-bezier(.22,1,.36,1) | CSS |
  | cookie-banner__btn hover | transform 0.35s, opacity/background 0.2s | cubic-bezier(.34,1.56,.64,1) | CSS |
  | sound-bar (bar equaliser) | 1.15s infinite | ease-in-out | CSS |
  | cursor-dot | opacity 0.2s; transform 0.25s | cubic-bezier(.16,1,.3,1) | CSS |
  | site-header / footer | background-color/box-shadow 0.3s | — | CSS |
- Easing tersering di CSS: cubic-bezier(.22,1,.36,1) (7×), cubic-bezier(.34,1.56,.64,1) (6×).
- Layout & mobile: breakpoint width<=720px (7×); radius 50% / 999px / 10px; `prefers-reduced-motion: reduce` ada (2 aturan); --u: calc(1vh / 10.8).
- Yang BELUM TERAMATI: durasi total loader persentase (.preloader ada di CSS, persentase digerakkan JS via requestAnimationFrame — durasi tergantung pemuatan aset); durasi distorsi RGB-split saat scroll (WebGL ripple canvas, tidak ada di CSS); durasi reveal panel seniman saat klik nama seniman di List (tidak ada transition spesifik di CSS).
- Catatan: durasi animasi utama situs ini ada di logika JS (GSAP + transisi inline), bukan di file CSS — nilai di atas diambil dari main-BI72TiIn.js yang terambil dari homepage.

## §9. ALUR

- Alur tersirat: homepage → "View the collection" → /list → halaman karya individu — halaman karya tidak dibuka/diuji.
- Alur tersirat lain: "Contacts" → /contacts/ → "contact us" — tidak diklik/diuji.
- Tidak ada pencarian, toko, keranjang, atau form yang terlihat di halaman yang dicek.

## §10. RESPONSIF

- Hanya desktop yang diamati. Layout mobile/tablet BELUM TERVERIFIKASI.
- Ukuran layar persis tidak terekam.

## §11. YANG TIDAK ADA

- TIDAK ada video, video autoplay, carousel, slideshow, pop-up, modal, marquee, counter animasi, atau efek typing.
- TIDAK ada halaman /pricing, /blog, /contact (tunggal), /careers — keempatnya 404; kontak memakai /contacts/ jamak.
- TIDAK ada toko, keranjang, atau form yang terlihat.
- TIDAK ada foto orang atau interior galeri yang terlihat; citra seluruhnya lukisan.

## §12. YANG BELUM PASTI

- Kalimat biografi seniman lengkap di tampilan Field dan panel kanan di tampilan List terpotong dalam tampilan halaman — tidak diinvent.
- Teks kecil di dalam badge penghargaan tidak terbaca jelas.
- Judul karya 02–06 dan 10–35 tidak tercatat di laporan observasi — barisnya ditampilkan bernomor tanpa judul yang dikarang.
- Isi tiap subheading "History" di /about/ tidak tercatat verbatim — tidak diinvent.
- Durasi loader yang tepat tidak ditiming.
- Status HTTP numerik tidak ditampilkan browser.
- Tidak ada DevTools — keyframes/durasi/easing persis dari stylesheet tetap tidak bisa diambil; semua durasi di §8A ditulis "tidak tercatat", bukan angka karangan.
