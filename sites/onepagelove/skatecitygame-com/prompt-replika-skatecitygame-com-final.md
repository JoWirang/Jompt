# Spesifikasi Replika 1:1 — PixelDrift East (1139)

- **URL:** https://pixeldrifteast.example
- **JENIS SITUS:** Situs game mobile (PixelDrift East) — halaman arahan dua kartu kota
- **Tanggal observasi:** 30 Nov 2026 (live browser, load 2× + scroll + hover 2× + halaman kedua + reload final)
- **Sumber:** laporan inspeksi DPS batch 188 OnePageLove (laporan-inspeksi-batch-188-dps.md) — bagian No. 1139 — + terminal-inspeksi-batch-188.md (bagian 1139)
- **Status observasi:** Teramati (homepage + halaman kedua PixelDrift East: New York)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja di luar section Inspeksi Terminal; tidak ada kode hex atau nama font yang dipublikasikan di luar section itu (described, no hex published).

## 1. IDENTITAS

- Nama situs: PixelDrift East
- URL: https://pixeldrifteast.example
- Jenis situs: Situs game mobile (PixelDrift East) — halaman arahan dua kartu kota
- Tanggal observasi: 30 Nov 2026
- Judul tab homepage: tidak tercatat di laporan

## 2. PETA SITUS

- Halaman utama: homepage (https://pixeldrifteast.example)
- Halaman kedua yang dibuka: PixelDrift East: New York (https://pixeldrifteast.example) — didokumentasi di §7.4, TIDAK dibangun di build (video tidak diputar; poster + tombol play saja).
- Tautan lain (mis. "Find it on", "Apple Arcade", "Get Notified", kartu "Worldwide"): tujuan BELUM TERAMATI (tidak diklik).
- Jumlah halaman situs secara keseluruhan: tidak tercatat di laporan.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Halaman: latar hitam, semua teks putih.
- Kartu atas: foto pemandangan subway malam berwarna teal dan oranye.
- Kartu bawah: foto langit cerah dengan seorang skater di udara.
- Dua logo bundar putih kecil di kaki halaman (image-only, tanpa teks terbaca).
- Tidak ada warna lain yang tercatat.

## 4. TIPOGRAFI

(described, no font names published)

- Semua teks putih, tebal dan polos, rata tengah di kaki tiap kartu.
- Teks kredit kecil berwarna abu-abu di kaki halaman.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Homepage muat dalam SATU viewport desktop, tanpa scroll (scroll ke bawah tidak menggerakkan halaman).
- Dua kartu foto besar bertumpuk, bersudut membulat: kartu atas pemandangan subway malam, kartu bawah langit cerah dengan skater di udara.
- Teks di kaki tiap kartu: judul di dalam gambar ("PixelDrift East NEW YORK" / "PixelDrift East") dan tagline di bawahnya ("Your perfect ride. New York sized." / "Your perfect ride. Worldwide.").
- Kaki halaman: baris kredit Apple Arcade dan dua logo bundar putih (image-only).
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan observasi visual (nilai terminal ada di section Inspeksi Terminal di prompt).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://pixeldrifteast.example)
1. Kartu atas — foto subway malam + "PixelDrift East NEW YORK" (di dalam gambar) + "Your perfect ride. New York sized."
2. Kartu bawah — foto langit cerah + skater di udara + "PixelDrift East" (di dalam gambar) + "Your perfect ride. Worldwide."
3. Kaki halaman — "The Apple logo and Apple Arcade are trademarks of Apple Inc., registered in the U.S. and other countries. Apple Arcade is a service mark of Apple Inc." + dua logo bundar putih (image-only, tanpa teks terbaca)

### Halaman kedua — PixelDrift East: New York (https://pixeldrifteast.example) — didokumentasi, TIDAK dibangun
1. Poster video gelap dengan tombol play di tengah (video TIDAK diputar)
2. "Your perfect ride. New York sized."
3. "Find it on", "Apple Arcade", "Get Notified", "Email"
4. Setelah satu scroll ke bawah: enam foto gameplay beserta kutipan pers ("Very satisfying" — "The Verge"; "The ultimate skateboarding experience" — "Apple"; "A premium mobile game at a time when those can be hard to find" — "engadget"; "A lovely, deeply dreamy skating …" — terpotong di tepi bawah)

## 7. PER SECTION

### 7.1 Kartu atas — New York (homepage)
- "PixelDrift East NEW YORK" (di dalam gambar)
- "Your perfect ride. New York sized."
- Foto: pemandangan subway malam berwarna teal dan oranye.

### 7.2 Kartu bawah — Worldwide (homepage)
- "PixelDrift East" (di dalam gambar)
- "Your perfect ride. Worldwide."
- Foto: langit cerah dengan seorang skater di udara.

### 7.3 Kaki halaman (homepage)
- "The Apple logo and Apple Arcade are trademarks of Apple Inc., registered in the U.S. and other countries. Apple Arcade is a service mark of Apple Inc."
- Dua logo bundar putih kecil — image-only; tidak ada teks yang terbaca di dalamnya dalam screenshot (lihat §11).

### 7.4 Halaman kedua — PixelDrift East: New York (https://pixeldrifteast.example) — didokumentasi, TIDAK dibangun
- Poster video gelap dengan tombol play di tengah; video TIDAK diputar, jadi hanya poster + tombol play yang dilaporkan.
- "Your perfect ride. New York sized."
- "Find it on", "Apple Arcade", "Get Notified", "Email"
- Setelah satu scroll ke bawah, enam foto gameplay muncul, dengan: "Very satisfying", "The Verge", "The ultimate skateboarding experience", "Apple", "A premium mobile game at a time when those can be hard to find", "engadget", "A lovely, deeply dreamy skating …" (terpotong di tepi bawah).
- Tidak ada email yang dimasukkan.

## 8. KOMPONEN & INTERAKSI

- Hover kartu "Your perfect ride. New York sized." dua kali: tidak ada perubahan terlihat di screenshot.
- Hover kartu "Your perfect ride. Worldwide." dua kali: tidak ada perubahan terlihat di screenshot.
- Scroll ke bawah: halaman tidak bergerak; homepage sudah muat satu viewport.
- Klik kartu New York: membuka halaman kedua (https://pixeldrifteast.example).
- Video halaman kedua tidak diputar; tidak ada email yang dimasukkan; tidak ada login yang dicoba.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Load — kedua kartu | Load pertama, kedua, dan reload final — kedua kartu | BELUM — tampilan statis yang sama di tiap load; tidak ada opening, fade, atau slide yang tertangkap | tidak tercatat |
| 2 | Hover kartu "Your perfect ride. New York sized." | Hover dua kali — kartu atas | BELUM — tidak ada perubahan terlihat di screenshot; scale 1.02 / 300 ms terukur terminal tetap terminal-only | tidak tercatat |
| 3 | Hover kartu "Your perfect ride. Worldwide." | Hover dua kali — kartu bawah | BELUM — tidak ada perubahan terlihat di screenshot; scale 1.02 / 300 ms terukur terminal tetap terminal-only | tidak tercatat |
| 4 | Scroll — seluruh halaman | Scroll ke bawah — seluruh halaman | BELUM — halaman tidak bergerak; sudah muat satu viewport | tidak tercatat |
| 5 | Video — halaman kedua | — | BELUM — tombol play terlihat; video tidak diputar, jadi tidak ada gerakan yang tertangkap; embed YouTube tanpa autoplay | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 5 gerakan/elemen.

## 9. ALUR

1. Load halaman → dua kartu foto + baris kredit, semuanya dalam satu viewport.
2. Scroll ke bawah → halaman tidak bergerak.
3. Hover kedua kartu → tidak ada perubahan terlihat.
4. Klik kartu New York → halaman kedua PixelDrift East: New York (didokumentasi, tidak dibangun).
5. Alur tautan lain ("Find it on", "Apple Arcade", "Get Notified", kartu "Worldwide"): BELUM TERAMATI (tidak diklik).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.
- Ukuran viewport tidak tercatat di laporan inspeksi.
- Tidak ada klaim responsif yang diuji.

## 11. YANG TIDAK ADA

- Homepage muat dalam SATU viewport desktop, tanpa scroll — build menampilkan kedua kartu + kaki halaman dalam satu layar tanpa scroll.
- Dua logo bundar putih di kaki halaman adalah image-only tanpa teks yang terbaca — build menampilkannya sebagai dua lingkaran putih kosong tanpa teks; jangan karang teks logo.
- Teks "PixelDrift East NEW YORK" dan "PixelDrift East" ada DI DALAM gambar kartu — build menampilkannya sebagai teks di atas kartu.
- Video halaman kedua TIDAK diputar — build tidak membangun halaman kedua; poster + tombol play hanya didokumentasi di §7.4.
- Hover scale 1.02 / 300 ms terukur di terminal (lihat section Inspeksi Terminal di prompt) TIDAK dibangun — tidak teramati di screenshot; nilai tetap terminal-only.
- Tidak ada banner cookie / privacy di situs (lihat §12).
- Stand-in durasi §8A: TIDAK ADA (semua baris BELUM).
- Teks yang terpotong di tepi screenshot ("A lovely, deeply dreamy skating …") dibiarkan terpotong apa adanya (lihat §7); jangan dilengkapi.

## 12. YANG BELUM PASTI

- Tidak ada teks cookie/privacy di screenshot mana pun. Teks cookie TIDAK dibangun — hanya dicatat di sini.
- Durasi / easing semua baris §8A: tidak tercatat.
- Tujuan tautan "Find it on", "Apple Arcade", "Get Notified", dan kartu "Worldwide": BELUM TERAMATI.
- Isi enam foto gameplay halaman kedua: tidak dikutip selain kutipan pers yang tertangkap di §7.4.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan observasi visual (nilai terminal ada di section Inspeksi Terminal di prompt).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

PixelDrift East

- Sumber: https://pixeldrifteast.example — dicek terminal 30 Nov 2026 ~09:50 Makkah, homepage HTTP 200, 2.886 B — seluruh CSS inline di <style> dalam HTML, tanpa file CSS/JS eksternal (0 link CSS, 0 script).
- Font: "Lato","Helvetica Neue","HelveticaNeue",Tahoma,Geneva,Helvetica,Arial,"Bitstream Vera Sans",sans-serif (inline <style>).
- Warna: background-color:black, color:white; border kartu 1px solid rgba(255,255,255,0.2); #creditline abu-abu, font-size:8pt.
- Layout: .container{max-width:800px; display:flex; flex-direction:column; gap:20px; margin-top:1em; padding:0 1em}; .banner{width:100%; max-width:800px; height:400px; border-radius:10px; background-size:cover; background-position:center; padding-top:350px; text-align:center}; .banner h2{text-shadow:2px 2px 5px rgba(0,0,0,0.5)}; logo footer height:40px.
- Breakpoint: @media screen and (max-width:768px){.banner h2{font-size:1.2em}}.
- Tidak ada keyframes, tidak ada animasi load, tidak ada JS sama sekali.
- Pemetaan §8A (0/5 Terverifikasi — TIDAK ADA FILL):
  - r1 (Load, kedua kartu) — Tidak terpetakan: tidak ada animasi load di inline CSS; tampilan statis di semua load.
  - r2 (Hover kartu "New York sized") — TERPETAKAN (bukan fill — baris tetap BELUM): inline <style>: .banner{transition:transform 0.3s} + .banner:hover{transform:scale(1.02)}. Durasi 0.3s = 300 ms, scale 1.02 (2%), tanpa easing tertulis (default ease). Catatan: parent observasi "tidak ada perubahan terlihat" — scale 2% memang sangat halus, wajar tak tertangkap screenshot.
  - r3 (Hover kartu "Worldwide") — TERPETAKAN (bukan fill — baris tetap BELUM): sama seperti r2 (kedua kartu memakai class .banner yang sama).
  - r4 (Scroll) — Tidak terpetakan: tidak ada mekanisme scroll; halaman memang satu viewport (tidak bisa di-scroll).
  - r5 (Video halaman kedua) — Tidak terpetakan: halaman kedua /newyork/ dicek tambahan (HTTP 200, 14.340 B): video = embed YouTube (<div class='youtube-player' data-id='BIbksCZHBS4'>), tanpa atribut autoplay di HTML, tanpa tag <video>/<source>/mp4, tanpa transition/animation di halaman itu. Video tidak diputar di observasi; tidak ada durasi/autoplay terukur.
