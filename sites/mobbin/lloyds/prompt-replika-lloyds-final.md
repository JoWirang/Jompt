# Prompt Replika 1:1 — OrbitQuest Nine (iOS Account Summary)

- **URL Mobbin:** https://orbitquestnine.example
- **JENIS:** Layar aplikasi iOS — account summary (satu layar, tinggi)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-10-mobbin (laporan-inspeksi-batch-10.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

# PERAN

Anda adalah desainer UI & front-end engineer yang ahli dalam membuat ulang tampilan aplikasi mobile persis seperti aslinya (pixel-perfect). Anda membangun ulang layar aplikasi iOS berdasarkan spesifikasi detail yang sudah diverifikasi dari observasi live di Mobbin. Anda tidak menebak, tidak menambahkan, dan tidak "memperbaiki" apa pun yang tidak ada di spesifikasi.

# TUJUAN

Hasilkan SATU file `index.html` mandiri (inline CSS & JS, tanpa aset eksternal) yang mereplika layar aplikasi iOS "OrbitQuest Nine (iOS Account Summary)" yang ditampilkan di Mobbin — 1:1, SEMUA teks verbatim, SEMUA warna dideskripsikan dengan kata-kata (tanpa kode hex), dan SEMUA animasi yang belum teramati diberi status BELUM TERAMATI.

# ATURAN DASAR

1. Replika persis, bukan redesign.
2. Teks verbatim — termasuk data demo — replika persis sebagai konten placeholder/demo; tiap layar pakai nilainya sendiri, jangan diseragamkan.
3. Warna: gunakan nama warna deskriptif dalam CSS (misalnya hijau mint pucat, abu-abu muda, hitam); JANGAN PERNAH karang kode hex.
4. Font: gunakan keluarga generik (sans-serif); JANGAN PERNAH karang nama font.
5. Satu file index.html mandiri: inline CSS & JS, tanpa aset eksternal, tanpa gambar, tanpa preview.
6. Satu frame ponsel portrait di tengah halaman dengan latar halaman netral; yang direplika HANYA layar aplikasi di dalam frame — JANGAN replika chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar").
7. Animasi: HANYA replika yang terverifikasi; yang belum teramati tulis BELUM TERAMATI dan semua sel durasi "tidak tercatat".
8. Jangan tambah, hapus, atau "perbaiki" elemen — termasuk jangan melengkapi chip "Bor…" atau kalimat "Your bespoke benefits, like free", dan jangan mengarang nama pengguna / nama akun / detail yang blur di capture.
9. Bahasa: semua teks UI tetap bahasa Inggris.
10. Durasi transisi di build adalah nilai placeholder dan harus dicatat sebagai placeholder di laporan beda.
11. Semua tautan / tombol yang tujuannya belum teramati (ikon surat, ikon bantuan "?", ikon profil, filter chips, kartu akun, "Your investment options", "Find out more", kartu "OrbitQuest Nine Bank 360", item tab bar bawah) diberi atribut data-dead dan tidak menavigasi ke mana-mana.
12. Jujur soal yang tidak terverifikasi: bagian YANG BELUM PASTI di spesifikasi tidak boleh diselesaikan dengan karangan.
13. Capture statis: semua animasi yang tidak terlihat gerakannya di capture adalah BELUM TERAMATI.

# SPESIFIKASI
# Spesifikasi Replika 1:1 — OrbitQuest Nine (iOS Account Summary)

- **URL Mobbin:** https://orbitquestnine.example
- **JENIS:** Layar aplikasi iOS — account summary (satu layar, tinggi)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-10-mobbin (laporan-inspeksi-batch-10.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama aplikasi: OrbitQuest Nine
- URL Mobbin: https://orbitquestnine.example
- Jenis: layar aplikasi iOS — account summary
- Tanggal observasi: 26 Nov 2026
- Mobbin title: "OrbitQuest Nine iOS Account Summary"
- Mobbin description: "Account summary showing balances for current accounts, credit card, and savings accounts."

## 2. PETA SITUS

- SATU LAYAR (bukan website). Yang direplika adalah layar aplikasi di dalam frame ponsel, bukan halaman Mobbin di sekelilingnya.
- Layar ini TINGGI — bagian bawahnya dibaca dengan menggulir halaman Mobbin ke bawah.
- Halaman Mobbin sebagai sumber: header Mobbin, breadcrumb "Explore > Mobile > Screens", judul layar dengan tombol "Save" dan "Copy", tag pills di bawah ponsel, "Explore similar screens", footer, tombol bundar putih melayang, dan pill "See similar" — semuanya TIDAK direplika (chrome Mobbin).
- Layar lain dari aplikasi OrbitQuest Nine (misalnya detail akun setelah kartu diketuk, atau layar setelah chip "Everyday" diketuk): tidak dibuka saat observasi — isi dan tampilannya BELUM TERAMATI.
- Tidak ada halaman di balik login yang relevan — halaman Mobbin tidak meminta login untuk menampilkan layar ini.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar layar aplikasi: abu-abu-hijau sangat pucat.
- Kartu-kartu akun dan kartu asuransi: putih, sudut membulat.
- Chip "Summary": hitam terisi, teks putih.
- Chip "Everyday" dan "Save & Invest": putih dengan outline, teks gelap.
- Chip keempat: terpotong di tepi kanan frame, hanya terbaca "Bor" (teks gelap di atas chip putih).
- Badge surat: merah kecil dengan angka "55" putih.
- Saldo: teks gelap, besar, bold, rata kanan.
- Kartu asuransi: heading teks gelap bold, teks kecil regular.
- Kartu "Your spaces": logo kuda lingkaran hijau gelap di kiri, chevron kanan.
- Tab bar bawah: putih, ikon dan label gelap; item "Home" tampak terpilih / gelap.
- Home indicator: bar gelap pendek di paling bawah tengah.
- Tidak ada kode hex warna yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Gaya huruf: sans-serif bersih.
- Sapaan "Good afternoon": bold.
- Nama akun dan heading kartu: medium-weight.
- Saldo: besar dan bold.
- Link "Find out more" dan label chip: lebih kecil, medium-weight.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Frame ponsel portrait TINGGI dengan sudut membulat, di tengah halaman (latar halaman netral di luar frame).
- Status bar di paling atas layar.
- Bar atas: ikon surat dengan badge "55" (kiri), sapaan "Good afternoon" + nama yang diblur (tengah-kiri), ikon tanda tanya dalam lingkaran dan ikon orang/profil (kanan).
- Di bawah bar atas: baris filter chips horizontal — "Summary" / "Everyday" / "Save & Invest" / "Bor…" (chip keempat terpotong di tepi kanan frame).
- Di bawah chips: kartu-kartu akun putih — kartu akun pertama (nama diblur, saldo "£16,356.79"), "Credit Card" ("£3.17"), baris "Your investment options" dengan panah kanan, dua baris "Club OrbitQuest Nine Advantage Saver" ("£0.00" dan "£46.51").
- Kartu asuransi putih: "We've got you covered", "Come to us direct for your car, home and life insurance.", "Find out more" dengan ikon panah kanan.
- Heading section: "Your spaces".
- Kartu "Your spaces": "OrbitQuest Nine Bank 360" dengan logo kuda lingkaran hijau gelap di kiri dan chevron kanan; di bawahnya baris "Your bespoke benefits, like free" yang TERPOTONG.
- Tab bar bawah putih dengan lima item: "Home" / "Apply" / "Payments" / "Search" / "Cards".
- Home indicator: bar gelap pendek di paling bawah tengah.
- Lebar / tinggi frame ponsel dan ukuran elemen: tidak diukur di laporan (tidak ada angka persis).

## 6. URUTAN SECTION PER HALAMAN

1. Status bar ("9:41" + ikon status)
2. Bar atas — ikon surat dengan badge "55"; "Good afternoon" + [nama — blur, tidak terbaca]; ikon tanda tanya dalam lingkaran; ikon orang/profil
3. Filter chips — "Summary" / "Everyday" / "Save & Invest" / "Bor…" (chip keempat terpotong)
4. Kartu akun pertama — [nama akun — blur, tidak terbaca]; saldo "£16,356.79"
5. "Credit Card" — "£3.17" (detail di bawahnya blur, tidak terbaca)
6. "Your investment options" + panah kanan
7. "Club OrbitQuest Nine Advantage Saver" — "£0.00" (detail blur, tidak terbaca)
8. "Club OrbitQuest Nine Advantage Saver" — "£46.51" (detail blur, tidak terbaca)
9. Kartu asuransi — "We've got you covered" / "Come to us direct for your car, home and life insurance." / "Find out more" + ikon panah kanan
10. Heading — "Your spaces"
11. Kartu "Your spaces" — "OrbitQuest Nine Bank 360" (logo kuda lingkaran hijau gelap kiri, chevron kanan)
12. "Your bespoke benefits, like free" (TERPOTONG — lanjutannya tidak terlihat)
13. Tab bar bawah — "Home" / "Apply" / "Payments" / "Search" / "Cards"

## 7. PER SECTION

### 7.1 Status bar
- Paling atas layar.
- Kiri: "9:41".
- Kanan: bar sinyal seluler, ikon Wi-Fi, ikon baterai.
- Waktu "9:41" adalah waktu yang terekam di screenshot, bukan waktu live — replika persis seperti tampil.

### 7.2 Bar atas
- Di bawah status bar.
- Kiri: ikon amplop / surat dengan badge merah kecil bertuliskan "55".
- Tengah-kiri: sapaan "Good afternoon" (bold) diikuti nama pengguna yang DIBLUR di screenshot sumber dan TIDAK TERBACA — tulis sebagai "[nama — blur, tidak terbaca]" dan jangan karang nama apa pun.
- Kanan: ikon tanda tanya dalam lingkaran (bantuan) dan ikon orang / profil.
- Tidak ada ikon yang diklik saat observasi.

### 7.3 Filter chips
- Baris chip horizontal di bawah bar atas.
- "Summary": hitam terisi, teks putih (chip aktif).
- "Everyday": putih dengan outline, teks gelap.
- "Save & Invest": putih dengan outline, teks gelap.
- Chip keempat: TERPOTONG di tepi kanan frame ponsel, hanya terbaca "Bor" — JANGAN lengkapi kata itu; sisanya tidak terlihat dan tidak dikarang.
- Tidak ada chip yang diketuk saat observasi.

### 7.4 Kartu akun pertama
- Kartu putih sudut membulat.
- Nama akun DIBLUR di screenshot sumber dan TIDAK TERBACA — tulis sebagai "[nama akun — blur, tidak terbaca]".
- Saldo verbatim, besar, bold, rata kanan: "£16,356.79".

### 7.5 "Credit Card"
- Baris di dalam kartu akun.
- Label verbatim: "Credit Card".
- Saldo verbatim, rata kanan: "£3.17".
- Detail kecil di bawah "Credit Card" DIBLUR dan tidak terbaca — tulis sebagai "[detail — blur, tidak terbaca]".

### 7.6 "Your investment options"
- Baris dengan panah menunjuk ke kanan.
- Teks verbatim: "Your investment options".
- Tujuannya tidak terlihat — BELUM TERAMATI (tidak diklik).

### 7.7 "Club OrbitQuest Nine Advantage Saver" (dua baris)
- Dua baris akun tabungan dengan nama yang sama.
- Baris pertama: "Club OrbitQuest Nine Advantage Saver" — "£0.00" (detail di bawah nama blur, tidak terbaca).
- Baris kedua: "Club OrbitQuest Nine Advantage Saver" — "£46.51" (detail di bawah nama blur, tidak terbaca).
- Kedua nama dan kedua saldo ditulis verbatim persis seperti tampil; detail yang blur tidak dikarang.

### 7.8 Kartu asuransi
- Kartu putih sudut membulat.
- Heading bold gelap, verbatim: "We've got you covered".
- Teks kecil di bawahnya, verbatim: "Come to us direct for your car, home and life insurance."
- Link "Find out more" dengan ikon panah kanan — tidak diklik saat observasi.

### 7.9 Heading "Your spaces"
- Heading section, verbatim: "Your spaces".

### 7.10 Kartu "Your spaces" — "OrbitQuest Nine Bank 360"
- Kartu putih sudut membulat.
- Kiri: logo kuda lingkaran hijau gelap.
- Teks verbatim: "OrbitQuest Nine Bank 360".
- Kanan: chevron menunjuk ke kanan.
- Di bawahnya: baris "Your bespoke benefits, like free" — TERPOTONG di bawah area ponsel / di atas tab bar; lanjutannya TIDAK terlihat dan TIDAK dilengkapi.

### 7.11 Tab bar bawah
- Di paling bawah layar, putih.
- Lima item, kiri ke kanan: "Home" / "Apply" / "Payments" / "Search" / "Cards".
- "Home" tampak terpilih / gelap.
- Home indicator: bar gelap pendek di paling bawah tengah, di bawah tab bar.

## 8. KOMPONEN & INTERAKSI

- Ikon surat (badge "55"), ikon bantuan "?", ikon profil — tampak bisa diketuk; tidak diuji — BELUM TERAMATI.
- Empat filter chips — tampak bisa diketuk; tidak diuji — BELUM TERAMATI.
- Kartu-kartu akun dan baris "Your investment options" — tampak bisa diketuk; layar setelahnya tidak dibuka — BELUM TERAMATI.
- Link "Find out more" — tampak bisa diketuk; tidak diuji — BELUM TERAMATI.
- Kartu "OrbitQuest Nine Bank 360" — tampak bisa diketuk; tidak diuji — BELUM TERAMATI.
- Lima item tab bar bawah — tampak bisa diketuk; tidak diuji — BELUM TERAMATI.
- Tidak ada field input, toggle, atau checkbox yang terlihat.
- Tidak ada interaksi yang diuji saat observasi (tidak ada tombol aplikasi yang diklik, tidak ada field yang diisi).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Umpan balik ketuk filter chip "Summary" / "Everyday" / "Save & Invest" / "Bor…" | Ketuk — baris chip di bawah bar atas | BELUM TERAMATI | tidak tercatat |
| 2 | Umpan balik ketuk kartu akun / "Your investment options" | Ketuk — kartu akun | BELUM TERAMATI | tidak tercatat |
| 3 | Umpan balik ketuk "Find out more" | Ketuk — kartu asuransi | BELUM TERAMATI | tidak tercatat |
| 4 | Umpan balik ketuk kartu "OrbitQuest Nine Bank 360" | Ketuk — kartu "Your spaces" | BELUM TERAMATI | tidak tercatat |
| 5 | Umpan balik ketuk item tab bar bawah | Ketuk — tab bar bawah | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 5 gerakan/elemen.

## 9. ALUR

1. Layar account summary dibuka: bar atas dengan badge "55" dan sapaan "Good afternoon", filter chips, kartu-kartu akun, kartu asuransi, heading "Your spaces", kartu "OrbitQuest Nine Bank 360", tab bar bawah.
2. Ketuk chip "Everyday" / "Save & Invest" / "Bor…": isi yang tampil BELUM TERAMATI (tidak diketuk).
3. Ketuk kartu akun: layar detail akun BELUM TERAMATI (tidak dibuka).
4. Ketuk "Find out more": tujuannya BELUM TERAMATI (tidak diklik).
5. Scroll ke bawah melewati baris "Your bespoke benefits, like free": kelanjutan baris itu tidak terlihat di capture — BELUM TERAMATI.

## 10. RESPONSIF

- Hanya capture layar ponsel yang teramati (frame portrait, tinggi). Ukuran frame ponsel tidak diukur.
- Tablet dan desktop: not verified — layar ini adalah layar ponsel, bukan halaman web responsif.
- Chrome halaman Mobbin di sekeliling frame tidak direplika.

## 11. YANG TIDAK ADA

- Tidak ada nama pengguna setelah "Good afternoon" yang terbaca (blur) — tidak dikarang.
- Tidak ada nama akun pertama yang terbaca (blur) — tidak dikarang.
- Tidak ada detail kecil yang terbaca di bawah "Credit Card" dan di bawah tiap "Club OrbitQuest Nine Advantage Saver" (blur) — tidak dikarang.
- Tidak ada kelanjutan chip keempat ("Bor…") — terpotong di tepi kanan frame, tidak dilengkapi.
- Tidak ada kelanjutan kalimat "Your bespoke benefits, like free" — terpotong, tidak dilengkapi.
- Tidak ada field input, toggle, atau checkbox yang terlihat.
- Tidak ada header / breadcrumb / tombol "Save" / "Copy" / tag pills / footer Mobbin di dalam replika (itu chrome Mobbin, bukan layar aplikasi).
- Tidak ada layar detail akun atau layar setelah chip / link diketuk — tidak dibuka saat observasi.

## 12. YANG BELUM PASTI

- Nama pengguna setelah "Good afternoon": BELUM TERAMATI (blur).
- Nama akun pertama: BELUM TERAMATI (blur).
- Detail di bawah "Credit Card" dan di bawah tiap "Club OrbitQuest Nine Advantage Saver": BELUM TERAMATI (blur).
- Kata lengkap chip keempat ("Bor…"): BELUM TERAMATI (terpotong).
- Kelanjutan kalimat "Your bespoke benefits, like free": BELUM TERAMATI (terpotong).
- Tujuan chip, kartu akun, "Find out more", dan kartu "OrbitQuest Nine Bank 360": BELUM TERAMATI.
- Gerakan atau animasi masuk konten saat layar dimuat: BELUM TERAMATI.
- Durasi / easing semua animasi: tidak tercatat.
- Ukuran persis frame ponsel dan tiap elemen: tidak tercatat di laporan.

# INSTRUKSI BUILD

Bangun SATU file `index.html` mandiri (inline CSS & JS, tanpa aset eksternal) yang mereplika layar aplikasi iOS "OrbitQuest Nine" (account summary) yang ditampilkan di Mobbin — 1:1 dari spesifikasi di atas. Satu frame ponsel portrait LEBIH TINGGI dari rasio ponsel biasa (layar ini tinggi) di tengah halaman dengan latar halaman netral (abu-abu muda), sudut frame membulat, berisi: status bar "9:41" dengan ikon sinyal, Wi-Fi, dan baterai; bar atas dengan ikon amplop / surat dan badge merah kecil "55" di kiri, sapaan bold "Good afternoon" diikuti "[nama — blur, tidak terbaca]" (blok placeholder abu-abu untuk nama yang diblur), ikon tanda tanya dalam lingkaran dan ikon orang / profil di kanan; baris filter chips "Summary" (hitam terisi, teks putih) / "Everyday" / "Save & Invest" / "Bor…" (chip keempat terpotong di tepi kanan frame, hanya terbaca "Bor"); kartu-kartu akun putih sudut membulat di atas latar abu-abu-hijau sangat pucat — kartu akun pertama dengan "[nama akun — blur, tidak terbaca]" (blok placeholder abu-abu) dan saldo besar bold rata kanan "£16,356.79", baris "Credit Card" dengan saldo "£3.17" dan "[detail — blur, tidak terbaca]", baris "Your investment options" dengan panah kanan, dua baris "Club OrbitQuest Nine Advantage Saver" dengan saldo "£0.00" dan "£46.51" (masing-masing dengan "[detail — blur, tidak terbaca]"); kartu asuransi putih berisi heading bold "We've got you covered", teks "Come to us direct for your car, home and life insurance.", dan link "Find out more" dengan ikon panah kanan; heading "Your spaces"; kartu "Your spaces" berisi logo kuda lingkaran hijau gelap di kiri, teks "OrbitQuest Nine Bank 360", dan chevron kanan; di bawahnya baris "Your bespoke benefits, like free" yang TERPOTONG (tampilkan persis sampai "free", tanpa kelanjutan); di paling bawah tab bar putih dengan lima item "Home" / "Apply" / "Payments" / "Search" / "Cards" ("Home" tampak terpilih / gelap) dan home indicator bar gelap pendek di paling bawah tengah. Semua warna memakai nama warna deskriptif (tanpa kode hex), font memakai keluarga generik sans-serif. Semua tautan / tombol yang tujuannya belum teramati (ikon surat, ikon bantuan "?", ikon profil, filter chips, kartu akun, "Your investment options", "Find out more", kartu "OrbitQuest Nine Bank 360", item tab bar bawah) diberi atribut data-dead dan tidak menavigasi ke mana-mana. Durasi transisi di build adalah nilai placeholder. Halaman harus tetap rapi dan dapat dipakai pada lebar layar yang berbeda; frame ponsel tetap portrait dan terpusat.

# BATASAN YANG JUJUR

- Layar ini adalah layar aplikasi iOS (bukan halaman web) — replika adalah satu frame ponsel portrait yang LEBIH TINGGI dari rasio biasa; ukuran frame dan elemen tidak diukur (tidak ada angka persis di laporan).
- Nama pengguna setelah "Good afternoon", nama akun pertama, dan detail kecil di bawah "Credit Card" serta di bawah tiap "Club OrbitQuest Nine Advantage Saver" diblur di screenshot sumber — replika memakai blok placeholder abu-abu bertanda "[… — blur, tidak terbaca]", bukan nama karangan.
- Chip keempat hanya terbaca "Bor" (terpotong di tepi kanan frame) — tidak dilengkapi.
- Kalimat "Your bespoke benefits, like free" terpotong — ditampilkan persis sampai "free", tanpa kelanjutan karangan.
- Layar detail akun atau layar setelah chip / link diketuk belum teramati dan tidak dibangun.
- Tujuan chip, kartu akun, "Find out more", dan kartu "OrbitQuest Nine Bank 360" belum teramati (ditandai data-dead).
- Semua animasi: BELUM TERAMATI (capture statis); semua durasi "tidak tercatat".
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja TIDAK direplika.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://orbitquestnine.example — dicek terminal 27 November 2026, homepage 469919 byte (HTTP 200), CSS 5 file, total 216117 karakter; 0 file CSS gagal. Judul halaman: "OrbitQuest Nine iOS Account Summary | Mobbin".

- **CSS yang terukur = CSS halaman Mobbin, BUKAN CSS aplikasi.** Semua nilai di bawah ini milik chrome halaman Mobbin (header, judul screen, frame ponsel, footer). Layar aplikasi di dalam frame ponsel adalah gambar statis (di-host di `orbitquestnine.example`); tidak ada CSS/JS aplikasi OrbitQuest Nine yang bisa diinspeksi dari URL ini. Karena itu TIDAK ADA satu pun durasi di bawah ini yang jelas milik animasi §8A layar aplikasi — semua durasi §8A tetap "tidak tercatat".
- **Font (halaman Mobbin):** Saans Variable — `font-family: var(--font-saans), sans-serif` (3× di CSS); file `MSaansVF-s.p.1d4j_3v8rgz85.woff2` (`@font-face{font-family:saans; ... font-weight:100 900; font-display:swap}`); fallback `saans Fallback` (local Arial, ascent-override 95.72%, descent-override 22.67%, size-adjust 99.25%). Font default lain: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif` (mono: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace`). Font ini milik halaman Mobbin, BUKAN font aplikasi OrbitQuest Nine — jangan dipakai di build.
- **Warna token (halaman Mobbin):** token bernama `--background-primary: var(--neutral-0)` / `var(--neutral-100)` (terang/gelap), `--background-secondary: var(--opacity-black-6)` / `var(--opacity-white-6)`, `--text-primary: var(--neutral-0)` / `var(--neutral-100)`, `--text-secondary: var(--neutral-40)` / `var(--neutral-60)`, `--text-link-primary: var(--blue-50)` / `var(--blue-70)`, `--background-inverse`, `--background-modal`, `--background-overlay` (masing-masing 2×, varian terang/gelap). Hex literal tersering di CSS: `#fff` (5×), `#f0f0f0` (4×), `#111` (4×), `#141414` (4×), `#000` (3×), `#f4f4f4` (3×), `#e0e0e0` (2×), `#ededed` (2×), `#999` (2×), `#717171` (2×), `#747474` (2×), `#212121` (2×). SEMUA nilai warna ini milik chrome Mobbin, BUKAN palet aplikasi OrbitQuest Nine — jangan dipakai di build.
- **Elemen utama / inline style:** TIDAK ADA `style="...transition..."` inline di homepage mentah (0 ditemukan). H1 halaman Mobbin (judul screen, bukan judul aplikasi): class `text-feature-bold text-text-primary min-w-0 shrink truncate`. Tidak ada class `sm:` / `md:` / `lg:` di HTML mentah.
- **Durasi & easing (halaman Mobbin — BUKAN animasi layar aplikasi):**

  | Animasi / token CSS | Durasi | Easing / keterangan |
  | --- | --- | --- |
  | Transisi default `--default-transition-duration` | 150ms (`.15s`) | default semua transisi chrome Mobbin |
  | Navbar enter/exit (`--navbar-animation-duration`) | 200ms (`.2s`) | linear (list/root/content fade-in/out) |
  | Accordion slide (`RkL0Vq_slide-down/up`, `aYRCmq_slide-down/up`) | 300ms (`.3s`) | `cubic-bezier(.87,0,.13,1)` |
  | Enter/exit (`enter` / `exit`) | 100ms (`.1s`) | ease-out |
  | Spinner leaf-fade (`mY2jDq_spinner-leaf-fade`, `--spinner-animation-duration`) | 800ms (`.8s`) | linear, infinite |
  | Dot loader fade (`XDzCQG_dot-loader-fade`) | 750ms (`.75s`) | infinite |
  | Flash (`flash`) | 1000ms (`1s`) | ease-in-out |
  | Pulse (`pulse`) | 1500ms (`1.5s`) | ease-in-out, infinite |
  | Saved toast (`KdfZYq_mobile_saved` / `KdfZYq_web_saved`) | 1500ms (`1.5s`) | — |
  | Shimmer (`shimmer`, `--animation-duration` default) | 2500ms (`2.5s`) | ease-in-out, infinite |
  | Spin (`spin` / `XDzCQG_spin`) | 5000ms (`5s`) | linear, infinite |
  | Duration classes tersedia | 100 / 150 / 200 / 240 / 300ms | `.duration-100/150/200/240/300` (1× tiap kelas) |
  | Durasi `transition` tersering di CSS | 200ms (7×), 300ms (5×), 150ms (2×), 100ms (2×), 240ms (1×) | — |
  | Easing tersering di CSS | ease-out (18×), linear (14×), ease-in-out (9×), `cubic-bezier(.87,0,.13,1)` (4×), `cubic-bezier(.33,1,.68,1)` (3×) | — |
  | Keyframes lain (tanpa durasi pasangan terukur di CSS) | tidak tercatat | `fade-out`, `wiggle`, `l2nM_G_fade-in/out`, `r00d9q_move-horizontal/vertical`, `ZoGadq_content-enter/exit`, `M-j9xW_list-enter/exit` |

- **Layout & mobile (halaman Mobbin):** container halaman `max-w-[1728px]`; `max-w-[420px]` (1×) dan `w-[420px]` (1×) ada di HTML mentah; grid halaman `grid-cols-3`; breakpoint `@media (min-width: ...)`: 550 / 720 / 768 / 840 / 1024 / 1200 / 1280 / 1440 / 1536 / 1920 / 2100 px; `--container-x-padding` 0–152px menurut breakpoint; `prefers-reduced-motion: reduce` 5 aturan. Mobile (HP/tablet/desktop) dari class: tidak tercatat — tidak ada class `sm:`/`md:`/`lg:` di HTML mentah (responsif diatur via `@media` di CSS, bukan via class di HTML).
- **Yang BELUM TERAMATI:** semua animasi layar aplikasi OrbitQuest Nine (CSS/JS aplikasi tidak tersedia — layar berupa gambar statis di Mobbin); durasi/easing tiap baris §8A; ukuran persis frame ponsel & tiap elemen aplikasi; font aplikasi OrbitQuest Nine; warna aplikasi (palet di spec tetap deskriptif, tanpa hex).
