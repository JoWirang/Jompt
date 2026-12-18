# Prompt Final — Experience.Lab (batch 207, #1032)

Replika website https://meridianstudio13.example (Experience.Lab) — hub UX strategy, design systems & creative tech Publicis Groupe di Tokyo. Semua copy ditulis dari laporan inspeksi visual batch 207 bagian #1032; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 Framer yang sama: H1 "Page not found", "This page doesn’t exist or has moved.", "Back to home".

## Struktur homepage
- Splash abu-abu + lingkaran hot pink + "東京" (hilang setelah load; replay tiap load).
- Header: ikon ikan kecap, "TOKYO", jam live, ikon daruma.
- Hero pink pucat: teks besar "Experience.Lab", panel gambar anjing balon pink, logo lingkaran merah, nav bawah "ABOUT CLIENTS LAB CONTACT".
- H1: "Hi, we are Experience.Lab, a dedicated hub in Tokyo, specialising in CX strategies & top-notch design solutions for clients across Japan & APAC".
- Marquee "Experience.Lab" di atas seksi klien.
- Kolom klien H3 vertikal: "IQOS", "COS", "INFINITI", "AXA", "Nissan".
- Case study listing-only (teks biasa + panel catatan): "INFINITI QX60", "COS", "Nissan's AR navigation", "IQOS ILUMA i", "Discover the lab", "Meet the lab's creatives" + ringkasan.
- Tautan "REACH OUT TO", "LEARN MORE".
- Tim: 21 nama masing-masing H1 (Adam, Brian, Carmina, Crystal, Dan, Fiona, Francesco, Ieva, Joe, Karen, Kaysha, Kyle, Maria, Mimmo, Paul, Rui, Sachie, Trystan, Victor, Yori, Yuki) — nama tim, bukan testimoni.
- Kartu peran tanpa pasangan nama: "UI Designer", "Experience Designer", "Senior Visual & Experience Designer".
- Footer: kata sapaan berganti ("안녕" / "你好"), H2 "Let's talk", alamat "JR Tokyu Meguro Building", "3-1-1 Kami-Osaki, Shinagawa-ku,", "Tokyo, Japan 141-0021", telepon "+81 (0)3 5437 720", "© Publicis Groupe Japan 2025". Tanpa email.

## Gaya
- Hero pink pucat; aksen hot pink rgb(255, 1, 108); splash abu-abu.
- Font: "Space Grotesk" (H1 114px, lh 125%) + "Inter".
- Breakpoint 810px / 1280px / 1920px / 480px.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b207-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudio13.example — dicek terminal 29 Nov 2026, homepage 368.511 byte, CSS 0 file eksternal, 7 blok inline `<style>` total 156.346 karakter.
- Font: "Space Grotesk" (H1 114px, line-height 125%) + "Inter".
- Warna token: aksen hot pink rgb(255, 1, 108); border pink rgb(255, 1, 108).
- Durasi & easing: transisi inline background 0,3s ease, color 0,3s ease, background-color 0,3s ease, opacity 0,5s ease, opacity 0,3s ease. Keyframe `blink` terdefinisi di CSS tetapi tidak ada deklarasi `animation` yang memakainya di CSS.
- Layout & mobile: breakpoint 810px / 1280px / 1920px / 480px.
- Yang BELUM TERAMATI: tidak ada file CSS eksternal; animasi Framer JS-driven (splash, pink fill, marquee, kartu foto) tidak ada di CSS; durasi marquee dan splash tidak terukur.
- Raw: H1 sama dengan browser (terpecah antar span); 74 `<h1>` mentah; 17 `<video>` di HTML mentah vs 0 di listing; 38 `<img>`; 0 `<iframe>`; 0 literal "USD".

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Splash abu-abu + lingkaran pink hilang ke hero | tidak tercatat (durasi hilang tidak diukur; hilang sendiri) | tidak tercatat | Terverifikasi |
| 2 | Latar hot pink naik/mengisi saat scroll | terikat posisi scroll (durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 3 | Marquee "Experience.Lab" bergerak | tidak tercatat (gerakan teramati; durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 4 | Jam Tokyo live | tidak tercatat (jam maju antar screenshot; interval tidak dinyatakan) | tidak tercatat | Terverifikasi |
| 5 | Kata sapaan footer berganti | tidak tercatat (perubahan antar tampilan; durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 6 | Kartu foto tim berganti saat scroll | terikat posisi scroll (durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 7 | Garis bawah nav berpindah (CLIENTS → LAB) | terikat posisi scroll (durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 8 | Transisi background/color 0,3 detik | 0,3 detik | ease | Terverifikasi |
| 9 | Transisi opacity 0,5 detik / 0,3 detik | 0,5 detik; 0,3 detik | ease | Terverifikasi |
| 10 | Tidak ada video autoplay / media bergerak lain | tidak ada video autoplay atau media bergerak lain (terverifikasi) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 9/20.
