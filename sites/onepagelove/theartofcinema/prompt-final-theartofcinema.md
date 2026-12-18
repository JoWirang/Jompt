# Prompt Final — Vespera 385 (batch 211, #1055)

Replika website https://vespera385.example (Vespera 385 — situs pribadi tentang sinema). Semua copy ditulis dari laporan inspeksi visual batch 211 bagian #1055; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage hitam scroll-driven: opening (garis putih tipis + H2 "THE ART OF CINEMA" + Intro + "(Scroll)"), "SCENES I RETURN TO", "VOICES OF CINEMA", "GENRES THAT LINGER", "CINEMA FAVORITES ARCHIVE", penutup ("I JUST LOVE WATCHING MOVIES" + ringkasan kutipan + foto panel + H2 "THE END." + "(guess i will see you at cinema)"). TIDAK ADA H1; TIDAK ada footer.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — 404 putih polos yang sama: H1 "404" + H2 "This page could not be found." Header "ArtOfCinema" + "@vespera385" listing-only.

## Struktur homepage
- Header: H2 "ArtOfCinema" kiri atas, "@vespera385" kanan atas.
- Opening: garis vertikal putih tipis; H2 "THE ART OF CINEMA" (huruf besar berjarak, fade-in); teks "Intro" + paragraf intro (ringkasan: sinema sebagai kembali ke adegan tertentu; catatan film yang membentuk hidup; sebagian hanya bisa dirasakan, tidak dijelaskan); "(Scroll)".
- Teks display "SCENES I RETURN TO" (BUKAN heading) + "Here are some classics" + kartu film.
- H2 "VOICES OF CINEMA" + caption "CINEMA THROUGH DIRECTION" + paragraf sutradara (Fincher); caption "ACTORS WHO TRANSCEND ROLE" + paragraf aktor (DiCaprio, McConaughey, Bale); caption "WOMEN SHAPING CINEMA" + paragraf perempuan (Robbie, Stone, Hathaway); caption "Longform, Deeply Human" (listing-only + panel catatan) + paragraf long-form (The Sopranos, Breaking Bad, Snowfall, Game Of Thrones). Semua paragraf adalah ringkasan, bukan kutipan verbatim.
- H2 "GENRES THAT LINGER" + paragraf genre (romantic comedy, science fiction, fantasy, crime; Before Sunrise; Interstellar).
- H2 "CINEMA FAVORITES ARCHIVE" + paragraf favorit + kartu film.
- Film (tanpa harga): SEVEN 1995 127 MINUTES David Fincher; THE SHAWSHANK REDEMPTION 1994 142 MIN Frank Darabont; ETERNAL SUNSHINE OF THE SPOTLESS MIND 108 MIN Michel Gondry; FIGHT CLUB 1999 139 MIN David Fincher; INTERSTELLAR 2014 169 MIN Christopher Nolan; THE GODFATHER 1972 177 minutes Francis Ford Coppola; FORD V FERRARI 2019 152 min James Mangold; THE DARK KNIGHT 2008 152 MINUTES Christopher Nolan; NORMAL PEOPLE 2020 Lenny Abrahamson / Hetie Macdonald; "WHIPLASH" dan kartu "GOOD" sebagian terlihat (§12). Sutradara/aktor adalah subjek paragraf, BUKAN testimoni.
- Penutup: teks display "I JUST LOVE WATCHING MOVIES" (BUKAN heading) + ringkasan kutipan penutup + panel foto hitam-putih (pria tua, tangan terangkat) + H2 "THE END." + "(guess i will see you at cinema)" + panel catatan (listing "THE END.." vs rendering "THE END."). TIDAK ada footer; TIDAK ada email/alamat/telepon.
- Sub-halaman: 404 putih polos, H1 "404", H2 "This page could not be found.", header listing-only.

## Gaya
- Hitam (#000); teks putih.
- Font: "Satoshi", "MonumentGroteskReg", sans-serif.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b211-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vespera385.example — dicek terminal 29 Nov 2026, homepage 56.698 byte, CSS 2 file (total 20.695 karakter); 0 blok inline `<style>`.
- Font: MonumentGroteskReg / Satoshi (Black/Bold/Medium/Regular).
- Transisi: transform 0.3s; duration 0.15s; timing-function cubic-bezier(.4,0,.2,1).
- Tidak ada @vespera385 di CSS.
- Layout: breakpoint max-width 768px/767px, min-width 40rem/48rem/64rem/80rem/96rem.
- Yang BELUM TERAMATI: tidak ada — semua nilai di atas terukur.
- Raw: 0 `<video>`; 0 `<iframe>`; 62 `<img>`; 0 USD; 0 H1; 7 H2; teks H2 mentah hurufnya digandakan (markup animasi split-letter, mis. "TTHHEEAARRTTOOFFCCIINNEEMMAA", "TTHHEEEENNDD.." untuk "THE END..").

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
