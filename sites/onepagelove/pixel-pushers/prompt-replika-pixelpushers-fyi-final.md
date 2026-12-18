# Prompt Replika 1:1 — LatticeCore 77 — https://latticecore77.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace).
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.
9. Halaman kedua yang eksternal didokumentasikan saja (URL), TIDAK dibangun.

# Spesifikasi Replika 1:1 — LatticeCore 77 — https://latticecore77.example

Gabungan No. 557 (DPS #357, batch 72 DPS, OnePageLove). Diobservasi live 28 Nov 2026 ~04:37–04:47 Makkah, browser cloud Env 1, desktop, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2× pada "RSVP to our next event", satu halaman kedua dibuka (eksternal, Luma). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang terlihat.

## 1. Identitas

- Nama situs: LatticeCore 77
- URL: https://latticecore77.example (redirect dari https://latticecore77.example)
- Jenis: situs meetup kreatif Greenville (komunitas desainer, developer, seniman), satu homepage panjang + halaman kedua eksternal.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Hero foto full-bleed ruang meetup dengan headline menumpuk di atasnya, diikuti tombol "RSVP to our next event".
- Seksi intro dua kolom, lalu kata raksasa "CONNECT" dengan strip marquee diagonal lime.
- Baris event bertanggal dengan tautan "RSVP"; kartu Previous Talks dengan tautan "Watch"; About Us dengan dua orang; baris sponsor; call-to-action penutup dan footer.
- Urutan halaman: hero — intro — CONNECT + strip marquee — daftar event — Previous Talks — About Us — Our Sponsors — CTA penutup — footer.

## 3. Warna

- Latar hampir hitam; headline sangat besar berwarna lime-kuning terang.
- Teks isi lebih kecil berwarna lime-kuning.
- Tombol pill lime dengan teks hitam.
- Baris event dalam kotak beroutline tipis; foto event berwarna.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Headline utama memakai huruf sangat besar, tinggi, dan padat (condensed).
- Isi memakai huruf sans-serif polos kecil.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Hero foto full-bleed dengan headline menumpuk di atas foto.
- Seksi intro dua kolom.
- Kata raksasa "CONNECT" dengan strip diagonal lime di atas/di sekelilingnya.
- Daftar event vertikal: tiap baris berisi tanggal, pembicara/topik, tempat, dan jam.
- Kartu Previous Talks, lalu About Us dua orang, baris sponsor, CTA penutup, footer.

## 6. Komponen

- Tombol pill lime "RSVP to our next event" dan "RSVP now".
- Strip marquee diagonal lime (statis — lihat §8 dan §11).
- Baris event bertanggal (5 baris) dengan tautan "RSVP".
- Kartu Previous Talks dengan tautan "Watch on YouTube" / "Watch".
- Profil About Us (2 orang).
- Baris sponsor (4 nama).
- Tautan footer "Contact us" dan "Join our Slack community".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- H1: "GREENVILLE'S PREMIER CREATIVE MEETUP"
- "Connecting Greenville's top creative minds."
- "RSVP to our next event"
- "GREENVILLE'S TOP CREATIVES, ALL IN ONE PLACE"
- "LatticeCore 77 is all about cultivating a dynamic creative community in Greenville, South Carolina."
- "We bring together designers, developers, artists, and creative professionals to share ideas, learn, and grow."
- "Whether you're an experienced innovator or just starting out, our events are your gateway to inspiration, collaboration, and reimagining what's possible."
- "CONNECT" / "GET CONNECTED" / "ENJOY FREE FOOD" / "MAKE FRIENDS" / "BUILD COMMUNITY" / "SIP ON FREE-ER DRINKS" / "TALK SHOP"
- "08.10" — "Carissa and Jesse Bowser" — "Staying Passionate, Inspired, and Professional Without Taking Yourself too Seriously" — "5:30pm"
- "09.14" — "Lightning Talks" — "Other Lands" — "6:00pm"
- "10.19" — "Share Your Stack" — "Atlas Local" — "6:00pm"
- "11.16" — "Gavin Beamish of Travelers Games" — "Going Analog" — "5:30pm"
- "11.16" — "Free Coworking Day at Flywheel" — "9:00am - 5:00pm"
- "PREVIOUS TALKS" — "Catch some of our favorite talks from past speakers." — "Watch on YouTube"
- "CHAD PATTERSON" — "Brand, build and experience:" — "Overselling yourself into bigger projects"
- "MATTHEW SMITH" — "Freelancing, clients and starting over in a brand new industry"
- "ABOUT US" — "At LatticeCore 77, our passion is to create a thriving environment for Greenville's creative community."
- "Benten Woodring" — "Founder" / "Jami Mullikin" — "Host"
- "OUR SPONSORS" — "Noon Studio" / "Nicer Studio" / "Wonder" / "Flywheel"
- "CREATE NEW CONNECTIONS" — "Don't miss out on our next creative meetup." — "RSVP now"
- "© 2026 LatticeCore 77" / "Contact us" / "Join our Slack community"

## 8. Animasi

- Load: foto hero awalnya area hitam/pending, lalu muncul.
- Scroll: seksi-seksi bergerak normal; kata-kata strip marquee TIDAK berubah posisi antar screenshot.
- Hover "RSVP to our next event" (2×): tidak ada perubahan warna atau bentuk yang terlihat.
- Reload: headline dan foto yang sama, langsung termuat.
- Tidak ada durasi animasi yang terukur dari observasi browser — semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Load — foto hero | BELUM TERAMATI | tidak tercatat | Awalnya area hitam/pending, lalu foto muncul; ini pemuatan gambar, bukan gerakan terverifikasi |
| 2 | Scroll — seksi halaman dan strip marquee diagonal | BELUM TERAMATI | tidak tercatat | Seksi bergerak normal; kata-kata strip marquee tidak berubah posisi antar screenshot — strip dibangun statis |
| 3 | Hover — tombol "RSVP to our next event" | BELUM TERAMATI | tidak tercatat | Di-hover 2×; tidak ada perubahan warna atau bentuk yang terlihat |
| 4 | Reload — hero | BELUM TERAMATI | tidak tercatat | Headline dan foto yang sama, langsung termuat |

Terverifikasi: 0 animasi. Belum teramati: 4 animasi.

## 9. Halaman kedua

- "RSVP to our next event" — EKSTERNAL: https://latticecore77.example — "LatticeCore 77" — "Greenville — 8:40 PM EST" — "Greenville's premier creative meetup" / "Events" / "Dec 15 Tuesday" — "6:00 PM" — "Cozy Game Night at Travelers Games" — "By Benten Woodring & Gavin Beamish" — "Travelers Games" / "Follow" / "December" calendar. Header Luma menampilkan "4:40 AM GMT+3" dalam satu pembacaan saja.
- Halaman kedua ini EKSTERNAL (situs lain, Luma) — didokumentasikan saja, TIDAK dibangun di build.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Strip marquee diagonal lime dibangun STATIS: kata-katanya tidak berubah posisi antar screenshot saat observasi, dan inspeksi terminal mengonfirmasi tidak ada satu pun aturan marquee di CSS maupun HTML — strip adalah elemen statis. Tidak ada gerakan marquee di build.
- "ONE PLACE" terbaca penuh saat reload — headline "GREENVILLE'S TOP CREATIVES, ALL IN ONE PLACE" dibangun lengkap.
- Hover tombol RSVP: observasi tidak menangkap perubahan visual apa pun, jadi build tidak mengubah apa pun saat hover — §8A tetap BELUM TERAMATI. Nilai terminal `.btn` — `transition: filter .3s cubic-bezier(.165,.84,.44,1), background-color .3s cubic-bezier(.165,.84,.44,1), box-shadow .3s cubic-bezier(.165,.84,.44,1), border-color .3s cubic-bezier(.165,.84,.44,1)` — hanya menjelaskan transition yang tersedia di CSS untuk tombol (termasuk pill lime RSVP), bukan efek yang terlihat; nilai ini terminal-only, tidak dipetakan sebagai durasi §8A dan tidak dipakai sebagai gerakan di build.
- Waktu header Luma ("4:40 AM GMT+3") terlihat sekali dan tidak terverifikasi berubah — bukan jam live; tidak dibangun.
- Foto hero dan foto event di build memakai placeholder berlabel "[Foto] ..." — bukan foto asli.
- Tidak ada kontradiksi internal yang dicatat.

## 12. Yang TIDAK direplika / tidak teramati

- Halaman kedua eksternal Luma (luma.com/LatticeCore 77) — didokumentasikan di §9 saja, tidak dibangun.
- Waktu header Luma — terlihat sekali, tidak terverifikasi berubah — bukan jam live, tidak dibangun.
- Keadaan hitam/pending foto hero saat load — keadaan loading itu tidak direplika.
- Gerakan marquee — tidak teramati dan tidak ada di CSS; strip dibangun statis.
- Tidak ada video yang terlihat memutar di homepage (kartu talk hanya gambar still dengan tautan "Watch") — tidak ada video di build.
- Tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 ~05:00 Makkah (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200 (redirect ke www), 49.051 byte. File CSS berhasil diunduh: 2/2 — `ppush-58c084.webflow.shared.ce4decb7f.min.css` (94.528 byte, Webflow) + Phosphor icons `style.css` (78.131 byte, ikon saja, tanpa animasi).

- Keyframes: hanya `spin` (Webflow lightbox). Durasi/easing terukur (selector + properti):
  - `.btn` — `transition: filter .3s cubic-bezier(.165,.84,.44,1), background-color .3s cubic-bezier(.165,.84,.44,1), box-shadow .3s cubic-bezier(.165,.84,.44,1), border-color .3s cubic-bezier(.165,.84,.44,1)` (tombol, termasuk RSVP lime pill).
  - `.nav-link` — `transition-duration: .3s`; `.modal` — `transition-duration: .3s`; `.w-lightbox-control` — `transition: all .3s`; `.footer_link` — `opacity .3s cubic-bezier(.165,.84,.44,1)`; `.nav-banner` — `box-shadow .3s cubic-bezier(.165,.84,.44,1)`.
  - `.about_person`, `.sponsor-logo`, `.sponsor-logo_image`, `.socials_link`, `.person_link` — `background-color/opacity/color .15s cubic-bezier(.455,.03,.515,.955)`.
  - `.w-lightbox-spinner` — `animation: .8s linear infinite spin`; `.w-slider-dot` — `background-color .1s, color .1s`.
  - Inline `<style>` di homepage: `dialog.modal[open] { animation: fadein 400ms ease-out forwards; }`, `@keyframes fadein { 0% { opacity: 0 } 100% { opacity: 1 } }` — hanya untuk modal dialog, bukan elemen homepage yang teramati.
- Marquee: TIDAK ADA. Tidak ada class/aturan `marquee` di CSS maupun HTML — strip diagonal lime adalah elemen statis di CSS (konsisten dengan observasi: kata-katanya tidak berubah posisi).
- Font: H1 `PP Right Grotesk` (@font-face `PPRightGrotesk-TallBlack.woff2`, weight 900); body `Inter`; fallback Arial/Helvetica.
- Warna token (variabel CSS): `--_color---primary--lime: #d9fb06`, `--_color---neutral--black: #1a1c1b`, `--_color---neutral--light-gray: #dfddd6`, `--_color---neutral--dark-gray: #302f2c`, `--_color---neutral--mid-gray: #888680`, `--_color---secondary--yellow: #f8d47a`, `--_color---secondary--blue: #0073e6`, `--_color---secondary--olive: #3f4816`; `::selection { background-color: #d9fb06; color: #1a1c1b }`.
- Breakpoint: `@media screen and (max-width: 479px / 767px / 991px)`, `@media (min-width: 768px)`.
- Border-radius: `4px`, `3px`, `50%`, `.5rem`, radius tombol via variabel `--_components---button--border-radius`.
- Ukuran teks: H1 `.hero_title` dan `.h1` — `font-size: clamp(6rem, 5.2571rem + 3.0476vw, 8rem)`, uppercase, `max-width: 15ch`; lain: `14px`, `18px`, `24px`, `clamp(18.75rem, 15.8824rem + 11.7647vw, 30rem)` (kata raksasa, mis. "CONNECT").
- Class H1/container/grid: H1 `<h1 class="hero_title">` — "Greenville's Premier Creative Meetup" (H1 kedua `<h1 class="h1">` — "Create New Connections"). `.container { width: 88%; max-width: var(--_layout---container--max-width) }`; `.w-container { max-width: 940px }`; grid `.w-layout-grid`.
- Inline style relevan: tidak ada atribut `style=` berisi transition/animation di homepage.
- CATATAN PEMETAAN §8A: (1) load — kandidat, belum dipetakan: tidak ada aturan fade/load untuk hero di CSS; satu-satunya fade terukur adalah `fadein 400ms ease-out` untuk `dialog.modal[open]` — elemen berbeda, jadi bukan pemetaan. (2) scroll — terkonfirmasi statis dari CSS: tidak ada animasi marquee sama sekali di CSS/HTML — konsisten dengan observasi, tidak ada durasi untuk dipetakan. (3) hover RSVP — TERPETAKAN: `.btn` (class tombol RSVP di HTML: `btn w-inline-block`) punya `transition: filter/background-color/box-shadow/border-color .3s cubic-bezier(.165,.84,.44,1)` — selector + properti + konteks (tombol) cocok jelas. Catatan: observasi tidak menangkap perubahan visual apa pun, jadi nilai ini hanya menjelaskan transition yang tersedia, bukan efek yang terlihat. (4) reload — tidak ada kandidat.
