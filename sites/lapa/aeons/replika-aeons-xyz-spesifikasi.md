# Spesifikasi Replika 1:1 — Bramble Labs 771

- **URL:** https://bramblelabs771.example
- **JENIS SITUS:** Koleksi artefak digital / NFT onchain
- **Tanggal observasi:** 29 Nov 2026 ~11:54 Makkah (tugas browser 11:32–11:54, cloud Env 1; homepage dimuat 2×, scroll penuh, halaman kedua dibuka, hover 2×, reload akhir 1×)
- **Sumber:** laporan inspeksi batch-125-dps-lapa (laporan-inspeksi-batch-125-dps.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan di luar section INSPEKSI TERMINAL (described, no hex published).

## 1. IDENTITAS

- Nama situs: Bramble Labs 771
- URL: https://bramblelabs771.example
- Jenis situs: Koleksi artefak digital / NFT onchain
- Tanggal observasi: 29 Nov 2026

## 2. PETA SITUS

- Banyak halaman (homepage + halaman eksternal).
- Halaman utama: homepage (https://bramblelabs771.example)
- Halaman kedua: koleksi Bramble Labs 771 di https://bramblelabs771.example — dicapai lewat "VIEW COLLECTION". Halaman ini EKSTERNAL (marketplace Bramble Labs 771), BUKAN halaman internal situs Bramble Labs 771, dan TIDAK dibangun sebagai view internal di replika (lihat §11 dan §12).
- Halaman lain di navigasi (COLLIDE, IMMORTALIZE, SIMULATE, OBSERVE, COLLECT, CONNECT) adalah anchor/section di homepage atau tautan yang perilakunya BELUM TERAMATI satu per satu (tidak diklik satu per satu).

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Background homepage: hitam pekat.
- Teks: putih dan abu-abu pucat.
- Garis grid navigasi: garis titik-titik tipis.
- Hero: orb putih pucat bercahaya, dibungkus awan partikel ungu, biru, cyan, dan magenta yang berputar pelan.
- Tidak ada warna lain yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Kata "Bramble Labs 771" di hero: huruf kapital sangat besar, condensed (sempit).
- Teks body: huruf kapital kecil bergaya mesin ketik (typewriter).
- Navigasi: huruf kapital sempit.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Navigasi atas sticky: tujuh sel (COLLIDE, IMMORTALIZE, SIMULATE, Bramble Labs 771, OBSERVE, COLLECT ↗, CONNECT), dipisah garis grid titik-titik tipis.
- Hero full-screen: orb partikel, kata "Bramble Labs 771", paragraf pengantar, tombol "VIEW COLLECTION".
- Bar statistik tetap di bawah (sticky) sepanjang halaman.
- Section berurutan: lifecycle enam tahap → collide → immortalize (perbandingan mutable vs immortal) → formula fee dinamis → pernyataan journey → footer.
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://bramblelabs771.example)
1. Navigasi atas (tujuh sel)
2. Hero (orb partikel, "Bramble Labs 771", pengantar, "VIEW COLLECTION")
3. Lifecycle / enam tahap
4. Collide
5. Immortalize (perbandingan mutable vs immortal)
6. Formula fee dinamis (immortalization fee)
7. Journey (pernyataan penutup)
8. Footer (navigasi diulang + "© 2049")
9. Bar statistik bawah (sticky, selalu terlihat)

### Halaman kedua — Bramble Labs 771 (eksternal, https://bramblelabs771.example)
1. Koleksi "Bramble Labs 771" (marketplace) — TIDAK dibangun sebagai view internal; datanya hanya dicatat di §12.

## 7. PER SECTION

### 7.1 Navigasi atas
- Teks verbatim, tujuh sel: "COLLIDE", "IMMORTALIZE", "SIMULATE", "Bramble Labs 771", "OBSERVE", "COLLECT ↗", "CONNECT".
- Navigasi tetap di atas saat scroll (sticky).

### 7.2 Hero
- Kata verbatim: "Bramble Labs 771".
- Paragraf pengantar verbatim: "Bramble Labs 771 ARE A COLLECTION OF CELESTIAL, EPHEMERAL ARTIFACTS THAT EMBODY THE FRAGILITY OF LIFE AND THE INEVITABILITY OF DEATH."
- Tombol verbatim: "VIEW COLLECTION".
- Orb: bola bercahaya putih pucat dibungkus awan partikel ungu, biru, cyan, dan magenta yang berputar pelan dan terus bergerak (posisi partikel beda di tiap screenshot).

### 7.3 Bar statistik bawah (sticky)
- Teks verbatim:
  - "SINGULARITY", "01Y:02M:24D:14H AGO"
  - "NEXT EPOCH", "10H:50M:01S"
  - "MINTED", "16,584"
  - "ALIVE", "1,716"
  - "BURNED", "14,868"
  - "IMMORTAL", "1,714"
- Angka "NEXT EPOCH" berdetak turun di tiap capture: "10H:49M:59S", "10H:49M:26S", "10H:48M:19S", "10H:47M:55S", "10H:45M:41S", "10H:43M:28S".
- Bar tetap di bawah sepanjang halaman.

### 7.4 Lifecycle
- Paragraf verbatim: "EVERY RELIC HAS A FINITE AMOUNT OF LIFE, BEING PERMANENTLY DESTROYED WHEN REACHING THE END OF ITS LIFECYCLE, UNLESS COLLIDED WITH OTHER TOKENS TO MERGE & INCREASE LIFESPANS."
- Tahap verbatim:
  - "STAGE 1: NEBULA", "LIFESPAN: 4D"
  - "STAGE 2: PLASMA", "LIFESPAN: 16D"
  - "STAGE 3: GAMMA", "LIFESPAN: 64D"
  - "STAGE 4: SOLSTICE", "LIFESPAN: 256D"
  - "STAGE 5: NEUTRA", "LIFESPAN: 1,024D"
  - "STAGE 6: ZENITH", "LIFESPAN: 2,048D"

### 7.5 Collide
- Paragraf verbatim: "BY COLLIDING TOGETHER, Bramble Labs 771 CAN MERGE TO EXTEND LIFESPANS & UPGRADE THEIR VISUAL METADATA THROUGH SIX STAGES OF LIFE."
- Angka verbatim di section ini:
  - "STAGE 4", "400D LIFESPAN"
  - "STAGE 5", "1800D LIFESPAN"
  - "STAGE 6", "2200D LIFESPAN"
- Angka-angka ini BERBEDA dengan angka lifespan tahap yang sama di section Lifecycle (§7.4) — kontradiksi dicatat dua arah di §11, jangan direkonsiliasi.

### 7.6 Immortalize
- Paragraf verbatim: "AT ANY POINT IN ITS LIFECYCLE, AN RELIC CAN BE IMMORTALIZED, FREEZING ITS METADATA IN SPACE & TIME INDEFINITELY."
- Perbandingan verbatim:
  - "STAGE: 4", "LIFESPAN: 256D", "STATE: MUTABLE"
  - "STAGE: 4", "LIFESPAN: ∞", "STATE: IMMORTAL"

### 7.7 Fee dinamis
- Teks verbatim:
  - "IMMORTALIZING AN RELIC REQUIRES A DYNAMIC FEE - SCALING ITS ABILITY TO IMMORTALIZE WITH ITS STAGE & LIFESPAN."
  - "THE HIGHER THE LIFESPAN & QUANTITY OF IMMORTAL Bramble Labs 771 THAT ALREADY EXIST, THE MORE IT WILL COST TO IMMORTALIZE."
  - "IMMORTALIZATION FEE = BASE FEE [0.001E] X STAGE MULTIPLIER X SCARCITY MULTIPLIER"

### 7.8 Journey
- Pernyataan verbatim: "THE JOURNEY IS SIMPLE: COLLIDE, UPGRADE, SURVIVE, IMMORTALIZE, AND REFLECT ON THE DANCE BETWEEN IMPERMANENCE & ETERNITY, ONCHAIN."

### 7.9 Footer
- Teks verbatim: "© 2049" dan navigasi diulang (COLLIDE, IMMORTALIZE, SIMULATE, Bramble Labs 771, OBSERVE, COLLECT ↗, CONNECT).

## 8. KOMPONEN & INTERAKSI

- Navigasi: sel nav di-hover — latar sel menggelap menjadi abu-abu gelap, teks mencerah (instant swap, §8A r3 BELUM).
- "VIEW COLLECTION": diklik (bukan di-hover) — membuka koleksi Bramble Labs 771 eksternal; perilaku hover-nya BELUM TERAMATI (§8A r4 BELUM).
- Scroll: section muncul saat masuk viewport tanpa fade/slide yang teramati (§8A r5 BELUM).
- Navigasi atas dan bar statistik bawah: tetap di tempat saat scroll (sticky, §8A r6 BELUM).
- Countdown "NEXT EPOCH": berdetak turun tiap detik di observasi browser (§8A r2 Terverifikasi).
- Orb partikel hero: awan partikel terus berputar/bergerak, posisi beda di tiap screenshot (§8A r1 Terverifikasi).
- Tidak ada banner cookie yang terlihat di situs ini; tidak ada yang diklik untuk cookie.

### 8A. Tabel per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Load/idle | Orb partikel hero | Awan partikel terus berputar/bergerak (posisi beda tiap screenshot) | Terverifikasi | tidak tercatat | Gerak kontinu tanpa periode detik; partikel latar particle library 150 partikel, move speed 0,5, opacity anim speed 2, size anim speed 4; orb adalah iframe renderer eksternal dengan velocity=2 — nilai terminal, bukan durasi siklus |
| 2 | Load/idle | Countdown "NEXT EPOCH" | Angka berdetak turun tiap detik | Terverifikasi | tidak tercatat | Countdown live per detik di observasi browser; kode countdown tidak ditemukan di chunk JS terminal (tidak terpetakan dari terminal) — bangun JS countdown nyata tick 1 detik |
| 3 | Hover | Sel navigasi | Latar sel menggelap menjadi abu-abu gelap, teks mencerah | BELUM | tidak tercatat | Instant swap |
| 4 | Hover | Tombol "VIEW COLLECTION" | Tidak dites hover (diklik) | BELUM | tidak tercatat | Dibuka ke Bramble Labs 771 eksternal |
| 5 | Scroll | Konten section | Section muncul saat masuk viewport | BELUM | tidak tercatat | Tanpa fade/slide teramati |
| 6 | Scroll | Navigasi atas + bar statistik bawah | Tetap di tempat saat scroll | BELUM | tidak tercatat | Sticky |

Terdokumentasi: 2 gerakan Terverifikasi. Belum teramati: 4 gerakan/elemen.

## 9. ALUR

1. Load homepage → hero orb partikel + "Bramble Labs 771" + pengantar + "VIEW COLLECTION" → bar statistik bawah (sticky) menampilkan countdown "NEXT EPOCH" yang berdetak.
2. Scroll homepage → Lifecycle (enam tahap) → Collide → Immortalize (mutable vs immortal) → formula fee → Journey → footer "© 2049".
3. Klik "VIEW COLLECTION" → koleksi Bramble Labs 771 eksternal (https://bramblelabs771.example) — halaman marketplace, bukan view internal replika.
4. Alur klik item navigasi lain (COLLIDE, IMMORTALIZE, SIMULATE, OBSERVE, COLLECT, CONNECT): BELUM TERAMATI (tidak diklik satu per satu).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- Tidak ada banner cookie / modal.
- Tidak ada video di halaman yang dikunjungi.
- KONTRADIKSI ANGKA LIFESPAN (dua arah, jangan direkonsiliasi):
  - Arah 1 — section Collide (§7.5): "STAGE 4", "400D LIFESPAN"; "STAGE 5", "1800D LIFESPAN"; "STAGE 6", "2200D LIFESPAN".
  - Arah 2 — section Lifecycle (§7.4): "STAGE 4: SOLSTICE", "LIFESPAN: 256D"; "STAGE 5: NEUTRA", "LIFESPAN: 1,024D"; "STAGE 6: ZENITH", "LIFESPAN: 2,048D".
  - Kedua versi dibangun apa adanya di section masing-masing; jangan samakan angkanya.
- Gambar tahap (stage images) sempat gagal dimuat dan tampil sebagai placeholder broken-image pada capture reload akhir, padahal sudah tampil di load sebelumnya — dicatat apa adanya; replika memakai blok placeholder berlabel, bukan gambar asli.
- Halaman kedua adalah koleksi Bramble Labs 771 EKSTERNAL — bukan halaman internal Bramble Labs 771; tautan "VIEW COLLECTION" dicatat di sini dan datanya hanya di §12, bukan dibangun sebagai view internal.
- "© 2049" verbatim — tahun footer ditulis apa adanya, jangan "diperbaiki" menjadi tahun lain.
- Stand-in di replika: orb partikel dibangun sebagai canvas partikel + bola bercahaya (renderer asli eksternal tidak disalin); gambar tahap memakai blok placeholder berlabel.
- Nilai terminal lain (animasi hourglass 12 detik, animasi Immortalize 12 detik, fade-in 1 detik, pulse 2 detik, shimmer 3 detik, spin 1 detik) adalah nilai CSS terukur, TETAPI baris §8A terkait semuanya TIDAK terisi — nilai-nilai itu TIDAK dipakai sebagai durasi animasi di replika dan TIDAK mengisi §8A. Nilai lengkapnya hanya ada di section INSPEKSI TERMINAL. Khususnya: "12 detik" adalah milik ikon hourglass + section Immortalize, BUKAN orb partikel (§8A r1).

## 12. YANG BELUM PASTI

- Perilaku hover tombol "VIEW COLLECTION": BELUM TERAMATI (diklik, bukan di-hover).
- Perilaku klik item navigasi COLLIDE, IMMORTALIZE, SIMULATE, OBSERVE, COLLECT, CONNECT: BELUM TERAMATI.
- Durasi / easing baris §8A r1–r6: tidak tercatat.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Data marketplace Bramble Labs 771 (halaman kedua eksternal — data live marketplace, BUKAN copy homepage, hanya dicatat di sini, bukan dibangun): "Bramble Labs 771", "1,717 ITEMS", "FLOOR PRICE $4.27", "1D FLOOR % -0.4%", "TOP OFFER $2.12", "24H VOLUME $0.00", "TOTAL VOLUME $273.3K", "LISTED 42 (2.4%)", "OWNERS (UNIQUE) 452 (26.3%)", "BASE", "BY FORGED", "SEP 2025", "5% CREATOR FEE"; item pertama yang terlihat: "relic #3628 $4.27 Last sale $3.92", "relic #14344 $4.28 Last sale $4.82". Harga-harga ini adalah data live marketplace yang berubah-ubah dan bukan bagian dari homepage Bramble Labs 771.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://bramblelabs771.example — dicek terminal 29 Nov 2026, homepage HTTP 200, 41.650 B (cocok cek silang parent: 41.650 B, 2× "Bramble Labs 771").
- Stack: Next.js (Turbopack). 1 file CSS: `/_next/static/chunks/7afe2d4ae844d17f.css` — 200, 72.797 B. JS: 22 chunk diunduh (total 1,5 MB), semua 200.
- Font: `display-condensed` (400, display) + `mono-typewriter` (nav/body) + `var(--font-shori)` = stack monospace (`ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace`). File: `display-condensed-s.p.63e29376.woff2`, `mono-typewriter-s.p.688e74a7.woff2`.
- Warna token: bg `#000000`, teks `#fff`, teks abu `#fff9` (`.text-grey`), `#9ca3af`; aksen partikel `#ffffff`.
- Durasi / easing / keyframes terukur (CSS): `.hourglass{animation:12s cubic-bezier(.25,.46,.45,.94) infinite hourglass}`; `.immortal-left{animation:12s ease-in-out .2s infinite immortalLeft}`, `.immortal-right{animation:12s ease-in-out .2s infinite immortalRight}` (keduanya untuk section Immortalize, bukan orb); `.animate-fade-in{animation:1s cubic-bezier(.16,1,.3,1) fade-in}` — tapi class `animate-fade-in` 0× di homepage HTML (meragukan / tidak terpakai di homepage); `.animate-pulse{animation:2s cubic-bezier(.4,0,.6,1) infinite pulse}`; `.animate-shimmer{animation:3s infinite shimmer}`; `.animate-spin{animation:1s linear infinite spin}`. Breakpoint Tailwind 480/640/768/1024/1280/1536px; radius .25rem/3px/4px/100%.
- Pemetaan ke §8A: r1 particle orb swirl kontinu — TERPETAKAN (kontinu, tanpa periode detik). Bukti mentah: `ParticlesBG` di chunk `f100e74a9b08f546.js` (particle library): `options:{background:{color:"#000000"},particles:{number:{value:150},color:{value:["#ffffff"]},shape:{type:"circle"},opacity:{value:{min:0,max:.6},animation:{enable:!0,speed:2,sync:!1}},size:{value:{min:1,max:1},animation:{enable:!0,speed:4,sync:!1}},move:{enable:!0,speed:.5,direction:"none",random:!0,straight:!1,outMode:"out"}},interactivity:{events:{onHover:{enable:!0,parallax:{enable:!0,force:20,smooth:20}}}}}` — digerakkan `requestAnimationFrame` (engine particle library), jadi gerak kontinu tanpa durasi siklus dalam detik; `speed:.5` adalah satuan particle library, bukan detik. Koreksi penting: orb hero sendiri BUKAN canvas ini — orb adalah iframe di homepage: `src="https://bramblelabs771.example"` (renderer eksternal `relics-renderer.vercel.app`, parameter `velocity=2`). Jangan isi §8A r1 dengan "12 detik" — 12s itu milik ikon hourglass + Immortalize, bukan orb. Nilai yang sah untuk §8A: kontinu (partikel latar speed 0.5 + orb iframe velocity=2). r2 countdown NEXT EPOCH tick per detik — TIDAK TERPETAKAN dari terminal. Kode countdown tidak ditemukan di 22 chunk yang diunduh: 0× "NEXT EPOCH", "SINGULARITY", "MINTED", "ALIVE", "BURNED", "nextEpoch", "countdown" di semua chunk. Komponennya (`GameState`, modul 945684) di-load lazy via Turbopack dan URL chunk-nya tidak tercantum di homepage/RSC — tidak bisa diunduh tanpa browser. Satu-satunya `,1e3)` yang ketemu ada di chunk `441832f0c18b9900.js` dan itu `timeoutManager`/React Query refetch generik — meragukan, bukan countdown situs. Jadi interval 1 detik tetap berdiri di observasi browser saja; terminal tidak mengonfirmasi/membantah.
- Nilai terminal-only (baris BELUM — jangan jadi fill): r3 hover nav: class `hover:bg-white/10` + `hover:text-white` ada di HTML nav; tidak ada durasi transisi spesifik yang terikat ke sel nav di CSS. r4 VIEW COLLECTION: tidak ada aturan hover yang ditemukan. r5 scroll muncul: `.animate-fade-in` 1s ada di CSS tapi 0× dipakai di homepage (lihat atas) — meragukan. r6 sticky: bar nav + bar stats `position:fixed/sticky` di HTML; tanpa durasi.
