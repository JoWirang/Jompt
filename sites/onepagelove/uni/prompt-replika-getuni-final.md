# PROMPT FINAL REPLIKA — KinetixOps Studio

- URL: https://kinetixopsstudio.example
- Jenis situs: landing aplikasi AI desktop (pra-launch)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

Bangun ulang website KinetixOps Studio (https://kinetixopsstudio.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Salin teks verbatim. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca, jangan perbaiki typo, jangan ubah angka atau harga. Jangan tambah section, halaman, tombol, form, popup, atau banner cookie yang tidak ada di spesifikasi di bawah. Jangan ubah model interaksi. Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli, JANGAN MENGARANG, dan catat di laporan perbedaan.

## §1. IDENTITAS

- Nama situs: KinetixOps Studio
- URL: https://kinetixopsstudio.example
- Jenis situs: landing aplikasi AI desktop pra-launch — "invisible OS layer" yang hidup di notch komputer
- Tanggal observasi: 26 Nov 2026
- Judul halaman: "KinetixOps Studio — The Invisible OS Layer With Full Context"

## §2. PETA SITUS

Situs BANYAK HALAMAN. Halaman utama adalah homepage (/). Halaman live lain adalah /privacy dan /terms. Lima path lain adalah template 404 Vercel.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | logo, link header |
| Privacy | /privacy | footer "PRIVACY" |
| Terms | /terms | footer "TERMS" |
| 404 (template Vercel) | /pricing, /about, /blog, /contact, /careers | tautan yang mengarah ke halaman tersebut |

Catatan peta situs:

- Header memakai anchor: "Features" (#features), "How it works" (#how-it-works), "FAQ" (#faq), "Join the waitlist" (#waitlist). Target anchor tidak diklik saat observasi.
- "KinetixOps Studio now" adalah link eksternal KinetixOps Studio (hanya diperiksa, tidak diklik): https://kinetixopsstudio.example
- Link download hanya diperiksa (tidak diklik/di-download): macOS "https://kinetixopsstudio.example", Windows "https://kinetixopsstudio.example"
- /pricing, /about, /blog, /contact, /careers SEMUANYA menampilkan template 404 Vercel yang sama — bukan redirect, bukan halaman live.
- /contact adalah 404, jadi tidak ada contact form. Kontak live terdekat ada di halaman legal: "hello@kinetixopsstudio.example" (Privacy dan Terms) dan "hello@kinetixopsstudio.example" (Terms, untuk refund).

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih / sangat terang | #FFFFFF | Latar halaman utama |
| Hitam / sangat gelap | #111111 | Teks utama |
| Abu-abu | #6B7280 | Teks sekunder, catatan kecil |
| Hitam | #000000 | Bar notch hitam di visual hero |
| Pink pastel | #F8C8D8 | Wallpaper gradien pastel visual hero |
| Peach pastel | #FDE3C8 | Wallpaper gradien pastel visual hero |
| Biru pastel | #C3D9F8 | Wallpaper gradien pastel visual hero |

## §4. TIPOGRAFI

- Font display: sans-serif modern, tebal sedang untuk H1 dan judul section (berat persis tidak terverifikasi dari stylesheet).
- Font isi: sans-serif, regular untuk paragraf dan teks sekunder.
- Font mono/label: dipakai untuk label kecil di UI aplikasi hero (mis. "Aa", persentase notch) — jenis persis tidak terverifikasi.
- Alignment: hero rata tengah (perkiraan visual — tidak tercatat eksplisit saat observasi); judul section rata tengah; teks footer rata kiri.
- Ukuran relatif: H1 paling besar; judul section besar; teks isi sedang; catatan kecil lebih kecil.

## §5. LAYOUT UMUM

- Container dengan lebar maksimum, padding sisi; konten tidak full-bleed.
- Header satu baris, TIDAK sticky — header ikut ter-scroll saat scroll ke bawah.
- Visual hero berupa layar laptop/desktop besar di bawah teks hero.
- Section demo, "Under the hood", FAQ, dan CTA waitlist tersusun vertikal dari atas ke bawah.
- Radius sudut: kartu dan panel bersudut membulat sedang; bayangan lembut pada visual hero dan panel demo (perkiraan visual).

## §6. URUTAN SECTION PER HALAMAN

### Homepage (/)

1. Header (logo KinetixOps Studio, "Features", "How it works", "FAQ", "KinetixOps Studio now", "Join the waitlist")
2. Hero (H1, subtext, tombol download, baris trial/harga, visual laptop + notch)
3. Demo — "What KinetixOps Studio does" (3 tab + screenshot demo)
4. "Under the hood" (8 kartu; label "AND MORE" berupa teks gambar tulisan tangan di atas heading)
5. FAQ — "Frequently asked questions" (5 pertanyaan tertutup)
6. CTA Waitlist — "Join the waitlist" (form email)
7. Footer (logo KinetixOps Studio, "BY A HUMAN", "©", "MCMXCII", "PRIVACY", "TERMS")

### Privacy (/privacy)

1. Judul "Privacy — KinetixOps Studio"
2. "Last updated: August 2026"
3. Isi kebijakan (teks lengkap tidak tercatat — lihat §12)

### Terms (/terms)

1. Judul "Terms — KinetixOps Studio"
2. "Last updated: August 2026"
3. Isi ketentuan (teks lengkap tidak tercatat — lihat §12)

### Template 404 (/pricing, /about, /blog, /contact, /careers)

1. Judul halaman "404: NOT_FOUND"
2. Heading "This page doesn’t exist"
3. Teks "It may have been moved, removed, or never existed."
4. "404 NOT_FOUND"
5. Link footer "VIEW DOCUMENTATION" dan "COPY DEBUG PROMPT"

## §7. PER SECTION

### 7.1 Header (homepage)

- Logo KinetixOps Studio (gambar) di kiri, link ke "/".
- Menu, berurutan: "Features" (#features), "How it works" (#how-it-works), "FAQ" (#faq), "KinetixOps Studio now" (link eksternal KinetixOps Studio), "Join the waitlist" (#waitlist).
- Header TIDAK sticky: ikut ter-scroll saat scroll ke bawah.

### 7.2 Hero (homepage)

- H1: "One AI assistant that lives in your notch and speeds up your daily tasks"
- Subtext: "KinetixOps Studio lives in your notch and gives you instant answers, dictation, quick actions, and more — without ever opening an app."
- Tombol hero, berurutan: "Download for macOS", "Download for Windows".
- Baris di bawah tombol: "Free trial · No credit card required · $9 One-time purchase KinetixOps Studio now" ("KinetixOps Studio now" adalah link KinetixOps Studio).
- Visual hero saat first load: layar laptop/desktop besar dengan wallpaper gradien pastel pink–peach–biru dan bar notch hitam di tengah atas yang menampilkan logo KinetixOps Studio, field input "Aa", ikon mikrofon, dan persentase di kanan; layar menampilkan query cuaca KinetixOps Studio dan tabel forecast ("What's the weather like in T...", "Sun Sep 6", "Mon Sep 7", "Tue Sep 8", "Wed Sep 9", "Thu Sep 10").
- State preview notch hero bervariasi antar tampilan selama sesi (tabel cuaca saat first load; belakangan notch collapsed dengan field "Aa" dan "7%"), tapi tidak di-timing atau diverifikasi loop-nya.

### 7.3 Demo — "What KinetixOps Studio does" (homepage)

- Label section di struktur halaman: "What KinetixOps Studio does".
- Tiga tab, berurutan: "Ask anything", "Quick actions", "Speech-to-text" ("Speech-to-text" terpilih saat first load).
- Klik tab menukar screenshot demo besar di bawah tab:
  - "Ask anything": gambar query cuaca.
  - "Quick actions": screenshot Slack ("New message - ONZE - Slack", "Select a field, then choose an action or press Enter...").
  - "Speech-to-text": screenshot X-post dengan tombol play, teks "0:10", dan menu "Actions" ("Download video", "Fix grammar", "Improve writing", "Summarize", "Open original").
- "0:10" adalah TEKS di dalam gambar screenshot, BUKAN durasi video di halaman. Demo direplika sebagai gambar/panel, bukan video.

### 7.4 "Under the hood" (homepage)

- Label di atas heading: "AND MORE" (teks gambar tulisan tangan).
- Heading: "Under the hood".
- 8 kartu, berurutan:
  1. "Search" — "Search files, apps, links, and the web—all from one place."
  2. "Clipboard history" — "Your last 20 copied items, ready to paste."
  3. "Ask anything" — "Ask anything. Get instant answers, powered by your open apps and files."
  4. "File conversion" — "Convert images, audio, and documents to any format, instantly."
  5. "Actions" — "Select any file, text, or image to instantly access context-aware actions."
  6. "Dictation" — "Speak naturally. KinetixOps Studio turns it into text."
  7. "Summarize" — "Summarize any webpage in seconds."
  8. "Quick actions" — "One command. Multiple results—open, copy, search, summarize, translate, and more."

### 7.5 FAQ (homepage)

- Heading: "Frequently asked questions".
- 5 pertanyaan, berurutan, SEMUANYA TERTUTUP — jawaban tidak dibuka saat observasi:
  1. "Does KinetixOps Studio work offline?"
  2. "Does KinetixOps Studio work on my computer?"
  3. "How does the free trial work?"
  4. "Is KinetixOps Studio available on Windows?"
  5. "What happens to my data?"

### 7.6 CTA Waitlist (homepage)

- Heading: "Join the waitlist"
- Teks: "Be first in line when KinetixOps Studio launches."
- Field email dengan placeholder "Your email address".
- Tombol: "Join the waitlist".
- Form tidak diisi atau dikirim saat observasi; tidak ada pesan sukses/error yang terverifikasi.

### 7.7 Footer (homepage)

- Gambar logo KinetixOps Studio.
- "BY A HUMAN"
- "©"
- "MCMXCII"
- Navigasi Legal: "PRIVACY" (/privacy), "TERMS" (/terms).

### 7.8 Privacy (/privacy)

- Judul halaman: "Privacy — KinetixOps Studio".
- "Last updated: August 2026".
- Fakta kunci yang tercatat: situs ini "a pre-launch page for KinetixOps Studio, a product currently in development", dioperasikan oleh "a French auto-entrepreneur (sole trader)"; mengirim email berarti bergabung dengan "an early access list" dan "does not create any purchase, subscription, or contractual obligation"; email ditangani oleh "Loops"; kontak "hello@kinetixopsstudio.example".
- Teks lengkap tidak tercatat (lihat §12).

### 7.9 Terms (/terms)

- Judul halaman: "Terms — KinetixOps Studio".
- "Last updated: August 2026".
- Fakta kunci yang tercatat: "14-day money-back guarantee", permintaan refund ke "hello@kinetixopsstudio.example", "governed by French law"; kontak "hello@kinetixopsstudio.example".
- Teks lengkap tidak tercatat (lihat §12).

### 7.10 Template 404 Vercel (/pricing, /about, /blog, /contact, /careers)

- Template Vercel putih polos, sama untuk kelima path.
- Judul halaman: "404: NOT_FOUND".
- Heading: "This page doesn’t exist".
- Teks: "It may have been moved, removed, or never existed."
- "404 NOT_FOUND".
- Link footer: "VIEW DOCUMENTATION" dan "COPY DEBUG PROMPT".
- Request ID yang tampil berubah tiap load (contoh satu load: "iad1::szvb4-1795692730436-853503ae74fa") — JANGAN direplika sebagai konten tetap.

## §8. KOMPONEN & INTERAKSI

- Tab demo: klik tab menukar screenshot/panel demo di bawah tab; "Speech-to-text" terpilih saat first load.
- FAQ: accordion tertutup; perilaku buka/tutup tidak teramati (jawaban tidak dibuka).
- Form waitlist: satu field email + tombol submit; pengiriman tidak diuji.
- Header: tidak sticky, ikut ter-scroll.
- Tombol download: link ke file GitHub releases (tidak diklik/di-download).
- "KinetixOps Studio now": link eksternal KinetixOps Studio (tidak diklik).
- Tidak ada loader, tidak ada video, tidak ada cookie banner, tidak ada carousel, tidak ada marquee, tidak ada counter.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Tab demo menukar screenshot/panel demo | Klik tab ("Ask anything" / "Quick actions" / "Speech-to-text") | Screenshot demo besar di bawah tab langsung berganti sesuai tab yang diklik | tidak tercatat | V |
| 2 | Section muncul saat scroll (reveal) | Scroll masuk viewport | Tiap section tampil saat di-scroll ke viewport | 0.85s, linear() gentle (uni-reveal, .reveal, CSS) | V |
| 3 | Header ikut ter-scroll (tidak sticky) | Scroll halaman ke bawah | Header bergerak naik mengikuti scroll dan hilang dari viewport | tidak tercatat | V |
| 4 | State preview notch hero berubah | Tidak diketahui | State preview notch hero bervariasi antar tampilan (tabel cuaca saat first load; belakangan notch collapsed dengan field "Aa" dan "7%"); loop-nya tidak di-timing atau diverifikasi — jangan diklaim sebagai animasi loop | 0.85s, linear() gentle, delay 0.1s (uni-notch-open, CSS) | B |
| 5 | Efek hover pada tombol / tautan | Hover | Efek hover tidak diuji saat observasi | 150ms (default transition, CSS) | B |
| 6 | FAQ membuka / menutup jawaban | Klik pertanyaan FAQ | Perilaku buka/tutup tidak teramati; jawaban tidak dibuka | 150ms (grid-template-rows, default transition, CSS) | B |
| 7 | Loader / preloader muncul | Page load | TIDAK ADA di situs asli — homepage langsung tampil ke hero di load awal dan dua reload, tanpa preloader, spinner, atau logo screen | tidak tercatat | X |
| 8 | Video / autoplay di halaman | Page load | TIDAK ADA di situs asli — tidak ada elemen video atau video player; "0:10" hanya teks di dalam gambar screenshot statis di demo "Speech-to-text" | tidak tercatat | X |

Ringkasan §8A: Documented: 3 movement(s). Not observed: 5 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kinetixopsstudio.example — dicek terminal 27 Nov 2026, homepage 2.471 byte (Vite SPA shell, <div id="app">), CSS 1 file, total 22.811 karakter (style-DoKQNcal.css 22.810).
- Font: Geist (sans), Instrument Sans (display), IBM Plex Mono (mono) — Google Fonts; file woff2 tidak ada di HTML mentah.
- Warna token: #fbfbfb (theme-color / latar), #fafafa, #000, #565252, aksen #f90.
- Prompt box / elemen utama: tidak ada form prompt; waitlist hanya field email + tombol (durasi tidak ada di CSS).
- Durasi & easing: default transition 150ms (--default-transition-duration:.15s); reveal 0.85s linear() "gentle" (uni-reveal, .reveal); fade 0.4s ease-out (uni-fade, .reveal-fade); notch-open 0.85s linear() gentle, delay 0.1s (uni-notch-open / uni-notch-open-mobile, .notch-open); duration classes 200/300/500ms; transition durations .15/.2/.3/.5s; easing tersering ease (12×), ease-out (5×); --ease-gentle = linear(0, .097, .298, .514, .7, .839, .933, .989, 1.017, 1.028, 1.028, 1.023, 1.017, 1.011, 1.006, 1.003, 1.001, 1); prefers-reduced-motion: reduce ada (1 aturan, transition-duration .01ms).
- Layout & mobile: container max-width 614/768/780/960/962px; H1: class text-[40px]/[42px]/[48px] + md:text-[48px] tersedia di CSS — pemetaan H1 persis tidak tercatat (HTML shell SPA, konten di-render JS); breakpoint min-width 40rem/48rem/64rem (640/768/1024px); radius 1/4/20px.
- Yang BELUM TERAMATI: durasi ganti tab demo (tidak ada transisi khusus tab di CSS); durasi header ikut scroll; ukuran H1 persis.

## §9. ALUR

### Download

1. Klik "Download for macOS" atau "Download for Windows" di hero.
2. Link mengarah ke file GitHub releases (macOS .dmg, Windows .exe).
3. Alur download TIDAK diklik — tidak terverifikasi (lihat §12).

### Pembelian

1. Lihat baris hero "$9 One-time purchase" dengan link "KinetixOps Studio now" (KinetixOps Studio).
2. Klik "KinetixOps Studio now" (juga ada di header).
3. Alur checkout TIDAK diklik — tidak terverifikasi (lihat §12).

### Waitlist

1. Isi field email "Your email address" di CTA waitlist.
2. Klik tombol "Join the waitlist".
3. Pengiriman form TIDAK dilakukan — tidak ada pesan sukses/error yang terverifikasi (lihat §12).

### Kontak

1. Tidak ada halaman kontak (/contact adalah 404).
2. Kontak live terdekat: "hello@kinetixopsstudio.example" (Privacy dan Terms), "hello@kinetixopsstudio.example" (Terms, untuk refund).

## §10. RESPONSIF

- Layout mobile TIDAK terverifikasi — tidak diamati saat observasi; jangan ditebak.
- Layout tablet TIDAK terverifikasi.
- Observasi dilakukan pada tampilan desktop, viewport 1919×998.

## §11. YANG TIDAK ADA

- TIDAK ADA loader / preloader / spinner.
- TIDAK ADA video atau video player (elemen <video>); "0:10" hanya teks di dalam gambar screenshot.
- TIDAK ADA cookie banner / consent banner, pop-up, atau modal.
- TIDAK ADA halaman pricing, about, blog, contact, atau careers yang live (semuanya 404).
- TIDAK ADA contact form (karena /contact adalah 404).
- TIDAK ADA carousel, marquee, counter, atau autoplay.
- TIDAK ADA harga selain "$9 One-time purchase".
- TIDAK ADA halaman di balik login/paywall yang teramati.

## §12. YANG BELUM PASTI

- Jawaban kelima pertanyaan FAQ (semuanya dibiarkan tertutup dan tidak dibuka).
- Tujuan/perilaku "KinetixOps Studio now", "Download for macOS", "Download for Windows", dan "Join the waitlist" (href hanya diperiksa, tidak diklik; tidak ada yang di-download atau dibeli).
- Pengiriman form waitlist atau pesan sukses/error apa pun.
- Teks lengkap Privacy dan Terms di luar kutipan pendek di §7.8 dan §7.9.
- Target anchor header (#features, #how-it-works, #faq, #waitlist — href terlihat, target tidak diklik).
- Apakah preview notch hero auto-cycle atau interaktif, dan apa arti persentase notch.
- Nilai/isi tabel forecast hero di luar label hari ("Sun Sep 6"–"Thu Sep 10") dan query "What's the weather like in T...".
- Kata-kata lengkap persis dari deskripsi kartu "Under the hood" di luar string pendek yang dikutip di §7.4, yang sesuai tampilan halaman yang terpotong.
- Layout mobile dan ukuran layar lain.
- Apakah cookie banner muncul di route lain atau setelah dwell lebih lama.
- URL lain selain /, /pricing, /about, /blog, /contact, /careers, /privacy, dan /terms.
- Request ID 404 (per-request dan berubah tiap reload) — sengaja tidak direplika sebagai konten tetap.
- Alignment hero dan nilai hex persis (perkiraan visual, bukan nilai stylesheet).
- Efek hover pada tombol dan tautan.
