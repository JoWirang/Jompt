# Prompt Replika 1:1 — Papertrail Prime — https://papertrailprime.example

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
9. Halaman kedua yang eksternal didokumentasikan saja (URL), TIDAK dibangun. Halaman kedua internal (/casestudies) didokumentasikan di §9 dan dibangun sebagai second view di file yang sama.

# Spesifikasi Replika 1:1 — Papertrail Prime — https://papertrailprime.example

Gabungan No. 586 (DPS batch 78, CSSDA; DPS #386). Diobservasi live 28 Nov 2026 (laporan inspeksi batch 78; keputusan §8A 28 Nov ~05:54 Makkah), browser cloud, desktop, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2×, reload 1×, satu halaman kedua dibuka (https://papertrailprime.example). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie modal yang menutupi halaman; hanya strip kecil kanan bawah.

## 1. Identitas

- Nama situs: Papertrail Prime
- URL: https://papertrailprime.example
- Jenis: situs studio branding/desain (branding, identitas, digital, packaging, kampanye), satu homepage panjang + halaman kedua /casestudies.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang menutupi halaman.

## 2. Struktur

- Header/top bar, hero hijau gelap, intro, selected work, playable studio, services, gambar game, logo grid, form kontak, footer.
- Urutan halaman: top bar — hero — intro ("Good business." / "Unmistakable brand.") — selected work — studio ("Our studio is an open world.") — services ("How we get there") — gambar game Papertrail Prime Town — logo grid ("A distinctive identity.") — form kontak ("Tell us what's next.") — footer.

## 3. Warna

- Latar off-white pucat; hero dan aksen hijau gelap; tombol lime-green; teks hitam; teks kecil abu-abu.
- Headline sangat besar, huruf sans-serif rounded tebal.
- Email footer raksasa memakai huruf outline bertitik (dotted outline).
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Headline utama memakai huruf sans-serif rounded sangat besar dan tebal.
- Isi memakai huruf sans-serif kecil biasa.
- Label kecil memakai huruf sans-serif kecil.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu kolom penuh lebar; hero terpusat.
- Section-section bertumpuk vertikal.
- Kartu selected work dalam grid.
- Footer berisi email raksasa outline, kolom tautan, dan jam live.

## 6. Komponen

- Top bar: "papertrailprime.example", "Presentation mode", "+ MENU", "Start a project".
- Hero: H1 "Make your next move unmistakable." dengan "unmistakable." hijau gelap.
- Kartu selected work (4): Superhero JJ Kids, Papertrail Prime Town, Loaded Movement, Messado.
- Section studio dengan teks melingkar "SCROLL TO ENTER • Papertrail Prime TOWN • [terpotong]".
- Daftar services bernomor 01–04.
- Gambar game "Papertrail Prime TOWN" / "OFF-ROAD BUGGY GAME".
- Logo grid 8 nama.
- Form kontak statis (label + placeholder).
- Footer: email raksasa "hello@papertrailprime.example", kolom tautan, jam live, "Whatsapp us!".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Top bar: "papertrailprime.example" / "Presentation mode" / "+ MENU" / "Start a project"
- H1: "Make your next move unmistakable."
- "Papertrail Prime — [terpotong]"
- "Good business."
- "Unmistakable brand."
- "We shape brands that cut through the noise and turn a good business into the obvious choice. Design that carries intent, energy, and the craft to make every touchpoint count."
- "Explore the work ↗"
- "Scroll to see the studio"
- "(01)"
- "(02)"
- Selected Work — "Superhero JJ Kids" — "A magical world of adventure, creativity, and storytelling for little superheroes."
- "Papertrail Prime Town" — "The off-road buggy game. Designed as an entry to the studio."
- "Loaded Movement" — "A fitness brand built to hit the ground running."
- "Messado" — "The most deceptive magic site on the internet."
- "Our studio is an open world."
- "Enter the playable version of the studio to find mini games, secret rooms, and easter eggs waiting to be discovered."
- Teks melingkar: "SCROLL TO ENTER • Papertrail Prime TOWN • [terpotong]"
- "How we get there"
- "The next move for your brand."
- "We build your brand from strategy to launch with identity, websites, packaging, campaigns and whatever else the mission calls for."
- "01 — Brand & Identity"
- "02 — Digital Experience"
- "03 — Packaging & Print"
- "04 — Campaigns & Content"
- Gambar game: "Papertrail Prime TOWN" / "OFF-ROAD BUGGY GAME"
- "A distinctive identity."
- "We've built brands people notice. Here's a small sample."
- Nama logo: "Nike Air Max 95 x LEGO® Collection", "Superhero JJ Kids", "Loaded Movement", "Messado", "PigWings", "Atriis Technologies", "CROKIT", "Kingdom Elixir"
- "Tell us what's next."
- "Start Here"
- "What are you planning?"
- "Project budget ($)"
- "Ideal launch timing?"
- "Brand & Identity"
- "5K"
- "1 month"
- Footer: "hello@papertrailprime.example"
- "Home" / "Case-studies" / "Studio" / "Services" / "Monthly Retainer" / "Insights" / "Ideas" / "Official Framer Expert" / "Stripe Climate" / "Maelon.co" / "Privacy Policy" / "Terms of Service" / "Cookie Settings"
- "Insight"
- "Design, branding, and the thinking behind the work."
- "Useful ideas. Unsubscribe anytime."
- "Your email"
- "Whatsapp" / "X/Twitter" / "Linkedin" / "Instagram" / "Email"
- "Online"
- "Papertrail Prime Independent by design."
- "Brand strategy, identity, and digital design for businesses ready for their next chapter."
- "Based on Vancouver Island. Working worldwide."
- "7:24:53 PM"
- "Vancouver Island · Pacific time"
- "Whatsapp us!"

## 8. Animasi

- Load: load pertama menampilkan layar abu pucat kosong, lalu konten muncul — fade-in saat load.
- Scroll: konten slide/fade in saat halaman di-scroll ke bawah dan ke atas.
- Hover "Start a project" 2×: bayangan lembut muncul (hover state, tanpa gerakan).
- Hover "MENU" 2×: tidak ada perubahan.
- Live: jam footer tick per detik ("7:24:53 PM", kemudian "7:25:56 PM").
- Teks melingkar "SCROLL TO ENTER • Papertrail Prime TOWN •" terlihat sebagai cincin STATIS di screenshot; rotasi tidak terkonfirmasi dari stills.
- Tidak ada durasi animasi yang terukur dari observasi browser — semua durasi "tidak tercatat".

### 8A. Animasi per baris

1. Load — layar abu pucat kosong lalu konten muncul (fade-in) — Terverifikasi — tidak tercatat — Fade-in saat load
2. Scroll — konten slide/fade in saat scroll naik-turun — Terverifikasi — tidak tercatat — Konten muncul saat masuk view
3. Hover "Start a project" — bayangan lembut muncul (hover state, tanpa gerakan) — BELUM — tidak tercatat — Di-hover 2×, hasil sama
4. Hover "MENU" — tidak ada perubahan — BELUM — tidak tercatat — Di-hover 2×, tidak ada perubahan
5. Live — jam footer tick per detik (7:24:53 PM→7:25:56 PM) — Terverifikasi — tidak tercatat — Jam JS nyata, tick per detik

Terverifikasi: 3 animasi. BELUM: 2 animasi.

## 9. Halaman kedua

- Halaman kedua: https://papertrailprime.example — dibuka sebagai second view di file yang sama.
- Isi halaman kedua (verbatim dari screenshot):
  - "Client impact" / "$100M+"
  - "Projects built" / "840+"
  - "Happy clients" / "100+"
  - "Case studies" / "15"
  - "Brands, websites, and campaigns made to lead, not blend in."
  - H1: "A closer look at the ideas, identities, and digital experiences built to find their position, sharpen their story, and perform where it matters."
  - "Let's talk" pada tombol lime-green, dengan gambar gunung berkabut besar di bawahnya.
- "Let's talk" adalah tombol; tidak ada halaman ketiga yang dibuka.
- Tidak ada halaman lain yang dibuka.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Teks melingkar "SCROLL TO ENTER • Papertrail Prime TOWN •" terlihat sebagai cincin STATIS di screenshot — rotasi TIDAK terkonfirmasi dari stills. Menurut CSS, cincin itu berputar (`ttSpin 22s linear infinite`) — nilai terminal-only, dicatat di section INSPEKSI TERMINAL pada prompt final, BUKAN baris §8A; di build cincin tampil statis. Kedua catatan ini dicatat apa adanya, jangan direkonsiliasi.
- Jam footer adalah jam JS nyata yang tick per detik (zona Vancouver Island / Pacific time); di build jam JS nyata tick per detik.
- Form kontak TIDAK diisi — di build form tampil statis (label saja); "5K" dan "1 month" adalah placeholder form, bukan harga.
- "Presentation mode" di top bar dibangun sebagai teks.
- Cross-check curl: "Superhero JJ Kids" 0× dan "$100M+" 0× di HTML (JS-rendered) — observasi screenshot berlaku.
- Foto/gambar asli (gambar game, gambar gunung berkabut, logo) adalah aset gambar; di build memakai placeholder berlabel "[GAMBAR] ...".
- Gerakan Terverifikasi di build (fade-in load, slide/fade in saat scroll) diimplementasikan dengan durasi stand-in — durasi asli "tidak tercatat" di §8A, jadi nilai durasi di build adalah stand-in yang diungkap di sini dan di laporan-beda, bukan nilai terukur situs: fade-in load 0,6 detik, slide/fade in saat scroll 0,6 detik.
- Nilai terminal lain yang terukur tapi BUKAN baris §8A: grain overlay `tgrain 1s steps(10) infinite`, dot "Live world" `ttPulse 2.2s` + `ttBlink 1.4s` — hanya tercatat di section INSPEKSI TERMINAL pada prompt final, tidak dipakai sebagai durasi build.
- Tidak ada harga layanan (hanya placeholder form "5K"); tidak ada video yang terlihat diputar.

## 12. Yang TIDAK direplika / tidak teramati

- Strip cookie kecil kanan bawah: "We use cookies to improve your visit. Read our Cookie Policy." / "Okay" — tidak diklik; teksnya hanya di sini, TIDAK dibangun.
- Tidak ada cookie modal yang menutupi halaman, tidak ada pop-up newsletter, tidak ada chat widget yang terlihat di screenshot; tidak ada yang dibangun.
- Halaman eksternal apa pun dari tautan footer — tidak dibuka dan tidak dibangun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 855.410 byte. Situs Framer — TIDAK ADA file CSS eksternal; semua CSS ada di blok `<style>` inline. File mentah hanya di /tmp dan sudah dihapus setelah selesai. Tidak ada retry, tidak ada commit.

- Durasi/easing (dari `<style>` inline): hanya 1 deklarasi `animation` generik (`animation:none!important` untuk reduced-motion) di luar keyframes kustom; transisi yang terukur: `transition:color .1s`, `color .15s`, `transform .16s cubic-bezier(.2,.8,.2,1)` + `box-shadow .16s ease` (tombol mainan `.tt-x`, bukan tombol utama), `opacity .35s ease-out` (canvas grain). Daftar waktu mentah lain (`.16s`, `5s`, `3s`, `6s`, `8s`, `.1s`, `1s`, `2s`, `7s`, `.15s`) berasal dari token Framer/JS dan TIDAK dipetakan ke baris §8A mana pun tanpa bukti selector.
- Easing: `cubic-bezier(.2,.8,.2,1)`, `cubic-bezier(.44,0,.56,1)`, `linear`, `ease`.
- @keyframes (4, semua di `<style>` inline):
  - `tgrain` — translate3d acak 0–100% (grain overlay); dipakai: `animation:tgrain 1s steps(10) infinite` pada `<canvas>` `.tgr`.
  - `ttPulse` — scale(1)→scale(1.9), opacity .5→0; dipakai: `animation:ttPulse 2.2s cubic-bezier(.2,.8,.2,1) infinite` (dot hijau "Live world").
  - `ttBlink` — opacity 1→.25→1; dipakai: `animation:ttBlink 1.4s ease-in-out infinite` (dot yang sama).
  - `ttSpin` — `to{transform:rotate(360deg)}`; dipakai: `animation:ttSpin 22s linear infinite` pada `<g>` cincin teks melingkar "SCROLL TO ENTER • Papertrail Prime TOWN •" (transform-origin 100px 100px).
- Font: `Geist Variable` (utama, H1), `Geist`, `Geist Mono` / `Geist Mono Variable`, `IBM Plex Mono`, `Inter` (fallback Framer). `@font-face` 86 entri (Geist/Geist Mono/IBM Plex Mono/Inter, Google Fonts + framerusercontent.com).
- Warna (token Framer, dari inline style): hijau gelap `rgb(4, 45, 34)` = `#042d22`; lime `rgb(215, 254, 152)` = `#d7fe98` (juga `#d7fe98` di CSS, `#ffffffe0`-ish); off-white `rgb(245, 245, 245)` = `#f5f5f5`; teks `rgb(8, 8, 8)`; abu `rgb(52, 52, 52)`, `rgb(116, 115, 115)`; body background `rgb(0, 0, 0)`. Hex lain di CSS: `#000`, `#fff`, `#666`, `#555`, `#999`, `#293c35`, `#d6d4c2`, `#f8f6ec`, `#ecebdf`.
- Breakpoint media query: `min-width:1200px`, `810px–1199.98px`, `max-width:809.98px` (juga bentuk `(max-width:1199px) and (min-width:810px)` / `(max-width:809px) and (min-width:0)`); `prefers-color-scheme:dark`; `prefers-reduced-motion: reduce`.
- Border-radius: `13px` (tombol `.tt-x-face`), `14px` (focus), `7px`/`8px` (form), `6px` (tombol cookie `#191919`).
- Ukuran teks: H1 `<h1 class="framer-text">` — span `30px`, kata "unmistakable." `35px`, line-height 120%, font-weight 400; body/default Framer `16px`; label kecil `11px`–`15px`; `12px`/`14px`/`18px`/`19px`/`24px` di CSS.
- Class H1/container/grid: H1 `class="framer-text"` (2× di HTML, varian breakpoint); container `framer-*-container` (puluhan, hash Framer); grid tidak bernama semantik; `.tt-pin` (sticky, `height:100vh/100svh`, `perspective:1800px`) membungkus section game Papertrail Prime Town.
- Inline style pada elemen kunci: elemen-elemen Framer appear berstatus awal `opacity:0.001;transform:translateY(150px)` (juga `translateY(70px)`/`translateY(26px)`/`translateY(10px)` pada potongan lain) — state awal animasi masuk; durasi animasi masuknya TIDAK ada di CSS, melainkan di JS bundle Framer Motion (tidak di-download, di luar cakupan inspeksi terminal ini). Jam footer = komponen Framer `data-framer-name="Current Time"`, atribut `Vancouver (PST/PDT)`; tidak ada `setInterval`/durasi tick di CSS/HTML inline.
- CATATAN PEMETAAN §8A (586 = 3/5, TERPETAKAN: 0 baris):
  - (a) load — fade-in — tidak terpetakan. State awal `opacity:0.001` + `translateY(150px)` memang ada di inline style, tapi durasi/easing fade-in-nya tidak tertulis di CSS mana pun (Framer Motion JS).
  - (b) scroll — slide/fade in — tidak terpetakan. Mekanisme sama dengan (a) (Framer appear, durasi di JS bundle).
  - (c) hover "Start a project" — bayangan lembut — tidak terpetakan. Tidak ada aturan `:hover` dengan `box-shadow` untuk tombol ini di CSS; satu-satunya transisi `box-shadow .16s ease` milik `.tt-x` (tombol mainan Papertrail Prime Town), bukan tombol "Start a project". Aturan hover generik Framer hanya mengubah warna link (`transition:color .1s`).
  - (d) hover "MENU" — tidak ada perubahan — tidak terpetakan (konsisten: tidak ada aturan hover untuk MENU di CSS).
  - (e) live — jam footer tick per detik — tidak terpetakan. Jam adalah komponen JS Framer; tidak ada durasi/interval di CSS. Zona waktu terkonfirmasi dari HTML: Vancouver Island, Pacific time (PST/PDT).
  - Catatan di luar §8A (temuan, BUKAN pemetaan): cincin teks melingkar "SCROLL TO ENTER • Papertrail Prime TOWN •" BERPUTAR menurut kode — `animation:ttSpin 22s linear infinite` (rotate 360deg, 22 detik per putaran, linear, infinite). Laporan browser mencatat rotasi "TIDAK terkonfirmasi" dari stills; kode CSS membuktikan cincin itu dianimasikan rotasi 22s. Bukan baris §8A, hanya dicatat di sini agar tidak hilang. Grain overlay `tgrain 1s steps(10) infinite` juga terukur tapi bukan baris §8A.
