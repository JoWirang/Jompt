# Laporan Beda — Atelier Nord Plus (replika vs situs asli)

- **URL:** https://ateliernordplus.example
- **JENIS SITUS:** Situs portofolio personal satu layar
- **Tanggal observasi:** 28 Nov 2026, ~03:45–03:56 Makkah, browser cloud Env 1, desktop 1919×998
- **Sumber:** laporan inspeksi DPS batch 67 (laporan-inspeksi-batch-67-dps.md) — bagian No. 533 — + replika-yevtam-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage satu layar + panel About sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua gambar | Foto portrait bundar hitam-putih di tengah; ikon dock berupa logo/gambar kecil | Foto portrait berupa placeholder berlabel [Foto portrait bundar]; ikon dock berupa glyph/simbol deskriptif (🌍 ✒ Y ◆ B BBDO in ✈ ✉) | Ganti placeholder dengan foto dan logo asli bila tersedia | Medium |
| 2 | Semua | Semua | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (whitesmoke, pink, lavender, lightblue, lightgreen, lightyellow — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Pil skill | Pil tersebar dengan animasi GSAP (rise 0,72 detik + float 1,42 detik + fade-out 0,28 detik, hold 1,88 detik, stagger 0,052 detik/pill) | Pil tersebar dengan transisi CSS yang mendekati durasi terukur (0,72 detik masuk, float 1,42 detik, fade-out 0,28 detik, stagger 0,052 detik/pill); posisi sebar memakai offset tetap, bukan posisi acak GSAP | Tidak perlu diperbaiki — posisi sebar persis GSAP tidak tercatat | Low |
| 4 | About | Typewriter | Teks diketik progresif per baris: max(0,62 detik, karakter × 0,028 detik), steps(karakter); total >13 detik | Teks diketik JS nyata per karakter 28ms per karakter dengan jeda antar-paragraf 280ms; total melebihi 13 detik; "Let's connect" dan tautan Telegram/LinkedIn/Email tampil statis setelah paragraf selesai (bukan bagian dari pengetikan) | Tidak perlu diperbaiki — total waktu dan efek progresif sama seperti yang teramati | Low |
| 5 | Homepage | Dock | 9 ikon tautan tanpa label teks | 9 glyph/simbol deskriptif tanpa label teks; semua tautan inert karena tujuannya tidak tercatat | Tidak perlu diperbaiki — tujuan tautan tidak tercatat | Low |
| 6 | Homepage | Theme toggle / play | Ikon matahari (theme toggle) dan ▶ (play/soundtrack) | Kedua tombol ditampilkan dan inert — fungsinya tidak diuji saat observasi | Tidak perlu diperbaiki — fungsi sebenarnya tidak tercatat | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Pil atas: ikon matahari, ▶, "about"; nama "Atelier Nord Plus"; baris peran "Full-stack" [ikon layers] "marketing & creative director".
- Pil skill: "Brand Strategy" (pink), "Creative Direction" (lavender), "Go-to-Market" (biru muda), "Growth" (hijau pucat), "Product Strategy" (kuning pucat), "E-com", "Performance" — "E-com" dan "Performance" terpotong/tertutup nama seperti yang teramati.
- Panel About: "Hi there 👋 ʕ•ᴥ•ʔ" + 6 paragraf lengkap + "Let's connect" | "Telegram" "LinkedIn" "Email" + tautan bergaris bawah BBDO, DDB, Yandex, Alrosa, staya, IADAS.
- Halaman tidak di-scroll; tidak ada harga; tidak ada modal cookie.
- Animasi §8A: pil skill scatter/fade diterapkan dengan durasi terukur; typewriter diterapkan dengan JS mengetik nyata; hover kontrol skill / ikon dock ditandai BELUM TERAMATI dan tidak dibuat sebagai animasi.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Efek hover kontrol skill / ikon dock (tidak ada perubahan yang terlihat di screenshot).
- Label teks 9 ikon dock (ikon hanya berupa ikon di screenshot).
- Tujuan tautan 9 ikon dock.
- Fungsi sebenarnya theme toggle (matahari) dan play/soundtrack (▶).
- Tablet dan mobile: not verified.
- Lebar maksimum, padding sisi, dan radius sudut (tidak diukur).
