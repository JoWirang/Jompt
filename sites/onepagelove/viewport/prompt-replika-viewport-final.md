# PROMPT FINAL REPLIKA — Viewport

- URL: https://fieldnotesnorth.example
- Jenis situs: landing aplikasi macOS (screen recorder untuk desainer)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

Bangun ulang website Viewport (https://fieldnotesnorth.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Salin teks verbatim. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca, jangan perbaiki typo, jangan ubah angka atau harga. Jangan tambah section, halaman, tombol, form, popup, atau banner cookie yang tidak ada di spesifikasi di bawah. Jangan ubah model interaksi. Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli, JANGAN MENGARANG, dan catat di laporan perbedaan.

## §1. IDENTITAS

- Nama situs: Viewport
- URL: https://fieldnotesnorth.example
- Jenis situs: landing aplikasi macOS — screen recorder untuk desainer
- Tanggal observasi: 26 Nov 2026
- Judul halaman: "Viewport - macOS screen recorder for designers"

## §2. PETA SITUS

Situs BANYAK HALAMAN. Halaman utama adalah homepage (/).

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | logo, "Back to Viewport" |
| Contact | /contact | footer "Contact" |
| Redeem | /redeem | tautan "Have a gift code? Redeem it here" di pricing |
| Alternatives (Compare recorders) | /alternatives | footer "Compare recorders" |
| Recording sizes | /record | footer "Recording sizes" |
| Privacy Policy | /privacy | footer "Privacy Policy" |
| Terms of Service | /terms | footer "Terms of Service" |
| 404 (template) | /pricing, /about, /blog, /careers, /compare, /compare-recorders | tautan yang mengarah ke halaman tersebut |

Catatan peta situs:

- Nav "Pricing" (#pricing) adalah anchor ke section pricing di homepage, BUKAN halaman /pricing. Halaman /pricing sendiri adalah 404 live.
- Link footer yang berfungsi adalah /alternatives, bukan /compare. /compare dan /compare-recorders adalah 404.
- /about, /blog, /careers menampilkan template 404 yang sama.
- "Download" mengarah ke /api/download; "Buy Viewport" adalah tombol, bukan link — keduanya tidak diklik saat observasi.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam | #000000 | Latar loader full-screen |
| Putih / sangat terang | #FFFFFF | Latar halaman utama |
| Hitam / sangat gelap | #111111 | Teks utama |
| Abu-abu | #6B7280 | Teks sekunder, catatan kecil |
| Biru | #2B5CFF | Mark logo loader (rounded-rectangle biru), aksen |

## §4. TIPOGRAFI

- Font display: sans-serif modern, tebal sedang untuk H1 dan judul section (berat persis tidak terverifikasi dari stylesheet).
- Font isi: sans-serif, regular untuk paragraf dan teks sekunder.
- Font mono/label: dipakai untuk label kecil di UI aplikasi hero (mis. "monarch-lp", "demo.app", "Desktop 1440×900", "0:00"–"0:15") — jenis persis tidak terverifikasi.
- Alignment: hero rata kiri; judul section rata kiri; teks footer rata kiri.
- Ukuran relatif: H1 paling besar; judul section besar; teks isi sedang; catatan kecil lebih kecil.

## §5. LAYOUT UMUM

- Container dengan lebar maksimum, padding sisi; konten tidak full-bleed kecuali loader hitam full-screen.
- Jarak antar-section lega; garis pemisah tipis antar kelompok konten.
- Radius sudut: kecil–sedang pada tombol dan panel UI aplikasi hero; mark logo loader rounded-rectangle.
- Bayangan: panel UI aplikasi hero memakai bayangan lembut (perkiraan visual).

## §6. URUTAN SECTION PER HALAMAN

### Homepage (/)

1. Loader hitam full-screen (logo Viewport) — muncul saat first load, sebelum konten.
2. Header/nav.
3. Hero — H1, subtext, tombol download, catatan trial, panel UI aplikasi + video hero.
4. Strip logo — "Helping designers capture their work at:" + logo gambar.
5. "Record. Refine. Share." — tiga blok (Frame / Choreograph / Smooth playback).
6. Pricing — "Pay once own forever." — satu plan.
7. FAQ — "Questions, answered." — 13 pertanyaan tertutup.
8. CTA akhir — "Ready to show your work the way you designed it?"
9. Footer.

### /contact

1. Loader hitam full-screen.
2. Header/nav.
3. "Talk to a human." + form kontak.
4. Baris footer "Most questions are answered on the FAQ. Viewport is made by The Resonance."
5. Footer.

### /redeem

1. Loader hitam full-screen.
2. Header/nav.
3. "Redeem your Viewport code." + form redeem.
4. Footer.

### /alternatives

1. Loader hitam full-screen.
2. Header/nav.
3. "Mac screen recorders, honestly compared" + tabel perbandingan.
4. Footer.

### /record

1. Loader hitam full-screen.
2. Header/nav.
3. "What size to record a website at" + 8 panduan individual (tidak dibuka).
4. Footer.

### /privacy

1. Loader hitam full-screen.
2. Header/nav.
3. Privacy Policy — "Last updated: 20 August 2026".
4. Footer.

### /terms

1. Loader hitam full-screen.
2. Header/nav.
3. Terms of Service — "Last updated: 17 August 2026".
4. Footer.

### Template 404 (/pricing, /about, /blog, /careers, /compare, /compare-recorders)

1. Loader hitam full-screen.
2. Header/nav.
3. "404" / "That page isn't here." + tombol "Back to Viewport" + footnote licence key.
4. Footer.

## §7. PER SECTION

### §7.1 Header / navigasi (semua halaman)

- Logo: "Viewport" (teks, tautan ke /), di kiri.
- Menu: "Features" (#features), "How it works?" (#how-it-works), "Pricing" (#pricing), "FAQs" (#faqs).
- CTA: "Download" (/api/download).
- Satu baris header. Perilaku saat scroll tidak terverifikasi.

### §7.2 Hero (homepage)

- H1: "Screen recording for designers."
- Subtext: "Capture your work on a timeline, fine-tune every scroll, click, and easing, then export a polished video ready to showcase your website, app, or UI."
- Tombol: "Download for macOS".
- Catatan: "7-day free trial, no card needed · macOS 13.1 or later".
- Panel UI aplikasi menampilkan: tab "monarch-lp", "demo.app", "Desktop 1440×900", "RECORD", "EXPORT", aksi "Load URL", "Scroll", "Scroll", "Click", timeline "0:00"–"0:15".
- Video hero "/hero-video.mp4" — deskripsi halaman: "A looping 7 second recording of 4 actions - Load URL, Scroll, Scroll, Click - laid out on a timeline. It plays automatically while this section is visible."

### §7.3 Strip logo (homepage)

- Teks: "Helping designers capture their work at:"
- Logo gambar (tanpa nama teks di teks halaman): "Fieldnotes North", "gpc", "DISTRICT", "thinkfwd", "FWD OBSESSED".
- Strip terduplikasi di layout; gerakannya TIDAK di-timing — jangan diklaim marquee.

### §7.4 "Record. Refine. Share." (homepage)

- Judul section: "Record. Refine. Share."
- Blok 1 — "Frame your work how you want." (pilih dimensi/aspect ratio persis; biarkan halaman ter-load penuh dulu).
- Blok 2 — "Choreograph every interaction." (bangun di timeline; tambah scroll, klik, hover; kontrol timing dan motion).
- Blok 3 — "Smooth playback." (memutar urutan kembali dan merekamnya dengan bersih; ekspor untuk case study, portfolio, launch, atau social feed).
- Catatan: teks isi ketiga blok di atas adalah ringkasan dari laporan inspeksi; teks verbatim lengkap tiap blok belum tercatat kata per kata (lihat §12).

### §7.5 Pricing (homepage)

- Judul: "Pay once own forever."
- Teks: "No subscriptions. No accounts. Buy Viewport once and use it for life."
- Teks: "A polished screen recorder, without another monthly bill."
- Teks: "Everything you need to create smooth, controlled recordings of your design work."
- "What's Included?" — daftar:
  - "Unlimited use of Viewport"
  - "Timeline-based scroll, click, and hover interactions"
  - "Custom recording dimensions and aspect ratios"
  - "Video export"
  - "All future Viewport updates"
  - "No subscription required"
  - "No account required"
- Harga: "BLACK FRIDAY" / "50% OFF" / "$9.99" / "Usual price" "$19.99" / "Ends December 1st".
- Teks: "Pay once, own it forever, and get every future update included."
- Tombol: "Buy Viewport" (tombol, bukan link — tidak diklik).
- Teks: "Available for macOS 13.1 or later".
- Teks: "Not sure yet? Try it free for 7 days first, no card needed."
- Tautan: "Have a gift code? Redeem it here" (/redeem).
- Hanya SATU plan. Tidak ada plan lain, tidak ada tabel harga bulanan/tahunan.

### §7.6 FAQ (homepage)

- Judul: "Questions, answered."
- 13 pertanyaan, semua TERTUTUP; jawaban TIDAK dibuka saat observasi.
- Teks pertanyaan dan jawaban TIDAK tercatat — jangan invent (lihat §12).

### §7.7 CTA akhir (homepage)

- Teks: "Ready to show your work the way you designed it?"
- Tombol: "Download for macOS".
- Catatan: "7-day free trial, no card needed · macOS 13.1 or later".

### §7.8 Footer (semua halaman)

- "Viewport"
- "Get Viewport Updates." / "Subscribe to Viewport updates" / "Product updates only. No spam."
- "Navigation" — "Download for macOS", "How it works", "Pricing", "FAQs".
- "Resources and legal" — "Compare recorders" (/alternatives), "Recording sizes" (/record), "Contact" (/contact), "Privacy Policy" (/privacy), "Terms of Service" (/terms).
- "© Viewport 2026, All Rights Reserved"
- "Designed by The Resonance"
- "The Resonance on LinkedIn"
- "The Resonance on Instagram"

### §7.9 /contact — "Talk to a human."

- Judul: "Talk to a human."
- Radio topik "What is this about?":
  - "A bug or a problem" — "crash, export rusak, atau sesuatu yang tidak berfungsi seperti yang diharapkan" (deskripsi topik sesuai laporan inspeksi; teks Inggris verbatim deskripsi tidak tercatat — lihat §12).
  - "A licence or billing question" — "licence keys, lost keys, atau masalah dengan pembelian".
  - "Something else" — "feature requests, press, atau apa pun yang tidak dijawab FAQ".
- "Your email" — placeholder "you@example.com"; catatan: "The only way we have to reply, so it needs to be one you read."
- "Message" — placeholder "What happened, and what you've already tried."
- Tombol: "Send message".
- Teks: "We aim to reply within one working day."
- Baris footer: "Most questions are answered on the FAQ. Viewport is made by The Resonance."
- TIDAK ada alamat email yang ditampilkan.

### §7.10 /redeem — "Redeem your Viewport code."

- Judul: "Redeem your Viewport code."
- Field: "Gift code".
- Field: "Where should we send the key?"
- Tombol: "Redeem code" (disabled).
- Teks: "Enter the code you were sent and where to send the license key. There is nothing to pay and no account needed."

### §7.11 /alternatives — "Mac screen recorders, honestly compared"

- Judul: "Mac screen recorders, honestly compared".
- Tabel perbandingan:
  - Viewport — "$9.99 once, no subscription", "Free 7-day trial".
  - Screen Studio — "Subscription for new customers" (tanpa angka).
  - Loom — "Free tier, then per-seat subscription" (tanpa angka).
  - CleanShot X — "One-time, with paid update renewals" (tanpa angka).
  - QuickTime — "Free, bundled with macOS".
  - OBS Studio — "Free and open source".

### §7.12 /record — "What size to record a website at"

- Judul: "What size to record a website at".
- 8 panduan individual — TIDAK dibuka saat observasi; isi panduan jangan invent (lihat §12).

### §7.13 /privacy

- Judul: Privacy Policy.
- "Last updated: 20 August 2026".
- Teks lengkap tidak tercatat (lihat §12).

### §7.14 /terms

- Judul: Terms of Service.
- "Last updated: 17 August 2026".
- Fakta yang tercatat: "$9.99" one-time, "perpetual licence", "up to two Macs", "14-day refund".
- Teks lengkap tidak tercatat (lihat §12).

### §7.15 Template 404

- Judul halaman: "Page not found - Viewport".
- Heading/teks: "404" / "That page isn't here." / "The link may be out of date, or it may have lost a character on the way. Everything Viewport does is one click away."
- Tombol: "Back to Viewport" (/).
- Footnote: "Looking for your licence key, or arrived from a purchase email? contact here" (tautan ke /contact).
- Berlaku untuk /pricing, /about, /blog, /careers, /compare, /compare-recorders.

## §8. KOMPONEN & INTERAKSI

- Loader: layar hitam full-screen dengan logo Viewport (mark rounded-rectangle biru + wordmark "Viewport", wordmark muncul blur/sliding in) — tampil saat first load homepage DAN saat navigasi ke /contact, /careers, /record, /alternatives, sebelum konten muncul. Durasi tidak tercatat.
- Video hero: autoplay saat hero terlihat, loop, durasi 7 detik seperti dinyatakan di halaman; tidak ada tombol play; frame berubah antar screenshot (frame abstrak biru, lalu gambar bunga, lalu frame UI aplikasi lain).
- Section halaman muncul/fade in saat scroll.
- FAQ homepage: 13 pertanyaan tertutup; jawaban tidak dibuka — perilaku buka/tutup tidak teramati.
- Form kontak: radio 3 topik + email + message + tombol "Send message"; tanpa submit sungguhan.
- Form redeem: tombol "Redeem code" disabled.
- Strip logo terduplikasi di layout; gerakannya TIDAK di-timing — jangan diklaim marquee.
- Hover tidak diuji. Tidak ada cookie banner.
- "Buy Viewport" adalah tombol, bukan link; tidak diklik. "Download" (/api/download) tidak diklik.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Logo loader muncul (blur/slide in) | Page load / navigasi antar halaman | Mark rounded-rectangle biru + wordmark "Viewport" muncul dengan blur/sliding in di layar hitam full-screen | tidak tercatat | V |
| 2 | Frame video hero berganti (loop) | Hero terlihat (autoplay) | Frame berganti: abstrak biru → bunga → UI aplikasi lain, berulang dalam loop | 7 detik (tertulis di halaman), loop | V |
| 3 | Section muncul / fade in saat scroll | Scroll masuk viewport | Section halaman muncul / fade in saat di-scroll ke viewport | .7s, cubic-bezier(.16,1,.3,1) (reveal-up) | V |
| 4 | Loader hitam menghilang | Konten siap tampil | Layar hitam full-screen hilang dan konten halaman muncul | tidak tercatat | V |
| 5 | Strip logo bergerak | Tidak diketahui | Strip logo terduplikasi di layout; gerakannya TIDAK di-timing — jangan diklaim marquee | 26 detik (HP) / 34 detik (sm) / 44 detik (desktop), linear, infinite (marquee — strip logo) | B |
| 6 | Efek hover pada tombol / tautan | Hover | Efek hover tidak diuji saat observasi | tidak tercatat | B |
| 7 | FAQ membuka / menutup jawaban | Klik pertanyaan FAQ | Perilaku buka/tutup tidak teramati; jawaban tidak dibuka | .2s, ease-out (accordion-down/up) | B |

Ringkasan §8A: Documented: 4 movement(s). Not observed: 3 movement(s).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://fieldnotesnorth.example — dicek terminal 27 Nov 2026, homepage 209.406 byte, CSS 2 file, total 191.343 karakter.
- Font: Geist, Geist Mono, ritual; woff2 Ritual_VF-s.p.6bce5678.woff2.
- Warna token: #000, #fff, #eef1ea, #ccc, #519dfc, #211306, #a7caff.
- Prompt box / elemen utama: tidak tercatat (tidak ada prompt box; video hero /take/demo.4700f6b6.mp4 — muted, loop, playsInline).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Scroll-reveal (.animate-reveal-up) | .7s | cubic-bezier(.16,1,.3,1) (reveal-up) | CSS |
  | Strip logo (.animate-marquee) | 26 detik (HP) / 34 detik (sm) / 44 detik (desktop), linear, infinite | — | CSS + HTML inline |
  | FAQ accordion | .2s | ease-out (accordion-down/up) | CSS |
  | Enter/exit umum | .15s | ease | CSS |
  | Demo assemble | .76s, delay 40ms | linear | CSS |
  | Caret blink | 1.25s, infinite | ease-out | CSS |
  | Export complete pulse | 1.6s | cubic-bezier(.16,1,.3,1) | CSS |
  | Transisi timeline | 320ms | cubic-bezier(.16,1,.3,1) (inline) | HTML |
  | Default transition | 150ms | --default-transition-duration:.15s | CSS |
- Layout & mobile: H1 `<h1 class="text-display text-balance">` = clamp(2.5rem, 4.861vw, 4.375rem) = 40–70px; container max-w-[1024px]/[1194px]/[1368px]; grid 2 / md:2 / lg:2; breakpoint min-width 40/48/64/80/96rem; prefers-reduced-motion: reduce ada (4 aturan).
- Yang BELUM TERAMATI: durasi logo loader muncul (blur/slide) dan durasi loader hitam menghilang — tidak ada aturan loader di CSS/HTML mentah (di-render JS); durasi video hero 7 detik adalah pernyataan di halaman, bukan nilai di code (atribut muted/loop/playsInline terverifikasi di HTML); durasi hover tombol/tautan (tidak terpetakan pasti).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## §9. ALUR

### Download / trial

1. Klik "Download for macOS" (hero atau CTA akhir) → /api/download.
2. Catatan trial: "7-day free trial, no card needed · macOS 13.1 or later".
3. Alur download TIDAK diklik — tidak terverifikasi (lihat §12).

### Pembelian (pricing)

1. Lihat satu plan "$9.99" (usual price "$19.99", "BLACK FRIDAY", "50% OFF", "Ends December 1st").
2. Klik tombol "Buy Viewport" (tombol, bukan link).
3. Alur checkout TIDAK diklik — tidak terverifikasi (lihat §12).

### Kontak

1. Pilih topik radio ("A bug or a problem" / "A licence or billing question" / "Something else").
2. Isi "Your email" (placeholder "you@example.com").
3. Isi "Message" (placeholder "What happened, and what you've already tried.").
4. Klik "Send message".
5. "We aim to reply within one working day."
6. Pengiriman sungguhan TIDAK dilakukan — tidak terverifikasi.

### Redeem gift code

1. Isi "Gift code".
2. Isi "Where should we send the key?"
3. Tombol "Redeem code" dalam keadaan disabled.
4. Alur redeem TIDAK diselesaikan — tidak terverifikasi.

## §10. RESPONSIF

- Layout mobile TIDAK terverifikasi — tidak diamati saat observasi; jangan ditebak.
- Layout tablet TIDAK terverifikasi.
- Observasi dilakukan pada tampilan desktop (hero menampilkan "Desktop 1440×900").

## §11. YANG TIDAK ADA

- Tidak ada daftar Features terpisah di homepage (nav "Features" adalah anchor, bukan section daftar fitur tersendiri).
- Tidak ada section testimoni di tampilan teks full-page final.
- Tidak ada cookie banner.
- Tidak ada tombol play pada video hero.
- Tidak ada plan pricing kedua — hanya satu plan.
- Tidak ada alamat email yang ditampilkan di /contact.
- Tidak ada sign-in / login ("No account required").
- Tidak ada halaman /pricing yang berfungsi (/pricing adalah 404).
- Tidak ada halaman /about, /blog, /careers yang berfungsi (semuanya 404).
- Tidak ada halaman /compare atau /compare-recorders yang berfungsi (keduanya 404; yang berfungsi adalah /alternatives).

## §12. YANG BELUM PASTI

- Layout mobile dan tablet — belum terverifikasi.
- Sign-in — "No account required" dinyatakan di pricing; tidak ada halaman sign-in yang diamati.
- Link yang tidak diklik: "Buy Viewport", "Download" (/api/download), "Redeem it here", tautan sosial footer ("The Resonance on LinkedIn", "The Resonance on Instagram"), "Designed by The Resonance".
- Jawaban FAQ: 13 pertanyaan homepage TIDAK dibuka — teks pertanyaan dan jawaban belum terverifikasi; replika menampilkan 13 item tertutup tanpa jawaban.
- 8 panduan recording di /record: judul dan isi TIDAK dibuka — jangan invent.
- 4 pertanyaan di /record (disebut dalam laporan inspeksi sebagai belum terverifikasi) — jawaban tidak dibuka.
- Teks lengkap Privacy Policy dan Terms of Service — hanya tanggal update dan beberapa fakta kunci yang tercatat.
- Nama persis di strip logo — logo hanya-gambar, tanpa alt text; nama yang dicatat ("Fieldnotes North", "gpc", "DISTRICT", "thinkfwd", "FWD OBSESSED") adalah pembacaan visual dari gambar logo.
- Teks verbatim lengkap ketiga blok "Record. Refine. Share." — yang tercatat adalah ringkasan inspeksi, bukan transkrip kata per kata.
- Deskripsi Inggris verbatim untuk ketiga pilihan topik radio di /contact — yang tercatat adalah ringkasan inspeksi.
- Durasi loader — tidak tercatat.
- Alur checkout / download / licence-key — tidak terverifikasi.
- Perilaku header saat scroll — tidak terverifikasi.
- Berat font dan nilai hex persis — perkiraan visual, bukan nilai stylesheet.

## ATURAN BUILD

- Bangun dari spesifikasi di atas saja. Jangan buka situs asli lagi untuk menambah-nambah.
- Teknologi: HTML + CSS + JS.
- Halaman: index.html (homepage), contact.html, redeem.html, alternatives.html, record.html, privacy.html, terms.html, not-found.html (template 404) + style.css + script.js.
- Loader hitam full-screen dengan logo (mark biru + wordmark blur/slide in) di SEMUA halaman, hilang saat konten siap.
- Video hero WAJIB panel berlabel animasi (bukan tag video): panel dengan deskripsi persis + animasi frame berganti (abstrak biru → bunga → UI aplikasi) dalam loop 7 detik + timeline aksi "Load URL, Scroll, Scroll, Click" + "0:00"–"0:15".
- FAQ 13 pertanyaan tertutup (tanpa jawaban — catat belum terverifikasi; JANGAN invent jawaban).
- Form kontak lengkap (radio 3 topik + email + message + "Send message", tanpa submit sungguhan). Form redeem (tombol "Redeem code" disabled). Tabel perbandingan /alternatives. /record: judul + catatan 8 panduan tidak dibuka (link placeholder + catatan, JANGAN invent isi panduan).
- 0 preview (jangan generate gambar apa pun). 0 tag video di build. Harga "$9.99"/"$19.99" ditulis "$" seperti aslinya.
