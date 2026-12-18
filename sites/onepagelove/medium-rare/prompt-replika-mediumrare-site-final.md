# Prompt Replika 1:1 — Medium OpenDesk Learn Lab — https://opendesklearnlab.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo dan ejaan aneh. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace).
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi. Nilai hover-expand 220ms dan headline mask reveal 920ms bersifat terminal-only — §8A baris 1 dan 2 tetap BELUM.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di bagian 12 spesifikasi TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build. Hover-expand (baris 2, BELUM) dibangun sebagai state :hover di build, tetapi §8A tetap BELUM.

# Spesifikasi Replika 1:1 — Medium OpenDesk Learn Lab — https://opendesklearnlab.example

Gabungan No. 532 (DPS batch 67, OnePageLove). Diobservasi live 28 Nov 2026 ~03:45–03:56 Makkah, browser cloud Env 1, desktop 1919×998, homepage dimuat 2×, scroll penuh, hover 2×, 1 halaman kedua (eksternal, URL saja). Teks HANYA dari screenshot (bukan page data). Tidak ada modal cookie di situs ini. Tidak ada harga di homepage mana pun. Curl cross-check (28 Nov ~03:58): HTTP 200; 'MEDIUM OpenDesk Learn Lab'=7, 'ADVICE WANTED'=0 (JS-rendered).

## 1. Identitas

- Nama situs: OpenDesk Learn Lab
- URL: https://opendesklearnlab.example
- Jenis: situs daftar proyek / eksperimen (satu kolom panjang berisi kartu-kartu proyek bertumpuk yang masing-masing berupa tautan), satu homepage + halaman kedua eksternal.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

Urutan homepage: bar atas — judul raksasa "MEDIUM OpenDesk Learn Lab" — tumpukan kartu proyek yang saling bertumpuk dan miring (16 kartu, masing-masing berupa tautan) — blok email "WHAT'S NEXT?" — footer pendek.

## 3. Warna

Kata-kata saja (described, no hex published):

- Latar abu-abu hangat pucat bertekstur; judul raksasa huruf hitam tebal.
- Judul kartu huruf hitam tebal, deskripsi kartu teks abu-abu kecil polos.
- Kartu-kartu berwarna pastel — pink, kuning krem pucat, lilac, biru muda, hijau muda, peach pucat — masing-masing sedikit miring.
- Diamond "MR" dan alamat email berwarna pink terang; kontrol mode warna berupa garis hitam tipis dengan kenop bundar.
- Tidak ada kode hex yang dicatat; tidak ada nama font yang dicatat di bagian deskriptif ini.

## 4. Tipografi

- "MEDIUM OpenDesk Learn Lab" huruf kapital raksasa hitam tebal (condensed).
- Judul kartu huruf kapital / tebal hitam; deskripsi kartu teks kecil polos abu-abu.
- Nomor kartu kecil di samping judul.
- Tidak ada nama font yang dicatat di bagian deskriptif ini.

## 5. Layout

- Tidak ada menu navigasi konvensional.
- Satu kolom panjang di tengah: bar atas, judul raksasa, lalu tumpukan kartu lebar yang saling bertumpuk dan miring (masing-masing kartu sebuah tautan), lalu blok email "WHAT'S NEXT?" dan footer pendek.
- Satu gambar kecil (logo diamond "MR") termuat; tidak ada foto.
- Kontrol: toggle mode warna, slider "Rarity level", tombol "Get notified" (tidak dipakai).

## 6. Komponen

- Bar atas: "SAME SAME" / "BUT DIFFERENT" | diamond pink "MR" | "hello@opendesklearnlab.example" | kontrol slider kecil dengan kenop bundar di ujung kiri (label "Rarity level" ada di struktur halaman; label dan nilai angka tidak terlihat di screenshot).
- Kartu proyek: judul + nomor; saat kartu diperluas/diarahkan kursor, deskripsi kecil dan panah "↗" muncul di kanan kartu.
- Blok email: "WHAT'S NEXT?" + kolom email (placeholder "hello@opendesklearnlab.example", dibiarkan kosong — tidak ada form yang diisi) + tombol "Get notified".
- Footer: "Who made this?" "Mainly" "Jordan" "and Carter and friends." "Why?" "Why not?" "Comments/questions/proposals" "👋 hello@opendesklearnlab.example" "Copyright © MEDIUM OpenDesk Learn Lab" + jam live + "◎".

## 7. Konten/teks

### 7.1 Bar atas

- "SAME SAME" / "BUT DIFFERENT" | "MR" | "hello@opendesklearnlab.example"

### 7.2 Hero

- "MEDIUM OpenDesk Learn Lab" (satu baris, huruf kapital hitam raksasa).

### 7.3 Kartu proyek (judul + nomor, sesuai urutan terlihat)

- "ADVICE WANTED" "017" | "Quarter Mile" "007" | "book talk" "016" | "\"I didn't see that coming\"" "015" | "Chicken or Egg?" "014" | "Judge a Book by Its Cover" "013" | "1Picture1000Words" "010" | "askurparents" "011" | "CURIOUS CATS" "012" | "Dear Aliens" "008" | "Writing Club" "006" | "The Next Tiramisu" "005" | "Badreads" "004" | "Cookbooks for Aliens" "002" | "Adventure Capital" "001" | "freeideas.net" "003"

### 7.4 Deskripsi kartu (masing-masing hanya terlihat saat kartunya diperluas/diarahkan kursor)

- "ADVICE WANTED" — "young people in software are scared. what do you tell them?"
- "Quarter Mile" — "Essays about the world"
- "book talk" — "we mail you a book, then put you in a WhatsApp with 4 other people to discuss"
- "\"I didn't see that coming\"" — "A writing contest about ~surprises~"
- "Chicken or Egg?" — "Which came first? A short game."
- "Judge a Book by Its Cover" — "Maybe it *is* possible to judge a book by its cover?"
- "1Picture1000Words" — "They say an image is worth a thousand words. We say: prove it"
- "askurparents" — "We interview your parents. Because life is short"
- "CURIOUS CATS" — "A curious survey for curious people"
- "Dear Aliens" — "A writing contest for humans"
- "Writing Club" — "Like a run club, for writing"
- "The Next Tiramisu" — "A dessert contest to create the next great dessert"
- "Badreads" — "Books you regret reading"
- "Cookbooks for Aliens" — "If aliens arrived, which cookbook would each country send?"
- "Adventure Capital" — "A super serious game about the venture capital industry"
- "freeideas.net" — "Ideas to (hopefully) make the world more interesting"
- Panah "↗" muncul di kanan kartu yang diperluas.

### 7.5 Footer / newsletter

- "WHAT'S NEXT?" | kolom email placeholder "hello@opendesklearnlab.example" | "Get notified"
- "Who made this?" | "Mainly" | "Jordan" | "and Carter and friends."
- "Why?" | "Why not?"
- "Comments/questions/proposals" | "👋 hello@opendesklearnlab.example"
- "Copyright © MEDIUM OpenDesk Learn Lab" | "3:48:29AM" (jam live di footer) | "◎"

## 8. Animasi

- Load-in: pada load pertama hero hanya menampilkan judul dengan ruang kosong di bawah; pada load kedua kartu-kartu berwarna sudah bertumpuk di atas/di sekitar judul — kartu muncul/berjajar masuk ke tempatnya di atas judul; durasi tidak tercatat.
- Hover-expand (dites 2× pada "ADVICE WANTED" dan "Quarter Mile", dikonfirmasi lagi saat scroll): kartu yang diarahkan kursor melurus, mendapat outline hitam dashed, membesar lebih tinggi, dan menampilkan deskripsi kecil + panah "↗"; menjauhkan kursor mengempiskannya lagi; durasi tidak tercatat.
- Scroll: kartu-kartu di bawah daftar fade/slide masuk saat memasuki viewport; durasi tidak tercatat.
- Jam footer berdetak (waktu berubah antar tampilan) — efek: waktu diperbarui terus-menerus.
- Toggle mode warna dan slider "Rarity level" tidak diklik, sehingga efeknya tidak dites.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Load-in: kartu proyek muncul/berjajar masuk di atas judul | BELUM TERAMATI | tidak tercatat | Headline mask reveal 920ms cubic-bezier(0.76, 0, 0.24, 1) delay 140ms bersifat terminal-only — bukan pemetaan 1:1 (aturan itu untuk headline; kartu memakai reveal 520/680ms pada baris 3). |
| 2 | Hover-expand kartu (melurus, membesar, outline dashed, deskripsi + ↗ muncul) | BELUM TERAMATI | tidak tercatat | Hover-expand 220ms cubic-bezier(0.34, 1.56, 0.64, 1) bersifat terminal-only. Expanded state dibangun di build sebagai :hover; §8A tetap BELUM. |
| 3 | Scroll: kartu fade/slide masuk saat memasuki viewport | Terverifikasi | opacity 520 ms ease + transform 680 ms cubic-bezier(0.34, 1.56, 0.64, 1), stagger 70 ms/kartu (maks. 420 ms) | Dari opacity 0, translateY(34px) scale(0.96) rotate(±2deg); dipicu IntersectionObserver → class `.is-revealed`; stagger di JS min(index, 6) × 70ms. |
| 4 | Jam footer live berdetak | Terverifikasi | 1 detik/tick | `setInterval(tick, 1000)` di `app.js`; format jam 12-jam. Dibangun di build sebagai JS nyata yang berdetak tiap 1 detik. |

Terverifikasi: 2 animasi. Belum teramati: 2 animasi.

## 9. Halaman kedua

Proyek teratas/terbaru "ADVICE WANTED" (017) menaut ke situs EKSTERNAL. Sesuai penugasan, hanya URL-nya yang dicatat dan isinya tidak diobservasi: https://opendesklearnlab.example

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Hover-expand dibangun di build sebagai state `:hover` (kartu melurus, outline hitam dashed, membesar, deskripsi + "↗" muncul; kembali mengempis saat kursor menjauh). Transisi hover di build memakai stand-in 0.25s; nilai terminal 220ms cubic-bezier(0.34, 1.56, 0.64, 1) tidak dipetakan ke §8A dan §8A baris 2 tetap BELUM.
- Load-in (baris 1) tidak dibangun sebagai animasi di build; kartu dirender langsung di tempatnya. Nilai terminal headline mask reveal 920ms tidak dipetakan ke §8A.
- Stand-in warna kartu: laporan menyebut palet pastel (pink, kuning krem pucat, lilac, biru muda, hijau muda, peach pucat) tanpa pemetaan per kartu; di build warna pastel dipakai bergiliran mengikuti urutan palet tersebut. Pemetaan warna per kartu adalah stand-in, bukan klaim atas warna asli tiap kartu.
- Jam footer dibangun sebagai JS nyata yang berdetak tiap 1 detik dengan format 12-jam ("3:48:29AM" adalah nilai yang terlihat di screenshot; build menampilkan waktu berjalan saat ini).
- Kolom email "WHAT'S NEXT?" dibangun sebagai kolom input dengan placeholder "hello@opendesklearnlab.example" dan tombol "Get notified"; form tidak dikirim ke mana pun (tidak ada form yang diisi saat observasi).
- Toggle mode warna dan slider "Rarity level" dibangun sebagai kontrol visual statis tanpa fungsi (efeknya tidak dites — lihat bagian 12).
- Kontradiksi internal, dicatat dua arah tanpa direkonsiliasi: observasi menyebut kartu yang diarahkan kursor "melurus" (straightens), sementara CSS terminal mencatat rotasi genap 2°→4° / ganjil −2°→−4° saat hover. Build mengikuti observasi (melurus ke 0°); kedua sumber dicatat apa adanya.

## 12. Yang TIDAK direplika/tidak teramati

- Halaman kedua eksternal https://opendesklearnlab.example didokumentasikan sebagai URL saja dan TIDAK dibangun.
- Slider "Rarity level": label dan nilai angka tidak terlihat di screenshot; slider tidak diklik, efeknya tidak dites — dibangun sebagai kontrol visual statis tanpa label dan tanpa fungsi.
- Toggle mode warna: tidak diklik, efeknya tidak dites — dibangun sebagai kontrol visual statis tanpa fungsi.
- Tidak ada modal cookie, pop-up newsletter/diskon, atau chat widget yang terlihat di screenshot; tidak ada yang direplika di build. (Blok email "WHAT'S NEXT?" adalah konten halaman asli dan dibangun.)
- Tidak ada harga di homepage; build tidak menampilkan harga.
- Tidak ada foto di situs ini; satu-satunya gambar adalah logo diamond "MR", yang dibangun ulang sebagai bentuk diamond dengan teks "MR".
## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://opendesklearnlab.example — dicek terminal 28 Nov 2026 ~04:10 Makkah, homepage HTTP 200, 7.855 byte. Sebagian teks JS-rendered (mis. "ADVICE WANTED" 0× di HTML mentah) — normal, bukan fabrikasi.
- CSS: 1 — `style.css`, 18.593 byte. JS diperiksa: `app.js` 19.769 byte (jam footer + reveal).
- H1: tidak ada aturan `h1` di CSS (hero "MEDIUM OpenDesk Learn Lab" adalah `.headline-type` berbasis gambar/picture + mask reveal, bukan teks H1).
- Container: `max-width: 960px; margin: 0 auto`; tidak ada `grid-template-columns` (satu kolom kartu bertumpuk).
- Font: Oswald (judul kartu `h3`, 64px) + Inter, system-ui, sans-serif (body) + monospace (counter/nomor kartu).
- Warna: `#ffffff` (kartu), `#000` / `#121212` / `#080808` (teks), `#F8F8F6` (background), aksen pink `#FF1FCB` / `#ff4bd6`, abu `#888888`.
- Radius: kartu 16px, pill/slider 999px, logo 50%.
- Ukuran teks: judul kartu `h3` 64px (`line-height: 100%`, `letter-spacing: -0.0375em`); counter 12px; deskripsi 16px; teks kecil 12–14px; footer 18px.
- Breakpoint: `@media (max-width: 640px)` (2×), `@media (prefers-reduced-motion: reduce)` (4× — reveal langsung tampak, transisi tinggal border-color 0.2s).
- Easing: `cubic-bezier(0.34, 1.56, 0.64, 1)` (dominan, spring overshoot), `cubic-bezier(0.76, 0, 0.24, 1)` (headline), `ease`, `linear` (1×).
- Durasi terukur:
  - Reveal kartu saat scroll: `.projects__project-box` — `transition: opacity 520ms ease var(--project-reveal-delay), transform 680ms cubic-bezier(0.34, 1.56, 0.64, 1) var(--project-reveal-delay), border-color 0.2s ease`; dari `opacity: 0; translateY(34px) scale(0.96) rotate(±2deg)` ke tampak; stagger di JS: `--project-reveal-delay = min(index, 6) × 70ms` (0–420ms); dipicu IntersectionObserver → class `.is-revealed`.
  - Hover-expand kartu: `transition: transform 220ms cubic-bezier(0.34, 1.56, 0.64, 1)` (+ background/box-shadow 180ms ease); hover: border jadi `#000 dashed 2px`, rotasi genap 2°→4° / ganjil −2°→−4°, ganjil terangkat `--project-lift: -16px`; deskripsi `p` `opacity: 0 → 0.6`, `transition: all cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s`; panah `↗` (`::after` counter) `opacity: 0 → 1`.
  - Hero headline: `headline-mask-reveal` 920ms `cubic-bezier(0.76, 0, 0.24, 1)` delay 140ms `both` (clip-path inset 100%→0), + `headline-mask-sheen` 920ms yang sama.
  - Toggle mode: `mode-toggle-pop` / `mode-toggle-ring` / `mode-toggle-logo-wiggle` 460ms `cubic-bezier(0.34, 1.56, 0.64, 1)`, `mode-toggle-flash` 420ms ease-out; loader `claude-loader-tick` 140ms `steps(2, jump-none)`.
  - Keyframes: `crazy-hue-shift`, `mode-toggle-pop`, `mode-toggle-flash`, `mode-toggle-ring`, `mode-toggle-logo-wiggle`, `headline-mask-reveal`, `headline-mask-sheen`, `claude-loader-tick`.
  - Jam footer: `app.js` — `setInterval(tick, 1000)` (detak 1 detik), format jam 12-jam (`formatClockTime`); loader terpisah `setInterval(updateClaudeCodeLoader, 250)`.

### Pemetaan §8A — 532

| # | Animasi (laporan observasi) | Durasi/easing terukur |
|---|-----------------------------|-----------------------|
| (1) | Load-in: kartu muncul di atas judul | **Terminal-only, TIDAK dipetakan**: headline mask reveal 920ms `cubic-bezier(0.76, 0, 0.24, 1)` delay 140ms (untuk headline; kartu memakai reveal 520/680ms pada baris 3). §8A tetap BELUM. |
| (2) | Hover-expand kartu | **Terminal-only, TIDAK dipetakan**: transform 220ms `cubic-bezier(0.34, 1.56, 0.64, 1)` (pelurusan rotasi ±2°→±4°, lift −16px kartu ganjil, border dashed) + deskripsi `p` 0.2s easing sama (opacity 0→0.6, panah ↗ muncul). Expanded state dibangun sebagai :hover di build; §8A tetap BELUM. |
| (3) | Kartu fade saat scroll | **opacity 520ms ease + transform 680ms `cubic-bezier(0.34, 1.56, 0.64, 1)`**, stagger **70ms per kartu (maks. 420ms)**, dari `translateY(34px) scale(0.96)`. |
| (4) | Jam footer live | **`setInterval(tick, 1000)`** di `app.js` (berdetak tiap 1 detik). |

**Durasi §8A yang berhasil dipetakan: 2 dari 4 — (3) scroll fade kartu 520/680ms + stagger 70ms, (4) jam footer 1 detik/tick.**
