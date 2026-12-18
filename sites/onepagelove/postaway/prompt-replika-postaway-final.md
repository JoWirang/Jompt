# PROMPT FINAL — REPLIKA Northbound 57

Bangun ulang website Northbound 57 (https://northbound57.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan perbaiki typo asli. Jangan ubah angka/harga/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Jangan ubah model interaksi. Foto/gambar berhak cipta diganti placeholder yang paling mirip dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag <video> — video asli diganti panel berlabel animasi, bukan tag video). Jangan tulis kode mata uang tiga huruf "USD" di build (tulis deskriptif bila perlu).

# SPESIFIKASI REPLIKA — Northbound 57

- URL: https://northbound57.example
- Jenis situs: landing produk digital (pengirim kartu pos vintage digital gratis + klub kartu pos fisik berbayar)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Northbound 57
- URL: https://northbound57.example
- Jenis situs: landing produk digital — pengirim kartu pos vintage digital gratis plus klub kartu pos fisik berbayar (Mail Club)
- Tanggal observasi: 26 Nov 2026
- Judul halaman: "Northbound 57 | Northbound 57"

## §2. PETA SITUS

Situs BANYAK HALAMAN: homepage + /about, /club, /send, /terms live. Sub-path standar 404 (Vercel).

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| About | /about | Header "About" |
| Mail Club | /club | Header "Join the club" |
| Send a postcard | /send | Tombol "Send a Postcard" di homepage |
| Terms & Privacy | /terms | Footer "Terms & Privacy" |
| Pricing | /pricing | Diketik langsung — 404 Vercel: "404: NOT_FOUND" / "This deployment cannot be found." / tombol "Back to homepage" |
| Blog | /blog | Diketik langsung — 404 yang sama |
| Contact | /contact | Diketik langsung — 404 yang sama; TIDAK ada form; padanan live terdekat: mailto "hello@northbound57.example" |
| Careers | /careers | Diketik langsung — 404 yang sama |
| Create | /create | Diketik langsung — 404 yang sama |
| Gallery | /gallery | Diketik langsung — 404 yang sama |
| How it works | /how-it-works | Diketik langsung — 404 yang sama |
| FAQ | /faq | Diketik langsung — 404 yang sama |

Catatan peta situs:

- Tidak ada sign-in di situs dan tidak ada yang dicoba.
- Link "See how it works" (homepage), badge Product Hunt, link "My Portfolio" kreator, dan tombol "Join the club" itu sendiri tidak diklik/dibuka.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Oranye | #F97316 | H1 "Northbound 57", logo terompet pos, section oranye, hover FAQ |
| Krem / putih hangat | #FFF7ED | Latar homepage |
| Putih | #FFFFFF | Latar kartu, latar halaman 404 |
| Hitam | #111111 | Teks utama |
| Kuning | #FACC15 | Kartu pos hero "MIRAMAS" |

## §4. TIPOGRAFI

- Font display: sans-serif tebal (teramati) untuk H1 "Northbound 57" oranye besar.
- Font isi: sans-serif (teramati), berat regular.
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Homepage: header (logo kiri, "Join the club", "About", pemilih bahasa kanan), hero kolase kartu pos/perangko yang bisa di-drag, satu section oranye, footer.
- H1 "Northbound 57" oranye besar tanpa subtext — hero adalah kolase 8 gambar "Draggable postcard" dan 6 gambar "Draggable stamp".
- Footer: "Northbound 57 2026 © All Rights Reserved" · "Terms & Privacy" (/terms) · "northbound57.example - A little piece of the past, sent your way." · badge Product Hunt "FEATURED ON Product Hunt 98".

## §6. URUTAN SECTION PER HALAMAN

Homepage (https://northbound57.example):

1. Header (logo "Northbound 57 home", "Join the club", "About", pemilih bahasa "English")
2. Hero (H1 "Northbound 57", kolase kartu pos/perangko draggable, link "See how it works")
3. Section oranye (H2 "Send your loved one a travel postcard from the past", tombol "Send a Postcard")
4. Footer

/about: "Our Story" + "How It Works" + catatan tukang pos + "My Portfolio".
/club: H1 "Mail from the past." + harga + FAQ.
/send: heading "Greetings from" + form kartu pos.
/terms: teks Terms & Privacy.

## §7. PER SECTION

### §7.1 Header

- Kiri ke kanan: logo terompet pos oranye "Northbound 57 home", "Join the club" (/club), "About" (/about), pemilih bahasa "English" (opsi: "English", "Español", "中文", "ไทย", "日本語", "한국어", "Deutsch", "Français" — pergantian bahasa tidak diuji).

### §7.2 Hero homepage

- H1: "Northbound 57" (oranye besar, tanpa subtext).
- Kolase 8 gambar "Draggable postcard" dan 6 gambar "Draggable stamp" (salah satunya kartu pos kuning "MIRAMAS").
- Link hero: "See how it works" (tidak diklik).

### §7.3 Section oranye homepage

- H2: "Send your loved one a travel postcard from the past"
- "Choose a country, write a message, and we'll pick a vintage postcard from our collection. You get a link to share with someone you care about."
- Tombol: "Send a Postcard" (/send).

### §7.4 Footer homepage

- "Northbound 57 2026 © All Rights Reserved" · "Terms & Privacy" (/terms) · "northbound57.example - A little piece of the past, sent your way." · badge Product Hunt "FEATURED ON Product Hunt 98".

### §7.5 /about

- Judul: "About Northbound 57 | Vintage mail for long-distance love" — H1 "Our Story"
- "In 2025, I found myself in Bangkok, a city known for its postcard markets." / "Bangkok, the postcard capital of the world" / "Over 1000 postcards rescued"
- "How It Works": "1. Pick a country", "2. Write a message", "3. Place a stamp"
- "Every card is unique" / "You can send one for free — no strings attached." / "Ready to send one?" — "Create yours now"
- Catatan tukang pos: "Hope you're enjoying Northbound 57 so far. I've got more little projects and fun things on my website if you'd like to have a look. Cheers!" — "My Portfolio" (link tidak dibuka).

### §7.6 /club

- H1: "Mail from the past."
- Subtext: "One real vintage postcard, every month. Picked by hand in Bangkok, posted to you anywhere in the world."
- Tombol: "Join the club" (tombol itu sendiri tidak diklik; halaman /club dibuka langsung).
- Harga — Monthly: "One Card" "$12" "/mo", "Two Cards" "$20" "/mo"; Annual (toggle "Save 15%"): "One Card" "$10" "/mo" "Billed $122/year", "Two Cards" "$17" "/mo" "Billed $204/year".
- FAQ: "When will my postcard arrive?" (terbuka default) — "All postcards are sent out from Bangkok, Thailand on the first of every month."; "Do you ship worldwide?" (teruji) — "Yes. We ship anywhere in the world — if your address is valid, we can send a postcard there."; 5 pertanyaan lain tidak dibuka: "Can I cancel anytime?", "What if my postcard gets lost or damaged?", "Can I gift a membership?", "Can I choose the country of my postcard?", "Can I include a personal message?"
- /club tidak punya form (hanya link/tombol).

### §7.7 /send

- Judul: "Send a postcard | Northbound 57", heading "Greetings from".
- Form (tidak diisi atau dikirim): label "Greetings from" (select, default "Surprise me, anywhere in the world"; grup "Europe", "Asia Pacific", "Americas", "Africa"), "Postcard message" placeholder "Write whatever's on your mind.", zona drop "STAMP HERE", "TO" placeholder "Recipient's name", "SENDER NAME" placeholder "Your name", "ALMOST THERE" / "Tap or drag a stamp onto the card to send", perangko "U.S. Postage two cents stamp", tombol disabled "Create & Share", catatan "Place a stamp on the card first".
- Drag-and-drop perangko dan pembuatan kartu pos tidak diuji.

### §7.8 /terms

- "Northbound 57 lets you create and share free digital vintage-style postcards" dan "Northbound 57 Mail Club, a paid subscription that sends real vintage postcards to you by mail" — "All postcards are mailed from Bangkok, Thailand."
- "Subscription prices are shown on the club page before checkout. You may choose monthly or annual billing."
- Isi pasal lain tidak dibaca.
- Kontak: mailto "hello@northbound57.example" (ditemukan di FAQ /club dan /terms).

### §7.9 Halaman 404 (/pricing, /blog, /contact, /careers, /create, /gallery, /how-it-works, /faq)

- Halaman Vercel: judul "404: NOT_FOUND" — "404: NOT_FOUND" / "This deployment cannot be found." / tombol "Back to homepage".
- /contact: tidak ada form.

## §8. KOMPONEN & INTERAKSI

- Kartu pos/perangko hero: draggable (drag kartu pos kuning "MIRAMAS" memindahkannya sedikit).
- Accordion FAQ /club: klik membuka/menutup — "+" menjadi "−" dan jawaban muncul; FAQ pertama terbuka default.
- Toggle "Monthly"/"Annual" di /club: langsung mengubah harga ke angka tahunan.
- Hover pertanyaan FAQ /club: berubah menjadi oranye; hover tombol "Send a Postcard" di homepage tidak menunjukkan perubahan yang jelas.
- Form /send: tombol "Create & Share" disabled sampai perangko ditempatkan ("Place a stamp on the card first").
- Pemilih bahasa header: opsi 8 bahasa; pergantian bahasa tidak diuji.
- Gambar perangko menampilkan denominasi cetak (contoh "1 DOLLAR", "two cents") — ini artwork, bukan harga situs.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Drag kartu pos hero | Drag | Drag kartu pos kuning "MIRAMAS" memindahkannya sedikit; semua kartu/perangko hero berlabel "Draggable postcard"/"Draggable stamp" | tidak tercatat | V |
| 2 | Accordion FAQ /club membuka/menutup | Klik pertanyaan FAQ | "+" menjadi "−" dan jawaban muncul (teruji pada "Do you ship worldwide?") | tidak tercatat | V |
| 3 | Toggle Monthly/Annual mengubah harga | Klik toggle | Langsung mengubah harga ke angka tahunan ("Save 15%") | 200ms (switch background .2s + knob transform .2s cubic-bezier(.22,1,.36,1), CSS) | V |
| 4 | Hover pertanyaan FAQ /club | Hover | Pertanyaan berubah menjadi oranye | tidak tercatat | V |
| 5 | Link "See how it works" | Klik link | Tidak diklik saat observasi — tujuan tidak terverifikasi | 250ms transform / 200ms background-color (transition .cta, CSS) | B |
| 6 | Tombol "Join the club" | Klik tombol | Tidak diklik; halaman /club dibuka langsung | 250ms transform / 200ms background-color (transition .club-hero__cta, CSS) | B |
| 7 | Tombol "Create & Share" di /send | Klik tombol | Disabled di /send — tidak diuji | tidak tercatat | B |
| 8 | Drag-and-drop perangko di /send | Drag perangko ke "STAMP HERE" | Tidak diuji — pembuatan kartu pos tidak terverifikasi | tidak tercatat | B |
| 9 | Pergantian bahasa | Klik pemilih bahasa | Tidak diuji — tidak terverifikasi | tidak tercatat | B |
| 10 | Link badge Product Hunt | Klik badge | Tidak diklik — tujuan tidak terverifikasi | tidak tercatat | B |
| 11 | Link "My Portfolio" kreator | Klik link | Tidak dibuka — tujuan tidak terverifikasi | tidak tercatat | B |
| 12 | Jawaban FAQ /club sisanya | Klik pertanyaan FAQ | 5 pertanyaan tidak dibuka ("Can I cancel anytime?", "What if my postcard gets lost or damaged?", "Can I gift a membership?", "Can I choose the country of my postcard?", "Can I include a personal message?") | tidak tercatat | B |
| 13 | Alur checkout/pembayaran klub | Klik "Join the club" → checkout | Tidak diuji — tidak terverifikasi | tidak tercatat | B |
| 14 | Loader / preloader muncul | Page load | TIDAK ADA loader; load awal dan kedua reload langsung ke hero tanpa spinner, logo, atau layar progres | tidak tercatat | X |
| 15 | Video diputar | Otomatis / klik | TIDAK ADA `<video>` atau video embedded di /, /about, /club, /send, atau /terms | tidak tercatat | X |
| 16 | Cookie banner / pop-up / modal muncul | Page load | TIDAK ADA cookie banner, pop-up, atau modal di halaman live mana pun yang dikunjungi | tidak tercatat | X |
| 17 | Carousel bergerak | Otomatis / klik | TIDAK ADA carousel di situs ini | tidak tercatat | X |
| 18 | Marquee bergerak | Otomatis saat halaman terlihat | TIDAK ADA marquee di situs ini | tidak tercatat | X |
| 19 | Counter berdetak | Scroll masuk viewport | TIDAK ADA counter di situs ini | tidak tercatat | X |
| 20 | Efek typing / fade ber-timing | Page load | TIDAK ADA efek typing, fade, atau animasi ber-timing yang teramati | tidak tercatat | X |

Documented: 4 movement(s). Not observed: 16 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northbound57.example — dicek terminal 27 Nov 2026, homepage 11.737 byte (React SPA — HTML mentah hanya <div id="root">), CSS 1 file, total 79.758 karakter (index-Bs_UHR3W.css).
- Font: Fragment Mono, Homemade Apple, Special Elite. Tidak ada file woff2 di HTML mentah.
- Warna token: --orange #ff4800, --ink #1c1a17, --paper #ede8df / #f3eee4, --card #f7f3ea, --club-band #e4dfd3.
- Prompt box / elemen utama: tombol CTA (.cta / .club-hero__cta) transition transform .25s cubic-bezier(.22,1,.36,1), background-color .2s; switch billing .club-pricing__switch background-color .2s, knob transform .2s cubic-bezier(.22,1,.36,1); tautan nav opacity .2s.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | card-in (kartu masuk) | 0.55–0.65s | cubic-bezier(.22,1,.36,1), both | CSS |
  | postcard-in | 0.85s | cubic-bezier(.22,1,.36,1), both | CSS |
  | stamp-in | 0.7s | cubic-bezier(.22,1,.36,1), both | CSS |
  | brand-in (judul Northbound 57) | 0.9s | cubic-bezier(.22,1,.36,1), both | CSS |
  | club-rise | 0.85s | cubic-bezier(.22,1,.36,1), both | CSS |
  | stamp-invite | 2.2s | cubic-bezier(.45,.05,.55,.95), infinite | CSS |
  | home-orange-drift / compose-orange-drift | 22s | ease-in-out, infinite alternate | CSS |
  | about-cursor-blink | 0.85s | step-end, infinite | CSS |
  | about-in / about-postman-in / about-bubble-in | 0.45s / 0.55s / 0.5s | cubic-bezier(.22,1,.36,1) / (.34,1.4,.64,1) | CSS |
  | switch billing | 0.2s | cubic-bezier(.22,1,.36,1) | CSS |
  | CTA (transform / background) | 0.25s / 0.2s | cubic-bezier(.22,1,.36,1) | CSS |
  | nav toggle bars | 0.22s | cubic-bezier(.22,1,.36,1) | CSS |
- Layout & mobile: H1 .brand (judul Northbound 57) font-size clamp(3.8rem,14vw,5.5rem) desktop (60,8–88px), clamp(3.4rem,15vw,4.6rem) HP (54,4–73,6px); breakpoint width<=420/520/639/640/720/767/900/1023/1024/1200px; container max-width 1100/1200px; radius tersering 999px (pill); prefers-reduced-motion ada (7 aturan); --ease-out cubic-bezier(.23,1,.32,1), --ease-flip cubic-bezier(.4,.05,.2,1).
- Yang BELUM TERAMATI: durasi buka/tutup accordion FAQ (tidak ada transition di CSS — .club-faq__answer tanpa transition); durasi drag kartu/perangko (digerakkan pointer, tanpa durasi di CSS); durasi pergantian harga toggle (instan; hanya warna label .2s); durasi video (tidak ada <video> di HTML mentah); durasi loader (tidak ada loader).
- Catatan: hover pertanyaan FAQ langsung oranye tanpa transition (.club-faq__question:hover{color:var(--orange)}, tanpa aturan transition) — perubahan warna instan.

## §9. ALUR

- Kirim kartu pos digital (/send): pilih negara ("Greetings from") → tulis pesan ("Postcard message") → tempel perangko di "STAMP HERE" (drag atau tap) → isi "TO" dan "SENDER NAME" → tombol "Create & Share" aktif → buat & bagikan. Langkah drag-and-drop perangko dan pembuatan kartu tidak diuji saat observasi.
- Gabung klub (/club): pilih "One Card"/"Two Cards" → pilih Monthly/Annual → "Join the club" → checkout. Alur checkout tidak diuji.

## §10. RESPONSIF

- Observasi hanya desktop (1919 px). Layout tablet/mobile tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada harga di homepage (satu-satunya uang di situs ada di /club).
- Tidak ada loader/preloader.
- Tidak ada video.
- Tidak ada cookie banner, pop-up, atau modal.
- Tidak ada halaman pricing live; tidak ada sign-in.
- Tidak ada form di /club, /about, atau /terms.

## §12. YANG BELUM PASTI

- "See how it works" (homepage), tombol "Join the club" itu sendiri (halaman /club dibuka langsung), "Create & Share" (disabled di /send), drag-and-drop perangko dan pembuatan kartu pos di /send, perubahan pemilih bahasa, link badge Product Hunt, link "My Portfolio" kreator, jawaban FAQ /club sisanya, alur checkout/pembayaran klub, dan sign-in apa pun (tidak ada di halaman yang terlihat) — tidak diklik/dibuka/diuji.
- Halaman 404 dibuka via URL langsung, bukan dengan mengklik link-nya.
- Isi pasal /terms selain yang dikutip tidak dibaca.
- Nilai hex dan berat font persis tidak terverifikasi (perkiraan visual).
- Layout tablet/mobile tidak terverifikasi.
