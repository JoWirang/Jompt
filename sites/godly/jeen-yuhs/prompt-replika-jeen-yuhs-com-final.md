# Prompt Replika 1:1 — Beacon Learning East — https://beaconlearningeast.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace). Nama font dan token hex di section INSPEKSI TERMINAL adalah data terukur dari inspeksi terminal — hanya untuk teks prompt, JANGAN disalin ke build.
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.
9. Durasi/easing di tabel 8A HANYA dari section INSPEKSI TERMINAL; bila nilainya tidak ada di sana atau tidak dapat dipetakan pasti ke animasi tersebut, tulis "tidak tercatat".

---

# Spesifikasi Replika 1:1 — Beacon Learning East — https://beaconlearningeast.example

Gabungan No. 341 (DPS batch 29, Godly). Diobservasi live 27 Nov 2026 (16:22–16:36 UTC). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× bila memungkinkan, satu halaman kedua dibuka (Terms & Conditions). Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.

## 1. Identitas

- Nama situs: Beacon Learning East
- URL: https://beaconlearningeast.example
- Jenis: situs entertainment (pengalaman satu layar penuh), satu homepage + halaman kedua Terms & Conditions.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar hitam memenuhi seluruh viewport pada setiap screenshot.
- Tidak ada teks, gambar, atau warna lain yang terlihat untuk dideskripsikan, dan tidak ada font yang terlihat.
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Tidak ada menu navigasi yang terlihat di layar.
- Struktur halaman mencantumkan header dengan elemen-elemen berikut (hanya ada di struktur halaman, tidak terlihat di layar — §12): field "ENTER EMAIL", tombol ">", tautan "TERMS & CONDITIONS" dan "PRIVACY POLICY", dan "Toggle audio".
- Tidak ada yang dipakai kecuali mengklik "TERMS & CONDITIONS".

## 4. Hero

- Tidak ada hero yang terlihat; halaman seluruhnya hitam di setiap screenshot.
- Saat load pertama muncul layar loading: "LOADING" dengan persentase yang naik dari "LOADING 0%" ke "LOADING 17%" lalu berhenti; setelah 20 detik tambahan masih di 17%.
- Browser juga melaporkan "5 videos" dengan catatan "unable to play media".
- Setelah reload layar loading hilang dan halaman seluruhnya hitam.

## 5. Isi homepage

- Area main dalam struktur halaman hanya berisi satu karakter "1" (hanya ada di struktur halaman, tidak terlihat di layar — §12).
- Tidak ada teks, harga, angka, atau teks footer lain yang terlihat atau ada.
- Tidak ada gambar yang terlihat; tidak ada heading yang terlihat.

## 6. Footer

- Footer ada dalam struktur halaman; tidak ada teks footer yang terlihat atau ada di layar.

## 7. Halaman kedua — Terms & Conditions (https://beaconlearningeast.example)

- Layar hitam yang sama seperti homepage, item header/footer yang sama ("ENTER EMAIL", ">", "TERMS & CONDITIONS", "PRIVACY POLICY", "Toggle audio"), dan area main kosong.
- Tidak ada teks terms yang terlihat atau ada.

## 8. Animasi

- Layar loading "LOADING" dengan persentase naik dari 0% ke 17% lalu macet di 17% (masih 17% setelah 20 detik tambahan). Ini indikator loading, bukan animasi; durasi tidak tercatat.
- Setelah reload, tidak ada fade, slide, gerakan, atau animasi lain yang teramati; tidak ada perubahan terlihat saat scroll ke bawah dan kembali ke atas.
- Layar hitam / gagal putar video adalah kegagalan loading di lingkungan ini, bukan blokir bot; situs tidak di-retry berulang.
- Nilai durasi dari inspeksi terminal (reveal .7s/.75s, slide 1s) ada di section INSPEKSI TERMINAL pada prompt.md — nilai itu tidak pernah terlihat di browser, jadi tidak dipetakan ke baris §8A mana pun.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Loading percentage "LOADING 0%" to "LOADING 17%", then stuck | Load, full screen | BELUM TERAMATI (loading indicator, not an animation; percentage stuck at 17%) | tidak tercatat |

Terdokumentasi: 0 animasi. Belum teramati: 1 animasi.

## 9. Alur

Homepage: load pertama — layar loading "LOADING 0%" naik ke "LOADING 17%" lalu macet — layar hitam. Reload — layar loading hilang, halaman seluruhnya hitam. Klik "TERMS & CONDITIONS" — halaman /terms/ dengan layar hitam yang sama dan area main kosong.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Yang terlihat di layar hanyalah layar hitam dan, pada load pertama, layar loading "LOADING 0%" sampai "LOADING 17%" yang macet. Tidak ada konten lain yang terlihat untuk direplika.
- Lima video dilaporkan "unable to play media" — video tidak pernah terlihat atau terdengar; tidak ada pengalaman video yang direplika.
- Kecepatan naiknya persentase loader tidak terukur (hanya perubahan 0% ke 17% yang terlihat, dalam interval yang tidak terukur); build mensimulasikan hitungan 0% ke 17% lalu berhenti, tanpa mengklaim durasi.
- Teks struktur halaman ("Home.", "ENTER EMAIL", ">", "TERMS & CONDITIONS", "PRIVACY POLICY", "Toggle audio", konten main "1") hanya ada di struktur halaman dan tidak direplika sebagai teks terlihat di build.
- Tidak ada elemen audio di build, meski struktur halaman mencantumkan "Toggle audio".

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Teks verbatim yang ada di struktur halaman (tidak terlihat di layar): "Home." ; "ENTER EMAIL" (kotak teks email, dibiarkan kosong — tidak ada form yang diisi) ; ">" (tombol submit) ; "TERMS & CONDITIONS" ; "PRIVACY POLICY" ; "Toggle audio" ; konten main "1".
- Browser melaporkan "5 videos" dengan catatan "unable to play media"; HTML mentah dari inspeksi terminal TIDAK mengandung tag `<video>` atau `<img>` sama sekali (0) — media dimuat lewat JS.
- Angka "22%" dan "100%" muncul di HTML mentah (inspeksi terminal), tetapi tidak pernah terlihat di layar — tidak direplika di build.
- Tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://beaconlearningeast.example — dicek terminal 27 Nov 2026, homepage 18.581 byte, CSS 1 file eksternal + 1 blok `<style>` inline, total 11.640 karakter.
- Catatan: curl HTTP 200 berhasil — kegagalan load di observasi browser (layar hitam, loader macet di 17%, video "unable to play media") adalah masalah lingkungan browser, BUKAN situs mati / blokir bot. HTML mentah TIDAK mengandung tag `<video>` atau `<img>` sama sekali (0) — media dimuat lewat JS.
- Font: **'VCR'** (sans-serif) — @font-face di `fonts.css`: `vcr.woff2` + `vcr.woff`. Variabel `--font-mono:"VCR",sans-serif`; `var(--font-secondary)` dipakai 3× di inline style tapi definisinya tidak ada di HTML mentah → nama font secondary **tidak tercatat**.
- Warna token: `#fff` 2×, `#ebebe3` 2×, `#222` 2×, `#000` 1× (dari inline `<style>`; tidak ada token `--ds-...`/`--v0-...`).
- Prompt box / elemen utama: tidak ada form/prompt box; tidak ada inline `style="...transition..."` di HTML (2 atribut `style=` yang ada hanya `display:none;visibility:hidden` dan `--win-height:675px;--header-height:80px;`).
- Durasi & easing (SEMUA dari inline `<style>` — CSS utama situs ada di blok inline, bukan file eksternal):

| Nilai | Sumber |
|---|---|
| `.wiv.intersected`: opacity .7s, transform .75s ease, delay .2s (scroll reveal) | inline `<style>` |
| `.slide-right-leave-active`: transform 1s ease | inline `<style>` |
| `.fade-leave-active` / `.slow-fade-leave-active`: opacity .4s | inline `<style>` |
| `.container`: min-height .15s linear | inline `<style>` |
| background .2s, color .2s; color .3s; fill .3s; opacity .2s; transform .3s | inline `<style>` |
| easing tersering: `ease` (2×); cubic-bezier: tidak ada | inline `<style>` |
| `@keyframes`: TIDAK ADA — tidak ada animation shorthand di CSS mana pun | — |
| `--default-transition-duration` | tidak tercatat |

- Layout & mobile: bukan Tailwind — tidak ada class `max-w-[...]` / `grid-cols-*` / `md:` di HTML. Layout grid via `.container` (`display:grid`, `grid-template-rows:1fr`, `height:var(--winHeight)`). Breakpoint: max-width 1700px (14×), 1550px (14×), 700px (7×), 840px (3×), 1230px (1×), min-width 750px (1×). Font-size tersering: 12px (5×), lalu 16px / 1rem / .93rem / .77rem / 50px / 3.125rem / 2.90625rem / 2.40625rem / 20px (3× tiap). Border-radius: tidak ada di CSS.
- Yang BELUM TERAMATI: H1 — tidak ada tag `<h1>` di HTML mentah; nama font `--font-secondary` (definisi tidak ditemukan); durasi loader (teks "loading" ada di HTML, angka "22%" / "100%" muncul di HTML mentah, tapi tidak ada durasi loader di CSS); tidak ada keyframes — animasi situs kemungkinan digerakkan transisi Vue/JS, bukan CSS keyframes; `prefers-reduced-motion`: tidak ada.
