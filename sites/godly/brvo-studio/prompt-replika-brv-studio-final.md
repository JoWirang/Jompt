# Spesifikasi Replika 1:1 — Margin Works Collective — https://marginworkscollective.example

Gabungan No. 1058 (DPS batch 172, Godly; 200-Tambahan-2 #58). Diobservasi live 29 Nov 2026, browser cloud Environment 1, desktop, load 2x + scroll penuh homepage + hover 2x + halaman kedua Information (internal) + reload akhir. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada cookie Accept/Reject yang diklik. Tidak ada banner atau modal cookie yang terlihat di screenshot mana pun.

## 1. Identitas

- Nama situs: Margin Works Collective
- URL: https://marginworkscollective.example
- Jenis: situs studio produksi kreatif — creative production studio (proyek creative, production, dan studio).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada banner/modal cookie yang terlihat.
- Atas halaman hampir seluruhnya gelap di load pertama dan di reload akhir (lihat §11); video tidak bermain sebagai video di environment ini (lihat §11).

## 2. Struktur

- Header: "Margin Works Collective" / "CREATIVE PRODUCTION STUDIO" / "INFORMATION" / "ARCHIVE".
- Homepage: urutan panjang layar-layar proyek penuh (full-screen), masing-masing dengan satu gambar diam besar dan label proyek; halaman berakhir di layar proyek — TIDAK ada footer konvensional.
- Halaman kedua Information (internal, dibangun sebagai view kedua): panel dengan teks "CREATIVE" / "PRODUCTION" / "STUDIO" + tombol "CLOSE".
- Urutan halaman: header — layar atas yang hampir seluruhnya gelap — layar-layar proyek (scroll) — berakhir di layar proyek, tanpa footer.

## 3. Warna

- Halaman sangat gelap, hampir hitam, di bagian atas; huruf kapital kecil putih untuk nama studio dan label "INFORMATION" / "ARCHIVE"; setiap proyek mengisi layar dengan latar berbeda — merah gelap, abu-abu, abu-abu ungu, ungu-pink — di belakang satu foto besar di tengah; halaman Information berupa panel biru-lavender pucat dengan teks biru gelap dan bilah sisi biru gelap.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di prompt.md.

## 4. Tipografi

- Huruf kapital kecil untuk nama studio dan label navigasi; label proyek dalam huruf kapital.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di prompt.md.

## 5. Layout

- Header satu baris di atas dengan nama kiri dan label kanan.
- Setiap proyek mengisi satu layar penuh dengan satu gambar besar di tengah dan label proyek.
- Halaman Information: panel pucat dengan teks di kiri dan bilah sisi gelap.
- Hanya ukuran desktop yang dicek (lihat §10).

## 6. Komponen

- Header: "Margin Works Collective" / "CREATIVE PRODUCTION STUDIO" / "INFORMATION" / "ARCHIVE".
- Layar-layar proyek yang terlihat saat scroll, masing-masing dengan satu gambar diam besar:
  - "CREATIVE Meek Mill for Spotify"
  - "CREATIVE STAR for Golden Goose"
  - "PRODUCTION Marshall X Patta with High Snobiety"
  - "STUDIO A King on Nowness"
  - "STUDIO Gaga on Donatella on CNN Style"
  - "The Craft Trilogy for NEIT"
  - "CREATIVE La Ruta de Neit for NEIT"
  - "CREATIVE SS26 Campaign for Sportmax"
  - "STUDIO Man Of The Cave on Nowness"
  - "STUDIO I Guess on Nowness" (tampilan ini yang terlihat setelah reload load kedua)
- Halaman kedua Information: "Margin Works Collective" / "INFORMATION" / "CLOSE" / "ARCHIVE" / "CREATIVE" / "PRODUCTION" / "STUDIO" + paragraf-paragraf (lihat §7).

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot (teks terpotong di tepi screenshot dibiarkan terpotong, tidak dilengkapi):

- Header: "Margin Works Collective" / "CREATIVE PRODUCTION STUDIO" / "INFORMATION" / "ARCHIVE"
- "CREATIVE Meek Mill for Spotify" / "CREATIVE STAR for Golden Goose" / "PRODUCTION Marshall X Patta with High Snobiety" / "STUDIO A King on Nowness" / "STUDIO Gaga on Donatella on CNN Style" / "The Craft Trilogy for NEIT" / "CREATIVE La Ruta de Neit for NEIT" / "CREATIVE SS26 Campaign for Sportmax" / "STUDIO Man Of The Cave on Nowness" / "STUDIO I Guess on Nowness"
- Halaman kedua Information: "Margin Works Collective" / "INFORMATION" / "CLOSE" / "ARCHIVE" / "CREATIVE" / "We partner with brands from idea to execution. Launching a campaign or refining a vision, we ensure tailored results under the creative guidance of Ivan Olita. Through our sister company, NETWORK, we offer access to the industry's leading freelance creatives." / "PRODUCTION" / "We deliver end-to-end production and post-production solutions for agencies and media outlets. We curate bespoke teams through our extensive global connections, ensuring each project benefits from specialized expertise." / "STUDIO" / "We champion original short-form content," (terpotong di tepi screenshot)

## 8. Animasi

- Hover "INFORMATION": tidak ada perubahan terlihat (BELUM).
- Hover "ARCHIVE": tidak ada perubahan terlihat (BELUM).
- Scroll layar-layar proyek: proyek berbeda mengisi layar saat halaman di-scroll (BELUM — scroll mengubah viewport, bukan gerak satu elemen).
- Load / reload atas homepage: load pertama menampilkan layar gelap kosong; reload load kedua menampilkan proyek tengah halaman ("STUDIO I Guess on Nowness") bukan atas halaman (BELUM — perbedaan antar dua load terpisah, bukan antar dua screenshot dalam satu load).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Hover | "INFORMATION" | Hover state | BELUM | tidak tercatat | Hover diterapkan, tapi screenshot sebelum dan sesudah dalam load itu tidak menunjukkan perubahan |
| 2 | Hover | "ARCHIVE" | Hover state | BELUM | tidak tercatat | Hover diterapkan, tapi screenshot sebelum dan sesudah dalam load itu tidak menunjukkan perubahan |
| 3 | Scroll | Layar-layar proyek | Proyek berbeda mengisi layar saat halaman di-scroll | BELUM | tidak tercatat | Scroll mengubah viewport; tidak ada perubahan pada satu elemen yang tertangkap antara dua screenshot dalam satu load |
| 4 | Load / reload | Atas homepage | Load pertama menampilkan layar gelap kosong; reload load kedua menampilkan proyek tengah halaman ("STUDIO I Guess on Nowness") bukan atas halaman | BELUM | tidak tercatat | Perbedaan antar dua load terpisah, bukan antara dua screenshot dalam satu load |

Terverifikasi: 0 animasi. BELUM: 4 animasi.

## 9. Halaman kedua

- Information — https://marginworkscollective.example (internal).
- "Margin Works Collective" / "INFORMATION" / "CLOSE" / "ARCHIVE" / "CREATIVE" / "We partner with brands from idea to execution. Launching a campaign or refining a vision, we ensure tailored results under the creative guidance of Ivan Olita. Through our sister company, NETWORK, we offer access to the industry's leading freelance creatives." / "PRODUCTION" / "We deliver end-to-end production and post-production solutions for agencies and media outlets. We curate bespoke teams through our extensive global connections, ensuring each project benefits from specialized expertise." / "STUDIO" / "We champion original short-form content," (terpotong di tepi screenshot).
- Halaman kedua ini dibangun di build sebagai view kedua di file index.html yang sama (dibuka lewat "INFORMATION" di header; kembali ke homepage lewat "CLOSE").

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Atas halaman hampir seluruhnya gelap di load pertama dan di reload akhir; di build, layar atas dibangun apa adanya — layar gelap dengan hanya nama studio dan label "INFORMATION" / "ARCHIVE" yang terlihat.
- Video TIDAK bermain sebagai video di environment ini — tampil sebagai gambar diam (still image); di build, setiap layar proyek dibangun sebagai gambar diam dengan label placeholder, bukan video yang diputar.
- Scroll naik 10 halaman TIDAK kembali ke atas halaman; dicatat di §11 ini (build tidak mereplika perilaku scroll naik tersebut sebagai animasi; §8A r3 tetap BELUM).
- TIDAK ada footer konvensional — halaman berakhir di layar proyek; di build tidak ada footer.
- Paragraf "STUDIO" di halaman Information terpotong di tepi screenshot ("We champion original short-form content,"); dibangun persis seperti tertangkap, tanpa dilengkapi.
- §8A: 0/4 — semua baris BELUM; semua Durasi "tidak tercatat". TIDAK ADA stand-in §11 untuk situs ini.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba; tidak ada banner/modal cookie yang terlihat atau diklik.

## 12. Teks cookie / privasi

- Tidak ada teks cookie / privasi yang terlihat di screenshot mana pun. Tidak ada banner, strip, panel, atau modal cookie yang muncul selama observasi; tidak ada kontrol cookie yang diklik.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~20:20 Makkah (cara Moy: curl homepage SEKALI dengan browser UA, unduh CSS utama, bedah python3). Homepage HTTP 200, 60.834 B. Cek silang curl parent: Margin Works CollectiveÒ 200, 60.834 B, 3x — situs hidup.

- Stack: Nuxt SSR. Homepage 60.834 B, 1 blok inline `<style>` (17.724 B) — itu satu-satunya CSS (tidak ada stylesheet eksternal; media dimuat via JS: 0 `<video>` dan 0 `<img>` di HTML SSR).
- H1: `<h1><span>Margin Works Collective</span></h1>`.
- Catatan: nilai di bawah dihitung 2× di alat bedah karena file inline.css adalah salinan blok inline yang sama — nilai uniknya seperti tercantum (hitungan kemunculan di file = 2× nilai unik).

### Durasi / easing / keyframes (terukur)

- Keyframes: `FadeIn` (`0%{opacity:0} 85%{opacity:1} to{opacity:1}`) dipakai `FadeIn 1s linear forwards`; `repaint` (`0%{width:99.9%} to{width:100%}`, hack repaint).
- Transisi: `width .1s, opacity .4s`; `color .5s ease-in-out`; `color .3s ease-in-out`; `opacity .5s ease-out`; `opacity .25s ease-out`; `transform 1s cubic-bezier(.25,1,.5,1), opacity 1s cubic-bezier(.25,1,.5,1)` (selector `.fade-side-enter-active`); `transform .3s cubic-bezier(.25,1,.5,1), opacity .3s cubic-bezier(.25,1,.5,1)`; `opacity .5s`; `opacity 1s ease-in-out .3s` (delay 0,3 detik); `opacity 1s ease-in-out 2s` (delay 2 detik); `opacity .5s ease-in-out 0s`.
- Token durasi: 1 detik (10×), 0,3 detik (10×), 0,5 detik (8×), 0,4 detik (4×), 0,1 detik (2×), 0,25 detik (2×), 0,7 detik (2×), 0,2 detik (2×), 2 detik (2×, sebagai delay).
- Easing: `ease-in-out` (14×), `cubic-bezier(.25,1,.5,1)` (8×), `ease-out` (4×), `linear` (2×).

### Font

- Satu keluarga saja: `"GTAmerica Condensed",Helvetica,sans-serif` (20×) / `"GTAmerica Condensed"` (18×).
- Ukuran teks: 19px (16×) dan 17px (16×) — dua ukuran kecil; var `--font-small-height` 19/22/23/24/25px per breakpoint. Tidak ada ukuran headline besar di CSS (judul proyek memakai skala yang sama / gambar).

### Warna (token terukur)

- `#dedede` (50× — var `--white:#dedede`, putih situs ini), `#000` (6×), `#fff` (4×), `#323232` (2×). Hampir monokrom: putih `#dedede` di atas hitam.

### Breakpoint / radius / container

- Breakpoint: `@media(max-width:768px)` (58×), `@media(min-width:1000px)` (36×), `@media(min-width:1300px)` (20×), `@media(min-width:1600px)` (20×), `@media(min-width:1800px)` (20×), `@media(hover:hover) and (pointer:fine)` (6×).
- Var layout: `--base-padding:22px` (desktop) / `12px` (mobile), `--base-padding-lr:20px`, `--border-radius:10px` (20×), `--left-offset:15vw` (desktop) / `0` (mobile), `--top-offset:0` / `36px`, `--top-counter:3px`.
- Border-radius: `10px` (20×, satu-satunya nilai).

### CATATAN PEMETAAN §8A

- §8A parent 0/4: TIDAK ADA baris yang terpetakan. Semua nilai di section ini terminal-only; tidak ada nilai yang masuk ke kolom Durasi §8A.
  - r1 hover "INFORMATION" → BELUM / terminal-only (transisi color 0,3–0,5 detik generik, tidak ada durasi hover terikat ke label ini).
  - r2 hover "ARCHIVE" → BELUM / terminal-only.
  - r3 scroll layar-layar proyek → BELUM / terminal-only (transisi transform/opacity 1 detik generik `.fade-side-enter-active`, tidak ada durasi scroll terikat ke layar proyek).
  - r4 load / reload atas homepage → BELUM / terminal-only (keyframe `FadeIn` 1 detik generik, perbedaan antar dua load terpisah, bukan animasi yang tertangkap dalam satu load).
