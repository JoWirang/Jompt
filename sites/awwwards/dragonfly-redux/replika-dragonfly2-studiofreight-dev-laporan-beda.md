# Laporan Beda — Arjun Mehta (replika vs situs asli)

- **URL:** https://arjunmehta.example
- **JENIS SITUS:** Situs dana investasi kripto (Arjun Mehta Capital) — halaman panjang satu halaman
- **Tanggal observasi:** 27 Nov 2026, Env 1 08:28–09:17 +03
- **Sumber:** laporan inspeksi DPS batch 07 (laporan-inspeksi-batch-07-dps.md) — bagian No. 231 — + replika-dragonfly2-studiofreight-dev-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman artikel sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Huruf serif putih besar "D F L Y" di sudut viewport; visual hero selain itu tidak teramati | Huruf sudut "D" kiri atas, "F" kanan atas, "L" kiri bawah, "Y" kanan bawah, plus dua tanda plus kecil dekat sudut atas, di atas latar hitam | Perumusan posisi "Y" di laporan ambigu ("top right/bottom left"); di build "Y" ditempatkan di kanan bawah sebagai sudut keempat yang tersisa dari wordmark empat huruf | Low |
| 2 | Homepage | Gambar | Gambar foto nyata (gambar kecil di kanan "SINCE DAY 1", gambar artikel di Arjun Mehta) | Kartu placeholder berlabel deskriptif ("[gambar kecil — tidak teramati]", "[foto artikel — render halftone]") | Ganti placeholder dengan gambar asli bila tersedia | Medium |
| 3 | Homepage | Gambar artikel | Foto dirender sebagai versi halftone berpiksel-piksel (titik-titik) | Placeholder berlabel dengan pola titik-titik CSS statis, tanpa gerakan | Tidak perlu diperbaiki — gaya halftone adalah render statis, bukan animasi | Low |
| 4 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, putih, abu-abu, oranye-merah — bukan kode hex terukur); font memakai keluarga generik serif / sans-serif / monospace | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 5 | Homepage, Artikel | Semua | Homepage + artikel sebagai halaman terpisah (URL berbeda: arjunmehta.example dan arjunmehta.example) | Satu file index.html; artikel sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 6 | Homepage | Heading section | Heading tiba sangat blur lalu menajam saat masuk viewport | Heading memakai transisi blur → tajam saat masuk viewport (IntersectionObserver); durasi placeholder karena durasi persis tidak tercatat | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 7 | Homepage | Baris Spotlight | Hover: baris terisi oranye-merah, teks putih tetap putih, tanda plus muncul di tepi kanan | Hover CSS yang sama (isian oranye-merah + tanda plus); durasi transisi placeholder karena durasi persis tidak tercatat | Ukur durasi persis bila memungkinkan | Low |
| 8 | Semua | Semua | Durasi / easing animasi persis (blur→tajam, hover Spotlight) | Nilai transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk "D F L Y", "MENU", "ABOUT 02", "Arjun Mehta 03", "TEAM 04", "PORTFOLIO 05", "CAREERS 06", "CONTACT 07", "TERMS", "DISCLOSURES", "01 SEC-01 ABOUT", "Eight years in crypto, Arjun Mehta brings access and influence to crypto teams with global aspirations" (tanpa titik akhir), "SINCE DAY 1", "ETHOS", "We are a team of deeply technical crypto-natives. We invest across stages, from seed to Series B and beyond, with a global mandate and the flexibility to invest across tokens, equity, and everything in between.", "02 SEC-02 Arjun Mehta", "In Defense of Exponentials", "OPINION", "Stablecoins and the Collapse of the Legacy Payment Model", "13 ALL CONTENT", "ALL", "COMMENT-LETTER", "LEGAL", "RECRUITING", "RESEARCH", 8 judul tulisan lanjutan beserta kutipan terpotongnya, "LOAD MORE", "03 SEC-03 TEAM" dengan angka "40" dan 41 anggota tim beserta "SHOW BIO", "04 SEC—04 PORTFOLIO" (dash panjang), "TENET", "09 SPOTLIGHT" beserta 9 barisnya, "122 INDEX" beserta 122 nama dan filter, "05 SEC-05 CAREERS" beserta 3 itemnya, footer "SECTIONS" / "CONNECT" / "LEGAL" / "Ⓒ Arjun Mehta CAPITAL 2026" / "INFO", serta seluruh teks halaman artikel ("2025-11-27", "OPINIONS", "In Defense of Exponentials", "12 MIN READ", "HASEEB QURESHI", "SHARE", kalimat pembuka, "The Cure is Worse than the Disease", "Feeling the Exponential", kalimat penutup terpotong, "Ⓒ Arjun Mehta DIGITAL MANAGEMENT LLC 2025").
- Animasi §8A: heading blur lalu menajam saat masuk viewport; hover baris Spotlight terisi oranye-merah + tanda plus — diterapkan.
- Kontradiksi dipertahankan apa adanya: angka tim "40" vs 41 anggota terdaftar; "SEC—04" dash panjang vs hyphen di label lain; footer homepage "Ⓒ Arjun Mehta CAPITAL 2026" vs halaman artikel © 2025 dan artikel bertanggal 2025-11-27.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Panel debug ("GUI OPEN", "DOWNLOAD", "FONT SIZE 72", "EDIT CHARS", "INVERT", "PIXELATION 6"): hanya di teks halaman, tidak terlihat sebagai panel di screenshot — dicatat di §12 saja, tidak masuk build.
- Sisa kutipan yang terpotong di listing (8 judul tulisan lanjutan, paragraf intro Portfolio, paragraf "TENET", kalimat penutup artikel, footer artikel).
- Isi paragraf artikel selain kalimat pembuka, dua heading section, dan kalimat penutup terpotong.
- Tujuan tautan "TERMS" dan "DISCLOSURES" (tautan tidak berfungsi di build, ditandai data-dead).
- Isi filter Arjun Mehta dan Index saat dipilih.
- Efek klik "LOAD MORE" dan tombol "SHOW BIO" (tombol tidak berfungsi di build, ditandai data-dead).
- Efek tombol "Aa" dan tombol mode gelap di halaman artikel (tombol tidak berfungsi di build, ditandai data-dead).
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
