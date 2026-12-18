# Spesifikasi Replika 1:1 — Product Mix / PulsePlay — https://pulseplay.example

Gabungan No. 622 (DPS batch 85, CSSDA; DPS #422). Diobservasi live 28 Nov 2026, browser cloud Environment 1, desktop, halaman dimuat 2× (identik), di-scroll penuh (halaman muat satu viewport; End tidak bergerak lebih jauh), hover 2×, satu halaman kedua dibuka ("All games"). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Kartu cookie kecil di tengah bawah, tidak menutupi halaman, tidak diklik.

## 1. Identitas

- Nama situs: PulsePlay
- URL: https://pulseplay.example
- Jenis: situs demo game bermerek (branded games) — halaman demo satu game (match-3) + halaman kedua daftar game (internal).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; kartu cookie kecil, tidak diklik.

## 2. Struktur

- Bar atas: logo + menu + tombol "Order a game →" + hamburger.
- Baris judul: "← All games" / "PRODUCT MIX" (mono kecil) + H1 "Product Mix" + deskripsi + pil + tombol "Order this game →".
- Kartu game besar: papan match-3 isometrik ungu dengan produk.
- Footer: ikon sosial, pil bahasa "EN", teks operator, alamat (tertutup kartu cookie, §12), copyright, tautan legal.
- Halaman kedua "All games": daftar "Branded games." dengan kartu-kartu game.
- Urutan halaman: bar atas — baris judul — kartu game — footer.

## 3. Warna

- Background navy/ungu sangat gelap; heading besar tebal putih; deskripsi lebih kecil abu-abu; hijau limau hanya sebagai aksen (logo, segitiga di "Play demo"); tombol "Play" lilac/lavender pucat; label kecil mono gaya mesin ketik abu-abu; tombol persegi panjang membulat dengan outline tipis.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- H1 besar tebal putih sans-serif, rata kiri.
- Deskripsi lebih kecil abu-abu sans-serif.
- Label kecil mono gaya mesin ketik abu-abu, huruf kapital.
- Logo "PulsePlay": "brand" putih, "2" hijau limau, "game" putih.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu layar: seluruh halaman, footer termasuk, terlihat dalam satu viewport; tidak ada section di bawah footer.
- Bar atas, lalu baris judul, lalu satu kartu game besar mengisi sebagian besar viewport, lalu footer di bawah.
- Kartu game: papan match-3 isometrik ungu dengan produk (botol hijau, tas ungu, trainer biru, headphone oranye, wajah tersenyum).
- Halaman kedua: tiga kartu per baris.

## 6. Komponen

- Navigasi atas: logo "PulsePlay" (puzzle hijau limau, "brand" putih, "2" hijau limau), link "Branded games", "Expo Games", "QR Promo", "Stickers & Emoji", "AI Studio", "For Agencies", tombol pil outline "Order a game →", tombol hamburger kanan atas.
- Baris judul: "← All games" (pil outline, kiri) / "PRODUCT MIX" (mono kapital kecil abu-abu, kanan).
- H1 "Product Mix" / "Your products in a colourful match-3 game." (abu-abu, kanan H1).
- Pil: "• Puzzle", "• For customers". Tombol, kanan: "Order this game →".
- Kartu game: "• CORPORATE GAME DEMO" (pil kecil), "Product Mix" (besar putih), "Line up three matching products.", divider, "Level 1 of 8", tombol lilac pucat "Play ▶".
- Footer: ikon sosial (YouTube, TikTok, LinkedIn) dalam kotak outline; pil "EN" dengan ikon globe; "PulsePlay is operated by Harbour Lane Limited"; "Headquarters: 7/F, MW Tower, 111 Bonham Strand, Sheung W…" — sisanya tertutup kartu cookie; "©2026 Harbour Lane Limited. All rights reserved"; "Privacy Policy"; "Terms of Use"; "Cookie settings".
- Halaman kedua "All games": bar hijau limau miring tipis di tepi paling atas; "FIND YOUR GAME"; "Branded games." / "For customers. / For colleagues. / For your team."; kartu game (lihat §7).

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Navigasi atas: "PulsePlay" / "Branded games" / "Expo Games" / "QR Promo" / "Stickers & Emoji" / "AI Studio" / "For Agencies" / "Order a game →"
- "← All games" / "PRODUCT MIX"
- H1: "Product Mix" / "Your products in a colourful match-3 game."
- Pil: "• Puzzle" / "• For customers" / tombol "Order this game →"
- Kartu game: "• CORPORATE GAME DEMO" / "Product Mix" / "Line up three matching products." / "Level 1 of 8" / "Play ▶"
- Footer: "EN" / "PulsePlay is operated by Harbour Lane Limited" / "©2026 Harbour Lane Limited. All rights reserved" / "Privacy Policy" / "Terms of Use" / "Cookie settings"
- Halaman kedua "All games": "FIND YOUR GAME" (di satu screenshot kursor menutupi "A", jadi terbaca "FIND YOUR G^ME" — artefak kursor, lihat §11) / "Branded games." / "For customers." / "For colleagues." / "For your team."
- Kartu halaman kedua (6 kartu terlihat):
  - "Product Mix" — "Match products from your brand's collection." — "8 levels", "Puzzle".
  - "Brand Blocks" — "Complete rows of blocks and score points." — "6 levels", "Falling blocks".
  - "Connect the Team" — "Connect the team's stations into one route." — "8 levels", "Puzzle".
  - "Catch the Mood" — "Catch fruit and put your products in play." — "5 levels", "Arcade".
  - "Secret Surprise" — "Match the pairs to reveal a birthday message from the team." — "5 levels", "Memory game".
  - "Team in Orbit" — "Assign tasks to departments and play as a team." — "5 levels", "Quiz".
  - Masing-masing kartu: ilustrasi, judul, deskripsi, tag kecil dan dua tombol ("▶ Play demo" dan "Order this game →").

## 8. Animasi

- Scroll: tidak ada gerakan — seluruh halaman, footer termasuk, terlihat dalam satu viewport. Tidak ada animasi scroll terlihat.
- Hover 1 — "Order this game": teks dan panah berubah lavender/ungu; outline tombol tidak berubah; tidak ada yang lain berubah.
- Hover 2 — "Play ▶" di kartu game: tidak ada perubahan terlihat — tombol lilac pucat tetap sama; hanya kursor berubah jadi pointer. (Game tidak dimulai.)
- Papan match-3 statis di screenshot. Tidak ada animasi teramati di halaman ini.
- Tidak ada durasi animasi yang terukur dari observasi browser — semua baris §8A "tidak tercatat".

### 8A. Daftar per-animasi

1. Hover — "Order this game" — teks + panah berubah lavender/ungu — BELUM — tidak tercatat — Hover state (warna)
2. Hover — "Play ▶" — tanpa perubahan — BELUM — tidak tercatat — Tanpa perubahan terlihat; hanya kursor berubah jadi pointer

Terverifikasi: 0 animasi. BELUM: 2 animasi.

## 9. Halaman kedua

- "All games" — internal: https://pulseplay.example
- Bar hijau limau miring tipis di tepi paling atas.
- "FIND YOUR GAME" / "Branded games." (besar putih tebal, titik hijau limau) / "For customers. / For colleagues. / For your team."
- Tiga kartu per baris; 6 kartu terlihat di screenshot (teks kartu di §7); masing-masing dengan dua tombol ("▶ Play demo" dan "Order this game →").
- Varian kartu cookie kedua muncul di halaman ini (teks §12, tidak diklik).
- Halaman kedua ini dibangun di build sebagai view kedua (klik "← All games"; kembali via "← All games" / logo).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- "FIND YOUR G^ME" adalah artefak kursor menutupi huruf A — teks yang dibangun "FIND YOUR GAME", artefaknya dicatat di sini.
- Game tidak dimainkan — board match-3 dibangun statis (papan produk, tanpa gameplay); tombol "Play ▶" tidak memulai game.
- Kartu cookie kecil di tengah bawah, tidak menutupi halaman — teks kartu hanya §12, tidak dibangun.
- Tidak ada stand-in berdurasi di build ini (tidak ada animasi teramati; tidak ada nilai stand-in yang dinyatakan).
- Tidak ada form yang diisi.

## 12. Yang TIDAK direplika / tidak teramati

- Kartu cookie halaman demo — teks hanya di sini, TIDAK dibangun: "Cookies" / "We use cookies to keep the site working and, with your consent, to measure visits." Tombol: "Cookie settings", "Decline", "Allow statistics" (terakhir hijau limau).
- Kartu cookie halaman "All games" — teks hanya di sini, TIDAK dibangun: "Cookies" / "Essential cookies keep the site working. With your consent, Google Analytics measures visits and Microsoft Clarity records sessions on Expo and QR Promo." Tombol: "Learn more", "Essential only", "Accept statistics".
- Alamat footer "Headquarters: 7/F, MW Tower, 111 Bonham Strand, Sheung W…" — sebagian tertutup kartu cookie, sisanya di belakang kartu dan tidak dikutip → tidak dibangun, jangan dilengkapi.
- Kartu game lain di halaman "All games" di bawah 6 kartu yang terlihat — judulnya tidak dikutip di screenshot mana pun → tidak dibangun.
- Gameplay match-3 — game tidak dimainkan saat observasi; board dibangun statis.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 1.861.836 byte. Tidak ada file .css eksternal sama sekali — semua CSS inline di homepage: 20 blok `<style>`, total 194.476 karakter (blok terbesar 59.622 karakter = token + gaya utama; sisanya gaya per-game: m3, circuit, golf, breaker, word, brand-blocks, display, actions, menu, header, language picker, popups, branding, hero-media, social). H1 kosong (`<h1></h1>`, isi via JS/gambar). Tidak ada `max-w-[...]` / `grid-cols-*`. Inline `style=` 20 atribut, tidak ada yang berisi `transition`. 38 `<script src>`.

- Durasi / easing terukur (semua dari inline CSS): Keyframes (28): `mascot-rise`, `intro-rise`, `match-pop`, `status-glow`, `orbit-card-hit`, `orbit-card-miss`, `orbit-art-turn`, `orbit-art-spark`, `orbit-engine-idle`, `orbit-rocket-launch`, `orbit-art-launch-sparks`, `m3-pop`, `m3-fall`, `m3-swap`, `m3-shake`, `m3-hint`, `cn-flow`, `cn-tap`, `cn-station-pop`, `cn-chip-pop`, `cn-route-glow`, `cn-route-node`, `cn-route-chip`, `form-spin`, `b2g-select-in`, `fd-float`, `fd-spin`, `fd-glow`. Animasi: `intro-rise .45s ease-out both` (`opacity:0; translateY(11px)` → `opacity:1; translateY(0)`); `mascot-rise .5s cubic-bezier(.2,.8,.2,1) both` (`translateY(12px) rotate(-14deg)` → `translateY(0) rotate(-7deg)`); `match-pop .3s ease-out`; `status-glow` (box-shadow `0 0 6px #c5fa591a` ↔ `50% 0 0 12px #c5fa5999`); `orbit-engine-idle .12s / .38s ease-in-out infinite alternate` (`scaleY(.84)` → `scaleY(1.1)`); `orbit-card-hit .34s ease-out`; `orbit-card-miss .36s ease-out`; `orbit-art-turn .55s / .85s ease-out`; `orbit-art-spark .45s ease-out`; `orbit-art-launch-sparks .85s ease-out both`; `m3-pop .32s ease-in forwards`; `m3-fall .23s ease-out`; `m3-swap .18s ease-out`; `m3-shake .26s ease-in-out`; `m3-hint 1s ease-in-out infinite`; `cn-flow .8s linear infinite`; `cn-tap .28s ease-out`; `cn-station-pop .6s ease-out`; `cn-chip-pop .6s ease-out`; `cn-route-glow 2s ease-out both`; `cn-route-node .38s ease-out`; `cn-route-chip .42s ease-out`; `fd-float 2.6s ease-in-out infinite` (`50% translate(0,-4px) rotate(-1deg)`); `fd-spin 1.1s linear infinite`; `fd-glow 2s ease-in-out infinite`; `form-spin 1s linear infinite`; `b2g-select-in .14s ease-out`. Transition-duration props: `.06s` (2×), `var(--m3-clear-time,.40s)`, `var(--m3-swap-time,.24s)`, `var(--m3-fall-time,.30s)`, `.15s`. Transisi umum: dominan `.1s–.18s` (mis. `background .18s, color .18s, border-color .18s, box-shadow .18s, transform .18s`); `opacity .2s`; `opacity .25s ease`; `transform .2s cubic-bezier(.2,.75,.25,1)`; `transform .6s cubic-bezier(.2,.7,.2,1)`; `transform .6s ease`; `transform .3s`; `opacity .12s, transform .2s cubic-bezier(.2,1.7,.3,1)`; `opacity .15s, transform .2s`; `transform .1s, filter .15s`; `transform .24s, border-color .24s, box-shadow .24s`. Cubic-bezier: `(.2,.7,.2,1)`, `(.2,.75,.25,1)`, `(.2,.8,.2,1)`, `(.2,1.7,.3,1)`, `(.42,0,.74,.36)`. Easing keyword: `linear` 39×, `ease` 30×. Hero media: `.hero-media` `1110px × 740px`, `right:-113px; top:-40px`, `background: radial-gradient(ellipse at 65% 55%, #38214f88, transparent 65%)`; `.hero-art` `transition: opacity .25s ease`, `opacity:0` → `opacity:1` saat `[data-media-state="ready"]`. `prefers-reduced-motion: reduce` menonaktifkan transisi/animasi game (`transition:none!important`, `animation:none!important`).
- Font: `Arial,Helvetica,sans-serif` (body, `:root`), `Georgia,serif`, `monospace`. Tidak ada woff2, tidak ada webfont eksternal.
- Warna token/hex: `:root` `--ink:#171325; --paper:#f7f5ee; --lime:#c5fa59; --pink:#ffab83; --lav:#bba0f5; --orange:#ffad59; --muted:#afa8bf; --surface:#211a33; --line:#ffffff19; --accent:var(--lime); --accent-ink:#18200e`; `#c5f75b` 45× (varian lime), `#c5fa59` 4×, `#f7f5f0` 18×, `#f8f5ed` 7×, `#171325` 6×, `#211b30`/`#211a33`, `#b8a2e5`, `#8cdbef`, `#d49aba`, `#739036`, `#63763c`, `#191225`, `#151120`.
- Breakpoint: `max-width:380px / 420px / 480px / 500px / 600px / 680px / 900px / 1100px`; `max-width:500px and max-height:620px`; `max-width:600px and max-height:620px`; `min-width:500px and max-height:480px`; `(hover:hover) and (pointer:fine)`; `prefers-reduced-motion`.
- Radius: `11px` (16×, `--action-radius:11px`), `12px` (13×), `10px` (13×), `50%` (10×), `13px`/`14px` (10×), `15px` (8×), `20px` (8×), `17px`, `7px`.
- Font-size: `11px` (76×), `9px` (64×), `12px` (64×), `10px` (64×), `13px` (37×), `8px` (36×), `14px` (26×), `16px` (11×), `34px`/`30px`/`27px`/`26px`/`23px` (judul).
- CATATAN PEMETAAN §8A: TIDAK ADA baris Terverifikasi (0/2) — semua nilai di atas = kandidat/terminal-only. Catatan: halaman ini adalah halaman game PulsePlay (bukan landing biasa); animasi terbanyak adalah animasi per-game (orbit/match-3/circuit/dll), bukan animasi halaman.
