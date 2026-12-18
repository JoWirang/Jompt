# Prompt Replika 1:1 — Cinder Press Craft — https://cinderpresscraft.example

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
9. Halaman kedua yang eksternal didokumentasikan saja (URL), TIDAK dibangun. Halaman kedua internal (dialog CONTACTS, URL sama) didokumentasikan di §9 dan dibangun sebagai second view (dialog) di file yang sama.

# Spesifikasi Replika 1:1 — Cinder Press Craft — https://cinderpresscraft.example

Gabungan No. 588 (DPS batch 78, CSSDA; DPS #388). Diobservasi live 28 Nov 2026 (laporan inspeksi batch 78; keputusan §8A 28 Nov ~05:54 Makkah), browser cloud, desktop, homepage dimuat 2×, di-scroll atas–bawah, hover 2×, reload 1×, second view dibuka (klik "CONTACTS", dialog pager, URL sama). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie modal yang terlihat.

## 1. Identitas

- Nama situs: Cinder Press Craft (cinderpresscraft.example).
- URL: https://cinderpresscraft.example
- Jenis: situs portofolio personal interaktif berbentuk ruangan (kamar dengan TV CRT), satu view tetap full-screen + dialog CONTACTS di URL yang sama.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Satu ruangan tetap full-screen; TIDAK ada scroll vertikal normal.
- TV CRT di tengah; nama terhalang di kiri atas; baris atas tengah berganti kata; "CONTACTS" / "SOUND OFF" kanan atas; jam "BCN" vertikal di tepi kiri; "IP NOTICE" vertikal di tepi kanan; caption tulisan tangan di bawah tengah; "0/18 MEMORIES FOUND ↗" / "EXPLORE THE TV" kanan bawah; "AUTO SEARCH.." / peran kiri bawah.
- Navigasi lewat objek di ruangan (televisi, contacts, memories).
- Urutan halaman: loader auto-search (static TV + nomor channel berputar) — ruangan fade in — dialog CONTACTS (second view, URL sama).

## 3. Warna

- Kayu cokelat gelap, lampu hangat, layar televisi biru pekat, teks kecil abu-abu pucat, caption tulisan tangan.
- Dialog CONTACTS: layar hijau-abu pager.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Teks UI kecil memakai huruf sans-serif biasa.
- Caption bawah tengah memakai huruf tulisan tangan (script).
- Layar TV/pager memakai huruf monospace ala terminal.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Ruangan satu view tetap full-screen, tanpa scroll vertikal.
- TV di tengah; teks-teks kecil di tepi dan sudut layar.
- Dialog CONTACTS menutupi tengah ruangan yang digelapkan.

## 6. Komponen

- Layar TV biru: "PLAY" / "SP" / "CH02".
- Nomor channel di atas ruangan: "CH 07" / "CH 08" / "CH 10" (berubah saat auto-search).
- Baris atas tengah: "OPEN FOR NEW MISSIONS" / "OPEN FOR NEW PROJECTS" / "OPEN FOR NEW QUESTS" / "OPEN FOR NEW WEBSITES" (berganti).
- Jam tepi kiri vertikal: "BCN 03:42:09" (kemudian "03:44:26").
- "IP NOTICE" vertikal di tepi kanan.
- Objek ruangan: tote pink "In art we trust.", buku "MATRIX" dan "MUNCHKIN", buku merah "TOKYO STYLE", bola basket, trainers, kursi, figur kucing.
- Lingkaran putih "FLIP THROUGH THE CHANNELS" muncul di atas TV setelah scroll.
- Dialog CONTACTS: layar pager hijau-abu "EMAIL" / "1/3" / "Cinder Press Craft.sp[terpotong]", "PUT AWAY ×" di bawahnya.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Nama kiri atas terhalang: "D______ N______"
- Baris atas tengah: "OPEN FOR NEW MISSIONS" / "OPEN FOR NEW PROJECTS" / "OPEN FOR NEW QUESTS" / "OPEN FOR NEW WEBSITES"
- Kanan atas: "CONTACTS" / "SOUND OFF"
- Tepi kiri vertikal: "BCN 03:42:09" (kemudian "03:44:26")
- Tepi kanan vertikal: "IP NOTICE"
- Layar TV biru: "PLAY" / "SP" / "CH02"
- Nomor channel: "CH 07" / "CH 08" / "CH 10" / "CH 12"
- Kiri bawah: "AUTO SEARCH.." / "CREATIVE LOW_CODE DEVELOPER UX/UI DESIGNER"
- Caption bawah tengah (tulisan tangan, berganti): "Wait, what's that glowing screen?" / "Someone left the TV on." / "One more look around, then the TV." / "I could stay here all evening."
- Kanan bawah: "0/18 MEMORIES FOUND ↗" / "EXPLORE THE TV"
- Objek ruangan: tote "In art we trust.", buku "MATRIX", buku "MUNCHKIN", buku merah "TOKYO STYLE", bola basket, trainers, kursi, figur kucing
- Lingkaran putih: "FLIP THROUGH THE CHANNELS"
- Dialog CONTACTS: "EMAIL" / "1/3" / "Cinder Press Craft.sp[terpotong]" / "PUT AWAY ×"

## 8. Animasi

- Load: TV static/noise memenuhi layar, nomor channel berputar (CH 07/08/10/12) di bawah "AUTO SEARCH..", lalu ruangan fade in.
- Live: jam "BCN" tepi kiri tick per detik (03:42:09→03:44:26).
- Live: baris atas tengah "OPEN FOR NEW …" ganti kata (MISSIONS / PROJECTS / QUESTS / WEBSITES).
- Hover objek ruangan 2×: caption tulisan tangan bawah tengah berganti per objek (swap teks instan).
- Scroll TV: lingkaran putih "FLIP THROUGH THE CHANNELS" muncul di atas TV.
- Hover "CONTACTS" dan "MEMORIES FOUND" 2×: tidak ada perubahan warna.
- Tidak ada durasi animasi yang terukur dari observasi browser — semua durasi "tidak tercatat", kecuali yang terisi dari inspeksi terminal di §8A.

### 8A. Animasi per baris

1. Load — TV static/noise + nomor channel berputar (CH 07/08/10/12) di bawah "AUTO SEARCH..", lalu ruangan fade in — Terverifikasi — loader fade 0.45 detik ease; static mtRoll 3.2 detik linear infinite, mtFlicker 2.6 detik steps(1), mtJitter 4 detik steps(1) — Static TV + channel berputar saat load, ruangan fade in
2. Live — jam "BCN" tepi kiri tick per detik (03:42:09→03:44:26) — Terverifikasi — tidak tercatat — Jam JS nyata, tick per detik
3. Live — baris atas tengah "OPEN FOR NEW …" ganti kata (MISSIONS/PROJECTS/QUESTS/WEBSITES) — Terverifikasi — 0.38 detik steps(1) — Kata berganti dengan glitch
4. Hover objek ruangan — caption tulisan tangan bawah tengah berganti per objek — BELUM — tidak tercatat — Swap teks instan
5. Scroll TV — lingkaran putih "FLIP THROUGH THE CHANNELS" muncul — BELUM — tidak tercatat — Kemunculan lingkaran saat scroll
6. Hover "CONTACTS" / "MEMORIES FOUND" — tidak ada perubahan — BELUM — tidak tercatat — Di-hover 2×, tidak ada perubahan

Terverifikasi: 3 animasi. BELUM: 3 animasi.

## 9. Halaman kedua

- Second view: klik "CONTACTS" membuka dialog pager besar di tengah ruangan yang digelapkan, URL sama (bukan navigasi).
- Isi dialog (verbatim): layar hijau-abu "EMAIL" / "1/3" / "Cinder Press Craft.sp[terpotong]", dengan "PUT AWAY ×" di bawahnya (menutup dialog).
- Klik "Check out the project" (01/05) dilaporkan tertutup — tautan itu tersembunyi sampai televisi dijelajahi; halaman proyek TIDAK teramati dan TIDAK dibangun (§12).
- Tidak ada halaman lain yang dibuka.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- PARTIAL: halaman proyek TIDAK teramati (tautan tertutup sampai TV dijelajahi) — dicatat di §12.
- TIDAK ADA H1 polos — nama terhalang "D______ N______" (§12), JANGAN dilengkapi.
- Email di dialog CONTACTS terpotong: "Cinder Press Craft.sp[terpotong]" (§12), JANGAN dilengkapi.
- "0/18 MEMORIES FOUND" adalah teks state (0/18) — dibangun sebagai teks, bukan counter live.
- Ruangan adalah satu view tetap full-screen; TIDAK ada scroll vertikal.
- Jam "BCN" adalah jam JS nyata yang tick per detik; di build jam JS nyata tick per detik (zona Barcelona).
- KONFLIK observasi-vs-kode: CSS memiliki `.memories:hover` translateY(-3px) 0,3 detik + `.topright a:hover` opacity 0,7, tapi observasi browser tidak melihat perubahan pada "CONTACTS"/"MEMORIES FOUND". Baris §8A (f) tetap BELUM; durasi CSS itu TIDAK dipetakan ke §8A dan hanya tercatat di section INSPEKSI TERMINAL pada prompt final. Kedua catatan dicatat apa adanya, jangan direkonsiliasi.
- Nilai terminal-only (terukur di CSS, BUKAN isi kolom Durasi §8A — kolom §8A baris (d) dan (e) tetap "tidak tercatat"): transisi huruf caption `.thought` 0,35 detik (masuk) / 0,2 detik (keluar); lingkaran `.tag` fade 0,35 detik + teks membesar 0,45 detik. Nilai-nilai ini hanya tercatat di section INSPEKSI TERMINAL pada prompt final, tidak dipakai sebagai durasi build.
- Interval pergantian nomor channel (CH 07→08→10→12) dan interval ganti kata baris atas adalah JS — tidak terukur dari CSS; di build memakai interval stand-in yang diungkap di sini dan di laporan-beda: channel berganti tiap 0,6 detik, kata atas berganti tiap 4 detik.
- Pemetaan objek ruangan ke caption spesifik TIDAK tercatat di laporan — di build, hover atas objek mana pun mengganti caption ke caption berikutnya dari empat caption yang teramati, secara instan (tanpa transisi); perilaku urutan ini adalah stand-in, diungkap di sini dan di laporan-beda.
- Layar TV adalah layar biru statis di screenshot; tidak ada video yang terlihat diputar — di build TV memakai placeholder berlabel, tanpa pemutaran.
- Objek ruangan dibangun sebagai daftar objek berlabel, bukan gambar asli.

## 12. Yang TIDAK direplika / tidak teramati

- Halaman proyek (tautan "Check out the project" 01/05 tertutup) — tidak teramati dan tidak dibangun.
- Nama lengkap di kiri atas — terhalang "D______ N______"; tidak dilengkapi.
- Email lengkap di dialog CONTACTS — terpotong "Cinder Press Craft.sp[terpotong]"; tidak dilengkapi.
- Tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
- Tidak ada harga, tanggal, atau teks cookie yang teramati.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 5.852 byte (aplikasi JS penuh, SSR kosong — konsisten dengan cross-check laporan: SEMUA string 0× di HTML). CSS: 5 file — `tilda-grid-3.0.min.css` (642 byte), `tilda-blocks-page394220709.min.css` (2.339 byte), `fonts-tildasans.css` (226 byte), Google Fonts css2 (Inter 300/400/500, Gochi Hand, Space Grotesk 400/500/700, VT323 — 12.902 byte), `site.css` dari `dnv0811-art.github.io/dn-room-assets/site.css` (66.928 byte, HTTP 200 — file utama, semua animasi ruangan ada di sini). Tidak ada `<style>` inline. Homepage HTML hanya 5.852 byte. File mentah hanya di /tmp dan sudah dihapus setelah selesai. Tidak ada retry, tidak ada commit.

- Durasi (transition/animation, dari `site.css`): transisi dominan `.2s`–`.95s`: `opacity .5s ease`, `opacity .45s ease` (`#loader`), `opacity .35s ease`, `transform .35s cubic-bezier(.2,.9,.3,1.3)`, `transform .4s cubic-bezier(.2,.9,.3,1.4)`, `transform .3s ease`, `transform .95s cubic-bezier(.55,0,.25,1), opacity .25s ease .8s` (`.mem-fly`), `transform .8s cubic-bezier(.2,.9,.3,1.15) 1.15s`, `transform .75s cubic-bezier(.2,.9,.3,1.1)`, `opacity .25s ease`, `transform .6s cubic-bezier(.2,.9,.3,1) .35s`, `color 1.6s ease` (nama emas), `opacity 1.2s ease .2s`. Animasi: `uiOn .7s cubic-bezier(.2,.7,.2,1) calc(var(--i) * .05s) backwards`; `pulse 2.4s ease-in-out infinite`; `memLand .7s cubic-bezier(.2,.9,.3,1.5)`; `bump .9s cubic-bezier(.2,.8,.2,1)`; `swapGlitch .38s steps(1)`; `wave 1.6s ease-in-out infinite` (delay `-.4s` pada `.w2`); `vhs .5s steps(1)`; `develop 2.6s ease-out .55s both`; `objFloat 5.5s ease-in-out infinite`; `spinDisc 14s linear infinite`; `mtJitter 4s steps(1) infinite`; `mtRoll 3.2s linear infinite`; `mtFlicker 2.6s steps(1) infinite`; `letterPop 1.1s cubic-bezier(.2,.9,.25,1.3)`; `goldShine 3.2s linear infinite`; `stickWob 1.7s ease-in-out`; `tipWob 1.6s ease-in-out 1.45s`; `pagerBuzz .5s linear 2`; `pgScroll 6s linear infinite alternate`; `pgBlink 1s steps(1) infinite`; `pgLed .5s steps(1) 6`.
- Easing: `ease` (55×), `linear` (27×), `ease-in-out` (8×), `steps(1)` (6×), `cubic-bezier(.2,.8,.2,1)`, `cubic-bezier(.2,.9,.3,1.3)`, `cubic-bezier(.55,0,.25,1)`, `cubic-bezier(.2,.7,.2,1)`, `ease-out`.
- @keyframes (21): `uiOn` (opacity 0→1), `pulse` (opacity 1→.25→1), `memLand` (scale 1.5 rotate -12deg → none), `bump` (translateY -4px + warna accent), `swapGlitch` (clip-path + text-shadow geser, glitch), `wave` (opacity 1→.35→1), `vhs` (translate + clip-path inset + text-shadow merah/biru — efek VHS), `develop` (opacity 1→0, background #3a2c20→#6a5236 — foto polaroid "develop"), `objFloat` (translateY 0→-7px rotate -1.5deg→1deg), `spinDisc` (`to{rotate:360deg}`), `mtRoll` (background-position 0 100%→0 -200%), `mtFlicker` (opacity .9–1), `mtJitter` (translateX ±2px), `letterPop` (translateY -.8em scale 2.2 rotate -14deg, blur 3px → none), `goldShine` (background-position 100%→-150%), `stickWob`, `tipWob`, `pagerBuzz`, `pgScroll` (translateX 0→var(--scroll, 0)), `pgBlink` (opacity 0 di 50%), `pgLed` (opacity 1 di 50%).
- Font: `Inter` (300/400/500, teks UI), `Space Grotesk` (400/500/700), `VT323` (400, teks TV/pager), `Gochi Hand` (400, `--hand: 'Gochi Hand', 'Comic Sans MS', cursive` — caption tulisan tangan). Tidak ada H1 di HTML.
- Warna (token `site.css`): `--bg:#070605`, `--fg:#ffffff`, `--dim:rgba(255,255,255,.55)`, `--accent:#ffcf8a`; kayu/kertas: `#2a1d12`, `#3a2a1c`, `#6b4a2c`, `#f3eee3`, `#f6eedc`, `#e6d8bb`, `#f1e4cc`; emas nama: `#b8852a`, `#f7e3a1`, `#d7a945`, `#fff2c4`, `#f4d785`; merah `#b0321c`; hijau pager `#d4ff8a`; TV `#2015ff`, `#ff8562`.
- Breakpoint media query: Tilda `max-width:1024px`, `max-width:640px`; site.css `max-width:1180px`, `900px`, `700px`, `700px + portrait`, `360px`, `max-height:500px + landscape`, `pointer:coarse`.
- Border-radius: `50%` (dot/status), `2px`/`3px` (kartu/kertas), `6px` (video), `99px`/`999px` (LED/pill), `9% / 12.5%`.
- Ukuran teks: `.thought` (caption) `27px` (24px ≤1180px, 20px ≤700px); `.name` 26px; `.pl-caption h3` 30px; label UI `11px`/`13px`; `.tag` 11px (10px ≤700px); `.status`/tombol `13px`; `17px`/`19px`/`20px`/`24px`/`26px`/`28px`/`30px` tersebar.
- Class H1/container/grid: tidak ada H1; container Tilda `t-container_100`; elemen kunci: `#loader` (preloader), `.mt-screen`/`.mt-roll`/`.mt-glare` (layar TV), `.status .swap` (baris atas), `.thought` (caption bawah tengah), `.tag` (lingkaran kursor), `.memories`, `.topright`, `.pager-layer`/`.pager` (dialog CONTACTS), `.paper-obj` (objek ruangan), `.vhs`.
- Inline style pada elemen kunci: hanya 2 atribut `style` di HTML (`margin:0;` dan kosong) — semua animasi di `site.css` + `site.js` eksternal (JS tidak dibedah; interval pergantian channel dan tick jam BCN tidak ada di CSS).
- CATATAN PEMETAAN §8A (588 = 3/6) — TERPETAKAN: 4 baris (namun hanya 2 baris yang diisi di kolom Durasi §8A; lihat bawah):
  - (a) load — TV static/noise + nomor channel berputar (CH 07/08/10/12) di bawah "AUTO SEARCH..", lalu ruangan fade in — Terverifikasi — TERPETAKAN (bagian static + fade-in), diisi di §8A. Bukti: `#loader{position:fixed;inset:0;z-index:10;background:#040507;transition:opacity .45s ease}` — tirai preloader (layar auto-search) memudar 0.45s ease saat ruangan muncul; efek static TV: `.mt-roll{animation:mtRoll 3.2s linear infinite}`, `.mt-glare`/`.mt-screen` `mtFlicker 2.6s steps(1) infinite` + `mtJitter 4s steps(1) infinite`, dan `.vhs{animation:vhs .5s steps(1)}` (clip-path + text-shadow merah/biru). Interval pergantian nomor channel (CH 07→08→10→12) adalah JS (`site.js`) dan TIDAK terpetakan dari CSS.
  - (b) live — jam "BCN" tepi kiri tick per detik — Terverifikasi — tidak terpetakan. Tidak ada animasi/interval jam di CSS; tick per detik murni JS.
  - (c) live — baris atas tengah "OPEN FOR NEW …" ganti kata (MISSIONS/PROJECTS/QUESTS/WEBSITES) — Terverifikasi — TERPETAKAN (efek pergantiannya), diisi di §8A. Bukti: komentar CSS "the last word quietly swaps every few seconds with a small tape glitch" + `.status .swap.g{animation:swapGlitch .38s steps(1)}` — tiap pergantian kata disertai glitch 0.38s steps(1); pendukung: `.status span{transition:opacity .5s ease}` dan dot status `.status .main::before{animation:pulse 2.4s ease-in-out infinite}` (dot, bukan kata). Jeda antar kata (interval swap) adalah JS, tidak terpetakan.
  - (d) hover objek ruangan — caption tulisan tangan bawah tengah berganti per objek — BELUM (swap teks instan) — TERPETAKAN di terminal, tapi TIDAK diisi di kolom Durasi §8A (terminal-only). Bukti: `.thought` = "character's thoughts, bottom centre", `font-family:var(--hand)` (Gochi Hand) `27px`; `.thought .ch{transition:opacity .35s ease, filter .35s ease, transform .35s cubic-bezier(.2,.8,.2,1)}` (huruf masuk dari blur 6px + translateY(.25em)) dan `.thought.out .ch{transition-duration:.2s}` (huruf keluar, blur 5px, translateY(-.3em)). Status §8A tetap BELUM (observasi: swap instan) — durasi ini adalah transisi huruf caption yang terukur di kode.
  - (e) scroll TV — lingkaran putih "FLIP THROUGH THE CHANNELS" muncul — BELUM (kemunculan) — TERPETAKAN di terminal, tapi TIDAK diisi di kolom Durasi §8A (terminal-only). Bukti: `.tag{position:fixed;width:132px;height:132px;opacity:0;transition:opacity .35s ease}` + `.tag i{transform:scale(.6);transition:transform .45s cubic-bezier(.2,.8,.2,1)}` + `.tag.show{opacity:1}` / `.tag.show i{transform:scale(1)}` — lingkaran muncul dengan fade 0.35s ease dan teks membesar 0.45s cubic-bezier(.2,.8,.2,1).
  - (f) hover "CONTACTS"/"MEMORIES FOUND" — tidak ada perubahan — BELUM — tidak terpetakan, dengan catatan KONFLIK. CSS memiliki `.topright a:hover{opacity:.7}` (CONTACTS ada di `.topright`) dan `.memories:hover{transform:translateY(-3px)}` dengan `transition:transform .3s ease` (+ `.memories:hover .mem-pic img{transform:rotate(-8deg) scale(1.12)}`). Observasi browser tidak melihat perubahan — durasi ini TIDAK dipetakan ke baris (f); konflik diserahkan ke Moy/Jo.
  - Nilai lain yang terukur tapi BUKAN baris §8A: `objFloat 5.5s ease-in-out infinite` + `spinDisc 14s linear infinite` (objek ruangan melayang/berputar), `develop 2.6s ease-out .55s both` (foto polaroid), `letterPop 1.1s`, `goldShine 3.2s linear infinite` (nama emas), `pgScroll 6s linear infinite alternate` + `pgBlink 1s steps(1) infinite` + `pgLed .5s steps(1) 6` (pager CONTACTS), `uiOn .7s` (UI masuk setelah preloader, stagger `calc(var(--i) * .05s)`).
