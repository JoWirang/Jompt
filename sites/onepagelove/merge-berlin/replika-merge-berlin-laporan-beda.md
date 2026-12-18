# Laporan Beda — Clearway 44 (replika vs situs asli)

- **URL:** https://clearway44.example
- **JENIS SITUS:** Situs konferensi (Clearway 44 — konferensi open source di Clearway 44: speakers, agenda, open source fair, sponsor, partner)
- **Tanggal observasi:** 30 Nov 2026 (live browser, load 2× + scroll penuh + hover 2× + halaman kedua + reload final)
- **Status observasi:** Teramati sebagian (hero TIDAK PERNAH ter-render; section di bawah hero teramati + halaman kedua Notion eksternal, halaman putih spinner)
- **Sumber:** laporan inspeksi DPS batch 187 OnePageLove (laporan-inspeksi-batch-187-dps.md) — bagian No. 1133 — + replika-merge-berlin-spesifikasi.md + terminal-inspeksi-batch-187.md (bagian 1133)
- **Build yang dibandingkan:** index.html (satu file; homepage saja — halaman Notion TIDAK dibangun)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Hero tidak pernah ter-render (bidang biru gelap polos di semua load) | Hero dibangun sebagai bidang biru gelap polos tanpa teks | Tidak perlu diperbaiki — sesuai keadaan teramati; isi hero tidak dikarang | Low |
| 2 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (biru gelap, krem kuning pucat, ungu, kuning terang — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Speakers | Kartu speaker berupa foto potret asli | Kartu speaker berupa placeholder foto (bidang warna dengan label nama) — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 4 | Homepage | Speakers, Data DX | Foto unicorn tiup putih di panel Data DX | Placeholder foto unicorn tiup — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Low |
| 5 | Homepage | Agenda, Data DX | Strip berulang "AGENDA" dan "DATA DX STAGE" (gerak tidak tertangkap 2 state) | Strip berulang ditampilkan statis | Tidak perlu diperbaiki — gerak tidak terverifikasi | Low |
| 6 | Homepage | Speakers | Tombol video interview ("Watch full video" / tombol play) | Tombol play ditampilkan statis; video tidak diputar | Tidak perlu diperbaiki — video tidak diputar saat observasi | Low |
| 7 | Homepage | Footer | Tautan "Code of conduct", "Become a volunteer", "Terms", "Privacy", "Email us", tombol "Subscribe" menuju tujuan / aksi tertentu | Tautan dan tombol form tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik / tidak diisi) | Cek tujuan tautan di situs asli | Low |
| 8 | Halaman Notion | Code of Conduct | Halaman Notion eksternal tampil sebagai halaman putih dengan tanda loading kecil berputar, tanpa teks | Halaman Notion TIDAK dibangun sama sekali | Tidak perlu diperbaiki — halaman eksternal + spinner tanpa teks, dokumentasi saja | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap di section yang ter-render: speakers ("SPEAKERS", "FROM →", logo perusahaan, 15 kartu speaker, "TOM PRESTON WERNER", "INTERVIEW SHORTS PLAY", "DAVID CRAMER", "JANA IRIS"), Open Source Fair beserta 24 pil proyek, agenda "DAY #1" / "DAY #2" beserta entri waktunya, Data DX Stage beserta entri waktunya, "AFTER" / "SWIMMING POOL" / "GAME ROOM" / "DOOM DEATH MATCH" / "PARTY", sponsor dan partner, footer beserta "hello@clearway44.example".
- Hero berupa bidang biru gelap polos; page fade berlaku untuk seluruh page-wrapper (0,6 detik, nilai terminal) — bukan hero saja.
- Tidak ada banner cookie di situs; tidak ada yang dibangun terkait cookie.
- Animasi §8A: 0/7 Terverifikasi; 7 baris BELUM dengan durasi "tidak tercatat"; tidak ada stand-in durasi; durasi file video interview hanya tercatat di inspeksi terminal dan TIDAK masuk §8A.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Isi hero (logo, headline, tanggal, tombol) — hero tidak pernah ter-render di screenshot mana pun.
- Tujuan tautan "Become a volunteer", "Terms", "Privacy", "Email us", "Subscribe", dan kartu speaker.
- Isi video interview (tidak diputar).
- Durasi / easing semua baris §8A (tidak tercatat).
- Tablet dan mobile: not verified.
