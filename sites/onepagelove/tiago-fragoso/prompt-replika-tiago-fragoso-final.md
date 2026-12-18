# PROMPT FINAL — REPLIKA Julian Weber Co

Bangun ulang website Julian Weber Co (https://julianweberco.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan perbaiki typo asli. Jangan ubah angka/harga/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Jangan ubah model interaksi. Foto/gambar berhak cipta diganti placeholder yang paling mirip dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag <video> — video asli diganti panel berlabel animasi, bukan tag video). Jangan tulis kode mata uang tiga huruf "USD" di build (tulis deskriptif bila perlu).

# SPESIFIKASI REPLIKA — Julian Weber Co

- URL: https://julianweberco.example
- Jenis situs: portfolio copywriter (portfolio personal satu halaman untuk copywriter kreatif di Lisboa)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Julian Weber Co
- URL: https://julianweberco.example
- Jenis situs: portfolio copywriter — portfolio personal satu halaman untuk Julian Weber Co "Jimmy" Julian Weber Co, copywriter kreatif di Lisboa (copy iklan, TV, activation, digital/social, videogame, ilustrasi/komik, puisi)
- Tanggal observasi: 26 Nov 2026
- Judul halaman: "Julian Weber Co "Jimmy" Julian Weber Co — Copywriter Criativo em Lisboa"

## §2. PETA SITUS

Situs SATU HALAMAN live: hanya homepage. Semua sub-path 404. Dialog Work terbuka sebagai overlay di URL yang sama (tanpa navigasi).

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| Pricing | /pricing | Diketik langsung — 404, tidak redirect; judul "404 — Julian Weber Co", teks "Error 404", H1 "This page doesn't exist", tombol/link "Back to the beginning", plus figur kartun kecil bertopi |
| About | /about | Diketik langsung — 404 yang sama |
| Blog | /blog | Diketik langsung — 404 yang sama |
| Contact | /contact | Diketik langsung — 404 yang sama; tidak ada contact form |
| Careers | /careers | Diketik langsung — 404 yang sama |

Catatan peta situs:

- Tidak ada sign-in di situs dan tidak ada yang dicoba.
- "About" dan "Contact" adalah section di halaman, bukan halaman terpisah.
- Dialog Work ("Open: PRINT + OOH" dst.) adalah overlay dialog di URL yang sama.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar loader, latar halaman |
| Hitam | #111111 | Teks utama, monogram "TF" loader |
| Kuning | #FACC15 | Aksen (teramati pada elemen hand-drawn) |

## §4. TIPOGRAFI

- Font display: sans-serif tebal (teramati) untuk "Julian Weber Co" di hero.
- Font isi: sans-serif (teramati), berat regular; teks Portugis dan Inggris bercampur.
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Homepage satu halaman panjang.
- Header/nav: "About", "Work", "Links" (juga sebagai link gambar).
- Hero adalah frame video dengan overlay teks.
- Tidak ada footer konvensional, baris copyright, atau blok kontak footer; halaman berakhir di "Links" / "View this site on Awwwards", dengan tombol self-portrait.

## §6. URUTAN SECTION PER HALAMAN

Homepage (https://julianweberco.example):

1. Header/nav ("About", "Work", "Links")
2. Hero video ("Julian Weber Co", "AKA JIMMY", "[THINKER] [WRITER] [CREATOR]")
3. "About — Hey."
4. "Sobre — em português"
5. "Work"
6. "Trabalho — em português"
7. "Contact"
8. "Links" (+ tombol self-portrait)

## §7. PER SECTION

### §7.1 Loader

- Loader putih full-screen dengan monogram "TF" hitam hand-drawn, ditampilkan saat load pertama dan di kedua reload, lalu hilang ke homepage.
- Durasi persis tidak tercatat (sudah hilang di pengecekan 5–6 detik setelah tiap reload).

### §7.2 Header/nav

- Berurutan: "About", "Work", "Links" (juga sebagai link gambar).

### §7.3 Hero video

- H1: "Julian Weber Co "Jimmy" Julian Weber Co — Copywriter Criativo / Creative Copywriter".
- Frame video: "Julian Weber Co", "AKA JIMMY", "[THINKER] [WRITER] [CREATOR]".
- Kontrol hero: "Watch fullscreen", "UNMUTE" (perilaku tidak diuji).
- Subtext: "Julian Weber Co, conhecido por Jimmy, é copywriter criativo e criativo publicitário em Lisboa." / "Creative copywriter, award-winning game developer, comic-book lover, occasional poet and full-time nerd".
- Video hero: satu `<video>` — muted autoplay (berjalan dari 0:00 sampai sekitar 27,3 detik tanpa klik), scrubber menampilkan total "0:56". Tidak ada video embedded lain yang terlihat.

### §7.4 About — Hey.

- "About — Hey." — "My name is Julian Weber Co, but lots of people call me "Jimmy"." — "After finishing my master's degree in clinical psychology, I decided I wanted to write for a living."

### §7.5 Sobre — em português

- Section berbahasa Portugis (isi tidak dikutip verbatim saat observasi — dicatat sebagai section berbahasa Portugis).

### §7.6 Work

- "Work" — "Print + OOH", "TV Ads", "Activation", "Digital + Social — campaigns for Betclic, Tanqueray, Montepio, Ascenza, Sumol and others", "Videogames", "Playground", "Code Lab — Desfolhada".
- Tombol: "Open: PRINT + OOH", "Open: TV ADS", "Open: DIGITAL + SOCIAL", "Open: ACTIVATION", "Open: VIDEOGAMES", "Open: PLAYGROUND", "Open: CODE LAB".
- Hanya "Open: PRINT + OOH" yang dibuka (lihat §7.8); dialog lain tidak dibuka.

### §7.7 Trabalho — em português

- Section berbahasa Portugis (isi tidak dikutip verbatim saat observasi — dicatat sebagai section berbahasa Portugis).

### §7.8 Dialog "PRINT + OOH"

- Dibuka via "Open: PRINT + OOH" (URL yang sama, overlay dialog, tanpa navigasi). Heading: "PRINT + OOH".
- Item yang terlihat: "Agros", "Fula", "Sagres 0.0", "Sumol", "Oliveira da Serra", "Sagres – 'Uma cerveja como deve ser'", "Sagres 0.0 – 'A 0.0% da Sagres'", "Sagres 0.0 – '0.0% álcool. 100% sabor.'", "Ribeiro – 'Pai, mãe, filho e copo meio cheio.'", "Ribeiro – 'O sabor da tradição.'", "Fula – 'Só para os grandes.'", "Paleo Kitchen", "Lopes & Filhos", "Pingo Doce", "Continente".
- Tombol dialog: "Close".
- Gambar dialog Work ter-load masuk setelah dialog dibuka.

### §7.9 Contact

- "Contact" — "Email:", "hello@julianweberco.example", "LinkedIn:", "linkedin.com/in/tiagofragoso", "Behance:", "behance.net/godhatesjimmy".
- Tidak ada contact form; kontak hanya via link email.

### §7.10 Links

- "Links" — "Email", "Socials", "More stuff", "Drawn by hand", "Coded with claude.ai", "View this site on Awwwards" (tujuan tidak dibuka).
- Tombol self-portrait: "Julian Weber Co 'Jimmy' Julian Weber Co self-portrait doodle. Click him and he says something." (tidak diklik).

### §7.11 Halaman 404 (/pricing, /about, /blog, /contact, /careers)

- Judul: "404 — Julian Weber Co". Teks: "Error 404", H1 "This page doesn't exist", tombol/link "Back to the beginning", plus figur kartun kecil bertopi.
- /contact: tidak ada contact form; satu-satunya rute kontak adalah section "Contact" di homepage.

## §8. KOMPONEN & INTERAKSI

- Video hero: muted autoplay, scrubber 0:56, kontrol "Watch fullscreen" dan "UNMUTE" (perilaku tidak diuji).
- Dialog Work: overlay dialog dengan tombol "Close" (haspopup=dialog untuk "Open: CODE LAB").
- Tombol self-portrait: "Click him and he says something." (tidak diklik).
- Gambar di homepage bagian bawah lambat loading (terlihat kosong/pending di satu tampilan scroll).

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Video hero diputar muted autoplay | Page load (otomatis) | Video hero berjalan dari 0:00 sampai sekitar 27,3 detik tanpa klik; scrubber menampilkan total "0:56" | tidak tercatat | V |
| 2 | Loader muncul / hilang | Page load | Loader putih full-screen dengan monogram "TF" hitam hand-drawn muncul saat load pertama dan kedua reload, lalu hilang ke homepage | 600ms ease (fade-out #splash; tampil min 1100ms, CSS/JS) | V |
| 3 | Gambar dialog Work ter-load masuk | Klik "Open: PRINT + OOH" | Gambar dialog Work ter-load masuk setelah dialog dibuka | tidak tercatat | V |
| 4 | Dialog "Open: TV ADS" terbuka | Klik "Open: TV ADS" | Tidak dibuka — isi tidak terverifikasi | 280ms ease (backdrop .modal-backdrop, CSS) | B |
| 5 | Dialog "Open: DIGITAL + SOCIAL" terbuka | Klik "Open: DIGITAL + SOCIAL" | Tidak dibuka — isi tidak terverifikasi | 280ms ease (backdrop .modal-backdrop, CSS) | B |
| 6 | Dialog "Open: ACTIVATION" terbuka | Klik "Open: ACTIVATION" | Tidak dibuka — isi tidak terverifikasi | 280ms ease (backdrop .modal-backdrop, CSS) | B |
| 7 | Dialog "Open: VIDEOGAMES" terbuka | Klik "Open: VIDEOGAMES" | Tidak dibuka — isi tidak terverifikasi | 280ms ease (backdrop .modal-backdrop, CSS) | B |
| 8 | Dialog "Open: PLAYGROUND" terbuka | Klik "Open: PLAYGROUND" | Tidak dibuka — isi tidak terverifikasi | 280ms ease (backdrop .modal-backdrop, CSS) | B |
| 9 | Dialog "Open: CODE LAB" terbuka | Klik "Open: CODE LAB" | Tidak dibuka — isi tidak terverifikasi | 280ms ease (backdrop .modal-backdrop, CSS) | B |
| 10 | Link "Email" / "Socials" / "More stuff" / "View this site on Awwwards" | Klik link | Tujuan tidak dibuka — tidak terverifikasi | tidak tercatat | B |
| 11 | Tombol self-portrait | Klik tombol | "Click him and he says something." — tidak diklik, efek tidak terverifikasi | 500ms steps(1, end) (jimShake; jimDraw 140ms, jimInk 60ms, CSS) | B |
| 12 | "Watch fullscreen" | Klik kontrol | Perilaku tidak diuji — tidak terverifikasi | tidak tercatat | B |
| 13 | "UNMUTE" | Klik kontrol | Perilaku tidak diuji — tidak terverifikasi | 350ms ease (transition opacity .unmute-overlay, CSS) | B |
| 14 | Durasi loader yang persis | Page load | Sudah hilang di pengecekan 5–6 detik setelah tiap reload; durasi persis tidak di-timing | 600ms ease (fade-out #splash; tampil min 1100ms, CSS/JS) | B |
| 15 | Timing animasi hover / scroll / fade | Hover / scroll | Tidak ada timing animasi hover/scroll/fade yang terverifikasi | tidak tercatat | B |
| 16 | Gambar homepage bawah selalu ter-render | Scroll | Gambar lambat loading di homepage bagian bawah (terlihat kosong/pending di satu tampilan scroll); apakah selalu ter-render tidak terverifikasi | tidak tercatat | B |
| 17 | Cookie banner muncul | Page load | TIDAK ADA cookie banner | tidak tercatat | X |
| 18 | Pop-up saat load | Page load | TIDAK ADA pop-up saat load | tidak tercatat | X |
| 19 | Form tampil / dikirim | Page load / submit | TIDAK ADA form — tidak ada field form di homepage; kontak hanya via link "hello@julianweberco.example" | tidak tercatat | X |
| 20 | Carousel bergerak | Otomatis / klik | TIDAK ADA carousel di situs ini | tidak tercatat | X |
| 21 | Marquee bergerak | Otomatis saat halaman terlihat | TIDAK ADA marquee di situs ini | tidak tercatat | X |
| 22 | Counter berdetak | Scroll masuk viewport | TIDAK ADA counter di situs ini | tidak tercatat | X |
| 23 | Efek typing | Page load | TIDAK ADA efek typing di situs ini | tidak tercatat | X |

Documented: 3 movement(s). Not observed: 20 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://julianweberco.example — dicek terminal 27 Nov 2026, homepage 231.042 byte, CSS 1 file eksternal 10.789 karakter (code-lab.css) + 1 blok <style> inline 71.441 karakter, total 82.230 karakter.
- Font: Anton, Permanent Marker, Special Elite, TF Nib Fine/Text (woff2 TFNibText-Regular.woff2).
- Warna token: tidak ada token warna kustom sebagai variabel di CSS yang diambil (warna eksplisit: teks lab #251e19, backdrop rgba(30,24,16,.38), latar splash #f7f6f1).
- Prompt box / elemen utama: splash #splash transition opacity 0.6s ease; modal-backdrop opacity 0.28s ease; unmute-overlay opacity 0.35s ease; modal-close/lightbox-close img opacity 0.14s ease; lab-label opacity .18s; lab-signal opacity 90ms ease-out.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | splash fade-out | 0.6s | ease | CSS (#splash) |
  | splash tampil min / hapus | 1100ms / +700ms | — | JS inline |
  | modal-backdrop (dialog buka/tutup) | 0.28s | ease | CSS |
  | unmute-overlay | 0.35s | ease | CSS |
  | jimShake (self-portrait) | 0.5s | steps(1, end) | CSS |
  | jimDraw / jimInk | 0.14s / 0.06s | steps(5/2, end) | CSS |
  | jimIdleShake | 0.5s | steps(1, end) | CSS |
  | navIdleShake | 0.72s | steps(1, end), infinite | CSS |
  | lab-flower-entrance | 240ms | steps(1, end) | CSS |
  | lab-backdrop-glitch / lab-close-glitch | 5.6s / 4.8s | steps(1, end), infinite | CSS |
  | sparkOdd / sparkEven | 1.6s | steps(1, end), infinite | CSS |
  | vgPlay | 1.6s | steps(20), infinite | CSS |
  | boil filter (monogram splash) | 0.4s | discrete, infinite | SVG <animate> |
  | bloomPop | 0.26s | linear, both | CSS |
- Layout & mobile: H1 tanpa class, ukuran font tidak ada di CSS yang diambil (tidak tercatat); breakpoint max-width 600/660/700/768/880/920px; prefers-reduced-motion ada (13 aturan); tidak ada border-radius di CSS yang diambil.
- Yang BELUM TERAMATI: durasi video hero (file jimmy-reel.mp4; total 0:56 menurut scrubber observasi — durasi file tidak ada di code); durasi gambar dialog Work ter-load masuk (tidak ada transition gambar modal di CSS); durasi "Watch fullscreen" (kontrol native video); durasi hover/scroll/fade (transition opacity umum 0.14–0.6s ada di CSS tapi tidak terpetakan ke satu gerakan §8A).
- Catatan: string "cloudflare" di HTML mentah hanya komentar soal bucket Cloudflare R2 untuk media portfolio, bukan halaman blokir.

## §9. ALUR

- Tidak ada form, keranjang, atau checkout di situs ini.
- Alur Work: klik "Open: …" → dialog overlay terbuka → "Close" menutup dialog.

## §10. RESPONSIF

- Observasi hanya desktop. Layout tablet/mobile tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada harga, plan, mata uang, atau angka uang di mana pun.
- Tidak ada cookie banner, pop-up saat load, atau form.
- Tidak ada footer konvensional, baris copyright, atau blok kontak footer.
- Tidak ada halaman pricing/about/blog/contact/careers live.
- Tidak ada carousel, marquee, counter, atau efek typing.

## §12. YANG BELUM PASTI

- "Open: TV ADS", "Open: DIGITAL + SOCIAL", "Open: ACTIVATION", "Open: VIDEOGAMES", "Open: PLAYGROUND", "Open: CODE LAB"; link "Email", "Socials", "More stuff", "View this site on Awwwards" dan tujuannya; tombol self-portrait ("Click him and he says something"); perilaku "Watch fullscreen" / "UNMUTE"; durasi loader yang persis; timing animasi hover/scroll/fade apa pun; layout mobile; dan apakah gambar yang lambat loading di homepage bagian bawah (terlihat kosong/pending di satu tampilan scroll) selalu ter-render — tidak diklik/dibuka/diuji.
- Isi section "Sobre — em português" dan "Trabalho — em português" tidak dikutip verbatim saat observasi.
- Nilai hex dan berat font persis tidak terverifikasi (perkiraan visual).
- Layout tablet/mobile tidak terverifikasi.
