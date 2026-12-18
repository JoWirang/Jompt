# Laporan Beda — Forma Studio Co (replika vs situs asli)

- **URL:** https://formastudioco.example
- **JENIS SITUS:** Portofolio / company profile (studio desain & brand)
- **Tanggal observasi:** 26 Nov 2026, 05:07–05:16 +03
- **Sumber:** laporan inspeksi batch-05-landbook (laporan-inspeksi-batch-05.md) + replika-deeo-studio-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman studi kasus Think Company sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero, Selected Work, Creative Lab, Meet Forma Studio Co, Footer | Huruf 3D "Forma Studio Co" metal cair, foto kasus, thumbnail video, foto tim, foto 1996 | Blok placeholder berwarna deskriptif — foto asli dan objek 3D tidak disalin | Ganti placeholder dengan tangkapan / aset asli bila tersedia | Medium |
| 2 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, putih, abu-abu, hijau terang, kuning-hijau pucat — bukan kode hex terukur); font memakai keluarga generik serif / sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Hero, semua section | Durasi / easing fade in persis | Nilai transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Homepage | Hero | Huruf 3D "Forma Studio Co" bisa di-drag (petunjuk "DRAG ME") | Teks "DRAG ME" tampil; perilaku drag tidak diterapkan (BELUM TERAMATI di observasi) | Uji drag di situs asli dan terapkan bila terkonfirmasi | Medium |
| 5 | Homepage | Selected Work | Strip showreel dengan kontrol "Pause" | Blok placeholder showreel dengan tombol "Pause" (perilaku play/pause BELUM TERAMATI) | Uji play/pause showreel di situs asli | Low |
| 6 | Semua | Semua | Homepage + studi kasus sebagai halaman terpisah (URL berbeda) | Satu file index.html; studi kasus sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 7 | Homepage | Footer | Foto 1996 sebagai slideshow kecil (kontrol panah kanan) | Foto placeholder statis dengan panah (perilaku slideshow BELUM TERAMATI) | Uji slideshow foto 1996 di situs asli | Low |
| 8 | Studi kasus | FAQ, Form | Jawaban FAQ selain biaya; form kontak halaman studi kasus | Hanya jawaban biaya dan struktur form (jawaban lain tidak tercatat di laporan) | Cek jawaban FAQ di situs asli | Medium |
| 9 | Studi kasus | Footer | Footer halaman studi kasus | Footer homepage dipakai ulang (footer studi kasus BELUM TERAMATI terpisah) | Cek footer halaman studi kasus di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk headline hero "Creating memorable brand experiences for ambitious teams.", pernyataan "We shape brands that connect and perform. From first spark to full rollout, we partner with teams ready to raise the bar — in Baltimore, San Francisco and beyond.", heading "Selected Work", pernyataan "We partner with you at every stage — from the first spark of an idea to a launch that lands — shaping brands and digital experiences that are clear, considered and built to perform.", "Our art is alive — shaped by real moments.", "We're not just makers — we're makers with a mission.", "A team of 13 — designers, strategists, producers, engineers and one very opinionated corgi — shaping brands that make people care.", dan "Let's build something that matters."
- Header: "Forma Studio Co", nav "WORK", "CREATIVE LAB", "ARTIFACTS ↗" dengan label "NEW", tombol "LET'S TALK"; klik "WORK" menggulir ke anchor dan tautan berubah hijau terang.
- Empat kartu kasus (Think Company, adeo, Siftly, Matter Health) dengan layanan dan tombol "VIEW CASE STUDY" persis.
- Enam layanan "What We Do" (01 Brand Strategy, 02 Brand Identity, 03 Website Design, 04 Web Development, 05 Motion Design, 06 Design Support) persis; gambar hover berubah mengikuti baris.
- Lima item Creative Lab dengan judul dan tanggal persis.
- Blok definisi "Forma Studio Co (dee-oh) noun — The art of making things that matter." dan quote Heather L. Smith persis.
- Form kontak dengan field "Name*", "Email*", "How did you find us?*", "Tell us about your project*" dan teks "No sales pressure, no nonsense — just a conversation about what you need and how we can help." persis.
- Footer: watermark "Forma Studio Co", badge "BASED IN BALTIMORE •", caption "We're in our 30th year — here's a photo from 1996.", dan "© 2025 Forma Studio Co. All rights reserved." persis.
- Studi kasus Think Company: headline "Think Company", subline "Building a brand for we, not it.", daftar "WHAT WE DID" (10 item), body text, dan harga "engagements typically start around $30,000" persis.
- Animasi §8A: fade in hero, fade/slide in section saat scroll, badge melingkar berputar di footer — diterapkan; drag "DRAG ME" dan intro huruf demi huruf — tidak ditebak.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Perilaku drag huruf 3D "Forma Studio Co" ("DRAG ME").
- Intro huruf demi huruf (span D E E O S T U D I O) sebagai loader yang berbeda.
- Peran pasti strip showreel dan label section-nya; perilaku play/pause showreel.
- Fungsi dan perilaku pill "Ask us anything…" (overlay/widget).
- Tombol "Play audio" di blok definisi; slideshow foto 1996.
- Isi studi kasus adeo, Siftly, Matter Health; tujuan "SEE MORE WORK", "MEET THE TEAM", "Our process", "Our approach", "SEE ALL VIDEOS", "LET'S TALK".
- Jawaban FAQ studi kasus selain jawaban biaya.
- Footer halaman studi kasus (terpisah).
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
