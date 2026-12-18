# Spesifikasi Replika 1:1 — Haven Supply Press (1165)

- **URL:** https://havensupplypress.example
- **JENIS SITUS:** Toko online / e-commerce (cookie dough)
- **Tanggal observasi:** 30 Nov 2026 (live browser, load 2× + scroll penuh + hover 2× + halaman kedua + reload final)
- **Sumber:** laporan inspeksi DPS batch 193 CSSDA (laporan-inspeksi-batch-193-dps.md) — bagian No. 1165 — + terminal-inspeksi-batch-193.md (bagian 1165)
- **Status observasi:** PARTIAL — modal "Sign Up For 10% Off" muncul di SETIAP load dan mengunci scroll; hanya header + hero + strip benefits yang teramati; tidak ada yang terlihat di bawah hero; halaman kedua tidak terbuka
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja di luar section Inspeksi Terminal; tidak ada kode hex atau nama font yang dipublikasikan di luar section itu (described, no hex published).

## 1. IDENTITAS

- Nama situs: Haven Supply Press
- URL: https://havensupplypress.example
- Jenis situs: Toko online / e-commerce (cookie dough)
- Tanggal observasi: 30 Nov 2026
- Judul tab homepage: tidak tercatat di laporan

## 2. PETA SITUS

- Halaman utama: homepage (https://havensupplypress.example)
- Halaman kedua: TIDAK ADA — tidak ada halaman kedua yang bisa dibuka; modal muncul di load pertama, load kedua, dan lagi dalam hitungan detik setelah reload final, setiap kali menutupi halaman dan mengunci scroll, sehingga tidak ada tautan homepage yang bisa dipakai.
- Tautan di header ("OUR STORY", "FIND US", "SHOP NOW"): tujuan BELUM TERAMATI (tidak diklik).
- Jumlah halaman situs secara keseluruhan: tidak tercatat di laporan.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Halaman: latar krem pucat, heading cokelat gelap.
- Strip di bawah hero: kuning mustard dengan teks gelap.
- Tombol hero: pill cokelat gelap.
- Modal: panel krem dengan foto bola-bola cookie dough di kanan dan tombol pill pink pucat.
- Tidak ada warna lain yang tercatat.

## 4. TIPOGRAFI

(described, no font names published)

- Heading hero sangat besar, tebal, cokelat gelap, membulat; logo "Haven Supply Press" gaya script cokelat gelap.
- Body dan sub-teks kecil, polos.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Announcement bar di atas, lalu header dengan logo "Haven Supply Press" dan tautan "OUR STORY" / "FIND US" + tombol pill "SHOP NOW".
- Hero: foto flat-lay full-bleed berisi pack, tub, dan cookie panggang di kanan; headline dan tombol pill cokelat gelap di kiri.
- Strip kuning mustard dengan teks berulang di bawah hero.
- Section di bawah hero: TIDAK TERAMATI (modal mengunci scroll di setiap load).
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur dari observasi visual).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://havensupplypress.example)
1. Announcement bar — "Free Shipping On All Orders Over $99 🍪"
2. Header — "Haven Supply Press" + "OUR STORY" + "FIND US" + "SHOP NOW"
3. Hero — "Holy Sh*t Delicious" + "Seriously craveable cookie dough. Surprisingly clean ingredients." + "SHOP NOW" + foto flat-lay pack/tub/cookie (label pack: "BIRTHDAY CAKE", "SUGAR COOKIE", "CHOCOLATE CHIP", "S'MORES")
4. Strip benefits (marquee) — "Crafted with Cashews ✦ Low Glycemic ✦ Gluten Free ✦ Dairy Free ✦ Clean Ingredients ✦ No Artificial Anything!"
5. Section di bawah hero — TIDAK TERAMATI (modal mengunci scroll di setiap load; tidak dibangun)
6. Modal signup — teks didokumentasi di §7.4 dan §12 saja; TIDAK dibangun

## 7. PER SECTION

### 7.1 Announcement bar + header (homepage)
- "Free Shipping On All Orders Over $99 🍪"
- "SHOP NOW"
- "Haven Supply Press"
- "OUR STORY"
- "FIND US"

### 7.2 Hero (homepage)
- "Holy Sh*t Delicious"
- "Seriously craveable cookie dough. Surprisingly clean ingredients."
- "SHOP NOW"
- Label pack di foto hero: "BIRTHDAY CAKE" / "SUGAR COOKIE" / "CHOCOLATE CHIP" / "S'MORES"

### 7.3 Strip benefits / marquee (homepage)
- "Crafted with Cashews ✦ Low Glycemic ✦ Gluten Free ✦ Dairy Free ✦ Clean Ingredients ✦ No Artificial Anything!" (teks berulang, terpotong di kedua tepi)

### 7.4 Modal signup (teks saja — TIDAK dibangun)
- "Haven Supply Press"
- "Sign Up For"
- "10% Off"
- "Save on your first order and get email only offers when you join."
- "Email"
- "Continue"
- Field email modal TIDAK diisi dan modal TIDAK ditutup atau di-dismiss saat observasi.

## 8. KOMPONEN & INTERAKSI

- Strip benefits: marquee otomatis bergerak ke kiri (lihat §8A r1).
- Modal signup: muncul dalam waktu singkat setelah setiap load, menutupi halaman yang meredup dan mengunci scroll.
- Hover ("SHOP NOW" pill di header): satu hover diterapkan; hover kedua ditolak karena tertutup modal; tidak ada perubahan terlihat.
- Scroll: scroll tidak menggerakkan halaman selama modal terbuka; tidak ada yang teramati di bawah hero.
- Tidak ada form yang diisi, tidak ada login yang dicoba.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Benefits marquee — strip kuning: "Crafted with Cashews ✦ Low Glycemic ✦ Gluten Free ✦ Dairy Free ✦ Clean Ingredients ✦ No Artificial Anything!" — teks bergerak ke kiri antar screenshot dalam satu load — strip mulai di "…ed with Cashews" lalu di "ow Glycemic", dan terus bergeser ke kiri di screenshot berikutnya | Automatic, on load — strip kuning di bawah hero | T — Terverifikasi | tidak tercatat |
| 2 | Signup modal opening — dialog "Sign Up For 10% Off" — dialog muncul di atas halaman yang meredup dan mengunci scroll | Timed, shortly after load — modal | BELUM — dialog muncul tanpa slide/fade teramati | tidak tercatat |
| 3 | Hover changes — "SHOP NOW" (header pill) — satu hover diterapkan; hover kedua ditolak karena tertutup modal; tidak ada perubahan terlihat | Hover — header | BELUM — tidak ada perubahan terlihat | tidak tercatat |
| 4 | Scroll movement — section homepage di bawah hero — scroll tidak menggerakkan halaman selama modal terbuka; tidak ada yang teramati di bawah hero | Scroll — homepage | BELUM — scroll terkunci, tidak ada yang teramati | tidak tercatat |

Terdokumentasi: 1 gerakan. Belum teramati: 3 gerakan/elemen.

## 9. ALUR

1. Load halaman → announcement bar + header + hero + strip benefits.
2. Tak lama setelah load → modal "Sign Up For 10% Off" muncul, menutupi halaman dan mengunci scroll (terjadi di load pertama, load kedua, dan lagi dalam hitungan detik setelah reload final).
3. Alur lain (klik "SHOP NOW", "OUR STORY", "FIND US", isi email modal): BELUM TERAMATI — tidak ada tautan yang bisa dipakai selama modal terbuka; field email modal TIDAK diisi.
4. Tidak ada form / keranjang / checkout lain yang teramati.

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.
- Ukuran viewport: tidak tercatat di laporan.
- Tidak ada klaim responsif yang diuji.

## 11. YANG TIDAK ADA

- Tidak ada banner cookie di situs (lihat §12).
- Modal "Sign Up For 10% Off" TIDAK dibangun — teksnya hanya didokumentasi di §7.4 dan §12.
- Section di bawah hero TIDAK dibangun — tidak ada yang teramati di bawah hero karena modal mengunci scroll di setiap load.
- Halaman kedua TIDAK ADA — tidak ada halaman kedua yang terbuka.
- Tidak ada stand-in durasi §8A yang ditetapkan parent untuk situs ini. Semua baris §8A berdurasi "tidak tercatat"; build memakai state settled/statis untuk marquee (strip dibangun statis karena tidak ada nilai durasi yang terukur).
- Teks yang terpotong di tepi screenshot dibiarkan terpotong apa adanya (lihat §7.3); jangan dilengkapi.

## 12. YANG BELUM PASTI

- Teks modal "Sign Up For 10% Off" TIDAK dibangun — hanya dicatat di §7.4 dan di sini: "Haven Supply Press" / "Sign Up For" / "10% Off" / "Save on your first order and get email only offers when you join." / "Email" / "Continue".
- Semua isi di bawah hero: tidak teramati di screenshot mana pun.
- Durasi / easing baris §8A r1, r2, r3, r4: tidak tercatat. Catatan: r1 tetap Terverifikasi dari observasi browser (bergerak ke kiri dalam satu load); tidak ada nilai terminal karena situs DIBLOKIR terminal (403 Cloudflare) — observasi browser tetap sah.
- Tujuan tautan "OUR STORY", "FIND US", "SHOP NOW": BELUM TERAMATI.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Haven Supply Press

- Sumber: https://havensupplypress.example — dicek terminal 30 Nov 2026 ~11:05 Makkah.
- Status: **DIBLOKIR.** HTTP **403**, 2.258 B (compressed) / 3.548 B file, 0,35 dtk. Balasan adalah halaman bot-check Cloudflare (`<title>Verifying your connection...</title>`). **STOP — tidak di-retry, tidak di-bypass.** (Sesuai catatan parent: curl pertama 000 lalu 403.) Tidak ada nilai situs yang dicatat (nilai dari halaman bot-check bukan nilai situs).
- Nilai terukur: tidak ada (diblokir).
- Pemetaan §8A (1/4 Terverifikasi — TIDAK ADA FILL):
  - r1 (Benefits marquee) — tidak ada pemetaan: baris §8A r1 (benefits marquee, Terverifikasi di observasi browser) tidak bisa dipetakan dari terminal karena situs diblokir; observasi browser parent tetap sah. Durasi tetap "tidak tercatat".
  - r2 (Signup modal opening) — tidak ada pemetaan: semua baris BELUM lainnya juga tanpa nilai terminal.
  - r3 (Hover changes) — tidak ada pemetaan.
  - r4 (Scroll movement) — tidak ada pemetaan.
