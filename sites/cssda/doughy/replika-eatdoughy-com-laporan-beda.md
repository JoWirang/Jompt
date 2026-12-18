# Laporan Beda — Haven Supply Press (replika vs situs asli)

- **URL:** https://havensupplypress.example
- **JENIS SITUS:** Toko online / e-commerce (cookie dough)
- **Tanggal observasi:** 30 Nov 2026 (live browser, load 2× + scroll penuh + hover 2× + halaman kedua + reload final)
- **Status observasi:** PARTIAL — modal "Sign Up For 10% Off" muncul di SETIAP load dan mengunci scroll; hanya header + hero + strip benefits yang teramati; tidak ada yang terlihat di bawah hero; halaman kedua tidak terbuka
- **Sumber:** laporan inspeksi DPS batch 193 CSSDA (laporan-inspeksi-batch-193-dps.md) — bagian No. 1165 — + replika-eatdoughy-com-spesifikasi.md + terminal-inspeksi-batch-193.md (bagian 1165)
- **Build yang dibandingkan:** index.html (satu file; hero + strip benefits saja — modal TIDAK dibangun, section di bawah hero tidak teramati)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Foto flat-lay full-bleed asli berisi pack, tub, dan cookie panggang | Kotak placeholder berlabel [GAMBAR] dengan label pack verbatim ("BIRTHDAY CAKE", "SUGAR COOKIE", "CHOCOLATE CHIP", "S'MORES"); bukan foto asli | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 2 | Homepage | Strip benefits | Marquee kuning bergerak ke kiri (teramati bergerak antar screenshot dalam satu load) | Strip dibangun STATIS (state settled) — durasi "tidak tercatat": tidak ada nilai terminal karena situs diblokir terminal (403 Cloudflare), dan durasi tidak boleh dikarang | Ukur durasi marquee dari stylesheet situs bila tersedia; sampai saat itu biarkan statis | Medium |
| 3 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (krem pucat, cokelat gelap, kuning mustard — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 4 | Homepage | Modal signup | Modal "Sign Up For 10% Off" muncul di setiap load, menutupi halaman dan mengunci scroll | Modal TIDAK dibangun — teksnya hanya didokumentasi di §7.4 dan §12 spesifikasi | Tidak perlu diperbaiki — sesuai aturan: modal tidak dibangun, teksnya §12 saja | Low |
| 5 | Homepage | Di bawah hero | Section-section di bawah hero ada di situs asli (isinya tidak teramati karena modal mengunci scroll) | Section di bawah hero TIDAK dibangun — tidak ada yang teramati | Observasi ulang dengan modal ditutup bila ada | High |
| 6 | Homepage | Header | Tautan "OUR STORY", "FIND US", "SHOP NOW" menuju tujuan tertentu | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap: announcement bar "Free Shipping On All Orders Over $99 🍪", header "Haven Supply Press" + "OUR STORY" + "FIND US" + "SHOP NOW", hero "Holy Sh*t Delicious" + "Seriously craveable cookie dough. Surprisingly clean ingredients." + "SHOP NOW", label pack "BIRTHDAY CAKE" / "SUGAR COOKIE" / "CHOCOLATE CHIP" / "S'MORES", strip benefits "Crafted with Cashews ✦ Low Glycemic ✦ Gluten Free ✦ Dairy Free ✦ Clean Ingredients ✦ No Artificial Anything!".
- Animasi §8A: 1/4 Terverifikasi (r1: benefits marquee bergerak kiri, durasi "tidak tercatat"); 3 baris BELUM dengan durasi "tidak tercatat".
- Tidak ada banner cookie di situs; tidak ada yang dibangun terkait cookie.
- Modal signup TIDAK dibangun, sesuai aturan.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Semua isi di bawah hero (tidak ada yang terlihat di screenshot mana pun).
- Tujuan tautan "OUR STORY", "FIND US", "SHOP NOW".
- Durasi / easing baris §8A r1, r2, r3, r4 (tidak tercatat).
- Tablet dan mobile: not verified.
