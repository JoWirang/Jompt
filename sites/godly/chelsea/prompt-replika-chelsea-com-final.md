# Spesifikasi Replika 1:1 — Folio System Lab — https://foliosystemlab.example

Gabungan No. 787 (DPS batch 118, Godly; DPS #587). Diobservasi live 29 Nov 2026 ~11:05 Makkah, browser cloud Env 1, desktop, homepage dimuat 2× (load pertama dan reload), scroll penuh, hover tiap elemen utama 2×, halaman kedua dibuka. Observasi PENUH dengan batas visibilitas yang dicatat (FULL 3/6). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner yang terlihat.

## 1. Identitas

- Nama situs: Folio System Lab
- URL: https://foliosystemlab.example
- Jenis: creative production company (bukan klub sepak bola) — roster sutradara / kreator, longform, award highlights.
- Bahasa: Inggris.
- Observasi PENUH dengan batas visibilitas: kalimat intro di bawah hero tidak terlihat; atas halaman /roster hitam di screenshot.

## 2. Struktur

- Layar intro beige hangat: logo raksasa bertumpuk "CH / EL / SEA.".
- Hero: area video hitam.
- Daftar "Roster" hitam dengan nama-nama sutradara biru terang.
- Celah hitam besar.
- "Award Highlights": strip horizontal kartu proyek.
- Footer: logo biru "CH EL SEA.", kontak representasi, dan baris legal.
- Urutan halaman: intro beige — hero video hitam — Roster — celah hitam — Award Highlights — footer.

## 3. Warna

- Layar intro beige hangat dengan tipe hitam berat.
- Hero dan Roster hitam; nama roster biru terang, putih saat hover.
- Footer hitam dengan logo biru.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Tipe sans polos sangat besar dan berat: hitam di beige, biru terang di hitam, putih untuk item yang di-hover.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Intro: "CH / EL / SEA." bertumpuk raksasa memenuhi layar beige.
- Hero: area video hitam penuh lebar.
- Roster: daftar nama vertikal di latar hitam, dengan filter "US" / "INT'L".
- Award Highlights: strip kartu horizontal yang melampaui viewport kanan.
- Footer: logo "CH EL SEA." biru, kolom kontak representasi (East / Mid / West / UK), alamat kantor, baris legal.

## 6. Komponen

- Intro / header: "CH" "EL" "SEA." "Roster" "Longform" "Latest" "Team".
- Hero video: film still dengan label di telepon-telepon tua.
- Roster: filter "US" "INT'L" + 14 nama sutradara.
- Award Highlights: 4 kartu proyek (kartu keempat terpotong di tepi kanan).
- Footer: logo, kontak representasi, alamat kantor, legal.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Intro / header: "CH" "EL" "SEA." "Roster" "Longform" "Latest" "Team"
- Hero video (film still): label di telepon-telepon tua berbunyi "NEWFOUNDLAND & LABRADOR" "QUÉBEC" "ONTARIO" "NOVA SCOTIA" "PRINCE EDWARD ISLAND". Video hero mula-mula hanya menampilkan frame hitam; gambar muncul setelah menunggu sebentar. Kalimat intro di bawah hero TIDAK terlihat di screenshot mana pun — band itu tampak hitam kosong — jadi tidak dikutip di sini.
- Roster: "US" "INT'L" — "Glenn F. Clements." "Anna & Ewan." "Alex Gibney." "David Gordon Green." "Dumas Haddad." "Nadia Hallgren." "Lalou & Joaquin." "Nadav Kander." "Johan Kramer." "Josh Locy." "Stacy Peralta." "Simon Ratigan." "Caroline Suh." "Marie Tomanova." (Hover nama mengubahnya dari biru menjadi putih; "Lalou & Joaquin." terlihat putih saat di-hover.)
- Award Highlights: "Award Highlights" — "NFL & NoMore.org" "Listen" "Grey" "Nadav Kander" — "Apple Music" "Where's Usher?" "Trailer" "David Gordon Green" — "Christie's" "The Last daVinci" "Droga5" "Nadav Kander" — "Little Caesars" (terpotong di tepi kanan; strip melampaui viewport)
- Footer: "CH" "EL" "SEA." — "East" "Representation Co." — "Mid" "Get Reehl" "Get Davis" — "West" "Get Reehl" "Get Davis" — "UK" "Lisa Mehling" — "Office" "1945 N Curson Ave." "Los Angeles, CA 90046 / 323-935-8030" — "Terms & Conditions" "© 2026" "Privacy Policy" "All Rights Reserved" — "SPECIAL OFFER, INC"
- Halaman kedua, /roster: halaman dimuat di https://foliosystemlab.example tetapi area atasnya hitam di screenshot yang tertangkap (daftar roster itu sendiri tidak terlihat di sana); scroll ke bawah menampilkan strip "Award Highlights" dan footer yang sama seperti di homepage.

## 8. Animasi

- Transisi intro: "CH / EL / SEA." hitam raksasa di beige memberi jalan ke hero video hitam (Terverifikasi, §8A r1).
- Video hero utama: frame film berubah; beberapa frame hitam (Terverifikasi, §8A r2).
- Lingkaran biru solid mengikuti kursor (Terverifikasi, §8A r3 — terlihat di posisi yang berbeda).
- Hover nama roster: biru menjadi putih (BELUM, §8A r4 — colour swap).
- Hover link nav ("Roster", "Longform", "Latest", "Team"): underline muncul (BELUM, §8A r5).
- Strip "Award Highlights" melampaui tepi kanan, mengisyaratkan gerak horizontal (BELUM, §8A r6 — gerak sendiri tidak terukur).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load | Logo intro "CH / EL / SEA." di latar beige | Transisi intro: logo menyusut, memberi jalan ke hero video hitam | Terverifikasi | logo menyusut 1,5 detik (delay 1 detik, desktop) + appear 0,3 detik | Fill terminal: .splash-logo shrink 1,5 detik linear, delay 1 detik (desktop min-width 769px); appear 0,3 detik |
| 2 | Otomatis | Video hero utama | Frame film berubah (beberapa frame hitam) | Terverifikasi | tidak tercatat | Stand-in §11: siklus frame 4 detik/frame. Terminal: 0 tag video di HTML, tanpa durasi — terminal-only |
| 3 | Gerak kursor | Lingkaran biru solid | Lingkaran mengikuti kursor | Terverifikasi | tidak tercatat | Terminal: tidak ada kode mouse-follow maupun elemen lingkaran di file homepage — tanpa nilai; baris berdiri dari observasi browser saja. Build memakai JS mouse-follow asli tanpa mengklaim durasi |
| 4 | Hover | Nama roster | Biru menjadi putih | BELUM | tidak tercatat | Colour swap; terminal: .t-list-item transisi all 0,3 detik — terminal-only |
| 5 | Hover | Link nav | Underline muncul | BELUM | tidak tercatat | Terminal: underline expandWidth 0,1 detik linear — terminal-only |
| 6 | Otomatis | Strip "Award Highlights" | Strip melampaui tepi kanan | BELUM | tidak tercatat | Gerak sendiri tidak terukur; terminal: draggable carousel (drag manual), bukan marquee otomatis — terminal-only |

Terverifikasi: 3 animasi. BELUM: 3 animasi.

## 9. Halaman kedua

- Roster — https://foliosystemlab.example — dibangun sebagai view terpisah di file yang sama.
- Teks kunci yang terlihat (verbatim dari screenshot): area atas halaman hitam di screenshot yang tertangkap (daftar roster tidak terlihat di sana); scroll ke bawah menampilkan strip "Award Highlights" dan footer yang sama seperti homepage (lihat §7).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Situs ini adalah Folio System Lab, creative production company — BUKAN klub sepak bola. Jangan membangun apa pun yang berhubungan dengan sepak bola.
- Stand-in §8A r2 (video hero utama): siklus frame 4 detik/frame. Nilai ini PILIHAN DRAFTING (stand-in), bukan nilai terukur — §8A r2 tetap "tidak tercatat". Build menampilkan frame video sebagai placeholder berlabel yang berganti tiap 4 detik (frame 1: label telepon-telepon tua; frame 2: frame hitam; frame 3: frame film berikutnya).
- Kalimat intro di bawah hero tidak terlihat di screenshot mana pun (band hitam kosong) — kalimat itu TIDAK dikutip dan tidak dibangun.
- Atas halaman /roster hitam di screenshot yang tertangkap (daftar roster tidak terlihat di sana) — build menampilkan band hitam kosong di atas view /roster, sesuai yang terlihat.
- Strip "Award Highlights" melampaui viewport kanan ("Little Caesars" terpotong di tepi kanan) — build menampilkan strip horizontal yang melampaui viewport dengan scroll horizontal.
- Lingkaran biru mengikuti kursor — dibangun dengan JS mouse-follow asli; durasi/easing tidak diklaim karena §8A r3 "tidak tercatat".
- Tidak ada kontradiksi internal yang ditemukan di situs ini.
- Tidak ada cookie banner yang terlihat di screenshot.

## 12. Yang TIDAK direplika / tidak teramati

- Kalimat intro di bawah hero — tidak terlihat (band hitam kosong), tidak dikutip, tidak dibangun.
- Atas halaman /roster — hitam di screenshot, daftar roster tidak terlihat di sana; tidak dibangun isinya.
- Kartu "Award Highlights" keempat ("Little Caesars") terpotong di tepi kanan — kartu dibangun sampai bagian yang terlihat; tidak ada kartu kelima yang terlihat, tidak dibangun.
- Hover nama roster (§8A r4, BELUM), hover nav underline (§8A r5, BELUM), strip award (§8A r6, BELUM): efeknya dibangun (nama jadi putih saat hover, underline muncul, strip tampil melampaui viewport), durasinya tidak diklaim karena "tidak tercatat"; nilai terminal hanya ada di section INSPEKSI TERMINAL prompt.
- Tampilan selain desktop — not verified, tidak dibangun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 (cara Moy: curl homepage 1× dengan browser user-agent + unduh CSS/JS + bedah python3). Homepage HTTP 200, 130.266 byte (cocok cek silang parent: 130.266 B, "Roster" 2×). Tidak diblokir. File mentah hanya di /tmp/b118-cek/, dihapus setelah selesai.

- Stack: Nuxt 2 + Vue + Tailwind. 0 `<link>` CSS eksternal — seluruh CSS berupa 1 blok `<style>` inline (69.986 karakter). 6 chunk JS `/_nuxt/*.js` (diunduh semua: 2.702 B–253.627 B).
- H1: `Folio System Lab`. Font: `Neue Haas Unica Pro`.
- Warna token: chelsea-blue `#4490ff` (46× di HTML), ecru `#f4efe9`, gray `#b2b2b2`.

### Intro splash (§8A r1 — FILL, Terverifikasi)

- Keyframes (inline `<style>`): `appear` / `disappear` (opacity 0↔1), `expandWidth-fa26643a` (width 0→100%), `shrink-6f9b134e` (width 50vw→7.5rem), `appear-6f9b134e` / `disappear-6f9b134e`, `textSnippetAppear-56c45af6` (opacity 0→1), `appear-103d224b`.
- `.splash-logo[data-v-6f9b134e] { animation:shrink-6f9b134e 1.5s linear forwards; animation-delay:1s }` — hanya `@media screen and (min-width:769px)`; `.appear[data-v-6f9b134e] { animation:appear-6f9b134e .3s linear forwards; opacity:0 }`. `.splash-logo` desktop `width:50vw` (max 750px ≥1500px).
- Transisi halaman: `.page-enter-active,.page-leave-active { transition-duration:.5s; transition-property:opacity; transition-timing-function:cubic-bezier(.57,.06,.05,.95) }`; `.fade-enter-active,.fade-leave-active` sama (.5s opacity).

### Video hero (§8A r2 — Terverifikasi, terminal-only)

- 0 tag `<video>` di HTML — video dimuat lewat JS; tidak ada durasi yang terukur dari file homepage. §8A r2 tetap "tidak tercatat"; stand-in §11 (siklus frame 4 detik/frame) yang dipakai build.

### Lingkaran biru ikut kursor (§8A r3 — Terverifikasi, terminal-only)

- TIDAK ADA NILAI TERUKUR. Tidak ada elemen lingkaran di HTML SSR (0 `translate3d` inline, 0 elemen `fixed` berlatar biru/bulat); di 6 chunk JS homepage tidak ditemukan kode mouse-follow (`mousemove` yang ada hanya library drag; `clientX` 0× di semua chunk; `lerp` 1× di `2eece1a.js` ternyata substring di dalam kode vue-meta, bukan interpolasi kursor; `pointermove`/`pageX` yang ada milik drag/scroll). Tidak ada durasi/easing/lerp yang bisa dikutip untuk lingkaran ini. Build memakai JS mouse-follow asli tanpa mengklaim durasi.

### Nilai terminal-only lain (baris BELUM — bukan fill, §8A tetap "tidak tercatat")

- r4 hover nama roster: `.t-list-item[data-v-1188b8c9] { position:relative; transition-duration:.3s; transition-property:all; transition-timing-function:cubic-bezier(.57,.06,.05,.95) }` + utilitas `.hover\:text-white:hover { color:#fff }` — swap biru→putih 0,3 detik.
- r5 hover nav underline: `.item[data-v-fa26643a] a:hover:after { content:""; height:1px; position:absolute; animation:expandWidth-fa26643a .1s linear forwards; background-color:#f4efe9; bottom:0 }` — underline tumbuh 0→100% dalam 0,1 detik.
- r6 strip award: `initDraggableCarousel` di `ccbe054.js` — strip digeser dengan drag (`mousedown`/`mousemove`, `scrollLeft = o - c`); bukan marquee otomatis, tidak ada interval/durasi.

### Nilai CSS terukur lain

- Transisi generik (Tailwind, tidak dipetakan spesifik): `.transition` / `.transition-all` / `.transition-colors` / `.transition-opacity` / `.transition-transform` — `transition-duration:.15s`, `cubic-bezier(.57,.06,.05,.95)`; `.duration-300` (.3s), `.duration-500` (.5s); `.fullscreen-btn,.mute-toggle,.progress-bar,.scrub-btn,.video-link-btn,header { transition:opacity .5s cubic-bezier(.57,.06,.05,.95) }`; `.close-btn { transition:all .3s cubic-bezier(.57,.06,.05,.95) }`; drawer `.3s` (transform/opacity).
- Breakpoint: max-width `480px`, `769px`; min-width `640px`, `768px`, `1024px`, `1500px`, `2000px`.

### CATATAN PEMETAAN §8A

- r1 transisi intro (TERVERIFIKASI) — KANDIDAT FILL, diterapkan: splash-logo menyusut 1,5 detik (delay 1 detik, desktop) + appear 0,3 detik.
- r2 video hero (TERVERIFIKASI) — terminal-only, bukan kandidat fill.
- r3 lingkaran biru ikut kursor (TERVERIFIKASI) — terminal-only, bukan kandidat fill.
- r4 hover nama roster (BELUM) — terminal-only. r5 hover nav underline (BELUM) — terminal-only. r6 strip award (BELUM) — terminal-only.
