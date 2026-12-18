# Laporan Beda — Arjun Mehta Systems (replika vs situs asli)

- **URL:** https://arjunmehtasystems.example
- **JENIS SITUS:** Situs portofolio fotografi / eksperimen WebGL satu scene (Arjun Mehta Systems)
- **Tanggal observasi:** 30 Nov 2026 (live browser, load 2× + scroll penuh + hover 2× + halaman kedua + reload final; viewport desktop 1919×998)
- **Status observasi:** Teramati (homepage + halaman kedua Snapfeed eksternal)
- **Sumber:** laporan inspeksi DPS batch 186 OnePageLove (laporan-inspeksi-batch-186-dps.md) — bagian No. 1126 — + replika-rain-drops-justabayet-com-spesifikasi.md + terminal-inspeksi-batch-186.md (bagian 1126)
- **Build yang dibandingkan:** index.html (satu file; satu scene fullscreen)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Scene | Loading screen hitam tiap reload (garis pucat tipis horizontal + teks kecil samar tak terbaca) | Tidak dibangun | Tidak perlu diperbaiki — loader bukan desain halaman; teks tak terbaca | Low |
| 2 | Homepage | Teks sudut | Judul slide 2/7–7/7 ("2/7 OFFERINGS", "3/7 TORI", "4/7 OSAKA", "5/7 STREET", "6/7 RESTAURANT", "7/7 REFRESH RATE") + "MORE..." ada di page data | Tidak dibangun (page data only — tidak pernah terlihat di screenshot) | Observasi ulang bila slide terlihat; sampai saat itu biarkan tidak dibangun | Low |
| 3 | Halaman kedua | Snapfeed | Profil Snapfeed eksternal "Arjun Mehta Systems (@arjunmehtasystems.hqn)" dengan "288 followers", "1,213 following", highlight "Random", "Festival", "31days", "ModelForFri...", "Japan" | Tidak dibangun (halaman eksternal, dokumentasi saja) | Tidak perlu diperbaiki — halaman eksternal | Low |
| 4 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (merah gelap, nyaris hitam, putih, oranye-merah hangat — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 5 | Homepage | Droplet | Droplet WebGL/Three.js simplex-noise (sphere + material transmisi + shader distorsi kustom) | Pendekatan visual CSS (bentuk morph + highlight) | Ganti dengan render WebGL bila tersedia | Medium |
| 6 | Homepage | Mouse-follow | Droplet tampak drift sedikit antar tampilan | Tidak ada mouse-follow di build | Tidak perlu diperbaiki — drift = noise otonom + squash kecepatan scroll; tidak ada mekanisme mouse-follow di kode | Low |
| 7 | Homepage | Hover nama | Hover "Arjun Mehta Systems": transisi text-shadow 300 ms ada di kode, efek glow tidak terlihat di screenshot | Tanpa efek hover | Tidak perlu diperbaiki — efek tidak terverifikasi visual | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap: "1/7 FISH BALLS", "Arjun Mehta Systems", "PHOTOGRAPHER/DIGITALARTIST".
- Satu scene fullscreen tanpa scroll; droplet besar di tengah; garis hujan pucat tipis dan cincin ripple samar di setengah bawah.
- Animasi §8A: 2/6 Terverifikasi — r1 fade-in teks sudut 400 ms, delay 1 detik, stagger 10 ms/kata; r2 hujan jatuh 300 ms + ripple 600 ms (siklus 0,9 detik), intro GSAP speed 3 detik / opacity 2 detik / ripple-opacity 3 detik, droplet noise shader otonom (tanpa durasi tetap). Keduanya diterapkan di build.
- Klik "Arjun Mehta Systems" = navigasi (buka tab Snapfeed) — status §8A r5 BELUM (demote parent), bukan animasi.
- Tidak ada banner cookie di situs; tidak ada yang dibangun terkait cookie.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Judul slide 2/7–7/7 + "MORE..." (page data only, tidak pernah terlihat).
- Teks loading screen (tidak terbaca di screenshot).
- Durasi / easing baris §8A yang BELUM (tidak tercatat).
- Tablet dan mobile: not verified.
