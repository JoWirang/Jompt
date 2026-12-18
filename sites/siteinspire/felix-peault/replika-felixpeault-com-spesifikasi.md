# Spesifikasi Replika 1:1 — Henrik Solberg 56 — https://henriksolberg56.example

Gabungan No. 877 (DPS batch 136, SiteInspire; DPS #477). Diobservasi live 29 Nov 2026 ~14:34 +03, browser cloud Env 1, desktop, homepage dimuat 2× (load pertama dan reload) + final reload, scroll penuh atas-bawah, hover 2×, halaman kedua "Series" dibuka. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada cookie yang diklik. FULL — §8A 1/2.

## §1 Ringkasan

- Nama situs: Henrik Solberg 56
- URL: https://henriksolberg56.example
- Jenis: portofolio fotografer / art director / designer.
- Bahasa: Inggris (dengan kata Prancis di dalam foto).
- Tidak ada login gate atau age gate; tidak ada modal/strip cookie yang terlihat.
- Anomali utama: load pertama tanpa foto (gambar pending) dan headline terpotong di tepi bawah; foto di atas setelah kembali ke atas berbeda dari foto di atas pada load 2 (slideshow berwaktu, bukan terpaku posisi scroll); homepage satu viewport, tanpa footer.

## §2 Struktur

Urutan halaman dari atas ke bawah:

- Homepage satu viewport: bidang gradien biru-ke-hijau-ke-pucat; "H" hitam raksasa kiri atas; "S" hitam raksasa kiri bawah; navigasi tengah-kanan "Series ◦ Elsewhere ◦ Info"; satu foto tengah yang berubah (slideshow); headline di bawah foto.
- Tidak ada footer, tidak ada heading lain. Bagian bawah halaman (tombol End) menampilkan komposisi yang sama dengan foto berbeda.
- Halaman kedua: Series — https://henriksolberg56.example — "Henrik Solberg 56 / Photographer, art director and designer working worldwide." / foto tengah kapal terdampar di gurun di bawah pohon miring / "Outskirts of Eden" / "2025" / "Series :" (tebal, di kanan) / lima dot di tengah bawah, dot pertama terisi.

## §3 Warna & Tipografi

- Warna (dalam kata-kata saja, tanpa hex): gradien biru-ke-hijau memudar ke krem pucat; huruf hitam; foto warna penuh.
- Tipografi (dalam kata-kata saja, tanpa nama font): headline sans tebal, kompak, berat; navigasi kecil tebal; huruf monogram hitam raksasa.
- Tidak ada kode hex atau nama font yang dicatat di observasi browser; nilai hex dan font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di bawah.

## §4 Header

- Tidak ada header bar terpisah; navigasi "Series ◦ Elsewhere ◦ Info" di tengah-kanan, dengan pemisah "◦".
- "H" hitam raksasa kiri atas, "S" hitam raksasa kiri bawah (monogram).
- Hover "Series" (2×): kata menjadi lebih berat/tebal dibanding "Elsewhere ◦ Info"; kursor pointer (§8A baris 2, BELUM — tanpa gerak).

## §5 Hero

- Foto tengah yang berubah (slideshow berwaktu, §8A baris 1, Terverifikasi).
- Foto-foto yang terlihat di frame tengah sepanjang sesi: adegan aerial trotoar (orang-orang dengan bayangan panjang, kereta bayi); dua wanita berjalan menjauh melintasi alun-alun cerah; gang sempit cerah dengan satu figur dan tanda "MUSÉE" di gedung; langit-langit botol kaca hijau dilihat dari bawah; pria meregangkan kaki di tembok di samping tanda "HERBAL CLINIC NOW" dengan nomor telepon "555.010.0056"; gedung melengkung berubin pink; struktur merah bertanda "folie R5"; adegan motel gurun dengan tanda "SKY INN" dan "STOP".
- Headline di bawah foto: "Observations of a world in motion and a quest for unordinary moments within the ordinary, captured by Henrik Solberg 56."
- Load 1: belum ada foto terlihat (gambar pending); headline terpotong di tepi bawah: "Observations of a world in motion and a / quest for unordinary moments within the" (§11).
- Hover foto tengah (2×): tidak ada overlay atau label muncul; fotonya sendiri berubah ke slide berikutnya.
- Scroll juga memajukan foto, tetapi perubahan saat idle menunjukkan slideshow ini time-based, bukan hanya ditentukan scroll.

## §6 Section demi section

- Homepage hanya satu komposisi (satu viewport): gradien, monogram F/P, foto tengah slideshow, headline, navigasi. Tidak ada section lain, tidak ada footer.
- Halaman kedua Series: "Henrik Solberg 56 / Photographer, art director and designer working worldwide." / foto tengah kapal terdampar di gurun di bawah pohon miring / "Outskirts of Eden" / "2025" / "Series :" (tebal, di kanan) / lima dot di tengah bawah, dot pertama terisi.

## §7 Teks Verbatim

Semua teks di bawah ini verbatim dari screenshot:

- Homepage: "Series ◦ Elsewhere ◦ Info" / "Observations of a world in motion and a quest for unordinary moments within the ordinary, captured by Henrik Solberg 56." / "H" / "S"
- Di dalam foto (teks yang terlihat pada foto-foto slideshow): "MUSÉE" / "HERBAL CLINIC NOW" / "555.010.0056" / "folie R5" / "SKY INN" / "STOP"
- Headline load 1 (terpotong): "Observations of a world in motion and a / quest for unordinary moments within the" (terpotong di tepi bawah; kalimat penuhnya tertangkap di load 2, lihat di atas)
- Halaman kedua Series: "Henrik Solberg 56" / "Photographer, art director and designer working worldwide." / "Outskirts of Eden" / "2025" / "Series :"

## §8 Animasi & Interaksi

- Waktu berjalan: slideshow hero — foto berubah selama idle 12 detik tanpa scroll/hover, dan lagi antar screenshot saat hover — Terverifikasi.
- Hover: perubahan bobot navigasi ("Series" menjadi lebih tebal) — BELUM (tanpa gerak).

### §8A Daftar per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Waktu berjalan | Foto tengah hero | Foto berubah ke berikutnya dalam set | Terverifikasi | 2,75 detik (interval 2750 ms); crossfade keluar 1 detik (inOutQuart) + masuk mulai 575 ms (durasi 1 detik, outQuart) | FILL terminal: setInterval 2750 ms; foto keluar duration 1000 ms ease inOutQuart opacity 1→0 scale 1→.9; foto masuk offset 575 ms, duration 1000 ms ease outQuart; total transisi ≈1575 ms; jeda saat tab tersembunyi. Bangun slideshow auto-advance asli. |
| 2 | Hover | Navigasi "Series ◦ Elsewhere ◦ Info" | Kata menjadi lebih berat/tebal | BELUM | tidak tercatat | Tanpa gerak; terminal-only: transisi font-weight/letter-spacing .5s var(--ease-quart), hover weight 800, letter-spacing -.02em — bukan fill. |

Terverifikasi: 1 animasi. BELUM: 1 animasi.

## §9 Halaman Kedua

- Halaman kedua: Series (internal), https://henriksolberg56.example
- Yang tertangkap: "Henrik Solberg 56 / Photographer, art director and designer working worldwide." / foto tengah kapal terdampar di gurun di bawah pohon miring / "Outskirts of Eden" / "2025" / "Series :" (tebal, di kanan) / lima dot di tengah bawah, dot pertama terisi.
- Build: view Series dibangun di file yang sama (klik "Series" di navigasi), dengan foto placeholder kapal terdampar berlabel + lima dot, dot pertama terisi (§11).

## §10 Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## §11 Perbedaan & Catatan

- Slideshow hero: dibangun slideshow auto-advance ASLI dengan interval 2,75 detik (2750 ms) dan crossfade sesuai nilai FILL §8A baris 1 (keluar 1 detik inOutQuart; masuk mulai 575 ms, durasi 1 detik outQuart) — nilai terukur, bukan stand-in. Delapan foto yang teramati dibangun sebagai placeholder [GAMBAR] berlabel deskripsi masing-masing; foto ke-9 sampai ke-12 dari set 12 foto situs asli tidak tertangkap di screenshot, jadi tidak dibangun (JANGAN dikarang). Slideshow dijeda saat tab tersembunyi, sesuai kode situs asli.
- Homepage satu viewport, tanpa footer — dibangun apa adanya: satu viewport tanpa footer.
- Headline terpotong di load 1 ("Observations of a world in motion and a / quest for unordinary moments within the" — terpotong di tengah baris) adalah keadaan load pertama dengan gambar pending; build menampilkan headline PENUH seperti load 2, dan keadaan terpotong dicatat di sini (§11), tidak direplika sebagai potongan.
- Halaman kedua Series (internal): dibangun sebagai view atas di file yang sama — foto kapal terdampar di gurun di bawah pohon miring, "Outskirts of Eden", "2025", "Series :", lima dot dengan dot pertama terisi.
- Hover "Series": kata menjadi lebih tebal (terminal: transisi font-weight/letter-spacing .5s, hover weight 800, letter-spacing -.02em) — build menebalkan kata saat hover tanpa durasi animasi gerak; §8A baris 2 tetap BELUM (tanpa gerak).
- Scroll juga memajukan foto di situs asli; build hanya memajukan foto lewat timer (auto-advance) — perilaku scroll tidak direplika sebagai pemicu terpisah.
- Warna di build memakai nama warna umum saja (biru, hijau, krem pucat, hitam); warna-warna itu aproksimasi, bukan nilai terukur situs — nilai hex terukur hanya ada di section INSPEKSI TERMINAL di bawah.
- Tidak ada stand-in berdurasi di build: satu-satunya animasi berwaktu yang dibangun adalah slideshow (nilai FILL terukur, bukan stand-in).
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba; tidak ada cookie yang diklik.
- Cek silang curl parent: homepage HTTP 200, 47.278 B, "Henrik Solberg 56"/"Henrik Solberg 56" 4× — situs terkonfirmasi hidup.

## §12 Cookie & Data

- Tidak ada yang terlihat di homepage atau halaman Series; tidak ada teks cookie/privasi muncul di screenshot mana pun.
- Tidak ada data dari page-data/text view yang dipakai sebagai copy teramati; semua teks di §7 berasal dari screenshot.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~14:40 +03 (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 47.278 B (SvelteKit). File mentah di /tmp, dihapus setelah selesai, JANGAN commit.

- CSS dibedah: `_app/immutable/assets/0.B2hzh1f1.css` (10.265 B, global), `3.H9f6Uy9p.css` (1.280 B, homepage), `FullscreenPhoto.BZrK_LmB.css` (2.207 B), `InfoPanel.z2ttjLnS.css` (2.341 B), `CmsImage.B-FpV-Ap.css` (199 B). JS: `nodes/3.CHjEG14B.js` (homepage, 3.063 B).
- Font (persis): `--font-title:"Condensed Grotesk", helvetica, arial, sans-serif`; `--font-text:"Text Grotesk", helvetica, arial, sans-serif`.
- Warna token (hex terukur): `--color-primary:#007cba` (biru), `--color-secondary:#00ba82` (hijau), `--color-dark:#222`, `--color-gray:#f7eeec` (krem pucat). Background homepage: `linear-gradient(180deg, var(--color-primary) 0%, var(--color-secondary) 25%, transparent 66%)`.
- H1 (`.title-big`): `font-family:var(--font-title); font-size:clamp(2rem,6vw,3.2rem); font-weight:700; line-height:.95; letter-spacing:-.01em` (≥768px: `clamp(2.4rem,3.5vw,4.8rem)`).
- Container: `--container-width:2560px`; `--margin-side:8px`; `--columns:8`; `--header-letter-height:clamp(64px, 21vw, 128px)` (small: `clamp(44px, 8.5vw, 64px)`).
- Breakpoint: `width>=768px`, `width>=992px`, `width>=1200px`, `width<=767px`.
- Easing: `--ease-quart:cubic-bezier(.165, .84, .44, 1)`; `--ease-quart-inout:cubic-bezier(.76, 0, .24, 1)`; `--ease-cubic:cubic-bezier(.33, 1, .68, 1)`; `--ease-cubic-inout:cubic-bezier(.785, .135, .15, .86)`.
- Transisi/animasi lain: foto homepage `transition:translate 1.2s var(--ease-quart-inout)`; `transition:translate .6s var(--ease-quart)`; `transition:height .85s var(--ease-quart-inout)`; `animation:1s ease-in-out infinite pulse`; `animation:svelte-…-fadein .5s var(--ease-quart) forwards`; `animation-delay:calc(var(--i,0) * .1s + .2s)`. FullscreenPhoto: `translate/scale 1s`, backdrop `opacity .6s … .2s`, exit `opacity .75s, scale .75s`, `opacity .5s … .3s`, drag `transition-duration:.2s`. CmsImage: `transition:opacity .5s`.
- CATATAN PEMETAAN §8A:
  - r1 (slideshow hero — Terverifikasi, FILL): `nodes/3.CHjEG14B.js`, fungsi `H(e=1e3)`: `i=setInterval(a, e)`, dipanggil `H(2750)` → interval 2750 ms = 2,75 detik per pergantian foto. Crossfade per pergantian: foto keluar `duration:1e3` ms (1000 ms, `ease:"inOutQuart"`, opacity 1→0, scale 1→.9); foto masuk mulai offset 575 ms (`y:["10%","0%"]`, scale 1.05→1, opacity 0→1, `ease:"outQuart"`, duration 1e3 ms). Total satu transisi ≈ 575 + 1000 = 1575 ms. Interval dijeda saat tab tersembunyi (`document.hidden` → `clearInterval`, lanjut lagi saat visible). Foto awal: 12 foto (`photos.filter(Boolean).slice(0,12)`), sisanya diacak (shuffle, ambil 11). Intro saat load: foto `opacity:[0,1], scale:[1.05,1], translateY:["10%","0%"]` `duration:1500` ease `inOutQuart`; baris headline `delay:200` ms (stagger); background `opacity:[0,1]` `duration:2e3` ms ease `outQuart`.
  - r2 (bobot nav saat hover — BELUM, TERPETAKAN transisi, status tetap BELUM karena tanpa gerak): `InfoPanel.z2ttjLnS.css`: `.info-panel a {transition-property:font-weight,letter-spacing; transition-duration:.5s; transition-timing-function:var(--ease-quart)}`; `:hover {letter-spacing:-.02em; font-weight:800}`. Perubahan bobot nav memakai transisi .5s — terukur, tapi hanya bobot/letter-spacing, tanpa gerakan posisi/opacity. Status BELUM (tanpa gerak) tetap berlaku.
