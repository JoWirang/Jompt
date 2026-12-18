# Laporan Beda — RelayFlow Group (replika vs situs asli)

- **URL:** https://relayflowgroup.example
- **JENIS SITUS:** Landing page produk SaaS (manajemen proyek AI untuk agensi)
- **Tanggal observasi:** 30 Nov 2026 (live browser, load 2× + scroll penuh + hover 2× + halaman kedua + reload final)
- **Status observasi:** Teramati (homepage + halaman kedua blog)
- **Sumber:** laporan inspeksi DPS batch 191 CSSDA (laporan-inspeksi-batch-191-dps.md) — bagian No. 1154 — + spesifikasi replika + terminal-inspeksi-batch-191.md (bagian 1154)
- **Build yang dibandingkan:** index.html (satu file; homepage + view kedua blog)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Navigasi pill | Bar tetap di atas saat scroll menurut observasi browser | Nav dibangun dengan position absolute sesuai terminal (tanpa mekanisme pinning di CSS/JS yang diunduh); §8A r4 tetap BELUM | Observasi ulang perilaku nav saat scroll; bila sticky terkonfirmasi dari sumber lain, sesuaikan | Medium |
| 2 | Homepage | FAQ | Lima pertanyaan dengan jawaban masing-masing | Pertanyaan dibangun sebagai elemen details/summary tanpa isi jawaban (jawaban tidak tertangkap di laporan) | Observasi ulang jawaban FAQ bila ada | Medium |
| 3 | Homepage | Navigasi, footer | Tautan "Product", "Integrations", "Contact", "Open dashboard", "How it works", "Dashboard", "Privacy policy", "Terms & conditions" menuju tujuan tertentu | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |
| 4 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (krem, hijau, hijau gelap — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 5 | Homepage | Logo | Mata logo mengikuti pointer (detail terminal: `#nav-eyes`, transisi 120 ms) | Logo dibangun sebagai teks "RelayFlow Group" saja, tanpa mata yang mengikuti pointer | Tambahkan detail mata logo bila terkonfirmasi dari observasi visual | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap: navigasi pill, hero "Project management without the babysitting", section "76% of your week is admin, and it's not even your job.", scope creep, pesan klien, klien menghilang, status panic, "How it works" (1. Connect / 2. Set the rules / 3. Run it), CTA "Want to see it on your projects?", heading "Frequently asked questions" yang muncul 2×, kelima pertanyaan FAQ, footer "RelayFlow Group watches, you build 🌿", serta keenam postingan blog dengan tanggal, judul, kutipan, dan "Read post →".
- Heading "Frequently asked questions" dibangun 2× apa adanya, sesuai situs asli.
- Angka "76%" dibangun sebagai teks statis (tanpa count-up).
- Animasi §8A: 0/5 Terverifikasi; semua baris BELUM dengan durasi "tidak tercatat".
- Tidak ada banner cookie di situs; tidak ada yang dibangun terkait cookie. Tidak ada loader/preloader yang dibangun.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Tujuan tautan "Product", "Integrations", "Contact", "Open dashboard", dan tautan-tautan footer.
- Jawaban FAQ ("Is my data safe?" dkk.).
- Durasi / easing semua baris §8A (r1–r5) — tidak tercatat.
- Lebar maksimum, padding sisi, dan radius sudut.
- Tablet dan mobile: not verified.
