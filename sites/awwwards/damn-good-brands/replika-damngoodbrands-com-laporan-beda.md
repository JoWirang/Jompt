# Laporan Beda — Oakhaven Studio (gabungan No. 730)

Perbandingan antara situs asli (laporan inspeksi batch 106) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Entrance hero (§8A r1) | Layar hitam → persegi putih besar di tengah hitam → hero terungkap; 3 state tertangkap | Persegi putih overlay yang fade-out + konten utama fade-in 0,5 detik ease, elemen hero 0,5 detik ease-in-out, stagger ikon media 0,1/0,2/0,3 detik (FILL terminal) | Tidak — §8A r1 Terverifikasi; fill MENGGANTIKAN stand-in 0,6 detik |
| 2 | Homepage | Objek 3D (§8A r2) | Objek berbeda tiap load — set 1 (bendera kotak-kotak, ban "Oakhaven Studio GOOD", mobil sport berkilau, helm astronot hitam bertengkorak) vs set 2 (sarung tangan kulit cokelat peace sign, kuda catur hitam, batu marmer putih, mesin jet) | 2 set placeholder berlabel yang berganti tiap 6 detik (siklus penuh 12 detik, STAND-IN §11) | Tidak — §8A r2 Terverifikasi, durasi tetap "tidak tercatat"; siklus 12 detik adalah stand-in, bukan fill |
| 3 | Homepage | Jam live (§8A r3) | Menit maju "1:02 AM" → "1:03 AM"; cuaca identik di kedua load | Jam dibangun sebagai jam JS asli (jam:menit AM/PM); baris cuaca statis apa adanya | Tidak — §8A r3 Terverifikasi; jam JS asli, bukan stand-in |
| 4 | Homepage | Statement reveal (§8A r4) | Heading muncul saat scroll dengan anotasi merah coretan tangan; 3 statement tertangkap berurutan | Reveal saat scroll dengan stand-in 0,6 detik (§11) + anotasi merah | Tidak — §8A r4 Terverifikasi, durasi tetap "tidak tercatat"; 0,6 detik adalah stand-in, bukan fill |
| 5 | Homepage | Loader Vantor (§8A r5) | Loader tidak tertangkap; viewer Vantor statis, tanpa rotasi | Tidak ada loader yang dibangun; viewer Vantor dibangun statis dengan label | Tidak — §8A r5 BELUM |
| 6 | Homepage | Hover scribble (§8A r6) | Coretan merah muncul di atas "ABOUT" / "HYPEBOARD" — instant swap, tanpa gerak tertangkap | Coretan merah (line-through merah) saat hover, instant tanpa durasi animasi | Tidak — §8A r6 BELUM |
| 7 | Homepage | Galeri (§8A r7) | Beberapa gambar gagal load di screenshot awal, termuat di screenshot akhir — image loading, bukan gerak | 10 placeholder berlabel | Tidak — §8A r7 BELUM |
| 8 | Homepage | Hero | "Oakhaven Studio GOOD" / "UNAPOLOGETICALLY BOLD" / "VALMONT — NC" / "SHOOT THE SHIT" / "MADEBYTAPE" / "W." / "Site of the Day" / "Oakhaven Studio CLOUDY, 43°" / "VISIBILITY 6 MI" / "WINDS WSW 4 MPH" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Statement 1 | "Oakhaven Studio is an (Ad)venture™ fund built around a simple belief: Hospitality is capital. We are an unruly group of creatives. Looking to shift the pendulum from what is → to what can be. We think different. We move different." / "LOGIQUE RESERVE" / "FOOTBALL CLUB" | Dibangun apa adanya | Tidak |
| 10 | Homepage | Statement 2 | "Oakhaven Studio is unapologetically bold, driven by a rebellious spirit that thrives on being different. We're doers, thinkers, and disruptors, never afraid to take risks and push the limits." / "Oakhaven Studio GOOD IDEAS" | Dibangun apa adanya | Tidak |
| 11 | Homepage | Vantor viewer | "CONCEPT VANTOR WRAP" / "VANTOR" / "LOGIQUE" / "Racing" + mobil balap Vantor merah-putih + 3 tombol bundar | Dibangun apa adanya; mobil diganti label placeholder [GAMBAR — Vantor race car] | Tidak |
| 12 | Homepage | Statement 3 | "Our personality is defined by relentless ambition, always reaching for what others might call impossible. We're not afraid to disrupt the industry because we know that true greatness lives outside the lines." | Dibangun apa adanya | Tidak |
| 13 | Homepage | New business + galeri | "NEW BUSINESS" / "LET'S WORK" / "THE MENTALITY" / "MOONSICK" + grid 10 foto | Dibangun apa adanya; foto diganti label placeholder | Tidak |
| 14 | /about | Halaman kedua (view) | "WHAT WE DO" / "Oakhaven Studio is an (Ad)venture™ fund. We build brands, back ideas, and create experiences around the people, ideas, and opportunities we believe deserve to exist." / foto sayap jet hitam-putih / "UNAPOLOGETICALLY BOLD / VALMONT — NC" | Dibangun sebagai view di file yang sama (atas saja); foto diganti label placeholder [GAMBAR — jet wing above clouds] | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Objek 3D asli (WebGL) — objek asli dirender client-side — dibangun sebagai 2 set placeholder berlabel dengan siklus stand-in 12 detik (§11); durasi §8A r2 tetap "tidak tercatat".
- Section bawah halaman About (di bawah fold) — TIDAK tertangkap di screenshot — TIDAK dibangun (§11).
- Loader model Vantor — TIDAK tertangkap — TIDAK dibangun (§8A r5 BELUM).
- Tidak ada cookie banner, pop-up, atau modal di situs ini.
