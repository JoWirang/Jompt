# PROMPT FINAL — REPLIKA Kestrel Studio Nine

Bangun ulang website Kestrel Studio Nine (https://kestrelstudionine.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan perbaiki typo asli. Jangan ubah angka/harga/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Jangan ubah model interaksi. Foto/gambar berhak cipta diganti placeholder yang paling mirip dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag <video> — video asli diganti panel berlabel animasi, bukan tag video). Jangan tulis kode mata uang tiga huruf "USD" di build (tulis deskriptif bila perlu).

# SPESIFIKASI REPLIKA — Kestrel Studio Nine

- URL: https://kestrelstudionine.example
- Jenis situs: portfolio studio fotografi/komunikasi (DEKTT STUDIO, berbahasa Italia)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Kestrel Studio Nine (DEKTT STUDIO)
- URL: https://kestrelstudionine.example
- Jenis situs: portfolio studio fotografi/komunikasi — situs berbahasa Italia
- Tanggal observasi: 26 Nov 2026
- Judul halaman: "-" (kosong)

## §2. PETA SITUS

Situs BANYAK HALAMAN: homepage + /servizi/ + /contatto/ live; halaman 404 berbahasa Italia untuk semua sub-path standar.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| Servizi | /servizi/ | Nav "Servizi" |
| Contatto | /contatto/ | Nav "Contatto" |
| Pricing | /pricing | Diketik langsung — 404: judul "Pagina non trovata -", H1 "Questa pagina non sembra esistere.", H3 "Sembra che il link che stai cercando di raggiungere non funzioni. Puoi provare a ricercare?", kotak pencarian "Cerca...", tombol "Invia ricerca", "Cerca"; URL tetap https://kestrelstudionine.example padanan live terdekat: /servizi/ (layanan, tanpa harga) |
| About | /about | Diketik langsung — 404 yang sama; padanan live terdekat: homepage / /servizi/ |
| Blog | /blog | Diketik langsung — 404 yang sama; padanan live terdekat: homepage / /servizi/ |
| Contact | /contact | Diketik langsung — 404 yang sama; padanan live: /contatto/ |
| Careers | /careers | Diketik langsung — 404 yang sama; padanan live terdekat: homepage / /servizi/ |

Catatan peta situs:

- Tidak ada halaman about, blog, atau careers yang ditemukan di nav.
- Tidak ada sign-in di situs dan tidak ada yang dicoba.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar halaman |
| Hitam | #111111 | Teks utama |
| Biru | #2563EB | Hover nav "Servizi"; tombol back-to-top "Torna in alto" |
| Abu-abu pucat | #F3F4F6 | Gambar hero pucat |

## §4. TIPOGRAFI

- Font display: sans-serif (teramati) untuk H2 "WE CANNOT NOT COMMUNICATE".
- Font isi: sans-serif (teramati), berat regular.
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Homepage: header (logo "DEKTT" / "STUDIO", nav "Contatto", "Servizi", ikon globe kanan atas, skip link "Vai al contenuto"), hero satu gambar pucat besar, tanpa section lain, tanpa footer.
- Header tidak sticky — ikut ter-scroll. Tombol back-to-top "Torna in alto" muncul setelah scroll.

## §6. URUTAN SECTION PER HALAMAN

Homepage (https://kestrelstudionine.example):

1. Header (logo "DEKTT" / "STUDIO", nav "Contatto", "Servizi", ikon globe)
2. Hero (H2 "WE CANNOT NOT COMMUNICATE", satu gambar pucat besar — pena abu-abu dengan nib emas di kanan bawah)
3. (Tidak ada section lain; tidak ada footer)

/servizi/: H1 "Servizi" + subtext + 6 layanan H4.
/contatto/: H1 "Contatto" + form + ikon "Instagram", "Telegram", "Facebook".

## §7. PER SECTION

### §7.1 Header

- Berurutan: logo gambar "DEKTT" / "STUDIO", nav "Contatto", "Servizi"; skip link "Vai al contenuto"; ikon globe di kanan atas setiap halaman (tidak diklik).
- H1 kosong (hanya berisi gambar logo).

### §7.2 Hero homepage

- H2: ""WE CANNOT NOT COMMUNICATE"".
- Satu gambar pucat besar, pena abu-abu dengan nib emas di kanan bawah; tidak ada tombol hero, tidak ada subtext.
- Tidak ada section di luar hero; tidak ada footer — tidak ada link footer, copyright, atau detail kontak di homepage atau di halaman mana pun yang dibuka.

### §7.3 /servizi/

- H1: "Servizi".
- Subtext: "REALIZZIAMO SERVIZI FOTOGRAFICI PENSATI PER VALORIZZARE PERSONE, AZIENDE ED EVENTI."
- Enam layanan H4: "FOTOGRAFIA", "VIDEO", "COMUNICAZIONE", "CREAZIONE E GESTIONE CONTENUTI", "GRAFICA", "ANALISI DATI".
- Teks paragraf lengkap di luar baris pembuka singkat yang ditampilkan tidak terverifikasi.

### §7.4 /contatto/

- H1: "Contatto".
- Form (pengiriman tidak diuji): field "Nome *", "Email *", "Oggetto", "Messaggio *"; tombol "Invia".
- Di bawah form: "Instagram", "Telegram", "Facebook" (ikon).
- Destinasi link Instagram dan Telegram dibaca dari halaman (https://kestrelstudionine.example dan https://kestrelstudionine.example) tapi tidak dibuka; item "Facebook" berupa teks polos, tidak ada link di halaman.

### §7.5 Halaman 404 (/pricing, /about, /blog, /contact, /careers)

- Judul: "Pagina non trovata -".
- H1: "Questa pagina non sembra esistere."
- H3: "Sembra che il link che stai cercando di raggiungere non funzioni. Puoi provare a ricercare?"
- Kotak pencarian: "Cerca..."; tombol: "Invia ricerca", "Cerca".
- Fungsi pencarian 404 tidak diuji.

## §8. KOMPONEN & INTERAKSI

- Hover nav: "Servizi" berubah biru saat di-hover.
- Scroll halaman normal; header tidak sticky, ikut ter-scroll.
- Tombol back-to-top "Torna in alto" berwarna biru muncul di kanan bawah setelah scrolling (klik kembali ke atas).
- Contact form /contatto/: field sesuai §7.4; pengiriman tidak diuji.
- Kotak pencarian 404: "Cerca..." + tombol "Invia ricerca" / "Cerca"; fungsi tidak diuji.
- Tidak ada loader, video, cookie banner, pop-up, atau modal di situs ini.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Hover nav "Servizi" berubah biru | Hover | "Servizi" berubah biru saat di-hover | tidak tercatat | V |
| 2 | Header ikut ter-scroll (tidak sticky) | Scroll | Scroll halaman normal; header tidak sticky, ikut ter-scroll | tidak tercatat | V |
| 3 | Tombol back-to-top "Torna in alto" muncul | Scroll | Tombol biru "Torna in alto" muncul di kanan bawah setelah scrolling | tidak tercatat | V |
| 4 | Item "Facebook" tanpa link | Tampil | Item "Facebook" berupa teks polos, tidak ada link di halaman | tidak tercatat | V |
| 5 | Ikon globe kanan atas | Klik ikon | Ikon globe di kanan atas setiap halaman tidak diklik — tujuan tidak terverifikasi | tidak tercatat | B |
| 6 | Destinasi link Instagram / Telegram | Klik link | Destinasi dibaca dari halaman (https://kestrelstudionine.example dan https://kestrelstudionine.example) tapi tidak dibuka | tidak tercatat | B |
| 7 | Fungsi pencarian 404 | Ketik + klik "Cerca" | Fungsi pencarian 404 tidak diuji | tidak tercatat | B |
| 8 | Pengiriman contact form | Klik "Invia" | Pengiriman contact form tidak diuji | tidak tercatat | B |
| 9 | Teks paragraf Servizi lengkap | Tampil | Teks paragraf Servizi lengkap di luar baris pembuka singkat yang ditampilkan tidak terverifikasi | tidak tercatat | B |
| 10 | File / alt text gambar hero | Tampil | File/alt text gambar hero tidak terverifikasi | tidak tercatat | B |
| 11 | Loader / preloader muncul | Page load | TIDAK ADA loader atau preloader; load awal dan kedua reload langsung ke header/hero | tidak tercatat | X |
| 12 | Video diputar | Otomatis / klik | TIDAK ADA video di halaman mana pun yang dibuka ("VIDEO" hanya muncul sebagai heading layanan di /servizi/) | tidak tercatat | X |
| 13 | Cookie banner / pop-up / modal muncul | Page load | TIDAK ADA cookie banner, pop-up, atau modal di halaman mana pun yang dibuka | tidak tercatat | X |
| 14 | Carousel bergerak | Otomatis / klik | TIDAK ADA carousel di situs ini | tidak tercatat | X |
| 15 | Marquee bergerak | Otomatis saat halaman terlihat | TIDAK ADA marquee di situs ini | tidak tercatat | X |
| 16 | Counter berdetak | Scroll masuk viewport | TIDAK ADA counter di situs ini | tidak tercatat | X |
| 17 | Efek typing / fade | Page load | TIDAK ADA efek typing atau fade yang teramati | tidak tercatat | X |

Documented: 4 movement(s). Not observed: 13 movement(s).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kestrelstudionine.example — dicek terminal 27 Nov 2026, homepage 158.323 byte, CSS 0 file eksternal, total 106.271 karakter (11 blok <style> inline, tema WordPress Astra).
- Font: "Helvetica", sans-serif (system stack: -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Oxygen-Sans, Ubuntu, Cantarell, Helvetica Neue, sans-serif). Tidak ada file woff2 di HTML mentah.
- Warna token: biru link/hover #005EE9 / #0067FF; teks #000000 / #222222 / #32373c; latar #E7F6FF.
- Prompt box / elemen utama: tidak ada form/prompt box di homepage. Satu-satunya `transition` di CSS inline: `all 0.2s` (dan `all 0.2s linear`) — hanya pada dropdown pencarian, logo situs, dan tombol/tooltip kartu; BUKAN pada hover nav.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Dropdown pencarian / logo / tombol kartu | 200ms | linear / default (all) | CSS inline |
  | Animasi dotPulse | 0.65s, infinite | cubic-bezier(0.21, 0.53, 0.56, 0.8) | CSS inline (shorthand saja — definisi @keyframes tidak ada di HTML/CSS mentah) |
  | Keyframes | tidak ada definisi @keyframes di HTML/CSS mentah | — | — |
- Layout & mobile: H1 kosong (`<h1 class="entry-title">` tanpa teks — konsisten dengan observasi); breakpoint Astra: HP ≤544px, tablet ≤921px, desktop ≥922px / ≥1200px; radius tersering 4px (3×); tidak ada prefers-reduced-motion.
- Yang BELUM TERAMATI: hover nav "Servizi" berubah biru tidak punya transition di CSS (perubahan warna instan, bukan animasi); tombol back-to-top "Torna in alto" tidak punya transition di code; semua sel Durasi/Easing §8A tetap "tidak tercatat". Tidak ada elemen <video> di HTML mentah (0), konsisten dengan observasi browser.

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## §9. ALUR

- Layanan: nav "Servizi" → /servizi/ (6 layanan H4).
- Kontak: nav "Contatto" → /contatto/ → isi "Nome *", "Email *", "Oggetto", "Messaggio *" → "Invia" (pengiriman tidak diuji).
- Pencarian 404: ketik di "Cerca..." → "Invia ricerca" / "Cerca" (fungsi tidak diuji).
- Tidak ada form lain, pencarian, akun, atau checkout di situs ini.

## §10. RESPONSIF

- Observasi hanya desktop. Layout tablet/mobile tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada tombol hero, tidak ada subtext hero.
- Tidak ada section di luar hero di homepage; tidak ada footer.
- Tidak ada harga, plan, mata uang, atau angka uang di mana pun.
- Tidak ada loader/preloader.
- Tidak ada video ("VIDEO" hanya heading layanan di /servizi/).
- Tidak ada cookie banner, pop-up, atau modal.
- Tidak ada halaman about/blog/careers live; tidak ada sign-in.

## §12. YANG BELUM PASTI

- Ikon globe di kanan atas setiap halaman; destinasi link Instagram dan Telegram dibaca dari halaman tapi tidak dibuka; item Facebook (teks polos, tidak ada link di halaman); fungsi pencarian 404; pengiriman contact form; teks paragraf Servizi lengkap di luar baris pembuka singkat yang ditampilkan; file/alt text gambar hero; tampilan mobile/responsive; halaman lain selain homepage, /servizi/, /contatto/, /pricing, /about, /blog, /contact, dan /careers.
- Nilai hex dan berat font persis tidak terverifikasi (perkiraan visual).
- Layout tablet/mobile tidak terverifikasi.
