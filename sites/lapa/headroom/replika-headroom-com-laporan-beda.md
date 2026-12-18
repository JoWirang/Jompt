# Laporan Beda — SignalOps Plus (replika vs situs asli)

- **URL:** https://signalopsplus.example
- **JENIS SITUS:** Perangkat lunak / AI untuk menjalankan bisnis (software bisnis)
- **Tanggal observasi:** 29 Nov 2026 ~12:59 Makkah
- **Sumber:** laporan inspeksi batch-127-dps-lapa (laporan-inspeksi-batch-127-dps.md) + replika-headroom-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view overlay Menu + view How it works; hero 3D statis + zoom masuk stand-in 1,2 detik)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (biru terang, putih, abu-abu pucat, hitam — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Scene 3D asli (panel melengkung di sekeliling figur pelari, zoom masuk saat load, fly-through saat scroll) | Scene melengkung dibangun statis dari panel CSS + figur pelari garis-garis; zoom masuk saat load memakai stand-in 1,2 detik (§11); flattening saat scroll TIDAK dianimasikan | Ganti scene statis dengan render 3D asli bila tersedia; ukur durasi zoom asli bila diperlukan | Medium |
| 3 | Homepage | Hero | Fly-through kamera scroll-driven: scene melengkung merata menjadi kartu frontal (r2 BELUM — demote parent) | Section di bawah hero dibangun sebagai kartu flat, tanpa animasi flattening | Amati ulang bila diperlukan; jangan bangun dari tebakan | Low |
| 4 | Homepage | WHAT IT DOES | Kartu "03 Act on it." | Kartu TIDAK tertangkap — tidak dibangun | Observasi ulang hingga kartu "03 Act on it." tertangkap | Medium |
| 5 | Homepage | Workaround harian | "The daily workaround, gone." — dua baris pertama tidak tertangkap | Dua baris pertama TIDAK dibangun; hanya dua baris yang terlihat yang dibangun | Observasi ulang hingga dua baris pertama tertangkap | Medium |
| 6 | Homepage | Fit | Kata berputar di samping "Being built" ("weeks" samar) | "Being built" dibangun dengan kata "weeks" samar di sampingnya, tanpa rotasi (r4 BELUM) | Amati ulang rotasi kata bila diperlukan | Low |
| 7 | Homepage | WHAT IT DOES | Kartu skeleton kosong terisi teks saat section masuk viewport (r5 BELUM) | Kartu dibangun terisi sejak awal, tanpa animasi pengisian | Amati ulang bila diperlukan | Low |
| 8 | Homepage | HOW IT WORKS | Tile hari terisi warna progresif mengikuti posisi scroll (r6 BELUM) | Tile dibangun statis | Amati ulang bila diperlukan | Low |
| 9 | Homepage | Built for yours | Konten kartu biru berganti baris/tile seiring scroll (r3 BELUM) | Kartu dibangun dengan konten statis (semua baris/tile terlihat) | Amati ulang bila diperlukan | Low |
| 10 | Semua | Semua | Homepage + halaman How it works sebagai halaman terpisah; overlay Menu sebagai panel | Satu file index.html; How it works dan overlay Menu sebagai view yang diganti via JS | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 11 | Homepage | Hero / WHAT IT DOES | "Marsh steel shelvi… $2,900", "Corrigan light fixt… $4,100", "Approved by Jen · 8:2…", "Use as Exhi…", "01 Capture all the contex.." terpotong | Fragmen dibangun apa adanya, tidak dilengkapi | Tidak ada — truncation didokumentasi di §11, bukan dilengkapi | — |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap, termasuk hero "You built your business by hand." / "Now let's run it with SignalOps Plus.", seluruh teks panel hero, problem, fit, standardisation, "WHAT IT DOES" kartu 01–02, dua baris workaround yang terlihat, "HOW IT WORKS", trust, closing "Next, it's yours.", dan footer lengkap (definisi "SignalOps Plus (n.) …", "SOC 2 Type II", "CASA Tier 2", industri, company, legal, follow, "© 2026 Signalworks Labs, Inc.").
- Overlay Menu sebagai view: FEATURES, INDUSTRIES, panel email ("Maya Lindqvist: Revised cap table", "Halden · Seed", "Option pool 10% pre-money", "See it work →").
- How it works sebagai view: tile hari 1–13 + tile centang putih, "THE FIRST TWO WEEKS", "Our part, and yours.".
- Strip cookie kecil (load pertama saja) TIDAK dibangun — teksnya hanya di §12 spesifikasi, bukan grup cookie.
- Animasi §8A r1 (zoom masuk hero) dibangun dengan stand-in 1,2 detik yang didisclose (§11 spec, prompt, dan laporan ini); r2–r9 tidak dibangun — semuanya BELUM, durasi "tidak tercatat", sesuai keputusan parent.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Isi kartu "03 Act on it." dan dua baris pertama workaround harian (tidak tertangkap).
- Kata berputar di samping "Being built" (hanya "weeks" samar).
- Perilaku klik tautan Private assistant, Manifesto, Blog, Log in, dan tombol "Book your first call".
- Durasi / easing baris §8A r1–r9 (tidak tercatat; stand-in zoom 1,2 detik bukan nilai terukur).
- Tablet dan mobile: not verified.
- Strip cookie (load pertama saja): "We use cookies to improve your experience" + "Accept" — dicatat di §12 spesifikasi, bukan dibangun.
