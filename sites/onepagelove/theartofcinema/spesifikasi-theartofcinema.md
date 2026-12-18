# Spesifikasi — Vespera 385 (batch 211, #1055)

Situs: https://vespera385.example — situs pribadi tentang sinema (OnePageLove).
Sumber: laporan inspeksi visual batch 211 (`inspeksi-visual-batch211-2026-11-29.md`, bagian #1055).

## §1 Ringkasan
Halaman hitam scroll-driven: awalnya hitam + garis vertikal putih tipis, lalu judul fade-in. TIDAK ADA H1 — semua heading level 2. Film unggulan dengan tahun, durasi, sutradara — tanpa harga. TIDAK ada footer sama sekali, TIDAK ada email/alamat/telepon. Kelima sub-halaman adalah 404 putih polos: H1 "404" + H2 "This page could not be found." Homepage butuh ~30 × 0.7-screen scroll untuk mencapai bawah; gambar meluncur, berputar dan mengipas saat scroll; heading terbelah/blur di tengah scroll.

## §2 Struktur halaman
- `index.html` — homepage hitam: opening, "SCENES I RETURN TO", "VOICES OF CINEMA", "GENRES THAT LINGER", "CINEMA FAVORITES ARCHIVE", penutup.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — 404 putih polos yang sama: H1 "404" + H2 "This page could not be found." Header "ArtOfCinema" + "@vespera385" listing-only di 404.
- Judul tab: keenam halaman "Vespera 385" — SEEN.

## §3 Homepage — atas
- Awalnya hitam + garis vertikal putih tipis di tengah — SEEN (saat load dan setelah reload); setelah jeda singkat judul muncul — SEEN.
- Header "ArtOfCinema" kiri atas dan "@vespera385" kanan atas — SEEN.
- H2 "THE ART OF CINEMA" — SEEN, huruf besar berjarak di tengah.
- "Intro" dan paragraf intro di bawahnya — SEEN. "Intro" adalah teks biasa, bukan heading.
- "(Scroll)" kiri bawah — SEEN.
- TIDAK ada H1 di listing — semua heading level 2.

## §4 Homepage — seksi-seksi
- Teks display "SCENES I RETURN TO" — SEEN (terfragmentasi/glitch di tengah scroll) — BUKAN heading.
- "Here are some classics" — SEEN.
- H2 "VOICES OF CINEMA" — SEEN. Paragraf (diringkas, bukan dikutip): sinema dibawa oleh orang di belakang dan di depan kamera; sutradara membentuk cara cerita disampaikan; David Fincher disorot untuk karya yang tegang, presisi, dan obsesif detail.
- Paragraf aktor (diringkas): aktor membawa pengalaman hidup dan membuat karakter nyata; Leonardo DiCaprio, Matthew McConaughey, Christian Bale disebut.
- Paragraf perempuan (diringkas): perempuan membentuk sinema lewat kedalaman emosional dan nuansa; Margot Robbie, Emma Stone, Anne Hathaway disebut (rendering "margot robbie" huruf kecil).
- Paragraf long-form (diringkas): cerita panjang membiarkan karakter dan tema mendalam; The Sopranos, Breaking Bad, Snowfall, Game Of Thrones disebut.
- H2 "GENRES THAT LINGER" — SEEN (sebagian, lalu penuh, huruf bertumpuk/glitch di tengah scroll). Paragraf genre (diringkas): genre adalah bahasa sinema yang berulang — romantic comedy, science fiction, fantasy, crime — dari keintiman Before Sunrise sampai skala Interstellar; yang kembali adalah reinvensi, bukan repetisi.
- H2 "CINEMA FAVORITES ARCHIVE" — SEEN. Paragraf favorit (diringkas): favorit tidak dipilih sesaat; bertahan lewat perubahan mood dan malam-malam larut; beberapa film tidak menua, mereka menunggu; tiap kembali membawa lebih sedikit kejutan dan lebih banyak pemahaman.
- Caption SEEN: "CINEMA THROUGH DIRECTION", "ACTORS WHO TRANSCEND ROLE", "WOMEN SHAPING CINEMA". Caption "Longform, Deeply Human" listing-only — tidak terbaca jelas di screenshot.
- Penutup: teks display "I JUST LOVE WATCHING MOVIES" — SEEN sebagai awal kutipan penutup panjang — BUKAN heading; kutipan diringkas saja (tentang mencintai menonton film dan melarikan diri ke kehidupan orang lain, diakhiri remark tentang pasangan yang tidak menyukai film yang sama akhirnya bercerai) + foto hitam-putih pria tua dengan tangan terangkat — dibangun sebagai panel berlabel.
- H2 "THE END.." — listing-only untuk ejaan itu; rendering SEEN di screenshot akhir "THE END." — dibangun sebagai "THE END." + panel catatan.
- "(guess i will see you at cinema)" — SEEN. Halaman berakhir di sini — TIDAK ada footer.

## §5 Film unggulan (tanpa harga)
- SEVEN, 1995, 127 MINUTES, David Fincher — SEEN.
- THE SHAWSHANK REDEMPTION, 1994, 142 MIN, Frank Darabont — SEEN.
- ETERNAL SUNSHINE OF THE SPOTLESS MIND, 108 MIN, Michel Gondry — SEEN.
- FIGHT CLUB, 1999, 139 MIN, David Fincher — SEEN.
- INTERSTELLAR, 2014, 169 MIN, Christopher Nolan — SEEN.
- THE GODFATHER, 1972, 177 minutes, Francis Ford Coppola — SEEN.
- FORD V FERRARI, 2019, 152 min, James Mangold — SEEN.
- THE DARK KNIGHT, 2008, 152 MINUTES, Christopher Nolan — SEEN.
- NORMAL PEOPLE, 2020, Lenny Abrahamson / Hetie Macdonald — SEEN.
- "WHIPLASH" dan kartu "GOOD" — hanya sebagian terlihat di tepi tumpukan kartu — dicatat di §12.
- Nama sutradara/aktor di atas adalah subjek paragraf situs, BUKAN testimoni. Tidak ada testimoni.

## §6 Sub-halaman
- Kelima sub-halaman 404 putih polos yang sama: H1 "404" + H2 "This page could not be found." — SEEN. Header "ArtOfCinema" + "@vespera385" listing-only di 404.

## §7 Media dan animasi — ringkasan
- Video: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Iframe: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Gambar: 62 `<img>` di HTML mentah; 0–13 decoded per screenshot, 0 pending, 0 unavailable.
- Animasi: judul atas fade-in setelah layar hitam awal; saat scroll, still film meluncur dari tepi, berputar dan miring, kartu mengipas dalam tumpukan bertumpuk, heading terbelah, bertumpuk dan blur saat bergerak, kutipan penutup menggulir ke atas baris demi baris. Tidak ada durasi yang diukur.
- Banyak posisi scroll hanya menunjukkan latar hitam tanpa teks/gambar — SEEN (layar hitam pembuka, celah hitam antar seksi) — desain hitam scroll-driven situs, bukan gagal load.

## §8 Warna dan tipografi (terukur dari terminal)
- Font: MonumentGroteskReg / Satoshi (Black/Bold/Medium/Regular).
- Transisi: transform 0.3s; duration 0.15s; timing cubic-bezier(.4,0,.2,1).
- Breakpoint: max-width 768px/767px, min-width 40rem/48rem/64rem/80rem/96rem.
- TIDAK ada @vespera385 di CSS.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Judul atas fade-in setelah layar hitam awal (durasi tidak terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 2 | Heading terbelah, bertumpuk dan blur saat bergerak (scroll-driven) | scroll-driven | tidak tercatat | Terverifikasi |
| 3 | Still film meluncur dari tepi, berputar dan miring saat scroll (scroll-driven) | scroll-driven | tidak tercatat | Terverifikasi |
| 4 | Kartu mengipas dalam tumpukan bertumpuk saat scroll (scroll-driven) | scroll-driven | tidak tercatat | Terverifikasi |
| 5 | Kutipan penutup menggulir ke atas baris demi baris (scroll-driven) | scroll-driven | tidak tercatat | Terverifikasi |
| 6 | Transisi transform (0.3s cubic-bezier(.4,0,.2,1)) | 0,3 detik | cubic-bezier(.4,0,.2,1) | Terverifikasi |
| 7 | Transisi duration (0.15s) | 0,15 detik | tidak dinyatakan (var default, tidak terukur) | Terverifikasi |
| 8 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |
| 9 | Tidak ada @vespera385 di CSS | tidak ada @vespera385 di CSS | tidak ada @vespera385 di CSS | Terverifikasi |
| 10 | Celah hitam antar seksi (layar hitam statis, tanpa gerakan) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=8, B=2, X=0. Filled: 11/20.

## §9 Media
- Video: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Iframe: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Gambar: 62 `<img>` di HTML mentah; 0–13 decoded per screenshot.

## §10 Responsif
Breakpoint CSS: max-width 768px/767px, min-width 40rem/48rem/64rem/80rem/96rem. Replica memakai 768px.

## §11 Catatan teknis
- Terminal OK: homepage 56.698 byte; 2 file CSS (total 20.695 karakter); 0 blok inline `<style>`.
- Raw: 0 `<video>`; 0 `<iframe>`; 62 `<img>`; 0 USD; 0 H1; 7 H2; teks H2 mentah hurufnya digandakan (markup animasi split-letter, mis. "TTHHEEAARRTTOOFFCCIINNEEMMAA", "TTHHEEEENNDD.." untuk "THE END..").
- Tidak ada @vespera385 di CSS.

## §12 Perbedaan dan yang menunggu Moy
- "WHIPLASH" dan kartu "GOOD" hanya sebagian terlihat di tepi tumpukan kartu — detail lengkap tidak terbaca jelas.
- H2 terakhir: listing "THE END.." vs rendering SEEN "THE END." — dibangun sebagai "THE END." + panel catatan.
- Teks H2 mentah hurufnya digandakan (markup animasi split-letter) — dibangun sebagai teks normal.
- Fade-in judul atas: durasinya tidak terukur — replika memakai nilai transisi terukur situs (0.3s cubic-bezier(.4,0,.2,1)).
- Celah hitam antar seksi adalah desain situs, bukan gagal load.
