# Spesifikasi — Experience.Lab (batch 207, #1032)

Situs: https://meridianstudio13.example — hub UX strategy, design systems & creative tech Publicis Groupe di Tokyo.
Sumber: laporan inspeksi visual batch 207 (`inspeksi-visual-batch207-2026-11-28.md`, bagian #1032).

## §1 Ringkasan
Homepage agency: splash abu-abu + lingkaran pink + "東京" yang replay setelah reload; hero pink pucat dengan teks besar "Experience.Lab"; H1 intro panjang; nav bawah "ABOUT CLIENTS LAB CONTACT"; marquee "Experience.Lab"; kolom klien (IQOS, COS, INFINITI, AXA, Nissan); case study listing-only; daftar tim 21 nama (masing-masing H1); kartu peran tanpa pasangan nama; footer "Let's talk" + alamat dan telepon Tokyo. Semua 5 sub-halaman adalah 404 Framer yang sama. Tidak ada email, harga, atau testimoni.

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 Framer yang sama: H1 "Page not found", "This page doesn’t exist or has moved.", "Back to home". Judul tab "Page Not Found | Framer".
- Judul tab homepage: "Experience.Lab | UX Strategy, Design Systems & Creative Tech, APAC".
- Tidak ada panel pemblokir (modal, pop-up, cookie banner, sign-in wall) di halaman mana pun.

## §3 Homepage — top dan hero
- First load: splash abu-abu polos dengan lingkaran hot pink dan "東京" di tengah; lalu hilang ke hero pink pucat. Setelah reload, splash yang sama replay lalu hero kembali.
- Hero: teks hitam sangat besar "Experience.Lab" di tengah; gambar anjing balon pink kecil di tengah bawah (panel berlabel); logo lingkaran merah kiri bawah; nav bawah "ABOUT CLIENTS LAB CONTACT".
- Atas: ikon ikan kecap kiri atas, ikon daruma kanan atas, "TOKYO" dan jam live (terlihat "08:47", lalu "08:50").
- H1: "Hi, we are Experience.Lab, a dedicated hub in Tokyo, specialising in CX strategies & top-notch design solutions for clients across Japan & APAC".

## §4 Homepage — klien dan case study
- Marquee "Experience.Lab" bergerak di atas seksi klien.
- Kolom klien H3 (teks vertikal): "IQOS", "COS", "INFINITI", "AXA", "Nissan".
- Heading case study berikut listing-only (ada di teks halaman, tidak terbaca visual di screenshot) — dibangun sebagai teks biasa + panel catatan, bukan heading: "INFINITI QX60", "COS", "Nissan's AR navigation", "IQOS ILUMA i", "Discover the lab", "Meet the lab's creatives".
- Ringkasan case study (listing-only, diringkas): cerita desert-trip INFINITI QX60; proyek design-system COS untuk fashion brand di Jepang dan Asia; navigasi AR Nissan untuk berkendara; pengalaman IQOS ILUMA i untuk produk smoke-free.
- Tautan: "REACH OUT TO", "LEARN MORE".
- Intro lab (listing-only, diringkas): tim 20+ orang.

## §5 Homepage — tim dan footer
- Daftar tim 21 nama, masing-masing H1, SEEN sebagai daftar tiga kolom: "Adam", "Brian", "Carmina", "Crystal", "Dan", "Fiona", "Francesco", "Ieva", "Joe", "Karen", "Kaysha", "Kyle", "Maria", "Mimmo", "Paul", "Rui", "Sachie", "Trystan", "Victor", "Yori", "Yuki". Ini NAMA TIM, bukan testimoni.
- Kartu peran di samping daftar nama: "UI Designer", "Experience Designer", "Senior Visual & Experience Designer". Tidak ada nama yang terlihat melekat pada kartu mana pun — tidak ada pasangan nama–peran yang diklaim.
- Footer: kata sapaan yang berubah antar screenshot (terlihat "안녕" lalu "你好"); H2 "Let's talk"; alamat H2 "JR Tokyu Meguro Building", "3-1-1 Kami-Osaki, Shinagawa-ku,", "Tokyo, Japan 141-0021"; telepon H2 "+81 (0)3 5437 720"; "© Publicis Groupe Japan 2025".
- Tidak ada alamat email di footer.

## §6 Sub-halaman
- /pricing, /about, /blog, /contact, /careers — 404 Framer (lihat §2). Navigasi asli situs adalah item homepage "ABOUT", "CLIENTS", "LAB", "CONTACT" (tidak diklik saat observasi).

## §7 Warna dan tipografi (terukur dari terminal)
- Hero pink pucat; aksen hot pink rgb(255, 1, 108); splash abu-abu.
- Font: "Space Grotesk" (H1 114px, line-height 125%) + "Inter".
- Breakpoint terukur: 810px, 1280px, 1920px, 480px.

## §8 Animasi — ringkasan
Splash abu-abu + lingkaran pink hilang ke hero; latar hot pink naik/mengisi layar saat scroll; marquee "Experience.Lab" bergerak; jam Tokyo maju (08:47 ke 08:50); kata sapaan footer berganti; kartu foto tim berganti saat scroll; garis bawah nav berpindah dari "CLIENTS" ke "LAB". Tidak ada durasi yang diukur dari browser. Tidak ada video.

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

## §9 Media
- Video: 0 di listing homepage; 0 SEEN.
- Iframe: 0 di listing.
- Gambar: 38 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build).

## §10 Responsif
H1 114px desktop, 80px di 810–1279px, 54px di bawah 810px. Kolom klien/tim 5/3 kolom menjadi 1 kolom di bawah 810px. Breakpoint terukur: 810px, 1280px, 1920px, 480px.

## §11 Catatan teknis
- Terminal OK-PARTIAL: homepage 368.511 byte; CSS hanya inline `<style>` (7 blok, total 156.346 karakter), 0 file CSS eksternal.
- Raw: H1 sama dengan browser (terpecah antar span); 74 `<h1>` mentah (nama tim masing-masing H1 + duplikat responsif); 17 `<video>`; 38 `<img>`; 0 `<iframe>`; 0 literal "USD".

## §12 Perbedaan dan yang menunggu Moy
- Raw vs browser: H1 sama (teks penuh). Raw 17 `<video>` vs 0 di listing (tidak dibangun).
- Keyframe `blink` terdefinisi di CSS mentah tetapi tidak ada deklarasi `animation` yang memakainya di CSS — dicatat, tidak diisi sebagai durasi terukur.
- Durasi marquee di build (30s linear) adalah pilihan replika, bukan nilai terukur.
- Jam Tokyo di build diperbarui tiap 60 detik (hanya perubahan menit yang teramati: 08:47 → 08:50).
- Kata sapaan footer di build berputar antara dua sapaan yang SEEN ("안녕", "你好"); sapaan lain hanya ada di teks halaman.
- Heading case study listing-only dibangun sebagai teks biasa + panel catatan.
