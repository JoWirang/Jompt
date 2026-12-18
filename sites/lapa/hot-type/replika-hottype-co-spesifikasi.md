# Spesifikasi Replika 1:1 — Kopi Senja 25 — https://kopisenja25.example

Gabungan No. 1080 (DPS batch 176, Lapa; 200-Tambahan-2 #80). PARTIAL grup cookie #42. Diobservasi live 29 Nov 2026, browser cloud Environment 1, desktop, load 1x SAJA — observasi DIHENTIKAN di dialog cookie (tanpa load 2, tanpa scroll, tanpa hover, tanpa halaman kedua, tanpa reload final). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada tombol cookie yang diklik. Durasi visual tidak diukur di observasi browser; nilai terukur hanya dari inspeksi terminal (lihat section INSPEKSI TERMINAL di bawah).

## 1. Identitas

- Nama situs: Kopi Senja 25
- URL: https://kopisenja25.example
- Jenis: situs toko / katalog font (type foundry).
- Bahasa: Inggris.

## 2. Struktur

- Bar merah di atas (top bar).
- Header / navigasi: "DOWNLOAD TEST FONTS", "Fonts", "WIP", "Test Fonts", "Projects", "About", "Account".
- Homepage: kolase spesimen huruf sangat besar — "TRANSFORM YOUR LIFE BUY", "Strata Grotesk", "Ember HEAT 2021", "SHI" (fragmen label kuning/hitam), "aa aaa aal m", "Ember" — sebagian tersembunyi di balik panel cookie dan amplop newsletter (lihat §11).
- Dialog cookie panel hitam full-height di kiri (~1/4 lebar) + amplop newsletter merah di tengah menutupi homepage — TIDAK dibangun (teksnya §12 saja).
- TIDAK ADA halaman kedua (observasi dihentikan; halaman kedua tidak dibuka).
- Urutan halaman (yang tertangkap): top bar merah — navigasi — kolase spesimen huruf.

## 3. Warna

- Bar atas merah; latar utama abu-abu; panel kiri hitam.
- Spesimen huruf hitam sangat besar dengan gaya campuran — biasa, miring, tebal, dan dekoratif — dengan kartu spesimen warna terang yang saling tumpang tindih (kuning, hijau, oranye, biru, dan cokelat muda).
- Amplop newsletter merah miring di tengah (tidak dibangun).
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di bawah.

## 4. Tipografi

- Spesimen huruf sangat besar dalam gaya campuran — biasa, miring, tebal, dan dekoratif.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di bawah.

## 5. Layout

- Panel hitam full-height di kiri (~1/4 lebar) menutupi sebagian homepage (tidak dibangun).
- Area utama abu-abu dengan kolase spesimen huruf besar yang saling tumpang tindih; amplop merah miring di tengah menutupi sebagian konten (tidak dibangun).
- Hanya ukuran desktop yang dicek (lihat §10); itu pun hanya load 1 tanpa scroll.

## 6. Komponen

- Navigasi: "DOWNLOAD TEST FONTS", "Fonts", "WIP", "Test Fonts", "Projects", "About", "Account".
- Kolase homepage (yang tertangkap): "TRANSFORM YOUR LIFE BUY", "Strata Grotesk", "Ember HEAT 2021", "SHI" (bagian dari label kuning/hitam, terpotong), "aa aaa aal m" (spesimen huruf besar, sebagian tersembunyi di balik amplop newsletter dan panel cookie), "Ember".
- Capture pertama (sebelum dialog terisi): panel kiri hitam dengan kotak-kotak garis luar putih kosong dan pil putih, bar merah di atas, area utama abu-abu — tidak ada teks yang terbaca.
- TIDAK ADA halaman kedua.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot (hanya yang tertangkap di load 1):

- Capture pertama: tidak ada teks yang terbaca — panel kiri hitam dengan kotak garis luar putih kosong dan pil putih, bar merah di atas, area utama abu-abu.
- Load 1, capture kedua: "DOWNLOAD TEST FONTS" / "Fonts" / "WIP" / "Test Fonts" / "Projects" / "About" / "Account" / "TRANSFORM YOUR LIFE BUY" / "Strata Grotesk" / "Ember HEAT 2021" / "SHI" (bagian dari label kuning/hitam, terpotong) / "aa aaa aal m" (spesimen huruf besar, sebagian tersembunyi di balik amplop newsletter dan panel cookie) / "Ember".
- Sebagian besar kolase huruf homepage tersembunyi di balik panel cookie di kiri dan amplop newsletter merah di tengah.

## 8. Animasi

- Dialog cookie dan amplop newsletter muncul (kotak kosong di capture pertama, lalu panel cookie + amplop merah tampil): kemunculan dialog tanpa gerak slide/fade tertangkap (BELUM, r1).
- Hover / scroll elemen homepage apa pun: tidak diuji — observasi dihentikan di dialog cookie (BELUM, r2).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load | Dialog cookie dan amplop newsletter | Kotak kosong di capture pertama, lalu panel cookie dan amplop merah muncul | BELUM | tidak tercatat | Kemunculan dialog / loading, tanpa gerak slide atau fade tertangkap |
| 2 | Hover, scroll | Elemen homepage apa pun | Tidak diuji | BELUM | tidak tercatat | Tidak ada bukti; observasi dihentikan di dialog cookie, sesuai instruksi |

Terverifikasi: 0 animasi. BELUM: 2 animasi.

## 9. Halaman kedua

- TIDAK ADA halaman kedua — observasi dihentikan di dialog cookie sebelum halaman kedua dibuka. Build hanya berisi homepage (satu view).

## 10. Responsif

- Hanya ukuran desktop yang dicek (itu pun hanya load 1 tanpa scroll). Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- PARTIAL grup cookie #42: dialog cookie panel hitam full-height kiri (~1/4 lebar) + amplop newsletter merah di tengah menutupi homepage; observasi DIHENTIKAN sesuai instruksi (tanpa load 2, tanpa scroll, tanpa hover, tanpa halaman kedua, tanpa reload final).
- Konten yang didraft HANYA yang tertangkap di load 1 (§6–§7). Bagian yang tersembunyi di balik panel/amplop diberi label placeholder yang jujur di build (mis. "[GAMBAR] spesimen huruf — tertutup panel cookie saat observasi") dan didokumentasi di sini.
- "SHI" adalah fragmen label kuning/hitam yang terpotong di tepi capture — dikutip apa adanya, JANGAN dilengkapi.
- "aa aaa aal m" adalah spesimen huruf besar yang sebagian tersembunyi di balik amplop newsletter dan panel cookie.
- Dialog cookie + amplop newsletter TIDAK dibangun (teksnya §12 saja).
- TIDAK ada stand-in berangka di build ini.

## 12. Yang TIDAK direplika / tidak teramati

- Dialog cookie (panel hitam full-height kiri) TIDAK dibangun. Teks verbatim dialog: "This site uses cookies to store information on your computer.", "Some of these cookies are essential, while others help us to improve your experience by providing insights into how the site is being used.", "I Accept Cookies", "I Do Not Accept Cookies", "Necessary Cookies", "Necessary cookies enable core functionality such as page navigation and access to secure areas. The website cannot function properly without these cookies, and can only be disabled by changing your browser preferences.", "Analytics", "A description for Analytics has not been provided.", "Off", "Marketing", "A description for Marketing has not been provided.", "Off", "Preferences", "A description for Preferences has not been provided.", "Off". Tidak ada yang diklik.
- Amplop newsletter merah di tengah TIDAK dibangun. Teks verbatim yang tertangkap: "SUBSCRIBE TO EMBER LETTERS", "Your email", "Submit". Kolom email tidak diisi.
- Scroll, hover, halaman kedua, load 2, dan reload final TIDAK teramati (observasi dihentikan).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~21:30 Makkah (cara Moy: curl homepage + unduh CSS/JS + bedah python3). Homepage HTTP 200, 56.253 B. Cek silang curl parent: Kopi Senja 25 200, 56.213 B, 9x.

- CSS: `/assets/css/main.min.css?v2.7` — 413.438 B, 200 (termasuk Bootstrap + Plyr). JS: `/assets/js/app.min.js?v3.2` — 624.512 B, 200.
- Font: EmberSans-ui, Pivot-ui, StrataMono-ui.
- Warna token: `#fc260e`/`#ff2610` (merah), `#000`, `#fff`, `#00b2ff`, `#ffc107`.
- Breakpoint: 576 / 768 / 992 / 1024 / 1440 / 1920 px.
- Keyframes: `rotating` 2 detik linear infinite, `stickers-spinning` 2 detik linear infinite, `fade-in` 0,3 detik ease-out, `opacityPulse` 1 detik ease-out.
- Dialog cookie dari vendor consent pihak ketiga `consent-widget.min.js` (eksternal); tidak ada aturan "cookie" di main.css (0 sebutan).
- CATATAN PEMETAAN §8A:
  - r1 (dialog cookie + amplop newsletter muncul) = BELUM — TIDAK dipetakan. Newsletter muncul via `setTimeout(..., 8e3)` = **8 detik** setelah load (class `.visible` → `display:flex`) — TAPI tanpa transisi/fade/slide apa pun (display swap instan; `.newsletter__popup` tidak punya transition). Dialog cookie dari script eksternal vendor consent pihak ketiga, tidak ada nilai di file situs. Dialog tanpa gerak tetap dikecualikan §8A. Nilai 8 detik dicatat terminal-only.
  - r2 (hover/scroll elemen apa pun) = BELUM — TIDAK dipetakan. Tidak diuji (observasi dihentikan di dialog cookie). Nilai terminal-only, elemen TIDAK teramati: `.c-badge span` `rotating 2s linear infinite` (paused, jalan saat `:hover` — badge merah fixed kanan); `.js-lottie-test` `stickers-spinning 2s linear infinite` (paused, jalan saat `.is-animating`).
- Terminal-only: newsletter delay 8 detik (display swap instan, tanpa gerak) + badge rotating 2 detik + sticker spinning 2 detik (keduanya elemen tidak teramati, tidak dipetakan).
