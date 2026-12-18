# Spesifikasi Replika 1:1 — LatticeCore North — https://latticecorenorth.example

Gabungan No. 659 (DPS batch 92, Mobbin; DPS #459). Diobservasi live 28 Nov 2026, browser cloud Environment 1, desktop, homepage dimuat 1× SAJA — PARTIAL, grup cookie. Dialog cookie besar muncul menutupi sebagian halaman, sehingga sesuai aturan: TIDAK ada klik "Accept all"/"Manage settings", TIDAK ada hover, TIDAK ada reload, TIDAK ada halaman kedua. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login.

## 1. Identitas

- Nama situs: LatticeCore North
- URL: https://latticecorenorth.example
- Jenis: platform belajar bahasa online — homepage (sebagian tertangkap).
- Bahasa: Inggris.
- Observasi PARTIAL: dialog cookie besar "Enjoy a More Personalized Experience" di kanan bawah menutupi sebagian halaman; hover + halaman kedua PENDING menunggu keputusan Jo.

## 2. Struktur

- Banner atas Black Friday dengan countdown (hari / jam / menit / detik).
- Header: "LatticeCore North" / "Learn" / "LatticeCore North Live" / "LatticeCore North for Business" / "Help" / "Log In" / "Get Started".
- Hero: "Speak a new language with confidence" / "Learn a new language with LatticeCore North." / "Choose a language" + daftar bahasa.
- "Get Started" / "Try for free" / "Learn more".
- "Learn a language" / "Choose a language" + daftar bahasa (ulang).
- "Learn at your own pace" / "Learn at your own pace" (sebagian tertutup dialog cookie di kanan).
- Urutan halaman (yang tertangkap): banner Black Friday + countdown — header — hero — daftar bahasa — "Get Started" / "Try for free" / "Learn more" — "Learn a language" — "Learn at your own pace" (sebagian tertutup dialog).

## 3. Warna

- Latar putih.
- Teks judul hitam tebal.
- Tombol "Get Started" hijau gelap.
- Area ilustrasi hero kuning pucat / krem.
- Teks isi kecil abu-abu polos.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Judul tebal hitam besar.
- Teks isi kecil polos.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu kolom, konten terpusat; banner countdown di paling atas.
- Daftar bahasa ditampilkan sebagai pilihan (Spanish, French, German, dst.).
- Dialog cookie besar menutupi bagian kanan bawah halaman.
- Header tetap di atas di screenshot setelah scroll.

## 6. Komponen

- Banner atas: "Black Friday Sale: up to 65% off" / "02 days" / "05 hours" / "53 minutes" / "06 seconds" — nilai detik berubah menjadi "03 seconds" di screenshot berikutnya (countdown berdetak).
- Header: "LatticeCore North" / "Learn" / "LatticeCore North Live" / "LatticeCore North for Business" / "Help" / "Log In" / "Get Started".
- Hero: "Speak a new language with confidence" / "Learn a new language with LatticeCore North." / "Choose a language" / "Spanish" / "French" / "German" / "Italian" / "Portuguese" / "Russian" / "Dutch" / "Turkish" / "Polish" / "Swedish" / "Norwegian" / "Danish" / "Indonesian" / "English".
- "Get Started" / "Try for free" / "Learn more".
- "Learn a language" / "Choose a language" / "Spanish" / "French" / "German" / "Italian" / "Portuguese" / "Russian" / "Dutch" / "Turkish" / "Polish" / "Swedish" / "Norwegian" / "Danish" / "Indonesian" / "English".
- "Learn at your own pace" / "Learn at your own pace" (sebagian tertutup dialog di kanan).

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Banner atas: "Black Friday Sale: up to 65% off" / "02 days" / "05 hours" / "53 minutes" / "06 seconds"
- Header: "LatticeCore North" / "Learn" / "LatticeCore North Live" / "LatticeCore North for Business" / "Help" / "Log In" / "Get Started"
- Hero: "Speak a new language with confidence" / "Learn a new language with LatticeCore North." / "Choose a language" / "Spanish" / "French" / "German" / "Italian" / "Portuguese" / "Russian" / "Dutch" / "Turkish" / "Polish" / "Swedish" / "Norwegian" / "Danish" / "Indonesian" / "English"
- "Get Started" / "Try for free" / "Learn more"
- "Learn a language" / "Choose a language" / "Spanish" / "French" / "German" / "Italian" / "Portuguese" / "Russian" / "Dutch" / "Turkish" / "Polish" / "Swedish" / "Norwegian" / "Danish" / "Indonesian" / "English"
- "Learn at your own pace" / "Learn at your own pace"

## 8. Animasi

- Countdown Black Friday berdetak: nilai detik berubah antar screenshot (06 → 03 detik) — jam live JS.
- Scroll: header tetap di atas di screenshot setelah scroll.
- Load (tertunda): dialog cookie muncul di sisi kanan halaman; tidak ada fade berwaktu yang terukur.
- Tidak ada animasi lain dengan durasi terukur yang teramati.

### 8A. Daftar per-animasi

1. Load (otomatis) — countdown Black Friday ("02 days 05 hours 53 minutes 06 seconds") — nilai detik berubah antar screenshot (06 → 03 detik) — countdown berdetak sekali per detik — Terverifikasi — 1 detik (1000 ms) — Terukur dari JS situs: setTimeout(…,1e3) di chunk 9910-9dbb81bb4e6cc8b2.js, state dihitung ulang tiap 1000 ms
2. Scroll — header — tetap di atas di screenshot setelah scroll — BELUM — tidak tercatat — Sticky/fixed bukan gerak
3. Load (tertunda) — dialog cookie — muncul di sisi kanan halaman — BELUM — tidak tercatat — Tidak ada fade terukur

Terverifikasi: 1 animasi. BELUM: 2 animasi.

## 9. Halaman kedua

- TIDAK ADA halaman kedua — observasi dihentikan di dialog cookie sesuai aturan grup cookie; halaman kedua PENDING menunggu keputusan Jo. Build hanya berisi homepage yang tertangkap.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- PARTIAL grup cookie (situs ke-12 grup cookie): dialog cookie besar di kanan bawah "Enjoy a More Personalized Experience" menutupi sebagian halaman — BUKAN strip kecil. Tombol "Accept all"/"Manage settings" TIDAK diklik. Hover + halaman kedua PENDING menunggu keputusan Jo — JANGAN dibangun, hanya dicatat di sini dan di §12.
- Countdown Black Friday = jam live JS 1 detik ("02 days 05 hours 53 minutes 06 seconds", berdetak) — dibangun dengan JS nyata mulai dari nilai teramati. Promo time-bound Black Friday — nilai awal countdown adalah nilai saat observasi, akan terus berjalan di build.
- Bagian "Learn at your own pace" sebagian tertutup dialog di kanan — dibangun judulnya saja seperti yang tertangkap, tanpa dialog.
- TIDAK ada stand-in durasi di situs ini — satu-satunya durasi §8A yang terisi adalah r1 yang TERUKUR (1 detik / 1000 ms); r2 dan r3 "tidak tercatat".

## 12. Yang TIDAK direplika / tidak teramati

- Dialog cookie — teks: "Enjoy a More Personalized Experience" / "We use cookies and similar technologies to personalize your experience, analyze site traffic, and deliver tailored ads. You can accept all cookies or manage your settings. For more information, see our Privacy Policy." / "Accept all" / "Manage settings" — TIDAK dibangun, hanya dicatat di sini. Dialog berada di kanan bawah, menutupi sebagian section "Learn at your own pace".
- Hover — TIDAK dilakukan (observasi dihentikan di dialog cookie) — tidak ada hover yang dibangun.
- Halaman kedua — TIDAK dibuka — tidak ada view kedua yang dibangun.
- Bagian homepage di bawah "Learn at your own pace" — TIDAK teramati (tertutup dialog / observasi dihentikan) — tidak dibangun.
- Tidak ada chat widget atau pop-up lain yang terlihat sebelum observasi dihentikan.
- Ilustrasi hero kuning pucat / krem — tidak ada aset gambar; dibangun sebagai area berwarna polos.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 (cara Moy: curl homepage + unduh CSS + bedah python3; untuk baris §8A Terverifikasi yang digerakkan JS digrep chunk JS situs). Homepage HTTP 200, 221.695 byte (cocok dengan cek silang laporan: 221.678 B).

- CSS: 1 file eksternal (2.507 B) + inline `<style>` 1 blok (73.662 B).
  - `latticecorenorth.example` (2.507 B)
- H1: `<h1 color="#151515" class="sc-9dffa68f-0 dCujRY sc-a96da89-3 iSyGyQ">`. `max-w-`/`grid-cols-` 0× di CSS; `container` 0× di HTML.
- Durasi (nilai persis): `100ms` 16×, `0.1s` 8×, `0s` 8×, `300ms` 6×, `2s` 4×. Total deklarasi `transition`: 34, `animation`: 8.
  - Nilai bernama: `transition:color 0.1s ease-in-out 0s`, `transition:all 100ms ease-out`, `transition:transform 300ms ease`; `animation-name:fade-in`, `animation-duration:2s` (generik, tidak terikat ke elemen §8A).
- Keyframes: `fade-in` 2×.
- Easing: `ease-out` 16×, `ease-in-out` 8×, `ease-in` 4×, `ease` 3×.
- Font: `Graphik LatticeCore North LCG,sans-serif` 17× (+ `Graphik LatticeCore North LCG` 9×), `Feature Text LC,serif` 8× (+ `Feature Text LC` 3×). `@font-face` 7×.
- Warna (hex terbanyak): `#151515` 56×, `#ffffff` 40×, `#fe4d01` 11×, `#e54501` 10×, `#cb3e01` 10×, `#f6f4ef` 7×, `#bebbb1` 4×, `#efeeeb` 4×, `#d7d4cf` 4×, `#e7e5e2` 3×, `#46443f` 3×, `#dfddd8` 3×, `#ffd966` 3×, `#34332f` 2×, `#57554f` 2×.
- Breakpoint: `1032px` 69×, `720px` 62×, `1440px` 51×, `0px` 35×, `1600px` 14×, `360px` 1×.
- Border-radius: `4000px` 17×, `4px` 8×, `8px` 3×, `12px` 2×, `16px` 2×, `0` 1×.
- Ukuran teks: `1rem` 13×, `1.5rem` 11×, `0.875rem` 9×, `2rem` 9×, `2.5rem` 6×, `0.75rem` 5×, `inherit` 4×, `1.25rem` 2×, `14px` 2×, `16px` 2×, `8px` 1×.
- Inline style di HTML: 17 atribut `style=`, 0 mengandung durasi/animasi. Tidak ada `data-interval`/`autoplay`/`setInterval`/`setTimeout` di HTML.
- BUKTI JS COUNTDOWN (r1 — TERPETAKAN): chunk `9910-9dbb81bb4e6cc8b2.js` — fungsi `w()` menghitung sisa waktu dari `end_date` (`endDate:t.end_date` di `pages/index-46c3d6917634a90e.js`): `n={days:{time:e,…},hours:{time:t,…},minutes:{time:a,…},seconds:{time:r,…}}` dengan `r=Math.floor(i%6e4/1e3)`; lalu `(0,a.useEffect)(()=>{d&&setTimeout(()=>{p(w())},1e3)})` — state dihitung ulang tiap `1e3` = **1000ms = 1 detik**. Nilai detik tampil `padStart(2,"0")` (`"02 days 05 hours 53 minutes 06 seconds"` di observasi).
- Terminal-only JS lain: chunk `5239-1c7adb2326e41543.js` berisi slider `window.setInterval(()=>j(1),5e3)` (auto-advance 5 detik) — tidak terikat baris §8A mana pun, terminal-only, JANGAN dipakai sebagai fill.
- CATATAN PEMETAAN §8A:
  - **r1 (countdown Black Friday berdetak — T): TERPETAKAN — 1 detik (1000ms).** Bukti JS di atas (chunk `9910-9dbb81bb4e6cc8b2.js`, `setTimeout(…,1e3)`). CSS `fade-in 2s` bukan milik countdown.
  - r2 (header sticky — BELUM): TIDAK ADA NILAI TERMINAL. Sticky = posisi, tanpa durasi di CSS.
  - r3 (dialog cookie muncul — BELUM): TIDAK ADA NILAI TERMINAL. `fade-in 2s` generik tidak terikat ke dialog; tidak ada aturan kemunculan dialog.
