# Spesifikasi Replika 1:1 — Commonplace Press — https://commonplacepress.example

Gabungan No. 757 (DPS batch 112, Landbook). Diobservasi live 29 Nov 2026, browser cloud Env 1, desktop, homepage dimuat 2×. Observasi PARTIAL — modal promo fullscreen menutupi halaman setelah scroll, observasi dihentikan sesuai aturan. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada sign-in yang diklik, tidak ada kontrol cookie yang diklik. Modal TIDAK ditutup.

## 1. Identitas

- Nama situs: Commonplace Press
- URL: https://commonplacepress.example
- Jenis: coworking space berbasis desain (design-led coworking space) di Fort Mumbai, untuk profesional independen dan tim kecil.
- Bahasa: EN.
- Observasi PARTIAL — modal promo fullscreen "Your new Office is calling!" menutupi halaman setelah scroll; draft hanya dari hero dan konten atas yang tertangkap sebelum modal muncul. Modal ini BUKAN cookie — situs ini BUKAN grup cookie.

## 2. Struktur

- Header putih dengan logo turquoise-biru terang.
- Hero: foto besar ruang kerja terang, judul besar gelap di kiri, paragraf pendek di bawahnya.
- Di bawah hero, pita lebar berwarna turquoise-biru sempat terlihat saat modal muncul.
- Urutan halaman yang tertangkap: header — hero — pita turquoise-biru (sebagian).
- Bagian di bawah pita tidak teramati (modal menutupi halaman).

## 3. Warna

- Halaman putih dengan logo turquoise-biru terang dan teks gelap.
- Hero berupa foto ruang kerja terang.
- Pita lebar turquoise-biru di bawah hero.
- Described, no hex published. Nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Judul hero besar berwarna gelap di kiri atas foto hero.
- Paragraf pendek di bawah judul hero.
- Described, no hex published; tidak ada nama font yang dicatat di observasi browser. Nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Header satu baris: logo di kiri.
- Hero dua kolom: teks di kiri, foto besar ruang kerja.
- Pita lebar turquoise-biru penuh lebar di bawah hero.
- Tata letak bagian di bawah pita tidak teramati.

## 6. Komponen

- Hero: "More than just a pretty space." — "A design-led coworking space based in Fort Mumbai for independent professionals and small teams. We" — "Become a member" — "Apply now".
- Konten atas yang tertangkap: "Join our community" — "2/10" — "Joining with a team?" — "Get a room" — "2/5" — "Meet your neighbours" — "We make it work for you!".
- Urutan pasti komponen di bawah hero tidak teramati (modal muncul saat scroll); komponen di atas dibangun dalam urutan sebagaimana tercatat di laporan observasi, tanpa mengarang urutan yang tidak terlihat.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot, sebelum modal muncul:

- Hero: "More than just a pretty space." / "A design-led coworking space based in Fort Mumbai for independent professionals and small teams. We" (terpotong di screenshot — kalimat tidak selesai tertangkap) / "Become a member" / "Apply now"
- Konten atas: "Join our community" / "2/10" / "Joining with a team?" / "Get a room" / "2/5" / "Meet your neighbours" / "We make it work for you!"

## 8. Animasi

- Tidak ada gerak yang terukur sebelum modal muncul; hover tidak dites (modal muncul saat scroll, sebelum hover sempat dites).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Scroll / waktu di halaman | Modal fullscreen "Your new Office is calling!" | Modal muncul menutupi halaman; tidak ada slide atau fade yang teramati dalam dua keadaan | BELUM | tidak tercatat | Modal TIDAK dibangun; teksnya hanya di §12 |

Terverifikasi: 0 animasi. BELUM: 1 animasi.

## 9. Halaman kedua

- Tidak ada halaman kedua yang dibuka — observasi dihentikan saat modal menutupi halaman, sebelum halaman kedua sempat dibuka. Tidak ada halaman kedua yang dibangun.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- PARTIAL — modal promo fullscreen, BUKAN cookie: modal "Your new Office is calling!" menutupi halaman setelah scroll; observasi dihentikan sesuai aturan. Situs ini BUKAN grup cookie. Modal TIDAK dibangun; teksnya hanya di §12.
- Hover tidak dites dan halaman kedua tidak dibuka — keduanya tertunda karena observasi berhenti di modal.
- Bagian halaman di bawah pita turquoise-biru tidak teramati — tidak dibangun.
- Paragraf hero terpotong di screenshot ("…small teams. We") — dibangun apa adanya sesuai teks yang tertangkap.
- Tidak ada kontradiksi internal yang tercatat untuk situs ini.
- Tidak ada stand-in untuk situs ini (0 Terverifikasi; satu-satunya baris §8A BELUM, durasi "tidak tercatat").
- Inspeksi terminal: modal TIDAK ditemukan di aset homepage (HTML, page JSON thunderbolt, master JSON, maupun JSON halaman private-office landing page) — kemungkinan disajikan dinamis; tidak ada nilai terukur untuk modal.

## 12. Yang TIDAK direplika / tidak teramati

- Modal promo fullscreen — teks yang terlihat di screenshot: "1 Private Office will be available soon" / "Your new Office is calling!" / "A gorgeous private office where your team can walk in and get straight to work, with the vibrant energy, flexibility and benefits of the best coworking community in the city." / "Let's have a coffee this week?" / "THIS IS OUR DREAM OFFICE!" — TIDAK dibangun; teksnya hanya dicatat di sini.
- Hover (semua elemen) — tidak dites.
- Halaman kedua — tidak dibuka.
- Bagian halaman di bawah pita turquoise-biru — tidak teramati (modal menutupi halaman).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 968.515 B, ~1,53 detik. Situs Wix (thunderbolt). CSS situs menyatu dengan CSS framework Wix di 24 blok inline `<style>` (204.932 B); tidak ada satu file CSS situs yang berdiri sendiri. Cek silang curl: "More than just a pretty space." 200, 969.742 B, 1×. File mentah hanya di /tmp/ministryofnew-cek, sudah dihapus setelah selesai.

- Modal promo "Your new Office is calling!" TIDAK ditemukan di HTML homepage, di page JSON thunderbolt homepage, di master JSON, maupun di JSON halaman private-office landing page. Halaman popup yang terdaftar di Wix (`lightbox.popupPages`) hanya tiga: `br191` "Take Five Session", `rj9ne` "Site Menu", `rj9ng` "Side Cart" — tidak satu pun yang cocok dengan modal tersebut. Tidak ada konfigurasi pemicu (delay/scroll-trigger/`showPopup`) di kedua JSON tersebut. Modal kemungkinan disajikan dinamis (aplikasi popup Wix / layanan pihak ketiga) — tidak terukur dari aset statis homepage.
- Aset yang dibedah: page JSON thunderbolt homepage (256.031 B) + master JSON (92.664 B) + JSON private-office landing page (69.714 B).
- Variabel durasi transisi Wix: `--transition-duration: 1000ms` (5 pemakaian), `--transition-duration: 0ms` (1 pemakaian).
- Transisi generik (framework Wix, berlaku site-wide): `opacity .5s, visibility .5s`; `opacity var(--transition-duration) cubic-bezier(.37, 0, .63, 1)`; `opacity var(--transition-duration) cubic-bezier(.64, 0, .78, 0)`; `opacity var(--transition-duration) cubic-bezier(.22, 1, .36, 1)`; `transform var(--transition-duration) cubic-bezier(.87, 0, .13, 1)`; `all .2s, visibility`; `all .2s ease-in`; `all .2s`; `outline 10ms`; `filter .8s ease-in`; `border-color .4s ease 0s, background-color .4s ease 0s`; `color .4s ease 0s`; `opacity .5s ease 0s`; `all 0.2s ease, visibility 0s`; `opacity .1s ease 0s` (fade next) / `opacity .5s ease 0s` (fade prev).
- Durasi lain yang muncul: `.6s` (7×), `.35s` (2×), `.5s` (9×), `.2s` (10×), `10ms` (2×), `.8s` (8×), `.1s`, `.4s` (4×), `0s` (5×), `1s`, `1000ms` (5×), `360ms` (2×), `350ms` (3×). Nilai `2s` (15×), `5s` (10×), `8s` (8×), `6s` (7×), `35s` (3×), `1200ms` (2×) sebagian besar adalah durasi slideshow/gallery, BUKAN transisi elemen — jangan dipakai sebagai durasi animasi elemen tanpa konteks.
- Keyframes: `slide-horizontal-new`, `slide-horizontal-old`, `slide-vertical-new`, `slide-vertical-old`, `out-in-new`, `out-in-old`, `irnogM`, `x9GeVl`, `motion-fadeIn`, `motion-floatIn`, `motion-punchIn`.
- Motion preset Wix (aturan site-wide, contoh terukur): `#comp-k9tq73fi:not([data-motion-enter="done"]) { animation: motion-fadeIn 360ms 1ms cubic-bezier(0.55, 0.055, 0.675, 0.19) backwards 1 paused, motion-punchIn 1200ms 1ms linear backwards 1 paused; }` — PERINGATAN: comp tersebut (`FiveGridLine`, garis pemisah) menurut master JSON berada di halaman `hy5ud`, BUKAN homepage; nilai 360ms/1200ms adalah preset motion Wix, bukan nilai terukur elemen homepage.
- Font: `Wix Madefor Text, Helvetica, sans-serif`; `avenir-lt-w01_35-light1475496`; `avenir-lt-w01_85-heavy1475544`; `din-next-w01-light`; `helvetica-w01-roman`; fallback `Arial, Helvetica, sans-serif`.
- Warna token: `#00FFEE` (turquoise — kemungkinan warna aksen situs), `#116dff`, `#7fccf7`, `#3899ec`, `#E2E2E2`, `#8F8F8F`, `#5f6360`, `#757575`, `#080808`, `#000`, `#fff`.
- Breakpoint: tidak ada breakpoint layout di CSS inline (hanya `@media (prefers-reduced-motion: reduce)`, `@media (forced-colors: active)`, `@media (hover: none)`).
- Radius: `24px`, `100px`, `300px`, `50%`, `2px`, `0px`, `var(--rd, 5px)`. Ukuran teks (di CSS inline): 10px, 12px, 14px, 15px (sebagian besar ukuran teks Wix ada di inline style per elemen, bukan di stylesheet).
- Posisi: `position: sticky` 2×, `position: fixed` 4× (framework Wix); `:hover` 99× (mayoritas aturan framework).
- CATATAN PEMETAAN §8A — semua terminal-only (0/1 Terverifikasi), TIDAK ADA fill:
  - r1 modal fullscreen "Your new Office is calling!" — tidak terpetakan: tidak ada aturan CSS/JS di aset homepage yang dapat diatribusikan ke modal ini (konten modal tidak ada di HTML/JSON; tidak ada durasi open/close; popupPages Wix yang terdaftar tidak cocok). Nilai generik Wix (mis. `opacity .5s` / `--transition-duration: 1000ms`) adalah milik framework, bukan milik modal — TIDAK dipakai sebagai pemetaan. Baris tetap BELUM, nilai terminal-only: tidak ada.
