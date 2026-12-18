# Spesifikasi Replika 1:1 — syncharbor22.example — https://syncharbor22.example

Gabungan No. 601 (DPS batch 81, CSSDA; DPS #401). Diobservasi live 28 Nov 2026, browser cloud, desktop, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2×. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie banner/modal di situs ini. Tidak ada halaman kedua internal.

## 1. Identitas

- Nama situs: syncharbor22.example
- URL: https://syncharbor22.example
- Jenis: situs satu halaman — taman berkabut interaktif di balik kaca (creative developer), satu layar taman + kontrol taman + tombol suara.
- Bahasa: Inggris (label kontrol taman).
- Tidak ada login gate atau age gate; tidak ada cookie banner/modal.

## 2. Struktur

- Layar hitam + garis titik tipis saat load, lalu taman muncul.
- Panel taman berkabut di tengah (gambar taman berkabut; kata kursif tipis tampaknya "SyncHarbor 22" — tidak terbaca).
- 4 kontrol taman bulat kanan atas.
- Dial dalam cincin titik-titik.
- Tombol suara kiri bawah.
- Tidak ada footer (End) — scroll sampai bawah tidak menampilkan footer.
- Tidak ada halaman kedua internal (hanya X, Instagram, email — eksternal, tidak diobservasi, hanya didokumentasikan).
- Urutan halaman: load — taman tengah — kontrol kanan atas — tombol suara kiri bawah.

## 3. Warna

- Hitam (layar load), putih dan abu-abu terang (kabut), hijau pucat dan biru pucat (bunga blur di balik kabut), gelap (panel hover).
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Kata kursif tipis di tengah taman (tampaknya "SyncHarbor 22" — tidak terbaca).
- Label kontrol memakai huruf sans-serif kecil kapital.
- Angka dial memakai huruf mono kecil.
- Teks sudut kiri atas + kanan bawah kecil/berbintik, tidak terbaca.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu layar penuh, panel taman berkabut di tengah.
- Kontrol taman bulat di kanan atas.
- Dial dalam cincin titik-titik.
- Tombol suara di kiri bawah.
- Panel gelap muncul saat hover dial.

## 6. Komponen

- Loader: layar hitam + garis titik tipis, lalu taman muncul.
- Panel taman: gambar taman berkabut di tengah; kaca buram, bunga blur + tetesan di balik kabut, garis diagonal jernih.
- Kontrol taman bulat kanan atas: "FROSTING", "WIND", "SUN", "GARDEN".
- Dial: angka "75" dalam cincin titik-titik (terbaca "49" di load pertama, "75" kemudian).
- Tombol suara kiri bawah: "AMBIENCE OFF" (hover tanpa perubahan).
- Panel hover dial (gelap): "MIST" 75, "WIND" 25, "SUN" OFF, "NOCTURNE" 95 (heading panel TIDAK terbaca).
- Hover "Mist" → tidak ada perubahan lebih lanjut.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Kontrol taman: "FROSTING" / "WIND" / "SUN" / "GARDEN"
- Dial: "75" (load pertama: "49")
- Tombol suara: "AMBIENCE OFF"
- Panel hover dial: "MIST" 75 / "WIND" 25 / "SUN" OFF / "NOCTURNE" 95
- Kata kursif tipis di tengah taman tampaknya "SyncHarbor 22" — tidak terbaca, lihat §12.
- Teks sudut kiri atas + kanan bawah kecil/berbintik — tidak terbaca, lihat §12.

## 8. Animasi

- Load: layar hitam + garis titik tipis, lalu taman muncul.
- Scroll: panel taman berkabut di tengah mengecil selangkah demi selangkah; tidak ada footer (End); Home mengembalikan.
- Hover dial kontrol taman → panel gelap muncul (buka tanpa slide/fade).
- Hover "AMBIENCE OFF" → tanpa perubahan.
- Hover "Mist" → tidak ada perubahan lebih lanjut.
- Kabut melayang / wipe diagonal tidak tertangkap dua state.
- Nilai dial 49 → 75 antar load (konten beda antar load).
- Tidak ada durasi animasi yang terukur dari observasi browser — semua durasi "tidak tercatat"; r2 hanya KANDIDAT terminal-only, bukan fill.

### 8A. Daftar per-animasi

1. Load — layar hitam + garis titik, lalu taman muncul — BELUM — tidak tercatat — Layar hitam + garis titik tipis saat load
2. Scroll — panel taman mengecil — Terverifikasi — tidak tercatat — KANDIDAT terminal-only: tidak ada animation-timeline/scroll-timeline di CSS; penyusutan panel saat scroll digerakkan JS; nilai CSS terdekat (kartu kaca masuk/keluar .26s/.17s dan entrance dk-in .38s) adalah animasi buka/tutup kartu, bukan shrink saat scroll
3. Kabut melayang / wipe diagonal — BELUM — tidak tercatat — Tidak tertangkap dua state
4. Hover dial → panel mengembang — BELUM — tidak tercatat — Buka tanpa slide/fade
5. Hover AMBIENCE OFF — BELUM — tidak tercatat — Tanpa perubahan
6. Hover Mist — BELUM — tidak tercatat — Tanpa perubahan lebih lanjut
7. Nilai dial 49→75 antar load — BELUM — tidak tercatat — Konten beda antar load

Terverifikasi: 1 animasi. BELUM: 6 animasi.

## 9. Halaman kedua

- Tidak ada halaman kedua internal.
- Hanya tautan eksternal X, Instagram, dan email — tidak diobservasi, hanya didokumentasikan; tidak dibangun sebagai halaman.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Nilai dial 49 (load pertama) / 75 (kemudian) — catat dua-duanya, jangan direkonsiliasi; build tampilkan 75 (bacaan terakhir) dengan catatan ini.
- Panel hover: MIST/WIND/SUN/NOCTURNE = 75/25/OFF/95 (heading panel tidak terbaca → §12).
- Tidak ada H1 visual — tengah halaman adalah gambar; kata kursif tipis tampaknya "SyncHarbor 22" — tidak terbaca. H1 semantik di HTML (dari inspeksi terminal) berbunyi "SyncHarbor 22 fm, creative developer" — dicatat apa adanya; build memakai kata kursif "SyncHarbor 22" sebagai teks tengah yang tidak terbaca, bukan sebagai H1.
- Tombol suara "AMBIENCE OFF" — suara tidak diaktifkan; build tidak memutar suara apa pun.
- Scroll: panel mengecil selangkah demi selangkah — bangun sebagai shrink terkait scroll (JS scroll-linked, tanpa durasi).
- Hover dial → panel gelap: di build diimplementasikan sebagai tampil/sembunyi instan (tanpa slide/fade), sesuai §8A baris 4 (BELUM).
- Tidak ada form yang diisi.

## 12. Yang TIDAK direplika / tidak teramati

- Heading panel hover dial — TIDAK terbaca → tidak dibangun (hanya baris MIST/WIND/SUN/NOCTURNE + nilainya).
- Teks sudut kiri atas + kanan bawah kecil/berbintik — TIDAK terbaca → tidak dibangun.
- Kata kursif tipis di tengah taman (tampaknya "SyncHarbor 22") — tidak terbaca pasti → tidak dibangun sebagai teks pasti; build memakai placeholder gambar taman dengan label.
- Footer — tidak ada di situs ini (End tidak menampilkan footer) → tidak dibangun.
- Tidak ada cookie banner/modal di situs ini → tidak dibangun.
- Halaman kedua internal — tidak ada → tidak dibangun; tautan eksternal X, Instagram, email hanya didokumentasikan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 83.885 byte, ~0,91 dtk. File CSS: `/assets/index-G2aP7Qyh.css` 89.136 byte (200); `https://syncharbor22.example` 1.279 byte (200). Inline `<style>` 1 blok, 56.785 karakter. Total CSS gabungan 147.253 karakter.

- Durasi / easing: `dk-in calc(.38s * var(--cx-speed, 1)) var(--ease-out) both`, delay `calc((var(--i) * 45ms + .12s) * var(--cx-speed, 1))` — kartu kaca (`.dk-*`, entrance, translate 18px→0); `dk-swap .22s var(--ease-out)` — `.dk-draw-icon` (scale .8→1); `or-burst 1.1s cubic-bezier(.2,.7,.2,1) both` — `.or-burst` (scale .4→9, rotate 0→25deg); `pp-spin 16s linear infinite` — `.pp-turn-model` (rotateY 360deg, turntable 3D); `wd-settle-in .3s ease-out .05s both` — `.wd-settle-in` (opacity 0→1); `cn-label-in .24s cubic-bezier(.16,1,.3,1) .34s both` — `.cn-four .cn-small-label`; `cx-flow linear infinite` — `.cx-flow` (stroke-dashoffset → -68; durasi tidak tercatat di shorthand); kartu kaca `.fo-card, .ga-card, .sh-card, .di-lens`: masuk `--t-in: calc(.26s * var(--cx-speed, 1))`, keluar `--t-out: calc(.17s * var(--cx-speed, 1))`; keadaan awal opacity 0, scale .97, translate var(--from, 12px 0); `[data-open]` scale 1; transisi lain: `background-color .15s ease-out`; `opacity .2s ease, background .2s ease`; `opacity .3s ease`; `opacity .48s cubic-bezier(.22,1,.36,1)` (`.cn-small:before` glow + `.cn-disc`); `.cn-small[data-active] .cn-dot-on` scale 1.3, `transform .56s cubic-bezier(.25,1.25,.4,1) calc(var(--k, 0) * 11ms)`; `.proto-picker-item:active` scale(.97).
- Easing: `--ease-out: cubic-bezier(.32, .72, 0, 1)`; hitungan mentah: cubic-bezier(.32,.72,0,1) ×9, (.22,1,.36,1) ×6, (.23,1,.32,1) ×2, (.65,0,.35,1) ×1, (.16,1,.3,1) ×1, (.25,1.25,.4,1) ×1, (.2,.7,.2,1) ×1; keyword ease-out ×92, linear ×29, ease ×13, ease-in ×8, ease-in-out ×1.
- @keyframes (12): `cx-flow`, `dk-in`, `dk-swap`, `pr-ico-squeeze`, `pr-ico-drip`, `pr-ico-gust`, `pr-ico-bloom`, `pr-ico-tap`, `pp-spin`, `cn-label-in`, `wd-settle-in`, `or-burst`.
- Font: `Geist Mono, ui-monospace, monospace` (woff2 `/fonts/geist-mono-latin.woff2`, `/fonts/geist-mono-symbols2.woff2`); `Geist, system-ui, sans-serif`; `Doto, Geist Mono, ui-monospace, monospace` (`/fonts/doto-latin.woff2`); `Monsieur La Doulaise` (`/fonts/monsieur-la-doulaise-latin.woff2`); `futura-pt, Futura PT, Futura, ui-sans-serif, system-ui, sans-serif` (Typekit); `"helvetica-neue-lt-pro"` (Typekit).
- Warna token/hex: dark `--pp-ink: #f9fafd`, `--pp-mist: #88e7ec`, `--pp-wind: #cbf37f`, `--pp-ramp: #cbf37f`, `--pp-handle: #9a9a9a`, `--pp-l0: #ffffff`, `--pp-l1: #e6fafb`, `--pp-l2: #c4f2f5`, `--pp-l3: #9fe8ec`, `--pp-l4: #7fe0e6`; light `--pp-ink: #17191b`, `--pp-mist: #2c8f96`, `--pp-wind: #5e8a1e`, `--pp-ramp: #7db83a`, `--pp-handle: #7a7f82`, `--pp-l0: #123a3d`, `--pp-l1: #2c7f85`, `--pp-l2: #4fb3ba`, `--pp-l3: #7fd3d9`; hitungan mentah: #f9fafd ×14, #000 ×12, #ffffff14 ×14, #ffffff1a ×12, #f4f1ea ×5, #4a6fa5 ×4, #ffb35c ×3, #222d81 ×2, #fff ×8.
- Breakpoint @media: tidak ada (min/max-width) di CSS gabungan — hanya `prefers-reduced-motion`. Tidak tercatat.
- Border-radius: 50% ×43, 999px ×14, 22px ×7, 20px ×5, 18px ×4, 16px ×4, 24px ×4, 32px ×3, 14px ×3, 12px ×3, 26px ×3, 34px ×2.
- Ukuran teks: 12px ×14, 14px ×12, 13px ×10, 15px ×7, 16px ×6, 11px ×6, 18px ×4, 54px ×1, 80px ×1, 78px ×1, 40px ×2; hero `clamp(88px, calc(var(--th) * .2), 140px)` dan `clamp(30px, calc(var(--th) * .072), 52px)` — `--th` disetel JS (definisinya tidak ada di CSS).
- H1 / container / grid: `<h1>` tanpa class, teks "SyncHarbor 22 fm, creative developer". Tidak ada class `container`/`max-w-*`/`grid-cols` (CSS custom, bukan Tailwind). Tidak ada atribut `style` inline dengan transition/animation/transform.
- CATATAN PEMETAAN §8A: r2 (scroll panel taman mengecil) KANDIDAT, bukan TERPETAKAN. Tidak ada `animation-timeline`/`scroll-timeline` di CSS; kata "garden" hanya muncul di copy/meta ("growing gardens behind glass"), bukan sebagai class panel. Penyusutan panel saat scroll digerakkan JS (variabel `--t`, `--pan`, `--th` disetel JS). Nilai CSS terdekat: kartu kaca masuk/keluar `--t-in` .26s / `--t-out` .17s dan entrance `dk-in` .38s — itu animasi buka/tutup kartu, bukan shrink saat scroll. Tidak ada durasi scroll-shrink yang terukur di CSS. Karena itu §8A r2 tetap "tidak tercatat" (tidak ada fill untuk 601).
