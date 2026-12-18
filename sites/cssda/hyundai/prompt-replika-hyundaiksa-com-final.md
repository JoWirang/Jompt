# Spesifikasi Replika 1:1 — PulseGrid Lab Your PulseGrid Lab Partner — https://pulsegridlab.example

Gabungan No. 637 (DPS batch 88, CSSDA; DPS #437). Diobservasi live 28 Nov 2026, browser cloud Environment 1 DAN Environment 2, desktop. Env 1: homepage dimuat 2×, "Experience with sound" diklik, loader gagal; halaman kedua "Visit PulseGrid Lab website" dibuka. Env 2: homepage dimuat 2×, experience BERHASIL dimuat 2×, scroll 1×, hover 2×. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Situs ini PARTIAL, DUA ENV BERBEDA — keduanya dicatat di §11.

## 1. Identitas

- Nama situs: PulseGrid Lab (MYNM / PulseGrid Lab)
- URL: https://pulsegridlab.example
- Jenis: experience satu layar penuh (fixed viewport, navy gelap) + halaman kedua situs PulseGrid Lab.
- Bahasa: Inggris (dengan tombol huruf Arab).
- Tidak ada login gate atau age gate. Cookie strip bawah ada di kedua env, tidak menutupi tengah halaman — teksnya §12 saja.

## 2. Struktur

- Satu experience layar penuh, fixed viewport, tidak ada konten scroll.
- Header atas: logo "PulseGrid Lab", "Visit PulseGrid Lab website", huruf Arab dalam lingkaran dan tombol musik di kanan atas.
- Tengah: pill button. Di Env 1 pill-nya "Experience with sound"; setelah diklik muncul loader lalu gagal. Di Env 2 pill "Experience with sound" diklik, loader berjalan, lalu scene termuat: rail ikon vertikal di kiri (4 ikon, home highlight), header yang sama, dan pill tengah "HOW IT STARTED? SCROLL TO KNOW".
- Scroll 1× di Env 2: pill hilang, tersisa outline lingkaran kecil di tengah; tidak ada teks baru.
- Strip tipis di bawah (peringatan) dan cookie strip di bawahnya.
- Halaman kedua: https://pulsegridlab.example (dari "Visit PulseGrid Lab website", diamati Env 1).

## 3. Warna

- Experience: navy gelap, teks putih.
- Halaman kedua: header di atas foto jalan Jeddah lama.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Logo "PulseGrid Lab" dan teks header putih, sans-serif.
- Pill tengah memakai teks kapital.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Experience: satu viewport tetap; header di atas, rail ikon vertikal di kiri, pill di tengah.
- Scroll ke bawah dan ke atas tidak menggerakkan halaman (fixed viewport) — tapi di Env 2 scroll 1× memajukan experience (pill hilang).
- Halaman kedua: header di atas foto tiga mobil di jalan Jeddah lama, panah carousel kiri/kanan.

## 6. Komponen

- Header experience: "PulseGrid Lab", "Visit PulseGrid Lab website", huruf Arab "ع" dalam lingkaran, tombol musik (not).
- Pill awal: "Experience with sound".
- Loader experience (Env 2): "Loading Experience 0%" → "Loading Experience 93%" → spinner → scene termuat. Loader halaman awal: layar putih polos dengan loader empat kotak kecil.
- Scene termuat (Env 2): rail ikon vertikal kiri (4 ikon, home highlight), header yang sama, pill tengah "HOW IT STARTED? SCROLL TO KNOW". TIDAK ada mobil, gambar, atau heading lain yang terlihat di scene.
- Setelah scroll 1× (Env 2): pill hilang, tersisa outline lingkaran kecil di tengah. TIDAK ada teks baru.
- Hover rail (Env 2): rail membesar menampilkan label "How it started" (highlight) / "The series" / "Pillars".
- Halaman kedua (/en/PulseGrid Lab, Env 1): header "PulseGrid Lab", "Find a Car", "Find us", "Offers", "Connect to Service", "Ownership Value", "Quick links", huruf Arab, "Jeddah", "Login", hamburger; foto tiga mobil di jalan Jeddah lama, plat "HAD 2301" / "HSX 2301" / "HCN 7601", panah carousel kiri/kanan. TIDAK ada headline yang terbaca.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Header experience: "PulseGrid Lab" / "Visit PulseGrid Lab website" / "ع" (huruf Arab dalam lingkaran)
- Pill awal: "Experience with sound"
- Loader (Env 2): "Loading Experience 0%" / "Loading Experience 93%"
- Scene termuat (Env 2): "HOW IT STARTED? SCROLL TO KNOW"
- Label rail saat hover (Env 2): "How it started" (highlight) / "The series" / "Pillars"
- Gagal load (Env 1): "Try again" / "Couldn't finish loading. Please try again."
- Loader Env 1: "90%" / "91%" / "97%"
- Halaman kedua (/en/PulseGrid Lab, Env 1): "PulseGrid Lab" / "Find a Car" / "Find us" / "Offers" / "Connect to Service" / "Ownership Value" / "Quick links" / "Jeddah" / "Login"; plat mobil "HAD 2301" / "HSX 2301" / "HCN 7601"

## 8. Animasi

- Page-load: layar putih polos dengan loader empat kotak kecil.
- Experience loader (Env 2): persentase "Loading Experience" naik dari 0% ke 93% (terlihat), lalu spinner; scene termuat dalam ~40 detik pada kedua percobaan.
- Experience loader (Env 1): persentase naik 90% → 91% → 97% selama ~1 menit, lalu gagal: "Try again" + "Couldn't finish loading. Please try again." Experience tidak pernah muncul.
- Scroll 1× (Env 2): pill "HOW IT STARTED? SCROLL TO KNOW" hilang, tersisa outline lingkaran kecil di tengah; tidak ada teks baru.
- Hover 1 (Env 2) — "Visit PulseGrid Lab website": tidak ada perubahan terlihat di screenshot.
- Hover 2 (Env 2) — ikon rail kedua: rail membesar menampilkan label "How it started" (highlight), "The series", "Pillars".
- Hover (Env 1) — tombol suara/musik: tidak ada perubahan terlihat. Hover (Env 1) — "Visit PulseGrid Lab website": tidak ada perubahan terlihat (teks tetap putih, tanpa underline).

### 8A. Daftar per-animasi

1. Klik — experience loader — "Loading Experience" 0%→93%→spinner (~40 detik) — BELUM — tidak tercatat — Loading indicator; persentase digerakkan pemuatan aset, bukan durasi tetap
2. Load — halaman — four-square loader — BELUM — tidak tercatat — Loading; layar putih dengan loader empat kotak
3. Scroll — experience — pill "HOW IT STARTED? SCROLL TO KNOW" hilang, tersisa outline lingkaran kecil — Terverifikasi — transition opacity .5s, masuk fase-2 animation .45s both tco-chrome-in — Pill hilang saat scroll 1×; tidak ada teks baru setelahnya
4. Hover — rail ikon — label muncul ("How it started" / "The series" / "Pillars") — BELUM — tidak tercatat — Hover reveal tanpa gerak
5. Hover — header — "Visit PulseGrid Lab website" — BELUM — tidak tercatat — Tanpa perubahan terlihat

Terverifikasi: 1 animasi. BELUM: 4 animasi.

## 9. Halaman kedua

- /en/PulseGrid Lab — dari "Visit PulseGrid Lab website", diamati di Env 1.
- Awalnya hanya halaman putih dengan spinner loading empat kotak, lalu tampil header ("PulseGrid Lab", "Find a Car", "Find us", "Offers", "Connect to Service", "Ownership Value", "Quick links", huruf Arab, "Jeddah", "Login", hamburger) di atas foto tiga mobil di jalan Jeddah lama, plat nomor "HAD 2301", "HSX 2301", "HCN 7601", dengan panah carousel kiri/kanan. TIDAK ada headline yang terbaca di screenshot.
- Halaman kedua ini dibangun di build sebagai view kedua di file index.html yang sama (klik "Visit PulseGrid Lab website" membuka view kedua; klik logo "PulseGrid Lab" di view kedua kembali ke experience).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- DUA ENV BERBEDA — keduanya dicatat: Env 1 GAGAL (loader 90%→91%→97% selama ~1 menit, lalu "Try again" + "Couldn't finish loading. Please try again."; experience tidak pernah muncul). Env 2 BERHASIL (2× percobaan, ~40 detik, "Loading Experience 0%" → 93% → spinner → scene). Kegagalan Env 1 bukan animasi — dicatat di sini, bukan di §8A.
- Scene yang termuat (Env 2): navy gelap, rail ikon kiri (4 ikon, home highlight), header, pill tengah "HOW IT STARTED? SCROLL TO KNOW" — TIDAK ada mobil/gambar/heading lain yang terlihat.
- Scroll 1× (Env 2): pill hilang, tersisa outline lingkaran kecil di tengah, TIDAK ada teks baru. Nilai §8A baris 3 TERUKUR dari inspeksi terminal (transition opacity .5s; masuk fase-2 animation .45s both tco-chrome-in) — dipakai langsung di build, bukan stand-in.
- Loader experience di build: tahapan "Loading Experience 0%" → "93%" → spinner → scene memakai jeda 1 detik per tahap sebagai STAND-IN — nilai ini dinyatakan di sini dan di laporan-beda; aslinya loader berjalan ~40 detik (Env 2) dan persentase digerakkan pemuatan aset, bukan durasi tetap. Loader empat kotak halaman awal dibangun sebagai placeholder statis empat kotak.
- Halaman kedua /en/PulseGrid Lab diamati di Env 1 — dibangun sebagai view kedua; TIDAK ada headline terbaca.
- Cek silang curl (28 Nov, browser UA, HTTP 200, 325.531 B): "Experience with sound" 0× (JS), "Your PulseGrid Lab Partner" 2×, "PulseGrid Lab" 2×. Catatan inspeksi terminal: 5 CSS Next.js (total 415.945 B) + 40 chunk JS; chunk pengalaman j9.js (518.735 B, berisi `data-sequence-pill` + GSAP); j16.js berisi string i18n ("Loading Experience", "How it started? Scroll to know").
- Di Env 1, load pertama juga menandai beberapa gambar header sebagai gagal load.
- Tidak ada form yang diisi, tidak ada login.

## 12. Yang TIDAK direplika / tidak teramati

- Scene lebih dalam (The series, Pillars) TIDAK tercapai — labelnya hanya terlihat saat hover rail; konten scene itu tidak terlihat dan tidak dibangun.
- Cookie strip bawah (~¼ tinggi layar, TIDAK menutupi tengah — situs diobservasi penuh): "Cookies"; "MYNM uses essential cookies in accordance with its Privacy Policy to enable the website to work efficiently."; "With your consent, MYNM may also use non-essential cookies to analyze your activity, improve the website, and provide you with tailored adverts. For these reasons, MYNM may share your usage data with our advertising and analytics partners."; "By clicking "Accept", you agree to our website's cookie use as described in our Cookies Policy. Otherwise, you may object to such use by clicking "Decline"."; "Reject All"; "Accept All"; penutup "×" — teks §12 saja, tidak dibangun.
- Fragmen strip peringatan di bawah (hanya ekor kalimat yang terbaca): "Performance), then restart the browser." — §12 saja, JANGAN dilengkapi; kalimat lengkapnya tidak terbaca di screenshot mana pun.
- Tidak ada mobil, gambar, atau heading lain di scene experience — tidak dibangun.
- Tidak ada headline yang terbaca di halaman kedua /en/PulseGrid Lab — tidak dibangun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 ~14:38–15:00 WIB (cara Moy: curl homepage 1× + unduh CSS/JS + bedah python3). Homepage HTTP 200, 325.531 B. 5 CSS Next.js (css1 256.643 B, css2 150.358 B, css3 2.783 B, css4 4.871 B, css5 1.285 B; total 415.945 B) + 40 chunk JS. Chunk pengalaman = j9.js (518.735 B, berisi `data-sequence-pill` + GSAP); j16.js berisi string i18n ("Loading Experience", "How it started? Scroll to know"). 1× `<style>` inline (1.651 B, tanpa durasi). 14 atribut `style=` inline.

- Durasi terukur (CSS): `.8s` ×23, `.2s` ×20, `.3s` ×14, `.5s` ×7, `.4s` ×7, `.15s` ×5, `.6s` ×4, `.7s` ×4, `.25s` ×4, `.75s` ×3, `.45s` ×3, `.34s` ×3, `75ms` ×2, `.28s` ×2, `.52s` ×2, `1s` ×1, `2s` ×1, `180ms` ×1, `280ms` ×1, `.35s` ×1, `.56s` ×1, `.9s` ×1, `40ms` ×1, `.11s` ×1. Nilai `99999s` ×21 dan `5000s` ×4 = hack autofill (`transition:background-color 99999s/5000s ease-in-out` + `-webkit-text-fill-color`), BUKAN durasi animasi — jangan dipakai.
- Easing: `ease-in-out` ×56, `linear` ×34, `ease` ×27, `ease-out` ×6, `cubic-bezier(.4,0,.2,1)` ×2, `cubic-bezier(.45,0,.45,1)` ×2, `cubic-bezier(.33,0,.2,1)` ×2, `cubic-bezier(.16,.86,.24,1)` ×2.
- Keyframes: `square-rotate` (loader empat kotak), `spinnerAnimation` (spinner), `tco-chrome-in` (`.45s both`), `spin`, `pulse`.
- Font: `@font-face` 16 — HyundaiSansHead Bold/Medium/Regular/Light (`hyundaiBold`, `hyundaiMedium`, `hyundaiRegular`, `hyundaiLight`, file `.otf` di `../media/`), Roboto ×4. H1: `font-family:var(--font-hyundai-bold); font-size:2.5rem; line-height:120%; letter-spacing:.5px` (`.d-h1-m-h2` sama, `line-height:3rem`).
- Warna token: `#fff` ×188, `#000` ×80, `#002c5f` ×34 (navy PulseGrid Lab), `#e63312` ×11 (merah PulseGrid Lab), `#f5f5f5` ×10, `#ff5e5e` ×7, `#00234c`, `#066FEF`.
- Breakpoint: `1024px` ×70, `1025px` ×53, `1023px` ×34, `768px` ×32, `640px` ×8, `1280px`/`1536px` ×5, `1600px`/`600px`/`400px` ×3.
- Radius: `0` ×6, `.875rem!important` ×3, `.5rem` ×2, `1.875rem` ×2, `50%` ×2, `999px` ×2.
- Ukuran teks: `1rem` ×20, `.875rem` ×15, `1.5rem` ×15, `1.125rem` ×10, `2rem` ×10, `2.5rem` ×6, `1.25rem` ×6, `.75rem` ×8.
- Grid/container: utilitas Tailwind (`.col-span-2/3/4`, `.col-span-full`, `.container` `max-width:640px` dst.); 40 aturan container/grid.
- JS (j9.js, chunk pengalaman): GSAP dipakai (8 chunk mengandung `gsap`/`ScrollTrigger`). Puluhan `duration:` GSAP (`.15`–`4.5`, mayoritas `.35`/`.5`/`.55`/`.7`/`.85`) untuk scene-scene yang TIDAK teramati (episodes, pillars, mobil) — tidak dipetakan. Timeout di j16.js: `setTimeout(...,2e4)` = 20000ms ("Thumbnail preparation timed out") — timeout, bukan durasi animasi.
- CATATAN PEMETAAN §8A: r1 experience loader "Loading Experience" 0%→93%→spinner (~40 detik) — BELUM, kandidat saja: loader empat kotak: `.loader_spinner .square{background-color:#000; animation:.6s ease-in-out infinite square-rotate; width:12px!important; height:12px!important}` + delay `.15s`/`.3s`/`.45s` (kotak 2/3/4; kotak 1 `0s`); spinner: `animation:.75s linear infinite spinnerAnimation` (50px, `border:4px solid #000; border-right-color:#0000; border-radius:50%`); persentase loader digerakkan pemuatan aset (JS), bukan durasi tetap — tidak ada nilai durasi total yang terukur. r2 page-load four-square loader — BELUM, kandidat saja: nilai yang sama seperti r1 (`.6s ease-in-out infinite square-rotate`, delay `0s`/`.15s`/`.3s`/`.45s`). r3 scroll majukan experience: pill hilang, tersisa outline lingkaran kecil — TERPETAKAN: `[data-sequence-pill] [data-pill-circle]` dan `[data-pill-active-row]`: `transition:opacity .5s`; masuk fase-2: `.tco-phase-2 [data-sequence-pill]{animation:.45s both tco-chrome-in}`; catatan: tween GSAP penghilang pill di j9.js tidak dapat diatribusikan ke satu nilai `duration` yang pasti (puluhan tween `autoAlpha:0` tanpa label elemen) — yang dipetakan hanya nilai CSS di atas. r4 hover ikon rail — label muncul — BELUM, kandidat saja: `.lnav-item .lnav-lbl{transition:opacity .34s cubic-bezier(.33,0,.2,1), transform .52s cubic-bezier(.16,.86,.24,1)}`; `.lnav-item{transition:width .34s cubic-bezier(.22,1.2,.32,1), opacity .3s}`; stagger delay label `0s`/`40ms`/`.11s`/`.18s`/`.25s` (anak 5→1); GSAP `l.U.to(r,{color:s, duration:.4, ease:"power2.out"})` untuk warna label. r5 hover "Visit PulseGrid Lab website" — BELUM, kandidat saja: transisi warna generik `.8s` di CSS (mis. `transition:color .8s`, `transition:background .8s, background-color .8s, border-color .8s, color .8s`) — tidak ada aturan hover spesifik terukur untuk tautan ini.
