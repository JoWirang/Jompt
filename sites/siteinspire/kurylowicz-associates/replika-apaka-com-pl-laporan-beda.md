# Laporan Beda — Monolith Atelier East (Kuryłowicz + Architekci) (replika vs situs asli)

- **URL:** https://monolithateliereast.example (https://monolithateliereast.example)
- **JENIS SITUS:** Situs studio arsitektur — portofolio proyek + berita studio
- **Tanggal observasi:** 28 Nov 2026, ~02:28–02:36 +03 (Asia/Riyadh), Env 1
- **Sumber:** laporan inspeksi DPS batch 57 (laporan-inspeksi-batch-57-dps.md) — bagian Site 4 (No. 484) — + replika-apaka-com-pl-spesifikasi.md + terminal-inspeksi-batch-57.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view Studio / O nas sebagai halaman kedua di file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (krem pucat, hitam, putih, abu-abu — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Foto asli gedung universitas kaca saat senja dengan lantai dasar menyala kuning | Kotak placeholder berlabel "[photo — dusk photograph of a glass university building with a yellow-lit ground floor]" | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 3 | Homepage | Grid proyek | Foto asli tiap proyek | Kotak placeholder berlabel "[project photo]" | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 4 | Homepage | Hero fade-in | Hero fade-in saat load; durasi tidak tercatat (terminal: tidak ada aturan fade khusus hero) | Hero fade-in via CSS dengan durasi placeholder 1s | Ukur durasi asli bila memungkinkan; sampai saat itu biarkan placeholder | Low |
| 5 | Homepage | Loading mark | Layar pucat dengan tanda loading hitam kecil beranimasi di tengah sebelum hero tampil | Tidak dibangun (loading mark adalah indikator loading, BELUM TERAMATI sebagai animasi §8A) | Tidak perlu diperbaiki — indikator loading bukan animasi §8A | Low |
| 6 | Homepage | Grid proyek | Gambar proyek fade-in saat scroll; terminal: opacity 0.8s cubic-bezier(.39,.575,.565,1) | Gambar proyek fade-in saat scroll dengan nilai terukur terminal yang sama | Sudah sama (nilai terukur) | Low |
| 7 | Homepage | Carousel berita | 5 kartu berita, kartu kelima terpotong di tepi kanan ("Światowy Festiwal Archi… 2019") | Hanya 4 kartu berita yang teramati penuh; kartu kelima tidak dibangun (judul tidak teramati penuh) | Observasi kartu kelima sampai penuh bila memungkinkan, lalu bangun | Low |
| 8 | Homepage | Footer | Baris "Strona używa cookies." di footer | Tidak dibangun (copy footer, dicatat di §12; bukan banner) | Tidak perlu diperbaiki — dicatat di §12 sesuai instruksi drafting | Low |
| 9 | Homepage | Header / hero | Ikon kaca pembesar dan tombol "ZOBACZ WIĘCEJ" | Ditampilkan sebagai kontrol inert (tidak diklik saat observasi) | Uji klik di situs asli bila memungkinkan, lalu terapkan perilakunya | Low |
| 10 | O nas | Foto kantor | Foto gedung kantor asli dengan caption "Otwarcie siedziby K&A / 1998" | Kotak placeholder berlabel "[photo — office building]" | Ganti placeholder dengan foto asli bila tersedia | Low |
| 11 | O nas | Isi bawah fold | Paragraf isi dan section tim/penghargaan di bawah fold (tidak terbaca di screenshot) | Tidak dibangun (tidak teramati) | Observasi halaman O nas sampai bawah bila memungkinkan, lalu bangun | Low |
| 12 | Semua | Semua | Durasi / easing animasi persis | Fade-in scroll memakai nilai terukur terminal; hero fade-in memakai durasi placeholder 1s | Ukur durasi hero fade-in bila memungkinkan; sampai saat itu biarkan placeholder | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header: "Kuryłowicz + Architekci", "Projekty", "Studio", "Kontakt", "English" (abu-abu), ikon kaca pembesar.
- Hero: "Tworzymy architekturę kontekstów" / "Uniwersytet Warszawski / Wydział Lingwistyki Stosowanej i Neofilologii" / tombol pil hitam "ZOBACZ WIĘCEJ".
- Grid proyek: 6 proyek dalam urutan tampil dengan klien, nama proyek, dan kategori persis ("Echo Investment / Q22 / Biurowe, Wybrane"; "Miasto Wrocław / Narodowe Forum Muzyki / Konkursowe, Publiczne"; "BUDLEX / Apartamenty Naturia / Mieszkalne"; "Komisja Europejska / Project Loi 130 / Biurowe, Konkursowe, Publiczne, Wybrane"; "Marvipol / Prosta Tower / Biurowe, Wybrane"; "Wolf Immobilien Polen / Wolf Bracka / Handlowe, Wybrane").
- Carousel berita "Nowości": 4 kartu dengan judul dan tanggal persis ("Stegny - III nagroda w konkursie" lipiec 2025; "Polski Herkules 20-lecia Polski w Unii Europejskiej!" marzec 2025; "Honorowa Nagroda SARP 2021" październik 2021; "Mieszkanie Plus w Katowicach z pozwoleniem na budowę" lipiec 2021).
- Footer hitam: kolom PROJEKTY / STUDIO / NOWOŚCI / KONTAKT lengkap + "Copyright 2025 Monolith Atelier East".
- Halaman O nas: sub-navigasi "O nas / Zespół / Nagrody / Nowości / Fundacja / Praca", heading "O nas", caption "Otwarcie siedziby K&A / 1998", teks pembuka "Architektura jest dyscypliną angażującą wiedzę, wyobraźnię, fantazję, światopogląd ludzi, którzy ją tworzą."
- Hover tile proyek dan kartu berita: tidak ada perubahan yang terlihat.
- Animasi §8A: 2 Terverifikasi, 1 BELUM TERAMATI — build mengimplementasikan kedua animasi terverifikasi dan tidak menganimasikan loading mark.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Kartu berita kelima ("Światowy Festiwal Archi… 2019", grudzień 2019) — judul tidak teramati penuh.
- Paragraf isi dan section tim/penghargaan halaman O nas di bawah fold.
- Foto masing-masing proyek (tidak dideskripsikan satu per satu di laporan).
- Perilaku klik ikon kaca pembesar dan tombol "ZOBACZ WIĘCEJ".
- Durasi / easing hero fade-in.
- Tablet dan mobile: not verified.
- Lebar maksimum, padding sisi, dan radius sudut (observasi browser; nilai terukur terminal ada di prompt.md).
