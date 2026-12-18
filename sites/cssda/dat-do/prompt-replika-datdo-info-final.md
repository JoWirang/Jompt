# Spesifikasi Replika 1:1 — Sable & Co Press — https://sablecopress.example

Gabungan No. 579 (DPS batch 76, CSSDA; DPS #379). Diobservasi live 28 Nov 2026, browser cloud, desktop, homepage dimuat 2× (load + reload), di-scroll atas–bawah, hover 2× pada "( Typeface )", satu halaman kedua dibuka (( Info ) → #info, anchor, URL sama). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang menutupi halaman.

## 1. Identitas

- Nama situs: Sable & Co Press (Portfolio).
- URL: https://sablecopress.example
- Jenis: portfolio graphic designer / art director (brand identity, visual communication, type design) — satu viewport, scroll mengganti proyek featured + halaman kedua #info (anchor, URL sama).
- Bahasa: Inggris (pilihan "EN / VI" di header).
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Header: nama kecil "đạt đỗ" kiri atas, "EN / VI", "Portfolio © 2026", tautan "(Typeface)" / "(Info)" / "(Blog)".
- Satu viewport portfolio: potret besar di kiri, layanan + proyek featured di kanan, strip melengkung berisi thumbnail proyek di bawah.
- Scroll tidak membuka footer terpisah; scroll mengganti proyek featured.
- Urutan halaman: header — potret + layanan + proyek featured — strip thumbnail bawah — (view kedua: #info).

## 3. Warna

- Latar abu-abu pucat dan off-white, teks hitam.
- Potret halftone hitam-putih pria bertopi.
- Gambar proyek abu-abu muted dan beige, nama proyek hitam besar.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- TIDAK ADA headline besar — "đạt đỗ" kecil di kiri atas.
- Nama proyek besar hitam.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Dua belah: kiri stage abu-abu (potret), kanan panel info putih (layanan + proyek featured).
- Header di atas, strip thumbnail melengkung di bawah.
- View kedua #info memakai layout yang sama.

## 6. Komponen

- Header: "đạt đỗ", "EN / VI", "Portfolio © 2026", "(Typeface)", "(Info)", "(Blog)".
- Tagline: "Brand identity designer with over 10 years of experience".
- Daftar "Services": Logo Design, Branding, Visual Identity, Typeface Design, Print & Publications Design.
- Daftar "Other roles": Teaching, Speaking, Advising.
- Proyek featured: nomor / tahun / nama / layanan.
- Strip bawah: nama proyek ("SEESON", "Phê·La", "8189" [terpotong]).
- Badge melingkar: "HOLD TO SEE SUPERPOWER" di pembagi tengah.
- View #info: teks bio, pita logo melingkar, tombol "Email" / "Be" / "Phone".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- "đạt đỗ"
- "EN / VI" / "Portfolio © 2026" / "Brand identity designer with over 10 years of experience" / "(Typeface)" / "(Info)" / "(Blog)"
- "Services" / "Logo Design" / "Branding" / "Visual Identity" / "Typeface Design" / "Print & Publications Design"
- "Other roles" / "Teaching" / "Speaking" / "Advising"
- Proyek featured, sesuai pergantian saat scroll: "01" / "2025" / "Seeson" / "Logo Design, Typeface Design"; "08" / "2026" / "ISHCMC – American Academy" / "Logo Design, Brand Identity, Typeface Design"; "02" / "2025" / "Phê La" / "Logo Design, Brandsign Direction"; "04" / "2026" / "the Cocoon Vietnam" / "Logo Design, Brand Identity"; "09" / "2020" / "Cololab" / "Logo Design, Typeface Design"
- Strip bawah: "SEESON" / "Phê·La" / "8189" [terpotong di beberapa tempat]
- Badge: "HOLD TO SEE SUPERPOWER"
- View #info: "Info"; "An independent graphic designer and art director based in Vietnam, focused on brand identity, visual communication and type design."; "With over 10 years in the industry, Đạt has worked at a range of agencies and creative studios and taken part in independent projects, collaborating with businesses and individuals across many fields."; tombol "Email" / "Be" / "Phone"
- Pita logo di view #info: pita logo melingkar, dengan "SEESON" terbalik.

## 8. Animasi

- Load/reload: loading screen "đạt đỗ" lalu homepage muncul.
- Scroll atas–bawah: proyek featured berganti (potret, nama, nomor, tahun) dan strip thumbnail bawah berputar/melengkung.
- Hover "( Typeface )" 2×: hover pertama tidak ada perubahan warna; hover kedua cincin kecil muncul di bawah link.
- Scroll ke proyek Phê La: badge "HOLD TO SEE SUPERPOWER" muncul di pembagi tengah.
- Tidak ada durasi animasi yang terisi di §8A — tidak satu pun baris §8A yang terisi durasi; nilai terminal untuk baris 1 dan baris 3 hanya ada di section INSPEKSI TERMINAL pada prompt final.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Load — loading screen "đạt đỗ" lalu homepage muncul | BELUM | tidak tercatat | Loading indicator; nilai terminal 1,2 detik tidak diisi (baris BELUM) |
| 2 | Scroll — proyek featured berganti + strip thumbnail bawah berputar/melengkung | Terverifikasi | tidak tercatat | Gerak strip yang terverifikasi; pergantian proyek sendiri instan (lihat §11) |
| 3 | Hover "( Typeface )" — cincin kecil muncul di bawah link | BELUM | tidak tercatat | Hover state; nilai terminal (scale 0,32 detik / opacity 0,24 detik / rotate 0,4 detik) tidak diisi (baris BELUM) |
| 4 | Scroll ke Phê La — badge "HOLD TO SEE SUPERPOWER" muncul di pembagi tengah | BELUM | tidak tercatat | Kemunculan, bukan animasi |

Terverifikasi: 1 animasi. Belum teramati: 3 animasi.

## 9. Halaman kedua

- ( Info ) — anchor, URL sama: https://sablecopress.example — dibangun sebagai second view di file yang sama (klik "( Info )"; tautan kembali ke homepage).
- H1 view: "Info".
- "An independent graphic designer and art director based in Vietnam, focused on brand identity, visual communication and type design."
- Pita logo melingkar, dengan "SEESON" terbalik.
- "With over 10 years in the industry, Đạt has worked at a range of agencies and creative studios and taken part in independent projects, collaborating with businesses and individuals across many fields."
- Tombol: "Email" / "Be" / "Phone" — statis, tanpa detail kontak yang teramati.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- TIDAK ADA headline besar — "đạt đỗ" kecil di kiri atas; build mempertahankan nama kecil di kiri atas, bukan headline besar.
- Pergantian proyek (§8A baris 2, Terverifikasi): proyek featured berganti saat scroll (01 Seeson 2025 → 08 ISHCMC – American Academy 2026 → 02 Phê La 2025 → 04 the Cocoon Vietnam 2026 → 09 Cololab 2020); pergantian proyek sendiri INSTAN — yang terverifikasi geraknya adalah strip thumbnail bawah yang berputar/melengkung. Di build: pergantian proyek instan (tanpa transisi), strip berubah posisi/lengkungnya seketika mengikuti proyek aktif.
- Loading screen (§8A baris 1, BELUM — loading indicator): di build loading screen "đạt đỗ" dibangun sebagai overlay statis yang langsung hilang saat load, tanpa fade — karena durasi tidak tercatat dan efeknya slide (bukan fade) di CSS; dicatat di laporan-beda.
- Hover "( Typeface )" (§8A baris 3, BELUM): hover pertama tidak ada perubahan warna yang terlihat; hover kedua cincin kecil muncul di bawah link. Di build: hover state menampilkan cincin kecil di bawah link, tanpa perubahan warna, tanpa durasi; perbedaan hover pertama/kedua tidak bisa direplika sebagai state dan dicatat di laporan-beda.
- Badge "HOLD TO SEE SUPERPOWER" (§8A baris 4, BELUM — kemunculan, bukan animasi): badge melingkar di pembagi tengah, muncul saat proyek featured adalah Phê La. Di build: badge tampil saat proyek Phê La aktif dan hilang saat proyek lain aktif, seketika tanpa transisi; tidak ada aksi hold yang teramati, jadi tidak ada aksi hold yang dibangun.
- Strip bawah "SEESON", "Phê·La", "8189" [terpotong di beberapa tempat] — dikutip apa adanya, tidak dilengkapi.
- "Logo Design, Brandsign Direction" pada Phê La dikutip verbatim; tidak dikoreksi.
- Potret: potret halftone hitam-putih pria bertopi — di build diganti placeholder berlabel "[Gambar] Potret halftone hitam-putih pria bertopi".
- Gambar proyek (abu-abu muted / beige) — di build diganti placeholder berlabel "[Gambar] Gambar proyek {nama}".
- Pita logo view #info — di build diganti pita berlabel "[Gambar] Pita logo melingkar" dengan "SEESON" dan "SEESON" terbalik.
- Tautan "(Typeface)" dan "(Blog)" tidak dibuka sebagai halaman kedua — hanya "( Info )" yang dibuka; keduanya tidak dibangun sebagai halaman (lihat §12).
- Tidak ada video yang main; tidak ada live clock/counter; tidak ada form yang diisi.

## 12. Yang TIDAK direplika / tidak teramati

- Footer — tidak teramati; scrolling tidak membuka footer terpisah.
- Daftar lengkap proyek — tidak teramati; hanya proyek featured yang muncul saat scroll yang dikutip dan dibangun.
- Detail kontak di luar tombol "Email" / "Be" / "Phone" di view #info — tidak teramati.
- Halaman "(Typeface)" dan "(Blog)" — tidak dibuka saat observasi; tidak dibangun sebagai halaman; tautannya tampil sebagai teks navigasi saja.
- Harga — tidak teramati.
- Tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
- Tidak ada video yang main; tidak ada form yang diisi.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 262.914 byte. Stylesheet: inline `<style>` besar (82.025 byte) + `assets/type.css` (2.489 byte, HTTP 200) + `assets/micro.css` (7.049 byte, HTTP 200). 83 atribut inline `style`. Tidak ada file JS eksternal (logika inline di HTML; satu script hanya Cloudflare email-decode).

- Variabel easing: `--m-ease: cubic-bezier(.22, 1, .36, 1)`; `--ease-out: cubic-bezier(.16, 1, .3, 1)`; easing dominan lain `cubic-bezier(.76, 0, .24, 1)` (36×), `cubic-bezier(.7, 0, .84, 0)` (14×), `cubic-bezier(.65, 0, .35, 1)` (8×).
- Durasi (paling sering): `.9s` (27×), `.3s` (26×), `.15s` (25×), `.6s` (16×), `1s` (16×), `.2s` (15×), `.45s` (13×), `1.3s` (9×), `.8s` (9×), `.4s` (8×), `70ms` (6×, stagger), `.5s` (6×), `1.2s` (5×), `1.1s` (5×), `1.35s` (4×), `60ms`/`45ms` (stagger), `1.4s` (3×), `1.6s` (2×).
- Easing: `cubic-bezier(.76, 0, .24, 1)` (36×), `ease` (31×), `cubic-bezier(.16, 1, .3, 1)` (20×), `cubic-bezier(.7, 0, .84, 0)` (14×), `cubic-bezier(.65, 0, .35, 1)` (8×), `linear` (4×), `ease-out` (3×), `cubic-bezier(.7, 0, .2, 1)`, `cubic-bezier(.77, 0, .175, 1)`, `cubic-bezier(.45, 0, .25, 1)`, `cubic-bezier(.22, 1, .36, 1)`, `ease-in-out` (1×).
- @keyframes (3): `sheen` (to `translateX(100%)`, dipakai `animation: sheen 1.4s` — shimmer foto saat loading), `m-reline` (dipakai `.75s var(--m-ease)`), `m-arrow` (dipakai `.6s var(--m-ease)`).
- Font: `--font: "ABC Areal", "Helvetica Neue", Arial, sans-serif` (satu-satunya font keluarga di seluruh CSS; teks badge `.snip-hold text` `500 6.2px/1 "ABC Areal", ...`).
- Warna: `--ink: #000`, `--paper: #fff`, body background `#dedede`, `#c1c1c1`, `#bcbcbc`, `#212121`, `#ececec`, `#262626`; teks `.snip` putih `#fff` dengan `mix-blend-mode: difference`.
- Breakpoint: `@media (max-width: 480px / 900px / 1199px / 1439px)`, `@media (min-width: 901px)`, `@media (max-height: 980px) and (min-width: 901px)`, `(prefers-reduced-motion: reduce / no-preference)`.
- Border-radius: `999px` (3×), `50%` (2×), `8px` (1×), `50% 50% 0 0 / 72px 72px 0 0` (1×).
- Ukuran teks: body `18px` desktop / `14px` (mobile); tidak ada headline besar — logo/nama `.name` kecil di kiri atas (`top: 14px`, `.name-fill` tinggi 22px). Grid 12 kolom: `--col: calc((100vw - 2 * var(--pad) - 11 * var(--gap)) / 12)`, `--pad: 20px`, `--gap: 20px`.
- Struktur/animasi kunci: home dua belah (`.stage` abu-abu + `.info` putih); intro `html.intro` — logo mengisi tinta mengikuti progres load (`--p`, `@property --p` percentage, awal 100%, `.name-fill --p: 0%` saat intro); `html.intro .info { transform: translateX(100%) }`, `html.intro .stage { transform: translateX(var(--stage-shift, 25vw)) }`; transisi intro `transform 1.2s cubic-bezier(.77, 0, .175, 1)` (fase 1) dan `transform 1.2s cubic-bezier(.76, 0, .24, 1)` (fase 2, info/stage/name); buka halaman Info/proyek `clip-path 1s cubic-bezier(.76, 0, .24, 1) .15s/.3s`; kursor custom `.snip` 64px fixed (`translate: var(--sx) var(--sy)`, `transition: opacity .25s var(--m-ease), scale .18s var(--m-ease)`), bagian-bagiannya `.snip [data-part] { transition: scale .32s var(--m-ease), opacity .24s var(--m-ease), rotate .4s var(--m-ease) }`; `.snip.is-link .snip-ring { opacity: 1; scale: 1 }` (cincin di atas link); `.snip.is-down { scale: .82 }`; strip bawah = canvas 3D "project ribbon" (`lib/project-ribbon`, `.thumbs.is-ribbon { opacity: 0 }` — baris thumbnail disembunyikan saat ribbon aktif); `.thumbs img { transition: transform .6s var(--ease-out) }`, hover `scale(1.05)`; `body { display: grid; grid-template-rows: 0fr → 1fr; transition: grid-template-rows .7s cubic-bezier(.76, 0, .24, 1) }`.
- CATATAN PEMETAAN §8A: (1) load — TERPETAKAN di terminal: `html.intro.intro-1 .name { transition: transform 1.2s cubic-bezier(.77, 0, .175, 1) }`; `html.intro.intro-2 .info, html.intro.intro-2 .stage, html.intro.intro-2 .name { transition: transform 1.2s cubic-bezier(.76, 0, .24, 1) }` — 1,2 detik untuk slide-in homepage (info dari `translateX(100%)`, stage dari `translateX(25vw)`); logo "đạt đỗ" mengisi tinta mengikuti progres load via variabel `--p` (JS-driven, tanpa durasi tetap); efeknya slide, bukan fade opacity — tidak ada transisi opacity pada intro. Nilai ini TIDAK diisi ke §8A karena baris berstatus BELUM (loading indicator) — §8A tetap "tidak tercatat". (2) scroll pergantian proyek + strip — tidak terpetakan: pergantian proyek digerakkan wheel/scroll oleh JS (home "tidak scroll" — wheel menggulir proyek); strip bawah adalah canvas WebGL "project ribbon" (`lib/project-ribbon`) — putaran/lengkungan strip TIDAK punya durasi CSS; kandidat terkait (bukan durasi pergantian): `.thumbs img { transition: transform .6s var(--ease-out) }` (`--ease-out: cubic-bezier(.16, 1, .3, 1)`, hover scale 1.05) dan shimmer foto `sheen 1.4s`. (3) hover "( Typeface )" cincin — TERPETAKAN di terminal: kursor custom `.snip` — komentar CSS: "a small shape that follows the pointer and morphs between states — a filled dot (normal), a ring (over a link...)"; `.snip.is-link .snip-ring { opacity: 1; scale: 1 }`; `.snip [data-part] { transition: scale .32s var(--m-ease), opacity .24s var(--m-ease), rotate .4s var(--m-ease) }` dengan `--m-ease: cubic-bezier(.22, 1, .36, 1)`; `.snip` sendiri `transition: opacity .25s var(--m-ease), scale .18s var(--m-ease)` — scale 0,32 detik, opacity 0,24 detik, rotate 0,4 detik. Nilai ini TIDAK diisi ke §8A karena baris berstatus BELUM — §8A tetap "tidak tercatat". (Hover link sendiri hanya `.nav a:hover { opacity: .4 }` — tanpa durasi; cincinnya milik kursor `.snip`, bukan link.) (4) badge "HOLD TO SEE SUPERPOWER" — hanya kandidat: badge = `.snip-hold` (teks melingkar di kursor, `font: 500 6.2px/1 "ABC Areal"`); komentar CSS: badge muncul "once the pointer has rested half a second" (`html:not(.detail-open, .pg-open, .m-menu, .is-psychic, .intro, .held-once) .snip.is-normal.is-rest .snip-hold { opacity: 1; scale: 1 }`) — pemicu terukur "pointer diam 0,5 detik" + transisi bagian kursor yang sama dengan (3), tapi aturan `.snip-hold` sendiri tidak membawa `transition` eksplisit di CSS, jadi tidak dipetakan sebagai TERPETAKAN dan tidak diisi ke §8A.
