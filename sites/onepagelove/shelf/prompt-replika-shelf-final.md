# Prompt Replika Final — BriefcaseOps 79

- **URL:** https://briefcaseops79.example (tidak ada redirect)
- **JENIS SITUS:** Company profile / landing page (Landing SaaS — satu halaman panjang, waitlist)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh)
- **Catatan:** warna dideskripsikan dengan kata-kata saja, tanpa kode hex ("described, no hex published"); nama font tidak dicatat, hanya jenis huruf secara umum.

## Ringkasan audit / observasi

BriefcaseOps 79 (briefcaseops79.example) adalah landing page waitlist berlatar putih-krem hangat pucat. Hero: eyebrow "Bookmarks with a Brain", heading "Everything you saved finally findable" (spasi normal — "finallyfindable" hanya artefak ekstraksi) dengan kata "finally" di atas highlight hijau terang (dua state teramati: strip tipis di load pertama, menutupi penuh di reload; gerakan kontinu TIDAK terverifikasi), sub-heading dua baris, field email "Your email address" + tombol "Join waitlist" disabled saat kosong, mock-up app (sidebar "My BriefcaseOps 79" 128, "Favourites" 14; "Good morning"; "Your last saves" 4 save — judul save "OTHER"/"Mon" dihilangkan di laporan karena menyebut nama typeface, di build ditulis "[title omitted — names a typeface]"). Seksi "Why BriefcaseOps 79" (body terpotong + mock-up pencarian dengan query yang diketik "typography I saved about two weeks ago" vs panel kosong pada load baru #finding — kedua state dicatat), "Getting things in" (2 body terpotong + 3 langkah lengkap), FAQ 6 pertanyaan (accordion satu terbuka pada satu waktu; jawaban 1–4 terpotong, 5–6 lengkap), penutup "Join the waitlist". Harga eksplisit "Not settled yet". Tidak ada banner cookie. Observasi hanya di satu ukuran desktop; perilaku tablet/mobile BELUM TERAMATI.

## Peta situs

- **Satu halaman.** Halaman yang ditiru: homepage (https://briefcaseops79.example) — termasuk anchor #finding (https://briefcaseops79.example), yang BUKAN halaman terpisah. Link header "Finding", "Saving" dan "FAQ" semuanya anchor di halaman tunggal yang sama.
- Tidak ada halaman di balik login yang dibuka.

## Spesifikasi lengkap

### 1. IDENTITAS

- **Nama situs:** BriefcaseOps 79
- **URL:** https://briefcaseops79.example
- **JENIS SITUS:** Company profile / landing page (Landing SaaS)
- **Tanggal observasi:** Kamis 26 Nov 2026

### 2. PETA SITUS

- **Satu halaman.** Halaman yang ditiru: homepage (https://briefcaseops79.example) — termasuk anchor #finding (https://briefcaseops79.example), yang BUKAN halaman terpisah, melainkan halaman yang sama di-scroll ke seksi finding/search. Link header "Finding", "Saving" dan "FAQ" semuanya anchor di halaman tunggal yang sama.
- Tidak ada halaman di balik login yang dibuka.

### 3. PALET WARNA

Warna dideskripsikan dengan kata-kata saja, tanpa kode hex (described, no hex published):

- Latar utama: putih-krem hangat pucat / batu muda.
- Kartu: putih.
- Teks utama: hitam.
- Teks sekunder: abu lembut.
- Hijau muda terang: tombol "Join waitlist", highlight di belakang kata "finally", ikon kecil, ikon "?" kotak hijau di seksi FAQ, dan "×" hijau saat accordion FAQ terbuka.
- Header: bar pill putih membulat mengambang.

### 4. TIPOGRAFI

Nama font tidak dicatat (tidak ada nama font yang dipublikasikan). Yang teramati:

- Heading: besar, tebal, sans polos.
- Body copy: sans polos yang lebih kecil.
- Mock-up pencarian: teks polos kecil.
- Berat font yang teramati: heading tebal, body regular.

### 5. LAYOUT UMUM

- Homepage satu halaman panjang, scroll vertikal, lebar desktop, latar putih-krem hangat pucat.
- Header: bar pill putih membulat mengambang — kiri mark hitam tiga bar vertikal + kata "BriefcaseOps 79"; link "Finding", "Saving", "FAQ"; tombol pill hijau terang "Join waitlist →" kanan.
- Hero: baris kecil "Bookmarks with a Brain", heading besar dengan kata "finally" di atas highlight hijau terang membulat, sub-heading dua baris, field email + tombol "Join waitlist" (disabled saat field kosong), mock-up app di bawahnya.
- Seksi "Why BriefcaseOps 79" (body terpotong + mock-up pencarian), intro finding terpotong, seksi "Getting things in" (3 langkah), FAQ accordion ("Before you ask"), penutup "Join the waitlist", footer.
- Tidak ada banner cookie.

### 6. URUTAN SECTION PER HALAMAN

#### Homepage (https://briefcaseops79.example)

1. Header/nav (bar pill putih: mark tiga bar + "BriefcaseOps 79"; "Finding", "Saving", "FAQ"; tombol "Join waitlist →")
2. Hero ("Bookmarks with a Brain"; "Everything you saved finally findable"; sub-heading; field email "Your email address" + tombol "Join waitlist" disabled; mock-up app)
3. Seksi "Why BriefcaseOps 79" ("You save all over the place" + body terpotong; "You can find them in one place now" + mock-up pencarian)
4. Intro finding (terpotong: "BriefcaseOps 79 catches all twelve of them. Ask in the same words you would use out loud, and it answers with…")
5. Seksi "Getting things in" ("Save it where you found it." + 2 body terpotong + 3 langkah)
6. Seksi FAQ ("Before you ask" + intro + 6 pertanyaan accordion)
7. Penutup ("Join the waitlist" + body + field email kedua + tombol "Join waitlist" disabled)
8. Footer ("© 2026 BriefcaseOps 79. Bookmarks with a Brain. All rights reserved." dan "briefcaseops79.example")

### 7. PER SECTION

#### Homepage — Header/nav

- Bar pill putih membulat mengambang; kiri, mark hitam dari tiga bar vertikal dan kata "BriefcaseOps 79"; link "Finding", "Saving", "FAQ"; tombol pill hijau terang "Join waitlist →".
- Tidak ada link header lain.
- Link header "Finding", "Saving" dan "FAQ" adalah anchor di halaman tunggal yang sama, bukan halaman terpisah.

#### Homepage — Hero

- Baris kecil di atas heading: "Bookmarks with a Brain".
- Heading (level 1): "Everything you saved finally findable" — ditampilkan di layar dengan spasi normal, kata "finally" di atas highlight membulat hijau terang. (Ekstraksi merender "finallyfindable" tanpa spasi — itu artefak ekstraksi, JANGAN ditiru.)
- Sub-heading: "Your personal inspiration library that remembers" / "not just what you saved, but why."
- Field email berlabel "Your email address" (required), dengan tombol "Join waitlist" yang ditampilkan disabled saat field kosong. Tidak ada yang diketik ke dalamnya saat observasi.
- Animasi yang teramati di hero: pada load pertama highlight hijau di belakang "finally" tertangkap hanya sebagai strip hijau vertikal tipis di tepi kiri kata; pada reload dan tampilan berikutnya highlight menutupi "finally" sepenuhnya. Perbedaan antar capture itu dicatat seperti terlihat; gerakan kontinu tidak terverifikasi dalam gambar diam.

#### Homepage — Mock-up app hero

- Sidebar: "Today", "My BriefcaseOps 79" "128", "Favourites" "14", "COLLECTIONS" — "Website redesign" "23", "Brand refresh" "11", "New pitch" "38"; "SOURCE" — "LinkedIn" "41", "Instagram" "27", "Web" "60".
- "Good morning" — "Nine new saves this week, and four things came back from May."
- "Paste a link, or drop it here" "⌘V".
- "Your last saves" — "The most recent, straight from the extension":
  - "WEB" "Today" "How Linear writes its changelog" / "The tone we want for release notes"
  - "OTHER" "Mon" — judul save ini DIHILANGKAN di laporan karena menyebut nama typeface; di build judul ditulis "[title omitted — names a typeface]" (jangan invent judul itu) — / "The weights actually worth licensing"
  - "LINKEDIN" "Tue" "Why retainers beat project fees" / "Saved for the anchoring argument"
  - "WEB" "Wed" "Stripe docs, the sidebar pattern" / "Three levels deep without getting lost"

#### Homepage — Seksi "Why BriefcaseOps 79"

- Heading: "You save all over the place".
- Body, terpotong di ekstraksi: "Every app has its own save button, and none of them talks to the next. What you keep ends up scatter…" — tidak dilengkapi.
- Heading: "You can find them in one place now" dengan mock-up pencarian:
  - "Searching" "source: LinkedIn" "topic: pricing" "Webflow" "My BriefcaseOps 79" "Why Webflow's per-site pricing breaks agency retainers" "LinkedIn, saved for the anchoring argument in the client deck" "12 Aug" "webflow.com/pricing" "Web, saved while comparing the Growth and Agency tiers" "3 Aug" "Show all 9 results" "Enter" "Enter to see all" "Tab to browse" "Esc to close".
  - Kotak pencariannya, seperti tertangkap di tampilan teks, berisi query yang diketik "typography I saved about two weeks ago" (dengan karakter trailing di ekstraksi yang tampaknya kursor teks).
  - Pada load baru terpisah dari anchor "#finding", panel pencarian yang sama tertangkap kosong — tidak ada query dan tidak ada hasil yang terlihat pada momen itu — yang menunjukkan demo yang diketik restart atau dipicu oleh scroll ke tampilan; kedua state dicatat seperti terlihat.

#### Homepage — Intro finding

- Terpotong di ekstraksi: "BriefcaseOps 79 catches all twelve of them. Ask in the same words you would use out loud, and it answers with…" — tidak dilengkapi.

#### Homepage — Seksi "Getting things in"

- Heading: "Save it where you found it."
- Body, terpotong di ekstraksi:
  - "A button in your browser for the web, the share sheet on your phone. Three seconds, and you are back…"
  - "What you already have comes along too. Your bookmarks and saved posts import in one go, so you are n…"
  - Kedua kalimat di atas tidak dilengkapi.
- Tiga langkah bernomor, lengkap:
  - "You find a gem" — "Halfway down a feed, in a message, or an idea that turns up on the walk home."
  - "One tap to save" — "The browser button, or BriefcaseOps 79 in the share sheet."
  - "One line about why" — "Written while it is still in your head. That line is what finds it back."

#### Homepage — Seksi FAQ

- Heading: "Before you ask", dengan ikon "?" kotak hijau.
- Intro: "What people want to know before they hand over an archive they spent years building."
- Enam pertanyaan. Accordion hanya mengizinkan satu terbuka pada satu waktu — membuka pertanyaan kedua menutup yang pertama; ikon "+"-nya menjadi "×" hijau.
- Jawaban, sejauh terbaca — empat pertama terpotong di ekstraksi browser dan tidak dilengkapi:
  - "Which sources can BriefcaseOps 79 pull from?" — "Bookmarks, LinkedIn saved posts, Instagram collections, X bookmarks and any web page you send it. Yo…"
  - "Do I have to tag everything?" — "No. Tagging is the reason most swipe files die. BriefcaseOps 79 reads what you saved and takes the note you wr…"
  - "What happens to the archive I already have?" — "You import it. The point of BriefcaseOps 79 is not to start a sixth silo. It is to make the five you already h…"
  - "Who can see what I save?" — "Only you. A swipe file is competitive material, and a private one is the only kind worth keeping."
  - "What will it cost?" — lengkap, seperti terlihat setelah mengembangkannya: "Not settled yet. BriefcaseOps 79 is built for people who save professionally, and the price will reflect that rather than chase the free-app crowd. Waitlist members hear it first."
  - "When can I use it?" — lengkap, seperti terlihat setelah mengembangkannya: "BriefcaseOps 79 is in private testing. The waitlist is in order, and we widen it as fast as the import can keep up."

#### Homepage — Penutup

- Heading: "Join the waitlist".
- Body: "BriefcaseOps 79 is in private testing. The list moves in order, and members hear the price before anyone else."
- Field email kedua "Your email address" (required) dan tombol "Join waitlist" disabled.

#### Homepage — Footer

- "© 2026 BriefcaseOps 79. Bookmarks with a Brain. All rights reserved." dan "briefcaseops79.example".
- Tidak ada harga yang diberikan di mana pun di halaman; harga secara eksplisit "Not settled yet".
- Tidak ada banner cookie. Situs dalam private testing dan waitlist adalah satu-satunya aksi yang ditawarkan; tidak butuh login atau dicoba.

### 8. KOMPONEN & INTERAKSI

- Highlight hijau di belakang kata "finally": dua state teramati (strip hijau vertikal tipis di tepi kiri kata pada load pertama; menutupi "finally" sepenuhnya pada reload dan tampilan berikutnya). Gerakan kontinu TIDAK terverifikasi dalam gambar diam.
- Demo pencarian: kotak pencarian tertangkap berisi query yang diketik "typography I saved about two weeks ago"; pada load baru anchor #finding panel yang sama tertangkap kosong (tidak ada query, tidak ada hasil). Demo yang diketik restart atau dipicu oleh scroll ke tampilan — kedua state dicatat seperti terlihat.
- Accordion FAQ: hanya satu terbuka pada satu waktu; membuka pertanyaan kedua menutup yang pertama; ikon "+" menjadi "×" hijau saat terbuka.
- Field email "Your email address" (required) + tombol "Join waitlist" yang ditampilkan disabled saat field kosong (hero dan penutup).
- Klik nav ("Finding", "Saving", "FAQ"), tombol "Join waitlist →", item "Your last saves", "Show all 9 results", "Paste a link, or drop it here", dan link footer: efek kliknya BELUM TERAMATI.
- Tidak ada form lain, keranjang, atau checkout di situs ini.
- Harga eksplisit: "Not settled yet" (tidak ada angka harga di mana pun).
- Tidak ada banner cookie.

#### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Highlight hijau di belakang "finally" mengembang dari strip vertikal tipis → menutupi penuh (dua state teramati di load berbeda; gerakan kontinu tidak terverifikasi) | Load — hero | BELUM TERAMATI | 0.95s cubic-bezier(.625,.05,0,1), delay 0.25s (sweep, .mark-fill) |
| 2 | Demo pencarian mengetik query "typography I saved about two weeks ago" (panel kosong pada load baru anchor #finding) | Scroll / load — seksi finding | BELUM TERAMATI | kursor berkedip 1.1s step-end (blink, .caret); kecepatan ketik query tidak ada di CSS |
| 3 | Accordion FAQ membuka satu pertanyaan, menutup yang lain; "+" menjadi "×" hijau | Klik — seksi FAQ | BELUM TERAMATI | tidak tercatat |
| 4 | Klik nav "Finding" → scroll ke #finding | Klik — header | BELUM TERAMATI | tidak tercatat |
| 5 | Klik nav "Saving" → scroll ke #saving | Klik — header | BELUM TERAMATI | tidak tercatat |
| 6 | Klik nav "FAQ" → scroll ke #faq | Klik — header | BELUM TERAMATI | tidak tercatat |
| 7 | Klik "Join waitlist →" (header) | Klik — header | BELUM TERAMATI | tidak tercatat |
| 8 | Klik tombol "Join waitlist" (hero, disabled saat field kosong) | Klik — hero | BELUM TERAMATI | tidak tercatat |
| 9 | Klik tombol "Join waitlist" (penutup, disabled saat field kosong) | Klik — penutup | BELUM TERAMATI | tidak tercatat |
| 10 | Klik "Show all 9 results" (mock-up pencarian) | Klik — seksi "Why BriefcaseOps 79" | BELUM TERAMATI | tidak tercatat |
| 11 | Klik save di "Your last saves" | Klik — mock-up app hero | BELUM TERAMATI | tidak tercatat |
| 12 | Klik "Paste a link, or drop it here" | Klik — mock-up app hero | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 Terverifikasi, 12 Belum teramati. Durasi terisi dari inspeksi terminal: baris 1–2; baris lain "tidak tercatat".

### 9. ALUR (jika ada)

- Alur waitlist: field email "Your email address" (required) + tombol "Join waitlist" yang ditampilkan disabled saat field kosong (hero dan penutup). Alur lengkap (apa yang terjadi setelah email diisi dan tombol diklik) BELUM TERAMATI — tidak ada yang diketik atau dikirim saat observasi.
- Tidak ada alur keranjang / checkout / pencarian lain di situs ini.

### 10. RESPONSIF

- Observasi hanya di satu ukuran desktop; perilaku tablet/mobile BELUM TERAMATI.

### 11. YANG TIDAK ADA

- Tidak ada harga (eksplisit: "Not settled yet").
- Tidak ada banner cookie.
- Tidak ada popup.
- Tidak ada login.
- Tidak ada keranjang atau checkout.
- Tidak ada newsletter selain waitlist.

### 12. YANG BELUM PASTI

- Efek klik semua tombol dan link (lihat §8A baris 3–12).
- Judul save "OTHER" / "Mon" di mock-up app hero: dihilangkan di laporan karena menyebut nama typeface — jangan invent judul itu; di build ditulis "[title omitted — names a typeface]".
- Gerakan kontinu highlight hijau "finally" (hanya dua state yang teramati).
- Demo pencarian: query yang diketik vs panel kosong — kedua state dicatat; pemicu restart yang pasti BELUM TERAMATI.
- Jawaban FAQ 1–4 terpotong di titik yang dikutip — tidak ada kelanjutan yang tercatat.
- Body "Why BriefcaseOps 79", intro finding, dan kedua body "Getting things in" terpotong — tidak ada kelanjutan yang tercatat.
- Alur lengkap waitlist setelah tombol diklik (BELUM TERAMATI).
- Perilaku responsif tablet/mobile.


## INSPEKSI TERMINAL — NILAI CSS TERUKUR

### #177 — BriefcaseOps 79

Sumber: https://briefcaseops79.example — dicek terminal 27 Nov 2026, homepage 63997 byte (HTTP 200), CSS 1 file (1 berhasil), total 45307 karakter.

CSS:
- `https://briefcaseops79.example` — HTTP 200, 44849 byte (OK).
- Blok `<style>` inline di homepage: 1 (termasuk dalam total karakter di atas).

Font: var(--font-body) (2×); var(--font-display) (2×); var(--font-mono) (1×); var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetic... (1×)
File font: /fonts/GeneralSans-Variable.woff2, /fonts/Switzer-Variable.woff2

Warna token: --text-sm:.875rem; --text-sm--line-height:calc(1.25 / .875); --text-base:1rem; --text-base--line-height: 1.5; --text-lg:1.125rem
Hex tersering: #0000 (20×), #000 (5×), #3fbf4a (4×), #0000001a (4×), #fff (3×), #2d64bc (3×)

Elemen utama / inline style: H1 class `mt-5 font-display text-[clamp(2.75rem,8.5vw,5.25rem)] leading-[1.02] font-semibold`
Container max-w: 1440px, 460px, 2xl, 3xl, 4xl, 6xl
Grid: lg:grid-cols-2

Durasi & easing:
- Duration classes CSS: [300]; di HTML: [300].
- Animation shorthand (nama + durasi): sweep .95s; twinkle-big 2.4s; twinkle-small 2.4s; ask 2.8s; scroll-feed 9s; tap 2.6s; blink 1.1s; ask 2.8s.
- @keyframes: ask, blink, scroll-feed, sweep, tap, twinkle-big, twinkle-small.
- Easing tersering: ease-out (9×); ease-in-out (5×); cubic-bezier(.4, 0, .2, 1) (3×); cubic-bezier(.22,1,.36,1) (3×); cubic-bezier(.32, .72, 0, 1) (2×); cubic-bezier(.34,1.4,.64,1) (2×); cubic-bezier(.45,0,.55,1) (2×); linear (2×).
- Durasi transition: 500ms (7×), 150ms (3×), 300ms (3×), 700ms (3×), 100ms (2×), 600ms (1×), 50ms (1×), 450ms (1×), 80ms (1×), 800ms (1×).
- --default-transition-duration: .15s.

Layout & mobile: breakpoint tidak ditemukan @media width; border-radius tersering: var(--button-009-border-radius) (3×), 0 (2×), .9rem (2×), .25rem (1×); font-size tersering: var(--text-4xl) (2×), var(--text-base) (2×), inherit (1×), 1em (1×); prefix responsif di HTML: sm, lg.

Pemetaan ke §8A: §8A baris 1 = 0.95s cubic-bezier(.625,.05,0,1), delay 0.25s (sweep, .mark-fill — highlight hijau "finally"); baris 2 = kursor berkedip 1.1s step-end (blink, .caret pada demo pencarian; kecepatan ketik query tidak ada di CSS).

Yang BELUM TERAMATI: Kecepatan ketik query demo pencarian (§8A baris 2) — JS, tidak ada di CSS. Animasi ask 2.8s, tap 2.6s, scroll-feed 9s (feed "Your last saves"), twinkle 2.4s tidak dipetakan ke baris §8A (tidak ada barisnya). Accordion FAQ (baris 3) dan klik nav/tombol (baris 4–12) tanpa durasi terukur.

## Instruksi build

Bangun replika 1:1 dari spesifikasi di atas (Fase 3). Satu file `index.html` self-contained (inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar; foto asli diganti panel placeholder deskriptif berlabel).

Aturan keras:
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca. Teks yang aslinya huruf kapital semua tetap huruf kapital semua.
- JANGAN PERBAIKI TYPO/EJAAN ASLI.
- JANGAN UBAH ANGKA, HARGA, TANGGAL.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau hiasan lain yang tidak ada di spesifikasi.
- JANGAN UBAH MODEL INTERAKSI. Kalau aslinya semua baris tampil sekaligus, jangan dibuat accordion. Kalau aslinya accordion, jangan dibuat tampil semua.
- JANGAN UBAH ARSITEKTUR HALAMAN. Satu halaman tetap satu halaman; banyak halaman tetap banyak halaman.
- JANGAN PINDAH ELEMEN.
- JANGAN UBAH BERAT FONT.
- JANGAN BEKUKAN ANIMASI TRANSIEN.
- Warna dideskripsikan dengan kata-kata saja — JANGAN PERNAH mengarang kode hex warna atau nama font ("described, no hex published").
- JANGAN tulis durasi animasi (semua "tidak tercatat").
- Jangan invent konten yang terpotong di laporan (tandai BELUM TERAMATI).
- Teks yang hanya ada di data halaman tapi penempatannya tidak terverifikasi di layar masuk spek §12 saja, BUKAN di build.
- Judul tab halaman kedua TIDAK masuk build.
- Teks huruf kapital di situs tampil sebagai huruf kapital literal di build (JANGAN andalkan CSS text-transform: uppercase — tulis teksnya langsung kapital).
- Nav/link yang efek kliknya BELUM TERAMATI dibuat data-dead.

## Catatan verifikasi

Verifikasi mandiri (script): §8A spek ↔ prompt-final byte-identik (12 baris: 0 Terverifikasi / 12 BELUM TERAMATI); durasi terisi dari inspeksi terminal: baris 1–2; sisanya "tidak tercatat"; node --check JS inline lolos; nol hex, nol rgba, nol nama font; nol CSS text-transform di build. Spot-check verbatim: spek 84/84, build 83/84 — 1 "miss" awal terjelaskan ("Your email address" ada sebagai atribut placeholder/aria-label di raw HTML build baris 99 dan 192, tertelan regex strip-tag checker).
