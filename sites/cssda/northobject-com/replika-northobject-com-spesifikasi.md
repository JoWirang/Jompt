# Spesifikasi Replika 1:1 — Solstice Works Lab — https://solsticeworkslab.example

Gabungan No. 953 (DPS batch 151, CSSDA; DPS #753). PARTIAL (render — bukan cookie). Diobservasi live 29 Nov 2026 ~16:30–16:40 Makkah, browser cloud Environment 1, desktop, prosedur penuh dicoba (load 2×, scroll penuh atas-bawah, hover 2×, tautan "News", reload akhir). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada cookie Accept/Reject yang diklik. Tidak ada cookie banner yang terlihat di screenshot mana pun.

## 1. Identitas

- Nama situs: Solstice Works Lab
- URL: https://solsticeworkslab.example
- Jenis: situs korporat (ilustrasi, Jepang).
- Bahasa: Jepang.
- PARTIAL: homepage ter-render sebagai halaman krem kosong di load 1, load 2, dan sepanjang scroll penuh; hero baru ter-render di final reload; section di bawah hero TIDAK pernah ter-render.

## 2. Struktur

- Hero (baru ter-render di final reload): ilustrasi di atas, teks Jepang gaya tulisan tangan "ノースのぜんぶ", tombol bundar gelap "Scroll down".
- "News" adalah anchor (#news), BUKAN halaman terpisah — dibangun sebagai section, BUKAN view.
- Section di bawah hero TIDAK dibangun (tidak pernah ter-render di screenshot).
- Urutan halaman: hero saja.

## 3. Warna

- Latar krem pucat; huruf gaya tulisan tangan abu-abu lembut; ilustrasi lembut hijau-teal, pink lembut, peach, dan biru pucat — keluarga di bawah pergola dengan pepohonan, gunung, dan burung putih; tombol bundar "Scroll down" cokelat-zaitun gelap dengan teks putih kecil.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di akhir spesifikasi ini.

## 4. Tipografi

- Huruf Jepang gaya tulisan tangan, abu-abu lembut.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di akhir spesifikasi ini.

## 5. Layout

- Hero di tengah: ilustrasi besar di atas, teks "ノースのぜんぶ" di atas ilustrasi, tombol bundar "Scroll down".

## 6. Komponen

- Hero: ilustrasi (keluarga di bawah pergola, pepohonan, gunung, burung putih), teks "ノースのぜんぶ", tombol bundar gelap "Scroll down".
- Tautan "News" (anchor #news) — section, BUKAN view.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Hero: "ノースのぜんぶ" / "Scroll down"
- Tautan: "News"
- Tidak ada teks lain yang terlihat di screenshot mana pun; semua screenshot sebelumnya adalah halaman krem pucat kosong, jadi tidak ada teks homepage lain yang dikutip.

## 8. Animasi

- Hero muncul — muncul hanya di final reload setelah beberapa view kosong; tanpa mid-transition tertangkap (BELUM).
- Horizontal scroll section — tanpa gerak menyamping terlihat di screenshot (BELUM).
- Hover pada "Scroll down" dan pada kontrol navigasi — kedua percobaan dilaporkan "covered" dan tanpa perubahan visual tertangkap (BELUM).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load / reload | Hero (ilustrasi + "ノースのぜんぶ" + tombol "Scroll down") | Hero muncul — hanya di final reload, setelah beberapa view kosong; tanpa mid-transition tertangkap | BELUM | tidak tercatat | KANDIDAT terminal (bukan TERPETAKAN; status parent BELUM): `.brandFv_mask` memakai `cloudsMask 2s steps(74) forwards` (mask wipe 2 detik, `paused` sampai `.-active`). Ikatan tidak pasti karena pemunculan hero di browser didominasi loader scroll-driven 500vh di atasnya — durasi 2 detik itu durasi wipe mask, bukan durasi "hero muncul" yang teramati |
| 2 | Scroll | Section horizontal scroll | Gerak menyamping — tanpa gerak terlihat di screenshot | BELUM | tidak tercatat | Terminal-only: scroll-driven via `horizontalScrollSticky` + GSAP, tanpa durasi tetap (tween panah 0,7 detik) |
| 3 | Hover | "Scroll down" dan kontrol navigasi | Tanpa perubahan visual tertangkap (percobaan dilaporkan "covered") | BELUM | tidak tercatat | Terminal-only: hover header logo `opacity .3s`; transisi umum `.3s/.7s` |

Terverifikasi: 0 animasi. BELUM: 3 animasi.

## 9. Halaman kedua

- Tidak ada halaman kedua — "News" adalah anchor (#news), bukan halaman terpisah: https://solsticeworkslab.example — screenshot-nya juga krem kosong. Anchor dibangun sebagai section di file index.html yang sama, BUKAN view.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- PARTIAL (render): homepage ter-render sebagai halaman krem pucat kosong di load 1, load 2, dan sepanjang scroll penuh (beberapa halaman ke bawah), padahal halaman sudah di-scroll; hero (ilustrasi + "ノースのぜんぶ" + tombol "Scroll down") baru ter-render di final reload + §11 ini.
- Percobaan hover dan klik pada navigasi dilaporkan "covered", seolah ada lapisan tak terlihat menutupi halaman + §11 ini.
- Section di bawah hero TIDAK pernah ter-render di screenshot selama sesi ini → TIDAK dibangun + §11 ini.
- "News" adalah anchor (#news), BUKAN halaman terpisah → dibangun sebagai section, BUKAN view + §11 ini. Screenshot #news juga krem kosong, jadi section dibangun kosong (krem polos, sesuai yang teramati).
- Penjelasan terminal (bukan observasi browser): homepage memakai loader fullscreen scroll-driven — `.loader` fixed menutupi seluruh halaman dengan warna krem (nilai terukur — lihat INSPEKSI TERMINAL) (persis warna "halaman kosong" di screenshot); `.loader_content` setinggi 500vh; pengguna harus scroll melewati 500vh loader sebelum hero terlihat. Jadi load 1–2 + scroll penuh yang "kosong melulu" = pengguna masih berada di dalam loader 500vh (atau aset belum selesai dimuat); hero baru ter-render setelah loader terlewati.
- Tidak ada cookie banner yang terlihat di screenshot mana pun; tidak ada tautan privacy yang terlihat di screenshot.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Yang TIDAK direplika / tidak teramati

- Section di bawah hero — tidak pernah ter-render di screenshot, TIDAK dibangun.
- Teks homepage apa pun selain "ノースのぜんぶ", "Scroll down", dan "News" — tidak terlihat di screenshot, TIDAK dibangun.
- Tidak ada banner cookie/privacy di situs ini (tidak ada teks cookie yang terlihat).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~16:49–17:00 Makkah (cara Moy: curl homepage + unduh CSS/JS + bedah python3). Homepage HTTP 200, 420.611 byte, 2,18 detik. Stack: SPA/bundel tunggal — 1 CSS (`/assets/css/index.42605d63.css`, 110.810 B, 200) + 1 JS (`/assets/js/index.bc596ff4.js`, 274.032 B, 200) + Typekit. JS menyebut Lenis (41×), GSAP (46×), Splide, ScrollTrigger (3×). Cek silang curl parent: "Solstice Works Lab" 15× — situs hidup.

- Durasi terukur (CSS):
  - Keyframes: `cloudsMask` (mask-position 0% → 100%); `slidePc` (translate 0 → 66px); `slideSp` (translate 0 → 40px); `swipe` (translate 0 → −76px, rotate 10°); `wheel` (translate 0 → 10px); `splide-loading` (rotate 0 → 1turn).
  - Pemakaian: `.loader_illust` / `.brandFv_mask` — `animation: cloudsMask 2s steps(74) forwards paused`, jalan hanya saat class `.-active` (`animation-play-state: running`). `.coachMark_mouse` — `animation: 1s ease-in-out infinite alternate slidePc`; `.coachMark_touch` — `1s ease-in-out infinite alternate slideSp`; elemen swipe — `1s ease-in-out infinite alternate swipe`; `.coachMark_wheel` — `1s ease-in-out infinite alternate wheel`; `.splide__spinner` — `splide-loading 1s linear infinite`.
  - Transisi lain: `opacity .5s linear` (loader content), `opacity .8s linear` (loader button `.-active`), `transform .7s cubic-bezier(.25,1,.5,1)` (loader cover/border), `color .3s cubic-bezier(.33,1,.68,1)`, `background-color .7s cubic-bezier(.25,1,.5,1)`, `opacity .9s .15s ease` (header logo link; hover → opacity .4, `.3s`).
  - Easing: `cubic-bezier(.16,1,.3,1)` (12×), `cubic-bezier(.33,1,.68,1)` (9×), `cubic-bezier(.25,1,.5,1)` (9×), `linear` (9×), `ease` (8×), `ease-in-out` (4×).
- Font: `dnp-shuei-gothic-gin-std, sans-serif`; `futura-pt, sans-serif`; `area-normal, sans-serif`; `ten-mincho-text, serif`. H1–H4: `font-weight: 400; font-size: inherit` (tidak ada ukuran H1 sendiri).
- Warna token (variabel): `--color-beige-10: #F6F3E9`; `--color-beige-9: #F0EDE5` (latar krem yang terlihat di screenshot kosong); `--color-beige-13: #E8E4DB`; `--color-black-5: #2D2918`; `--color-black-4: #1B1602`; `--color-beige-1: #3E3A2A`; `--color-accent: #F06235`; biru/hijau `#375E53`, `#152854`, `#29423C`.
- Breakpoint: `max-width: 47.938em` (≈767px) / `min-width: 48em` (≈768px) / `min-width: 90em` (≈1440px); tanpa breakpoint px mentah. Radius: 50%, `.625rem`, `1rem`, `.125rem`, `.1875rem`.
- Layout: header fixed vertikal kiri `width: min(4.1666666667vw, 60px); height: 100lvh` (mobile: bawah, `width: 100%`, radius `1rem 1rem 0 0`); z-index: `--loader-index: 100`, `--header-index: 60`, `--logo-index: 50`, `--frame-index: 40`.
- Penjelasan homepage kosong (catatan khusus sesuai tugas): homepage memakai **loader fullscreen scroll-driven**, bukan loader waktu:
  - `.loader { position: fixed; width: 100vw; height: 100svh; z-index: var(--loader-index); background-color: var(--color-beige-10); }` — menutupi seluruh halaman dengan warna krem `#F6F3E9` (persis warna "halaman kosong" di screenshot).
  - `.loader_content { opacity: 0; height: 500vh; }` — konten loader setinggi 500vh; `.loader_target { position: sticky; top: 0; height: 100svh; }` — pengguna harus scroll melewati 500vh loader ini sebelum hero terlihat.
  - JS: loader punya instance Lenis sendiri (`wrapper: [data-loader="target"], content: [data-loader="content"]`); timeline GSAP `loaderScaleSticky` menggerakkan langit/gunung/bangunan/bayangan/anak/wanita/pria/kayu/burung sesuai progres scroll; `checkStorage()` + `assetsLoader.loadAllAssets()` menentukan kapan loader selesai.
  - Jadi: load 1–2 + scroll penuh yang "kosong melulu" = pengguna masih berada di dalam loader 500vh (atau aset belum selesai dimuat); hero baru ter-render setelah loader terlewati — konsisten dengan "hero baru muncul di final reload". Section di bawah hero tidak pernah ter-render karena hero sendiri baru muncul di akhir sesi.
  - Horizontal scroll (JS): class `horizontalScrollSticky` (`[data-horizontal-scroll-sticky="target/item/content/body"]`) + GSAP — scroll-driven (progress-based), **tanpa durasi tetap**; panah memakai `duration: .7` (0,7 detik) pada tween `xPercent`.
  - Splide (JS): satu konfigurasi autoplay — `speed: 800, rewindSpeed: 800, arrows: !1, pagination: !1, easing: "linear", autoplay: !0, interval: 5e3` — **5e3 ms = 5000 ms = 5 detik** per slide, transisi 800 ms = 0,8 detik (slider lain `autoplay: !1`). Slider mana persisnya tidak dinamai di potongan itu — terminal-only.
- CATATAN PEMETAAN §8A:
  - r1 (hero muncul — BELUM): **KANDIDAT (bukan TERPETAKAN; status parent BELUM).** Mekanisme reveal hero terikat ke elemen yang sama: `.brandFv_mask` memakai `cloudsMask 2s steps(74) forwards` (mask wipe 2 detik, `paused` sampai `.-active`). Tapi ikatan tidak pasti karena pemunculan hero di browser didominasi loader scroll-driven 500vh di atasnya — durasi 2 detik itu durasi wipe mask, bukan durasi "hero muncul" yang teramati. Durasi §8A tetap "tidak tercatat".
  - r2 (horizontal scroll — BELUM): **BELUM — nilai terminal-only, JANGAN isi §8A.** Scroll-driven via `horizontalScrollSticky` + GSAP, tanpa durasi tetap (tween panah 0,7 detik).
  - r3 (hover — BELUM): **BELUM — nilai terminal-only, JANGAN isi §8A.** Hover header logo `opacity .3s`; transisi umum `.3s/.7s`.
  - Kandidat lain: coach-mark (mouse/touch/swipe/wheel) masing-masing 1 detik infinite alternate — indikator "scroll down", bukan baris §8A.
