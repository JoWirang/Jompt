# Prompt Replika 1:1 — Kestrel Works Prime (kestrelworksprime.example)

- **Nomor gabungan:** 214 (DPS #14, Awwwards)
- **URL:** https://kestrelworksprime.example (redirect ke /eu/en/)
- **Judul tab:** "Kestrel Works Prime!"
- **Sumber:** laporan inspeksi batch 03 DPS, observasi ulang live browser Env 2, 27 Nov 2026. Di Env 1 situs mentok di layar loading; di Env 2 situs TERBUKA penuh — prompt ini memakai observasi Env 2 sebagai dasar.

## 1. Identitas

Buat replika 1:1 halaman start game Pong bertema tenis, promosi koleksi New Balance X Miu Miu bersama Coco Gauff. Satu layar tanpa section scroll dan tanpa footer. Satu file HTML mandiri, inline CSS/JS, tanpa aset eksternal, tanpa gambar. Semua teks disalin verbatim persis seperti di spesifikasi, termasuk kontradiksi internal. Warna dideskripsikan dengan kata-kata saja, tanpa kode warna. Nama font tidak ditulis — gunakan hanya keluarga font generik (sans-serif, serif, monospace). Teks kapital ditulis LITERAL huruf besar di HTML — jangan mengandalkan CSS untuk mengubah kapitalisasi.

## 2. Struktur homepage — halaman start game (satu layar, urutan wajib)

### Loading

- Layar loading navy gelap: logo New Balance (N putih) dan "miu miu" putih di tengah atas, ikon bola tenis putih kecil di tengah. Tidak ada teks lain, tidak ada persentase, tidak ada tombol.
- Loader dipercepat secara wajar (situs asli butuh 30–45 detik di Env 2; di Env 1 loading tidak selesai). Catat percepatan ini di laporan beda.

### Latar dan header

- Latar: foto blur Coco Gauff di lapangan tenis dengan garis lapangan putih — buat sebagai blok latar bernuansa merah/krem/abu-biru dengan garis lapangan putih (tanpa foto asli). Framing latar berubah secara pelan (pan/crossfade) — foto baju merah, lalu close-up jaket krem.
- Tengah atas: logo New Balance dan "miu miu".

### Judul dan tombol

- Tengah, huruf serif miring besar: "Kestrel Works Prime!"
- Di bawahnya: "Play the game and discover the latest New Balance X Miu Miu collection with Coco Gauff."
- Tengah bawah, tombol putih persegi dengan ikon bola tenis: "Start".

## 3. Layar-layar game (view kedua dalam file yang sama)

Urutan alur setelah klik "Start":

1. **Layar transisi** — "You" (kiri), "vs" (tengah) dan "Opponent" (kanan) di atas foto blur.
2. **Layar intro** — "You are about to play Kestrel Works Prime" dengan "OPPONENT" di atas, "YOU" di bawah dan "Next →" di tengah bawah.
3. **Layar instruksi** — "Press ↑ or ↓ on your keyboard" dengan lapangan gaya Pong (paddle vertikal kiri dan kanan, bola kecil).
4. **Jeda foto** — foto full-screen dengan "Click to continue →" di tengah bawah.
5. **Game live** — lapangan Pong dengan paddle kiri dan kanan; bola tenis putih kecil (bercetakan "miu miu") bergerak di lapangan secara real time; skor berubah saat game berjalan. Paddle pemain digerakkan dengan tombol panah ↑ / ↓ di keyboard (sesuai instruksi di layar). Skor awal yang teramati: OPPONENT 01, lalu 02, YOU 00.
6. **Overlay pause** — "Set Kestrel Works Prime!" dengan "Discover the collection", "Share the game", "Want a rematch?", tombol bundar "Resume" di tengah atas, "Mute" di tengah bawah. "Resume" melanjutkan game; "Want a rematch?" memulai ulang game; "Discover the collection", "Share the game", dan "Mute" bersifat presentasional (tidak membuka toko, tidak membagikan, tidak menyalakan suara).

## 4. Warna dan tipografi

- Latar navy gelap; teks dan logo putih; garis lapangan biru pucat; latar foto blur bernuansa merah, krem dan abu-biru; overlay pause gelap di atas foto blur; bola tenis putih kecil dengan cetakan "miu miu".
- Huruf serif miring besar untuk "Kestrel Works Prime!"; teks sans-serif kecil polos untuk deskripsi dan tombol; label "OPPONENT" / "YOU" huruf besar.

## 5. Loading

Lihat §2 — Loading. Loader navy gelap dengan logo New Balance dan "miu miu" serta ikon bola tenis putih kecil. Dipercepat secara wajar.

## 6. Interaksi

- Hover tombol "Start" 2× tidak menghasilkan perubahan terlihat di situs asli — jangan klaim efek hover.
- Klik "Start" masuk ke alur layar game (§3).
- Game live: bola bergerak real time, skor berubah, paddle kiri dan kanan; paddle pemain digerakkan tombol panah ↑ / ↓.
- Pause: game membeku di balik overlay "Set Kestrel Works Prime!".
- Jangan isi form, jangan buat halaman login, jangan tambah konten di luar spesifikasi.

## 7. Kontradiksi internal — pertahankan apa adanya

- Instruksi "Press ↑ or ↓ on your keyboard", padahal menekan tombol panah saat game live tidak menghasilkan gerakan paddle yang terlihat jelas di situs asli dan game lanjut ke jeda foto; lawan mencetak dua poin sementara paddle pemain praktis diam.
- Pemain dilabeli "OPPONENT" di atas dan "YOU" di bawah, tapi paddle ada di kiri dan kanan lapangan, bukan atas dan bawah.
- Overlay pause berjudul "Set Kestrel Works Prime!" padahal skor saat itu baru 00–02, bukan set yang selesai.
- Halaman kedua adalah toko Miu Miu (kestrelworksprime.example), situs berbeda — JANGAN direplika sebagai toko. Produk dan harga Miu Miu didokumentasikan di spesifikasi §7 saja dan TIDAK masuk build.

## 8. Animasi

Semua durasi "tidak tercatat" kecuali animasi bola preloader (baris 4): 0.8s dari CSS situs (inspeksi terminal 27 Nov 2026). Implementasikan gerakan sesuai tabel di bawah ini.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Latar foto homepage berubah framing secara pelan (pan/crossfade) — foto baju merah, lalu close-up jaket krem | Otomatis — latar homepage | Terverifikasi | tidak tercatat |
| 2 | Bola tenis putih kecil (bercetakan "miu miu") bergerak di lapangan secara real time | Game live — lapangan | Terverifikasi | tidak tercatat |
| 3 | Skor berubah sendiri saat diamati (OPPONENT 01, lalu 02, YOU 00) | Game live — papan skor | Terverifikasi | tidak tercatat |
| 4 | Loader navy gelap dengan ikon bola tenis putih — tidak ada gerakan ikon yang terkonfirmasi di tampilan still | Load — layar loading | BELUM TERAMATI | 0.8s (bounce/shadow/squish infinite; exit 0.3s, dari CSS) |
| 5 | Hover tombol "Start" 2× — tidak ada perubahan terlihat pada tombol | Hover — tombol "Start" | BELUM TERAMATI | tidak tercatat |
| 6 | Pergantian layar transisi ("You" / "vs" / "Opponent"), intro, instruksi, dan jeda foto — pergantian layar tanpa gerakan teramati | Klik "Start" — alur game | BELUM TERAMATI | tidak tercatat |
| 7 | Gerakan paddle saat tombol panah (↑ / ↓) ditekan — tidak terlihat jelas | Game live — paddle pemain | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 3 gerakan. Belum teramati: 4 gerakan/elemen.

## 9. Batasan

- Satu file HTML mandiri, inline CSS/JS, tanpa aset eksternal, tanpa gambar.
- Responsive tidak diverifikasi (hanya desktop yang diobservasi).
- Jangan isi form, jangan buat halaman login, jangan tambah konten di luar spesifikasi.
- Toko Miu Miu (kestrelworksprime.example) bukan bagian replika — jangan bangun halaman toko.
- Tidak ada footer di halaman start game situs asli; jangan tambahkan footer.


## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Kestrel Works Prime

- Sumber: https://kestrelworksprime.example — dicek terminal 27 Nov 2026, homepage 33.060 byte (curl -L, URL akhir tetap root — redirect /eu/en/ terjadi di browser, bukan via curl), CSS 1 file, total 7.518 karakter.
- CSS: `/assets/vendor.DSbQUwak6b4d5903.css` (7.518 byte); 0 gagal. Inline `<style>`: 5.443 karakter.
- Font: "WorkSans, sans-serif" (2×), "Instrument, serif" (1×); @font-face: Instrument, WorkSans. File woff2: `InstrumentSerif-Italic.*.woff2`, `WorkSans-Light.*.woff2`, `WorkSans-Regular.*.woff2`.
- Warna token: hex tersering #fff (6×), #000 (5×), #142a48 (4×, navy), #fff302 (2×, kuning), #05152d (1×). Token warna bernama: tidak ada.
- Elemen utama / inline style: inline `style="...transition..."`: tidak ada. Preloader di HTML: `<aside id="preloader"><img class="logo">` + `.preloader-ball-stage` berisi `<img class="ball" src="/preloader/preloader.png" alt="loading">` — bola tenis layar loading.
- Durasi & easing:
  - TERUKUR UNTUK §8A BARIS 4 (loader): `#preloader { --duration: .8s; --exit-duration: .3s; --bounce-height: 90px }` dan deklarasi `animation: shadowAnim var(--duration) infinite`, `bounceAnim var(--duration) infinite`, `squishAnim var(--duration) infinite` pada bola preloader = **0.8s (bounce/shadow/squish, infinite; exit 0.3s)**. Status baris tetap BELUM TERAMATI (gerakannya tidak terkonfirmasi dari still browser) — hanya kolom durasi yang kini terisi dari CSS.
  - Keyframes lain: `circular-spin-3b1265d4`, `jitter-subtle`, `jitter-subtle-rtl`, `joystick-y-3b1265d4`, `ken-burns`, `quick-flick-3b1265d4`, `shake1`, `squishAnim`, `bounceAnim`, `shadowAnim`.
  - Deklarasi terpakai (elemen joystick, bukan baris §8A): `.joystick__knob--smooth { animation: joystick-y-3b1265d4 2s infinite ease-in-out }`, `--flick { quick-flick-3b1265d4 2s infinite ease-in-out }`, `--circle { circular-spin-3b1265d4 1.5s infinite linear }`, `--jitter { diagonal-jitter .5s infinite ease-in-out }` — tidak ada baris §8A untuk joystick, jadi tidak dipetakan.
  - `ken-burns` didefinisikan sebagai keyframes tapi TIDAK ADA deklarasi `animation:` yang memakainya di CSS homepage (kemungkinan di JS) → baris §8A 1 (pan/crossfade latar) tetap "tidak tercatat".
  - Easing: `ease` 3×, `ease-in` 3×, `ease-in-out` 3×, `linear` 1×; cubic-bezier `(.25,.46,.45,.94)` 3×, `(.55,.085,.68,.53)` 2×, `(.19,1,.22,1)` 1×, `(.55,0,.1,1)` 1×.
- Layout & mobile: H1: TIDAK ADA tag `<h1>` di homepage; pola `max-w-...`/grid: tidak ada. Breakpoint: 1080px (5×). Font-size: 1.4em (3×), 2.4em, 15em, 8.4em, 1.6em. Radius: .476em, .234em, 50%.
- Yang BELUM TERAMATI: durasi baris §8A 1 (pan/crossfade latar — keyframes ken-burns ada tapi durasi pemakaiannya tidak di CSS), 2 (bola game real-time — JS), 3 (skor — JS), 5, 6, 7. HANYA baris 4 yang terisi dari inspeksi ini: 0.8s.
